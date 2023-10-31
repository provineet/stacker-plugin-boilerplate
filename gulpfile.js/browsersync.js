const { browserSyncOptions } = require( './gulpfile.config' );

// eslint-disable-next-line import/no-extraneous-dependencies
const browserSync = require( 'browser-sync' ).create();

// Run: gulp browsersync
// Starts browser-sync task for starting the server.
function browsersync() {
	return browserSync.init( {
		port: 10018,
		notify: true,
		ui: false,
		proxy: {
			target: 'localhost:10018',
		},
	} );
}

function reloadBrowser( done ) {
	browserSync.reload();
	done();
}

module.exports = { browsersync, reloadBrowser };
