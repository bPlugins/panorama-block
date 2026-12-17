import { gutenbergTabIcon } from "./icons";
// The logo and the welcome image are bundled, so the dashboard loads no images from other servers.
import logoImg from '../images/icon-128x128.png';
import productImg from '../images/panorama.png';

const slug = 'panorama-block';

export const dashboardInfo = (info) => {
	const { version, deleteDataOnUninstall, uninstallNonce, adminUrl = '' } = info;

	return {
		name: 'Panorama Block',
		displayName: 'Panorama Block - Lightweight 360 Degree Panorama Viewer',
		description: 'Show your story or memories on the web using a lightweight 360 degree panorama viewer. Embed panoramic views seamlessly into your pages and posts.',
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
		{ title: 'Image 360°', url: 'https://bblockswp.com/demo/panorama-image-360/', icon: panoramaIcon },
		{ title: 'Video 360°', url: 'https://bblockswp.com/demo/panorama-video/', icon: panoramaIcon }
	]
}

export const welcomeInfo = (adminUrl) => ({
	keywords: ['360° Image', '360° Video', 'Gutenberg Block', 'Lightweight Viewer'],
	keywordsLabel: 'Features',
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: 'Add the Panorama Block',
						body: 'Open the Gutenberg editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or search for <strong>Panorama</strong> block to insert it.',
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: 'Open Editor' }
					},
					{
						num: 2,
						title: 'Upload or Select Media',
						body: 'Choose your panoramic image or video file from your Media Library or upload a new one directly within the block.'
					},
					{
						num: 3,
						title: 'Configure & Publish',
						body: 'Customize viewer settings such as autoplay, height, width, rotation speed, and controls in the block settings sidebar. Save and publish your post/page.'
					}
				]
			}
		]
	},
	changelogs: [
		{
			type: 'fix',
			version: '1.2.2 - 15 December, 2026',
			list: [
				'<strong>Security:</strong> Width, height and alignment values are checked before they are used in CSS.',
				'<strong>Privacy:</strong> The dashboard images are bundled, and the dashboard loads no Google Fonts. Demos open only when clicked.',
				'<strong>Fix:</strong> The viewer scripts load only on pages with a Panorama block, and each viewer is removed when its block is. The Panolens.js library is included as readable source, without its PanoMoments code.',
				'<strong>Fix:</strong> Text of the block settings can be translated.',
				'<strong>Fix:</strong> The welcome page opens only after a manual activation on a single site, not after a network or WP-CLI activation.',
				'<strong>Update:</strong> React Router 7.18.8 and Immer 11.2.15.'
			]
		},
		{
			type: 'update',
			version: '1.2.1 - 08 July, 2026',
			list: [
				'Updated: Updated readme documentation with Live Demo and Premium upgrade links.',
				'Added: Added WordPress Playground Integration with blueprint configuration.'
			]
		},
		{
			type: 'new',
			version: '1.2.0 - 14 June, 2026',
			list: [
				'Added: Modern settings and welcome dashboard panel for administrative overview.',
				'Added: Delete plugin configurations option on uninstall and secure cleanup script.',
				'Added: Automated release zip packaging configuration.',
				'Added: Automatic dashboard redirect on plugin activation.',
				'Fixed: Resolved Gutenberg editor crash and registered assets correctly under apiVersion 3.',
				'Fixed: Resolved block selection and dragging rotation conflicts in block editor.',
				'Fixed: Resolved PHPCS and WordPress VIP code quality checker warnings.'
			]
		},
		{
			type: 'fix',
			version: '1.1.1 - 06 May, 2025',
			list: [
				'Fix: InlineMedia in settings panel.'
			]
		},
		{
			type: 'fix',
			version: '1.1.0 - 16 April, 2025',
			list: [
				'Fix: Autorotate speed issue and customize settings panel.'
			]
		}
	],
	changelogsLimit: 5,
	changelogsReadMoreLabel: 'View More Changelogs',
	moreFeatures: [
		'7 Gutenberg blocks and 8 Elementor widgets',
		'Virtual tours with as many scenes and hotspots as you need',
		'Google Street View and 3D images',
		'Cubemap and cylindrical panorama photos',
		'A custom starting view: pitch, yaw and zoom',
		'Product Spot hotspots on WooCommerce product pages',
		'A 360 analytics dashboard with 7, 30 and 90 day views',
		'Embed code to show a panorama on another website'
	]
})
