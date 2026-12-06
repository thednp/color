#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(currentDir, "..", "..");
const reportPath = resolve(projectRoot, "bench/results.json");
const readmePath = resolve(projectRoot, "README.md");
const startMarker = "<!-- BENCHMARK:START -->";
const endMarker = "<!-- BENCHMARK:END -->";

const formatCount = (value) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);

const formatDelta = (value) => `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;

const collectResults = (report) => {
  const results = new Map();

  for (const suite of report.testResults ?? []) {
    for (const assertion of suite.assertionResults ?? []) {
      for (const group of assertion.benchmarks ?? []) {
        for (const task of group.tasks ?? []) {
          if (task.name.startsWith("current: ")) {
            const operation = task.name.slice("current: ".length);
            const row = results.get(operation) ?? {};
            row.current = task.throughput.mean;
            results.set(operation, row);
          }

          if (task.name.startsWith("baseline: ")) {
            const operation = task.name.slice("baseline: ".length);
            const row = results.get(operation) ?? {};
            row.baseline = task.throughput.mean;
            results.set(operation, row);
          }
        }
      }
    }
  }

  return [...results.entries()]
    .filter(([, row]) => Number.isFinite(row.current) && Number.isFinite(row.baseline))
    .map(([operation, row]) => {
      const delta = (row.current / row.baseline - 1) * 100;
      return { baseline: row.baseline, current: row.current, delta, operation };
    });
};

const buildSection = (report, rows) => {
  if (rows.length === 0) {
    throw new Error("No matching current/baseline benchmark results found");
  }

  const generated = new Date(report.startTime).toISOString().slice(0, 10);
  const table = [
    "| Operation | Current | 1.0.14 baseline | Change |",
    "| --- | ---: | ---: | ---: |",
    ...rows.map(
      ({ baseline, current, delta, operation }) =>
        `| ${operation} | ${formatCount(current)} | ${formatCount(baseline)} | ${formatDelta(delta)} |`,
    ),
  ].join("\n");

  return [
    startMarker,
    "### Benchmark",
    "",
    `Latest benchmark: ${generated} with Node ${process.version}.`,
    "Values are operations per second; higher is better. The baseline is the",
    "vendored ESM bundle in `bench/fixtures/index.mjs`, built from",
    "`@thednp/color@1.0.14`.",
    "",
    "```sh",
    "vpr bench",
    "```",
    "",
    table,
    "",
    endMarker,
  ].join("\n");
};

const [reportText, readme] = await Promise.all([
  readFile(reportPath, "utf8"),
  readFile(readmePath, "utf8"),
]);

const report = JSON.parse(reportText);
const section = buildSection(report, collectResults(report));
const start = readme.indexOf(startMarker);
const end = readme.indexOf(endMarker);

const updatedReadme =
  start !== -1 && end !== -1 && start < end
    ? `${readme.slice(0, start)}${section}${readme.slice(end + endMarker.length)}`
    : readme.replace("### Wiki", `${section}\n\n### Wiki`);

await writeFile(readmePath, updatedReadme);
console.log(`Updated benchmark section in ${readmePath}`);
