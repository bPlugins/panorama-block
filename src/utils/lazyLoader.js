
export const lazyMount = (selector, mountCallback, config = {}) => {
	const elements = typeof selector === 'string' ? document.querySelectorAll(selector) : selector;
	if (!elements || elements.length === 0) return;

	const rootMargin = config.rootMargin || '200px';
	const threshold = config.threshold !== undefined ? config.threshold : 0.01;
	const globalFallback = config.globalLazyLoadFallback !== undefined ? config.globalLazyLoadFallback : false;

	elements.forEach(element => {
		let attributes = {};
		try {
			if (element.dataset.attributes) {
				attributes = JSON.parse(element.dataset.attributes);
			}
		} catch (e) {
			console.error('[LazyLoader] Error parsing data-attributes', e);
		}

		// Resolve lazy load option: local attribute priority, falls back to global setting
		const isLazy = attributes.lazyLoad !== undefined
			? (attributes.lazyLoad === true || attributes.lazyLoad === 'on')
			: globalFallback;

		const runMount = () => {
			mountCallback(element, attributes);
			if (element.removeAttribute) {
				element.removeAttribute('data-attributes');
			}
		};

		if (isLazy && typeof IntersectionObserver !== 'undefined') {
			const observer = new IntersectionObserver((entries) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						runMount();
						observer.unobserve(element);
					}
				});
			}, { rootMargin, threshold });
			observer.observe(element);
		} else {
			runMount();
		}
	});
};
