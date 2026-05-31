# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

A modern WordPress **plugin development boilerplate** — "Stacker Boilerplate
Plugin." It's a starting point you copy and rename, not a finished product, so
much of the PHP is scaffolding with example classes meant to be replaced. Stack:
PHP 8.1+ (strict types), WordPress 7.0, `@wordpress/scripts` for block/asset
builds, PHPUnit against a real DB, and a Dockerised dev stack.

The end-user docs are the source of truth for environment, tests, and the
settings page — read them before changing those areas:

| Topic | Doc |
| --- | --- |
| Docker stack, ports, Xdebug, Dev Container | `docs/development.md` |
| PHPUnit + WordPress test framework | `docs/testing.md` |
| React settings page + how to add a setting | `docs/settings.md` |
| Reusable settings field controls | `src/assets/js/settings/fields/README.md` |

## Architecture

- **Entry point:** `stacker-wordpress-plugin-boilerplate.php` defines the
  `STACKER_PLUGIN_*` constants, registers activation/deactivation hooks, requires
  Composer's autoloader, then boots `\STACKER_PLUGIN\Loader::instance()`.
- **Bootstrap:** `inc/class-loader.php` is a singleton that registers the
  autoloader, includes `inc/helpers/*-functions.php`, and instantiates the
  feature classes. It registers `Settings` **unconditionally** (REST saves are
  not `is_admin()`), then `Admin` behind `is_admin()` else `Frontend`.
- **Autoloading:** two layers. Composer PSR-4 maps `STACKER_PLUGIN\` → `inc/`.
  The custom `inc/class-autoloader.php` maps namespaced class names to
  WordPress-style `class-{name}.php` files (e.g. `ADMIN\Settings_Page` →
  `inc/admin/class-settings-page.php`). `Foo_Bar` in a class name → `class-foo-bar.php`.
- **`inc/` layout** mirrors the namespace (`ADMIN\`, `Frontend\`, `SETTINGS\`,
  `SERVICES\`, `Enums\`, `repositories/`). Each subdir has an `index.php` guard.
  Services: `class-db.php` (a `$wpdb` wrapper) and `class-api.php` (scaffold for
  `stacker/v1` REST routes).
- **Settings:** the whole settings page persists into a single option
  (`Settings::OPTION_KEY = 'stacker_settings'`, an assoc array) registered with
  `show_in_rest` + a JSON schema, so the React admin app reads/writes it through
  core's `/wp/v2/settings` — no custom REST routes. Read values via the
  `stacker_plugin_get_setting( $key, $fallback )` helper.
- **Blocks:** sources in `src/blocks/`, compiled into `blocks/`. Each block is a
  case in the `Enums\Block` enum (case value = directory name); bootstrap
  registers every case automatically, so **add a block by adding an enum case**.
  On WP 6.8+ metadata is bulk-loaded from `blocks/blocks-manifest.php`.

## Source vs. build — never edit compiled output

- **Edit `src/`** (blocks, JS, SCSS). The `blocks/` and `assets/` directories are
  **generated** by `@wordpress/scripts` — don't hand-edit them; they're recreated
  by `npm run build` / `clean:build`.
- PHP under `inc/` is hand-written and edited directly.

## Commands

```bash
# Install
composer install && npm install

# Dev stack (WordPress on http://localhost:8080) + asset watch
docker compose up -d --build
npm run start            # watch + rebuild blocks & assets, Browser-Sync reload

# Build / package
npm run build            # one-off production build of blocks + assets
npm run dist             # production zip with dev deps stripped

# PHP quality (WordPress Coding Standards)
composer phpcs           # check
composer phpcbf          # auto-fix

# JS / CSS
npm run lint:js
npm run lint:css
npm run format

# Tests (need the DB up: docker compose up -d db)
composer test            # phpunit
vendor/bin/phpunit --filter test_name      # single test
```

Husky + lint-staged run phpcs / eslint / stylelint on staged files at commit time.

## Conventions

- PHP files start with `declare(strict_types=1);` and an
  `if ( ! defined( 'ABSPATH' ) ) { exit; }` guard. Feature classes are `final`.
- Follow **WordPress Coding Standards** (tabs, Yoda conditions, spacing) — run
  `composer phpcbf` if unsure. Sanitize on input, escape on output; never
  concatenate untrusted input into SQL — use `$wpdb->prepare()` via the `DB`
  service.
- Tests live in `tests/`, files prefixed `test-`, methods prefixed `test_`,
  extend `WP_UnitTestCase`, and **must assert** (strict-about-empty-tests is on).
- When renaming the plugin for real use, update the `STACKER_*` constants, text
  domain (`stacker-plugin-boilerplate`), namespace, and `composer.json` PSR-4 root.
