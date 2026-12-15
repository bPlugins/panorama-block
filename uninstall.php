<?php
/**
 * Panorama Block Uninstall
 *
 * This file is called when the plugin is deleted from the WordPress admin dashboard.
 * It cleans up all the data stored by the plugin in the database.
 */

// If uninstall not called from WordPress, exit.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// A leftover activation redirect flag is removed on every uninstall.
delete_option( 'pnb_do_activation_redirect' );

// Only delete data if user has enabled this setting
if ( get_option( 'pnb_delete_data_on_uninstall', false ) ) {
	// Delete the uninstall option itself
	delete_option( 'pnb_delete_data_on_uninstall' );
}
