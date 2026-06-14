import { useEffect, useRef } from "react";
import Style from "./Style";
import { config } from "../../utils/functions";
import useGutenbergDragFix from "../../hooks/useGutenbergDragFix";

const PanoramaRenderer = ({ attributes, id, isBackend = false, isSelected = false }) => {
	const containerRef = useRef(null);
	const viewerRef = useRef(null);
	const { width, height } = attributes;

	useEffect(() => {
		const container = containerRef.current;

		if (container) {
			container.innerHTML = '';
			if (viewerRef.current?.dispose) {
				viewerRef.current.dispose();
			}

			const result = config(attributes, container);
			if (result?.viewer) {
				viewerRef.current = result.viewer;
			}
		}
	}, [attributes]);

	useGutenbergDragFix(containerRef, containerRef, isBackend, isSelected);

	return (
		<>
			<Style attributes={attributes} id={id} />
			<div className="bpgbPanorama" ref={containerRef} style={{ width, height }}></div>
		</>
	);
};

export default PanoramaRenderer;
