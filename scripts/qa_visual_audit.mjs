#!/usr/bin/env node
/**
 * Mandatory Visual QA & DOM Defect Gate for SportNotes
 * Captures Light + Dark screenshots across Desktop 100% (1440x900),
 * Desktop 150% (960x600 @ dpr 1.5), and Mobile (390x844 @ dpr 2)
 * into tmp/qa-screenshots/ and asserts zero layout/clipping/overlap defects.
 */

import crypto from "node:crypto";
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
  // Hide Next.js dev-only overlay badge in QA screenshots/clicks so bottom-left controls (Spis treści, Izoluj) remain clickable
  await page.addStyleTag({
    content: "nextjs-portal { display: none !important; pointer-events: none !important; }",
  }).catch(() => {});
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

async function openBio2024Page(page, targetPage) {
  for (let step = 0; step < 10; step += 1) {
    const pageText = await page.locator("text=/Strona\\s+\\d+\\s*\\//").first().textContent().catch(() => "");
    const re = new RegExp(`Strona\\s+${targetPage}\\s*\\/`);
    if (pageText && re.test(pageText)) break;
    const nextBtn = page.getByRole("button", { name: /^Następna/i }).first();
    await nextBtn.click();
    await page.waitForTimeout(240);
  }
}

async function openBio2024Page4(page) {
  await openBio2024Page(page, 4);
  await page.waitForSelector("[aria-label*='Odpowiedź do zadania 1.2']", { timeout: 10000 });
  await page.waitForTimeout(250);
}

async function auditBio2024Page6(page, label, failures) {
  await openBio2024Page(page, 6);
  await page.waitForSelector("[data-overlay-kind='pen-underline']", { timeout: 10000 });
  await page.waitForTimeout(200);
  const res = await page.evaluate(() => {
    const underlines = Array.from(document.querySelectorAll("[data-overlay-kind='pen-underline']")).map((el) => ({
      aria: el.getAttribute("aria-label") || "",
      svgPaths: el.querySelectorAll("svg path").length,
    }));
    const z32 = underlines.filter((u) => u.aria.includes("3.2"));
    const bodyText = document.body.innerText || "";
    const rawBracketEcho = /\(\s*AMP\s*\/\s*ATP\s*\)|\(\s*wzrasta\s*\/\s*spada\s*\)/i.test(bodyText);
    return { total: underlines.length, z32Count: z32.length, rawBracketEcho, svgs: z32.every((x) => x.svgPaths >= 1) };
  });
  if (res.z32Count < 3 || !res.svgs) {
    failures.push(`[${label}] Expected >=3 SVG pen-underline marks on Bio 2024 p.6 Zad 3.2, got ${JSON.stringify(res)}`);
  }
  if (res.rawBracketEcho) {
    failures.push(`[${label}] Unresolved bracket sentence still rendered on Bio 2024 p.6`);
  }
}

