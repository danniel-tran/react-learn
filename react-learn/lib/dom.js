"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _bitcoin = _interopRequireDefault(require("./pdfs/bitcoin.pdf"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
// import wallpaper from './images/pexels-maxime-francis.jpg'

var domHandler = function domHandler() {
  console.log(wallpaper);
  console.log(_bitcoin["default"]);
  document.body.style.backgroundImage = "url(".concat(wallpaper, ")");
  var link = document.createElement('a');
  link.href = _bitcoin["default"] + '#page=4';
  link.textContent = 'Bitcoin Whitepaper';
  document.body.appendChild(link);
};
var _default = exports["default"] = domHandler;