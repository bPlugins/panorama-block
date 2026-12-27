<?php
/**
 * Plugin Name: Panorama - Gutenberg Block
 * Description: Show your story or Memories on the web.
 * Version: 1.0.3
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
define( 'BPGB_VERSION', 'localhost' === $_SERVER[ 'HTTP_HOST' ] ? time() : '1.0.3' );

// Block Directory
class BPGBBlockDirectory{
	function __construct(){
		add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
		add_action( 'wp_enqueue_scripts', [$this, 'enqueueScripts'] );
		add_action( 'init', [$this, 'register'] );
	}

	function has_reusable_block( $block_name ){
		if( get_the_ID() ){
			if ( has_block( 'block', get_the_ID() ) ){
				// Check reusable blocks
				$content = get_post_field( 'post_content', get_the_ID() );
				$blocks = parse_blocks( $content );
	
				if ( !is_array( $blocks ) || empty( $blocks ) ) {
					return false;
				}
	
				foreach ( $blocks as $block ) {
					if ( $block['blockName'] === 'core/block' && ! empty( $block['attrs']['ref'] ) ) {
						if( has_block( $block_name, $block['attrs']['ref'] ) ){
						 	return true;
						}
					}
				}
			}
		}
		return false;
	}

	function enqueueBlockAssets(){ 
		wp_register_script( 'threeJS', BPGB_PLUGIN_DIR . 'assets/js/three.min.js', [], BPGB_VERSION, true ); 
		wp_register_script( 'panoramaJS', BPGB_PLUGIN_DIR . 'assets/js/panorama.min.js', [ 'threeJS' ], BPGB_VERSION, true );

		wp_register_style( 'bbgbStyle', BPGB_PLUGIN_DIR . 'assets/css/style.css', [], BPGB_VERSION);
		wp_register_style( 'bpgb-panorama-style', plugins_url( 'dist/style.css', __FILE__ ), [], BPGB_VERSION ); // Both Style

		if( $this->has_reusable_block( 'bpgb/panorama' ) || has_block( 'bpgb/panorama', get_the_ID() ) ){
			wp_enqueue_style( 'bpgb-panorama-style' );
		}
	}

	function enqueueScripts(){
		wp_register_script( 'bpgb-panorama-script', plugins_url( 'dist/script.js', __FILE__ ), [ 'panoramaJS' ], BPGB_VERSION, true ); // Frontend Script

		if( $this->has_reusable_block( 'bpgb/panorama' ) || has_block( 'bpgb/panorama', get_the_ID() ) ){
			wp_enqueue_script( 'bpgb-panorama-script' );
		}
	}

	function register() {		
		wp_register_style( 'bpgb-panorama-editor-style', plugins_url( 'dist/editor.css', __FILE__ ), [ 'wp-edit-blocks' ], BPGB_VERSION ); // Backend Style

		register_block_type( __DIR__, [
			'editor_style'  => 'bpgb-panorama-editor-style',
			'render_callback' => [$this, 'render']
		] ); // Register Block

		wp_set_script_translations( 'bpgb-panorama-editor-script', 'panorama-block', plugin_dir_path( __FILE__ ) . 'languages' ); // Translate
	}

	function render( $attributes ){
		extract( $attributes );
		$align = $align ?? '';
		$alignment = $alignment ?? 'center';
		$cId = $cId ?? '';
		$panoType = $panoType ?? 'image';
		$panoImage = $panoImage ?? [ 'id' => null, 'url' => '', 'alt' => '', 'title' => '' ];
		$panoVideo = $panoVideo ?? [ 'id' => null, 'url' => '' ];
		$width = $width ?? '100%';
		$height = $height ?? '320px';
		$autoRotate = $autoRotate ?? true;
		$rotateSpeed = $rotateSpeed ?? 2;
		$hideControl = $hideControl ?? true;

		$jsonData = wp_json_encode( [ 'panoType' => $panoType, 'panoImage' => $panoImage , 'panoVideo' =>$panoVideo, 'width' =>$width, 'height' =>$height, 'autoRotate' => $autoRotate, 'rotateSpeed' => $rotateSpeed, 'hideControl' => $hideControl ] );

		ob_start(); ?>
		<div class='wp-block-bpgb-panorama <?php echo 'align' . esc_attr( $align ); ?>' id="bpgb_panorama-<?php echo esc_attr($cId); ?>" data-panorama="<?php echo esc_attr($jsonData); ?>">
		<style>
			<?php echo '#bpgb_panorama-'.esc_attr( $cId ); ?> {
				text-align: <?php echo esc_attr( $alignment ); ?>;
			}
			<?php echo '#bpgb_panorama-'.esc_attr( $cId ); ?> .bpgb_panorama {
				width: <?php echo esc_attr( $width ); ?>;
				height: <?php echo esc_attr( $height); ?>;
			}
		</style>

			<div class="bpgb_panorama"></div>
		</div>
		<?php  return ob_get_clean();
	} // Render
}
new BPGBBlockDirectory;