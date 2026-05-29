const COPY = {
  en: {
    install: "Installation",
    usage: "Usage",
    scripts: "Scripts",
    technologies: "Tech Stack",
    structure: "Project Structure",
    features: "Features",
    roadmap: "Roadmap",
    contributing: "Contributing",
    license: "License",
    learning: "What I Learned",
    next: "Next Improvements",
    contact: "Contact",
    about: "About",
    test: "Tests",
    overview: "Overview",
    requirements: "Requirements",
    environment: "Environment Variables",
    apiRoutes: "API Routes",
    quickStart: "Quick Start",
    notes: "Notes",
    projectPurpose: "Project Purpose",
    generatedHint: "This README was generated from the project structure. Review the text and adjust any business-specific details before publishing.",
    documentedApi: "API endpoints documented from route files",
    portfolioAbout: "This project was built to solve a specific problem and demonstrate practical software engineering skills.",
    featureSetup: "Clear project setup",
    featureCode: "Organized source code",
    featureWorkflow: "Developer-friendly workflow",
    featureFuture: "Ready for future improvements",
    learnedOne: "Add the main technical lessons learned while building this project.",
    learnedTwo: "Mention tradeoffs, challenges, and decisions.",
    nextScreenshot: "Add screenshots or a live demo.",
    nextErrors: "Improve error handling.",
    nextTests: "Add more tests.",
    contactLine: "Add your GitHub, LinkedIn, email, or portfolio link here.",
    contributionLine: "Contributions are welcome. Open an issue first if you want to discuss a larger change.",
    licenseFound: "This project includes a license file.",
    licenseMissing: "Add a license before publishing this project.",
    startupFast: "Fast setup",
    startupWorkflow: "Simple developer workflow",
    startupStructure: "Production-oriented structure",
    startupExtend: "Easy to extend",
    startupAnalytics: "Add analytics or monitoring",
    startupOnboarding: "Improve onboarding",
    startupDeploy: "Prepare deployment documentation"
  },
  es: {
    install: "Instalacion",
    usage: "Uso",
    scripts: "Scripts",
    technologies: "Tecnologias",
    structure: "Estructura Del Proyecto",
    features: "Caracteristicas",
    roadmap: "Roadmap",
    contributing: "Contribuir",
    license: "Licencia",
    learning: "Lo Que Aprendi",
    next: "Proximas Mejoras",
    contact: "Contacto",
    about: "Acerca Del Proyecto",
    test: "Pruebas",
    overview: "Resumen",
    requirements: "Requisitos",
    environment: "Variables De Entorno",
    apiRoutes: "Rutas De La API",
    quickStart: "Inicio Rapido",
    notes: "Notas",
    projectPurpose: "Proposito Del Proyecto",
    generatedHint: "Este README fue generado a partir de la estructura del proyecto. Revisa el texto y ajusta los detalles especificos del negocio antes de publicarlo.",
    documentedApi: "Endpoints de API documentados desde los archivos de rutas",
    portfolioAbout: "Este proyecto fue creado para resolver un problema especifico y demostrar habilidades practicas de ingenieria de software.",
    featureSetup: "Configuracion clara del proyecto",
    featureCode: "Codigo organizado",
    featureWorkflow: "Flujo de trabajo amigable para developers",
    featureFuture: "Listo para futuras mejoras",
    learnedOne: "Agrega aqui las lecciones tecnicas principales que aprendiste construyendo este proyecto.",
    learnedTwo: "Menciona decisiones, retos y cosas que mejorarias.",
    nextScreenshot: "Agregar capturas o una demo en vivo.",
    nextErrors: "Mejorar el manejo de errores.",
    nextTests: "Agregar mas pruebas.",
    contactLine: "Agrega tu GitHub, LinkedIn, email o portfolio aqui.",
    contributionLine: "Las contribuciones son bienvenidas. Abre un issue primero si quieres discutir un cambio grande.",
    licenseFound: "Este proyecto incluye un archivo de licencia.",
    licenseMissing: "Agrega una licencia antes de publicar este proyecto.",
    startupFast: "Configuracion rapida",
    startupWorkflow: "Flujo de desarrollo simple",
    startupStructure: "Estructura orientada a produccion",
    startupExtend: "Facil de extender",
    startupAnalytics: "Agregar analiticas o monitoreo",
    startupOnboarding: "Mejorar el onboarding",
    startupDeploy: "Preparar documentacion de despliegue"
  }
};

