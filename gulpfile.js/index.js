const { scss } = require( './scss' );
const { copyassets } = require( './copyassets' );
const { watch } = require( './watch' );
const { build } = require( './createdist' );
const { phpsniff } = require( './phpsniffer' );

module.exports = {
	scss,
	copyassets,
	watch,
	build,
	phpsniff,
};