async function auditBio2024Page7(page, label, failures) {
  await openBio2024Page(page, 7);
  await page.waitForSelector("[data-overlay-kind='pen-circle']", { timeout: 10000 });
  await page.waitForTimeout(200);
  const res = await page.evaluate(() => {
    const circles = Array.from(document.querySelectorAll("[data-overlay-kind='pen-circle']")).map((el) => ({
      aria: el.getAttribute("aria-label") || "",
      svgPaths: el.querySelectorAll("svg path").length,
    }));
    const z4 = circles.filter((c) => c.aria.includes("zadania 4:"));
    const marginA2 = Array.from(document.querySelectorAll("[aria-label^='Odpowiedź do zadania 4']")).some(
      (el) => (el.textContent || "").trim() === "A2",
    );
    return { z4Count: z4.length, svgs: z4.every((x) => x.svgPaths >= 1), marginA2 };
  });
  if (res.z4Count < 2 || !res.svgs) {
    failures.push(`[${label}] Expected >=2 SVG pen-circle marks on Bio 2024 p.7 Zad 4, got ${JSON.stringify(res)}`);
  }
  if (res.marginA2) {
    failures.push(`[${label}] Residual left-margin A2 text overlay found on Bio 2024 p.7`);
  }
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

async function waitForAtlasReady(page, timeoutMs = 45000) {
  await page.waitForFunction(() => Boolean(window.__atlasDebug?.()?.ready), null, { timeout: timeoutMs });
}

async function waitForAtlasSettled(page, timeoutMs = 6000) {
  await page.waitForTimeout(850);
  await page.waitForFunction(
    () => {
      const s = window.__atlasDebug?.();
      return Boolean(s && s.ready && !s.animating);
    },
    null,
    { timeout: timeoutMs },
  ).catch(() => {});
  await page.waitForTimeout(160);
  return page.evaluate(() => {
    const fn = window.__atlasDebug;
    if (!fn) return null;
    const bounds = typeof fn.getIsolatedScreenBounds === "function" ? fn.getIsolatedScreenBounds() : fn();
    const pixels = typeof fn.sampleSafeWindowPixels === "function" ? fn.sampleSafeWindowPixels() : null;
    return { bounds, pixels };
  });
}

function assertMobileIsolationBounds(
  result,
  label,
  failures,
  { minWidth = 40, minHeight = 80, minPixels = 1500 } = {},
) {
  const snap = result?.bounds;
  const pixels = result?.pixels;
  if (!snap) {
    failures.push(`[${label}] window.__atlasDebug.getIsolatedScreenBounds() returned null`);
    return;
  }
  if (
    !snap.isolate ||
    !snap.visible ||
    snap.minX < 8 ||
    snap.maxX > 382 ||
    snap.minY < snap.topHudBottomPx ||
    snap.maxY > snap.bottomInspectorTopPx ||
    snap.width < minWidth ||
    snap.height < minHeight
  ) {
    failures.push(`[${label}] Isolation framing out of safe bounds: ${JSON.stringify(snap)}`);
  }
  if (!pixels || pixels.nonBgPixels < minPixels) {
    failures.push(`[${label}] Safe window pixel sanity failed (<${minPixels}): ${JSON.stringify(pixels)}`);
  }
}

async function auditTheoryChemia(page, label, failures) {
  const res = await page.evaluate(() => {
    const text = document.body.innerText || "";
    const missing = ["Chemia 1", "Chemia 2", "Chemia 3", "Chemia 4"].filter((t) => !text.includes(t));
    return { missing };
  });
  if (res.missing.length > 0) {
    failures.push(`[${label}] /theory/chemia missing domain titles: ${res.missing.join(", ")}`);
  }
}

async function auditContinuousReader(page, label, failures) {
  const res = await page.evaluate(() => {
    const text = document.body.innerText || "";
    const microMatches = (text.match(/mikro?learning|microlearning/gi) || []).length;
    const pageCards = document.querySelectorAll(".page-card").length;
    const bodyEl = document.querySelector("[data-testid='continuous-chapter-body']");
    const recallEl = document.querySelector("#active-recall");
    const anchorEl = document.querySelector("a[href='#active-recall']");
    const bodyRect = bodyEl ? bodyEl.getBoundingClientRect() : null;
    const recallRect = recallEl ? recallEl.getBoundingClientRect() : null;
    return {
      microMatches,
      pageCards,
      hasBody: Boolean(bodyEl),
      hasRecall: Boolean(recallEl),
      hasAnchor: Boolean(anchorEl),
      recallBelowBody: Boolean(bodyRect && recallRect && recallRect.top > bodyRect.top + 150),
    };
  });
  if (res.microMatches > 0) failures.push(`[${label}] Found visible microlearning text (${res.microMatches})`);
  if (res.pageCards > 0) failures.push(`[${label}] Found chopped .page-card boxes (${res.pageCards})`);
  if (!res.hasBody || !res.hasRecall || !res.hasAnchor || !res.recallBelowBody) {
    failures.push(`[${label}] Continuous reader / bottom Active Recall check failed: ${JSON.stringify(res)}`);
  }
}

async function auditChemistryChapter(page, label, failures) {
  const res = await page.evaluate(() => {
    const blocks = document.querySelectorAll(".chem-equation-block").length;
    const katex = document.querySelectorAll(".katex").length;
    const errors = document.querySelectorAll(".katex-error").length;
    return { blocks, katex, errors };
  });
  if (res.blocks < 1) failures.push(`[${label}] Expected >=1 .chem-equation-block, got ${res.blocks}`);
  if (res.katex < 3) failures.push(`[${label}] Expected >=3 .katex nodes, got ${res.katex}`);
  if (res.errors > 0) failures.push(`[${label}] Found ${res.errors} .katex-error nodes`);
  await auditContinuousReader(page, label, failures);
}

async function verifyActiveLessonAudioFetch(page, label, failures) {
  const audioSrc = await page.evaluate(() => {
    const audio = document.querySelector("#active-lesson-panel audio");
    return audio ? audio.getAttribute("src") : null;
  });
  if (!audioSrc || !audioSrc.endsWith(".mp3")) {
    failures.push(`[${label}] Missing <audio src="...mp3"> on course lesson, got ${audioSrc}`);
    return;
  }
  const resp = await page.request.get(`${BASE_URL}${audioSrc}`);
  if (resp.status() !== 200) {
    failures.push(`[${label}] Audio file ${audioSrc} returned HTTP ${resp.status()}`);
  }
}

async function auditBiologyCoursePage(context, label, theme, viewportTag, failures) {
  const page = await applyThemeAndOpen(context, theme, "/kursy/matura-biologia-rozszerzona");
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await checkCommonPageDefects(page, `${label}-initial`, failures);

  const readinessText = await page.locator("[data-testid='course-readiness-bar']").innerText();
  if (!readinessText.includes("/ 40 lekcji") || !readinessText.includes("Wszystkie (40)")) {
    failures.push(`[${label}] Readiness bar missing 40-lesson state: ${readinessText}`);
  }
  const has100Badge = await page.locator("text=100% wymagań CKE").first().isVisible().catch(() => false);
  if (!has100Badge) failures.push(`[${label}] Missing '100% wymagań CKE' badge on Biology PR course`);
  const hasFreeMod1 = await page.locator("[data-testid='course-free-mod1-badge']").first().isVisible().catch(() => false);
  if (!hasFreeMod1) failures.push(`[${label}] Missing 'Moduł 1 — Darmowy dostęp' badge for guest on Biology PR`);
  await verifyActiveLessonAudioFetch(page, `${label}-audio`, failures);

  // Toggle 'Do powtórki' bookmark on initial free Lesson 1 (bio-m1-l1)
  const bookmarkBtn = page.locator("[data-testid='lesson-bookmark-btn']").first();
  await bookmarkBtn.click();
  await page.waitForTimeout(150);
  const bookmarkedTabText = await page.locator("[data-testid='syllabus-filter-bookmarked']").innerText();
  if (!bookmarkedTabText.includes("Do powtórki (1)")) {
    failures.push(`[${label}] Expected 'Do powtórki (1)' after bookmarking, got '${bookmarkedTabText}'`);
  }

  // Verify Module 1 Lesson 1 is 100% UNLOCKED for guests (traps, audio, deep-links, drills)
  const lessonState = await page.evaluate(() => {
    const panel = document.querySelector("#active-lesson-panel");
    const txt = (panel?.textContent || "").trim();
    const zeroTraps = panel?.querySelectorAll("[data-testid='cke-trap-zero']").length ?? 0;
    const oneTraps = panel?.querySelectorAll("[data-testid='cke-trap-one']").length ?? 0;
    const hasMatrix = Boolean(panel?.querySelector("[data-testid='lesson-comparison-matrix'] table"));
    const hasMethodology = Boolean(panel?.querySelector("[data-testid='lesson-methodology-box']"));
    const katexErrors = panel?.querySelectorAll(".katex-error").length ?? 0;
    const audioBtn = Boolean(panel?.querySelector("[data-testid='course-audio-play-btn']"));
    const hasTheoryLink = Boolean(panel?.querySelector("a[href^='/theory/biologia/']"));
    const hasCkeLink = Boolean(panel?.querySelector("a[href^='/matura/biologia?arkusz=']"));
    const hasPaywall = Boolean(panel?.querySelector("[data-testid='course-soft-paywall']"));
    return {
      hasHeading: txt.includes("Czasowniki operacyjne CKE"),
      zeroTraps,
      oneTraps,
      hasMatrix,
      hasMethodology,
      katexErrors,
      audioBtn,
      hasTheoryLink,
      hasCkeLink,
      hasPaywall,
    };
  });

  if (!lessonState.hasHeading || lessonState.hasPaywall) {
    failures.push(`[${label}] Module 1 Lesson 1 should be unlocked for guests: ${JSON.stringify(lessonState)}`);
  }
  if (lessonState.zeroTraps < 4 || lessonState.oneTraps < 4) {
    failures.push(`[${label}] Expected >=4 0pkt vs 1pkt traps in Mod 1 Lesson 1, got ${JSON.stringify(lessonState)}`);
  }
  if (!lessonState.hasMatrix || !lessonState.hasMethodology || lessonState.katexErrors > 0) {
    failures.push(`[${label}] Missing comparison matrix / methodology box or KaTeX error: ${JSON.stringify(lessonState)}`);
  }
  if (!lessonState.audioBtn) failures.push(`[${label}] Missing 60-sec Zofia audio play button`);
  if (!lessonState.hasTheoryLink || !lessonState.hasCkeLink) {
    failures.push(`[${label}] Missing deep-links in Mod 1 Lesson 1: ${JSON.stringify(lessonState)}`);
  }

  // Capture Module 1 masterclass matrix + methodology box + 0 vs 1 pkt view
  await page.locator("[data-testid='lesson-comparison-matrix']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-bio-matrix-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  await page.locator("[data-testid='cke-trap-zero']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-bio-lesson-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  // Interact with Prawda/Fałsz drill (bio-m1-l1-tf has isTrue: false) + Open-rubric drill + CKE checklist on unlocked Mod 1 Lesson 1
  const tfFalseBtn = page.locator("[data-testid='drill-tf-false']").first();
  await tfFalseBtn.scrollIntoViewIfNeeded();
  await tfFalseBtn.click();
  await page.waitForTimeout(150);

  const openArea = page.locator("[data-testid='drill-open-textarea']").first();
  await openArea.scrollIntoViewIfNeeded();
  await openArea.fill("Porównano zawartość chlorofilem między siewkami na świetle i w ciemności.");
  const revealBtn = page.locator("[data-testid='drill-open-reveal']").first();
  await revealBtn.click();
  await page.waitForTimeout(180);

  const check0 = page.locator("[data-testid='drill-rubric-check-0']").first();
  await check0.click();
  await page.waitForTimeout(150);

  const drillResult = await page.evaluate(() => {
    const panelText = document.querySelector("#active-lesson-panel")?.innerText || "";
    return {
      hasTfFeedback: /ocena CKE|Wyjaśnienie CKE/i.test(panelText),
      hasRubricModel: /Wzorzec odpowiedzi CKE/i.test(panelText),
      hasRubricScore: /Trafione elementy klucza:\s*1\s*\//i.test(panelText),
    };
  });
  if (!drillResult.hasTfFeedback || !drillResult.hasRubricModel || !drillResult.hasRubricScore) {
    failures.push(`[${label}] Interactive drill verification failed: ${JSON.stringify(drillResult)}`);
  }

  await checkCommonPageDefects(page, `${label}-after-drills`, failures);
  await page.locator("[data-testid='drill-open-reveal']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(150);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-bio-drills-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  // Now expand Module 2 Lesson 5 (bio-m2-l1) as guest & verify Soft Paywall renders cleanly
  const mod2Toggle = page.locator("[data-testid='module-toggle-bio-mod-2']").first();
  await mod2Toggle.scrollIntoViewIfNeeded();
  if ((await mod2Toggle.getAttribute("aria-expanded")) !== "true") {
    await mod2Toggle.click();
    await page.waitForTimeout(180);
  }
  const l5Btn = page.locator("[data-testid='lesson-nav-bio-m2-l1']").first();
  await l5Btn.scrollIntoViewIfNeeded();
  await l5Btn.click();
  await page.waitForTimeout(260);

  const paywallCheck = await page.evaluate(() => {
    const pw = document.querySelector("[data-testid='course-soft-paywall']");
    if (!pw) return { visible: false };
    const text = pw.textContent || "";
    return {
      visible: true,
      has159: text.includes("159 zł"),
      has249: text.includes("249 zł"),
      hasParentBtn: Boolean(pw.querySelector("[data-testid='paywall-parent-link-btn']")),
    };
  });
  if (!paywallCheck.visible || !paywallCheck.has159 || !paywallCheck.has249 || !paywallCheck.hasParentBtn) {
    failures.push(`[${label}] Soft paywall missing on locked Module 2 Lesson 5: ${JSON.stringify(paywallCheck)}`);
  }
  await checkCommonPageDefects(page, `${label}-paywall`, failures);
  if (theme === "dark" && viewportTag === "mobile") {
    await page.locator("[data-testid='paywall-buy-single']").scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "paywall-dark-mobile.png"),
      fullPage: false,
    });
  }

  if (pageErrors.length > 0) {
    failures.push(`[${label}] Uncaught pageerror(s): ${pageErrors.join(" | ")}`);
  }
  await page.close();
}

