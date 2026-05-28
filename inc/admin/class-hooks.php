<?php
/**
 * Admin Hooks class
 *
 * @package Stacker
 * @since 1.0
 */

namespace STACKER_PLUGIN\ADMIN;

/**
 * Undocumented class
 */
class Hooks {

	/**
	 * Constructor.
	 */
	public function __construct() {

		// registers admin actions.
		$this->register_actions();
	}

	/**
	 * Register admin-side hooks.
	 *
	 * Block styles are loaded per block (and only when a block is present on
	 * the page) by WordPress from each block's block.json `style`/`editorStyle`
	 * entries, so no global stylesheet is enqueued here. Add plugin-wide admin
	 * hooks below.
	 *
	 * @return void
	 */
	public function register_actions() {
		// Example: enqueue the plugin's compiled admin assets.
		// add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_assets' ) ).
	}
}
