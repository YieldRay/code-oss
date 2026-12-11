function Q(t,e){let i=Math.pow(10,e);return Math.round(t*i)/i}var C=class{_rgbaBrand=void 0;r;g;b;a;constructor(e,i,s,n=1){this.r=Math.min(255,Math.max(0,e))|0,this.g=Math.min(255,Math.max(0,i))|0,this.b=Math.min(255,Math.max(0,s))|0,this.a=Q(Math.max(Math.min(1,n),0),3)}},b=class{rgba;constructor(e){this.rgba=e}};(e=>{let t;(s=>{let i;(r=>{function n(a){return a.rgba.a===1?`rgb(${a.rgba.r}, ${a.rgba.g}, ${a.rgba.b})`:e.Format.CSS.formatRGBA(a)}r.formatRGB=n;function o(a){return`rgba(${a.rgba.r}, ${a.rgba.g}, ${a.rgba.b}, ${+a.rgba.a.toFixed(2)})`}r.formatRGBA=o})(i=s.CSS||={})})(t=e.Format||={})})(b||={});var M=[],N={"terminal.ansiBlack":{index:0},"terminal.ansiRed":{index:1},"terminal.ansiGreen":{index:2},"terminal.ansiYellow":{index:3},"terminal.ansiBlue":{index:4},"terminal.ansiMagenta":{index:5},"terminal.ansiCyan":{index:6},"terminal.ansiWhite":{index:7},"terminal.ansiBrightBlack":{index:8},"terminal.ansiBrightRed":{index:9},"terminal.ansiBrightGreen":{index:10},"terminal.ansiBrightYellow":{index:11},"terminal.ansiBrightBlue":{index:12},"terminal.ansiBrightMagenta":{index:13},"terminal.ansiBrightCyan":{index:14},"terminal.ansiBrightWhite":{index:15}};for(let t in N){let e=N[t],i=t.substring(13);M[e.index]={colorName:i,colorValue:"var(--vscode-"+t.replace(".","-")+")"}}var v=typeof window<"u"?window.trustedTypes?.createPolicy("notebookRenderer",{createHTML:t=>t,createScript:t=>t}):void 0;var j="\\u0000-\\u0020\\u007f-\\u009f",ee=new RegExp("(?:[a-zA-Z][a-zA-Z0-9+.-]{2,}:\\/\\/|data:|www\\.)[^\\s"+j+'"]{2,}[^\\s'+j+`"')}\\],:;.!?]`,"ug"),te=/(?<=^|\s)(?:[a-zA-Z]:(?:(?:\\|\/)[\w\.-]*)+)/,ne=/(?<=^|\s)(?:(?:\~|\.)(?:(?:\\|\/)[\w\.-]*)+)/,ie=new RegExp(`(${te.source}|${ne.source})`),re=/(?<=^|\s)((?:\~|\.)?(?:\/[\w\.-]*)+)/,oe=/(?:\:([\d]+))?(?:\:([\d]+))?/,ae=typeof navigator<"u"?navigator.userAgent&&navigator.userAgent.indexOf("Windows")>=0:!1,se=new RegExp(`${ae?ie.source:re.source}${oe.source}`,"g"),le=/<a\s+(?:[^>]*?\s+)?href=(["'])(.*?)\1[^>]*?>.*?<\/a>/gi,ce=2e3,O=class t{static injectedHtmlCreator;shouldGenerateHtml(e){return e&&(!!t.injectedHtmlCreator||!!v)}createHtml(e){return t.injectedHtmlCreator?t.injectedHtmlCreator(e):v?.createHTML(e).toString()}linkify(e,i,s){if(s){let o=e.split(`
`);for(let c=0;c<o.length-1;c++)o[c]=o[c]+`
`;o[o.length-1]||o.pop();let r=o.map(c=>this.linkify(c,i,!1));if(r.length===1)return r[0];let a=document.createElement("span");return r.forEach(c=>a.appendChild(c)),a}let n=document.createElement("span");for(let o of this.detectLinks(e,!!i.trustHtml,i.linkifyFilePaths))try{let r=null;switch(o.kind){case"text":n.appendChild(document.createTextNode(o.value));break;case"web":case"path":n.appendChild(this.createWebLink(o.value));break;case"html":r=document.createElement("span"),r.innerHTML=this.createHtml(o.value),n.appendChild(r);break}}catch{n.appendChild(document.createTextNode(o.value))}return n}createWebLink(e){let i=this.createLink(e);return i.href=e,i}createLink(e){let i=document.createElement("a");return i.textContent=e,i}detectLinks(e,i,s){if(e.length>ce)return[{kind:"text",value:e,captures:[]}];let n=[],o=[],r=[];this.shouldGenerateHtml(i)&&(n.push(le),o.push("html")),n.push(ee),o.push("web"),s&&(n.push(se),o.push("path"));let a=(c,d)=>{if(d>=n.length){r.push({value:c,kind:"text",captures:[]});return}let p=n[d],m=0,h;for(p.lastIndex=0;(h=p.exec(c))!==null;){let k=c.substring(m,h.index);k&&a(k,d+1);let L=h[0];r.push({value:L,kind:o[d],captures:h.slice(1)}),m=h.index+L.length}let x=c.substring(m);x&&a(x,d+1)};return a(e,0),r}},de=new O;function I(t,e,i){return de.linkify(t,e,i)}function E(t,e){let i=document.createElement("span"),s=t.length,n=[],o,r,a,c=!1,d=0,p="";for(;d<s;){let u=!1;if(t.charCodeAt(d)===27&&t.charAt(d+1)==="["){let g=d;d+=2;let l="";for(;d<s;){let f=t.charAt(d);if(l+=f,d++,f.match(/^[ABCDHIJKfhmpsu]$/)){u=!0;break}}if(u){if(J(i,p,e,n,o,r,a),p="",l.match(/^(?:[34][0-8]|9[0-7]|10[0-7]|[0-9]|2[1-5,7-9]|[34]9|5[8,9]|1[0-9])(?:;[349][0-7]|10[0-7]|[013]|[245]|[34]9)?(?:;[012]?[0-9]?[0-9])*;?m$/)){let f=l.slice(0,-1).split(";").filter(w=>w!=="").map(w=>parseInt(w,10));if(f[0]===38||f[0]===48||f[0]===58){let w=f[0]===38?"foreground":f[0]===48?"background":"underline";f[1]===5?L(f,w):f[1]===2&&k(f,w)}else x(f)}}else d=g}u===!1&&(p+=t.charAt(d),d++)}return p&&J(i,p,e,n,o,r,a),i;function m(u,g){u==="foreground"?o=g:u==="background"?r=g:u==="underline"&&(a=g),n=n.filter(l=>l!==`code-${u}-colored`),g!==void 0&&n.push(`code-${u}-colored`)}function h(){let u=o;m("foreground",r),m("background",u)}function x(u){for(let g of u)switch(g){case 0:{n=[],o=void 0,r=void 0;break}case 1:{n=n.filter(l=>l!=="code-bold"),n.push("code-bold");break}case 2:{n=n.filter(l=>l!=="code-dim"),n.push("code-dim");break}case 3:{n=n.filter(l=>l!=="code-italic"),n.push("code-italic");break}case 4:{n=n.filter(l=>l!=="code-underline"&&l!=="code-double-underline"),n.push("code-underline");break}case 5:{n=n.filter(l=>l!=="code-blink"),n.push("code-blink");break}case 6:{n=n.filter(l=>l!=="code-rapid-blink"),n.push("code-rapid-blink");break}case 7:{c||(c=!0,h());break}case 8:{n=n.filter(l=>l!=="code-hidden"),n.push("code-hidden");break}case 9:{n=n.filter(l=>l!=="code-strike-through"),n.push("code-strike-through");break}case 10:{n=n.filter(l=>!l.startsWith("code-font"));break}case 11:case 12:case 13:case 14:case 15:case 16:case 17:case 18:case 19:case 20:{n=n.filter(l=>!l.startsWith("code-font")),n.push(`code-font-${g-10}`);break}case 21:{n=n.filter(l=>l!=="code-underline"&&l!=="code-double-underline"),n.push("code-double-underline");break}case 22:{n=n.filter(l=>l!=="code-bold"&&l!=="code-dim");break}case 23:{n=n.filter(l=>l!=="code-italic"&&l!=="code-font-10");break}case 24:{n=n.filter(l=>l!=="code-underline"&&l!=="code-double-underline");break}case 25:{n=n.filter(l=>l!=="code-blink"&&l!=="code-rapid-blink");break}case 27:{c&&(c=!1,h());break}case 28:{n=n.filter(l=>l!=="code-hidden");break}case 29:{n=n.filter(l=>l!=="code-strike-through");break}case 53:{n=n.filter(l=>l!=="code-overline"),n.push("code-overline");break}case 55:{n=n.filter(l=>l!=="code-overline");break}case 39:{m("foreground",void 0);break}case 49:{m("background",void 0);break}case 59:{m("underline",void 0);break}case 73:{n=n.filter(l=>l!=="code-superscript"&&l!=="code-subscript"),n.push("code-superscript");break}case 74:{n=n.filter(l=>l!=="code-superscript"&&l!=="code-subscript"),n.push("code-subscript");break}case 75:{n=n.filter(l=>l!=="code-superscript"&&l!=="code-subscript");break}default:{_(g);break}}}function k(u,g){if(u.length>=5&&u[2]>=0&&u[2]<=255&&u[3]>=0&&u[3]<=255&&u[4]>=0&&u[4]<=255){let l=new C(u[2],u[3],u[4]);m(g,l)}}function L(u,g){let l=u[2],f=ue(l);if(f)m(g,f);else if(l>=0&&l<=15){if(g==="underline"){m(g,M[l].colorValue);return}l+=30,l>=38&&(l+=52),g==="background"&&(l+=10),_(l)}}function _(u){let g,l;u>=30&&u<=37?(l=u-30,g="foreground"):u>=90&&u<=97?(l=u-90+8,g="foreground"):u>=40&&u<=47?(l=u-40,g="background"):u>=100&&u<=107&&(l=u-100+8,g="background"),l!==void 0&&g&&m(g,M[l]?.colorValue)}}function J(t,e,i,s,n,o,r){if(!t||!e)return;let a=document.createElement("span");a.childElementCount===0&&(a=I(e,i,!0)),a.className=s.join(" "),n&&(a.style.color=typeof n=="string"?n:b.Format.CSS.formatRGB(new b(n))),o&&(a.style.backgroundColor=typeof o=="string"?o:b.Format.CSS.formatRGB(new b(o))),r&&(a.style.textDecorationColor=typeof r=="string"?r:b.Format.CSS.formatRGB(new b(r))),t.appendChild(a)}function ue(t){if(t%1===0)if(t>=16&&t<=231){t-=16;let e=t%6;t=(t-e)/6;let i=t%6;t=(t-i)/6;let s=t,n=255/5;return e=Math.round(e*n),i=Math.round(i*n),s=Math.round(s*n),new C(s,i,e)}else if(t>=232&&t<=255){t-=232;let e=Math.round(t/23*255);return new C(e,e,e)}else return}var R="scrollable",A=5e3,pe=8e3;function me(t){let e=document.createElement("div");e.classList.add("truncation-message");let i=document.createElement("span");i.textContent="Output is truncated. View as a ",e.appendChild(i);let s=document.createElement("a");s.textContent="scrollable element",s.href=`command:cellOutput.enableScrolling?${t}`,s.ariaLabel="enable scrollable output",e.appendChild(s);let n=document.createElement("span");n.textContent=" or open in a ",e.appendChild(n);let o=document.createElement("a");o.textContent="text editor",o.href=`command:workbench.action.openLargeOutput?${t}`,o.ariaLabel="open output in text editor",e.appendChild(o);let r=document.createElement("span");r.textContent=". Adjust cell output ",e.appendChild(r);let a=document.createElement("a");a.textContent="settings",a.href="command:workbench.action.openSettings?%5B%22%40tag%3AnotebookOutputLayout%22%5D",a.ariaLabel="notebook output settings",e.appendChild(a);let c=document.createElement("span");return c.textContent="...",e.appendChild(c),e}function ge(t){let e=document.createElement("div"),i=document.createElement("a");return i.textContent="...",i.href=`command:workbench.action.openLargeOutput?${t}`,i.ariaLabel="Open full output in text editor",i.title="Open full output in text editor",i.style.setProperty("text-decoration","none"),e.appendChild(i),e}function fe(t,e,i,s){let n=document.createElement("div");n.setAttribute("data-vscode-context",JSON.stringify({webviewSection:"text",outputId:t,preventDefaultContextMenuItems:!0}));let o=e.length;if(o<=i){let a=E(e.join(`
`),s);return n.appendChild(a),n}n.appendChild(E(e.slice(0,i-5).join(`
`),s));let r=document.createElement("div");return r.innerText="...",n.appendChild(r),n.appendChild(E(e.slice(o-5).join(`
`),s)),n.appendChild(me(t)),n}function be(t,e,i){let s=document.createElement("div");return s.setAttribute("data-vscode-context",JSON.stringify({webviewSection:"text",outputId:t,preventDefaultContextMenuItems:!0})),e.length>A&&s.appendChild(ge(t)),s.appendChild(E(e.slice(-1*A).join(`
`),i)),s}var H={};function he(t,e,i,s){H[e]||(H[e]=0);let n=i.split(/\r\n|\r|\n/g),o=n.length+H[e];return o>pe?!1:(t.appendChild(E(n.join(`
`),s)),H[e]=o,!0)}function S(t,e,i){let{linesLimit:s,error:n,scrollable:o,trustHtml:r,linkifyFilePaths:a}=i,c={linkifyFilePaths:a,trustHtml:r},d=e.split(/\r\n|\r|\n/g);H[t]=H[t]=Math.min(d.length,A);let p;return o?p=be(t,d,c):p=fe(t,d,s,c),p.setAttribute("output-item-id",t),n&&p.classList.add("error"),p}function $(t,e,i){let s=t.appendedText?.(),n={linkifyFilePaths:i.linkifyFilePaths,trustHtml:i.trustHtml};if(s&&i.scrollable&&he(e,t.id,s,n))return;let o=S(t.id,t.text(),i);for(e.replaceWith(o);o.nextSibling;)o.nextSibling.remove()}function q(t,e){let i;return i=t.replace(/\u001b\[4\dm/g,""),i=i.replace(/(?<=\u001b\[[\d;]*?);4\d(?=m)/g,""),i=i.replace(/\u001b\[38;.*?\d+m/g,"\x1B[39m"),i=i.replace(/(;32m[ ->]*?)(\d+)(.*)\n/g,(s,n,o,r)=>(r=r.replace(/\u001b\[3\d+m/g,"\x1B[39m"),`${n}${o}${r}
`)),ve(i)&&e?xe(i):{formattedStack:i}}var ke=/\u001b\[.+?m/g,D=/File\s+(?:\u001b\[.+?m)?(.+):(\d+)/,K=/(-+>(?:\u001b\[[\d;]*m|\s)*)(\d+)(.*)/,y=/^(?<prefix>(?:\u001b\[[\d;]*m|\s)*Cell(?:\u001b\[[\d;]*m|\s)*In(?:\u001b\[[\d;]*m|\s)*\[(?<executionCount>\d+)\](?:\u001b\[[\d;]*m|\s|,)+)(?<lineLabel>line (?<lineNumber>\d+))[^\n]*$/m,T=/(?<prefix>Input\s+?(?:\u001b\[.+?m)(?<cellLabel>In\s*\[(?<executionCount>\d+)\]))(?<postfix>.*)/;function ve(t){return y.test(t)||T.test(t)||D.test(t)}function B(t){return t.replace(ke,"").trim()}function xe(t){let e=t.split(`
`),i,s="";for(let o in e){let r=e[o];if(D.test(r)){let a=e[o].match(D);i={kind:"file",path:B(a[1])};continue}else if(y.test(r)){i={kind:"cell",path:B(r.replace(y,"vscode-notebook-cell:?execution_count=$<executionCount>"))};let a=r.replace(y,`<a href='${i.path}&line=$<lineNumber>'>line $<lineNumber></a>`);e[o]=r.replace(y,`$<prefix>${a}`),s=s||a;continue}else if(T.test(r)){i={kind:"cell",path:B(r.replace(T,"vscode-notebook-cell:?execution_count=$<executionCount>"))};let a=r.replace(T,`<a href='${i.path}'>$<cellLabel></a>`);e[o]=r.replace(T,`Input ${a}$<postfix>`);continue}else if(!i||r.trim()===""){i=void 0;continue}else if(K.test(r)){e[o]=r.replace(K,(a,c,d,p)=>i?.kind==="file"?`${c}<a href='${i?.path}:${d}'>${d}</a>${p}`:`${c}<a href='${i?.path}&line=${d}'>${d}</a>${p}`);continue}}let n=s;return{formattedStack:e.join(`
`),errorLocation:n}}function P(t){for(;t.firstChild;)t.firstChild.remove()}function Le(t,e){let i=new Blob([t.data()],{type:t.mime}),s=URL.createObjectURL(i),n={dispose:()=>{URL.revokeObjectURL(s)}};if(e.firstChild){let c=e.firstChild;if(c.firstChild&&c.firstChild.nodeName==="IMG"&&c.firstChild instanceof HTMLImageElement)return c.firstChild.src=s,n}let o=document.createElement("img");o.src=s;let r=Y(t);r&&(o.alt=r),o.setAttribute("data-vscode-context",JSON.stringify({webviewSection:"image",outputId:t.id,preventDefaultContextMenuItems:!0}));let a=document.createElement("div");return a.classList.add("display"),a.appendChild(o),e.appendChild(a),n}var we=["type","src","nonce","noModule","async"],Z=t=>{let e=Array.from(t.getElementsByTagName("script"));for(let i=0;i<e.length;i++){let s=e[i],n=document.createElement("script"),o=v?.createScript(s.innerText)??s.innerText;n.text=o;for(let r of we){let a=s[r]||s.getAttribute&&s.getAttribute(r);a&&n.setAttribute(r,a)}t.appendChild(n).parentNode.removeChild(n)}};function Y(t){let e=t.metadata;if(typeof e=="object"&&e&&typeof e.vscode_altText=="string")return e.vscode_altText}function Ce(t,e){if(t.mime.indexOf("svg")>-1){let i=e.querySelector("svg"),s=Y(t);if(i&&s){let n=document.createElement("title");n.innerText=s,i.prepend(n)}i&&(i.classList.add("output-image"),i.setAttribute("data-vscode-context",JSON.stringify({webviewSection:"image",outputId:t.id,preventDefaultContextMenuItems:!0})))}}async function Ee(t,e,i,s){P(e);let n=document.createElement("div"),o=t.text(),r=v?.createHTML(o)??o;n.innerHTML=r,Ce(t,n);for(let a of s)if(n=await a.postRender(t,n,i)??n,i.aborted)return;e.appendChild(n),Z(n)}async function He(t,e,i,s){let n=t.text();for(let c of s)if(n=await c.preEvaluate(t,e,n,i)??n,i.aborted)return;let o=document.createElement("script");o.type="module",o.textContent=n;let r=document.createElement("div"),a=v?.createHTML(o.outerHTML)??o.outerHTML;r.innerHTML=a,e.appendChild(r),Z(r)}function W(){let t=[];return{push:(...i)=>{t.push(...i)},dispose:()=>{t.forEach(i=>i.dispose())}}}function Se(t,e,i,s){let n=W();P(e);let o;try{o=JSON.parse(t.text())}catch(a){return console.log(a),n}let r=o.name&&o.message?`${o.name}: ${o.message}`:o.name||o.message;if(o.stack){let a=i.settings.minimalError&&!!r?.length;e.classList.add("traceback");let{formattedStack:c,errorLocation:d}=q(o.stack,s),p=!a&&F(t,i.settings),h={linesLimit:a?1e3:i.settings.lineLimit,scrollable:p,trustHtml:s,linkifyFilePaths:!1},x=S(t.id,c,h),k=document.createElement("div");k.appendChild(x),e.classList.toggle("word-wrap",i.settings.outputWordWrap),n.push(i.onDidChangeSettings(L=>{e.classList.toggle("word-wrap",L.outputWordWrap)})),a?ye(d,r,k,e):(k.classList.toggle("scrollable",p),e.appendChild(k),G(k,n))}else{let a=document.createElement("div");r&&(a.innerText=r,e.appendChild(a))}return e.classList.add("error"),n}function ye(t,e,i,s){let n=document.createElement("div"),o=document.createElement("div");o.classList.add("error-output-header"),t&&t.indexOf("<a")===0&&(o.innerHTML=t);let r=document.createElement("span");r.innerText=e,o.appendChild(r),n.appendChild(o);function a(p){let m=document.createElement("li");return m.appendChild(p),m.onmouseover=function(){m.classList.add("hover")},m.onmouseout=function(){m.classList.remove("hover")},m}let c=document.createElement("ul");c.classList.add("error-output-actions"),n.appendChild(c);let d=document.createElement("a");d.innerText="Show Details",d.href="#!",c.appendChild(a(d)),d.onclick=p=>{p.preventDefault();let m=i.style.display==="none";i.style.display=m?"":"none",d.innerText=m?"Hide Details":"Show Details"},n.appendChild(i),i.style.display="none",s.appendChild(n)}function Te(t){let e=t.parentElement,i,s=e?.previousSibling;for(;s;){let n=s.firstChild;if(!n||!n.classList.contains("output-stream"))break;i=n.firstChild,s=s?.previousSibling}return i}function z(t){let e=t.target;e.scrollTop===0?e.classList.remove("more-above"):e.classList.add("more-above")}function V(t){t.ctrlKey||t.shiftKey||(t.code==="ArrowDown"||t.code==="ArrowUp"||t.code==="End"||t.code==="Home"||t.code==="PageUp"||t.code==="PageDown")&&t.stopPropagation()}function G(t,e,i){if(t.classList.contains(R)){let s=t.scrollHeight>t.clientHeight;t.classList.toggle("scrollbar-visible",s),t.scrollTop=i!==void 0?i:t.scrollHeight,s&&(t.addEventListener("scroll",z),e.push({dispose:()=>t.removeEventListener("scroll",z)}),t.addEventListener("keydown",V),e.push({dispose:()=>t.removeEventListener("keydown",V)}))}}function Me(t){let e=t.querySelector("."+R);if(e&&e.scrollHeight-e.scrollTop-e.clientHeight>2)return e.scrollTop}function F(t,e){let i=t.metadata;return typeof i=="object"&&i&&typeof i.scrollable=="boolean"?i.scrollable:e.outputScrolling}function U(t,e,i,s){let n=W(),o=F(t,s.settings),r={linesLimit:s.settings.lineLimit,scrollable:o,trustHtml:!1,error:i,linkifyFilePaths:s.settings.linkifyFilePaths};e.classList.add("output-stream");let a=o?Me(e):void 0,c=Te(e);if(c){let d=c.querySelector(`[output-item-id="${t.id}"]`);if(d)$(t,d,r);else{let p=S(t.id,t.text(),r);c.appendChild(p)}c.classList.toggle("scrollbar-visible",c.scrollHeight>c.clientHeight),c.scrollTop=a!==void 0?a:c.scrollHeight}else{let d=e.querySelector(`[output-item-id="${t.id}"]`),p=d?.parentElement;if(d&&p)$(t,d,r);else{let m=S(t.id,t.text(),r);for(p=document.createElement("div"),p.appendChild(m);e.firstChild;)e.firstChild.remove();e.appendChild(p)}p.classList.toggle("scrollable",o),e.classList.toggle("word-wrap",s.settings.outputWordWrap),n.push(s.onDidChangeSettings(m=>{e.classList.toggle("word-wrap",m.outputWordWrap)})),G(p,n,a)}return n}function X(t,e,i){let s=W();P(e);let n=t.text(),o=F(t,i.settings),r={linesLimit:i.settings.lineLimit,scrollable:o,trustHtml:!1,linkifyFilePaths:i.settings.linkifyFilePaths},a=S(t.id,n,r),c=document.createElement("div");return c.classList.add("output-plaintext"),c.classList.toggle("word-wrap",i.settings.outputWordWrap),s.push(i.onDidChangeSettings(d=>{c.classList.toggle("word-wrap",d.outputWordWrap)})),c.classList.toggle("scrollable",o),c.appendChild(a),e.appendChild(c),G(c,s),s}var qe=t=>{let e=new Map,i=new Set,s=new Set,n=t,o=document.createElement("style");return o.textContent=`
	#container div.output.remove-padding {
		padding-left: 0;
		padding-right: 0;
	}
	.output-plaintext,
	.output-stream,
	.traceback {
		display: inline-block;
		width: 100%;
		line-height: var(--notebook-cell-output-line-height);
		font-family: var(--notebook-cell-output-font-family);
		font-size: var(--notebook-cell-output-font-size);
		user-select: text;
		-webkit-user-select: text;
		-ms-user-select: text;
		cursor: auto;
		word-wrap: break-word;
		/* text/stream output container should scroll but preserve newline character */
		white-space: pre;
	}
	/* When wordwrap turned on, force it to pre-wrap */
	#container div.output_container .word-wrap {
		white-space: pre-wrap;
	}
	#container div.output>div {
		padding-left: var(--notebook-output-node-left-padding);
		padding-right: var(--notebook-output-node-padding);
		box-sizing: border-box;
		border-width: 1px;
		border-style: solid;
		border-color: transparent;
	}
	#container div.output>div:focus {
		outline: 0;
		border-color: var(--theme-input-focus-border-color);
	}
	#container div.output .scrollable {
		overflow-y: auto;
		max-height: var(--notebook-cell-output-max-height);
		padding-left: 0;
		padding-right: 0;
	}
	#container div.output .scrollable.scrollbar-visible {
		border-color: var(--vscode-editorWidget-border);
	}
	#container div.output .scrollable.scrollbar-visible:focus {
		border-color: var(--theme-input-focus-border-color);
	}
	#container div.truncation-message {
		font-style: italic;
		font-family: var(--theme-font-family);
		padding-top: 4px;
	}
	#container div.output .scrollable > div {
		padding-left: var(--notebook-output-node-left-padding);
		padding-right: var(--notebook-output-node-padding);
		box-sizing: border-box;
	}
	#container div.output .scrollable div {
		cursor: text;
	}
	#container div.output .scrollable div a {
		cursor: pointer;
	}
	#container div.output .scrollable.more-above {
		box-shadow: var(--vscode-scrollbar-shadow) 0 6px 6px -6px inset
	}
	.output-plaintext .code-bold,
	.output-stream .code-bold,
	.traceback .code-bold {
		font-weight: bold;
	}
	.output-plaintext .code-italic,
	.output-stream .code-italic,
	.traceback .code-italic {
		font-style: italic;
	}
	.output-plaintext .code-strike-through,
	.output-stream .code-strike-through,
	.traceback .code-strike-through {
		text-decoration: line-through;
	}
	.output-plaintext .code-underline,
	.output-stream .code-underline,
	.traceback .code-underline {
		text-decoration: underline;
	}
	#container ul.error-output-actions {
		margin: 0px;
		padding: 6px 0px 0px 6px;
		padding-inline-start: 0px;
	}
	#container .error-output-actions li {
		padding: 0px 4px 0px 4px;
		border-radius: 5px;
		height: 20px;
		display: inline-flex;
		cursor: pointer;
		border: solid 1px var(--vscode-notebook-cellToolbarSeparator);
	}
	#container .error-output-actions li.hover {
		background-color: var(--vscode-toolbar-hoverBackground);
	}
	#container .error-output-actions li:focus-within {
		border-color: var(--theme-input-focus-border-color);
	}
	#container .error-output-actions a:focus {
		outline: 0;
	}
	#container .error-output-actions li a {
		color: var(--vscode-foreground);
		text-decoration: none;
	}
	#container .error-output-header a {
		padding-right: 12px;
	}
	`,document.body.appendChild(o),{renderOutputItem:async(r,a,c)=>{switch(a.classList.add("remove-padding"),r.mime){case"text/html":case"image/svg+xml":{if(!t.workspace.isTrusted)return;await Ee(r,a,c,i);break}case"application/javascript":{if(!t.workspace.isTrusted)return;He(r,a,c,s);break}case"image/gif":case"image/png":case"image/jpeg":case"image/git":{e.get(r.id)?.dispose();let d=Le(r,a);e.set(r.id,d)}break;case"application/vnd.code.notebook.error":{e.get(r.id)?.dispose();let d=Se(r,a,n,t.workspace.isTrusted);e.set(r.id,d)}break;case"application/vnd.code.notebook.stdout":case"application/x.notebook.stdout":case"application/x.notebook.stream":{e.get(r.id)?.dispose();let d=U(r,a,!1,n);e.set(r.id,d)}break;case"application/vnd.code.notebook.stderr":case"application/x.notebook.stderr":{e.get(r.id)?.dispose();let d=U(r,a,!0,n);e.set(r.id,d)}break;case"text/plain":{e.get(r.id)?.dispose();let d=X(r,a,n);e.set(r.id,d)}break;default:if(r.mime.indexOf("text/")>-1){e.get(r.id)?.dispose();let d=X(r,a,n);e.set(r.id,d)}break}a.querySelector("div")&&(a.querySelector("div").tabIndex=0)},disposeOutputItem:r=>{r?e.get(r)?.dispose():e.forEach(a=>a.dispose())},experimental_registerHtmlRenderingHook:r=>(i.add(r),{dispose:()=>{i.delete(r)}}),experimental_registerJavaScriptRenderingHook:r=>(s.add(r),{dispose:()=>{s.delete(r)}})}};export{qe as activate};
