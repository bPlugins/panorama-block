<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id = wp_unique_id( 'bpgbPanoramaBlock-' );
?>

<div 
    <?php echo get_block_wrapper_attributes( array( 'style' => 'text-align: ' . esc_attr( $attributes['alignment'] ) . ';' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> 
    id='<?php echo esc_attr( $id ); ?>' 
    data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
    <div class="bpgbPanorama"></div>
</div>