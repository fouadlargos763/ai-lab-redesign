import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(root, "index.html");

function fail(message) {
  console.error(`Verification failed: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(indexPath)) {
  fail("index.html is missing.");
}

const html = fs.readFileSync(indexPath, "utf8");

if (!html.includes("<title>AI Lab - Production Agentic Systems</title>")) {
  fail("Expected production title is missing.");
}

if (!html.includes('id="zahaChat"') || !html.includes("var zahaCopy")) {
  fail("Zaha chat widget is missing.");
}

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
const missingAnchors = anchors.filter((anchor) => !ids.has(anchor));

if (missingAnchors.length) {
  fail(`Missing anchor targets: ${[...new Set(missingAnchors)].join(", ")}`);
}

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);
for (const script of scripts) {
  new Function(script);
}

console.log("Verification passed.");
