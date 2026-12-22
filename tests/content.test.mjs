// Keeps planning notes, dead signup forms and broken links off the public pages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const pages = ["index.html", ...readdirSync(new URL("pages/", root)).map((name) => `pages/${name}`)];
const read = (path) => readFileSync(new URL(path, root), "utf8");

const planningNotes =
  /moneti[sz]|make money|money page|lead magnet|lead capture|placeholder\b(?!=)|affiliate page|affiliate recommend|email provider|future (template|branding|email|speed|creator)|this query|(guide|send|move) (ecommerce )?readers|link shoppers|entry points|widen the funnel|search-friendly|example\.com|this kind of page|this page (targets|is a natural|can support)|(cross-link|content) idea|upgrade the cta|internal link/i;

test("public pages contain no planning notes", () => {
  const found = pages.flatMap((page) => {
    const match = read(page).match(planningNotes);
    return match ? [`${page}: ${match[0]}`] : [];
  });
  assert.deepEqual(found, []);
});

test("no page asks for an email address", () => {
  assert.deepEqual(pages.filter((page) => /type="email"/.test(read(page))), []);
});

test("every internal link points to a real file", () => {
  const broken = pages.flatMap((page) =>
    [...read(page).matchAll(/(?:href|src)="([^"#:]+)(?:#[^"]*)?"/g)]
      .filter(([, link]) => !existsSync(new URL(link, new URL(page, root))))
      .map(([, link]) => `${page}: ${link}`));
  assert.deepEqual(broken, []);
});

test("the sitemap lists only real pages", () => {
  const base = "https://raiderj77.github.io/creator-size-toolkit/";
  const missing = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(([, url]) => url.replace(base, "") || "index.html")
    .filter((path) => !existsSync(new URL(path, root)));
  assert.deepEqual(missing, []);
});
