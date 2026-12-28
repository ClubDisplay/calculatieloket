import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = file => readFileSync("dist/" + file, "utf8");
const id = read("ads.txt").match(/^google\.com, (pub-\d{16}), DIRECT,/m)?.[1];
assert.ok(id, "Ongeldige uitgever in ads.txt");
const routes = [...read("sitemap-0.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
for (const path of ["/", "/bruto-netto-2027/", "/hypotheek-calculator/", "/toeslagen-calculator/", "/btw-inclusief-exclusief/", "/auto-importkosten-berekenen/"]) {
  assert.ok(routes.includes(path), path + " ontbreekt in sitemap");
  const html = read(path.slice(1) + "index.html");
  assert.ok(html.includes('href="https://calculatieloket.nl'+path+'"'), path);
  if (process.env.PUBLIC_ADS_ENABLED !== "false") {
    assert.ok(html.includes('content="ca-' + id + '"') && html.includes('adsbygoogle.js?client='), path + " mist AdSense");
  }
}
for (const file of ["404.html", "privacy/index.html", "cookies/index.html", "demo/calculator-shell/index.html"]) {
  assert.ok(!read(file).includes("adsbygoogle.js"), file);
}
