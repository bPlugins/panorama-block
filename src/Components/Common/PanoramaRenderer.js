import { useEffect, useRef } from "react";
import Style from "./Style";
import { config } from "../../utils/functions";

const PanoramaRenderer = ({ attributes, id }) => {
	const containerRef = useRef(null);
	const viewerRef = useRef(null);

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

	return (
		<>
			<Style attributes={attributes} id={id} />
			<div className="bpgbPanorama" ref={containerRef}></div>
		</>
	);
};

export default PanoramaRenderer;
