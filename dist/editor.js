/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "../Components/BColor.js":
/*!*******************************!*\
  !*** ../Components/BColor.js ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _BColor_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BColor.scss */ "../Components/BColor.scss");
/* harmony import */ var _Title__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Title */ "../Components/Title.js");
var _jsxFileName = "F:\\Ampps\\www\\srabon\\wp-content\\plugins\\Components\\BColor.js",
    _this = undefined;

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

/**
 * @props className (optional): 'mt20' (String)
 * @props label: 'Color' (String)
 * @props value: value of color (String)
 * @props defaultColor: default color for reset color
 * @props onChange: (Function)
 * @props disableAlpha: Disable alpha of color (Boolean)
 * @return color (String)
 */






var BColor = function BColor(props) {
  var _props$className = props.className,
      className = _props$className === void 0 ? '' : _props$className,
      _props$label = props.label,
      label = _props$label === void 0 ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Color:', 'bplugins') : _props$label,
      value = props.value,
      defaultColor = props.defaultColor,
      onChange = props.onChange,
      disableAlpha = props.disableAlpha;

  var _useState = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_1__.useState)(value),
      _useState2 = _slicedToArray(_useState, 2),
      state = _useState2[0],
      setState = _useState2[1];

  return wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelRow, {
    className: className,
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 23,
      columnNumber: 12
    }
  }, wp.element.createElement(_Title__WEBPACK_IMPORTED_MODULE_4__["default"], {
    mt: "0",
    mb: "0",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 24,
      columnNumber: 9
    }
  }, label), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Dropdown, {
    className: "bColor",
    position: "top center",
    renderToggle: function renderToggle(_ref) {
      var isOpen = _ref.isOpen,
          onToggle = _ref.onToggle;
      return wp.element.createElement(wp.element.Fragment, null, wp.element.createElement("div", {
        className: "bColorButtonContainer",
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 28,
          columnNumber: 17
        }
      }, wp.element.createElement("button", {
        className: "bColorButton",
        isPrimary: true,
        onClick: onToggle,
        "aria-expanded": isOpen,
        style: {
          backgroundColor: value ? value : 'transparent'
        },
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 29,
          columnNumber: 21
        }
      })), defaultColor && defaultColor != state && wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Button, {
        className: "bPlResetVal",
        icon: "image-rotate",
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Reset', 'bplugins'),
        onClick: function onClick() {
          onChange(defaultColor);
          setState(defaultColor);
        },
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 32,
          columnNumber: 21
        }
      }));
    },
    renderContent: function renderContent() {
      return wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.ColorPicker, {
        color: value || '',
        disableAlpha: disableAlpha ? disableAlpha : false,
        onChangeComplete: function onChangeComplete(c) {
          onChange("rgba(".concat(c.rgb.r, ", ").concat(c.rgb.g, ", ").concat(c.rgb.b, ", ").concat(c.rgb.a, ")"));
          setState(c.hex);
        },
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 40,
          columnNumber: 17
        }
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 26,
      columnNumber: 9
    }
  }));
};

/* harmony default export */ __webpack_exports__["default"] = (BColor);

/***/ }),

/***/ "../Components/BtnGroup.js":
/*!*********************************!*\
  !*** ../Components/BtnGroup.js ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__);
var _jsxFileName = "F:\\Ampps\\www\\srabon\\wp-content\\plugins\\Components\\BtnGroup.js",
    _this = undefined;

/**
 * @props className (optional): 'mt20' (String)
 * @props value (String)
 * @props onChange: (Function)
 * @return Value (String)
 */


var BtnGroup = function BtnGroup(props) {
  var className = props.className,
      value = props.value,
      onChange = props.onChange,
      options = props.options,
      _props$isIcon = props.isIcon,
      isIcon = _props$isIcon === void 0 ? false : _props$isIcon,
      _props$isTextIcon = props.isTextIcon,
      isTextIcon = _props$isTextIcon === void 0 ? false : _props$isTextIcon,
      size = props.size;
  return wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.ButtonGroup, {
    className: "bPlBtnGroup ".concat(className || null),
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 14,
      columnNumber: 9
    }
  }, Object.values(options).map(function (obj) {
    return wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Tooltip, {
      key: obj.value,
      text: obj.label,
      position: "top",
      __self: _this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 15,
        columnNumber: 48
      }
    }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_0__.Button, {
      icon: isIcon ? obj.icon : null,
      isPrimary: value === obj.value,
      "aria-pressed": value === obj.value,
      isSmall: size === 'small' ? true : false,
      isMedium: size === 'small' ? false : true,
      onClick: function onClick() {
        return onChange(obj.value, obj.def && obj.def);
      },
      __self: _this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 16,
        columnNumber: 17
      }
    }, isTextIcon ? obj.icon : isIcon ? '' : obj.label));
  }));
};

