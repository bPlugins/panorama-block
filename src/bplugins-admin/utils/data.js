import { __ } from '@wordpress/i18n';
import { gutenbergTabIcon } from "./icons";
// The logo and the welcome image are bundled, so the dashboard loads no images from other servers.
import logoImg from '../images/icon-128x128.png';
import productImg from '../images/panorama.png';

const slug = 'panorama-block';

export const dashboardInfo = (info) => {
	const { version, deleteDataOnUninstall, uninstallNonce, adminUrl = '' } = info;

	return {
		name: 'Panorama Block',
		displayName: __('Panorama Block - Lightweight 360 Degree Panorama Viewer', 'panorama-block'),
		description: __('Show your story or memories on the web using a lightweight 360 degree panorama viewer. Embed panoramic views seamlessly into your pages and posts.', 'panorama-block'),
		slug,
		version,
		deleteDataOnUninstall,
		uninstallNonce,
		adminUrl,
		displayOurPlugins: true,
		media: {
			logo: logoImg,
			thumbnail: productImg,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: 'https://bplugins.com/products/panorama/',
			docs: `https://wordpress.org/plugins/${slug}/#installation`,
			featureRequest: 'https://bplugins.com/products/panorama/roadmap-and-ideas/'
		}
	}
}

const panoramaIcon = <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
	<circle cx="12" cy="12" r="9" />
	<path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
</svg>;

// Each demo opens on the demo site in a new tab, only when it is clicked.
export const demoInfo = {
	demos: [
		{ title: __('Image 360°', 'panorama-block'), url: 'https://bblockswp.com/demo/panorama-image-360/', icon: panoramaIcon },
		{ title: __('Video 360°', 'panorama-block'), url: 'https://bblockswp.com/demo/panorama-video/', icon: panoramaIcon }
	]
}

export const welcomeInfo = (adminUrl) => ({
	keywords: [__('360° Image', 'panorama-block'), __('360° Video', 'panorama-block'), __('Gutenberg Block', 'panorama-block'), __('Lightweight Viewer', 'panorama-block')],
	keywordsLabel: __('Features', 'panorama-block'),
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: __('Gutenberg', 'panorama-block'),
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: __('Add the Panorama Block', 'panorama-block'),
						body: __('Open the Gutenberg editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or search for <strong>Panorama</strong> block to insert it.', 'panorama-block'),
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: __('Open Editor', 'panorama-block') }
					},
					{
						num: 2,
						title: __('Upload or Select Media', 'panorama-block'),
						body: __('Choose your panoramic image or video file from your Media Library or upload a new one directly within the block.', 'panorama-block')
					},
					{
						num: 3,
						title: __('Configure & Publish', 'panorama-block'),
						body: __('Customize viewer settings such as autoplay, height, width, rotation speed, and controls in the block settings sidebar. Save and publish your post/page.', 'panorama-block')
					}
				]
			}
		]
	},
	changelogs: [
		{
			type: 'update',
			version: '1.2.3 - 27 December, 2026',
			list: [
				__('<strong>Update:</strong> The viewer now uses Photo Sphere Viewer 5.15.1 instead of Panolens.js, which is no longer developed. Saved panoramas keep their start view, rotation and size.', 'panorama-block'),
				__('<strong>Security:</strong> Only the settings the viewer needs are printed on the page.', 'panorama-block'),
				__('<strong>Tweak:</strong> The "Hide Control" setting is now named "Show Controls", which is what it does.', 'panorama-block'),
				__('<strong>Improvement:</strong> The dashboard text can be translated. React Router 7.18.8 and Immer 11.2.26.', 'panorama-block')
			]
		},
		{
			type: 'fix',
			version: '1.2.2 - 17 December, 2026',
			list: [
				__('<strong>Security:</strong> Width, height and alignment values are checked before they are used in CSS.', 'panorama-block'),
				__('<strong>Privacy:</strong> The dashboard images are bundled, and the dashboard loads no Google Fonts. Demos open only when clicked.', 'panorama-block'),
				__('<strong>Fix:</strong> The viewer scripts load only on pages with a Panorama block, and each viewer is removed when its block is. The Panolens.js library is included as readable source, without its PanoMoments code.', 'panorama-block'),
				__('<strong>Fix:</strong> Text of the block settings can be translated.', 'panorama-block'),
				__('<strong>Fix:</strong> The welcome page opens only after a manual activation on a single site, not after a network or WP-CLI activation.', 'panorama-block'),
				__('<strong>Update:</strong> React Router 7.18.8 and Immer 11.2.15.', 'panorama-block')
			]
		},
		{
			type: 'update',
			version: '1.2.1 - 08 July, 2026',
			list: [
				__('Updated: Updated readme documentation with Live Demo and Premium upgrade links.', 'panorama-block'),
				__('Added: Added WordPress Playground Integration with blueprint configuration.', 'panorama-block')
			]
		},
		{
			type: 'new',
			version: '1.2.0 - 14 June, 2026',
			list: [
				__('Added: Modern settings and welcome dashboard panel for administrative overview.', 'panorama-block'),
				__('Added: Delete plugin configurations option on uninstall and secure cleanup script.', 'panorama-block'),
				__('Added: Automated release zip packaging configuration.', 'panorama-block'),
				__('Added: Automatic dashboard redirect on plugin activation.', 'panorama-block'),
				__('Fixed: Resolved Gutenberg editor crash and registered assets correctly under apiVersion 3.', 'panorama-block'),
				__('Fixed: Resolved block selection and dragging rotation conflicts in block editor.', 'panorama-block'),
				__('Fixed: Resolved PHPCS and WordPress VIP code quality checker warnings.', 'panorama-block')
			]
		},
		{
			type: 'fix',
			version: '1.1.1 - 06 May, 2025',
			list: [
				__('Fix: InlineMedia in settings panel.', 'panorama-block')
			]
		},
		{
			type: 'fix',
			version: '1.1.0 - 16 April, 2025',
			list: [
				__('Fix: Autorotate speed issue and customize settings panel.', 'panorama-block')
			]
		}
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: __('View More Changelogs', 'panorama-block'),
	moreFeatures: [
		__('7 Gutenberg blocks and 8 Elementor widgets', 'panorama-block'),
		__('Virtual tours with as many scenes and hotspots as you need', 'panorama-block'),
		__('Google Street View and 3D images', 'panorama-block'),
		__('Cubemap and cylindrical panorama photos', 'panorama-block'),
		__('A custom starting view: pitch, yaw and zoom', 'panorama-block'),
		__('Product Spot hotspots on WooCommerce product pages', 'panorama-block'),
		__('A 360 analytics dashboard with 7, 30 and 90 day views', 'panorama-block'),
		__('Embed code to show a panorama on another website', 'panorama-block')
	]
})