async function auditChemistryCoursePage(context, label, theme, viewportTag, failures) {
  const page = await applyThemeAndOpen(context, theme, "/kursy/matura-chemia-rozszerzona");
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await checkCommonPageDefects(page, `${label}-initial`, failures);

  const modCount = await page.locator("[data-testid^='module-toggle-chem-mod-']").count();
  const readinessText = await page.locator("[data-testid='course-readiness-bar']").innerText();
  if (modCount !== 10 || !readinessText.includes("/ 40 lekcji") || !readinessText.includes("Wszystkie (40)")) {
    failures.push(`[${label}] Chemistry PR expected 10/40, got mods=${modCount} bar=${readinessText}`);
  }
  const has100Badge = await page.locator("text=100% wymagań CKE").first().isVisible().catch(() => false);
  if (!has100Badge) failures.push(`[${label}] Missing '100% wymagań CKE' badge on Chemistry PR course`);

  // Verify Module 1 Lesson 1 (chem-m1-l1) is 100% FREE & UNLOCKED with workedExamples, matrix, methodology, KaTeX, traps & audio
  const chemState = await page.evaluate(() => {
    const panel = document.querySelector("#active-lesson-panel");
    const katexCount = panel?.querySelectorAll(".katex").length ?? 0;
    const katexErrors = panel?.querySelectorAll(".katex-error").length ?? 0;
    const zeroTraps = panel?.querySelectorAll("[data-testid='cke-trap-zero']").length ?? 0;
    const oneTraps = panel?.querySelectorAll("[data-testid='cke-trap-one']").length ?? 0;
    const hasWorkedExamples = Boolean(panel?.querySelector("[data-testid='lesson-worked-examples']"));
    const hasMatrix = Boolean(panel?.querySelector("[data-testid='lesson-comparison-matrix']"));
    const hasMethodology = Boolean(panel?.querySelector("[data-testid='lesson-methodology-box']"));
    const hasPaywall = Boolean(panel?.querySelector("[data-testid='course-soft-paywall']"));
    return {
      katexCount,
      katexErrors,
      zeroTraps,
      oneTraps,
      hasWorkedExamples,
      hasMatrix,
      hasMethodology,
      hasPaywall,
    };
  });
  if (
    chemState.hasPaywall ||
    chemState.katexCount < 6 ||
    chemState.katexErrors > 0 ||
    chemState.zeroTraps < 4 ||
    chemState.oneTraps < 4 ||
    !chemState.hasWorkedExamples ||
    !chemState.hasMatrix ||
    !chemState.hasMethodology
  ) {
    failures.push(`[${label}] Chemistry Module 1 Lesson 1 state check failed: ${JSON.stringify(chemState)}`);
  }
  await verifyActiveLessonAudioFetch(page, `${label}-audio`, failures);
  await checkCommonPageDefects(page, `${label}-m1l1`, failures);

  await page.locator("[data-testid='lesson-worked-examples']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-chem-worked-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  await page.locator("[data-testid='lesson-comparison-matrix']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-chem-matrix-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  await page.locator("[data-testid='cke-trap-zero']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-chem-lesson-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  // Interact with Prawda/Fałsz drill + Open-rubric drill + CKE checklist on unlocked Chemistry Mod 1 Lesson 1
  const tfTrueBtn = page.locator("[data-testid='drill-tf-true']").first();
  await tfTrueBtn.scrollIntoViewIfNeeded();
  await tfTrueBtn.click();
  await page.waitForTimeout(150);

  const openArea = page.locator("[data-testid='drill-open-textarea']").first();
  await openArea.scrollIntoViewIfNeeded();
  await openArea.fill("Osad Cu(OH)2 roztwarza się w kwasie z utworzeniem jonów Cu2+ i wody.");
  const revealBtn = page.locator("[data-testid='drill-open-reveal']").first();
  await revealBtn.click();
  await page.waitForTimeout(180);

  const check0 = page.locator("[data-testid='drill-rubric-check-0']").first();
  await check0.click();
  await page.waitForTimeout(150);

  const drillResult = await page.evaluate(() => {
    const panel = document.querySelector("#active-lesson-panel");
    const panelText = panel?.innerText || "";
    const katexErrors = panel?.querySelectorAll(".katex-error").length ?? 0;
    return {
      hasTfFeedback: /ocena CKE|Poprawna odpowiedź/i.test(panelText),
      hasRubricModel: /Wzorzec odpowiedzi CKE/i.test(panelText),
      hasRubricScore: /Trafione elementy klucza:\s*1\s*\//i.test(panelText),
      katexErrors,
    };
  });
  if (
    !drillResult.hasTfFeedback ||
    !drillResult.hasRubricModel ||
    !drillResult.hasRubricScore ||
    drillResult.katexErrors > 0
  ) {
    failures.push(`[${label}] Chemistry interactive drill verification failed: ${JSON.stringify(drillResult)}`);
  }

  await checkCommonPageDefects(page, `${label}-after-drills`, failures);
  await page.locator("[data-testid='drill-open-reveal']").first().scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(150);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `kursy-chem-drills-${theme}-${viewportTag}.png`),
    fullPage: false,
  });

  // Expand Module 2 Lesson 5 (chem-m2-l1) as guest & verify Soft Paywall renders cleanly
  const mod2Toggle = page.locator("[data-testid='module-toggle-chem-mod-2']").first();
  await mod2Toggle.scrollIntoViewIfNeeded();
  if ((await mod2Toggle.getAttribute("aria-expanded")) !== "true") {
    await mod2Toggle.click();
    await page.waitForTimeout(180);
  }
  await page.locator("[data-testid='lesson-nav-chem-m2-l1']").first().click();
  await page.waitForTimeout(240);
  const hasPaywall = await page.locator("[data-testid='course-soft-paywall']").isVisible().catch(() => false);
  if (!hasPaywall) {
    failures.push(`[${label}] Expected Soft Paywall on locked Chemistry Module 2 Lesson 5`);
  }

  if (pageErrors.length > 0) {
    failures.push(`[${label}] Uncaught pageerror(s): ${pageErrors.join(" | ")}`);
  }
  await page.close();
}