/* harmony default export */ __webpack_exports__["default"] = (BtnGroup);

/***/ }),

/***/ "../Components/Helper/style.js":
/*!*************************************!*\
  !*** ../Components/Helper/style.js ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "../Components/Helper/style.scss");


/***/ }),

/***/ "../Components/Title.js":
/*!******************************!*\
  !*** ../Components/Title.js ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Helper_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Helper/style */ "../Components/Helper/style.js");
var _jsxFileName = "F:\\Ampps\\www\\srabon\\wp-content\\plugins\\Components\\Title.js",
    _this = undefined;



var Title = function Title(props) {
  var mt = props.mt,
      mb = props.mb,
      children = props.children;
  return wp.element.createElement("p", {
    className: "bPlLabel",
    style: {
      marginTop: "".concat(mt || "20px"),
      marginBottom: "".concat(mb || "5px")
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 6,
      columnNumber: 5
    }
  }, children);
};

/* harmony default export */ __webpack_exports__["default"] = (Title);

/***/ }),

/***/ "./src/Const/icons.js":
/*!****************************!*\
  !*** ./src/Const/icons.js ***!
  \****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
var _jsxFileName = "F:\\Ampps\\www\\srabon\\wp-content\\plugins\\panorama-block\\src\\Const\\icons.js";
var iconColor = "#4527a4";
var icons = {
  timeline: wp.element.createElement("svg", {
    width: "48px",
    height: "48px",
    viewBox: "0 0 48 48",
    version: "1",
    xmlns: "http://www.w3.org/2000/svg",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 4,
      columnNumber: 5
    }
  }, wp.element.createElement("path", {
    fill: iconColor,
    d: "M42,29H20.8c-0.5,0-1-0.2-1.4-0.6l-3.7-3.7c-0.4-0.4-0.4-1,0-1.4l3.7-3.7c0.4-0.4,0.9-0.6,1.4-0.6H42 c0.6,0,1,0.4,1,1v8C43,28.6,42.6,29,42,29z",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 11,
      columnNumber: 7
    }
  }), wp.element.createElement("rect", {
    x: "9",
    y: "6",
    fill: "#CFD8DC",
    width: "2",
    height: "36",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 15,
      columnNumber: 7
    }
  }), wp.element.createElement("g", {
    fill: "#90A4AE",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 16,
      columnNumber: 7
    }
  }, wp.element.createElement("circle", {
    cx: "10",
    cy: "10",
    r: "3",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 17,
      columnNumber: 9
    }
  }), wp.element.createElement("circle", {
    cx: "10",
    cy: "24",
    r: "3",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 18,
      columnNumber: 9
    }
  }), wp.element.createElement("circle", {
    cx: "10",
    cy: "38",
    r: "3",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 19,
      columnNumber: 9
    }
  })), wp.element.createElement("path", {
    fill: "#448AFF",
    d: "M34,43H20.8c-0.5,0-1-0.2-1.4-0.6l-3.7-3.7c-0.4-0.4-0.4-1,0-1.4l3.7-3.7c0.4-0.4,0.9-0.6,1.4-0.6H34 c0.6,0,1,0.4,1,1v8C35,42.6,34.6,43,34,43z",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 21,
      columnNumber: 7
    }
  }), wp.element.createElement("path", {
    fill: "#00BCD4",
    d: "M35,15H20.8c-0.5,0-1-0.2-1.4-0.6l-3.7-3.7c-0.4-0.4-0.4-1,0-1.4l3.7-3.7C19.8,5.2,20.3,5,20.8,5H35 c0.6,0,1,0.4,1,1v8C36,14.6,35.6,15,35,15z",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 25,
      columnNumber: 7
    }
  })),
  gearSettings: wp.element.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: 18,
    height: 18,
    viewBox: "0 0 430.848 430.848",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 33,
      columnNumber: 5
    }
  }, wp.element.createElement("path", {
    d: "M286.244,249.537l10.992-45.639c0.035-0.143,0.071-0.285,0.109-0.428c2.909-10.867,11.469-19.426,22.339-22.338   l33.347-8.936c-5.472-6.525-13.678-10.682-22.839-10.682h-9.837c-2.511-7.895-5.7-15.59-9.515-22.957l6.96-6.959   c11.622-11.623,11.622-30.535,0-42.156L296.76,68.4c-5.631-5.629-13.117-8.73-21.079-8.73c-7.961,0-15.447,3.102-21.078,8.732   l-6.96,6.959c-7.369-3.814-15.064-7.004-22.956-9.516V56.01c0-16.436-13.372-29.807-29.808-29.807h-29.758   c-16.436,0-29.808,13.371-29.808,29.807v9.836c-7.893,2.512-15.588,5.701-22.957,9.516l-6.96-6.961   c-5.631-5.629-13.117-8.73-21.078-8.73c-7.961,0-15.447,3.102-21.079,8.732L42.2,89.443c-11.622,11.621-11.622,30.533,0,42.156   l6.959,6.959c-3.815,7.367-7.004,15.063-9.515,22.957h-9.837C13.372,161.516,0,174.887,0,191.324v29.758   c0,16.436,13.372,29.807,29.808,29.807h9.837c2.511,7.895,5.7,15.588,9.515,22.957l-6.96,6.959   c-11.623,11.623-11.623,30.533,0,42.158l21.041,21.039c5.632,5.631,13.118,8.732,21.079,8.732s15.447-3.102,21.077-8.732   l6.96-6.959c7.366,3.815,15.061,7.002,22.957,9.514v9.838c0,16.436,13.372,29.809,29.808,29.809h25.809   c-2.388-5.691-3.644-11.852-3.645-18.209c-0.002-12.572,4.892-24.391,13.781-33.279L286.244,249.537z M180,286.201   c-44.112,0-80-35.887-80-79.998c0-44.113,35.888-80.002,80-80.002s80,35.889,80,80.002C260,250.314,224.112,286.201,180,286.201z",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 39,
      columnNumber: 7
    }
  }), wp.element.createElement("path", {
    d: "M425.267,218.734l-0.319-0.32c-0.939-0.941-2.189-1.428-3.541-1.469c-1.326,0-2.598,0.525-3.536,1.465l-21.596,21.596   c-3.304,3.305-7.699,5.125-12.375,5.125c-4.676,0-9.072-1.82-12.379-5.129c-3.307-3.305-5.128-7.701-5.128-12.377   c0.001-4.676,1.821-9.072,5.126-12.377l21.596-21.596c0.939-0.939,1.465-2.213,1.464-3.539c-0.001-1.328-0.53-2.6-1.47-3.537   l-0.314-0.313c-3.605-3.605-8.399-5.592-13.499-5.592c-1.665,0-3.325,0.219-4.936,0.65l-44.348,11.885   c-6.568,1.76-11.741,6.932-13.498,13.496c-0.011,0.041-0.021,0.08-0.031,0.121l-11.817,49.063l-87.667,87.666   c-6.528,6.527-10.122,15.207-10.121,24.44c0.002,9.232,3.598,17.91,10.126,24.439l2.088,2.088   c6.528,6.529,15.209,10.125,24.443,10.125h0c9.231,0,17.909-3.594,24.437-10.121l87.667-87.666l49.061-11.816   c0.041-0.01,0.082-0.022,0.122-0.031c6.563-1.758,11.735-6.928,13.497-13.496l11.883-44.352   C431.959,230.598,430.066,223.535,425.267,218.734z M257.26,368.406c-1.888,1.889-4.399,2.93-7.071,2.93   c-2.671,0-5.183-1.041-7.072-2.932c-1.887-1.885-2.928-4.397-2.928-7.068c-0.001-2.672,1.041-5.185,2.931-7.072   c1.886-1.887,4.398-2.928,7.069-2.928c2.672,0,5.184,1.041,7.072,2.93c1.887,1.885,2.928,4.396,2.928,7.068   C260.189,364.006,259.148,366.518,257.26,368.406z M316.194,305.935L274.82,347.31c-1.416,1.416-3.3,2.197-5.303,2.197   c-2.003,0-3.887-0.781-5.303-2.197c-1.417-1.416-2.197-3.299-2.197-5.303s0.78-3.887,2.197-5.303l41.374-41.375   c1.417-1.418,3.3-2.197,5.303-2.197s3.887,0.779,5.303,2.197c1.417,1.416,2.197,3.299,2.197,5.303S317.611,304.519,316.194,305.935   z",
    __self: undefined,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 40,
      columnNumber: 7
    }
  }))
};
/* harmony default export */ __webpack_exports__["default"] = (icons);

