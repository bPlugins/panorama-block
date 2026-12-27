import { createRoot } from "react-dom/client";
import "./style.scss";
import PanoramaRenderer from "./Components/Common/PanoramaRenderer";

// The id becomes a CSS selector, so the block keeps only the id that render.php gives it, and only if no
// other element has it. Any other id (such as one typed into the page) could match the theme's own elements.
const ensureSafeId = (el, index) => {
	if (!/^bpgbPanoramaBlock-\d+$/.test(el.id) || document.querySelectorAll(`#${el.id}`).length !== 1) {
		el.id = `bpgbPanoramaBlock-view-${index}`;
	}
};

document.addEventListener("DOMContentLoaded", () => {
	const panoramaEls = document.querySelectorAll(".wp-block-bpgb-panorama");

	panoramaEls.forEach((panoramaEl, index) => {
		let attributes;
		try {
			attributes = JSON.parse(panoramaEl.dataset.attributes);
		} catch (e) {
			return;
		}
		ensureSafeId(panoramaEl, index);
		const id = panoramaEl.id;

		createRoot(panoramaEl).render(
			<PanoramaRenderer attributes={attributes} id={id} />
		);

		panoramaEl?.removeAttribute("data-attributes");
	});

});
