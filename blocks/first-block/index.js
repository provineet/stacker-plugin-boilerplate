! ( function () {
	'use strict';
	var e,
		r = {
			695: function () {
				var e = window.wp.blocks,
					r = window.React,
					t = window.wp.i18n,
					n = window.wp.blockEditor;
				( 0, e.registerBlockType )( 'stacker/first-block', {
					edit: function () {
						return ( 0, r.createElement )(
							'p',
							{ ...( 0, n.useBlockProps )() },
							( 0, t.__ )(
								"Stacker Boilerplate - Hello Sparky!!! I'm your first block getting edited right in the Gutenberg editor!",
								'stacker-boilerplate'
							)
						);
					},
					save: function () {
						return ( 0, r.createElement )(
							'p',
							{ ...n.useBlockProps.save() },
							( 0, t.__ )(
								'Stacker Boilerplate – hello from the first block content!',
								'stacker-boilerplate'
							)
						);
					},
				} );
			},
		},
		t = {};
	function n( e ) {
		var o = t[ e ];
		if ( void 0 !== o ) return o.exports;
		var i = ( t[ e ] = { exports: {} } );
		return r[ e ]( i, i.exports, n ), i.exports;
	}
	( n.m = r ),
		( e = [] ),
		( n.O = function ( r, t, o, i ) {
			if ( ! t ) {
				var l = 1 / 0;
				for ( s = 0; s < e.length; s++ ) {
					( t = e[ s ][ 0 ] ),
						( o = e[ s ][ 1 ] ),
						( i = e[ s ][ 2 ] );
					for ( var c = ! 0, a = 0; a < t.length; a++ )
						( ! 1 & i || l >= i ) &&
						Object.keys( n.O ).every( function ( e ) {
							return n.O[ e ]( t[ a ] );
						} )
							? t.splice( a--, 1 )
							: ( ( c = ! 1 ), i < l && ( l = i ) );
					if ( c ) {
						e.splice( s--, 1 );
						var u = o();
						void 0 !== u && ( r = u );
					}
				}
				return r;
			}
			i = i || 0;
			for ( var s = e.length; s > 0 && e[ s - 1 ][ 2 ] > i; s-- )
				e[ s ] = e[ s - 1 ];
			e[ s ] = [ t, o, i ];
		} ),
		( n.o = function ( e, r ) {
			return Object.prototype.hasOwnProperty.call( e, r );
		} ),
		( function () {
			var e = { 633: 0, 52: 0 };
			n.O.j = function ( r ) {
				return 0 === e[ r ];
			};
			var r = function ( r, t ) {
					var o,
						i,
						l = t[ 0 ],
						c = t[ 1 ],
						a = t[ 2 ],
						u = 0;
					if (
						l.some( function ( r ) {
							return 0 !== e[ r ];
						} )
					) {
						for ( o in c ) n.o( c, o ) && ( n.m[ o ] = c[ o ] );
						if ( a ) var s = a( n );
					}
					for ( r && r( t ); u < l.length; u++ )
						( i = l[ u ] ),
							n.o( e, i ) && e[ i ] && e[ i ][ 0 ](),
							( e[ i ] = 0 );
					return n.O( s );
				},
				t = ( self.webpackChunkstacker_wordpress_plugin_boilerplate =
					self.webpackChunkstacker_wordpress_plugin_boilerplate ||
					[] );
			t.forEach( r.bind( null, 0 ) ),
				( t.push = r.bind( null, t.push.bind( t ) ) );
		} )();
	var o = n.O( void 0, [ 52 ], function () {
		return n( 695 );
	} );
	o = n.O( o );
} )();