/***/ }),

/***/ "./src/Const/options.js":
/*!******************************!*\
  !*** ./src/Const/options.js ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

var options = {
  pxUnit: {
    value: "px",
    label: "px",
    "default": 0
  },
  perUnit: {
    value: "%",
    label: "%",
    "default": 0
  },
  emUnit: {
    value: "em",
    label: "em",
    "default": 0
  },
  remUnit: {
    value: "rem",
    label: "rem",
    "default": 0
  },
  vwUnit: {
    value: "vw",
    label: "vw",
    "default": 0
  },
  vhUnit: {
    value: "vh",
    label: "vh",
    "default": 0
  },
  generalStyleTabs: [{
    name: "general",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("General", "panorama-block")
  }, {
    name: "style",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Style", "panorama-block")
  }]
};
/* harmony default export */ __webpack_exports__["default"] = (options);

/***/ }),

/***/ "./src/settings.js":
/*!*************************!*\
  !*** ./src/settings.js ***!
  \*************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _Components_Title__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Components/Title */ "../Components/Title.js");
/* harmony import */ var _Components_BColor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Components/BColor */ "../Components/BColor.js");
/* harmony import */ var _Components_BtnGroup__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Components/BtnGroup */ "../Components/BtnGroup.js");
/* harmony import */ var _Const_options__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Const/options */ "./src/Const/options.js");
/* harmony import */ var _Const_icons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Const/icons */ "./src/Const/icons.js");
var _jsxFileName = "F:\\Ampps\\www\\srabon\\wp-content\\plugins\\panorama-block\\src\\settings.js",
    _this = undefined;




 // Components





