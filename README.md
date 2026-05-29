# ReadmeForge Free

Generate clean, structured `README.md` files for developer projects.

ReadmeForge scans a project folder and creates a README draft with installation steps, usage commands, scripts, technologies, folder structure, environment notes, tests, and Laravel API routes when available.

## Features

- Generates README files from a project folder.
- Detects Node.js, Vite, PHP, Laravel, Composer, Sanctum and PHPUnit.
- Detects scripts from `package.json`.
- Detects Laravel API routes from `routes/api.php`.
- Supports Spanish and English output.
- Includes `basic` and `minimal` templates.

## Requirements

- Node.js 18 or newer

## Usage

```bash
node ./src/cli.js "path/to/your/project" --out README.generated.md --template basic --lang es
```

Example on Windows:

```bash
node ./src/cli.js "C:\Users\YourUser\Documents\my-project" --out README.generated.md --template basic --lang es
```

## Templates

Free templates:

- `basic`
- `minimal`

Pro templates:

- `portfolio`
- `opensource`
- `startup`

The Pro version is available here:

https://luiscasillas6.gumroad.com/l/icacdy

## Examples

Generate a Spanish README:

```bash
node ./src/cli.js . --out README.generated.md --template basic --lang es
```

Generate an English README:

```bash
node ./src/cli.js . --out README.generated.md --template basic --lang en
```

Generate a minimal README:

```bash
node ./src/cli.js . --out README.generated.md --template minimal --lang es
```

## Why

Many student, junior developer, portfolio and indie projects have useful code but weak documentation. ReadmeForge helps create a better first README quickly.

## License

MIT
