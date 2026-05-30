<?php
// This file is generated. Do not modify it manually.
return array(
	'dynamic-block' => array(
		'apiVersion' => 3,
		'name' => 'stacker-block/dynamic-block',
		'title' => 'Dynamic Example Block',
		'description' => 'A server-rendered (dynamic) block. Its markup is produced by render.php on every request, so it always reflects live data.',
		'icon' => 'update',
		'category' => 'stacker-boilerplate-category',
		'keywords' => array(
			'stacker-block',
			'dynamic',
			'server'
		),
		'textdomain' => 'stacker-plugin-boilerplate',
		'attributes' => array(
			'label' => array(
				'type' => 'string',
				'default' => 'Published posts'
			)
		),
		'supports' => array(
			'html' => false
		),
		'editorScript' => 'file:index.js',
		'editorStyle' => 'file:index.css',
		'style' => 'file:style-index.css',
		'render' => 'file:render.php'
	),
	'first-block' => array(
		'apiVersion' => 3,
		'name' => 'stacker-block/first-block',
		'title' => 'First Example Block',
		'description' => 'First Block of our Stacker Plugin Boilerplate.',
		'icon' => 'format-status',
		'category' => 'stacker-boilerplate-category',
		'usesContext' => array(
			'postId',
			'postType',
			'queryId'
		),
		'keywords' => array(
			'stacker-block',
			'para'
		),
		'textdomain' => 'stacker-plugin-boilerplate',
		'editorScript' => 'file:index.js',
		'editorStyle' => 'file:index.css',
		'style' => 'file:style-index.css'
	),
	'interactive-block' => array(
		'apiVersion' => 3,
		'name' => 'stacker-block/interactive-block',
		'title' => 'Interactive Example Block',
		'description' => 'Front-end interactivity (a live counter) powered by the WordPress Interactivity API.',
		'icon' => 'controls-play',
		'category' => 'stacker-boilerplate-category',
		'keywords' => array(
			'stacker-block',
			'interactivity',
			'counter'
		),
		'textdomain' => 'stacker-plugin-boilerplate',
		'supports' => array(
			'interactivity' => true
		),
		'attributes' => array(
			'start' => array(
				'type' => 'number',
				'default' => 0
			)
		),
		'editorScript' => 'file:index.js',
		'editorStyle' => 'file:index.css',
		'style' => 'file:style-index.css',
		'viewScriptModule' => 'file:view.js',
		'render' => 'file:render.php'
	),
	'second-block' => array(
		'apiVersion' => 3,
		'name' => 'stacker-block/second-block',
		'title' => 'Second Example Block',
		'description' => 'Second Block of our Stacker Plugin Boilerplate.',
		'icon' => 'smiley',
		'category' => 'stacker-boilerplate-category',
		'usesContext' => array(
			'postId',
			'postType',
			'queryId'
		),
		'keywords' => array(
			'stacker-block',
			'para'
		),
		'textdomain' => 'stacker-plugin-boilerplate',
		'editorScript' => 'file:index.js',
		'editorStyle' => 'file:index.css',
		'style' => 'file:style-index.css'
	)
);
