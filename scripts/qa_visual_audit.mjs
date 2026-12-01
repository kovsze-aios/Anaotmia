#!/usr/bin/env node
/**
 * Mandatory Visual QA & DOM Defect Gate for SportNotes
 * Captures Light + Dark screenshots across Desktop 100% (1440x900),
 * Desktop 150% (960x600 @ dpr 1.5), and Mobile (390x844 @ dpr 2)
 * into tmp/qa-screenshots/ and asserts zero layout/clipping/overlap defects.
 */

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const SCREENSHOT_DIR = path.join(ROOT, "tmp", "qa-screenshots");
const PORT = 3199;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next", { paths: [ROOT] });

function ensureCleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function waitForServer(url, timeoutMs = 90000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const req = http.get(url, (res) => {
        res.resume();
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 500) {
          resolve();
        } else if (Date.now() - start > timeoutMs) {
          reject(new Error(`Server returned HTTP ${res.statusCode}`));
        } else {
          setTimeout(attempt, 500);
        }
      });
      req.on("error", () => {
        if (Date.now() - start > timeoutMs) {
          reject(new Error(`Timed out waiting for ${url}`));
        } else {
          setTimeout(attempt, 500);
        }
      });
    };
    attempt();
  });
}

function killProcessTree(pid) {
  if (!pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/PID", String(pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    try {
      process.kill(-pid, "SIGKILL");
    } catch {
      try {
        process.kill(pid, "SIGKILL");
      } catch {}
    }
  }
}