var fontWeights = _Const_options__WEBPACK_IMPORTED_MODULE_7__["default"].fontWeights,
    pxUnit = _Const_options__WEBPACK_IMPORTED_MODULE_7__["default"].pxUnit,
    perUnit = _Const_options__WEBPACK_IMPORTED_MODULE_7__["default"].perUnit,
    emUnit = _Const_options__WEBPACK_IMPORTED_MODULE_7__["default"].emUnit,
    remUnit = _Const_options__WEBPACK_IMPORTED_MODULE_7__["default"].remUnit,
    generalStyleTabs = _Const_options__WEBPACK_IMPORTED_MODULE_7__["default"].generalStyleTabs;


var Settings = function Settings(_ref) {
  var attributes = _ref.attributes,
      setAttributes = _ref.setAttributes;
  var panoType = attributes.panoType,
      panoImage = attributes.panoImage,
      panoVideo = attributes.panoVideo,
      width = attributes.width,
      height = attributes.height,
      autoRotate = attributes.autoRotate,
      rotateSpeed = attributes.rotateSpeed,
      hideControl = attributes.hideControl,
      autoPlay = attributes.autoPlay,
      videoMute = attributes.videoMute,
      videoLoop = attributes.videoLoop,
      alignment = attributes.alignment;

  var onImageSelect = function onImageSelect(_ref2) {
    var id = _ref2.id,
        url = _ref2.url,
        alt = _ref2.alt,
        title = _ref2.title;
    return setAttributes({
      panoImage: {
        id: id,
        url: url,
        alt: alt,
        title: title
      }
    });
  };

  var onVideoSelect = function onVideoSelect(_ref3) {
    var id = _ref3.id,
        url = _ref3.url,
        title = _ref3.title;
    return setAttributes({
      panoVideo: {
        id: id,
        url: url,
        title: title
      }
    });
  };

  return wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.InspectorControls, {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 56,
      columnNumber: 7
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelBody, {
    className: "bPlPanelBody",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama Settings", "panorama-block"),
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 57,
      columnNumber: 9
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 61,
      columnNumber: 11
    }
  }, wp.element.createElement(_Components_Title__WEBPACK_IMPORTED_MODULE_4__["default"], {
    mt: "0",
    mb: 0,
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 62,
      columnNumber: 13
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama Type:", "panorama-block")), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.SelectControl, {
    value: panoType,
    options: [{
      label: "Image",
      value: "image"
    }, {
      label: "Video",
      value: "video"
    }],
    onChange: function onChange(val) {
      return setAttributes({
        panoType: val
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 65,
      columnNumber: 13
    }
  })), wp.element.createElement(_Components_Title__WEBPACK_IMPORTED_MODULE_4__["default"], {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 75,
      columnNumber: 11
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama Source:", "panorama-block")), wp.element.createElement("div", {
    className: "editImageHolder",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 76,
      columnNumber: 11
    }
  }, wp.element.createElement("div", {
    className: "mediaControl",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 77,
      columnNumber: 13
    }
  }, wp.element.createElement(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.MediaUpload, {
    allowedTypes: [panoType],
    value: "video" === panoType ? panoVideo === null || panoVideo === void 0 ? void 0 : panoVideo.id : panoImage === null || panoImage === void 0 ? void 0 : panoImage.id,
    onSelect: "video" === panoType ? onVideoSelect : onImageSelect,
    render: function render(_ref4) {
      var open = _ref4.open;
      return "video" === panoType && !panoVideo.url || "image" === panoType && !panoImage.url ? wp.element.createElement("div", {
        className: "btnControl",
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 85,
          columnNumber: 21
        }
      }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
        icon: "upload",
        onClick: open,
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 86,
          columnNumber: 23
        }
      }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Upload", "bplugins"))) : wp.element.createElement("div", {
        className: "btnControl",
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 91,
          columnNumber: 21
        }
      }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
        icon: "controls-repeat",
        onClick: open,
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 92,
          columnNumber: 23
        }
      }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Replace", "bplugins")), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.Button, {
        icon: "exit",
        onClick: function onClick() {
          return "video" === panoType ? setAttributes({
            panoVideo: {}
          }) : setAttributes({
            panoImage: {}
          });
        },
        className: "btnRed",
        __self: _this,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 95,
          columnNumber: 23
        }
      }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Remove", "bplugins")));
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 78,
      columnNumber: 15
    }
  })), "video" === panoType ? wp.element.createElement("video", {
    src: panoVideo === null || panoVideo === void 0 ? void 0 : panoVideo.url,
    controls: true,
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 112,
      columnNumber: 15
    }
  }) : wp.element.createElement("img", {
    src: panoImage === null || panoImage === void 0 ? void 0 : panoImage.url,
    alt: (panoImage === null || panoImage === void 0 ? void 0 : panoImage.alt) || (panoImage === null || panoImage === void 0 ? void 0 : panoImage.title),
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 114,
      columnNumber: 15
    }
  })), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 121,
      columnNumber: 11
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Width:", "panorama-block"),
    labelPosition: "left",
    value: width,
    onChange: function onChange(val) {
      return setAttributes({
        width: val
      });
    },
    units: [pxUnit, perUnit],
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 122,
      columnNumber: 13
    }
  })), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 131,
      columnNumber: 11
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.__experimentalUnitControl, {
    className: "mt20",
    label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("height:", "panorama-block"),
    labelPosition: "left",
    value: height,
    onChange: function onChange(val) {
      return setAttributes({
        height: val
      });
    },
    units: [pxUnit, perUnit],
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 132,
      columnNumber: 13
    }
  })), "video" === panoType && wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 144,
      columnNumber: 15
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    label: "Auto Play",
    checked: autoPlay,
    onChange: function onChange(val) {
      return setAttributes({
        autoPlay: val
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 145,
      columnNumber: 17
    }
  })), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 151,
      columnNumber: 15
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    label: "Video Mute",
    checked: videoMute,
    onChange: function onChange(val) {
      return setAttributes({
        videoMute: val
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 152,
      columnNumber: 17
    }
  })), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 158,
      columnNumber: 15
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    label: "Video Loop",
    checked: videoLoop,
    onChange: function onChange(val) {
      return setAttributes({
        videoLoop: val
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 159,
      columnNumber: 17
    }
  }))), "image" === panoType && wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 170,
      columnNumber: 15
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    label: "Auto Rotate",
    checked: autoRotate,
    onChange: function onChange(val) {
      return setAttributes({
        autoRotate: val
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 171,
      columnNumber: 17
    }
  })), true === autoRotate && wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(_Components_Title__WEBPACK_IMPORTED_MODULE_4__["default"], {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 179,
      columnNumber: 19
    }
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Auto Rotate Speed:", "panorama-block")), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.RangeControl, {
    value: rotateSpeed,
    onChange: function onChange(val) {
      return setAttributes({
        rotateSpeed: val
      });
    },
    min: -100,
    max: 100,
    step: 1,
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 180,
      columnNumber: 19
    }
  })), wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.PanelRow, {
    className: "mt20",
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 190,
      columnNumber: 15
    }
  }, wp.element.createElement(_wordpress_components__WEBPACK_IMPORTED_MODULE_3__.ToggleControl, {
    label: "Hide Control",
    checked: hideControl,
    onChange: function onChange(val) {
      return setAttributes({
        hideControl: val
      });
    },
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 191,
      columnNumber: 17
    }
  }))))), wp.element.createElement(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.BlockControls, {
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 202,
      columnNumber: 7
    }
  }, wp.element.createElement(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_2__.AlignmentToolbar, {
    value: alignment,
    onChange: function onChange(val) {
      return setAttributes({
        alignment: val
      });
    },
    describedBy: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama Alignment"),
    alignmentControls: [{
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama in left", "panorama-block"),
      align: "left",
      icon: "align-left"
    }, {
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama in center", "panorama-block"),
      align: "center",
      icon: "align-center"
    }, {
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Panorama in right", "panorama-block"),
      align: "right",
      icon: "align-right"
    }],
    __self: _this,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 203,
      columnNumber: 9
    }
  })));
};

