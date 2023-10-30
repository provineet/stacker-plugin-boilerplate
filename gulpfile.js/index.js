const { scss } = require( './scss' );
const { copyassets } = require( './copyassets' );
const { watch } = require( './watch' );
const { build, devbuild } = require( './createdist' );

module.exports = {
	scss,
	copyassets,
	watch,
	build,
	devbuild,
};
