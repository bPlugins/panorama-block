import './style.scss';

document.addEventListener('DOMContentLoaded', () => {
	const allPanoramaEl = document.querySelectorAll('.wp-block-bpgb-panorama');
	allPanoramaEl.forEach(panoramaEl => {
		const { panoType, panoImage, panoVideo, autoRotate, rotateSpeed, hideControl, autoPlay, videoMute, videoLoop } = JSON.parse(panoramaEl.dataset.attributes);

		const panoramaContainer = document.querySelector(`#${panoramaEl.id} .bpgbPanorama`);

		if (panoType === 'video') {
			const videoSource = panoVideo?.id ? panoVideo.url : '';
			const panoramaVideo = new PANOLENS.VideoPanorama(videoSource, {
				autoplay: autoPlay,
				loop: videoLoop,
				muted: videoMute,
			});

			const panoramaViewer = new PANOLENS.Viewer({
				container: panoramaContainer,
				controlBar: hideControl,
			});
			panoramaViewer.add(panoramaVideo);
		} else {
			const imageSource = panoImage?.id ? panoImage.url : [];
			const panorama = new PANOLENS.ImagePanorama(imageSource);
			const viewer = new PANOLENS.Viewer({
				container: panoramaContainer,
				autoRotate,
				autoRotateSpeed: rotateSpeed,
				controlBar: hideControl,
			});
			viewer.add(panorama);
		}

		panoramaEl?.removeAttribute('data-attributes');
	});
});