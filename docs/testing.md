# 🧪 Running tests

Tests use [PHPUnit](https://phpunit.de/) with the official
[WordPress test framework](https://make.wordpress.org/core/handbook/testing/automated-testing/)
(`wp-phpunit` + `yoast/phpunit-polyfills`). They run against a real MySQL
database. The suite drops and recreates tables on every run, so never point it
at a database you care about.

## 1. 🐘 Make sure PHP has the MySQL extension

The WordPress bootstrap fails with *"missing the MySQL extension"* if `mysqli`
isn't loaded. Verify:

```bash
php -m | grep -i mysqli
```

If nothing prints, install it (Debian/Ubuntu/WSL example; adjust the version to
your PHP):

```bash
sudo apt-get install -y php8.3-mysql
sudo phpenmod mysqli   # if still not enabled
```

## 2. 🗄️ Start the test database

The bundled `docker-compose.yaml` provides MariaDB on `127.0.0.1:3308` and
auto-creates the `wptests` database (see `docker-configs/init/wptests.sql`),
which matches the credentials in `tests/wp-config.php`:

```bash
docker compose up -d db
```

> Using **Local by Flywheel** or a system MySQL instead? Create a `wptests`
> database and update the `DB_*` constants in `tests/wp-config.php` to match
> (host/port, user, password). See the notes at the top of that file.

## 3. ▶️ Run the suite

```bash
composer test
# or directly:
vendor/bin/phpunit
```

Tests live in `tests/` and are discovered by the `test-*.php` filename prefix
(see `phpunit.xml.dist`). `tests/test-sample.php` is a working example using
`WP_UnitTestCase`.

## ✍️ Writing tests

Each test is a class that extends `WP_UnitTestCase` (from the WordPress test
framework), giving you a fully booted WordPress on a real database, so core
functions, hooks, the options API, factories, and so on are all available. The
plugin itself is loaded in `tests/bootstrap.php`, so its classes and functions
are ready to test directly.

A few rules the loader relies on:

- **File name** must start with `test-` (e.g. `tests/test-settings.php`). Files
  without that prefix are ignored.
- **Test methods** must start with `test_` (or carry a `@test` annotation).
- **Assert something.** The suite runs with `beStrictAboutTestsThatDoNotTestAnything`,
  so a test with no assertions is reported as risky and **fails** the run.

A minimal test for one of the plugin's own functions:

```php
<?php
/**
 * @package Stacker Main_Boilerplate
 */
class SettingsTest extends WP_UnitTestCase {

	public function test_get_setting_returns_default_before_first_save() {
		// stacker_plugin_get_setting() is the plugin helper; it should fall
		// back to the registered default when nothing is stored yet.
		$this->assertSame( '', stacker_plugin_get_setting( 'website_url' ) );
	}

	public function test_get_setting_returns_fallback_for_unknown_key() {
		$this->assertSame(
			'fallback',
			stacker_plugin_get_setting( 'not_a_real_key', 'fallback' )
		);
	}
}
```

### 🔧 Set-up and tear-down

The WordPress test case **resets state between tests** for you: every test runs
in a database transaction that is rolled back afterwards, and the hook globals
are restored. You generally do **not** need to clean up options, posts, or users
you create. Use `set_up()` / `tear_down()` (note the snake_case names from the
Yoast polyfills) for per-test fixtures, and always call the parent:

```php
public function set_up() {
	parent::set_up();
	// runs before every test_* method
}

public function tear_down() {
	// undo anything that escapes the transaction (e.g. filters you added
	// outside the rollback, temp files, $_GET/$_POST you mutated)
	parent::tear_down();
}
```

### 🧰 Useful helpers from `WP_UnitTestCase`

- **Factories** create real fixture data: `self::factory()->post->create()`,
  `->user->create( array( 'role' => 'administrator' ) )`, `->term->create()`,
  etc. Use `*_and_get()` variants to get the object back.
- **Acting as a user:** `wp_set_current_user( $admin_id )` to test
  capability/permission paths.
- **Hooks:** assert your plugin registered something with
  `$this->assertSame( 10, has_action( 'init', 'my_callback' ) )`.
- **Expecting failures:** `$this->expectException()`, and the WP-specific
  `$this->setExpectedDeprecated()` / `setExpectedIncorrectUsage()` for code that
  calls `_deprecated_function()` / `_doing_it_wrong()`.

### 🔁 Running a single test while iterating

```bash
vendor/bin/phpunit --filter test_get_setting_returns_fallback_for_unknown_key
vendor/bin/phpunit tests/test-settings.php   # one file
```

See the [WordPress automated-testing handbook](https://make.wordpress.org/core/handbook/testing/automated-testing/writing-phpunit-tests/)
for the full factory and assertion reference.
