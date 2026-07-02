import{r as i}from"./index.DBy5LfQW.js";var v={exports:{}},f={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m;function y(){if(m)return f;m=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function o(l,a,s){var c=null;if(s!==void 0&&(c=""+s),a.key!==void 0&&(c=""+a.key),"key"in a){s={};for(var t in a)t!=="key"&&(s[t]=a[t])}else s=a;return a=s.ref,{$$typeof:r,type:l,key:c,ref:a!==void 0?a:null,props:s}}return f.Fragment=e,f.jsx=o,f.jsxs=o,f}var p;function w(){return p||(p=1,v.exports=y()),v.exports}var n=w();/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),R=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,o,l)=>l?l.toUpperCase():o.toLowerCase()),x=r=>{const e=R(r);return e.charAt(0).toUpperCase()+e.slice(1)},b=(...r)=>r.filter((e,o,l)=>!!e&&e.trim()!==""&&l.indexOf(e)===o).join(" ").trim(),E=r=>{for(const e in r)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=i.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:o=2,absoluteStrokeWidth:l,className:a="",children:s,iconNode:c,...t},u)=>i.createElement("svg",{ref:u,...g,width:e,height:e,stroke:r,strokeWidth:l?Number(o)*24/Number(e):o,className:b("lucide",a),...!s&&!E(t)&&{"aria-hidden":"true"},...t},[...c.map(([d,k])=>i.createElement(d,k)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=(r,e)=>{const o=i.forwardRef(({className:l,...a},s)=>i.createElement(N,{ref:s,iconNode:e,className:b(`lucide-${C(x(r))}`,`lucide-${r}`,l),...a}));return o.displayName=x(r),o};/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],A=j("menu",_);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],h=j("x",M);function $({items:r,pathname:e="/"}){const[o,l]=i.useState(!1),a=i.useRef(null),s=i.useRef(null),c=i.useId();return i.useEffect(()=>{if(!o)return;const t=document.body.style.overflow;document.body.style.overflow="hidden",a.current?.focus();function u(d){d.key==="Escape"&&l(!1)}return document.addEventListener("keydown",u),()=>{document.body.style.overflow=t,document.removeEventListener("keydown",u)}},[o]),i.useEffect(()=>{l(!1)},[e]),n.jsxs("div",{className:"md:hidden",children:[n.jsx("button",{type:"button","aria-expanded":o,"aria-controls":"mobile-menu-panel","aria-label":o?"Cerrar menu":"Abrir menu",className:"inline-flex items-center justify-center rounded-full border border-[var(--color-line)] bg-[color:var(--color-surface)] p-3 text-[color:var(--color-charcoal)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]",onClick:()=>l(t=>!t),children:o?n.jsx(h,{size:18,"aria-hidden":"true"}):n.jsx(A,{size:18,"aria-hidden":"true"})}),o?n.jsx("div",{className:"fixed inset-0 z-50 bg-[color:rgba(30,27,24,0.35)] backdrop-blur-sm",onClick:()=>l(!1),children:n.jsxs("div",{id:"mobile-menu-panel",ref:s,role:"dialog","aria-modal":"true","aria-labelledby":c,className:"ml-auto flex h-full w-[min(22rem,86vw)] flex-col border-l border-[var(--color-line)] bg-[color:var(--color-bone)] p-6",onClick:t=>t.stopPropagation(),children:[n.jsxs("div",{className:"flex items-center justify-between gap-4",children:[n.jsx("p",{id:c,className:"font-[var(--font-display)] text-2xl text-[color:var(--color-charcoal)]",children:"Menu"}),n.jsx("button",{type:"button","aria-label":"Cerrar menu",className:"inline-flex items-center justify-center rounded-full border border-[var(--color-line)] bg-[color:var(--color-surface)] p-3 text-[color:var(--color-charcoal)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]",onClick:()=>l(!1),children:n.jsx(h,{size:18,"aria-hidden":"true"})})]}),n.jsx("nav",{"aria-label":"Navegacion movil",className:"mt-8",children:n.jsx("ul",{className:"space-y-3",children:r.map((t,u)=>{const d=e===t.href;return n.jsx("li",{children:n.jsxs("a",{ref:u===0?a:null,href:t.href,"aria-current":d?"page":void 0,className:`flex items-center justify-between rounded-2xl border px-4 py-4 text-sm uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)] ${d?"border-[var(--color-charcoal)] bg-[color:var(--color-surface)] text-[color:var(--color-charcoal)]":"border-[var(--color-line)] bg-transparent text-[color:var(--color-stone)] hover:text-[color:var(--color-charcoal)]"}`,children:[n.jsx("span",{children:t.label}),n.jsx("span",{"aria-hidden":"true",children:"/"})]})},t.href)})})})]})}):null]})}export{$ as default};
