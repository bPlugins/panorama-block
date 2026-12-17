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

// A leftover activation redirect flag is removed on every uninstall (pnb_ names were used before 1.2.2).
delete_option( 'bpgb_do_activation_redirect' );
delete_option( 'pnb_do_activation_redirect' );

// Only delete data if user has enabled this setting
$bpgb_delete_data = get_option( 'bpgb_delete_data_on_uninstall', null );
if ( null === $bpgb_delete_data ) {
	$bpgb_delete_data = get_option( 'pnb_delete_data_on_uninstall', false );
}
if ( $bpgb_delete_data ) {
	// Delete the uninstall options themselves
	delete_option( 'bpgb_delete_data_on_uninstall' );
	delete_option( 'pnb_delete_data_on_uninstall' );
	delete_option( 'bpgb_db_version' );
}
