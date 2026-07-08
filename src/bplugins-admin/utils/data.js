import { gutenbergTabIcon } from "./icons";

const slug = 'panorama-block';

export const dashboardInfo = (info) => {
	const { version, deleteDataOnUninstall, uninstallNonce, adminUrl = '' } = info;

	return {
		name: 'Panorama Block',
		displayName: 'Panorama Block - Lightweight 360 Degree Panorama Viewer',
		description: 'Show your story or memories on the web using a lightweight 360 degree panorama viewer. Embed panoramic views seamlessly into your pages and posts.',
		slug,
		version,
		isPremium: true,
		hasPro: false,
		deleteDataOnUninstall,
		uninstallNonce,
		adminUrl,
		displayOurPlugins: false,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/panorama.png`,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			docs: `https://bblockswp.com/docs/panorama`,
		}
	}
}

export const demoInfo = {
	demos: [
		{
			title: 'Image 360°',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/panorama-image-360/'
		},
		{
			title: 'Video 360°',
			type: 'iframe',
			url: 'https://bblockswp.com/demo/panorama-video/'
		}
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
	proFeatures: []
})
