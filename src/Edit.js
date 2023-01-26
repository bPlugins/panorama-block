import { useEffect } from 'react';

import Settings from './Settings';

const Edit = (props) => {
	const { className, attributes, setAttributes, clientId, isSelected } = props;
	const { panoType, panoImage, panoVideo, width, height, autoRotate, rotateSpeed, hideControl, autoPlay, videoMute, videoLoop, alignment } = attributes;

	useEffect(() => {
		clientId && setAttributes({ cId: clientId });
	}, [clientId]); // Set & Update clientId to cId

	useEffect(() => {
		const panoContainer = document.querySelector(
			`#bpgb_panorama-${clientId} .bpgb_panorama`
		);
		panoContainer.innerHTML = "";

		//Video options
		if (panoType === "video") {
			const videoeSource = panoVideo?.id ? panoVideo.url : [];
			const panoramaVideo = new PANOLENS.VideoPanorama(videoeSource, {
				autoplay: autoPlay,
				loop: videoLoop,
				muted: videoMute,
			});

			const panoramaViewer = new PANOLENS.Viewer({
				container: panoContainer,
				controlBar: hideControl,
			});
			panoramaViewer.add(panoramaVideo);
		} else {
			const imageSource = panoImage?.id ? panoImage.url : "";

			const panorama = new PANOLENS.ImagePanorama(imageSource);
			const viewer = new PANOLENS.Viewer({
				container: panoContainer,
				autoRotate,
				autoRotateSpeed: rotateSpeed,
				controlBar: hideControl,
			});
			viewer.add(panorama);
		}
	}, [panoType, panoImage, panoVideo, width, height, autoRotate, rotateSpeed, hideControl, autoPlay, videoMute, videoLoop]);

	return <>
		<Settings attributes={attributes} setAttributes={setAttributes} />

		<div className={className} id={`bpgb_panorama-${clientId}`}>
			{!isSelected && <div className='panoramaEditorAbsolute'></div>}

			<style
				dangerouslySetInnerHTML={{
					__html: `
						#bpgb_panorama-${clientId}{
							text-align: ${alignment};
						}
						#bpgb_panorama-${clientId} .bpgb_panorama{
							width: ${width};
							height: ${height};
						}`,
				}}
			/>

			<div className="bpgb_panorama"></div>
		</div>
	</>
};
export default Edit;