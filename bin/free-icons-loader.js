/**
 * Webpack loader for the shared bPlugins icons (bpl-tools/Admin/utils/icons.js).
 *
 * That file is shared by several plugins and is never changed here. This plugin has no paid features and no licence,
 * so the padlock, key, crown and upgrade icons are left out of its build.
 */
module.exports = function freeIconsLoader(source) {
	return source.replace(/export const (lockIcon|keyIcon|crownIcon|upgradeProIcon) = <svg[\s\S]*?<\/svg>;?/g, 'export const $1 = null;');
};
