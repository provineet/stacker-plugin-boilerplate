# 📦 Stacker WordPress Plugin Boilerplate

A WordPress plugin development boilerplate (PHP 8.1+, WordPress 7.0) with
[`@wordpress/scripts`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/)
for asset building and PHPUnit for testing.

## ✨ Features

- 🧩 **Namespaced, autoloaded PHP.** A small custom autoloader maps
  `STACKER_PLUGIN\…` classes to files, so there's no manual `require` list. A
  singleton `Loader` bootstraps everything and keeps admin-only code behind
  `is_admin()`.
- 🧱 **Four example blocks** under `src/blocks/`: two static blocks, a dynamic block
  rendered by `render.php` on each request, and an interactive block built on the
  WordPress Interactivity API.
- ⚛️ **React settings page.** A data-driven settings screen that reads and writes a
  single option through core's `/wp/v2/settings` REST endpoint, with a reusable
  field library (`text`, `select`, `toggle`, `media`, and more). No custom REST
  routes to maintain.
- 🔌 **Service layer.** A `DB` wrapper that centralises `$wpdb` access and prepared
  statements, plus an `API` scaffold for registering your own `stacker/v1` REST
  routes.
- 🛠️ **Asset and block tooling** via `@wordpress/scripts`: separate build/watch for
  blocks and assets, live reload through Browser-Sync, and ESLint, Stylelint, and
  Prettier already configured.
- ✅ **Pre-commit checks.** Husky and lint-staged run the linters on staged files
  before each commit.
- 🧹 **PHP quality tooling.** WordPress Coding Standards via PHPCS/PHPCBF, PHP
  compatibility checks, and generated WordPress stubs for editor autocomplete.
- 🧪 **PHPUnit tests** against a real database using the official WordPress test
  framework (`wp-phpunit` + Yoast polyfills).
- 🐳 **Dockerised dev stack.** A throwaway WordPress environment with this plugin
  mounted, Xdebug wired up, a mail catcher, and a VS Code Dev Container. See the
  [development guide](docs/development.md).
- 📦 **Packaging scripts.** `npm run dist` builds a production zip with dev
  dependencies stripped; `uninstall.php` handles cleanup on removal.

## 📋 Requirements

- PHP **8.1+** (CLI) with the `mysqli` extension
- Composer
- Node.js + npm (for asset builds)
- Docker + Docker Compose v2 (optional, for the full dev stack and the test
  database)

## ⬇️ Install

```bash
composer install
npm install
```

## 🚀 Quick start

Spin up the bundled WordPress dev stack (this plugin is pre-mounted) and start
building:

```bash
docker compose up -d --build   # WordPress on http://localhost:8080
npm run start                  # watch & rebuild assets
```

Then open http://localhost:8080, complete the WordPress install, and activate
the plugin from **Plugins** in wp-admin. See the
[development guide](docs/development.md) for services, ports, Xdebug, and Dev
Container setup.

## 📚 Documentation

| Guide | What's inside |
| --- | --- |
| [Development environment](docs/development.md) | Docker stack, services & ports, Xdebug, VS Code Dev Container, cross-platform notes |
| [Running tests](docs/testing.md) | PHPUnit + WordPress test framework, the test database, and how to write tests |
| [Settings page](docs/settings.md) | The reference React settings screen: how it works and how to add a setting |
| [Field library](src/assets/js/settings/fields/README.md) | Reusable settings controls and how to add a field type |

## 🎯 Coding standards

```bash
composer phpcs    # check against WordPress Coding Standards
composer phpcbf   # auto-fix what it can
```
