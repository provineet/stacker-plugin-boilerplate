import { registerBlockType } from '@wordpress/blocks';
import Edit from './edit';
import save from './save';
// import { __ } from '@wordpress/i18n';

registerBlockType( 'stacker/first-block', {
	edit: Edit,
	save,
} );