const CHEM_AUDIT_CHAPTERS = [
  [
    "chemia-d2",
    "/theory/chemia/chem2-czesc-12-pierwiastki-bloku-d-mangan-chrom-zelazo-miedz-i-zwiazki-kompleksowe",
  ],
  [
    "chemia-d4",
    "/theory/chemia/chem4-czesc-1-estry-estryfikacja-fischera-izotop-18o-i-hydroliza-kwasowa-oraz-zasadowa",
  ],
];

async function auditAuthAndCoursesE2E(browser, failures) {
  // 1. Desktop Light 1440x900: No Informatyka on /, /theory, /matura, /kursy + Bundle & Discord checks
  const ctxDesk = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  for (const [slug, route] of [
    ["home", "/"],
    ["theory", "/theory"],
    ["matura", "/matura"],
  ]) {
    const checkPage = await applyThemeAndOpen(ctxDesk, "light", route);
    const hasInfo = await checkPage.evaluate(() => /informatyk/i.test(document.body.innerText || ""));
    if (hasInfo) {
      failures.push(`[e2e-no-informatyka] Residual 'Informatyka' text found on ${route} (${slug})`);
    }
    await checkPage.close();
  }

  const deskKursy = await applyThemeAndOpen(ctxDesk, "light", "/kursy");
  const splitCheck = await deskKursy.evaluate(() => {
    const avail = document.querySelectorAll("[data-testid^='available-course-card-']").length;
    const upcoming = document.querySelectorAll("[data-testid^='upcoming-course-card-']").length;
    const bodyText = document.body.innerText || "";
    const hasHeadingAvail = bodyText.includes("Dostępne teraz — 100% wymagań CKE");
    const hasHeadingUp = bodyText.includes("Planowane kursy — dostępne w przyszłości");
    const hasBundle = Boolean(document.querySelector("[data-testid='featured-bundle-card']")) && bodyText.includes("249 zł");
    const hasDiscord = Boolean(document.querySelector("[data-testid='discord-community-card']"));
    const hasInfo = /informatyk/i.test(bodyText);
    return { avail, upcoming, hasHeadingAvail, hasHeadingUp, hasBundle, hasDiscord, hasInfo };
  });
  if (
    splitCheck.avail !== 2 ||
    splitCheck.upcoming !== 4 ||
    !splitCheck.hasHeadingAvail ||
    !splitCheck.hasHeadingUp ||
    !splitCheck.hasBundle ||
    !splitCheck.hasDiscord ||
    splitCheck.hasInfo
  ) {
    failures.push(`[e2e-kursy-split] Unexpected catalog/bundle/discord state: ${JSON.stringify(splitCheck)}`);
  }

  await deskKursy
    .locator("[data-testid='featured-bundle-card']")
    .scrollIntoViewIfNeeded()
    .catch(() => {});
  await deskKursy.waitForTimeout(220);
  await deskKursy.screenshot({
    path: path.join(SCREENSHOT_DIR, "kursy-bundle-light-desktop.png"),
    fullPage: false,
  });

  await deskKursy
    .locator("[data-testid='courses-upcoming-section']")
    .scrollIntoViewIfNeeded()
    .catch(() => {});
  await deskKursy.waitForTimeout(250);
  await deskKursy.screenshot({
    path: path.join(SCREENSHOT_DIR, "kursy-upcoming-light-desktop.png"),
    fullPage: false,
  });

  // Removed Informatyka & legacy biochemia-sportu course redirect guards
  for (const legacySlug of [
    "matura-informatyka-rozszerzona",
    "biochemia-sportu-i-suplementacja-evidence-based",
  ]) {
    await deskKursy.goto(`${BASE_URL}/kursy/${legacySlug}`, {
      waitUntil: "load",
      timeout: 45000,
    });
    if (!deskKursy.url().endsWith("/kursy")) {
      failures.push(`[e2e-legacy-course-redirect] Expected /kursy/${legacySlug} -> /kursy, got ${deskKursy.url()}`);
    }
  }

  // Direct URL guard for coming_soon course
  await deskKursy.goto(`${BASE_URL}/kursy/matura-fizyka-rozszerzona`, {
    waitUntil: "load",
    timeout: 45000,
  });
  await deskKursy
    .waitForSelector("[data-testid='course-coming-soon-view']", { timeout: 10000 })
    .catch(() => {
      failures.push("[e2e-coming-soon-guard] /kursy/matura-fizyka-rozszerzona did not render CourseComingSoonView");
    });
  await deskKursy.close();
  await ctxDesk.close();

  // 2. Mobile 390x844 Checkout (/platnosc) + Legal Pages (/regulamin, /polityka-prywatnosci) + E2E Purchase Unlock
  const ctxE2E = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });

  // Check /platnosc consent enforcement & 0px overflow
  const payPage = await applyThemeAndOpen(ctxE2E, "light", "/platnosc?product=pakiet-biologia-chemia");
  await payPage.waitForSelector("[data-testid='checkout-summary-card']", { timeout: 10000 });
  await payPage.locator("[data-testid='checkout-submit-btn']").click();
  await payPage.waitForSelector("[data-testid='checkout-error-alert']", { timeout: 5000 });
  await payPage.locator("[data-testid='checkout-consent-checkbox']").check();
  await checkCommonPageDefects(payPage, "platnosc-light-mob", failures);
  await payPage.screenshot({
    path: path.join(SCREENSHOT_DIR, "platnosc-light-mobile.png"),
    fullPage: false,
  });
  await payPage.close();

  // Check legal pages on 390px and 360px
  for (const [legalRoute, testId] of [
    ["/regulamin", "legal-regulamin-article"],
    ["/polityka-prywatnosci", "legal-privacy-article"],
  ]) {
    const lp = await applyThemeAndOpen(ctxE2E, "light", legalRoute);
    await lp.waitForSelector(`[data-testid='${testId}']`, { timeout: 10000 });
    await checkCommonPageDefects(lp, `${legalRoute}-light-mob`, failures);
    await lp.close();
  }

  const testEmail = `anna.qa.${Date.now()}@example.com`;
  const page = await applyThemeAndOpen(ctxE2E, "light", "/kursy");

  await page.waitForSelector("[data-testid='topbar-login-btn']", { timeout: 10000 });
  const interestBtn = page.locator("[data-testid='interest-btn-matura-fizyka-rozszerzona']");
  await interestBtn.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await interestBtn.click();

  await page.waitForSelector("[data-testid='auth-modal']", { timeout: 10000 });
  const bannerText = await page
    .locator("[data-testid='auth-pending-course-banner']")
    .innerText()
    .catch(() => "");
  if (!bannerText.includes("Matura z Fizyki PR")) {
    failures.push(`[e2e-auth-modal] Missing pending course banner text: ${bannerText}`);
  }
  await checkCommonPageDefects(page, "auth-modal-light-mob", failures);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, "auth-modal-light-mobile.png"),
    fullPage: false,
  });

  await page.locator("[data-testid='auth-imie-input']").fill("Anna");
  await page.locator("[data-testid='auth-email-input']").fill(testEmail);
  await page.locator("[data-testid='auth-password-input']").fill("BezpieczneHaslo123!");
  await page.locator("[data-testid='auth-submit-btn']").click();

  await page.waitForSelector("[data-testid='auth-modal']", { state: "detached", timeout: 12000 });
  await page.waitForSelector("[data-testid='topbar-user-pill']", { timeout: 10000 });

  await page.waitForFunction(
    () => {
      const btn = document.querySelector("[data-testid='interest-btn-matura-fizyka-rozszerzona']");
      const cnt = document.querySelector("[data-testid='interest-count-matura-fizyka-rozszerzona']");
      return Boolean(
        btn &&
          (btn.textContent || "").includes("Zainteresowanie zapisane") &&
          cnt &&
          (cnt.textContent || "").includes("1 osoba zainteresowana"),
      );
    },
    null,
    { timeout: 10000 },
  );

  // Switch to dark theme on /kursy after reload to test HttpOnly persistence + capture dark mobile upcoming view
  await page.evaluate(() => {
    localStorage.setItem("theme", "dark");
    document.documentElement.classList.add("dark");
  });
  await page.reload({ waitUntil: "load", timeout: 45000 });
  await page.evaluate(() => {
    localStorage.setItem("theme", "dark");
    document.documentElement.classList.add("dark");
  });
  await page.addStyleTag({
    content: "nextjs-portal { display: none !important; pointer-events: none !important; }",
  }).catch(() => {});

  await page.waitForSelector("[data-testid='topbar-user-pill']", { timeout: 10000 });
  const persistedText = await page
    .locator("[data-testid='interest-btn-matura-fizyka-rozszerzona']")
    .innerText();
  if (!persistedText.includes("Zainteresowanie zapisane")) {
    failures.push(`[e2e-persist] Interest state did not persist after reload: ${persistedText}`);
  }
  await page
    .locator("[data-testid='upcoming-course-card-matura-fizyka-rozszerzona']")
    .scrollIntoViewIfNeeded()
    .catch(() => {});
  await page.waitForTimeout(250);
  await checkCommonPageDefects(page, "kursy-upcoming-dark-mob", failures);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, "kursy-upcoming-dark-mobile.png"),
    fullPage: false,
  });

  // Navigate to /konto in dark mode (verify Discord Matura 90%+ card & observed course)
  await page.goto(`${BASE_URL}/konto`, { waitUntil: "load", timeout: 45000 });
  await page.evaluate(() => {
    localStorage.setItem("theme", "dark");
    document.documentElement.classList.add("dark");
  });
  await page.addStyleTag({
    content: "nextjs-portal { display: none !important; pointer-events: none !important; }",
  }).catch(() => {});
  await page.waitForSelector("[data-testid='account-profile-card']", { timeout: 10000 });
  await page.waitForSelector("[data-testid='discord-community-card']", { timeout: 10000 });
  await page.waitForSelector("[data-testid='observed-course-matura-fizyka-rozszerzona']", { timeout: 10000 });
  const kontoText = await page.locator("body").innerText();
  if (!kontoText.includes("Anna") || !kontoText.includes(testEmail)) {
    failures.push("[e2e-konto] Logged-in /konto missing student name or email");
  }
  await checkCommonPageDefects(page, "konto-dark-mob", failures);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, "konto-dark-mobile.png"),
    fullPage: false,
  });
  await page
    .locator("[data-testid='discord-community-card']")
    .scrollIntoViewIfNeeded()
    .catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, "konto-discord-dark-mobile.png"),
    fullPage: false,
  });

  // Signed Stripe webhook E2E -> instant unlock of BOTH Biology PR & Chemistry PR!
  const webhookPayload = JSON.stringify({
    id: `evt_qa_${Date.now()}`,
    type: "checkout.session.completed",
    data: {
      object: {
        id: `cs_qa_${Date.now()}`,
        payment_status: "paid",
        amount_total: 24900,
        customer_email: testEmail,
        payment_method_types: ["blik", "p24"],
        metadata: {
          user_id: "",
          email: testEmail,
          product_slug: "pakiet-biologia-chemia",
          amount_pln: "249",
        },
      },
    },
  });
  const ts = Math.floor(Date.now() / 1000);
  const sig = crypto
    .createHmac("sha256", "whsec_dev_local_test_secret")
    .update(`${ts}.${webhookPayload}`, "utf8")
    .digest("hex");

  const whRes = await page.request.post(`${BASE_URL}/api/webhooks/stripe`, {
    headers: {
      "Content-Type": "application/json",
      "stripe-signature": `t=${ts},v1=${sig}`,
    },
    data: webhookPayload,
  });
  if (whRes.status() !== 200) {
    failures.push(`[e2e-stripe-webhook] Webhook returned HTTP ${whRes.status()}`);
  }

  // Verify Biology PR Module 6 Lesson 21 (bio-m6-l1) is now UNLOCKED for Anna
  await page.goto(`${BASE_URL}/kursy/matura-biologia-rozszerzona`, {
    waitUntil: "load",
    timeout: 45000,
  });
  await page.waitForSelector("[data-testid='course-full-access-badge']", { timeout: 10000 });
  const bioMod6 = page.locator("[data-testid='module-toggle-bio-mod-6']").first();
  await bioMod6.scrollIntoViewIfNeeded();
  if ((await bioMod6.getAttribute("aria-expanded")) !== "true") {
    await bioMod6.click();
    await page.waitForTimeout(180);
  }
  await page.locator("[data-testid='lesson-nav-bio-m6-l1']").first().click();
  await page.waitForTimeout(300);
  const bioUnlockedState = await page.evaluate(() => {
    const panel = document.querySelector("#active-lesson-panel");
    return {
      hasPaywall: Boolean(panel?.querySelector("[data-testid='course-soft-paywall']")),
      figureSvg: panel?.querySelectorAll("figure svg").length ?? 0,
      hasAtlas: Boolean(panel?.querySelector("a[href='/atlas']")),
    };
  });
  if (bioUnlockedState.hasPaywall || bioUnlockedState.figureSvg < 1 || !bioUnlockedState.hasAtlas) {
    failures.push(`[e2e-unlock-bio] Biology M6L1 not unlocked after webhook: ${JSON.stringify(bioUnlockedState)}`);
  }

  // Verify Chemistry PR Module 4 Lesson 1 (chem-m4-l1) is now UNLOCKED for Anna
  await page.goto(`${BASE_URL}/kursy/matura-chemia-rozszerzona`, {
    waitUntil: "load",
    timeout: 45000,
  });
  await page.waitForSelector("[data-testid='course-full-access-badge']", { timeout: 10000 });
  const chemMod4 = page.locator("[data-testid='module-toggle-chem-mod-4']").first();
  await chemMod4.scrollIntoViewIfNeeded();
  if ((await chemMod4.getAttribute("aria-expanded")) !== "true") {
    await chemMod4.click();
    await page.waitForTimeout(180);
  }
  await page.locator("[data-testid='lesson-nav-chem-m4-l1']").first().click();
  await page.waitForTimeout(300);
  const chemUnlockedState = await page.evaluate(() => {
    const panel = document.querySelector("#active-lesson-panel");
    return {
      hasPaywall: Boolean(panel?.querySelector("[data-testid='course-soft-paywall']")),
      figureSvg: panel?.querySelectorAll("figure svg").length ?? 0,
      katex: panel?.querySelectorAll(".katex").length ?? 0,
    };
  });
  if (chemUnlockedState.hasPaywall || chemUnlockedState.figureSvg < 1 || chemUnlockedState.katex < 2) {
    failures.push(`[e2e-unlock-chem] Chemistry M4L1 not unlocked after webhook: ${JSON.stringify(chemUnlockedState)}`);
  }

  // Return to /konto, verify Logout & guest state restores cleanly
  await page.goto(`${BASE_URL}/konto`, { waitUntil: "load", timeout: 45000 });
  await page.waitForSelector("[data-testid='account-logout-btn']", { timeout: 10000 });
  await page.locator("[data-testid='account-logout-btn']").click();
  await page.waitForSelector("[data-testid='account-guest-card']", { timeout: 10000 });
  await page.waitForSelector("[data-testid='topbar-login-btn']", { timeout: 10000 });

  await page.close();
  await ctxE2E.close();
}

