=== Panorama Block – Display 360-Degree Panoramic Views ===
Contributors: bplugins, abuhayat, shamim10
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, panorama, panoramic, 360 degree, image video viewer
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.2.2
Requires PHP: 7.1
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Panorama is a Lightweight 360 degree panorama viewer block for Gutenberg editor.

== Description ==

Panorama is a 360-degree panorama viewer Gutenberg Block that lets you display your panoramic images and videos on your websites within a few clicks. This Gutenberg block supports a variety of panoramic files such as .png, .jpeg, .mp4, and so on. The plugin is very easy to use, and anyone can configure the viewer without any technical knowledge.

= Live Demos =
* [Image Panorama Demo (Free Version)](https://bblockswp.com/demo/panorama-image-360/)
* [Video Panorama Demo (Free Version)](https://bblockswp.com/demo/panorama-video/)
* [Advanced Panorama Demos (Panorama Viewer)](https://bplugins.com/products/panorama/#demos)

= Need more? Panorama Viewer =
Panorama Viewer is our full panorama plugin. It also shows 3D images, virtual tours with several scenes and hotspots, Google Street View and Product Spot hotspots for WooCommerce product pages. It has a free version on WordPress.org and a Pro version with more features.
* [Panorama Viewer (free) on WordPress.org](https://wordpress.org/plugins/panorama/)
* [Panorama Viewer Pro](https://bplugins.com/products/panorama/pricing/)

= Key Features =
- **Spherical 360° View**: Spherical texture projections powered by WebGL/Three.js.
- **Image & Video Support**: Supports panoramic images (PNG, JPEG) and video formats (MP4, WebM).
- **Auto-Rotation**: Keeps visitors engaged by panning views automatically.
- **Speed Control**: Set custom rotation speed dynamically inside the editor.
- **Toggle Viewer Controls**: Show or hide the viewer control bar.
- **Autoplay, Mute, & Loop**: Custom playback settings for 360-degree video block configurations.
- **Uninstall Data Clean-up**: Safe option to delete settings from the database upon deletion.

== Source Code ==

The full, human-readable source code of this plugin (including the React/JavaScript that is compiled into the `build/` folder) is on GitHub: https://github.com/bPlugins/panorama-block (release tag `v1.2.2`: https://github.com/bPlugins/panorama-block/releases/tag/v1.2.2). You can report bugs and contribute there too.

How to build it:

1. The plugin uses the shared library bpl-tools 2.3.0 (GPL-2.0-or-later, https://github.com/bPlugins/bpl-tools/tree/v2.3.0) for its editor controls and admin dashboard. Place it in `wp-content/plugins/bpl-tools`, next to this plugin (`wp-content/plugins/panorama-block`).
2. In the plugin folder run `npm ci`, then `npm run build`. This compiles `src/` into `build/` and makes the zip.

The viewer libraries in `assets/js` are not minified, see "Third-Party Libraries".

== External Services ==

This plugin does not call any service of ours. It loads nothing from other servers: the panorama image or video is loaded from the address you enter in the block, and no fonts or images come from other sites. The bundled Panolens.js also contains a Google Street View panorama type; this plugin never uses it, so nothing is requested from Google.

= Live demos on the dashboard page =
The Demos tab of the admin-only dashboard links to live demos on bblockswp.com. Nothing is loaded from the demo site inside WordPress; a demo opens in a new tab only when you click its link, and the demo site then receives your IP address and browser details. bblockswp.com is run by bPlugins.
Terms: https://bplugins.com/terms-of-service/ – Privacy Policy: https://bplugins.com/privacy-policy/

The "Our Plugins" screen of the dashboard is bundled with the plugin; it makes no request to bPlugins. Its install links go to WordPress's own plugin install screen.

== Third-Party Libraries ==

* **Panolens.js 0.12.0 (r12)** — the 360° viewer. Source: https://github.com/pchen66/panolens.js. License: MIT. `assets/js/panolens.js` is not minified: it is `js/panolens/panolens.js` of the Panolens website build (gh-pages branch, commit ae0cff6, 30 June 2020: https://github.com/pchen66/panolens.js/blob/ae0cff6c8abdf59657f542e1142599dd27b2a4f7/js/panolens/panolens.js), the build made for three.js r117. It includes Tween.js 18.5.0 (MIT). Panolens is no longer developed. bPlugins changes, marked "bPlugins change" in the file: the PanoMoments panorama types and their obfuscated loader, which called panomoments.com, are removed (this plugin does not use them); a viewer that is removed while its image is still loading does not throw an error; and a touchend event without touches is ignored.
* **three.js r117** — WebGL rendering used by Panolens.js. Source: https://github.com/mrdoob/three.js. License: MIT. The official `build/three.min.js` of three.js 0.117.1, unchanged. The Panolens.js build above is made for r117, and newer three.js versions removed features it uses.
* **React Router 7** (MIT, https://github.com/remix-run/react-router): the admin dashboard tabs. Compiled into `build/`.
* **Immer 11** (MIT, https://github.com/immerjs/immer): editor settings updates. Compiled into `build/`.

== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Panorama Block**
3. Click on the **Panorama Block** to add the block

= Download & Upload: =
1. Download the **Panorama Block** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`panorama-block.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **Panorama Block** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress

== Frequently Asked Questions ==

= Is Panorama Block free? =

Yes, Panorama Block is a free Gutenberg Block plugin.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/panorama-block/)

= Where do I report security bugs found in this plugin? =
Please report security bugs found in the source code of the Panorama Block plugin through the [Patchstack Vulnerability Disclosure Program](https://patchstack.com/database/vdp/9e5fc6a6-d574-4ed6-8f73-f7f35f6b8bd3). The Patchstack team will assist you with verification, CVE assignment, and notify the developers of this plugin.

== Screenshots ==

1. Select From the Editor
2. Image Panorama Settings
3. Video Panorama Settings
4. Output

== Changelog ==

= 1.2.2 - 17 December, 2026 =
* **Security:** Width, height and alignment values are checked before they are used in CSS.
* **Privacy:** The dashboard images are bundled and the dashboard loads no Google Fonts. Demos open only when clicked.
* **Fix:** The viewer scripts load only on pages with a Panorama block, and each viewer is removed when its block is. Panolens.js is included as readable source, without its PanoMoments code.
* **Fix:** The text of the block settings can be translated.
* **Fix:** The welcome page opens only after a manual activation on a single site, not after a network or WP-CLI activation.
* **Update:** React Router 7.18.8 and Immer 11.2.15.

= 1.2.1 - 8 July, 2026 =
* **Improved:** Updated readme documentation with Live Demo and Premium upgrade links.
* **Added:** Added WordPress Playground Integration with blueprint configuration.

= 1.2.0 - 14 June, 2026 =
* **Added:** Added modern settings and welcome dashboard panel.
* **Added:** Added data cleanup option on uninstall.
* **Added:** Added automated release zip packaging configuration.
* **Added:** Added automatic dashboard redirect on plugin activation.
* **Fixed:** Resolved Gutenberg editor crash under apiVersion 3.
* **Fixed:** Resolved block selection and dragging rotation conflicts in block editor.
* **Fixed:** Resolved phpcs and WordPress VIP checker warnings.

= 1.1.1 - 6 May 25 =
* **Fixed:** Fix InlineMedia in settings panel.

= 1.1.0 - 16 April 25 =
* **Fixed:** Fix Autorotate speed issue and customize settings panel.

= 1.0.5 - 9 Mar 24 =
* **Fixed:** Fix live url issue.

= 1.0.4 =
* **Improved:** Performance

= 1.0.3 =
* **Fixed:** Not loading assets if block is not present

= 1.0.2 =
* **Fixed:** Fix backend select

= 1.0.1 =
* **Added:** Screenshots
* **Improved:** Performance.

= 1.0.0 =
* **Added:** Initial Release.