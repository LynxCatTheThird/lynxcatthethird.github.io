/*! Dragonfly | Apache-2.0；原作者与第三方许可见随附 licenses/dragonfly/NOTICE。 */
var l=t=>{GLOBAL_CONFIG.isPhotoFigcaption&&t.querySelectorAll("img").forEach(e=>{if(e.nextElementSibling?.classList.contains("img-alt"))return;let o=e.title||e.alt;if(!o)return;let n=document.createElement("div");n.className="img-alt text-center",n.textContent=o,e.insertAdjacentElement("afterend",n)})},i=t=>{dragonfly.loadLightbox(t.querySelectorAll("img:not(.no-lightbox)"))},a=t=>{l(t),i(t)};export{a as mountMedia};
//# sourceMappingURL=media-7NDLWBUH.js.map
