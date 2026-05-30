/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/js/settings/fields/checkbox-field.js"
/*!*********************************************************!*\
  !*** ./src/assets/js/settings/fields/checkbox-field.js ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CheckboxField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Checkbox field.
 *
 * Wraps @wordpress/components CheckboxControl — a single on/off boolean.
 *
 * @param {Object}   props
 * @param {string}   [props.label]  Field label.
 * @param {boolean}  props.value    Whether the box is checked.
 * @param {Function} props.onChange Called with the new boolean value.
 * @param {string}   [props.help]   Help text.
 * @return {Element} The control.
 */


function CheckboxField({
  label,
  value,
  onChange,
  help,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.CheckboxControl, {
    label: label,
    checked: !!value,
    onChange: onChange,
    help: help,
    __nextHasNoMarginBottom: true,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/color-field.js"
/*!******************************************************!*\
  !*** ./src/assets/js/settings/fields/color-field.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ColorField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
/**
 * Color field.
 *
 * A Button with a color swatch that opens a `ColorPicker` in a Dropdown popover.
 * The value is stored as a hex string (e.g. `#3858e9`).
 *
 * @param {Object}   props
 * @param {string}   [props.label]  Field label.
 * @param {string}   [props.value]  Current hex color.
 * @param {Function} props.onChange Called with the new hex string.
 * @param {string}   [props.help]   Help text.
 * @return {Element} The control.
 */




function ColorField({
  label,
  value,
  onChange,
  help
}) {
  const instanceId = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_2__.useInstanceId)(ColorField);
  const id = `stacker-color-${instanceId}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.BaseControl, {
    id: id,
    label: label,
    help: help,
    __nextHasNoMarginBottom: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Dropdown, {
        popoverProps: {
          placement: 'bottom-start'
        },
        renderToggle: ({
          isOpen,
          onToggle
        }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
          id: id,
          variant: "secondary",
          onClick: onToggle,
          "aria-expanded": isOpen,
          __next40pxDefaultSize: true,
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Flex, {
            gap: 2,
            align: "center",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.ColorIndicator, {
                colorValue: value
              })
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
              children: value || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select a color', 'stacker-plugin-boilerplate')
            })]
          })
        }),
        renderContent: () => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.ColorPicker, {
          color: value,
          enableAlpha: false,
          onChange: color => onChange('string' === typeof color ? color : color?.hex)
        })
      })
    })
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/date-field.js"
/*!*****************************************************!*\
  !*** ./src/assets/js/settings/fields/date-field.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DateField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
/**
 * Date field.
 *
 * A single date picker. @wordpress/components has no inline "date input", so we
 * pair a Button (showing the chosen date) with the calendar `DatePicker` inside
 * a Dropdown popover. The value is stored as a `YYYY-MM-DD` string.
 *
 * @param {Object}   props
 * @param {string}   [props.label]       Field label.
 * @param {string}   [props.value]       Current date as `YYYY-MM-DD`.
 * @param {Function} props.onChange      Called with the new `YYYY-MM-DD` string.
 * @param {string}   [props.help]        Help text.
 * @param {string}   [props.placeholder] Button text when no date is set.
 * @return {Element} The control.
 */




function DateField({
  label,
  value,
  onChange,
  help,
  placeholder
}) {
  const instanceId = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_2__.useInstanceId)(DateField);
  const id = `stacker-date-${instanceId}`;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.BaseControl, {
    id: id,
    label: label,
    help: help,
    __nextHasNoMarginBottom: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Dropdown, {
        popoverProps: {
          placement: 'bottom-start'
        },
        renderToggle: ({
          isOpen,
          onToggle
        }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
          id: id,
          variant: "secondary",
          onClick: onToggle,
          "aria-expanded": isOpen,
          __next40pxDefaultSize: true,
          children: value || placeholder || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select a date', 'stacker-plugin-boilerplate')
        }),
        renderContent: ({
          onClose
        }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.DatePicker, {
          currentDate: value || undefined,
          onChange: newDate => {
            onChange(newDate ? newDate.slice(0, 10) : '');
            onClose();
          }
        })
      })
    })
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/date-range-field.js"
/*!***********************************************************!*\
  !*** ./src/assets/js/settings/fields/date-range-field.js ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DateRangeField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _date_field__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./date-field */ "./src/assets/js/settings/fields/date-field.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);
/**
 * Date range field.
 *
 * A start/end pair built from two {@link DateField}s. The value is an object
 * `{ start: 'YYYY-MM-DD', end: 'YYYY-MM-DD' }`.
 *
 * @param {Object}                      props
 * @param {string}                      [props.label]  Field label.
 * @param {{start?:string,end?:string}} [props.value]  Current range.
 * @param {Function}                    props.onChange Called with the new `{ start, end }` object.
 * @param {string}                      [props.help]   Help text.
 * @return {Element} The control.
 */





function DateRangeField({
  label,
  value = {},
  onChange,
  help
}) {
  const instanceId = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_2__.useInstanceId)(DateRangeField);
  const id = `stacker-daterange-${instanceId}`;
  const {
    start = '',
    end = ''
  } = value || {};
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.BaseControl, {
    id: id,
    label: label,
    help: help,
    __nextHasNoMarginBottom: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Flex, {
      justify: "flex-start",
      align: "flex-end",
      gap: 4,
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_date_field__WEBPACK_IMPORTED_MODULE_3__["default"], {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Start', 'stacker-plugin-boilerplate'),
          value: start,
          onChange: newStart => onChange({
            start: newStart,
            end
          })
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_date_field__WEBPACK_IMPORTED_MODULE_3__["default"], {
          label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('End', 'stacker-plugin-boilerplate'),
          value: end,
          onChange: newEnd => onChange({
            start,
            end: newEnd
          })
        })
      })]
    })
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/index.js"
/*!************************************************!*\
  !*** ./src/assets/js/settings/fields/index.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckboxField: () => (/* reexport safe */ _checkbox_field__WEBPACK_IMPORTED_MODULE_5__["default"]),
/* harmony export */   ColorField: () => (/* reexport safe */ _color_field__WEBPACK_IMPORTED_MODULE_10__["default"]),
/* harmony export */   DateField: () => (/* reexport safe */ _date_field__WEBPACK_IMPORTED_MODULE_8__["default"]),
/* harmony export */   DateRangeField: () => (/* reexport safe */ _date_range_field__WEBPACK_IMPORTED_MODULE_9__["default"]),
/* harmony export */   MediaField: () => (/* reexport safe */ _media_field__WEBPACK_IMPORTED_MODULE_11__["default"]),
/* harmony export */   NumberField: () => (/* reexport safe */ _number_field__WEBPACK_IMPORTED_MODULE_1__["default"]),
/* harmony export */   RadioField: () => (/* reexport safe */ _radio_field__WEBPACK_IMPORTED_MODULE_4__["default"]),
/* harmony export */   RangeField: () => (/* reexport safe */ _range_field__WEBPACK_IMPORTED_MODULE_7__["default"]),
/* harmony export */   SelectField: () => (/* reexport safe */ _select_field__WEBPACK_IMPORTED_MODULE_3__["default"]),
/* harmony export */   TextField: () => (/* reexport safe */ _text_field__WEBPACK_IMPORTED_MODULE_0__["default"]),
/* harmony export */   TextareaField: () => (/* reexport safe */ _textarea_field__WEBPACK_IMPORTED_MODULE_2__["default"]),
/* harmony export */   ToggleField: () => (/* reexport safe */ _toggle_field__WEBPACK_IMPORTED_MODULE_6__["default"]),
/* harmony export */   "default": () => (/* binding */ Field)
/* harmony export */ });
/* harmony import */ var _text_field__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./text-field */ "./src/assets/js/settings/fields/text-field.js");
/* harmony import */ var _number_field__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./number-field */ "./src/assets/js/settings/fields/number-field.js");
/* harmony import */ var _textarea_field__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./textarea-field */ "./src/assets/js/settings/fields/textarea-field.js");
/* harmony import */ var _select_field__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./select-field */ "./src/assets/js/settings/fields/select-field.js");
/* harmony import */ var _radio_field__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./radio-field */ "./src/assets/js/settings/fields/radio-field.js");
/* harmony import */ var _checkbox_field__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./checkbox-field */ "./src/assets/js/settings/fields/checkbox-field.js");
/* harmony import */ var _toggle_field__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./toggle-field */ "./src/assets/js/settings/fields/toggle-field.js");
/* harmony import */ var _range_field__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./range-field */ "./src/assets/js/settings/fields/range-field.js");
/* harmony import */ var _date_field__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./date-field */ "./src/assets/js/settings/fields/date-field.js");
/* harmony import */ var _date_range_field__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./date-range-field */ "./src/assets/js/settings/fields/date-range-field.js");
/* harmony import */ var _color_field__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./color-field */ "./src/assets/js/settings/fields/color-field.js");
/* harmony import */ var _media_field__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./media-field */ "./src/assets/js/settings/fields/media-field.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__);
/**
 * Field library.
 *
 * Reusable settings controls built on @wordpress/components, all sharing one
 * prop contract:
 *
 *   { label, value, onChange, help, ...typeSpecific }
 *
 * Two ways to use them:
 *
 *   1. The <Field type="…"> dispatcher — render fields from a config array:
 *        <Field type="select" label="Mode" options={…} value={v} onChange={set} />
 *
 *   2. Import a component directly when you want explicit JSX:
 *        import { SelectField } from './fields';
 *        <SelectField label="Mode" options={…} value={v} onChange={set} />
 *
 * See ./README.md for the full type reference.
 */













/**
 * Maps a `type` string to its field component.
 *
 * @type {Object<string, Function>}
 */

const FIELD_COMPONENTS = {
  text: _text_field__WEBPACK_IMPORTED_MODULE_0__["default"],
  email: _text_field__WEBPACK_IMPORTED_MODULE_0__["default"],
  url: _text_field__WEBPACK_IMPORTED_MODULE_0__["default"],
  password: _text_field__WEBPACK_IMPORTED_MODULE_0__["default"],
  tel: _text_field__WEBPACK_IMPORTED_MODULE_0__["default"],
  number: _number_field__WEBPACK_IMPORTED_MODULE_1__["default"],
  textarea: _textarea_field__WEBPACK_IMPORTED_MODULE_2__["default"],
  select: _select_field__WEBPACK_IMPORTED_MODULE_3__["default"],
  radio: _radio_field__WEBPACK_IMPORTED_MODULE_4__["default"],
  checkbox: _checkbox_field__WEBPACK_IMPORTED_MODULE_5__["default"],
  toggle: _toggle_field__WEBPACK_IMPORTED_MODULE_6__["default"],
  range: _range_field__WEBPACK_IMPORTED_MODULE_7__["default"],
  date: _date_field__WEBPACK_IMPORTED_MODULE_8__["default"],
  daterange: _date_range_field__WEBPACK_IMPORTED_MODULE_9__["default"],
  color: _color_field__WEBPACK_IMPORTED_MODULE_10__["default"],
  media: _media_field__WEBPACK_IMPORTED_MODULE_11__["default"]
};

/**
 * Native input types handled by TextField — for these the `type` is forwarded
 * to the underlying <input>.
 *
 * @type {string[]}
 */
const INPUT_TYPES = ['text', 'email', 'url', 'password', 'tel'];

/**
 * Renders a field by type.
 *
 * @param {Object} props        Field props.
 * @param {string} [props.type] Field type (see FIELD_COMPONENTS keys).
 * @return {Element|null} The matching control, or null for unknown types.
 */
function Field({
  type = 'text',
  ...props
}) {
  const Component = FIELD_COMPONENTS[type];
  if (!Component) {
    // eslint-disable-next-line no-console
    console.warn(`Field: unknown type "${type}".`);
    return null;
  }
  const typeProp = INPUT_TYPES.includes(type) ? {
    type
  } : {};
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(Component, {
    ...typeProp,
    ...props
  });
}


/***/ },

/***/ "./src/assets/js/settings/fields/media-field.js"
/*!******************************************************!*\
  !*** ./src/assets/js/settings/fields/media-field.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ MediaField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/compose */ "@wordpress/compose");
/* harmony import */ var _wordpress_compose__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_compose__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);
/**
 * Media field.
 *
 * Opens the WordPress media library (`wp.media`) to pick an attachment and
 * stores its attachment ID (0 = none). Requires `wp_enqueue_media()` to have
 * run on the page — the Settings_Page enqueues it for this screen.
 *
 * When the selected attachment is an image, a thumbnail preview is shown. The
 * preview is resolved from the attachment ID via the REST API, so it also
 * appears for values loaded from saved settings (not just freshly picked ones).
 *
 * @param {Object}   props
 * @param {string}   [props.label]       Field label.
 * @param {number}   props.value         Selected attachment ID (0 = none).
 * @param {Function} props.onChange      Called with the new attachment ID.
 * @param {string}   [props.help]        Help text.
 * @param {string}   [props.buttonLabel] Label for the select button.
 * @return {Element} The control.
 */






function MediaField({
  label,
  value,
  onChange,
  help,
  buttonLabel
}) {
  const instanceId = (0,_wordpress_compose__WEBPACK_IMPORTED_MODULE_4__.useInstanceId)(MediaField);
  const id = `stacker-media-${instanceId}`;
  const [preview, setPreview] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)('');

  // Resolve a thumbnail URL for the current attachment ID, so the preview
  // shows for both freshly picked and previously saved values.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!value) {
      setPreview('');
      return undefined;
    }
    let cancelled = false;
    _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_2___default()({
      path: `/wp/v2/media/${value}`
    }).then(media => {
      if (cancelled) {
        return;
      }
      const url = media?.media_details?.sizes?.thumbnail?.source_url || media?.source_url || '';
      setPreview('image' === media?.media_type ? url : '');
    }).catch(() => {
      if (!cancelled) {
        setPreview('');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [value]);
  const openLibrary = () => {
    if (!window.wp || !window.wp.media) {
      return;
    }
    const frame = window.wp.media({
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Select media', 'stacker-plugin-boilerplate'),
      multiple: false
    });
    frame.on('select', () => {
      const attachment = frame.state().get('selection').first().toJSON();
      onChange(attachment.id);
    });
    frame.open();
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.BaseControl, {
    id: id,
    label: label,
    help: help,
    __nextHasNoMarginBottom: true,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Flex, {
      justify: "flex-start",
      align: "center",
      gap: 3,
      children: [!!preview && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("img", {
          src: preview,
          alt: "",
          className: "stacker-media-field__preview"
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
          id: id,
          variant: "secondary",
          onClick: openLibrary,
          __next40pxDefaultSize: true,
          children: buttonLabel || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Select media', 'stacker-plugin-boilerplate')
        })
      }), !!value && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.sprintf)(/* translators: %d: attachment ID. */
          (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Attachment #%d', 'stacker-plugin-boilerplate'), value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.FlexItem, {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
            variant: "link",
            isDestructive: true,
            onClick: () => onChange(0),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_3__.__)('Remove', 'stacker-plugin-boilerplate')
          })
        })]
      })]
    })
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/number-field.js"
/*!*******************************************************!*\
  !*** ./src/assets/js/settings/fields/number-field.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ NumberField)
/* harmony export */ });
/* harmony import */ var _text_field__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./text-field */ "./src/assets/js/settings/fields/text-field.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Number field.
 *
 * A TextField locked to `type="number"` that coerces its value to an integer
 * (or 0 when cleared) before calling onChange, so stored settings stay numeric.
 *
 * @param {Object}   props
 * @param {Function} props.onChange Called with the new numeric value.
 * @return {Element} The control.
 */


function NumberField({
  onChange,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_text_field__WEBPACK_IMPORTED_MODULE_0__["default"], {
    type: "number",
    onChange: value => onChange('' === value ? 0 : parseInt(value, 10) || 0),
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/radio-field.js"
/*!******************************************************!*\
  !*** ./src/assets/js/settings/fields/radio-field.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RadioField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Radio field.
 *
 * Wraps @wordpress/components RadioControl — a single choice from a small set.
 *
 * @param {Object}                             props
 * @param {string}                             [props.label]   Field label.
 * @param {string}                             props.value     Selected value.
 * @param {Function}                           props.onChange  Called with the new value.
 * @param {Array<{label:string,value:string}>} [props.options] Selectable options.
 * @param {string}                             [props.help]    Help text.
 * @return {Element} The control.
 */


function RadioField({
  label,
  value,
  onChange,
  options = [],
  help,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.RadioControl, {
    label: label,
    selected: value,
    onChange: onChange,
    options: options,
    help: help,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/range-field.js"
/*!******************************************************!*\
  !*** ./src/assets/js/settings/fields/range-field.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RangeField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Range (slider) field.
 *
 * Wraps @wordpress/components RangeControl. onChange receives a number.
 *
 * @param {Object}   props
 * @param {string}   [props.label]  Field label.
 * @param {number}   props.value    Current value.
 * @param {Function} props.onChange Called with the new numeric value.
 * @param {number}   [props.min]    Minimum value. Defaults to 0.
 * @param {number}   [props.max]    Maximum value. Defaults to 100.
 * @param {number}   [props.step]   Step increment. Defaults to 1.
 * @param {string}   [props.help]   Help text.
 * @return {Element} The control.
 */


function RangeField({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  help,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.RangeControl, {
    label: label,
    value: value,
    onChange: onChange,
    min: min,
    max: max,
    step: step,
    help: help,
    __next40pxDefaultSize: true,
    __nextHasNoMarginBottom: true,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/select-field.js"
/*!*******************************************************!*\
  !*** ./src/assets/js/settings/fields/select-field.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SelectField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Select field.
 *
 * Wraps @wordpress/components SelectControl. Pass `multiple` for a multi-select
 * (its value is then an array of strings).
 *
 * @param {Object}                             props
 * @param {string}                             [props.label]    Field label.
 * @param {string|string[]}                    props.value      Current value(s).
 * @param {Function}                           props.onChange   Called with the new value(s).
 * @param {Array<{label:string,value:string}>} [props.options]  Selectable options.
 * @param {boolean}                            [props.multiple] Allow multiple selection.
 * @param {string}                             [props.help]     Help text.
 * @return {Element} The control.
 */


function SelectField({
  label,
  value,
  onChange,
  options = [],
  multiple = false,
  help,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.SelectControl, {
    label: label,
    value: value,
    onChange: onChange,
    options: options,
    multiple: multiple,
    help: help,
    __next40pxDefaultSize: true,
    __nextHasNoMarginBottom: true,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/text-field.js"
/*!*****************************************************!*\
  !*** ./src/assets/js/settings/fields/text-field.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ TextField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Text field.
 *
 * Wraps @wordpress/components TextControl. The `type` prop forwards any native
 * input type (text, email, url, password, tel, …) so this one component covers
 * every single-line text input.
 *
 * @param {Object}   props
 * @param {string}   [props.label]  Field label.
 * @param {string}   [props.value]  Current value.
 * @param {Function} props.onChange Called with the new string value.
 * @param {string}   [props.type]   Native input type. Defaults to `text`.
 * @param {string}   [props.help]   Help text shown beneath the field.
 * @return {Element} The control.
 */


function TextField({
  label,
  value,
  onChange,
  type = 'text',
  help,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.TextControl, {
    type: type,
    label: label,
    value: value ?? '',
    onChange: onChange,
    help: help,
    __next40pxDefaultSize: true,
    __nextHasNoMarginBottom: true,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/textarea-field.js"
/*!*********************************************************!*\
  !*** ./src/assets/js/settings/fields/textarea-field.js ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ TextareaField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Textarea field.
 *
 * Wraps @wordpress/components TextareaControl for multi-line text.
 *
 * @param {Object}   props
 * @param {string}   [props.label]  Field label.
 * @param {string}   [props.value]  Current value.
 * @param {Function} props.onChange Called with the new string value.
 * @param {string}   [props.help]   Help text shown beneath the field.
 * @param {number}   [props.rows]   Visible rows. Defaults to 4.
 * @return {Element} The control.
 */


function TextareaField({
  label,
  value,
  onChange,
  help,
  rows = 4,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.TextareaControl, {
    label: label,
    value: value ?? '',
    onChange: onChange,
    help: help,
    rows: rows,
    __nextHasNoMarginBottom: true,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/js/settings/fields/toggle-field.js"
/*!*******************************************************!*\
  !*** ./src/assets/js/settings/fields/toggle-field.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ToggleField)
/* harmony export */ });
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Toggle field.
 *
 * Wraps @wordpress/components ToggleControl — a boolean rendered as a switch.
 *
 * @param {Object}   props
 * @param {string}   [props.label]  Field label.
 * @param {boolean}  props.value    Whether the toggle is on.
 * @param {Function} props.onChange Called with the new boolean value.
 * @param {string}   [props.help]   Help text.
 * @return {Element} The control.
 */


function ToggleField({
  label,
  value,
  onChange,
  help,
  ...rest
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.ToggleControl, {
    label: label,
    checked: !!value,
    onChange: onChange,
    help: help,
    __nextHasNoMarginBottom: true,
    ...rest
  });
}

/***/ },

/***/ "./src/assets/scss/settings.scss"
/*!***************************************!*\
  !*** ./src/assets/scss/settings.scss ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/api-fetch"
/*!**********************************!*\
  !*** external ["wp","apiFetch"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["apiFetch"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/compose"
/*!*********************************!*\
  !*** external ["wp","compose"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["compose"];

/***/ },

/***/ "@wordpress/dom-ready"
/*!**********************************!*\
  !*** external ["wp","domReady"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["domReady"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!***********************************!*\
  !*** ./src/assets/js/settings.js ***!
  \***********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/dom-ready */ "@wordpress/dom-ready");
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _settings_fields__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./settings/fields */ "./src/assets/js/settings/fields/index.js");
/* harmony import */ var _scss_settings_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../scss/settings.scss */ "./src/assets/scss/settings.scss");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);
/**
 * Stacker settings page.
 *
 * A reference React settings screen built on WordPress' bundled React and
 * component library. It reads and writes a single option (`stacker_settings`)
 * through core's REST settings endpoint (`/wp/v2/settings`), so no custom REST
 * routes are required. All `@wordpress/*` imports are externalised by
 * `wp-scripts` and loaded from core at runtime — nothing here ships its own
 * copy of React.
 *
 * The form is described as data in SECTIONS and rendered with the reusable
 * <Field> components in ./settings/fields — copy that pattern to build your own
 * pages.
 */








const OPTION_KEY = 'stacker_settings';
const DEFAULTS = {
  api_key: '',
  enable_feature: false,
  mode: 'simple',
  accent_color: '#3858e9',
  cache_ttl: 3600,
  items_per_page: 10,
  active_window: {
    start: '',
    end: ''
  },
  logo_id: 0,
  custom_css: ''
};

/**
 * The settings form, described as data. Each tab lists its fields; every field
 * is `{ key, type, ...fieldProps }` where `key` maps to a DEFAULTS entry and
 * `type` selects a control from the field library.
 */
const SECTIONS = [{
  name: 'general',
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('General', 'stacker-plugin-boilerplate'),
  fields: [{
    key: 'api_key',
    type: 'text',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('API Key', 'stacker-plugin-boilerplate')
  }, {
    key: 'enable_feature',
    type: 'toggle',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Enable feature', 'stacker-plugin-boilerplate')
  }, {
    key: 'mode',
    type: 'select',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Mode', 'stacker-plugin-boilerplate'),
    options: [{
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Simple', 'stacker-plugin-boilerplate'),
      value: 'simple'
    }, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Advanced', 'stacker-plugin-boilerplate'),
      value: 'advanced'
    }]
  }, {
    key: 'accent_color',
    type: 'color',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Accent color', 'stacker-plugin-boilerplate')
  }]
}, {
  name: 'advanced',
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Advanced', 'stacker-plugin-boilerplate'),
  fields: [{
    key: 'cache_ttl',
    type: 'number',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Cache TTL (seconds)', 'stacker-plugin-boilerplate')
  }, {
    key: 'items_per_page',
    type: 'range',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Items per page', 'stacker-plugin-boilerplate'),
    min: 1,
    max: 100
  }, {
    key: 'active_window',
    type: 'daterange',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Active period', 'stacker-plugin-boilerplate')
  }, {
    key: 'logo_id',
    type: 'media',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Logo', 'stacker-plugin-boilerplate')
  }, {
    key: 'custom_css',
    type: 'textarea',
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Custom CSS', 'stacker-plugin-boilerplate'),
    rows: 8
  }]
}];
function SettingsApp() {
  const [settings, setSettings] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(DEFAULTS);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [notice, setNotice] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);

  // Load current values once on mount.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_1___default()({
      path: '/wp/v2/settings'
    }).then(response => {
      setSettings({
        ...DEFAULTS,
        ...(response[OPTION_KEY] || {})
      });
    }).catch(() => {
      setNotice({
        status: 'error',
        message: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Failed to load settings.', 'stacker-plugin-boilerplate')
      });
    }).finally(() => setLoading(false));
  }, []);

  // Update a single field in local state.
  const update = key => value => setSettings(current => ({
    ...current,
    [key]: value
  }));
  const save = () => {
    setSaving(true);
    setNotice(null);
    _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_1___default()({
      path: '/wp/v2/settings',
      method: 'POST',
      data: {
        [OPTION_KEY]: settings
      }
    }).then(response => {
      setSettings({
        ...DEFAULTS,
        ...(response[OPTION_KEY] || {})
      });
      setNotice({
        status: 'success',
        message: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Settings saved.', 'stacker-plugin-boilerplate')
      });
    }).catch(error => {
      setNotice({
        status: 'error',
        message: error?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Failed to save settings.', 'stacker-plugin-boilerplate')
      });
    }).finally(() => setSaving(false));
  };
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Spinner, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "stacker-settings",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h1", {
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Stacker Settings', 'stacker-plugin-boilerplate')
    }), notice && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Notice, {
      status: notice.status,
      onRemove: () => setNotice(null),
      children: notice.message
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.TabPanel, {
      className: "stacker-settings__tabs",
      tabs: SECTIONS,
      children: tab => {
        const section = SECTIONS.find(item => item.name === tab.name);
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "stacker-settings__panel",
          children: section.fields.map(({
            key,
            ...fieldProps
          }) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.PanelRow, {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_settings_fields__WEBPACK_IMPORTED_MODULE_5__["default"], {
              ...fieldProps,
              value: settings[key],
              onChange: update(key)
            })
          }, key))
        });
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_4__.Button, {
      variant: "primary",
      onClick: save,
      isBusy: saving,
      disabled: saving,
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Save settings', 'stacker-plugin-boilerplate')
    })]
  });
}
_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_3___default()(() => {
  const node = document.getElementById('stacker-settings-root');
  if (node) {
    (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createRoot)(node).render(/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(SettingsApp, {}));
  }
});
})();

/******/ })()
;
//# sourceMappingURL=settings.js.map