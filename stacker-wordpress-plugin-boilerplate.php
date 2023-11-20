<?php
/**
 * Stacker Boilerplate Plugin
 *
 * @wordpress-plugin
 * Plugin Name:       Stacker Boilerplate Plugin
 * Plugin URI:        https://blogohblog.com/stacker-wordpress-plugin-boilerplate
 * Description:       A modern WordPress Plugin Development boilerplate for your next awesome project.
 * Version:           1.0.0
 * Requires at least: 5.2
 * Requires PHP:      7.2
 * Author:            Vineet Verma
 * Author URI:        https://blogohblog.com
 * Text Domain:       stacker-boilerplate
 * License:           GPL v3 or later
 * License URI:       http://www.gnu.org/licenses/gpl-3.0.txt
 *
 * @package           Stacker
 *
 * @author            Vineet Verma
 * @copyright         2023 Vineet Verma | BlogOhBlog.com
 * @license           GPL-3.0-or-later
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

// our plugin constants.
( defined( 'STACKER_PLUGIN_DEVELOPMENT_MODE' ) ) || define( 'STACKER_PLUGIN_DEVELOPMENT_MODE', true );
( defined( 'STACKER_PLUGIN_NAME' ) ) || define( 'STACKER_PLUGIN_NAME', 'Stacker Plugin Boilerplate' );
( defined( 'STACKER_PLUGIN_VERSION' ) ) || define( 'STACKER_PLUGIN_VERSION', '1.0.0' );
( defined( 'STACKER_PLUGIN_SLUG' ) ) || define( 'STACKER_PLUGIN_SLUG', 'stacker-plugin-boilerplate' );
( defined( 'STACKER_PLUGIN_PATH' ) ) || define( 'STACKER_PLUGIN_PATH', trailingslashit( plugin_dir_path( __FILE__ ) ) );
( defined( 'STACKER_PLUGIN_URI' ) ) || define( 'STACKER_PLUGIN_URI', trailingslashit( plugin_dir_url( __FILE__ ) ) );
( defined( 'STACKER_PLUGIN_ASSETS' ) ) || define( 'STACKER_PLUGIN_ASSETS', STACKER_PLUGIN_URI . '/assets/' );
// Set true if our plugin registers custom gutenbergs blocks.
( defined( 'STACKER_PLUGIN_BLOCKS' ) ) || define( 'STACKER_PLUGIN_BLOCKS', true );

xdebug_info();

/**
 * Plugin activation callback
 *
 * @return void
 */
function stacker_plugin_activate() {
	// runs on plugin activation actions.
}

register_activation_hook( __FILE__, 'stacker_plugin_activate' );

/**
 * Plugin deactivation callback
 *
 * @return void
 */
function stacker_plugin_deactivate() {
	// runs on plugin activation actions.
}

register_deactivation_hook( __FILE__, 'stacker_plugin_deactivate' );


// Require Composer Vendor directory autoloader if present.
if ( is_readable( STACKER_PLUGIN_PATH . '/vendor/autoload.php' ) ) {
	require_once STACKER_PLUGIN_PATH . '/vendor/autoload.php';
}

// Registering our plugin autoloaders.
if ( is_readable( STACKER_PLUGIN_PATH . '/inc/class-loader.php' ) ) {
	require_once STACKER_PLUGIN_PATH . '/inc/class-loader.php';
	\STACKER_PLUGIN\Loader::instance();
}

/**
 * ******************************************************************************************
 * If your plugin isn't registering custom gutenberg blocks.
 * 1. You can remove all the code below.
 * 2. Delete ./src/blocks directory.
 * 3. Delete ./build/blocks directory.
 * ******************************************************************************************
 */

// Registers custom blocks of our theme.
if ( STACKER_PLUGIN_BLOCKS === true ) {
	add_action( 'init', 'stacker_plugin_register_custom_blocks' );

	/**
	 * Registers Blocks for our plugin.
	 *
	 * @return void
	 */
	function stacker_plugin_register_custom_blocks() {

		register_block_type_from_metadata( __DIR__ . '/blocks/first-block' );
		register_block_type_from_metadata( __DIR__ . '/blocks/second-block' );
	}

	// adds our plugin's custom block category.
	add_filter(
		'block_categories_all',
		function ( $categories ) {

			// Adding a new category.
			$categories[] = array(
				'slug'  => 'stacker-boilerplate-category',
				'title' => 'Stacker Blocks',
			);

			return $categories;
		}
	);
}

// Below code adds mailcatcher for docker compose.
// IMPORTANT: Below code should be removed if you're not running 'docker compose up'.
// Below code is an to for mailcatcher container.
if ( true === STACKER_PLUGIN_DEVELOPMENT_MODE ) {
	add_action( 'plugins_loaded', 'stacker_plugin_send_mail', 1000 );
	/**
	 * Sends a testing mail to mailcatcher
	 *
	 * @return void
	 */
	function stacker_plugin_send_mail() {
		$headers[] = 'From: WordPress<wordpress@mysite.com>';
		wp_mail( 'vineetvrm05@gmail.com', 'My subject', 'message', $headers );
	}

	add_action( 'phpmailer_init', 'stacker_plugin_mailer_config', 10, 1 );
	/**
	 * Sets PHPMailer for Mailcatcher Settings
	 *
	 * @param PHPMAILER $mailer php mailer class object.
	 * @return void
	 */
	function stacker_plugin_mailer_config( $mailer ) {
		$mailer->IsSMTP();
		// phpcs:disable
		$mailer->Host      = 'mailcatcher'; // your SMTP server
		$mailer->Port      = 1025;
		$mailer->SMTPDebug = 0; // write 0 if you don't want to see client/server communication in page
		$mailer->CharSet   = 'utf-8';
		// phpcs:enable
	}
}
