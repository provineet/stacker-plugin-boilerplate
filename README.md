# Stacker WordPress Plugin Boilerplate

A modern WordPress plugin development boilerplate (PHP 8.1+, WordPress 7.0) with
[`@wordpress/scripts`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/)
for asset building and PHPUnit for testing.

## Requirements

- PHP **8.1+** (CLI) with the `mysqli` extension
- Composer
- Node.js + npm (for asset builds)
- Docker + Docker Compose **v2** (optional — provides the full dev stack and the
  test database)

## Install

```bash
composer install
npm install
```

## Development environment (Docker)

The bundled `docker-compose.yaml` spins up a complete, throwaway WordPress
environment with this plugin already mounted. It is built from `Dockerfile`
(latest WordPress on PHP 8.3) with Xdebug and a mail catcher pre-wired.

```bash
docker compose up -d --build      # build + start the whole stack
docker compose up -d db           # or just the DB (enough to run tests)
docker compose logs -f wordpress  # tail logs
docker compose down               # stop (keeps data)
docker compose down -v            # stop AND wipe the WP install + DB volumes
```

### Services & ports

| Service     | URL / host                | Purpose                                            |
| ----------- | ------------------------- | -------------------------------------------------- |
| `wordpress` | http://localhost:8080     | WordPress; this plugin is bind-mounted (live edits)|
| `db`        | `127.0.0.1:3308`          | MariaDB — app DB **and** the PHPUnit `wptests` DB  |
| `adminer`   | http://localhost:8082     | Database GUI                                        |
| `mailpit`   | http://localhost:8025     | Catches all outgoing mail (SMTP on `1025`)         |

On first run, open http://localhost:8080 and complete the WordPress install,
then activate the plugin from **Plugins** in wp-admin. Your code edits are live
(bind-mounted); `WP_DEBUG` + `WP_DEBUG_LOG` are on, logging to
`wp-content/debug.log` inside the container.

> **Picking up a newer base image:** the WordPress install lives in a named
> volume, so a plain `up` keeps the old version. Run `docker compose down -v`
> then `docker compose up -d --build` to recreate it. This wipes the dev DB and
> install — your bind-mounted plugin code is untouched.

### Xdebug (step debugging)

Xdebug 3 is enabled in `debug,develop` mode on port **9003**, IDE key `VSCODE`
(see `docker-configs/xdebug.ini`). The compose file maps
`host.docker.internal:host-gateway` so the container can reach your IDE on
**every OS** — required on Linux/WSL2, and a harmless no-op on Docker Desktop
for Mac/Windows. Point your editor's debug listener at port 9003 and set a
path mapping from the project root to
`/var/www/html/wp-content/plugins/stacker-boilerplate`.

### Develop in a Dev Container (VS Code)

`.devcontainer/` lets you open the project **inside** the running container
(VS Code [Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers)
extension + Docker). It **reuses the same `docker-compose.yaml`** — no second
stack to maintain — and attaches the editor to the `wordpress` service, with the
workspace rooted at `/var/www/html/wp-content/plugins/stacker-boilerplate`.

1. Run the build tooling on the **host** first so `vendor/` and `node_modules/`
   exist (they're shared into the container via the bind mount):

   ```bash
   composer install
   npm install
   ```

2. In VS Code: **Reopen in Container** (Command Palette → _Dev Containers:
   Reopen in Container_). The first open starts the stack and installs the
   recommended PHP/JS extensions; later opens just attach and are fast.

Notes:

- **Build tooling stays on the host.** The container doesn't install Node or
  Composer, so keep running `npm run start` / `composer …` on your machine —
  this is what keeps reopening quick (no re-installing the ~1 GB `node_modules`
  over the mount).
- **Xdebug just works.** A small overlay (`.devcontainer/docker-compose.devcontainer.yaml`
  → `xdebug.devcontainer.ini`) repoints `xdebug.client_host` to `localhost`
  because the IDE runs _inside_ the container here. Pick the bundled **Listen
  for XDebug** launch config and set a breakpoint. CLI tooling (phpcs/phpcbf,
  the terminal) runs with `XDEBUG_MODE=off` so linters aren't tripped up by
  Xdebug connection notices; to step-debug a CLI script, run it with an explicit
  `XDEBUG_MODE=debug`.
- **Don't run both at once.** A plain `docker compose up` and the Dev Container
  share the same Compose project and host ports — use one or the other.

### Cross-platform notes

The stack is designed to run unmodified on **macOS (Intel & Apple Silicon),
Windows, Linux, and WSL2**:

- All images are multi-arch, so they run natively on Apple Silicon (no
  emulation). Mailpit replaces the older amd64-only mailcatcher for this reason.
- `.gitattributes` forces **LF** line endings on files that run inside the Linux
  container (`*.php`, `*.ini`, `*.sh`, `*.sql`, `Dockerfile`), so Windows
  checkouts don't ship CRLF that would break PHP ini parsing or shell scripts.
- Need to pin a specific WordPress version for reproducible builds? Edit the
  `FROM` line in `Dockerfile` (e.g. `wordpress:6.8-php8.3-apache`).

## Running tests

Tests use [PHPUnit](https://phpunit.de/) with the official
[WordPress test framework](https://make.wordpress.org/core/handbook/testing/automated-testing/)
(`wp-phpunit` + `yoast/phpunit-polyfills`). They run against a **real MySQL
database** — the suite drops and recreates tables on every run, so never point it
at a database you care about.

### 1. Make sure PHP has the MySQL extension

The WordPress bootstrap fails with *"missing the MySQL extension"* if `mysqli`
isn't loaded. Verify:

```bash
php -m | grep -i mysqli
```

If nothing prints, install it (Debian/Ubuntu/WSL example — adjust the version to
your PHP):

```bash
sudo apt-get install -y php8.3-mysql
sudo phpenmod mysqli   # if still not enabled
```

### 2. Start the test database

The bundled `docker-compose.yaml` provides MariaDB on `127.0.0.1:3308` and
auto-creates the `wptests` database (see `docker-configs/init/wptests.sql`),
which matches the credentials in `tests/wp-config.php`:

```bash
docker compose up -d db
```

> Using **Local by Flywheel** or a system MySQL instead? Create a `wptests`
> database and update the `DB_*` constants in `tests/wp-config.php` to match
> (host/port, user, password). See the notes at the top of that file.

### 3. Run the suite

```bash
composer test
# or directly:
vendor/bin/phpunit
```

Tests live in `tests/` and are discovered by the `test-*.php` filename prefix
(see `phpunit.xml.dist`). `tests/test-sample.php` is a working example using
`WP_UnitTestCase`.

## Coding standards

```bash
composer phpcs    # check against WordPress Coding Standards
composer phpcbf   # auto-fix what it can
```
