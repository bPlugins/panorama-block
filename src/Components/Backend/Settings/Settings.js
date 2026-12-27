import { __ } from '@wordpress/i18n';
import { InspectorControls, AlignmentToolbar, BlockControls } from '@wordpress/block-editor';
import { PanelBody, __experimentalUnitControl as UnitControl, SelectControl, PanelRow, RangeControl, ToggleControl } from '@wordpress/components';
import Label from '../../../../../bpl-tools/Components/Label/Label';
import { InlineDetailMediaUpload } from '../../../../../bpl-tools/Components/MediaControl/MediaControl';
import { pxUnit, perUnit } from '../../../../../bpl-tools/utils/options';
import { panoTypes } from '../../../utils/options';

const Settings = ({ attributes, setAttributes }) => {
	const { panoType, panoImage, panoVideo, width, height, autoRotate, rotateSpeed, hideControl, autoPlay, videoMute, videoLoop, alignment, } = attributes || {};

	return <>
		<InspectorControls>
			<PanelBody className='bPlPanelBody' title={__('Panorama Settings', 'panorama-block')}>
				<PanelRow>
					<Label className=''>{__('Panorama Type:', 'panorama-block')}</Label>
					<SelectControl value={panoType} onChange={val => setAttributes({ panoType: val })} options={panoTypes} />
				</PanelRow>

				{((panoType === "image" && panoImage?.url) || (panoType === "video" && panoVideo?.url)) && <Label>{__('Panorama Source:', 'panorama-block')}</Label>}

				{('image' === panoType && panoImage?.url) && <InlineDetailMediaUpload value={panoImage} types={['image']} onChange={val => setAttributes({ panoImage: val })} placeholder={__('Enter Image URL', 'panorama-block')} />}

				{('video' === panoType && panoVideo?.url) && <InlineDetailMediaUpload value={panoVideo} types={['video']} onChange={val => setAttributes({ panoVideo: val })} placeholder={__('Enter Video URL', 'panorama-block')} />}

				{((panoType === "image" && panoImage?.url) || (panoType === "video" && panoVideo?.url)) && (<>
					<UnitControl
						className='mt20'
						label={__('Width:', 'panorama-block')}
						labelPosition='left' value={width}
						onChange={val => setAttributes({ width: val })}
						units={[pxUnit(), perUnit()]} />

					<UnitControl
						className='mt20'
						label={__('Height:', 'panorama-block')}
						labelPosition='left'
						value={height}
						onChange={val => setAttributes({ height: val })}
						units={[pxUnit(), perUnit()]}
					/>

				</>)}

				{(panoType === "image" && panoImage?.url) && <>
					<ToggleControl className='mt20' label={__('Auto Rotate', 'panorama-block')} checked={autoRotate} onChange={val => setAttributes({ autoRotate: val })} />

					{autoRotate && <>
						<Label>{__('Auto Rotate Speed:', 'panorama-block')}</Label>
						<RangeControl value={rotateSpeed} onChange={val => setAttributes({ rotateSpeed: val })} min={-100} max={100} step={0.5} />
					</>}

				</>}

				{(panoType === "video" && panoVideo?.url) && <>
					<ToggleControl className='mt20' label={__('Auto Play', 'panorama-block')} checked={autoPlay} onChange={val => setAttributes({ autoPlay: val })} />

					<ToggleControl className='mt10' label={__('Video Mute', 'panorama-block')} checked={videoMute} onChange={val => setAttributes({ videoMute: val })} />

					<ToggleControl className='mt10' label={__('Video Loop', 'panorama-block')} checked={videoLoop} onChange={val => setAttributes({ videoLoop: val })} />
				</>}

				{((panoType === "image" && panoImage?.url) || (panoType === "video" && panoVideo?.url)) && <ToggleControl className='mt10' label={__('Show Controls', 'panorama-block')} checked={hideControl} onChange={val => setAttributes({ hideControl: val })} />}

			</PanelBody>
		</InspectorControls>


		<BlockControls>
			<AlignmentToolbar value={alignment} onChange={val => setAttributes({ alignment: val })} describedBy={__('Panorama Alignment', 'panorama-block')} alignmentControls={[
				{ title: __('Panorama in left', 'panorama-block'), align: 'left', icon: 'align-left' },
				{ title: __('Panorama in center', 'panorama-block'), align: 'center', icon: 'align-center' },
				{ title: __('Panorama in right', 'panorama-block'), align: 'right', icon: 'align-right' }
			]}
			/>
		</BlockControls>
	</>
};
export default Settings;