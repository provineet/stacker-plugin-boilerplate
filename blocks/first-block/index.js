( () => {
	'use strict';
	var e,
		r = {
			373() {
				const e = window.wp.blocks,
					r = window.wp.i18n,
					t = window.wp.blockEditor,
					o = window.ReactJSXRuntime;
				( 0, e.registerBlockType )( 'stacker/first-block', {
					edit: function () {
						return ( 0, o.jsx )( 'p', {
							...( 0, t.useBlockProps )(),
							children: ( 0, r.__ )(
								"Stacker Boilerplate - Hello Sparky!!! I'm your first block getting edited right in the Gutenberg editor!",
								'stacker-boilerplate'
							),
						} );
					},
					save: function () {
						return ( 0, o.jsx )( 'p', {
							...t.useBlockProps.save(),
							children: ( 0, r.__ )(
								'Stacker Boilerplate – hello from the first block content!',
								'stacker-boilerplate'
							),
						} );
					},
				} );
			},
		},
		t = {};
	function o( e ) {
		var i = t[ e ];
		if ( void 0 !== i ) return i.exports;
		var l = ( t[ e ] = { exports: {} } );
		return r[ e ]( l, l.exports, o ), l.exports;
	}
	( o.m = r ),
		( e = [] ),
		( o.O = ( r, t, i, l ) => {
			if ( ! t ) {
				var n = 1 / 0;
				for ( p = 0; p < e.length; p++ ) {
					for (
						var [ t, i, l ] = e[ p ], a = ! 0, s = 0;
						s < t.length;
						s++
					)
						( ! 1 & l || n >= l ) &&
						Object.keys( o.O ).every( ( e ) => o.O[ e ]( t[ s ] ) )
							? t.splice( s--, 1 )
							: ( ( a = ! 1 ), l < n && ( n = l ) );
					if ( a ) {
						e.splice( p--, 1 );
						var c = i();
						void 0 !== c && ( r = c );
					}
				}
				return r;
			}
			l = l || 0;
			for ( var p = e.length; p > 0 && e[ p - 1 ][ 2 ] > l; p-- )
				e[ p ] = e[ p - 1 ];
			e[ p ] = [ t, i, l ];
		} ),
		( o.o = ( e, r ) => Object.prototype.hasOwnProperty.call( e, r ) ),
		( () => {
			var e = { 22: 0, 618: 0 };
			o.O.j = ( r ) => 0 === e[ r ];
			var r = ( r, t ) => {
					var i,
						l,
						[ n, a, s ] = t,
						c = 0;
					if ( n.some( ( r ) => 0 !== e[ r ] ) ) {
						for ( i in a ) o.o( a, i ) && ( o.m[ i ] = a[ i ] );
						if ( s ) var p = s( o );
					}
					for ( r && r( t ); c < n.length; c++ )
						( l = n[ c ] ),
							o.o( e, l ) && e[ l ] && e[ l ][ 0 ](),
							( e[ l ] = 0 );
					return o.O( p );
				},
				t = ( globalThis.webpackChunkstacker_plugin_boilerplate =
					globalThis.webpackChunkstacker_plugin_boilerplate || [] );
			t.forEach( r.bind( null, 0 ) ),
				( t.push = r.bind( null, t.push.bind( t ) ) );
		} )();
	var i = o.O( void 0, [ 618 ], () => o( 373 ) );
	i = o.O( i );
} )();