function t(lang, key) {
  return COPY[lang]?.[key] || COPY.en[key];
}

function commandFor(packageManager, script) {
  if (!packageManager) return `# run ${script}`;
  if (packageManager === "npm") return `npm run ${script}`;
  return `${packageManager} ${script}`;
}

function installCommand(packageManager) {
  if (!packageManager) return "# Add installation steps here";
  if (packageManager === "npm") return "npm install";
  return `${packageManager} install`;
}

function installCommands(project) {
  const commands = [];

  if (project.hasComposer) {
    commands.push("composer install");
  }

  if (project.packageManager) {
    commands.push(installCommand(project.packageManager));
  }

  if (project.isLaravel && project.hasEnvExample) {
    commands.push("copy .env.example .env");
  }

  if (project.isLaravel && project.hasArtisan) {
    commands.push("php artisan key:generate");
  }

  return commands.length ? commands.join("\n") : "# Add installation steps here";
}

function startCommand(project) {
  if (project.isLaravel && project.hasArtisan) {
    return "php artisan serve";
  }

  const preferred = ["dev", "start", "serve"];
  const script = preferred.find((name) => project.scripts.includes(name)) || project.scripts[0];
  return script ? commandFor(project.packageManager, script) : "# Add usage steps here";
}

function usageCommands(project) {
  const commands = [startCommand(project)];

  if (project.isLaravel && project.scripts.includes("dev")) {
    commands.push(commandFor(project.packageManager, "dev"));
  }

  return commands.join("\n");
}

function testCommand(project) {
  if (project.hasArtisan) return "php artisan test";
  if (project.hasPhpUnit) return "vendor/bin/phpunit";
  if (project.scripts.includes("test")) return commandFor(project.packageManager, "test");
  return "# Add test command here";
}

function requirements(project) {
  const items = [];

  if (project.technologies.includes("PHP")) items.push("PHP 8.1 o superior");
  if (project.hasComposer) items.push("Composer");
  if (project.technologies.includes("Node.js")) items.push("Node.js 18 o superior");
  if (project.packageManager) items.push(project.packageManager);
  if (project.isLaravel) items.push("Base de datos configurada para Laravel");

  return items.length ? items : ["Runtime y dependencias necesarias para el proyecto"];
}

function purposeText(project, lang) {
  if (project.isLaravel && project.apiRoutes?.length) {
    return lang === "es"
      ? "Este proyecto expone una API REST construida con Laravel. Incluye rutas para consultar, crear, actualizar y eliminar recursos desde un cliente externo."
      : "This project exposes a REST API built with Laravel. It includes routes to read, create, update, and delete resources from an external client.";
  }

  if (project.isLaravel) {
    return lang === "es"
      ? "Este proyecto es una aplicacion Laravel con una estructura lista para desarrollo backend."
      : "This project is a Laravel application with a backend-ready structure.";
  }

  return lang === "es"
    ? "Este proyecto contiene una base de software lista para instalar, ejecutar y extender."
    : "This project contains a software base ready to install, run, and extend.";
}

function environmentSection(project, lang) {
  if (!project.hasEnvExample) {
    return "";
  }

  const databaseLines = project.isLaravel
    ? "\n- `DB_DATABASE`: nombre de la base de datos.\n- `DB_USERNAME`: usuario de la base de datos.\n- `DB_PASSWORD`: contrasena de la base de datos."
    : "";

  return `## ${t(lang, "environment")}

${lang === "es" ? "Copia el archivo de ejemplo y ajusta los valores segun tu entorno local." : "Copy the example file and adjust the values for your local environment."}

\`\`\`bash
copy .env.example .env
\`\`\`

- \`APP_NAME\`: nombre de la aplicacion.
- \`APP_ENV\`: entorno de ejecucion.
- \`APP_KEY\`: clave generada por el framework.${databaseLines}`;
}

