# Panorama Block — Display 360-Degree Panoramic Views

![Panorama Block Banner](src/bplugins-admin/images/banner-772x250.jpg)

[![WordPress Support](https://img.shields.io/badge/WordPress-6.5+-blue.svg?style=flat-square&logo=wordpress)](https://wordpress.org/plugins/panorama-block/)
[![PHP Support](https://img.shields.io/badge/PHP-7.1+-777bb4.svg?style=flat-square&logo=php)](https://wordpress.org/plugins/panorama-block/)
[![GPLv3 License](https://img.shields.io/badge/License-GPLv3-green.svg?style=flat-square)](https://wordpress.org/plugins/panorama-block/)
[![Stable Version](https://img.shields.io/badge/Version-1.2.2-blue.svg?style=flat-square)](https://wordpress.org/plugins/panorama-block/)

**Panorama Block** is a lightweight, responsive, and easy-to-use Gutenberg block plugin for WordPress. It allows you to display panoramic 360-degree images and videos seamlessly on your web pages, creating interactive stories and memories for your website visitors.

---

## 🔗 Quick Links

### 🌐 Free Version Demos (Panorama Block)
* **[Live Image Demo (Free Version)](https://bblockswp.com/demo/panorama-image-360/)**
* **[Live Video Demo (Free Version)](https://bblockswp.com/demo/panorama-video/)**
* **[Advanced Panorama Demos (Panorama Viewer)](https://bplugins.com/products/panorama/#demos)**

### ⚡ Need more? Panorama Viewer
*Panorama Viewer is our full panorama plugin: 3D images, virtual tours with several scenes and hotspots, Google Street View and Product Spot hotspots for WooCommerce. It has a free version and a Pro version.*
* **[Panorama Viewer (free) on WordPress.org](https://wordpress.org/plugins/panorama/)**
* **[Panorama Viewer Pro (Pricing)](https://bplugins.com/products/panorama/pricing/)**

---

## 🚀 Key Features

### 💎 Core Functionality (Free)
Everything you need to add a seamless panorama viewer to your website:
- **360° Panorama Viewer:** Display panoramic photos and videos in a fully interactive 360-degree view.
- **Image & Video Support:** Supports multiple media formats including `.png`, `.jpeg`, `.mp4`, and more.
- **Auto-Rotation:** Keep visitors engaged by automatically panning views, with customizable rotation speed.
- **Responsive Sizing:** Adjust width and height parameters directly inside the Gutenberg Block Editor.
- **Interactive Controls:** Toggle controls visibility to let users zoom and drag panoramic media manually.
- **Video Controls:** Configure autoplay, loop, and mute settings for 360-degree video viewers.
- **Uninstall Data Cleanup:** Optionally clear settings and configuration from your database when the plugin is deleted.

---

## 🧩 Gutenberg Blocks Reference

The plugin registers a modern Gutenberg block:

| Block Title | Block Name (Slug) | Description |
| :--- | :--- | :--- |
| **Panorama** | `bpgb/panorama` | Adds an interactive 360-degree photo or video panorama viewer with auto-rotate, dimension, and play controls. |

---

## 🛠 Technical Stack & Libraries

- **Frontend JS/React:** React drives the Gutenberg block configuration panels and settings dashboard.
- **3D Render Engine:** Panolens.js 0.12.0 and three.js r117 (both in `/assets/js`, not minified) project images and videos onto spherical textures.
- **Build System:** Gulp handles release packaging and ZIP compilation, while Webpack via `@wordpress/scripts` handles transpilation.
- **bpl-tools (Shared Utility):** A shared utility library providing admin dashboard components and common Gutenberg editor controls.
  - **Source/GitHub:** [bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools)
  - **License:** GPL-2.0-or-later
  - **External Services:** None are used by this plugin: the dashboard pages are bundled and demos are plain links that open only when clicked.

---

## 💻 Developer Guide

### Directory Layout

- **`/src`**: Active React components, SCSS styling, and Webpack entry files.
  - **`/Components`**: Gutenberg block edit/save templates and settings panels.
  - **`/bplugins-admin`**: React components and layouts for the backend plugin settings page.
  - **`/utils`**: Common helper functions and icon definitions.
- **`/assets`**: Bundled third-party libraries (Panolens.js and three.js).
- **`/build`**: Compiled and bundled files (automatically generated via Webpack).
- **`plugin.php`**: The main executable and plugin bootstrapper.
- **`uninstall.php`**: Database cleaning script executed on plugin deletion.

### Development Workflow

1. Install development dependencies:
   ```bash
   npm install
   ```
2. Start development hot-rebuild mode:
   ```bash
   npm start
   ```
3. Build the assets and the release ZIP (`zip/panorama-block.zip`):
   ```bash
   npm run build
   ```

The shared library [bpl-tools](https://github.com/bPlugins/bpl-tools) (tag `v2.3.0`) must sit next to this plugin: `wp-content/plugins/bpl-tools`.

---
*Developed with ❤️ by [bPlugins](https://bplugins.com)*
