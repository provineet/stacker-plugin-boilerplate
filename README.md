# Stacker WordPress Plugin Boilerplate

A modern WordPress plugin development boilerplate (PHP 8.1+, WordPress 7.0) with
[`@wordpress/scripts`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/)
for asset building and PHPUnit for testing.

## Requirements

- PHP **8.1+** (CLI) with the `mysqli` extension
- Composer
- Node.js + npm (for asset builds)
- Docker (optional, provides the test/dev database)

## Install

```bash
composer install
npm install
```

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
