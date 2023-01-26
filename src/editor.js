import { registerBlockType } from '@wordpress/blocks';

import metadata from '../block.json';
import Edit from './Edit';
import './editor.scss';
import { panoramaIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: panoramaIcon,

	// Build in Functions
	edit: Edit,

	save: () => null,
});
