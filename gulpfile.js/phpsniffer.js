const gulp = require( 'gulp' );
const phpcs = require( 'gulp-phpcs' );

function phpsniff() {
	return (
		gulp
			.src( [
				'./**/*.php',
				'!./vendor/**/*.*',
				'!./wordpress/**/*.*',
				'!./node_modules/**/*.*',
			] )
			// Validate files using PHP Code Sniffer
			.pipe(
				phpcs( {
					bin: './vendor/bin/phpcs',
					standard: 'PSR2',
					warningSeverity: 0,
				} )
			)
			// Log all problems that was found
			.pipe( phpcs.reporter( 'log' ) )
	);
}

exports.phpsniff = phpsniff;
