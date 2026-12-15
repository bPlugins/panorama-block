import { createRoot } from "react-dom/client";
import "./style.scss";
import PanoramaRenderer from "./Components/Common/PanoramaRenderer";

document.addEventListener("DOMContentLoaded", () => {
	const panoramaEls = document.querySelectorAll(".wp-block-bpgb-panorama");

	panoramaEls.forEach((panoramaEl) => {
		let attributes;
		try {
			attributes = JSON.parse(panoramaEl.dataset.attributes);
		} catch (e) {
			return;
		}
		const id = panoramaEl.id;

		createRoot(panoramaEl).render(
			<PanoramaRenderer attributes={attributes} id={id} />
		);

		panoramaEl?.removeAttribute("data-attributes");
	});

});
