import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';

const alignments = ['left', 'center', 'right'];

// The values from the block settings are cleaned before they go into the <style> tag.
const Style = ({ attributes, id }) => {
	const { alignment, width, height } = attributes;
	const blockSl = `#${String(id).replace(/[^A-Za-z0-9_-]/g, '')}`;
	const panoramaSl = `${blockSl} .bpgbPanorama`;
	const textAlign = alignments.includes(alignment) ? alignment : 'center';

	return (
		<style
			dangerouslySetInnerHTML={{
			__html: `

				${blockSl}{
					text-align: ${textAlign};
				}

				${panoramaSl}{
					width: ${sanitizeCSSValue(width) || '100%'};
					height: ${sanitizeCSSValue(height) || '320px'};
				}
			`
		}}
		/>
	);
};
export default Style;
