import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const canonical = "https://www.bioanalytix.info";
const base = new URL(process.argv[2] || canonical);
const read = async (path) => {
  const request = new URL(path, base);
  assert.equal(request.origin, base.origin);
  const response = await fetch(request, {
    redirect: "manual",
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200, path + " returned " + response.status);
  return response;
};

const robots = await (await read("/robots.txt")).text();
assert.match(robots, /User-Agent: \*\s+Allow: \/\s/i);
assert(robots.includes(canonical + "/sitemap.xml"));
const xml = new JSDOM(await (await read("/sitemap.xml")).text(), {
  contentType: "text/xml",
});
const urls = Array.from(
  xml.window.document.querySelectorAll("loc"),
  (node) => node.textContent,
);
assert.equal(new Set(urls).size, urls.length);
for (const path of [
  "/",
  "/product",
  "/about",
  "/data-partner",
  "/press",
  "/careers",
]) {
  assert(urls.includes(canonical + path), "Missing " + path);
}
const images = new Set();
const titles = new Set();
const required = {
  "/": "Organization",
  "/product": "SoftwareApplication",
  "/about": "Person",
};
for (const url of urls) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, canonical);
  const dom = new JSDOM(await (await read(pathname)).text());
  const doc = dom.window.document;
  assert.equal(doc.querySelectorAll("h1").length, 1, pathname);
  assert(
    doc.title && !titles.has(doc.title),
    pathname + " missing or duplicate title",
  );
  titles.add(doc.title);
  assert.equal(
    new URL(doc.querySelector('link[rel="canonical"]')?.href).href,
    url,
    pathname,
  );
  assert.equal(
    new URL(doc.querySelector('meta[property="og:url"]')?.content).href,
    url,
    pathname,
  );
  assert(
    !doc.querySelector("meta[name=robots]")?.content.includes("noindex"),
    pathname,
  );
  assert(doc.querySelector("meta[name=description]")?.content, pathname);
  const image = new URL(doc.querySelector('meta[property="og:image"]').content);
  assert.equal(image.origin, canonical);
  images.add(image.pathname);
  const types = [
    ...doc.querySelectorAll('script[type="application/ld+json"]'),
  ].flatMap((script) =>
    JSON.parse(script.textContent)["@graph"].map((node) => node["@type"]),
  );
  const expected = pathname.startsWith("/press/releases/")
    ? "Article"
    : pathname.startsWith("/about/")
      ? "ProfilePage"
      : required[pathname] || "BreadcrumbList";
  assert(types.includes(expected), pathname + " missing " + expected);
  if (pathname === "/") assert(types.includes("WebSite"));
  if (pathname === "/product") {
    assert(doc.querySelector("#how-it-works"));
    assert(doc.querySelectorAll("#faq details").length >= 10);
  }
  if (pathname === "/data-partner") assert(doc.querySelector("#apply form"));
  assert.doesNotMatch(doc.body.textContent, /\bkipo\b/i);
  if (
    [
      "/",
      "/about",
      "/product",
      "/data-partner",
      "/press",
      "/press/releases",
    ].includes(pathname)
  ) {
    assert.doesNotMatch(
      doc.querySelector("main").textContent,
      /clinically validated|99%\+|research-driven|research collaboration/i,
    );
  }
  dom.window.close();
  console.log("OK", pathname);
}
for (const path of images) {
  const bytes = Buffer.from(await (await read(path)).arrayBuffer());
  assert.equal(bytes.toString("ascii", 1, 4), "PNG", path);
  assert.equal(bytes.readUInt32BE(16), 1200, path);
  assert.equal(bytes.readUInt32BE(20), 630, path);
}
for (const path of ["/kipo", "/beta"]) {
  const retired = await fetch(new URL(path, base), { redirect: "manual" });
  assert([404, 410].includes(retired.status), path + " must remain retired");
}
const alias = await fetch(new URL("/products", base), { redirect: "manual" });
assert.equal(alias.status, 308);
assert.equal(new URL(alias.headers.get("location"), base).pathname, "/product");
const company = await (await read("/company.json")).json();
const product = await (await read("/orasis-ai.json")).json();
assert.equal(product.url, company.product);
assert.equal(product.availableForClinicalUse, false);
for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const text = await (await read(path)).text();
  assert(
    text.includes(product.url) &&
      text.includes("not available for clinical use"),
  );
}
console.log(
  "Passed",
  urls.length,
  "pages and",
  images.size,
  "unique social images",
);
