/*! Dragonfly | Apache-2.0；原作者与第三方许可见随附 licenses/dragonfly/NOTICE。 */
var c=r=>String(r??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),i=(r,e="")=>{let t=String(r??"").trim();if(!t)return e;try{let n=new URL(t,location.origin);return["http:","https:"].includes(n.protocol)?n.href:e}catch{return e}},o=/^data:image\/(?:png|jpe?g|gif|webp|avif|bmp|ico|x-icon);/i,p=(r,e="")=>{let t=String(r??"").trim();return t?o.test(t)?t:i(t,e):e};export{c as a,i as b,p as c};
//# sourceMappingURL=chunk-RLLPX32T.js.map