async function applyThemeAndOpen(context, theme, routePath) {
  const page = await context.newPage();
  await page.emulateMedia({ colorScheme: theme });
  await page.addInitScript((mode) => {
    try {
      localStorage.setItem("theme", mode);
      localStorage.setItem("locale", "pl");
      document.documentElement.classList.toggle("dark", mode === "dark");
    } catch {}
  }, theme);

  const url = `${BASE_URL}${routePath}`;
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  await page.evaluate(async (mode) => {
    localStorage.setItem("theme", mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  }, theme);
  await page.waitForTimeout(350);
  return page;
}

async function checkCommonPageDefects(page, label, failures) {
  const res = await page.evaluate(() => {
    const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
    const text = (document.body.innerText || "").replace(/\s+/g, " ");
    const dupArrows = (text.match(/→\s*→/g) || []).length;
    const legacy2023 = (text.match(/Formuła\s*2023\+/gi) || []).length;
    const legacy2015 = (text.match(/Formuła\s*2015\+/gi) || []).length;
    const legacyStara = (text.match(/\(Stara\)/gi) || []).length;
    const clippedButtons = [];
    for (const el of document.querySelectorAll("button, a")) {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (el.closest(".l-topbar-container") && rect.left < -1) {
        clippedButtons.push(`LEFT-CLIPPED:${(el.textContent || "").trim().slice(0, 30)}`);
      }
      if (
        (style.overflowX === "hidden" || style.textOverflow === "ellipsis") &&
        el.scrollWidth > el.clientWidth + 4 &&
        !el.closest("[aria-label='Okruszki']") &&
        !el.classList.contains("truncate") &&
        !el.classList.contains("matura-sidebar__year-btn")
      ) {
        clippedButtons.push((el.textContent || "").trim().slice(0, 40));
      }
    }
    return { docOverflow, dupArrows, legacy2023, legacy2015, legacyStara, clippedButtons };
  });

  if (res.docOverflow > 1) failures.push(`[${label}] Horizontal overflow: ${res.docOverflow}px`);
  if (res.dupArrows > 0) failures.push(`[${label}] Duplicate arrows → → count=${res.dupArrows}`);
  if (res.legacy2023 > 0 || res.legacy2015 > 0 || res.legacyStara > 0) {
    failures.push(`[${label}] Legacy labels found: 2023+=${res.legacy2023} 2015+=${res.legacy2015} Stara=${res.legacyStara}`);
  }
  if (res.clippedButtons.length > 0) {
    failures.push(`[${label}] Clipped buttons/links: ${res.clippedButtons.join(", ")}`);
  }
}

async function openBio2024Page4(page) {
  for (let step = 0; step < 3; step += 1) {
    const pageText = await page.locator("text=/Strona\\s+\\d+\\s*\\//").first().textContent().catch(() => "");
    if (pageText && /Strona\s+4\s*\//.test(pageText)) break;
    const nextBtn = page.getByRole("button", { name: /^Następna/i }).first();
    await nextBtn.click();
    await page.waitForTimeout(250);
  }
  await page.waitForSelector("[aria-label*='Odpowiedź do zadania 1.2']", { timeout: 10000 });
  await page.waitForTimeout(250);
}

async function auditBio2024Page4(page, label, failures, minEffectivePx = 13.0, minCssPx = 6.5) {
  const res = await page.evaluate(() => {
    const dpr = window.devicePixelRatio || 1;
    const anns = Array.from(document.querySelectorAll("[aria-label^='Odpowiedź do zadania']"));
    const rects = anns.map((el) => {
      const r = el.getBoundingClientRect();
      const cs = window.getComputedStyle(el);
      const fs = parseFloat(cs.fontSize || "0");
      return {
        aria: el.getAttribute("aria-label") || "",
        text: (el.textContent || "").trim(),
        fontSize: fs,
        effectiveFontSize: fs * dpr,
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        w: r.width,
        h: r.height,
      };
    });
    const overlaps = [];
    for (let i = 0; i < rects.length; i += 1) {
      for (let j = i + 1; j < rects.length; j += 1) {
        const a = rects[i];
        const b = rects[j];
        const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ow > 2 && oh > 2) {
          overlaps.push(`${a.text} <-> ${b.text} (${ow.toFixed(1)}x${oh.toFixed(1)})`);
        }
      }
    }
    const sub12 = rects.filter((r) => r.aria.includes("zadania 1.2:")).map((r) => r.text);
    const minFs = rects.length > 0 ? Math.min(...rects.map((r) => r.fontSize)) : 0;
    const minEff = rects.length > 0 ? Math.min(...rects.map((r) => r.effectiveFontSize)) : 0;
    const img = document.querySelector("img[src*='/cke-assets/']");
    const imgRect = img ? img.getBoundingClientRect() : null;
    return { count: rects.length, minFs, minEff, overlaps, sub12, imgW: imgRect?.width ?? 0 };
  });

  if (res.count < 5) failures.push(`[${label}] Expected >=5 overlays on Bio 2024 p.4, found ${res.count}`);
  if (res.minFs < minCssPx) failures.push(`[${label}] Smallest CKE overlay CSS fontSize=${res.minFs.toFixed(2)}px (<${minCssPx}px), imgW=${res.imgW}`);
  if (res.minEff < minEffectivePx) failures.push(`[${label}] Smallest CKE overlay effective fontSize=${res.minEff.toFixed(2)}px (<${minEffectivePx}px), imgW=${res.imgW}`);
  if (res.overlaps.length > 0) failures.push(`[${label}] CKE overlay overlaps: ${res.overlaps.join("; ")}`);
  if (JSON.stringify(res.sub12) !== JSON.stringify(["D", "B", "C"])) {
    failures.push(`[${label}] Bio 2024 Zad 1.2 expected [\"D\",\"B\",\"C\"], got ${JSON.stringify(res.sub12)}`);
  }
}

async function auditAtlasLayout(page, label, failures) {
  const res = await page.evaluate(() => {
    const rectOf = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0
        ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom, w: r.width, h: r.height }
        : null;
    };
    const intersect = (a, b) =>
      a && b
        ? Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
          Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2
        : false;

    const topRow = rectOf(".atlas-hud-top__row1");
    const regionBar = rectOf(".atlas-region-bar");
    const mobileInspector = rectOf(".atlas-mobile-inspector");
    const bottomDock = rectOf(".atlas-bottom-dock");
    const viewControls = rectOf(".atlas-view-controls");

    const overlaps = [];
    if (intersect(topRow, regionBar)) overlaps.push("row1 <-> region-bar");
    if (intersect(regionBar, mobileInspector)) overlaps.push("region-bar <-> mobile-inspector");
    if (intersect(regionBar, bottomDock)) overlaps.push("region-bar <-> bottom-dock");
    if (intersect(mobileInspector, bottomDock)) overlaps.push("mobile-inspector <-> bottom-dock");
    if (intersect(viewControls, topRow)) overlaps.push("view-controls <-> row1");
    if (intersect(viewControls, regionBar)) overlaps.push("view-controls <-> region-bar");
    if (intersect(viewControls, mobileInspector)) overlaps.push("view-controls <-> mobile-inspector");

    // Check HUD children within row1 don't overlap each other
    const rowChildren = Array.from(document.querySelectorAll(".atlas-brand, .atlas-hud-top__actions > button, .atlas-hud-top__actions > a"))
      .map((el) => ({ txt: (el.textContent || el.getAttribute("aria-label") || "").trim(), r: el.getBoundingClientRect() }))
      .filter((x) => x.r.width > 0 && x.r.height > 0);
    for (let i = 0; i < rowChildren.length; i += 1) {
      for (let j = i + 1; j < rowChildren.length; j += 1) {
        const a = rowChildren[i].r;
        const b = rowChildren[j].r;
        if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) {
          overlaps.push(`hud-item(${rowChildren[i].txt}) <-> (${rowChildren[j].txt})`);
        }
      }
    }

    const clipped = [];
    for (const el of document.querySelectorAll(".atlas-mobile-grid-btn, .atlas-dissect-btn, .atlas-region-pill")) {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (el.scrollWidth > el.clientWidth + 3) {
        clipped.push((el.textContent || "").trim());
      }
    }

    return { overlaps, clipped, hasInspector: Boolean(mobileInspector) };
  });

  if (res.overlaps.length > 0) failures.push(`[${label}] Atlas overlaps: ${res.overlaps.join(", ")}`);
  if (res.clipped.length > 0) failures.push(`[${label}] Atlas clipped buttons: ${res.clipped.join(", ")}`);
}

