<?php
/**
 * Plugin's helpers functions
 *
 * @package Stacker
 * @since 1.0
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

if ( ! function_exists( 'stacker_plugin_dd' ) ) {
	/**
	 * Dumps the passed variable.
	 *
	 * No-op unless the plugin is in development mode, so it is safe to leave in
	 * place — it will never leak output on production.
	 *
	 * @param mixed $variable  The variable to dump.
	 * @param bool  $terminate Whether to die() after dumping.
	 * @return void
	 */
	function stacker_plugin_dd( mixed $variable, bool $terminate = false ): void {
		if ( ! STACKER_PLUGIN_DEVELOPMENT_MODE ) {
			return;
		}

		echo '<pre>';
		// phpcs:ignore
		var_dump( $variable );
		echo '</pre>';

		if ( true === $terminate ) {
			die();
		}
	}
}
