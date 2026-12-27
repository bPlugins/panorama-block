/**
 * Returns a value that stays one CSS value: it cannot end its declaration, its rule or the <style> element it is
 * printed in, and it cannot load anything. Anything that is not a number or a string becomes ''.
 */
export const sanitizeCSSValue = (value) => {
	if ('number' === typeof value) {
		return Number.isFinite(value) ? String(value) : '';
	}
	if ('string' !== typeof value) {
		return '';
	}

	const clean = value
		// eslint-disable-next-line no-control-regex
		.replace(/[\u0000-\u001F\u007F]+/g, ' ')
		.replace(/\/\*|\*\//g, '')
		.replace(/[{}<>;\\]/g, '')
		.trim();

	return /(?:url|image|image-set|cross-fade|element|expression|paint)\s*\(|@import|javascript:/i.test(clean) ? '' : clean;
};
