<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id = wp_unique_id( 'bpgbPanoramaBlock-' );
$bpgb_alignment = ( isset( $attributes['alignment'] ) && in_array( $attributes['alignment'], array( 'left', 'center', 'right' ), true ) ) ? $attributes['alignment'] : 'center';
?>

<div 
    <?php echo get_block_wrapper_attributes( array( 'style' => 'text-align: ' . $bpgb_alignment . ';' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> 
    id='<?php echo esc_attr( $id ); ?>' 
    data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'>
    <div class="bpgbPanorama"></div>
</div>