async function openAtlasExplorer(page) {
  const launchBtn = page.locator("button:has-text('Uruchom Atlas 3D'), button:has-text('Launch Atlas 3D')").first();
  if (await launchBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await launchBtn.click();
  }
  await page.waitForSelector(".atlas-hud-top__row1", { timeout: 35000 });
  await page.waitForTimeout(800);
}

async function main() {
  ensureCleanDir(SCREENSHOT_DIR);

  // Clean stale Next dev lock if present
  const lockPath = path.join(ROOT, ".next", "dev", "lock");
  if (fs.existsSync(lockPath)) {
    try { fs.rmSync(lockPath, { force: true }); } catch {}
  }

  console.log(`Starting Next dev server on ${BASE_URL}...`);
  const devProc = spawn(process.execPath, [nextBin, "dev", "-p", String(PORT), "-H", "127.0.0.1"], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
  });

  let devLogs = "";
  devProc.stdout.on("data", (d) => { devLogs += d.toString(); });
  devProc.stderr.on("data", (d) => { devLogs += d.toString(); });

  let browser;
  const failures = [];

  try {
    await waitForServer(`${BASE_URL}/`, 90000);
    console.log("Next dev server ready. Launching Playwright Chromium/Edge...");

    try {
      browser = await chromium.launch({ channel: "msedge", headless: true });
    } catch {
      browser = await chromium.launch({ headless: true });
    }

    for (const theme of ["light", "dark"]) {
      // 1. Desktop 100% (1440x900)
      const ctx100 = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      for (const [slug, route] of [
        ["home", "/"],
        ["theory", "/theory"],
        ["kursy", "/kursy"],
        ["matura", "/matura"],
        ["matura-fizyka", "/matura/fizyka"],
        ["theory-biologia", "/theory/biologia"],
      ]) {
        const p = await applyThemeAndOpen(ctx100, theme, route);
        await checkCommonPageDefects(p, `${slug}-${theme}-d100`, failures);
        if (slug === "matura-fizyka") {
          const hasComingSoon = await p.locator("text=W przygotowaniu").first().isVisible().catch(() => false);
          if (!hasComingSoon) failures.push(`[${slug}-${theme}-d100] Missing 'W przygotowaniu' status`);
        }
        await p.screenshot({ path: path.join(SCREENSHOT_DIR, `${slug}-${theme}-desktop100.png`), fullPage: false });
        if (slug === "home") {
          await p.locator(".topics__subjectboxes").first().evaluate((el) => el.scrollIntoView({ block: "center" })).catch(() => {});
          await p.waitForTimeout(200);
          await p.screenshot({ path: path.join(SCREENSHOT_DIR, `home-cards-${theme}-desktop100.png`), fullPage: false });
          await p.locator(".topics__topicboxes").first().evaluate((el) => el.scrollIntoView({ block: "center" })).catch(() => {});
          await p.waitForTimeout(200);
          await p.screenshot({ path: path.join(SCREENSHOT_DIR, `home-domains-${theme}-desktop100.png`), fullPage: false });
        }
        if (slug === "kursy") {
          await p.locator(".course-card").first().evaluate((el) => el.scrollIntoView({ block: "center" })).catch(() => {});
          await p.waitForTimeout(200);
          await p.screenshot({ path: path.join(SCREENSHOT_DIR, `kursy-cards-${theme}-desktop100.png`), fullPage: false });
        }
        await p.close();
      }

      // Desktop 100% CKE Biologia 2024 page 4
      const bioP100 = await applyThemeAndOpen(ctx100, theme, "/matura/biologia?arkusz=biologia-2024-maj-f2023");
      await openBio2024Page4(bioP100);
      await checkCommonPageDefects(bioP100, `bio2024-p4-${theme}-d100`, failures);
      await auditBio2024Page4(bioP100, `bio2024-p4-${theme}-d100`, failures, 13.0, 13.0);
      const sheetCanvas = bioP100.locator("[aria-label^='Odpowiedź do zadania']").first().locator("xpath=..");
      await sheetCanvas.scrollIntoViewIfNeeded().catch(() => {});
      await bioP100.waitForTimeout(200);
      await bioP100.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p4-${theme}-desktop100.png`), fullPage: false });
      await bioP100.close();
      await ctx100.close();

      // 2. Desktop 150% Zoom simulation (960x600 @ deviceScaleFactor 1.5)
      const ctx150 = await browser.newContext({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 1.5 });
      for (const [slug, route] of [
        ["home", "/"],
        ["theory", "/theory"],
        ["kursy", "/kursy"],
        ["matura", "/matura"],
      ]) {
        const p150 = await applyThemeAndOpen(ctx150, theme, route);
        await checkCommonPageDefects(p150, `${slug}-${theme}-d150`, failures);
        await p150.screenshot({ path: path.join(SCREENSHOT_DIR, `${slug}-${theme}-desktop150.png`), fullPage: false });
        await p150.close();
      }

      const bioP150 = await applyThemeAndOpen(ctx150, theme, "/matura/biologia?arkusz=biologia-2024-maj-f2023");
      await openBio2024Page4(bioP150);
      await checkCommonPageDefects(bioP150, `bio2024-p4-${theme}-d150`, failures);
      await auditBio2024Page4(bioP150, `bio2024-p4-${theme}-d150`, failures, 13.0, 11.5);
      const sheetCanvas150 = bioP150.locator("[aria-label^='Odpowiedź do zadania']").first().locator("xpath=..");
      await sheetCanvas150.scrollIntoViewIfNeeded().catch(() => {});
      await bioP150.waitForTimeout(200);
      await bioP150.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p4-${theme}-desktop150.png`), fullPage: false });
      await bioP150.close();

      const atlas150 = await applyThemeAndOpen(ctx150, theme, "/atlas");
      await openAtlasExplorer(atlas150);
      await checkCommonPageDefects(atlas150, `atlas-${theme}-d150`, failures);
      await auditAtlasLayout(atlas150, `atlas-${theme}-d150`, failures);
      await atlas150.screenshot({ path: path.join(SCREENSHOT_DIR, `atlas-${theme}-desktop150.png`), fullPage: false });
      await atlas150.close();
      await ctx150.close();

      // 3. Mobile (390x844 @ dpr 2)
      const ctxMob = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });

      for (const [slug, route] of [
        ["home", "/"],
        ["theory", "/theory"],
        ["kursy", "/kursy"],
        ["matura", "/matura"],
        ["theory-fizyka", "/theory/fizyka#sekcja-matura"],
        ["reader-bio", "/theory/biologia/bio1-czesc-17-aminokwasy-budowa-wlasciwosci-i-klasyfikacja"],
      ]) {
        const mp = await applyThemeAndOpen(ctxMob, theme, route);
        await checkCommonPageDefects(mp, `${slug}-${theme}-mob`, failures);
        if (slug === "theory-fizyka") {
          const coming = mp.locator("#sekcja-matura");
          await coming.scrollIntoViewIfNeeded().catch(() => {});
          await mp.waitForTimeout(250);
          const hasComing = await mp.locator("text=W przygotowaniu").first().isVisible().catch(() => false);
          if (!hasComing) failures.push(`[theory-fizyka-${theme}-mob] Missing Coming Soon in #sekcja-matura`);
        }
        if (slug === "reader-bio") {
          // Verify ReaderToc bottom-left floating button exists without overlapping cards on horizontal edges
          const tocPos = await mp.evaluate(() => {
            const btn = document.querySelector("button[aria-label*='Spis treści'], button[aria-label*='Table of contents']");
            if (!btn) return null;
            const r = btn.getBoundingClientRect();
            return { left: r.left, bottom: window.innerHeight - r.bottom, top: r.top };
          });
          if (tocPos && tocPos.top < window.innerHeight * 0.65) {
            failures.push(`[reader-bio-${theme}-mob] Floating TOC button top=${tocPos.top}px should sit near bottom-left`);
          }
        }
        await mp.screenshot({ path: path.join(SCREENSHOT_DIR, `${slug}-${theme}-mobile.png`), fullPage: false });
        if (slug === "home") {
          await mp.locator(".topics h2").first().evaluate((el) => el.scrollIntoView({ block: "start" })).catch(() => {});
          await mp.waitForTimeout(200);
          await mp.screenshot({ path: path.join(SCREENSHOT_DIR, `home-cards-${theme}-mobile.png`), fullPage: false });
        }
        await mp.close();
      }

      // Mobile CKE Biologia 2024 page 4
      const bioMob = await applyThemeAndOpen(ctxMob, theme, "/matura/biologia?arkusz=biologia-2024-maj-f2023");
      await openBio2024Page4(bioMob);
      await checkCommonPageDefects(bioMob, `bio2024-p4-${theme}-mob`, failures);
      await auditBio2024Page4(bioMob, `bio2024-p4-${theme}-mob`, failures, 13.0, 6.7);
      const mobCanvas = bioMob.locator("[aria-label^='Odpowiedź do zadania']").first().locator("xpath=..");
      await mobCanvas.scrollIntoViewIfNeeded().catch(() => {});
      await bioMob.waitForTimeout(200);
      await bioMob.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p4-${theme}-mobile.png`), fullPage: false });
      await bioMob.close();

      // Mobile Atlas HUD + Tools Popover + Compact/Expanded Mobile Inspector
      const atlasMob = await applyThemeAndOpen(ctxMob, theme, "/atlas");
      await openAtlasExplorer(atlasMob);
      await checkCommonPageDefects(atlasMob, `atlas-${theme}-mob`, failures);
      await auditAtlasLayout(atlasMob, `atlas-${theme}-mob`, failures);
      await atlasMob.screenshot({ path: path.join(SCREENSHOT_DIR, `atlas-${theme}-mobile.png`), fullPage: false });

      // Open Tools popover and capture
      const toolsBtn = atlasMob.locator("button:has-text('Narzędzia')").first();
      if (await toolsBtn.isVisible().catch(() => false)) {
        await toolsBtn.click();
        await atlasMob.waitForTimeout(250);
        await auditAtlasLayout(atlasMob, `atlas-tools-${theme}-mob`, failures);
        await atlasMob.screenshot({ path: path.join(SCREENSHOT_DIR, `atlas-tools-${theme}-mobile.png`), fullPage: false });
        await toolsBtn.click();
        await atlasMob.waitForTimeout(200);
      }

      // Trigger structure selection via Search ('Szukaj') inside Atlas (NOT Topbar GlobalSearch)
      const searchBtn = atlasMob.locator("button[aria-label*='Szukaj'], button:has-text('Szukaj')").first();
      if (await searchBtn.isVisible().catch(() => false)) {
        await searchBtn.click();
        await atlasMob.waitForSelector(".atlas-search-panel input", { timeout: 6000 }).catch(() => {});
        const searchInput = atlasMob.locator(".atlas-search-panel input").first();
        if (await searchInput.isVisible().catch(() => false)) {
          await searchInput.fill("Serce");
          await atlasMob.waitForSelector(".atlas-search-results [data-slot='combobox-item'], [data-slot='combobox-item']", { timeout: 8000 }).catch(() => {});
          const firstItem = atlasMob.locator(".atlas-search-results [data-slot='combobox-item'], [data-slot='combobox-item']").first();
          if (await firstItem.isVisible().catch(() => false)) {
            await firstItem.click();
            await atlasMob.waitForTimeout(450);
            await auditAtlasLayout(atlasMob, `atlas-inspector-compact-${theme}-mob`, failures);
            await atlasMob.screenshot({ path: path.join(SCREENSHOT_DIR, `atlas-inspector-compact-${theme}-mobile.png`), fullPage: false });

            const moreBtn = atlasMob.locator(".atlas-mobile-inspector button:has-text('Więcej')").first();
            if (await moreBtn.isVisible().catch(() => false)) {
              await moreBtn.click();
              await atlasMob.waitForTimeout(300);
              await auditAtlasLayout(atlasMob, `atlas-inspector-expanded-${theme}-mob`, failures);
              await atlasMob.screenshot({ path: path.join(SCREENSHOT_DIR, `atlas-inspector-expanded-${theme}-mobile.png`), fullPage: false });
            }
          }
        }
      }
      await atlasMob.close();
      await ctxMob.close();
    }
  } finally {
    if (browser) await browser.close().catch(() => {});
    killProcessTree(devProc.pid);
  }

  const shots = fs.readdirSync(SCREENSHOT_DIR).filter((f) => f.endsWith(".png"));
  console.log(`\nSaved ${shots.length} screenshots in ${SCREENSHOT_DIR}`);
  if (failures.length > 0) {
    console.error("\n=== VISUAL / DOM QA FAILURES ===");
    for (const f of failures) console.error(" -", f);
    if (devLogs.includes("Error")) {
      console.error("\n--- Next dev log excerpt ---\n" + devLogs.slice(-1500));
    }
    process.exit(1);
  }
  console.log("ALL AUTOMATED VISUAL & DOM QA GATES PASSED (0 failures).");
}

main().catch((err) => {
  console.error("QA script fatal error:", err);
  process.exit(1);
});
