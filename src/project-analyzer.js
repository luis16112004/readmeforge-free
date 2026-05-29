import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

function readJson(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function fileExists(dir, fileName) {
  return existsSync(path.join(dir, fileName));
}

function detectPackageManager(dir) {
  if (fileExists(dir, "pnpm-lock.yaml")) return "pnpm";
  if (fileExists(dir, "yarn.lock")) return "yarn";
  if (fileExists(dir, "package-lock.json")) return "npm";
  if (fileExists(dir, "package.json")) return "npm";
  return null;
}

function detectTechnologies(dir, pkg) {
  const technologies = new Set();
  const deps = {
    ...pkg?.dependencies,
    ...pkg?.devDependencies
  };
  const composer = fileExists(dir, "composer.json") ? readJson(path.join(dir, "composer.json")) : null;
  const composerDeps = {
    ...composer?.require,
    ...composer?.["require-dev"]
  };

  if (pkg) technologies.add("Node.js");
  if (deps.react) technologies.add("React");
  if (deps.next) technologies.add("Next.js");
  if (deps.vue) technologies.add("Vue");
  if (deps.svelte) technologies.add("Svelte");
  if (deps.express) technologies.add("Express");
  if (deps.typescript || fileExists(dir, "tsconfig.json")) technologies.add("TypeScript");
  if (deps.vite) technologies.add("Vite");
  if (deps.tailwindcss || fileExists(dir, "tailwind.config.js")) technologies.add("Tailwind CSS");
  if (composer) technologies.add("PHP");
  if (composerDeps["laravel/framework"] || fileExists(dir, "artisan")) technologies.add("Laravel");
  if (composerDeps["laravel/sanctum"]) technologies.add("Laravel Sanctum");
  if (composerDeps["phpunit/phpunit"] || fileExists(dir, "phpunit.xml")) technologies.add("PHPUnit");
  if (composer) technologies.add("Composer");
  if (fileExists(dir, "requirements.txt") || fileExists(dir, "pyproject.toml")) technologies.add("Python");
  if (fileExists(dir, "Dockerfile")) technologies.add("Docker");
  if (fileExists(dir, "go.mod")) technologies.add("Go");
  if (fileExists(dir, "Cargo.toml")) technologies.add("Rust");

  return [...technologies];
}

function detectFolders(dir) {
  const ignoredFolders = new Set(["node_modules", "vendor"]);

  try {
    return readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith(".") && !ignoredFolders.has(entry.name))
      .map((entry) => entry.name)
      .slice(0, 12);
  } catch {
    return [];
  }
}

function titleFromFolder(dir) {
  return path.basename(dir)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function isGenericLaravelComposer(composer) {
  return composer?.name === "laravel/laravel";
}

function projectTitle(dir, pkg, composer) {
  if (composer?.name && !isGenericLaravelComposer(composer)) {
    return titleFromFolder(path.basename(composer.name));
  }

  if (pkg?.name) {
    return titleFromFolder(pkg.name);
  }

  return titleFromFolder(dir);
}

function projectDescription(dir, pkg, composer, isLaravel) {
  const genericLaravelDescription = "The skeleton application for the Laravel framework.";

  if (composer?.description && composer.description !== genericLaravelDescription) {
    return composer.description;
  }

  if (pkg?.description) {
    return pkg.description;
  }

  if (isLaravel && fileExists(dir, path.join("routes", "api.php"))) {
    return "A REST API built with Laravel.";
  }

  if (isLaravel) {
    return "A Laravel application.";
  }

  return "A software project.";
}

function detectLaravelRoutes(dir) {
  const routesPath = path.join(dir, "routes", "api.php");

  if (!existsSync(routesPath)) {
    return [];
  }

  const content = readFileSync(routesPath, "utf8");
  const routePattern = /Route::(get|post|put|patch|delete)\(\s*['"`]([^'"`]+)['"`]/gi;
  const routes = [];
  let match;

  while ((match = routePattern.exec(content)) !== null) {
    routes.push({
      method: match[1].toUpperCase(),
      path: match[2]
    });
  }

  return routes;
}

export function analyzeProject(dir) {
  const packageJsonPath = path.join(dir, "package.json");
  const pkg = fileExists(dir, "package.json") ? readJson(packageJsonPath) : null;
  const composerJsonPath = path.join(dir, "composer.json");
  const composer = fileExists(dir, "composer.json") ? readJson(composerJsonPath) : null;
  const packageManager = detectPackageManager(dir);
  const scripts = pkg?.scripts ? Object.keys(pkg.scripts) : [];
  const composerScripts = composer?.scripts ? Object.keys(composer.scripts) : [];
  const technologies = detectTechnologies(dir, pkg);
  const folders = detectFolders(dir);
  const isLaravel = technologies.includes("Laravel");
  const apiRoutes = detectLaravelRoutes(dir);

  return {
    name: composer?.name || pkg?.name || path.basename(dir),
    title: projectTitle(dir, pkg, composer),
    description: projectDescription(dir, pkg, composer, isLaravel),
    packageManager,
    hasComposer: Boolean(composer),
    isLaravel,
    scripts,
    composerScripts,
    technologies,
    folders,
    hasTests: scripts.some((script) => script.includes("test")) || composerScripts.some((script) => script.includes("test")) || folders.includes("tests") || folders.includes("__tests__") || fileExists(dir, "phpunit.xml"),
    hasLicense: fileExists(dir, "LICENSE") || fileExists(dir, "LICENSE.md"),
    hasDocker: fileExists(dir, "Dockerfile"),
    hasEnvExample: fileExists(dir, ".env.example"),
    hasArtisan: fileExists(dir, "artisan"),
    hasPhpUnit: fileExists(dir, "phpunit.xml"),
    apiRoutes
  };
}
