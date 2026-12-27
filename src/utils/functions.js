import { __ } from '@wordpress/i18n';

// Interface texts of the viewer.
const getLang = () => ({
	zoom: __('Zoom', 'panorama-block'),
	zoomOut: __('Zoom out', 'panorama-block'),
	zoomIn: __('Zoom in', 'panorama-block'),
	moveUp: __('Move up', 'panorama-block'),
	moveDown: __('Move down', 'panorama-block'),
	moveLeft: __('Move left', 'panorama-block'),
	moveRight: __('Move right', 'panorama-block'),
	fullscreen: __('Fullscreen', 'panorama-block'),
	loading: __('Loading…', 'panorama-block'),
	menu: __('Menu', 'panorama-block'),
	close: __('Close', 'panorama-block'),
	twoFingers: __('Use two fingers to navigate', 'panorama-block'),
	ctrlZoom: __('Use ctrl + scroll to zoom the image', 'panorama-block'),
	loadError: __('The panorama cannot be loaded', 'panorama-block'),
	webglError: __('Your browser does not seem to support WebGL', 'panorama-block'),
	videoPlay: __('Play/Pause', 'panorama-block'),
	videoVolume: __('Volume', 'panorama-block'),
});

// The starting view (90° to the left of the centre, 60° field of view) is the one saved panoramas always opened with.
const START_YAW = -Math.PI / 2;
const START_ZOOM = 50;
// The rotation starts again this long after the visitor stops moving the panorama.
const ROTATE_AGAIN_DELAY = 5000;

// Builds the viewer inside `containerEl` and returns it, so the caller can remove it later.
export const config = (attributes, containerEl) => {
	const { panoType, panoImage, panoVideo, autoRotate = true, rotateSpeed = 2, hideControl = true, autoPlay = true, videoMute = true, videoLoop = true } = attributes;
	const lib = window.bpgbPhotoSphere;
	const isVideo = 'video' === panoType;
	const url = isVideo ? panoVideo?.url : panoImage?.url;

	if (!lib || !url) {
		return null;
	}

	// The attribute is named "hideControl", but true has always meant that the control bar is shown.
	const showControls = !!hideControl;
	const speed = Number(rotateSpeed);
	const isRotating = !isVideo && autoRotate && Number.isFinite(speed) && 0 !== speed;

	const plugins = [];
	if (isVideo) {
		plugins.push([lib.VideoPlugin, { progressbar: showControls, bigbutton: true }]);
	}
	if (isRotating) {
		// Rounds per minute; a negative speed rotates the other way.
		plugins.push([lib.AutorotatePlugin, { autostartDelay: ROTATE_AGAIN_DELAY, autostartOnIdle: true, autorotateSpeed: `${speed}rpm` }]);
	}

	let viewer = null;
	try {
		viewer = new lib.Viewer({
			container: containerEl,
			panorama: isVideo ? { source: url } : url,
			adapter: isVideo ? [lib.VideoAdapter, { autoplay: !!autoPlay, muted: !!videoMute }] : [lib.ImageAdapter, { useXmpData: false }],
			defaultYaw: START_YAW,
			defaultPitch: 0,
			defaultZoomLvl: START_ZOOM,
			navbar: showControls && (isVideo ? ['videoPlay', 'videoVolume', 'videoTime', 'caption', 'zoom', 'fullscreen'] : ['caption', 'zoom', 'fullscreen']),
			plugins,
			lang: getLang(),
			loadingImg: null,
			touchmoveTwoFingers: false,
			mousewheelCtrlKey: false,
		});
	} catch (error) {
		// A viewer that fails must not stop the other viewers on the page.
		console.error(error); // eslint-disable-line no-console
		return null;
	}

	if (isVideo) {
		viewer.addEventListener('panorama-loaded', ({ data }) => {
			const media = data?.texture?.image;
			if (media instanceof HTMLVideoElement) {
				media.loop = !!videoLoop;
				media.muted = !!videoMute;
			}
		});
	}

	if (isRotating) {
		viewer.addEventListener('ready', () => viewer.getPlugin(lib.AutorotatePlugin)?.start(), { once: true });
	}

	return { viewer };
};
