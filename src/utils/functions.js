// Builds the viewer inside `containerEl` and returns it, so the caller can dispose it later.
export const config = (attributes, containerEl) => {
	const { panoType, panoImage, panoVideo, autoRotate, rotateSpeed, hideControl, autoPlay, videoMute, videoLoop } = attributes;
	const PANOLENS = window.PANOLENS;

	if (!PANOLENS) {
		return null;
	}

	if (panoType === 'video') {

		const videoSource = panoVideo.url || '';
		const panoramaVideo = new PANOLENS.VideoPanorama(videoSource, {
			autoplay: autoPlay,
			loop: videoLoop,
			muted: videoMute
		});

		const viewer = new PANOLENS.Viewer({
			container: containerEl,
			controlBar: hideControl
		});
		viewer.add(panoramaVideo);

		return { viewer };
	}

	const imageSource = panoImage.url || [];
	const panorama = new PANOLENS.ImagePanorama(imageSource);
	const viewer = new PANOLENS.Viewer({
		container: containerEl,
		autoRotate,
		autoRotateSpeed: rotateSpeed,
		controlBar: hideControl
	});
	viewer.add(panorama);

	return { viewer };
}
