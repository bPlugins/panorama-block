<?php
/**
 * Plugin Name: Panorama Block - Lightweight 360 Degree panorama viewer
 * Description: Show your story or Memories on the web.
 * Version: 1.1.1
 * Author: bPlugins
 * Author URI: http://bplugins.com
 * License: GPLv3
 * License URI: https://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: panorama-block
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// Constant
define( 'BPGB_VERSION', 'localhost' === $_SERVER[ 'HTTP_HOST' ] ? time() : '1.1.1' );
define( 'BPGB_DIR_URL', plugin_dir_url( __FILE__ ) );


class BPGBBlock{
	function __construct(){
		add_action( 'init', [$this, 'onInit'] );
		add_action( 'enqueue_block_assets', [$this, 'enqueueBlockAssets'] );
	}

    function onInit(){
        register_block_type(__DIR__ . '/build');
    }

	function enqueueBlockAssets(){ 
		wp_enqueue_script( 'threeJS', BPGB_DIR_URL . 'assets/js/three.min.js', [], BPGB_VERSION, true ); 
		wp_enqueue_script( 'panoramaJS', BPGB_DIR_URL . 'assets/js/panorama.min.js', [ 'threeJS' ], BPGB_VERSION, true );
	}

	
}
new BPGBBlock;