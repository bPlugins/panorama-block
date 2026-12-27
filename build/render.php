<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$id = wp_unique_id( 'bpgbPanoramaBlock-' );
$bpgb_alignment = ( isset( $attributes['alignment'] ) && in_array( $attributes['alignment'], array( 'left', 'center', 'right' ), true ) ) ? $attributes['alignment'] : 'center';

// Only the settings the viewer uses are printed; of the image and the video only the address.
$bpgb_settings = array_intersect_key( $attributes, array_flip( array( 'panoType', 'width', 'height', 'autoRotate', 'rotateSpeed', 'hideControl', 'autoPlay', 'videoMute', 'videoLoop', 'alignment' ) ) );
foreach ( array( 'panoImage', 'panoVideo' ) as $bpgb_media ) {
	$bpgb_settings[ $bpgb_media ] = array( 'url' => isset( $attributes[ $bpgb_media ]['url'] ) && is_string( $attributes[ $bpgb_media ]['url'] ) ? $attributes[ $bpgb_media ]['url'] : '' );
}
?>

<div 
    <?php echo get_block_wrapper_attributes( array( 'style' => 'text-align: ' . $bpgb_alignment . ';' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> 
    id='<?php echo esc_attr( $id ); ?>' 
    data-attributes='<?php echo esc_attr( wp_json_encode( $bpgb_settings, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP ) ); ?>'>
    <div class="bpgbPanorama"></div>
</div>