// Photo Sphere Viewer 5 (https://photo-sphere-viewer.js.org, MIT) with the plugins this block uses and three.js.
// Built once as build/photo-sphere-viewer.js (script and style handle "bpgb-photo-sphere-viewer").
import { Viewer, EquirectangularAdapter } from '@photo-sphere-viewer/core';
import { AutorotatePlugin } from '@photo-sphere-viewer/autorotate-plugin';
import { VideoPlugin } from '@photo-sphere-viewer/video-plugin';
import { EquirectangularVideoAdapter } from '@photo-sphere-viewer/equirectangular-video-adapter';

import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/video-plugin/index.css';

// Photo Sphere Viewer crops or pads a picture that is not exactly 2:1. The viewer of earlier versions of this plugin
// always wrapped the whole picture around the sphere, so saved panoramas keep that look.
const fillSphere = (Adapter, id) => {
	class FillSphereAdapter extends Adapter {
		static withConfig(config) {
			return [FillSphereAdapter, config];
		}

		async loadTexture(...args) {
			const result = await super.loadTexture(...args);
			const { croppedWidth: width, croppedHeight: height } = result.panoData;

			result.panoData = {
				isEquirectangular: true,
				fullWidth: width,
				fullHeight: height,
				croppedWidth: width,
				croppedHeight: height,
				croppedX: 0,
				croppedY: 0,
				poseHeading: 0,
				posePitch: 0,
				poseRoll: 0,
			};
			return result;
		}
	}
	FillSphereAdapter.id = id;
	FillSphereAdapter.VERSION = Adapter.VERSION;
	return FillSphereAdapter;
};

window.bpgbPhotoSphere = {
	Viewer,
	AutorotatePlugin,
	VideoPlugin,
	ImageAdapter: fillSphere(EquirectangularAdapter, 'bpgb-image'),
	VideoAdapter: fillSphere(EquirectangularVideoAdapter, 'bpgb-video'),
};
