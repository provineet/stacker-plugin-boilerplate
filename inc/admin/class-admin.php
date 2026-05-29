<?php
/**
 * Admin class
 *
 * @package Stacker
 * @since 1.0
 */

declare(strict_types=1);

namespace STACKER_PLUGIN\ADMIN;

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Entry point for all admin-side functionality.
 */
final class Admin {

	/**
	 * Constructor.
	 *
	 * @param Hooks $hooks Admin hooks handler.
	 */
	public function __construct( private readonly Hooks $hooks = new Hooks() ) {}
}
