<?php
/**
 * Plugin Name: Panorama - Gutenberg Block
 * Description: Show your story or Memories on the web.
 * Version: 1.0.1
 * Author: bPlugins LLC
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: panorama-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'BPGB_PLUGIN_DIR', plugin_dir_url( __FILE__ ));
define( 'BPGB_VERSION', 'localhost' === $_SERVER['HTTP_HOST'] ? time() : '1.0.0' );

// Block Directory
class BPGBBlockDirectory{
    protected static $_instance = null;

    function __construct(){
        add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
        add_action( 'init', [$this, 'register'] );
    }

    public static function instance(){
        if( self::$_instance === null ){
            self::$_instance = new self();
        }
        return self::$_instance;
    }

    function enqueueBlockAssets(){ 
        wp_enqueue_script( 'bbgb-three-script', BPGB_PLUGIN_DIR . 'assets/js/three.min.js', [], BPGB_VERSION, true ); 
        wp_enqueue_script( 'bbgb-pano-script', BPGB_PLUGIN_DIR . 'assets/js/panorama.min.js', ['bbgb-three-script'], BPGB_VERSION, true ); 
        wp_enqueue_style( 'bbgb-pano-css', BPGB_PLUGIN_DIR . 'assets/css/style.css', [], BPGB_VERSION); 
    }

    function register() {
        wp_register_script( 'bpgb_editor_script', plugins_url( 'dist/editor.js', __FILE__ ), [ 'wp-blob', 'wp-block-editor', 'wp-blocks', 'wp-components', 'wp-compose', 'wp-data', 'wp-element', 'wp-html-entities', 'wp-i18n', 'wp-rich-text', 'bbgb-pano-script' ], BPGB_VERSION, false ); // Backend Script
        wp_register_style( 'bpgb_editor_style', plugins_url( 'dist/editor.css', __FILE__ ), [ 'wp-edit-blocks' ], BPGB_VERSION ); // Backend Style
        wp_register_script( 'bpgb_script', plugins_url( 'dist/script.js', __FILE__ ), [ 'jquery', 'bbgb-pano-script' ], BPGB_VERSION, true ); // Frontend Script
        wp_register_style( 'bpgb_style', plugins_url( 'dist/style.css', __FILE__ ), [ 'wp-editor' ], BPGB_VERSION ); // Both Style

        register_block_type( 'bpgb/panorama', [
            'editor_script' => 'bpgb_editor_script',
            'editor_style'  => 'bpgb_editor_style',
            'script'        => 'bpgb_script',
            'style'         => 'bpgb_style',
            'render_callback' => [$this, 'render']
        ] ); // Register Block

        wp_set_script_translations( 'bpgb_editor_script', 'panorama-block', plugin_dir_path( __FILE__ ) . 'languages' ); // Translate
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
BPGBBlockDirectory::instance();