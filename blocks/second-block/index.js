( () => {
	'use strict';
	var e,
		r = {
			943() {
				const e = window.wp.blocks,
					r = window.wp.i18n,
					o = window.wp.blockEditor,
					t = window.ReactJSXRuntime;
				( 0, e.registerBlockType )( 'stacker/second-block', {
					edit: function () {
						return ( 0, t.jsx )( 'p', {
							...( 0, o.useBlockProps )(),
							children: ( 0, r.__ )(
								'Stacker Boilerplate – hello from the second block editor!',
								'stacker-boilerplate'
							),
						} );
					},
					save: function () {
						return ( 0, t.jsx )( 'p', {
							...o.useBlockProps.save(),
							children: ( 0, r.__ )(
								'Stacker Boilerplate – hello from the second block content!',
								'stacker-boilerplate'
							),
						} );
					},
				} );
			},
		},
		o = {};
	function t( e ) {
		var l = o[ e ];
		if ( void 0 !== l ) return l.exports;
		var n = ( o[ e ] = { exports: {} } );
		return r[ e ]( n, n.exports, t ), n.exports;
	}
	( t.m = r ),
		( e = [] ),
		( t.O = ( r, o, l, n ) => {
			if ( ! o ) {
				var i = 1 / 0;
				for ( p = 0; p < e.length; p++ ) {
					for (
						var [ o, l, n ] = e[ p ], a = ! 0, c = 0;
						c < o.length;
						c++
					)
						( ! 1 & n || i >= n ) &&
						Object.keys( t.O ).every( ( e ) => t.O[ e ]( o[ c ] ) )
							? o.splice( c--, 1 )
							: ( ( a = ! 1 ), n < i && ( i = n ) );
					if ( a ) {
						e.splice( p--, 1 );
						var s = l();
						void 0 !== s && ( r = s );
					}
				}
				return r;
			}
			n = n || 0;
			for ( var p = e.length; p > 0 && e[ p - 1 ][ 2 ] > n; p-- )
				e[ p ] = e[ p - 1 ];
			e[ p ] = [ o, l, n ];
		} ),
		( t.o = ( e, r ) => Object.prototype.hasOwnProperty.call( e, r ) ),
		( () => {
			var e = { 434: 0, 110: 0 };
			t.O.j = ( r ) => 0 === e[ r ];
			var r = ( r, o ) => {
					var l,
						n,
						[ i, a, c ] = o,
						s = 0;
					if ( i.some( ( r ) => 0 !== e[ r ] ) ) {
						for ( l in a ) t.o( a, l ) && ( t.m[ l ] = a[ l ] );
						if ( c ) var p = c( t );
					}
					for ( r && r( o ); s < i.length; s++ )
						( n = i[ s ] ),
							t.o( e, n ) && e[ n ] && e[ n ][ 0 ](),
							( e[ n ] = 0 );
					return t.O( p );
				},
				o = ( globalThis.webpackChunkstacker_plugin_boilerplate =
					globalThis.webpackChunkstacker_plugin_boilerplate || [] );
			o.forEach( r.bind( null, 0 ) ),
				( o.push = r.bind( null, o.push.bind( o ) ) );
		} )();
	var l = t.O( void 0, [ 110 ], () => t( 943 ) );
	l = t.O( l );
} )();
