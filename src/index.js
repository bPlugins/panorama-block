import { getBlockType, registerBlockType } from '@wordpress/blocks';
import '../../bpl-tools/Components/style.scss';
import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { panoramaIcon } from './utils/icons';

// Panorama Viewer, another bPlugins plugin, has the same block. When both are active it is registered once.
if (!getBlockType(metadata.name)) {
	registerBlockType(metadata, {
		icon: panoramaIcon,
		edit: Edit,
		save: () => null
	});
}
