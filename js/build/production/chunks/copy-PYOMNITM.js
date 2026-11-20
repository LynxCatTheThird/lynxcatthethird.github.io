/*! Dragonfly | Apache-2.0；原作者与第三方许可见随附 licenses/dragonfly/NOTICE。 */
var u=()=>{dragonfly.addAppEventListener(document,"copy",o=>{let c=window.getSelection();if(o.defaultPrevented||!o.clipboardData||!c?.rangeCount||c.isCollapsed||o.target.closest?.('input, textarea, [contenteditable]:not([contenteditable="false"])'))return;let s=c.toString(),a;if(GLOBAL_CONFIG.copy.tex){let e=c.getRangeAt(0).cloneRange(),p=t=>(t.nodeType===1?t:t.parentElement)?.closest(".katex-display, .katex"),r=p(e.startContainer),l=p(e.endContainer);r&&e.setStartBefore(r.closest(".katex-display")||r),l&&e.setEndAfter(l.closest(".katex-display")||l);let n=document.createElement("div");n.append(e.cloneContents());let i=[...n.querySelectorAll(".katex")].filter(t=>t.querySelector('annotation[encoding="application/x-tex"]'));i.length&&(a=n.innerHTML,i.forEach(t=>{let f=t.closest(".katex-display")?"$$":"$";t.replaceWith(f+t.querySelector('annotation[encoding="application/x-tex"]').textContent+f)}),s=n.textContent)}let d=GLOBAL_CONFIG.copyright;if(!(!d&&a===void 0)){if(d&&s.length>d.limitCount){let{author:e,link:p,source:r,info:l}=d.languages,n=`


${e}
${p}${location.href}
${r}
${l}`;if(s+=n,a!==void 0){let i=document.createElement("div");i.style.whiteSpace="pre-wrap",i.textContent=n,a+=i.outerHTML}}o.clipboardData.setData("text/plain",s),a!==void 0&&o.clipboardData.setData("text/html",a),o.preventDefault()}})};export{u as addCopyHandler};
//# sourceMappingURL=copy-PYOMNITM.js.map
