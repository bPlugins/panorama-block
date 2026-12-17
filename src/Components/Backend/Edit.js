import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { useBlockProps } from '@wordpress/block-editor';
import Settings from './Settings/Settings';
import PanoramaRenderer from '../Common/PanoramaRenderer';
import { MediaPlaceholder } from '../../../../bpl-tools/Components';
import { updateData } from '../../../../bpl-tools/utils/functions';

const Edit = (props) => {
	const { attributes, setAttributes, clientId, isSelected } = props;
	const { panoType, panoImage, panoVideo, alignment } = attributes;

	useEffect(() => {
		clientId && ! attributes.cId && setAttributes({ cId: clientId });
	}, [clientId]);

	const blockProps = useBlockProps({
		id: `bpgbPanorama-${clientId}`,
		style: { textAlign: alignment },
		draggable: false
	});

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div {...blockProps}>

			{!isSelected && <div className='panoramaEditorAbsolute'></div>}

			{panoType === "image" ? (
				panoImage?.url ? (
					<PanoramaRenderer attributes={attributes} id={`bpgbPanorama-${clientId}`} isBackend={true} isSelected={isSelected} />
				) : (
					<MediaPlaceholder
						type="image"
						placeholder={__("Paste or type an image URL", "panorama-block")}
						onChange={({ url }) => setAttributes({ panoImage: updateData(panoImage, url, 'url') })}
					/>
				)
			) : panoType === "video" ? (
				panoVideo?.url ? (
					<PanoramaRenderer attributes={attributes} id={`bpgbPanorama-${clientId}`} isBackend={true} isSelected={isSelected} />
				) : (
					<MediaPlaceholder
						type="video"
						placeholder={__("Paste or type a video URL", "panorama-block")}
						onChange={({ url }) => setAttributes({ panoVideo: updateData(panoVideo, url, 'url') })}
					/>
				)
			) : null}

		</div>
	</>
};
export default Edit;