# Cypress Automation Framework

A TypeScript-based end-to-end testing scaffold built on **Cypress 15**, using the
**Page Object Model (POM)**, layered environment configuration, and Cypress's
secure environment-variable API for handling secrets. The sample suite targets the
public [SauceDemo](https://www.saucedemo.com) application.

This repository is intended as a **starting template / reference structure** rather
than a complete production test platform — see [What This Template Does Not Cover](#what-this-template-does-not-cover).

---

## Tech Stack & Versions

| Tool       | Version (verified)         |
| ---------- | -------------------------- |
| Node.js    | `v24.16.0`                 |
| npm        | `11.5.1`                   |
| Cypress    | `^15.17.0`                 |
| TypeScript | `^6.0.3`                   |

> The framework uses native **ES Modules** (`"type": "module"` in `package.json`)
> and TypeScript config files (`*.config.ts`), which require a modern Node runtime.
> Node 20+ is recommended; the versions above are what the project is verified against.

Check your local versions:

```bash
node -v
npm -v
```

---

## Folder Structure

```
cypress-framework/
├── cypress/
│   ├── configs/
│   │   └── test.config.ts        # Per-environment config override (extends root config)
│   ├── e2e/                      # Test specs (*.cy.ts)
│   │   ├── 1-getting-started/    # Cypress starter examples
│   │   ├── 2-advanced-examples/  # Cypress API reference examples
│   │   └── login/
│   │       └── login.cy.ts       # Example POM + data-driven spec
│   ├── env/                      # Local *.env secrets live here (gitignored; create test.env)
│   ├── fixtures/
│   │   └── login.json            # Static / data-driven test data
│   ├── pom/                      # Page Object Model
│   │   ├── App.ts                # Facade: single entry point to pages + utilities
│   │   ├── components/           # Reusable UI components (composed into pages)
│   │   │   └── AcceptedCredentials.ts
│   │   └── pages/
│   │       ├── index.ts          # Barrel file re-exporting all pages
│   │       ├── Login.ts
│   │       └── Products.ts
│   ├── support/
│   │   ├── commands.ts           # Custom Cypress commands + type declarations
│   │   └── e2e.ts                # Global hooks / setup (loaded before every spec)
│   ├── utils/
│   │   ├── helpers.ts            # Pure utility functions (e.g. unique-string generator)
│   │   └── types.ts              # Shared TypeScript types
│   └── test-files/               # Placeholder for upload/download fixtures
├── cypress.config.ts            # Root/base Cypress configuration
├── tsconfig.json                # TypeScript compiler + path aliases (@pom/*)
├── .gitignore
└── package.json
```

### How the layers fit together

- **`cypress.config.ts` (root)** holds shared defaults — viewport, timeouts, and the
  `expose` block of non-sensitive variables available to the browser.
- **`cypress/configs/test.config.ts`** extends the root config for a specific
  environment (TEST). It loads secrets from `cypress/env/test.env` via
  [`cypress-dotenv`](https://www.npmjs.com/package/cypress-dotenv), registers Node
  `task` handlers, and merges environment-specific `expose` values (e.g. `URL_LOGIN`).
  This split lets you add `prod.config.ts`, `staging.config.ts`, etc. without
  duplicating the base.
- **`pom/App.ts`** is a static facade. Tests call `App.Login()`, `App.Products()`,
  `App.visit(url)` — they never instantiate page objects directly.
- **`pom/pages/index.ts`** is a barrel file, so the facade imports every page from a
  single module.
- **Components** (`pom/components/`) are small, reusable assertion/interaction units
  that pages compose (e.g. `Login` owns an `AcceptedCredentials` component).

---

## Installation & Setup

1. **Clone and install dependencies**

   ```bash
   git clone <your-repo-url>
   cd cypress-framework
   npm install
   ```

2. **Create the environment file** (required — the TEST config throws if it's missing)

   Create `cypress/env/test.env` with the credentials used by the secure
   `cy.env()` lookups:

   ```env
   USERNAME_CORRECT = standard_user
   PASSWORD_CORRECT = secret_sauce
   ```

   > This file is **gitignored** and must never be committed. It holds the secret
   > values that are deliberately kept out of the browser (`allowCypressEnv: false`).

---

## Running the Tests

The project exposes two npm scripts, both bound to the **TEST** config and **Chrome**:

| Command                  | What it does                                                              |
| ------------------------ | ------------------------------------------------------------------------- |
| `npm run cypress-test`   | Opens the **interactive** Cypress Test Runner (great for development).     |
| `npm run spec-test`      | Runs Cypress **headlessly**; append a spec path (script ends in `--spec`). |

Examples:

```bash
# Interactive runner
npm run cypress-test

# Headless run of a single spec
npm run spec-test cypress/e2e/login/login.cy.ts

# Headless run of a folder (glob)
npm run spec-test "cypress/e2e/login/**/*.cy.ts"
```

---

## Test Methodologies & Strategies

### 1. Page Object Model (POM) with a Facade
Locators and interactions live in page/component classes under `cypress/pom/`, not in
the specs. Tests read as business intent (`App.Login().login(user, pass)`) while the
`App` facade provides a single, discoverable entry point to every page and shared
utility.

### 2. Component Composition
Pages are assembled from smaller reusable components (e.g. `AcceptedCredentials`),
keeping page classes focused and allowing shared UI fragments to be reused across pages.

### 3. Data-Driven Testing
Invalid-login scenarios are defined as data in `cypress/fixtures/login.json` and
iterated with `forEach` to generate one `it()` per case. Adding a new scenario means
adding a data row — no new test code:

```ts
testData.invalidLoginTestCases.forEach((tc) => {
  it(`should not login: ${tc.scenario}`, () => {
    App.Login().login(tc.username, tc.password)
    App.Login().assertInvalidLogin(tc.message)
  })
})
```

### 4. Secure Environment Variables (secrets vs. exposed)
The framework separates **secret** values from **non-sensitive** ones:
- **`cy.env([...])`** resolves secrets (e.g. `USERNAME_CORRECT`) at runtime from
  `test.env`. With `allowCypressEnv: false`, these values are **not** exposed to the
  browser/`Cypress.env()`.
- **`Cypress.expose("URL_LOGIN")`** reads non-sensitive values that are intentionally
  available to the browser, declared in each config's `expose` block.

The `Login` page object resolves only real env keys and types any other value
literally, so it supports both real credentials and literal invalid inputs (including
blanks) through one method.

### 5. Custom Commands
Reusable Cypress commands live in `cypress/support/commands.ts`, with matching
TypeScript declarations so they're fully typed on `cy.*`:
- `cy.clickUntilVisible(clickSelector, targetSelector, maxAttempts?)` — retry-click
  until a target appears.
- `cy.getIframe(name)` — resolve and wrap an iframe body for chaining.
- `cy.clickElementById(id)` — convenience selector.
- `cy.fill(...)` — provided by [`cypress-fill-command`](https://www.npmjs.com/package/cypress-fill-command),
  used instead of `.type()` so empty strings can be set on inputs.

### 6. Node Tasks for Cross-Test State
`setupNodeEvents` registers `task` handlers (`saveVarNameToValue`,
`getVarValueByName`, `clearValueByName`, `clearAllVars`) that store values in the Node
process, enabling state to be shared across commands/specs when needed.

### 7. Global Exception Handling
`cypress/support/e2e.ts` selectively swallows known third-party `uncaught:exception`
noise so unrelated application errors don't fail otherwise-passing tests.

### 8. Layered, Environment-Specific Configuration
A base config plus per-environment override files allow new environments to be added
by composition rather than duplication.

### 9. TypeScript End-to-End
Strongly-typed page objects, fixtures, custom commands, and a `@pom/*` path alias
(`tsconfig.json`) for clean imports.

---

## What This Template Does Not Cover

This is a structural scaffold. The following are **intentionally out of scope** and
would need to be added for a production-grade pipeline:

- **CI/CD integration** — no GitHub Actions / GitLab CI / Jenkins pipeline definitions.
- **Test reporting** — no Mochawesome/Allure/JUnit reporter wired up; the
  `cypress/test-results/` folder is an empty placeholder.
- **Visual regression & test grep/tagging** — the configs contain `visualRegression*`
  and `grep*` env placeholders, but the corresponding plugins are **not installed or
  wired**.
- **Cross-browser / parallel execution** — scripts are pinned to Chrome only; no
  Firefox/Edge/WebKit matrix, no parallelization or Cypress Cloud/dashboard setup.
- **API & component testing** — only E2E UI testing is configured; no `cy.request`
  API-layer suites or Cypress component testing.
- **Linting & formatting** — no ESLint/Prettier configuration is included.
- **Retries, flake handling & accessibility** — no `retries` policy, no a11y
  (e.g. axe) checks.
- **Containerization** — no Dockerfile / devcontainer for reproducible runs.
- **Secret management** — secrets are read from a local `test.env`; there is no vault
  or CI secret-store integration.
- **Production data/config** — only the `TEST` environment is implemented; `prod`/
  `staging` configs are left to you to add.
```
