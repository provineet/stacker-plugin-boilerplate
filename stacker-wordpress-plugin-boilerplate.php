<?php
/**
 * Stacker Boilerplate Plugin
 *
 * @wordpress-plugin
 * Plugin Name:       Stacker Boilerplate Plugin
 * Plugin URI:        https://blogohblog.com/stacker-boilerplate-plugin
 * Description:       A modern WordPress Plugin Development boilerplate for your next awesome project.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      8.1
 * Author:            Vineet Verma
 * Author URI:        https://blogohblog.com
 * Text Domain:       stacker-plugin-boilerplate
 * License:           GPL-2.0-or-later
 * License URI:       http://www.gnu.org/licenses/gpl-2.0.html
 *
 * @package           Stacker Main
 *
 * @author            Vineet Verma
 * @copyright         2026 Vineet Verma | https://blogohblog.com
 * @license           GPL-2.0-or-later
 */

/*
Stacker is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
any later version.

Stacker is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with Stacker. If not, see https://www.gnu.org/licenses/old-licenses/gpl-2.0.txt
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/*
 * Development mode toggle.
 *
 * Defaults to the site's environment type so production installs are never put
 * into development mode by accident. Override it by defining the constant in
 * wp-config.php before this plugin loads.
 */
defined( 'STACKER_PLUGIN_DEVELOPMENT_MODE' ) || define(
	'STACKER_PLUGIN_DEVELOPMENT_MODE',
	in_array( wp_get_environment_type(), array( 'local', 'development' ), true )
);

// Our plugin constants.
defined( 'STACKER_PLUGIN_NAME' ) || define( 'STACKER_PLUGIN_NAME', 'Stacker Boilerplate Plugin' );
defined( 'STACKER_PLUGIN_VERSION' ) || define( 'STACKER_PLUGIN_VERSION', '1.0.0' );
defined( 'STACKER_PLUGIN_SLUG' ) || define( 'STACKER_PLUGIN_SLUG', 'stacker-plugin-boilerplate' );
defined( 'STACKER_PLUGIN_PATH' ) || define( 'STACKER_PLUGIN_PATH', trailingslashit( plugin_dir_path( __FILE__ ) ) );
defined( 'STACKER_PLUGIN_URI' ) || define( 'STACKER_PLUGIN_URI', trailingslashit( plugin_dir_url( __FILE__ ) ) );
defined( 'STACKER_PLUGIN_ASSETS' ) || define( 'STACKER_PLUGIN_ASSETS', STACKER_PLUGIN_URI . 'assets/' );
// Set true if our plugin registers custom gutenberg blocks.
defined( 'STACKER_PLUGIN_BLOCKS' ) || define( 'STACKER_PLUGIN_BLOCKS', true );

/**
 * Plugin activation callback.
 *
 * @return void
 */
function stacker_plugin_activate(): void {
	// Runs on plugin activation. Flush rewrite rules here *after* registering
	// any custom post types or rewrite rules, e.g. flush_rewrite_rules().
}

register_activation_hook( __FILE__, 'stacker_plugin_activate' );

/**
 * Plugin deactivation callback.
 *
 * @return void
 */
function stacker_plugin_deactivate(): void {
	// Runs on plugin deactivation. Clear scheduled events and flush rewrite
	// rules here. Do NOT delete user data on deactivation — use uninstall.php.
}

register_deactivation_hook( __FILE__, 'stacker_plugin_deactivate' );


// Require Composer Vendor directory autoloader if present.
if ( is_readable( STACKER_PLUGIN_PATH . 'vendor/autoload.php' ) ) {
	require_once STACKER_PLUGIN_PATH . 'vendor/autoload.php';
}

// Registering our plugin autoloaders.
if ( is_readable( STACKER_PLUGIN_PATH . 'inc/class-loader.php' ) ) {
	require_once STACKER_PLUGIN_PATH . 'inc/class-loader.php';
	\STACKER_PLUGIN\Loader::instance();
}

/**
 * ******************************************************************************************
 * If your plugin isn't registering custom gutenberg blocks.
 * 1. You can remove all the code below.
 * 2. Delete ./src/blocks directory.
 * 3. Delete ./build/blocks directory.
 * 4. Delete ./inc/enums/class-block.php.
 * ******************************************************************************************
 */

// Registers custom blocks of our theme.
if ( true === STACKER_PLUGIN_BLOCKS ) {
	add_action( 'init', 'stacker_plugin_register_custom_blocks' );

	/**
	 * Registers Blocks for our plugin.
	 *
	 * On WP 6.8+ the compiled `block.json` metadata is bulk-loaded from a single
	 * generated manifest (`blocks/blocks-manifest.php`) for performance, avoiding
	 * a filesystem read + JSON parse per block. We then register each block type.
	 *
	 * @return void
	 */
	function stacker_plugin_register_custom_blocks(): void {
		$blocks_dir = STACKER_PLUGIN_PATH . 'blocks';

		// Bulk-register metadata from the manifest (WordPress 6.8+).
		if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
			$manifest = $blocks_dir . '/blocks-manifest.php';
			if ( is_readable( $manifest ) ) {
				wp_register_block_metadata_collection( $blocks_dir, $manifest );
			}
		}

		foreach ( \STACKER_PLUGIN\Enums\Block::cases() as $block ) {
			register_block_type( $blocks_dir . '/' . $block->value );
		}
	}

	// Adds our plugin's custom block category.
	add_filter(
		'block_categories_all',
		static function ( array $categories ): array {
			$categories[] = array(
				'slug'  => 'stacker-boilerplate-category',
				'title' => __( 'Stacker Blocks', 'stacker-plugin-boilerplate' ),
			);

			return $categories;
		}
	);
}

// Below code routes outgoing mail to the Mailcatcher container for local dev.
// IMPORTANT: Below code should be removed if you're not running 'docker compose up'.
if ( true === STACKER_PLUGIN_DEVELOPMENT_MODE ) {
	add_action( 'phpmailer_init', 'stacker_plugin_mailer_config', 10, 1 );
	/**
	 * Sets PHPMailer for Mailcatcher Settings
	 *
	 * @param \PHPMailer\PHPMailer\PHPMailer $mailer php mailer class object.
	 * @return void
	 */
	function stacker_plugin_mailer_config( $mailer ): void {
		$mailer->IsSMTP();
		// phpcs:disable
		$mailer->Host      = 'mailcatcher'; // your SMTP server
		$mailer->Port      = 1025;
		$mailer->SMTPDebug = 0; // write 0 if you don't want to see client/server communication in page
		$mailer->CharSet   = 'utf-8';
		// phpcs:enable
	}
}
