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
 * @param [type]  $var sadsd.
 * @param boolean $die sdsd.
 * @return void
 */
function dd( $var, $die = false ) {
	echo '<pre>';
	var_dump( $var );
	echo '</pre>';

	( true === $die ) && die();
}
