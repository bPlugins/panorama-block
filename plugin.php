<?php
/**
 * Plugin Name: Panorama - Gutenberg Block
 * Description: Show your story or Memories on the web.
 * Version: 1.0.4
 * Author: bPlugins LLC
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: panorama-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'BPGB_PLUGIN_DIR', plugin_dir_url( __FILE__ ) );
define( 'BPGB_VERSION', 'localhost' === $_SERVER[ 'HTTP_HOST' ] ? time() : '1.0.4' );

// Block Directory
class BPGBBlockDirectory{
	function __construct(){
		add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
		add_action( 'init', [$this, 'register'] );
	}

	function enqueueBlockAssets(){ 
		wp_register_script( 'threeJS', BPGB_PLUGIN_DIR . 'assets/js/three.min.js', [], BPGB_VERSION, true ); 
		wp_register_script( 'panoramaJS', BPGB_PLUGIN_DIR . 'assets/js/panorama.min.js', [ 'threeJS' ], BPGB_VERSION, true );

		wp_register_style( 'bbgbStyle', BPGB_PLUGIN_DIR . 'assets/css/style.css', [], BPGB_VERSION);
	}

	function register() {
		wp_register_script( 'bpgb-panorama-script', plugins_url( 'dist/script.js', __FILE__ ), [ 'panoramaJS' ], BPGB_VERSION, true ); // Frontend Script

		wp_register_style( 'bpgb-panorama-style', plugins_url( 'dist/style.css', __FILE__ ), [ 'bbgbStyle' ], BPGB_VERSION ); // Style

		wp_register_style( 'bpgb-panorama-editor-style', plugins_url( 'dist/editor.css', __FILE__ ), [ 'bpgb-panorama-style' ], BPGB_VERSION ); // Backend Style

		register_block_type( __DIR__, [
			'editor_style'  => 'bpgb-panorama-editor-style',
			'render_callback' => [$this, 'render']
		] ); // Register Block

		wp_set_script_translations( 'bpgb-panorama-editor-script', 'panorama-block', plugin_dir_path( __FILE__ ) . 'languages' ); // Translate
	}

	function render( $attributes ){
		extract( $attributes );

		// Enqueue assets where has block
		wp_enqueue_script( 'bpgb-panorama-script' );
		wp_enqueue_style( 'bpgb-panorama-style' );

		$blockClassName = 'wp-block-bpgb-panorama ' . $className . ' align' . $align;

		ob_start(); ?>
		<div class='<?php echo esc_attr( $blockClassName ); ?>' id='bpgbPanorama-<?php echo esc_attr($cId); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
		<style>
			<?php echo '#bpgbPanorama-'.esc_attr( $cId ); ?> {
				text-align: <?php echo esc_attr( $alignment ); ?>;
			}
			<?php echo '#bpgbPanorama-'.esc_attr( $cId ); ?> .bpgbPanorama {
				width: <?php echo esc_attr( $width ); ?>;
				height: <?php echo esc_attr( $height); ?>;
			}
		</style>

			<div class='bpgbPanorama'></div>
		</div>
		<?php  return ob_get_clean();
	} // Render
}
new BPGBBlockDirectory;