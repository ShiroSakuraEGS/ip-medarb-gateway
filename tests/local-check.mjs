/**
 * Local checks for CI-2026-001 v1.1. Run from repo root after:
 *   python3 -m http.server 8765
 *   node tests/local-check.mjs http://127.0.0.1:8765
 * Records only checks actually executed.
 */
import { chromium } from "playwright-core";
import http from "node:http";

const base = (process.argv[2] || "http://127.0.0.1:8765").replace(/\/$/, "");
const results = [];
function record(id, ok, detail) {
  results.push({ id, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${id}  ${detail}`);
}

function get(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      })
      .on("error", reject);
  });
}

async function main() {
  const root = await get(base + "/");
  record("HTTP-01", root.status === 200, `GET / status=${root.status} bytes=${root.body.length}`);
  record(
    "HTTP-02",
    root.body.includes("site/") && root.body.includes("概念原型／模擬資料"),
    "root index is a redirect/entry to site/ and carries the prototype label"
  );
  record("HTTP-03", !/Jekyll SEO tag|markdown-body/.test(root.body), "root is not a Jekyll README page");

  const gwRoot = await get(base + "/gateway.html");
  record("HTTP-04", gwRoot.status === 200, `GET /gateway.html status=${gwRoot.status}`);
  record(
    "HTTP-05",
    gwRoot.body.includes("site/gateway.html") && gwRoot.body.includes("概念原型／模擬資料"),
    "root gateway.html redirects to site/gateway.html"
  );

  const site = await get(base + "/site/index.html");
  record("HTTP-06", site.status === 200 && (site.body.match(/data-slide="/g) || []).length >= 15, `slides=${(site.body.match(/data-slide="/g) || []).length}`);
  record("HTTP-07", site.body.includes('class="proto-banner"') && site.body.includes("概念原型／模擬資料"), "deck has fixed prototype banner");
  record("HTTP-08", site.body.includes("Creative Institute"), "cover brand Creative Institute unchanged");
  record("HTTP-09", site.body.includes("2025 1.2%") && site.body.includes("假設 IP 比例") && site.body.includes("切勿將「中情境 24 宗」表述為香港每年實際的國際 IP 仲裁量"), "data caveats still present");

  const gw = await get(base + "/site/gateway.html");
  const gwjs = await get(base + "/site/js/gateway.js");
  record("HTTP-10", gw.status === 200 && gw.body.includes("概念原型／模擬資料"), "gateway page has prototype label");
  record("HTTP-11", !gwjs.body.includes("HKIAC 示範編號") && !gwjs.body.includes("arb-0000") && gwjs.body.includes("DEMO-ARB-0000"), "neutral demo case id");
  record("HTTP-12", gwjs.body.includes("viewCollab") && gwjs.body.includes("安全協作空間"), "collaboration mock present in script");

  const chromePath = process.env.CHROME_PATH || "/usr/bin/google-chrome";
  const browser = await chromium.launch({
    executablePath: chromePath,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  const errors = [];
  const extReq = [];
  const origin = new URL(base + "/").origin;

  async function attach(page) {
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push("console:" + msg.text());
    });
    page.on("request", (req) => {
      const u = req.url();
      if (u.startsWith("data:") || u.startsWith("blob:")) return;
      if (u.startsWith(origin) || u.startsWith("http://127.0.0.1") || u.startsWith("http://localhost")) return;
      extReq.push(u);
    });
  }

  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await attach(page);

  await page.goto(base + "/", { waitUntil: "networkidle" });
  const afterRoot = page.url();
  const bannerOnDeck = await page.locator(".proto-banner").count();
  record("NAV-01", /\/site\/?($|#)/.test(new URL(afterRoot).pathname) && bannerOnDeck > 0, `redirected to ${afterRoot}, banners=${bannerOnDeck}`);
  const slideCount = await page.locator(".slide").count();
  record("NAV-02", slideCount === 15, `slide count=${slideCount}`);

  const page2 = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await attach(page2);
  await page2.goto(base + "/gateway.html", { waitUntil: "networkidle" });
  const afterGw = page2.url();
  record("NAV-03", afterGw.includes("/site/gateway.html"), `gateway root went to ${afterGw}`);
  const gwBanner = await page2.locator(".proto-banner").count();
  record("NAV-04", gwBanner > 0 && (await page2.locator("text=概念原型／模擬資料").count()) > 0, "gateway banner visible");

  async function walk(label, mode, path) {
    const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await attach(p);
    await p.goto(base + "/site/gateway.html", { waitUntil: "networkidle" });
    await p.locator(`[data-mode="${mode}"]`).click();
    await p.locator("#next").click(); // apply
    await p.locator("#next").click(); // to consent
    if (path === "refuse") {
      await p.locator("#refuse").click();
      const t = await p.locator("h2").innerText();
      record(`GW-${label}`, t.includes("繼續原程序"), `mode ${mode} refuse -> ${t}`);
      await p.close();
      return;
    }
    // both consent
    const nextConsent = p.locator("#next");
    record(`GW-${label}-single`, await nextConsent.isDisabled(), "next disabled before both parties agree");
    await p.locator('[data-party="A"]').click();
    record(`GW-${label}-one`, await nextConsent.isDisabled(), "still disabled after one party");
    await p.locator('[data-party="B"]').click();
    record(`GW-${label}-both`, !(await nextConsent.isDisabled()), "enabled after both agree");
    await nextConsent.click();
    await p.locator('[data-expert="1"]').click();
    await p.locator("#next").click();
    const collab = await p.locator("h2").innerText();
    record(`GW-${label}-collab`, collab.includes("安全協作空間"), `collab heading=${collab}`);
    const noUpload = await p.locator('input[type="file"]').count();
    const noEmail = await p.locator('input[type="email"]').count();
    record(`GW-${label}-nodata`, noUpload === 0 && noEmail === 0, "no file/email collection fields");
    await p.locator("#toggle-meet").click();
    record(`GW-${label}-meet`, (await p.locator("#meet-box").getAttribute("class")).includes("on"), "demo meeting toggle works");
    await p.locator("#next").click();
    if (path === "success") await p.locator("#ok").click();
    else await p.locator("#fail").click();
    const result = await p.locator("h2").innerText();
    const expect = path === "success" ? "調解成功" : "調解未成功";
    record(`GW-${label}-result`, result.includes(expect), `result=${result}`);
    await p.close();
  }

  await walk("A", "A", "success");
  await walk("B", "B", "refuse");
  await walk("C", "C", "fail");

  const pageM = await browser.newPage({ viewport: { width: 360, height: 740 } });
  await attach(pageM);
  await pageM.goto(base + "/site/", { waitUntil: "networkidle" });
  record("RWD-01", (await pageM.locator(".proto-banner").count()) > 0, "banner visible at 360px");

  await pageM.emulateMedia({ media: "print" });
  const coverPrint = await pageM.evaluate(() => {
    const slide = document.querySelector(".slide.cover");
    const style = getComputedStyle(slide, "::before");
    return { color: style.color, content: style.content, bg: getComputedStyle(slide).backgroundColor };
  });
  record(
    "PRINT-01",
    coverPrint.content.includes("概念原型／模擬資料") && coverPrint.color === "rgb(139, 41, 66)",
    `cover print label color=${coverPrint.color} bg=${coverPrint.bg} content=${coverPrint.content}`
  );

  await page2.emulateMedia({ media: "print" });
  const gwPrint = await page2.evaluate(() => getComputedStyle(document.querySelector(".gw-body"), "::before").content);
  record("PRINT-02", gwPrint.includes("概念原型／模擬資料"), `gateway print label=${gwPrint}`);

  record("CONSOLE-01", errors.length === 0, errors.length ? errors.join(" | ") : "0 page/console errors");
  const badExt = extReq.filter((u) => !/hkiac\.org|legco\.gov\.hk|info\.gov\.hk|wipo\.int/.test(u));
  record("NET-01", badExt.length === 0, badExt.length ? "unexpected external: " + badExt.join(", ") : `only citation-or-none external; seen=${extReq.length}`);

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
