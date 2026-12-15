<?php
/**
 * Plugin Name: Panorama Block – Display 360-Degree Panoramic Views
 * Description: Show your story or Memories on the web.
 * Version: 1.2.2
 * Requires at least: 6.5
 * Requires PHP: 7.1
 * Author: bPlugins
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: panorama-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'BPGB_VERSION', '1.2.2' );
define( 'BPGB_DIR_URL', plugin_dir_url( __FILE__ ) );


class BPGBBlock{
	function __construct(){
		add_action( 'init', [$this, 'onInit'] );
		add_action( 'admin_menu', [$this, 'adminMenu'] );
		add_action( 'admin_enqueue_scripts', [$this, 'adminEnqueueScripts'] );
		add_action( 'admin_init', [$this, 'handleActivationRedirect'] );
		add_action( 'wp_ajax_pnbSaveUninstallOption', [$this, 'saveUninstallOption'] );
		add_filter( 'plugin_action_links_' . plugin_basename(__FILE__), [$this, 'actionLinks'] );
	}

    function onInit(){
		// The viewer libraries are loaded only where a Panorama block is (block.json lists the handle for the editor and the front end).
		wp_register_script( 'bpgb-three', BPGB_DIR_URL . 'assets/js/three.min.js', [], '0.117.1', true );
		wp_register_script( 'bpgb-panolens', BPGB_DIR_URL . 'assets/js/panolens.js', [ 'bpgb-three' ], '0.12.0', true );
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
				id='pnbCurrentBplDashboard'
				data-info='<?php echo esc_attr( wp_json_encode( [
					'version' => BPGB_VERSION,
					'adminUrl' => admin_url(),
					'deleteDataOnUninstall' => (bool) get_option( 'pnb_delete_data_on_uninstall', false ),
					'uninstallNonce'        => wp_create_nonce( 'pnb_uninstall_nonce' ),
				] ) ); ?>'
			></div>
		<?php
	}

	function adminEnqueueScripts($screen){
		if ($screen === "toplevel_page_panorama_block_dashboard") {
			$asset = include plugin_dir_path( __FILE__ ) . 'build/admin-dashboard.asset.php';
			wp_enqueue_script( 'bpl-admin-dashboard-js', BPGB_DIR_URL . 'build/admin-dashboard.js', array_merge( $asset['dependencies'], [ 'wp-util' ] ), BPGB_VERSION, true );
			wp_set_script_translations( 'bpl-admin-dashboard-js', 'panorama-block', plugin_dir_path( __FILE__ ) . 'languages' );
			wp_enqueue_style( 'bpl-admin-dashboard-css', BPGB_DIR_URL . 'build/admin-dashboard.css', [], BPGB_VERSION );
		}
	}

	function saveUninstallOption() {
		// Check nonce.
		$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
		if ( ! wp_verify_nonce( $nonce, 'pnb_uninstall_nonce' ) ) {
			wp_send_json_error( array( 'message' => __( 'Invalid security token.', 'panorama-block' ) ) );
		}

		// Check user capability.
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( array( 'message' => __( 'You do not have permission to manage options.', 'panorama-block' ) ) );
		}

		// Check enabled post value.
		$enabled = isset( $_POST['enabled'] ) && filter_var( wp_unslash( $_POST['enabled'] ), FILTER_VALIDATE_BOOLEAN );

		// Update option.
		update_option( 'pnb_delete_data_on_uninstall', $enabled );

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
		if ( get_option( 'pnb_do_activation_redirect', false ) ) {
			delete_option( 'pnb_do_activation_redirect' );

			// Prevent redirect on bulk activation, ajax, cron, or REST API request
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended
			if ( isset( $_GET['activate-multi'] ) || 
				 ( defined( 'DOING_AJAX' ) && DOING_AJAX ) || 
				 ( defined( 'DOING_CRON' ) && DOING_CRON ) || 
				 ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
				return;
			}

			wp_safe_redirect( admin_url( 'admin.php?page=panorama_block_dashboard' ) );
			exit;
		}
	}
}
new BPGBBlock;

// Register activation redirect
register_activation_hook( __FILE__, 'pnb_plugin_activate' );
function pnb_plugin_activate() {
    add_option( 'pnb_do_activation_redirect', true );
}