async function main() {
  ensureCleanDir(SCREENSHOT_DIR);

  // Clean stale Next dev lock if present
  const lockPath = path.join(ROOT, ".next", "dev", "lock");
  if (fs.existsSync(lockPath)) {
    try { fs.rmSync(lockPath, { force: true }); } catch {}
  }

  const crmPath = path.join(ROOT, ".tmp-dev-crm.json");
  if (fs.existsSync(crmPath)) {
    try { fs.rmSync(crmPath, { force: true }); } catch {}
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
        ["theory-chemia", "/theory/chemia"],
        ["theory-fizjologia", "/theory/fizjologia"],
      ]) {
        const p = await applyThemeAndOpen(ctx100, theme, route);
        await checkCommonPageDefects(p, `${slug}-${theme}-d100`, failures);
        if (slug === "matura-fizyka") {
          const hasComingSoon = await p.locator("text=W przygotowaniu").first().isVisible().catch(() => false);
          if (!hasComingSoon) failures.push(`[${slug}-${theme}-d100] Missing 'W przygotowaniu' status`);
        }
        if (slug === "theory-chemia") {
          await auditTheoryChemia(p, `${slug}-${theme}-d100`, failures);
        }
        if (slug === "theory-fizjologia") {
          const physCheck = await p.evaluate(() => {
            const buttons = document.querySelectorAll(".textbook-welcome__domain-btn").length;
            const txt = document.body.innerText || "";
            const hasSub = txt.includes("Wprowadzenie") && txt.includes("Krążenie") && txt.includes("Układ odpornościowy");
            return { buttons, hasSub };
          });
          if (physCheck.buttons !== 4 || !physCheck.hasSub) {
            failures.push(`[theory-fizjologia-${theme}-d100] Expected 4 physiology sections + subchapter chips: ${JSON.stringify(physCheck)}`);
          }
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

      // Desktop 100% Chemistry KaTeX chapters
      for (const [chemSlug, chemRoute] of CHEM_AUDIT_CHAPTERS) {
        const cp = await applyThemeAndOpen(ctx100, theme, chemRoute);
        await checkCommonPageDefects(cp, `${chemSlug}-${theme}-d100`, failures);
        await auditChemistryChapter(cp, `${chemSlug}-${theme}-d100`, failures);
        await cp.locator(".chem-equation-block").first().evaluate((el) => el.scrollIntoView({ block: "center" })).catch(() => {});
        await cp.waitForTimeout(200);
        await cp.screenshot({ path: path.join(SCREENSHOT_DIR, `${chemSlug}-${theme}-desktop100.png`), fullPage: false });
        await cp.close();
      }

      // Desktop 100% CKE Biologia 2024 page 4, page 6 (pen-underline), page 7 (pen-circle)
      const bioP100 = await applyThemeAndOpen(ctx100, theme, "/matura/biologia?arkusz=biologia-2024-maj-f2023&rok=2024");
      await openBio2024Page4(bioP100);
      await checkCommonPageDefects(bioP100, `bio2024-p4-${theme}-d100`, failures);
      await auditBio2024Page4(bioP100, `bio2024-p4-${theme}-d100`, failures, 13.0, 13.0);
      const sheetCanvas = bioP100.locator("[aria-label^='Odpowiedź do zadania']").first().locator("xpath=..");
      await sheetCanvas.scrollIntoViewIfNeeded().catch(() => {});
      await bioP100.waitForTimeout(200);
      await bioP100.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p4-${theme}-desktop100.png`), fullPage: false });

      await auditBio2024Page6(bioP100, `bio2024-p6-${theme}-d100`, failures);
      await bioP100.locator("[data-overlay-kind='pen-underline']").first().scrollIntoViewIfNeeded().catch(() => {});
      await bioP100.waitForTimeout(200);
      await bioP100.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p6-${theme}-desktop100.png`), fullPage: false });

      await auditBio2024Page7(bioP100, `bio2024-p7-${theme}-d100`, failures);
      await bioP100.locator("[data-overlay-kind='pen-circle']").first().scrollIntoViewIfNeeded().catch(() => {});
      await bioP100.waitForTimeout(200);
      await bioP100.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p7-${theme}-desktop100.png`), fullPage: false });
      await bioP100.close();

      // Continuous reader Bio check (desktop)
      const rb100 = await applyThemeAndOpen(ctx100, theme, "/theory/biologia/bio1-czesc-17-aminokwasy-budowa-wlasciwosci-i-klasyfikacja");
      await checkCommonPageDefects(rb100, `reader-bio-${theme}-d100`, failures);
      await auditContinuousReader(rb100, `reader-bio-${theme}-d100`, failures);
      await rb100.screenshot({ path: path.join(SCREENSHOT_DIR, `reader-bio-${theme}-desktop100.png`), fullPage: false });
      await rb100.close();

      await auditBiologyCoursePage(ctx100, `kursy-bio-${theme}-d100`, theme, "desktop", failures);
      await auditChemistryCoursePage(ctx100, `kursy-chem-${theme}-d100`, theme, "desktop", failures);
      await ctx100.close();

      // 2. Desktop 150% Zoom simulation (960x600 @ deviceScaleFactor 1.5)
      const ctx150 = await browser.newContext({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 1.5 });
      for (const [slug, route] of [
        ["home", "/"],
        ["theory", "/theory"],
        ["theory-chemia", "/theory/chemia"],
        ["theory-fizjologia", "/theory/fizjologia"],
        ["kursy", "/kursy"],
        ["matura", "/matura"],
      ]) {
        const p150 = await applyThemeAndOpen(ctx150, theme, route);
        await checkCommonPageDefects(p150, `${slug}-${theme}-d150`, failures);
        if (slug === "theory-chemia") {
          await auditTheoryChemia(p150, `${slug}-${theme}-d150`, failures);
        }
        await p150.screenshot({ path: path.join(SCREENSHOT_DIR, `${slug}-${theme}-desktop150.png`), fullPage: false });
        await p150.close();
      }

      for (const [chemSlug, chemRoute] of CHEM_AUDIT_CHAPTERS) {
        const cp150 = await applyThemeAndOpen(ctx150, theme, chemRoute);
        await checkCommonPageDefects(cp150, `${chemSlug}-${theme}-d150`, failures);
        await auditChemistryChapter(cp150, `${chemSlug}-${theme}-d150`, failures);
        await cp150.locator(".chem-equation-block").first().evaluate((el) => el.scrollIntoView({ block: "center" })).catch(() => {});
        await cp150.waitForTimeout(200);
        await cp150.screenshot({ path: path.join(SCREENSHOT_DIR, `${chemSlug}-${theme}-desktop150.png`), fullPage: false });
        await cp150.close();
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
        ["theory-chemia", "/theory/chemia"],
        ["theory-fizjologia", "/theory/fizjologia"],
        ["kursy", "/kursy"],
        ["matura", "/matura"],
        ["theory-fizyka", "/theory/fizyka#sekcja-matura"],
        ["reader-bio", "/theory/biologia/bio1-czesc-17-aminokwasy-budowa-wlasciwosci-i-klasyfikacja"],
      ]) {
        const mp = await applyThemeAndOpen(ctxMob, theme, route);
        await checkCommonPageDefects(mp, `${slug}-${theme}-mob`, failures);
        if (slug === "theory-chemia") {
          await auditTheoryChemia(mp, `${slug}-${theme}-mob`, failures);
        }
        if (slug === "theory-fizyka") {
          const coming = mp.locator("#sekcja-matura");
          await coming.scrollIntoViewIfNeeded().catch(() => {});
          await mp.waitForTimeout(250);
          const hasComing = await mp.locator("text=W przygotowaniu").first().isVisible().catch(() => false);
          if (!hasComing) failures.push(`[theory-fizyka-${theme}-mob] Missing Coming Soon in #sekcja-matura`);
        }
        if (slug === "reader-bio") {
          await auditContinuousReader(mp, `${slug}-${theme}-mob`, failures);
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

      // Mobile Chemistry KaTeX chapters
      for (const [chemSlug, chemRoute] of CHEM_AUDIT_CHAPTERS) {
        const cm = await applyThemeAndOpen(ctxMob, theme, chemRoute);
        await checkCommonPageDefects(cm, `${chemSlug}-${theme}-mob`, failures);
        await auditChemistryChapter(cm, `${chemSlug}-${theme}-mob`, failures);
        await cm.locator(".chem-equation-block").first().evaluate((el) => el.scrollIntoView({ block: "center" })).catch(() => {});
        await cm.waitForTimeout(200);
        await cm.screenshot({ path: path.join(SCREENSHOT_DIR, `${chemSlug}-${theme}-mobile.png`), fullPage: false });
        await cm.close();
      }

      // Mobile CKE Biologia 2024 page 4, 6, 7
      const bioMob = await applyThemeAndOpen(ctxMob, theme, "/matura/biologia?arkusz=biologia-2024-maj-f2023&rok=2024");
      await openBio2024Page4(bioMob);
      await checkCommonPageDefects(bioMob, `bio2024-p4-${theme}-mob`, failures);
      await auditBio2024Page4(bioMob, `bio2024-p4-${theme}-mob`, failures, 13.0, 6.7);
      const mobCanvas = bioMob.locator("[aria-label^='Odpowiedź do zadania']").first().locator("xpath=..");
      await mobCanvas.scrollIntoViewIfNeeded().catch(() => {});
      await bioMob.waitForTimeout(200);
      await bioMob.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p4-${theme}-mobile.png`), fullPage: false });

      await auditBio2024Page6(bioMob, `bio2024-p6-${theme}-mob`, failures);
      await bioMob.locator("[data-overlay-kind='pen-underline']").first().scrollIntoViewIfNeeded().catch(() => {});
      await bioMob.waitForTimeout(200);
      await bioMob.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p6-${theme}-mobile.png`), fullPage: false });

      await auditBio2024Page7(bioMob, `bio2024-p7-${theme}-mob`, failures);
      await bioMob.locator("[data-overlay-kind='pen-circle']").first().scrollIntoViewIfNeeded().catch(() => {});
      await bioMob.waitForTimeout(200);
      await bioMob.screenshot({ path: path.join(SCREENSHOT_DIR, `bio2024-p7-${theme}-mobile.png`), fullPage: false });
      await bioMob.close();

      // Capture mobile Sidebar drawer (Light & Dark) verifying 4x4 subject symmetry
      const sbPage = await applyThemeAndOpen(ctxMob, theme, "/");
      const menuBtn = sbPage.locator(".topbar-hamburger, button[aria-label*='Menu'], button[aria-label*='menu']").first();
      if (await menuBtn.isVisible().catch(() => false)) {
        await menuBtn.click();
        await sbPage.waitForSelector(".mobile-drawer--open", { timeout: 5000 });
        await sbPage.waitForTimeout(200);
        const physAcc = sbPage.locator(".sidebar-accordion__trigger", { hasText: "Fizjologia" }).first();
        if (await physAcc.isVisible().catch(() => false)) {
          await physAcc.click();
          await sbPage.waitForTimeout(200);
        }
        const chemAcc = sbPage.locator(".sidebar-accordion__trigger", { hasText: "Chemia" }).first();
        if (await chemAcc.isVisible().catch(() => false)) {
          await chemAcc.click();
          await sbPage.waitForTimeout(200);
        }
        await sbPage.screenshot({ path: path.join(SCREENSHOT_DIR, `sidebar-mobile-${theme}.png`), fullPage: false });
      }
      await sbPage.close();

      await auditBiologyCoursePage(ctxMob, `kursy-bio-${theme}-mob`, theme, "mobile", failures);
      await auditChemistryCoursePage(ctxMob, `kursy-chem-${theme}-mob`, theme, "mobile", failures);

      // Mobile Atlas HUD + Tools Popover + Compact/Expanded Mobile Inspector + 3-Structure Isolation Framing
      const atlasMob = await applyThemeAndOpen(ctxMob, theme, "/atlas");
      await openAtlasExplorer(atlasMob);
      await waitForAtlasReady(atlasMob);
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

      // Isolate 3 distinct anatomical structures spanning opposite ends of the body & verify mobile safe viewport bounds
      for (const [isoSlug, queryText, itemText] of [
        ["vastus", "obszerny boczny", "Lewy mięsień obszerny boczny"],
        ["chest", "piersiowy większy", "Lewy mięsień piersiowy większy"],
        ["head", "mostkowo-obojczykowo-sutkowy", "Lewy mięsień mostkowo-obojczykowo-sutkowy"],
      ]) {
        const lessBtn = atlasMob.locator(".atlas-mobile-inspector button:has-text('Mniej')").first();
        if (await lessBtn.isVisible().catch(() => false)) {
          await lessBtn.click();
          await atlasMob.waitForTimeout(200);
        }

        const searchBtn = atlasMob.locator("button[aria-label*='Szukaj'], button:has-text('Szukaj')").first();
        await searchBtn.click();
        await atlasMob.waitForSelector(".atlas-search-panel input", { timeout: 6000 });
        const searchInput = atlasMob.locator(".atlas-search-panel input").first();
        await searchInput.fill(queryText);
        const targetItemSelector = `[data-slot='combobox-item']:has-text('${itemText}')`;
        await atlasMob.waitForSelector(targetItemSelector, { timeout: 8000 });
        await atlasMob.locator(targetItemSelector).first().click();
        await atlasMob.waitForSelector(".atlas-mobile-inspector", { timeout: 6000 });
        await atlasMob.waitForTimeout(200);

        const preSnap = await atlasMob.evaluate(() => window.__atlasDebug?.() ?? null);
        if (!preSnap?.isolate) {
          const isoBtn = atlasMob.locator(".atlas-mobile-inspector button:has-text('Izoluj')").first();
          await isoBtn.click();
        }
        const res = await waitForAtlasSettled(atlasMob);
        assertMobileIsolationBounds(res, `atlas-isolate-${isoSlug}-${theme}-mob`, failures);
        await auditAtlasLayout(atlasMob, `atlas-isolate-${isoSlug}-${theme}-mob`, failures);

        if (isoSlug === "vastus") {
          const inspText = await atlasMob.locator(".atlas-mobile-inspector").innerText();
          if (inspText.toLowerCase().includes("left vastus lateralis")) {
            failures.push(`[vastus-${theme}-mob] English subtitle leak in mobile inspector: ${inspText}`);
          }
          if (!inspText.includes("Lewy mięsień obszerny boczny") || !inspText.includes("Musculus vastus lateralis")) {
            failures.push(`[vastus-${theme}-mob] Expected Polish title + Latin subtitle, got: ${inspText}`);
          }
          const captionVisible = await atlasMob.locator(".atlas-scene-caption").isVisible().catch(() => false);
          if (captionVisible) {
            failures.push(`[vastus-${theme}-mob] Duplicate .atlas-scene-caption is still visible above mobile inspector`);
          }
        }

        await atlasMob.screenshot({
          path: path.join(SCREENSHOT_DIR, `atlas-isolate-mobile-${isoSlug}-${theme}.png`),
          fullPage: false,
        });
        if (theme === "dark") {
          await atlasMob.screenshot({
            path: path.join(SCREENSHOT_DIR, `atlas-isolate-${isoSlug}-mobile.png`),
            fullPage: false,
          });
        }

        if (isoSlug === "chest") {
          for (const viewKey of ["side", "top"]) {
            const viewBtn = atlasMob.locator(`.atlas-view-controls button[data-view='${viewKey}']`).first();
            await viewBtn.click();
            const vRes = await waitForAtlasSettled(atlasMob);
            assertMobileIsolationBounds(vRes, `atlas-isolate-${isoSlug}-${viewKey}-${theme}-mob`, failures, {
              minWidth: 40,
              minHeight: 40,
            });
            await atlasMob.screenshot({
              path: path.join(SCREENSHOT_DIR, `atlas-isolate-mobile-${viewKey}-${theme}.png`),
              fullPage: false,
            });
          }

          await atlasMob.locator(".atlas-view-controls button[data-view='three-quarter']").first().click();
          await waitForAtlasSettled(atlasMob);
          await atlasMob.screenshot({
            path: path.join(SCREENSHOT_DIR, `atlas-inspector-compact-${theme}-mobile.png`),
            fullPage: false,
          });

          const moreBtn = atlasMob.locator(".atlas-mobile-inspector button:has-text('Więcej')").first();
          if (await moreBtn.isVisible().catch(() => false)) {
            await moreBtn.click();
            await atlasMob.waitForTimeout(300);
            await auditAtlasLayout(atlasMob, `atlas-inspector-expanded-${theme}-mob`, failures);
            await atlasMob.screenshot({
              path: path.join(SCREENSHOT_DIR, `atlas-inspector-expanded-${theme}-mobile.png`),
              fullPage: false,
            });
          }
        }
      }
      await atlasMob.close();
      await ctxMob.close();

      // 3b. Narrow 360x800 horizontal overflow gate for Kursy (Topbar + Zaloguj się) & flagship courses
      const ctx360 = await browser.newContext({
        viewport: { width: 360, height: 800 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      const kursy360 = await applyThemeAndOpen(ctx360, theme, "/kursy");
      await checkCommonPageDefects(kursy360, `kursy-catalog-${theme}-360px`, failures);
      await kursy360.close();
      const bio360 = await applyThemeAndOpen(ctx360, theme, "/kursy/matura-biologia-rozszerzona");
      await checkCommonPageDefects(bio360, `kursy-bio-${theme}-360px`, failures);
      await bio360.close();
      const chem360 = await applyThemeAndOpen(ctx360, theme, "/kursy/matura-chemia-rozszerzona");
      await checkCommonPageDefects(chem360, `kursy-chem-${theme}-360px`, failures);
      await chem360.close();
      const pay360 = await applyThemeAndOpen(ctx360, theme, "/platnosc?product=pakiet-biologia-chemia");
      await checkCommonPageDefects(pay360, `platnosc-${theme}-360px`, failures);
      await pay360.close();
      const reg360 = await applyThemeAndOpen(ctx360, theme, "/regulamin");
      await checkCommonPageDefects(reg360, `regulamin-${theme}-360px`, failures);
      await reg360.close();
      await ctx360.close();
    }

    // 4. Full E2E Auth + Upcoming Courses Interest Tracker + /konto Persistence + Logout
    await auditAuthAndCoursesE2E(browser, failures);
  } finally {
    if (browser) await browser.close().catch(() => {});
    killProcessTree(devProc.pid);
    const crmPath = path.join(ROOT, ".tmp-dev-crm.json");
    if (fs.existsSync(crmPath)) {
      try { fs.rmSync(crmPath, { force: true }); } catch {}
    }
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