function apiRoutesSection(project, lang) {
  if (!project.apiRoutes?.length) {
    return "";
  }

  const rows = project.apiRoutes
    .map((route) => `| ${route.method} | \`/api${route.path}\` | ${lang === "es" ? "Pendiente de describir" : "Description pending"} |`)
    .join("\n");

  return `## ${t(lang, "apiRoutes")}

| Metodo | Ruta | Descripcion |
| --- | --- | --- |
${rows}`;
}

function scriptsSection(project) {
  const lines = [];
  const hiddenComposerPrefixes = ["post-", "pre-"];

  if (project.scripts.length) {
    lines.push(...project.scripts.map((script) => `- \`${commandFor(project.packageManager, script)}\``));
  }

  if (project.composerScripts?.length) {
    const userScripts = project.composerScripts.filter((script) => {
      return !hiddenComposerPrefixes.some((prefix) => script.startsWith(prefix));
    });

    lines.push(...userScripts.map((script) => `- \`composer run ${script}\``));
  }

  return lines;
}

function badges(project) {
  const lines = [];

  if (project.technologies.includes("Node.js")) {
    lines.push("![Node.js](https://img.shields.io/badge/Node.js-18+-339933)");
  }
  if (project.technologies.includes("Laravel")) {
    lines.push("![Laravel](https://img.shields.io/badge/Laravel-ready-FF2D20)");
  }
  if (project.technologies.includes("PHP")) {
    lines.push("![PHP](https://img.shields.io/badge/PHP-8.1+-777BB4)");
  }
  if (project.technologies.includes("TypeScript")) {
    lines.push("![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178C6)");
  }
  if (project.hasLicense) {
    lines.push("![License](https://img.shields.io/badge/license-MIT-blue)");
  }

  return lines.length ? `${lines.join(" ")}\n\n` : "";
}

function renderShared(project, lang) {
  const sections = [];

  sections.push(`## ${t(lang, "overview")}

${purposeText(project, lang)}

${t(lang, "generatedHint")}`);

  sections.push(`## ${t(lang, "requirements")}

${requirements(project).map((item) => `- ${item}`).join("\n")}`);

  sections.push(`## ${t(lang, "install")}

\`\`\`bash
${installCommands(project)}
\`\`\``);

  sections.push(`## ${t(lang, "quickStart")}

${lang === "es" ? "Despues de instalar las dependencias, ejecuta los servicios principales del proyecto." : "After installing dependencies, run the main project services."}

\`\`\`bash
${usageCommands(project)}
\`\`\``);

  const scripts = scriptsSection(project);

  if (scripts.length) {
    sections.push(`## ${t(lang, "scripts")}

${scripts.join("\n")}`);
  }

  if (project.technologies.length) {
    sections.push(`## ${t(lang, "technologies")}

${project.technologies.map((tech) => `- ${tech}`).join("\n")}`);
  }

  if (project.folders.length) {
    sections.push(`## ${t(lang, "structure")}

${project.folders.map((folder) => `- \`${folder}/\``).join("\n")}`);
  }

  const environment = environmentSection(project, lang);

  if (environment) {
    sections.push(environment);
  }

  const routes = apiRoutesSection(project, lang);

  if (routes) {
    sections.push(routes);
  }

  if (project.hasTests) {
    sections.push(`## ${t(lang, "test")}

\`\`\`bash
${testCommand(project)}
\`\`\``);
  }

  return sections.join("\n\n");
}

function renderBasic(project, lang) {
  return `# ${project.title}

${project.description}

${renderShared(project, lang)}
`;
}

function renderMinimal(project, lang) {
  return `# ${project.title}

${project.description}

## ${t(lang, "usage")}

\`\`\`bash
${usageCommands(project)}
\`\`\`

${project.technologies.length ? `## ${t(lang, "technologies")}\n\n${project.technologies.join(", ")}\n` : ""}
`;
}

export function renderReadme(project, options) {
  const template = options.template || "basic";
  const lang = options.lang === "es" ? "es" : "en";

  const renderers = {
    basic: renderBasic,
    minimal: renderMinimal
  };

  const renderer = renderers[template] || renderBasic;
  return `${renderer(project, lang).trim()}\n`;
}
