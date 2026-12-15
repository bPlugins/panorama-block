import { useEffect, useRef } from "react";
import Style from "./Style";
import { config } from "../../utils/functions";
import useGutenbergDragFix from "../../hooks/useGutenbergDragFix";

const PanoramaRenderer = ({ attributes, id, isBackend = false, isSelected = false }) => {
	const containerRef = useRef(null);
	const viewerRef = useRef(null);
	const { width, height } = attributes;

	// Removes the current viewer, so its WebGL context and listeners do not pile up.
	const disposeViewer = () => {
		if (viewerRef.current?.dispose) {
			try {
				viewerRef.current.dispose();
			} catch (e) {
				// The viewer is gone anyway.
			}
		}
		viewerRef.current = null;
		if (containerRef.current) {
			containerRef.current.innerHTML = '';
		}
	};

	useEffect(() => {
		const container = containerRef.current;

		if (container) {
			disposeViewer();

			const result = config(attributes, container);
			if (result?.viewer) {
				viewerRef.current = result.viewer;
			}
		}
	}, [attributes]);

	useEffect(() => disposeViewer, []);

	useGutenbergDragFix(containerRef, containerRef, isBackend, isSelected);

	return (
		<>
			<Style attributes={attributes} id={id} />
			<div className="bpgbPanorama" ref={containerRef} style={{ width, height }}></div>
		</>
	);
};

export default PanoramaRenderer;
