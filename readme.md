# Panorama Block — Display 360-Degree Panoramic Views

![Panorama Block Banner](https://ps.w.org/panorama-block/assets/banner-772x250.png)

[![WordPress Support](https://img.shields.io/badge/WordPress-6.5+-blue.svg?style=flat-square&logo=wordpress)](https://wordpress.org/plugins/panorama-block/)
[![PHP Support](https://img.shields.io/badge/PHP-7.1+-777bb4.svg?style=flat-square&logo=php)](https://wordpress.org/plugins/panorama-block/)
[![GPLv3 License](https://img.shields.io/badge/License-GPLv3-green.svg?style=flat-square)](https://wordpress.org/plugins/panorama-block/)
[![Stable Version](https://img.shields.io/badge/Version-1.2.1-blue.svg?style=flat-square)](https://wordpress.org/plugins/panorama-block/)

**Panorama Block** is a lightweight, responsive, and easy-to-use Gutenberg block plugin for WordPress. It allows you to display panoramic 360-degree images and videos seamlessly on your web pages, creating interactive stories and memories for your website visitors.

---

## 🔗 Quick Links

### 🌐 Free Version Demos (Panorama Block)
* **[Live Image Demo (Free Version)](https://bblockswp.com/demo/panorama-image-360/)**
* **[Live Video Demo (Free Version)](https://bblockswp.com/demo/panorama-video/)**
* **[Advanced Panorama Demos (Pro Version)](https://bplugins.com/products/panorama/#demos)**

### ⚡ Pro Version (Panorama Viewer Pro)
*Panorama Viewer Pro contains all free features of Panorama Block plus virtual tours, hotspots, markers, Google Street View, and WooCommerce support.*
* **[Get Panorama Viewer Pro (Pricing)](https://bplugins.com/products/panorama/pricing/)**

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
- **3D Render Engine:** Three.js is utilized in the backend to project images/videos onto spherical textures.
- **Build System:** Gulp handles release packaging and ZIP compilation, while Webpack via `@wordpress/scripts` handles transpilation.
- **bpl-tools (Shared Utility):** A shared utility library providing admin dashboard components and common Gutenberg editor controls.
  - **Source/GitHub:** [bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools)
  - **License:** GPL-2.0-or-later
  - **External Services:** The library connects to bPlugins, WordPress.org, and Freemius services for product data and checkout functionality. See [External Requests details](https://github.com/bPlugins/bpl-tools#external-requests--why-they-are-made).

---

## 💻 Developer Guide

### Directory Layout

- **`/src`**: Active React components, SCSS styling, and Webpack entry files.
  - **`/Components`**: Gutenberg block edit/save templates and settings panels.
  - **`/bplugins-admin`**: React components and layouts for the backend plugin settings page.
  - **`/utils`**: Common helper functions and icon definitions.
- **`/assets`**: Bundled third-party libraries (e.g. Three.js).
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
3. Compile minified assets for release:
   ```bash
   npm run build
   ```
4. Package plugin into a clean distribution ZIP file:
   ```bash
   npm run make-zip
   ```

---
*Developed with ❤️ by [bPlugins](https://bplugins.com)*
