<?php
/**
 * Plugin's helpers functions
 *
 * @package Stacker
 * @since 1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Undocumented function
 *
 * @param [type]  $variable sadsd.
 * @param boolean $terminate sdsd.
 * @return void
 */
function dd( $variable, $terminate = false ) {
	if ( ! STACKER_DEVELOPMENT_MODE ) {
		return;
	}
	echo '<pre>';
    // phpcs:ignore
	var_dump( $variable );
	echo '</pre>';

	( true === $terminate ) && die();
}
