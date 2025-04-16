
const Style = ({ attributes, id }) => {
	const {alignment, width, height} = attributes;
	const blockSl = `#${id}`;
	const panoramaSl = `${blockSl} .bpgbPanorama`;

	return (
		<style
			dangerouslySetInnerHTML={{
			__html: `

				${blockSl}{
					text-align: ${alignment};
				}

				${panoramaSl}{
					width: ${width};
					height: ${height};
				}
			`
		}}
		/>
	);
};
export default Style;
