#!/usr/bin/env node

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { analyzeProject } from "./project-analyzer.js";
import { renderReadme } from "./readme-renderer.js";

const PRO_TEMPLATES = new Set(["portfolio", "opensource", "startup"]);
const PRO_URL = "https://luiscasillas6.gumroad.com/l/icacdy";

function parseArgs(argv) {
  const args = {
    target: ".",
    out: "README.md",
    template: "basic",
    lang: "en",
    force: false,
    proKey: ""
  };

  const positional = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === "--out" || arg === "-o") {
      args.out = argv[++i];
    } else if (arg === "--template" || arg === "-t") {
      args.template = argv[++i];
    } else if (arg === "--lang" || arg === "-l") {
      args.lang = argv[++i];
    } else if (arg === "--force" || arg === "-f") {
      args.force = true;
    } else if (arg === "--pro-key") {
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      args.help = true;
    } else {
      positional.push(arg);
    }
  }

  if (positional[0]) {
    args.target = positional[0];
  }

  return args;
}

function showHelp() {
  console.log(`
ReadmeForge

Generate a clean README.md from a project folder.

Usage:
  readmeforge [project-folder] [options]

Options:
  -o, --out <file>          Output file. Default: README.md
  -t, --template <name>     basic, minimal
  -l, --lang <code>         en or es. Default: en
  -f, --force               Overwrite output file if it exists
  -h, --help                Show help

Examples:
  readmeforge .
  readmeforge ./my-app --template minimal --out README.md

Pro templates:
  portfolio, opensource, startup
  Buy Pro: ${PRO_URL}
`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    showHelp();
    return;
  }

  const targetDir = path.resolve(args.target);
  const outputPath = path.resolve(targetDir, args.out);

  if (!existsSync(targetDir)) {
    console.error(`Project folder not found: ${targetDir}`);
    process.exit(1);
  }

  const template = args.template.toLowerCase();
  const isProTemplate = PRO_TEMPLATES.has(template);

  if (isProTemplate) {
    console.error(`Template "${template}" is a Pro template.`);
    console.error(`Buy ReadmeForge Pro: ${PRO_URL}`);
    process.exit(1);
  }

  if (existsSync(outputPath) && !args.force && args.out === "README.md") {
    console.error("README.md already exists. Use --force to overwrite it or --out README.generated.md.");
    process.exit(1);
  }

  const project = analyzeProject(targetDir);
  const readme = renderReadme(project, {
    template,
    lang: args.lang.toLowerCase()
  });

  mkdirSync(path.dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, readme, "utf8");

  console.log(`README generated: ${outputPath}`);
}

main();
