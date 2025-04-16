import { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import PanoramaRenderer from '../Common/PanoramaRenderer';
import { MediaPlaceholder } from '../../../../bpl-tools/Components';
import { updateData } from '../../../../bpl-tools/utils/functions';

const Edit = (props) => {
	const { className, attributes, setAttributes, clientId, isSelected } = props;
	const {panoType, panoImage, panoVideo} = attributes;

	useEffect(() => {
		clientId && setAttributes({ cId: clientId });
	}, [clientId]);


	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div className={className} id={`bpgbPanorama-${clientId}`}>

			{!isSelected && <div className='panoramaEditorAbsolute'></div>}

			{panoType === "image" ? (
				panoImage?.url ? (
					<PanoramaRenderer attributes={attributes} id={`bpgbPanorama-${clientId}`} />
				) : (
					<MediaPlaceholder
						type="image"
						placeholder={__("Paste or type an image URL", "panorama-block")}
						onChange={({ url }) => setAttributes({ panoImage: updateData(panoImage, url, 'url') })}
					/>
				)
			) : panoType === "video" ? (
				panoVideo?.url ? (
					<PanoramaRenderer attributes={attributes} id={`bpgbPanorama-${clientId}`} />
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