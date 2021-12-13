/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/style.scss":
/*!************************!*\
  !*** ./src/style.scss ***!
  \************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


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
  !*** ./src/script.js ***!
  \***********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "./src/style.scss");

var panoContainer = document.querySelectorAll(".wp-block-bpgb-panorama");
Object.values(panoContainer).map(function (pano) {
  var panoEl = document.getElementById(pano.id);
  var attributes = JSON.parse(panoEl.dataset.panorama);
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
      videoLoop = attributes.videoLoop; //Video options

  if (panoType === "video") {
    var videoeSource = panoVideo !== null && panoVideo !== void 0 && panoVideo.id ? panoVideo.url : "";
    var panoramaVideo = new PANOLENS.VideoPanorama(videoeSource, {
      autoplay: autoPlay,
      loop: videoLoop,
      muted: videoMute
    });
    var panoramaViewer = new PANOLENS.Viewer({
      container: panoEl,
      controlBar: hideControl
    });
    panoramaViewer.add(panoramaVideo);
  } else {
    var imageSource = panoImage !== null && panoImage !== void 0 && panoImage.id ? panoImage.url : [];
    var panorama = new PANOLENS.ImagePanorama(imageSource);
    var viewer = new PANOLENS.Viewer({
      container: panoEl,
      autoRotate: autoRotate,
      autoRotateSpeed: rotateSpeed,
      controlBar: hideControl
    });
    viewer.add(panorama);
  }
});
}();
/******/ })()
;
//# sourceMappingURL=script.js.map