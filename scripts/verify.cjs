/* Verifikasi akhir terhadap server produksi (npm run build && npm start).
 * Pemakaian: node scripts/verify.cjs [baseUrl] [folderScreenshot]
 * Keluar dengan kode 1 jika ada pemeriksaan yang gagal. */
const { chromium } = require("playwright");

const BASE = process.argv[2] || "http://localhost:3000";
const SHOTS = process.argv[3] || "docs/screenshots";
const SLUGS = [
  "absensi-karyawan-mobile",
  "monitoring-kontrak-lelang",
  "spd-dpd",
  "pengumpulan-media-kolektif",
  "peminjaman-ruangan",
  "tlht",
  "website-template",
];
const PAGES = ["/", ...SLUGS.map((s) => `/proyek/${s}`)];
const EXTERNAL = [
  "mailto:fikrialhashif17@gmail.com",
  "https://github.com/fikrialhashif",
  "https://www.linkedin.com/in/fikri-al-hashif-9a10973a3/",
];

const failures = [];
const fail = (msg) => {
  failures.push(msg);
  console.log("  ✗ " + msg);
};
const ok = (msg) => console.log("  ✓ " + msg);

/** Request lewat browser (fetch di halaman), agar mengikuti jaringan/proxy yang sama dengan pengunjung. */
async function head(page, url) {
  return page.evaluate(async (u) => {
    const r = await fetch(u, { cache: "no-store" });
    return { status: r.status, type: r.headers.get("content-type") || "" };
  }, url);
}

(async () => {
  const browser = await chromium.launch();

  console.log("Tanpa scroll horizontal");
  for (const width of [360, 390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    for (const path of PAGES) {
      await page.goto(BASE + path, { waitUntil: "networkidle" });
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (over > 0) fail(`${path} @${width}px meluap ${over}px`);
    }
    await page.close();
    ok(`lebar ${width}px diperiksa`);
  }

  console.log("Tautan, CV, dan placeholder");
  const page = await browser.newPage();
  const internal = new Set();
  for (const path of PAGES) {
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (res.status() !== 200) fail(`${path} status ${res.status()}`);
    const html = await page.content();
    if (/PLACEHOLDER/.test(html)) fail(`${path} mengandung PLACEHOLDER`);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
    for (const h of hrefs) {
      if (h.startsWith("#")) {
        const exists = await page.$(`[id="${h.slice(1)}"]`);
        if (!exists) fail(`${path}: anchor ${h} tidak ada`);
      } else if (h.startsWith("/")) internal.add(h);
    }
    if (path === "/") {
      for (const e of EXTERNAL) if (!hrefs.includes(e)) fail(`tautan eksternal hilang: ${e}`);
    }
  }
  for (const h of internal) {
    const [p, hash] = h.split("#");
    const res = await head(page, BASE + (p || "/"));
    if (res.status !== 200) fail(`tautan ${h} status ${res.status}`);
    if (hash) {
      await page.goto(BASE + (p || "/"), { waitUntil: "domcontentloaded" });
      if (!(await page.$(`[id="${hash}"]`))) fail(`tautan ${h}: anchor tidak ada`);
    }
  }
  ok(`${internal.size} tautan internal diperiksa`);
  const cv = await head(page, BASE + "/cv/CV-Fikri-Al-Hashif.pdf");
  if (cv.status !== 200 || !cv.type.includes("application/pdf")) fail("CV tidak bisa diunduh sebagai PDF");
  else ok("CV terunduh sebagai PDF");

  console.log("Konten terlihat tanpa JavaScript dan dengan reduced motion");
  for (const opts of [{ javaScriptEnabled: false }, { reducedMotion: "reduce" }]) {
    const ctx = await browser.newContext(opts);
    const p = await ctx.newPage();
    for (const path of ["/", "/proyek/absensi-karyawan-mobile"]) {
      await p.goto(BASE + path, { waitUntil: "networkidle" });
      await p.waitForTimeout(1500); // animasi huruf nama selesai < 1,2 detik
      const hidden = await p.$$eval("main *", (els) => els.filter((el) => getComputedStyle(el).opacity === "0").length);
      if (hidden) fail(`${path} ${JSON.stringify(opts)}: ${hidden} elemen tak terlihat`);
    }
    await ctx.close();
    ok(JSON.stringify(opts));
  }

  console.log("Layar pembuka");
  {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    const shown = await p.$eval(".preloader", (el) => getComputedStyle(el).display !== "none").catch(() => false);
    if (!shown) fail("layar pembuka tidak tampil pada kunjungan pertama");
    const t0 = Date.now();
    // Setelah 100% layar menunggu klik pengunjung (klik itu juga mengizinkan efek suara).
    await p
      .waitForSelector("[data-pre-hint]", { timeout: 10000 })
      .catch(() => fail("petunjuk \"klik untuk masuk\" tidak muncul dalam 10 detik"));
    await p.waitForTimeout(800);
    if (!(await p.evaluate(() => document.documentElement.classList.contains("preloading"))))
      fail("layar pembuka masuk sendiri tanpa menunggu klik");
    await p.mouse.click(400, 400);
    await p
      .waitForFunction(() => !document.documentElement.classList.contains("preloading"), null, { timeout: 4000 })
      .catch(() => fail("layar pembuka tidak terbuka setelah diklik"));
    await p.waitForTimeout(1200);
    if (await p.$(".preloader")) fail("layar pembuka masih ada setelah selesai");
    ok(`tampil, menunggu klik, lalu hilang (${((Date.now() - t0) / 1000).toFixed(1)} detik)`);
    await p.reload({ waitUntil: "domcontentloaded" });
    const again = await p.evaluate(() => document.documentElement.classList.contains("preloading"));
    if (again) fail("layar pembuka muncul lagi di sesi yang sama");
    else ok("tidak muncul lagi di sesi yang sama");
    await ctx.close();
    const noJs = await browser.newContext({ javaScriptEnabled: false });
    const q = await noJs.newPage();
    await q.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    const blocks = await q.$eval(".preloader", (el) => getComputedStyle(el).display !== "none");
    if (blocks) fail("layar pembuka menutupi halaman saat JavaScript mati");
    else ok("tidak menutupi halaman tanpa JavaScript");
    await noJs.close();
  }

  console.log("Keyboard");
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement.textContent.trim());
  if (first !== "Lewati ke konten") fail(`Tab pertama memfokuskan "${first}"`);
  else ok("Tab pertama: Lewati ke konten");
  await page.keyboard.press("Enter");
  const afterSkip = await page.evaluate(() => location.hash);
  if (afterSkip !== "#konten") fail("skip link tidak berpindah ke #konten");

  console.log("Screenshot");
  const shots = [
    ["home-mobile", "/", { width: 390, height: 844 }],
    ["home-desktop", "/", { width: 1440, height: 900 }],
    ["detail-mobile", "/proyek/absensi-karyawan-mobile", { width: 390, height: 844 }],
    ["detail-desktop", "/proyek/absensi-karyawan-mobile", { width: 1440, height: 900 }],
  ];
  for (const [name, path, viewport] of shots) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, reducedMotion: "reduce" });
    const p = await ctx.newPage();
    await p.goto(BASE + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });
    await ctx.close();
  }
  ok(`4 screenshot di ${SHOTS}`);

  await browser.close();
  console.log(failures.length ? `\nGAGAL: ${failures.length} masalah` : "\nSEMUA PEMERIKSAAN LULUS");
  process.exit(failures.length ? 1 : 0);
})();
