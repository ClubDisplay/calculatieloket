#!/usr/bin/env node
// scripts/generate-knowledge-registry.mjs
// Atlas v2 — Knowledge Layer Registry Generator v0.1
// Reads YAML Knowledge Objects and generates src/lib/knowledge/generated-objects.ts

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const OBJECTS_DIR = path.resolve(__dirname, "../docs/v2/knowledge/objects");
export const OUTPUT_FILE = path.resolve(__dirname, "../src/lib/knowledge/generated-objects.ts");
export const LARGE_DATA_OUTPUT = path.resolve(__dirname, "../src/lib/knowledge/generated-large-data.ts");

/**
 * Data-keys die als grote tabellen apart worden gegenereerd en door de engine
 * worden geïmporteerd, zodat ze niet in de gedeelde registry-bundel belanden
 * en dus niet onnodig naar andere calculatorpagina's worden meegestuurd.
 */
const LARGE_DATA_KEYS = ["table_cents"];

const HEADER = `/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 * Source: docs/v2/knowledge/objects/*.yml
 */`;

const LARGE_HEADER = `/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 * Source: docs/v2/knowledge/objects/*.yml (large data tables)
 */`;

export function readKnowledgeObjects() {
  if (!fs.existsSync(OBJECTS_DIR)) {
    throw new Error(`Kennisobjecten-map niet gevonden: ${OBJECTS_DIR}`);
  }

  const files = fs
    .readdirSync(OBJECTS_DIR)
    .filter((name) => name.endsWith(".yml"))
    .map((name) => path.join(OBJECTS_DIR, name));

  const objects = [];

  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, "utf8");
    const data = load(raw);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error(`Ongeldig YAML-object in ${filePath}`);
    }

    if (!data.id || typeof data.id !== "string") {
      throw new Error(`Ontbrekend of ongeldig id in ${filePath}`);
    }

    objects.push(data);
  }

  return objects.sort((a, b) => a.id.localeCompare(b.id, "en"));
}

/**
 * Split large data tables out of the registry so they can be imported lazily
 * by the consuming engine. Each split table is replaced in the object's `data`
 * by a `table_ref` marker pointing at the generated-large-data module key.
 */
export function splitLargeData(objects) {
  const largeData = {};

  for (const obj of objects) {
    if (!obj.data || typeof obj.data !== "object" || Array.isArray(obj.data)) {
      continue;
    }
    for (const key of LARGE_DATA_KEYS) {
      if (Array.isArray(obj.data[key]) && obj.data[key].length > 100) {
        largeData[obj.id] = obj.data[key];
        delete obj.data[key];
        obj.data.table_ref = obj.id;
      }
    }
  }

  return largeData;
}

export function generateRegistry(objects) {
  const serialized = JSON.stringify(objects, null, 2);

  return `${HEADER}\n\nimport type { KnowledgeObject } from "./types";\n\nexport const generatedKnowledgeObjects = ${serialized} satisfies KnowledgeObject[];\n`;
}

export function generateLargeData(largeData) {
  const serialized = JSON.stringify(largeData, null, 2);

  return `${LARGE_HEADER}\n\nexport const generatedLargeData = ${serialized} satisfies Record<string, unknown>;\n`;
}

function main() {
  console.log("Atlas v2 — Knowledge Layer Registry Generator v0.1\n");

  const objects = readKnowledgeObjects();
  const largeData = splitLargeData(objects);
  const output = generateRegistry(objects);
  const largeOutput = generateLargeData(largeData);

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, output, "utf8");
  fs.writeFileSync(LARGE_DATA_OUTPUT, largeOutput, "utf8");

  console.log(`✅ ${objects.length} kennisobjecten gegenereerd.`);
  console.log(`   Output: ${path.relative(process.cwd(), OUTPUT_FILE)}`);
  console.log(`   Large data: ${path.relative(process.cwd(), LARGE_DATA_OUTPUT)} (${Object.keys(largeData).length} tabellen)`);
}

if (path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
