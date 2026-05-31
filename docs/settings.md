# ⚛️ Settings page

The boilerplate ships a reference settings screen under the **Stacker → Settings**
admin menu. It is a small React app (built on WordPress' bundled React and
[`@wordpress/components`](https://developer.wordpress.org/block-editor/reference-guides/components/))
that reads and writes a **single option**, `stacker_settings`, through core's
`/wp/v2/settings` REST endpoint, so there are no custom REST routes to maintain.

## 🧩 How it fits together

| Layer        | File                                            | Role                                                                 |
| ------------ | ----------------------------------------------- | -------------------------------------------------------------------- |
| Option/REST  | `inc/settings/class-settings.php`               | Registers the option, its defaults, REST schema, and sanitization.   |
| Admin menu   | `inc/admin/class-settings-page.php`             | Adds the menu, enqueues the app, renders the mount point.            |
| React app    | `src/assets/js/settings.js`                     | Data-driven form (`SECTIONS`) that loads/saves over the REST API.    |
| Field library| `src/assets/js/settings/fields/`                | Reusable controls (`text`, `select`, `toggle`, `media`, …).         |

Both `Settings` and the admin `Settings_Page` are instantiated during bootstrap
in `inc/class-loader.php`. `Settings` is created **unconditionally** (not just in
the admin) because the REST save request that persists the form is *not*
`is_admin()`. Without it, `register_setting()` wouldn't run and saving would
fail schema validation.

## 🎛️ Field types

The form is described as data. Each field is `{ key, type, ...props }` where
`type` selects a control from the field library. Available types: `text` (plus
`email`/`url`/`password`/`tel`), `number`, `textarea`, `select`, `radio`,
`checkbox`, `toggle`, `range`, `date`, `daterange`, `color`, and `media`. See
[`src/assets/js/settings/fields/README.md`](../src/assets/js/settings/fields/README.md)
for each control's value type and props.

## ➕ Adding a new setting

A setting lives in two places that must agree: the PHP option (defaults + schema
+ sanitization) and the React form. Add it to both, then rebuild assets.

**1. Describe it in PHP** (`inc/settings/class-settings.php`):

```php
// defaults(): the value used when nothing is stored yet.
'website_url' => '',

// schema(): the REST shape. additionalProperties is false, so a key missing
// here is rejected by /wp/v2/settings.
'website_url' => array( 'type' => 'string' ),

// sanitize(): clean/coerce the incoming value, falling back to the default.
'website_url' => isset( $value['website_url'] )
    ? esc_url_raw( (string) $value['website_url'] )
    : $defaults['website_url'],
```

**2. Add it to the React form** (`src/assets/js/settings.js`):

```js
// DEFAULTS: mirror the PHP default so the UI renders before the first save.
const DEFAULTS = {
    // …existing keys…
    website_url: '',
};

// SECTIONS: drop the field into a tab. `key` must match the DEFAULTS/schema key.
{
    key: 'website_url',
    type: 'url',
    label: __( 'Website URL', 'stacker-boilerplate' ),
    help: __( 'The public-facing URL of your site.', 'stacker-boilerplate' ),
},
```

**3. Rebuild the assets:**

```bash
npm run build:assets   # or `npm run start:assets` to watch during development
```

To add a whole new tab, push another `{ name, title, fields }` entry onto
`SECTIONS`. To add a new *kind* of control, follow "Adding a field type" in the
[fields README](../src/assets/js/settings/fields/README.md).

## 🐘 Reading a setting from PHP

Use the `stacker_plugin_get_setting()` helper (in
`inc/helpers/helper-functions.php`). It reads from the single option and merges
over the defaults, so a registered key is never missing, even before the page
has been saved once:

```php
$url  = stacker_plugin_get_setting( 'website_url' );
$mode = stacker_plugin_get_setting( 'mode' );

// The optional second argument is returned only for an unrecognised key:
$x = stacker_plugin_get_setting( 'not_a_real_key', 'fallback' );
```
