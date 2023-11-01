<?php
/**
 * Stacker Plugin Boilerplate
 *
 * @wordpress-plugin
 * Plugin Name:       Stacker Plugin Boilerplate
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
( defined( 'STACKER_DEVELOPMENT_MODE' ) ) || define( 'STACKER_DEVELOPMENT_MODE', true );
( defined( 'STACKER_NAME' ) ) || define( 'STACKER_NAME', 'Stacker Plugin Boilerplate' );
( defined( 'STACKER_VERSION' ) ) || define( 'STACKER_VERSION', '1.0.0' );
( defined( 'STACKER_SLUG' ) ) || define( 'STACKER_SLUG', 'stacker-plugin-boilerplate' );
( defined( 'STACKER_PATH' ) ) || define( 'STACKER_PATH', trailingslashit( plugin_dir_path( __FILE__ ) ) );
( defined( 'STACKER_URI' ) ) || define( 'STACKER_URI', trailingslashit( plugin_dir_url( __FILE__ ) ) );
( defined( 'STACKER_ASSETS' ) ) || define( 'STACKER_ASSETS', STACKER_URI . '/assets/' );
// Set true if our plugin registers custom gutenbergs blocks.
( defined( 'STACKER_BLOCKS' ) ) || define( 'STACKER_BLOCKS', true );

/**
 * Plugin activation callback
 *
 * @return void
 */
function stacker_boilerplate_activate() {
	// runs on plugin activation actions.
}

register_activation_hook( __FILE__, 'stacker_boilerplate_activate' );

/**
 * Plugin deactivation callback
 *
 * @return void
 */
function stacker_boilerplate_deactivate() {
	// runs on plugin activation actions.
}

register_deactivation_hook( __FILE__, 'stacker_boilerplate_deactivate' );


// Require Composer Vendor directory autoloader if present.
if ( is_readable( STACKER_PATH . '/vendor/autoload.php' ) ) {
	require_once STACKER_PATH . '/vendor/autoload.php';
}

// Registering our plugin autoloaders.
if ( is_readable( STACKER_PATH . '/inc/class-loader.php' ) ) {
	require_once STACKER_PATH . '/inc/class-loader.php';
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
if ( STACKER_BLOCKS === true ) {
	add_action( 'init', 'register_custom_blocks' );

	/**
	 * Registers Blocks for our plugin.
	 *
	 * @return void
	 */
	function register_custom_blocks() {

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
