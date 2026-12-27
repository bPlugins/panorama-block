<?php
/**
 * Plugin Name: Panorama Block – Display 360-Degree Panoramic Views
 * Description: Show your story or Memories on the web.
 * Version: 1.2.3
 * Requires at least: 6.5
 * Requires PHP: 7.1
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: panorama-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'BPGB_VERSION', '1.2.3' );
define( 'BPGB_DIR_URL', plugin_dir_url( __FILE__ ) );


class BPGBBlock{
	function __construct(){
		add_action( 'init', [$this, 'onInit'] );
		add_action( 'admin_menu', [$this, 'adminMenu'] );
		add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
		add_action( 'admin_init', [$this, 'upgradeOptions'] );
		add_action( 'admin_init', [$this, 'handleActivationRedirect'] );
		add_action( 'wp_ajax_bpgbSaveUninstallOption', [$this, 'saveUninstallOption'] );
		add_filter( 'plugin_action_links_' . plugin_basename(__FILE__), [$this, 'actionLinks'] );
	}

    function onInit(){
		// Photo Sphere Viewer with three.js (built from src/vendor/photo-sphere-viewer.js). It is loaded only where a Panorama
		// block is: block.json lists the handle for the editor and the front end.
		$viewer = include plugin_dir_path( __FILE__ ) . 'build/photo-sphere-viewer.asset.php';
		wp_register_script( 'bpgb-photo-sphere-viewer', BPGB_DIR_URL . 'build/photo-sphere-viewer.js', $viewer['dependencies'], $viewer['version'], true );
		wp_register_style( 'bpgb-photo-sphere-viewer', BPGB_DIR_URL . 'build/photo-sphere-viewer.css', [], $viewer['version'] );
		if ( ! class_exists( 'WP_Block_Type_Registry' ) || ! \WP_Block_Type_Registry::get_instance()->is_registered( 'bpgb/panorama' ) ) {
			register_block_type(__DIR__ . '/build');
		}
    }

	function adminMenu(){
		add_menu_page(
			__( 'Panorama Block', 'panorama-block' ),
			__( 'Panorama Block', 'panorama-block' ),
			'manage_options',
			'panorama_block_dashboard',
			[$this, 'renderDashboardPage'],
			'dashicons-format-image'
		);
	}

	function renderDashboardPage(){
		?>
			<div
				id='bpgbCurrentBplDashboard'
				data-info='<?php echo esc_attr( wp_json_encode( [
					'version' => BPGB_VERSION,
					'adminUrl' => admin_url(),
					'deleteDataOnUninstall' => $this->deleteDataOnUninstall(),
					'uninstallNonce'        => wp_create_nonce( 'bpgb_uninstall_nonce' ),
				], JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP ) ); ?>'
			></div>
		<?php
	}

	function adminEnqueueScripts($screen){
		if ($screen === "toplevel_page_panorama_block_dashboard") {
			$asset = include plugin_dir_path( __FILE__ ) . 'build/admin-dashboard.asset.php';
			wp_enqueue_script( 'bpgb-admin-dashboard-js', BPGB_DIR_URL . 'build/admin-dashboard.js', array_merge( $asset['dependencies'], [ 'wp-util', 'wp-core-data' ] ), BPGB_VERSION, true );
			wp_set_script_translations( 'bpgb-admin-dashboard-js', 'panorama-block', plugin_dir_path( __FILE__ ) . 'languages' );
			wp_enqueue_style( 'bpgb-admin-dashboard-css', BPGB_DIR_URL . 'build/admin-dashboard.css', [], BPGB_VERSION );
		}
	}

	// The setting was stored as pnb_delete_data_on_uninstall before 1.2.2. The new name is used first; the old value is the fallback.
	function deleteDataOnUninstall(){
		$value = get_option( 'bpgb_delete_data_on_uninstall', null );
		if ( null === $value ) {
			$value = get_option( 'pnb_delete_data_on_uninstall', false );
		}
		return (bool) $value;
	}

	// Copies the old option value to the new name once. The old option is kept.
	function upgradeOptions(){
		if ( get_option( 'bpgb_db_version' ) === BPGB_VERSION ) {
			return;
		}
		if ( null === get_option( 'bpgb_delete_data_on_uninstall', null ) && false !== get_option( 'pnb_delete_data_on_uninstall', false ) ) {
			add_option( 'bpgb_delete_data_on_uninstall', (bool) get_option( 'pnb_delete_data_on_uninstall', false ) );
		}
		update_option( 'bpgb_db_version', BPGB_VERSION );
	}

	function saveUninstallOption() {
		// Check nonce.
		$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
		if ( ! wp_verify_nonce( $nonce, 'bpgb_uninstall_nonce' ) ) {
			wp_send_json_error( array( 'message' => __( 'Invalid security token.', 'panorama-block' ) ) );
		}

		// Check user capability.
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( array( 'message' => __( 'You do not have permission to manage options.', 'panorama-block' ) ) );
		}

		// Check enabled post value.
		$enabled = isset( $_POST['enabled'] ) && filter_var( wp_unslash( $_POST['enabled'] ), FILTER_VALIDATE_BOOLEAN );

		// Update option.
		update_option( 'bpgb_delete_data_on_uninstall', $enabled );

		wp_send_json_success( array(
			'enabled' => $enabled,
			'message' => $enabled 
				? __( 'Data will be deleted on uninstall.', 'panorama-block' ) 
				: __( 'Data will be preserved on uninstall.', 'panorama-block' )
		) );
	}

	function actionLinks($links) {
		$help_link = '<a href="' . esc_url( admin_url( 'admin.php?page=panorama_block_dashboard' ) ) . '" style="color:#FF7A00;font-weight:bold;">' . esc_html__( 'Help & Demos', 'panorama-block' ) . '</a>';
		$links[] = $help_link;
		return $links;
	}

	function handleActivationRedirect() {
		// pnb_do_activation_redirect is the flag name used before 1.2.2.
		if ( get_option( 'bpgb_do_activation_redirect', false ) || get_option( 'pnb_do_activation_redirect', false ) ) {
			delete_option( 'bpgb_do_activation_redirect' );
			delete_option( 'pnb_do_activation_redirect' );

			// Prevent redirect on bulk or network activation, WP-CLI, ajax, cron, or REST API request, and for users who cannot open the dashboard
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			if ( isset( $_GET['activate-multi'] ) ||
				 is_network_admin() ||
				 ( defined( 'WP_CLI' ) && WP_CLI ) ||
				 ( defined( 'DOING_AJAX' ) && DOING_AJAX ) ||
				 ( defined( 'DOING_CRON' ) && DOING_CRON ) ||
				 ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ||
				 ! current_user_can( 'manage_options' ) ) {
				return;
			}

			wp_safe_redirect( admin_url( 'admin.php?page=panorama_block_dashboard' ) );
			exit;
		}
	}
}
new BPGBBlock;

// Register activation redirect
register_activation_hook( __FILE__, 'bpgb_plugin_activate' );
function bpgb_plugin_activate( $network_wide = false ) {
	// No welcome redirect after a network-wide, WP-CLI, REST API or ajax activation.
	if ( $network_wide || ( defined( 'WP_CLI' ) && WP_CLI ) || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || wp_doing_ajax() ) {
		return;
	}
	add_option( 'bpgb_do_activation_redirect', true );
}
