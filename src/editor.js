import { registerBlockType } from '@wordpress/blocks';

import metadata from '../inc/block.json';
import Edit from './Components/Backend/Edit';
import './editor.scss';
import { panoramaIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: panoramaIcon,

	// Build in Functions
	edit: Edit,

	save: () => null
});