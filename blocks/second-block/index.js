! ( function () {
	'use strict';
	var e,
		r = {
			101: function () {
				var e = window.wp.blocks,
					r = window.React,
					o = window.wp.i18n,
					t = window.wp.blockEditor;
				( 0, e.registerBlockType )( 'stacker/second-block', {
					edit: function () {
						return ( 0, r.createElement )(
							'p',
							{ ...( 0, t.useBlockProps )() },
							( 0, o.__ )(
								'Stacker Boilerplate – hello from the second block editor!',
								'stacker-boilerplate'
							)
						);
					},
					save: function () {
						return ( 0, r.createElement )(
							'p',
							{ ...t.useBlockProps.save() },
							( 0, o.__ )(
								'Stacker Boilerplate – hello from the second block content!',
								'stacker-boilerplate'
							)
						);
					},
				} );
			},
		},
		o = {};
	function t( e ) {
		var n = o[ e ];
		if ( void 0 !== n ) return n.exports;
		var i = ( o[ e ] = { exports: {} } );
		return r[ e ]( i, i.exports, t ), i.exports;
	}
	( t.m = r ),
		( e = [] ),
		( t.O = function ( r, o, n, i ) {
			if ( ! o ) {
				var c = 1 / 0;
				for ( u = 0; u < e.length; u++ ) {
					( o = e[ u ][ 0 ] ),
						( n = e[ u ][ 1 ] ),
						( i = e[ u ][ 2 ] );
					for ( var l = ! 0, a = 0; a < o.length; a++ )
						( ! 1 & i || c >= i ) &&
						Object.keys( t.O ).every( function ( e ) {
							return t.O[ e ]( o[ a ] );
						} )
							? o.splice( a--, 1 )
							: ( ( l = ! 1 ), i < c && ( c = i ) );
					if ( l ) {
						e.splice( u--, 1 );
						var s = n();
						void 0 !== s && ( r = s );
					}
				}
				return r;
			}
			i = i || 0;
			for ( var u = e.length; u > 0 && e[ u - 1 ][ 2 ] > i; u-- )
				e[ u ] = e[ u - 1 ];
			e[ u ] = [ o, n, i ];
		} ),
		( t.o = function ( e, r ) {
			return Object.prototype.hasOwnProperty.call( e, r );
		} ),
		( function () {
			var e = { 752: 0, 646: 0 };
			t.O.j = function ( r ) {
				return 0 === e[ r ];
			};
			var r = function ( r, o ) {
					var n,
						i,
						c = o[ 0 ],
						l = o[ 1 ],
						a = o[ 2 ],
						s = 0;
					if (
						c.some( function ( r ) {
							return 0 !== e[ r ];
						} )
					) {
						for ( n in l ) t.o( l, n ) && ( t.m[ n ] = l[ n ] );
						if ( a ) var u = a( t );
					}
					for ( r && r( o ); s < c.length; s++ )
						( i = c[ s ] ),
							t.o( e, i ) && e[ i ] && e[ i ][ 0 ](),
							( e[ i ] = 0 );
					return t.O( u );
				},
				o = ( self.webpackChunkstacker_wordpress_plugin_boilerplate =
					self.webpackChunkstacker_wordpress_plugin_boilerplate ||
					[] );
			o.forEach( r.bind( null, 0 ) ),
				( o.push = r.bind( null, o.push.bind( o ) ) );
		} )();
	var n = t.O( void 0, [ 646 ], function () {
		return t( 101 );
	} );
	n = t.O( n );
} )();