/* harmony default export */ __webpack_exports__["default"] = (Settings);

/***/ }),

/***/ "../Components/BColor.scss":
/*!*********************************!*\
  !*** ../Components/BColor.scss ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "../Components/Helper/style.scss":
/*!***************************************!*\
  !*** ../Components/Helper/style.scss ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/editor.scss":
/*!*************************!*\
  !*** ./src/editor.scss ***!
  \*************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "@wordpress/block-editor":
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
/***/ (function(module) {

module.exports = wp.blockEditor;

/***/ }),

/***/ "@wordpress/blocks":
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
/***/ (function(module) {

module.exports = wp.blocks;

/***/ }),

/***/ "@wordpress/components":
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
/***/ (function(module) {

module.exports = wp.components;

/***/ }),

/***/ "@wordpress/element":
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
/***/ (function(module) {

module.exports = wp.element;

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ (function(module) {

module.exports = wp.i18n;

/***/ }),

/***/ "./block.json":
/*!********************!*\
  !*** ./block.json ***!
  \********************/
/***/ (function(module) {

module.exports = JSON.parse('{"apiVersion":"1","name":"bpgb/panorama","title":"Panorama - Gutenberg Block","description":"Panoramic 360 Degree Views.","category":"widgets","keywords":["panorama","360 Degree","panoramic"],"textdomain":"panorama-block","attributes":{"align":{"type":"string","default":""},"cId":{"type":"string","default":""},"panoType":{"type":"string","default":"image"},"panoImage":{"type":"object","default":{"id":null,"url":"","alt":"","title":""}},"panoVideo":{"type":"object","default":{"id":null,"url":"","title":""}},"width":{"type":"string","default":"100%"},"height":{"type":"string","default":"320px"},"autoRotate":{"type":"boolean","default":true},"rotateSpeed":{"type":"number","default":2},"hideControl":{"type":"boolean","default":true},"autoPlay":{"type":"boolean","default":true},"videoMute":{"type":"boolean","default":true},"videoLoop":{"type":"boolean","default":true},"alignment":{"type":"string","default":"center"}},"supports":{"align":["wide","full"],"html":false},"example":{"attributes":{"preview":true}},"editorScript":"file:./dist/editor.js","style":"file:./dist/style.css"}');

/***/ })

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
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	!function() {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = function(module) {
/******/ 			var getter = module && module.__esModule ?
/******/ 				function() { return module['default']; } :
/******/ 				function() { return module; };
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	!function() {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = function(exports, definition) {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	!function() {
/******/ 		__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	!function() {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = function(exports) {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	}();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
!function() {
/*!***********************!*\
  !*** ./src/editor.js ***!
  \***********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./editor.scss */ "./src/editor.scss");
/* harmony import */ var _Const_icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Const/icons */ "./src/Const/icons.js");
/* harmony import */ var _settings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./settings */ "./src/settings.js");
/* harmony import */ var _block_json__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../block.json */ "./block.json");
var _jsxFileName = "F:\\Ampps\\www\\srabon\\wp-content\\plugins\\panorama-block\\src\\editor.js",
    _this = undefined;




var $ = jQuery; // Import Files

 // Icons


var icon = _Const_icons__WEBPACK_IMPORTED_MODULE_4__["default"].timeline; // Settings data

 // Metadata


var name = _block_json__WEBPACK_IMPORTED_MODULE_6__.name,
    title = _block_json__WEBPACK_IMPORTED_MODULE_6__.title,
    description = _block_json__WEBPACK_IMPORTED_MODULE_6__.description,
    category = _block_json__WEBPACK_IMPORTED_MODULE_6__.category,
    keywords = _block_json__WEBPACK_IMPORTED_MODULE_6__.keywords,
    supports = _block_json__WEBPACK_IMPORTED_MODULE_6__.supports,
    attributes = _block_json__WEBPACK_IMPORTED_MODULE_6__.attributes,
    example = _block_json__WEBPACK_IMPORTED_MODULE_6__.example;
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__.registerBlockType)(name, {
  title: title,
  description: description,
  icon: icon,
  category: category,
  keywords: keywords,
  supports: supports,
  attributes: attributes,
  example: example,
  // Build in Functions
  edit: function edit(props) {
    var className = props.className,
        attributes = props.attributes,
        setAttributes = props.setAttributes,
        clientId = props.clientId;
    var panoType = attributes.panoType,
        panoImage = attributes.panoImage,
        panoVideo = attributes.panoVideo,
        width = attributes.width,
        height = attributes.height,
        autoRotate = attributes.autoRotate,
        rotateSpeed = attributes.rotateSpeed,
        hideControl = attributes.hideControl,
        autoPlay = attributes.autoPlay,
        videoMute = attributes.videoMute,
        videoLoop = attributes.videoLoop,
        alignment = attributes.alignment;
    console.log(panoImage);
    (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
      clientId && setAttributes({
        cId: clientId
      });
    }, [clientId]); // Set & Update clientId to cId

    (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_2__.useEffect)(function () {
      var panoContainer = document.querySelector("#bpgb_panorama-".concat(clientId, " .bpgb_panorama"));
      panoContainer.innerHTML = ""; //Video options

      if (panoType === "video") {
        var videoeSource = panoVideo !== null && panoVideo !== void 0 && panoVideo.id ? panoVideo.url : [];
        var panoramaVideo = new PANOLENS.VideoPanorama(videoeSource, {
          autoplay: autoPlay,
          loop: videoLoop,
          muted: videoMute
        });
        var panoramaViewer = new PANOLENS.Viewer({
          container: panoContainer,
          controlBar: hideControl
        });
        panoramaViewer.add(panoramaVideo);
      } else {
        var imageSource = panoImage !== null && panoImage !== void 0 && panoImage.id ? panoImage.url : "";
        var panorama = new PANOLENS.ImagePanorama(imageSource);
        var viewer = new PANOLENS.Viewer({
          container: panoContainer,
          autoRotate: autoRotate,
          autoRotateSpeed: rotateSpeed,
          controlBar: hideControl
        });
        viewer.add(panorama);
      }
    }, [panoType, panoImage, panoVideo, width, height, autoRotate, rotateSpeed, hideControl, autoPlay, videoMute, videoLoop]);
    return wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(_settings__WEBPACK_IMPORTED_MODULE_5__["default"], {
      attributes: attributes,
      setAttributes: setAttributes,
      __self: _this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 109,
        columnNumber: 9
      }
    }), wp.element.createElement("div", {
      className: className,
      id: "bpgb_panorama-".concat(clientId),
      __self: _this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 111,
        columnNumber: 9
      }
    }, wp.element.createElement("style", {
      dangerouslySetInnerHTML: {
        __html: "\n              #bpgb_panorama-".concat(clientId, "{\n                text-align: ").concat(alignment, ";\n              }\n              #bpgb_panorama-").concat(clientId, " .bpgb_panorama{\n                width: ").concat(width, ";\n                height: ").concat(height, ";\n              }")
      },
      __self: _this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 112,
        columnNumber: 11
      }
    }), wp.element.createElement("div", {
      className: "bpgb_panorama",
      __self: _this,
      __source: {
        fileName: _jsxFileName,
        lineNumber: 124,
        columnNumber: 11
      }
    })));
  },
  save: function save() {
    return null;
  }
});
}();
/******/ })()
;
//# sourceMappingURL=editor.js.map