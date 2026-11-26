const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Preview-BoIqRX7V.js","./vendor-CeHftxGE.js"])))=>i.map(i=>d[i]);
var a2=Object.defineProperty;var i2=(n,r,i)=>r in n?a2(n,r,{enumerable:!0,configurable:!0,writable:!0,value:i}):n[r]=i;var kt=(n,r,i)=>i2(n,typeof r!="symbol"?r+"":r,i);import{r as nr,a as D0,b as M,j as f,R as I0,g as hs,c as ze,m as Sn,M as Mn,W as r2,L as aa,H as ec,F as ip,S as Zr,A as gs,X as Ti,C as os,Z as tc,d as o2,e as s2,f as jv,h as l2,i as rp,k as B0,l as L0,n as op,Y as nc,o as c2,p as u2,q as d2,s as Wi,t as Xr,u as Qr,P as U0,T as f2,E as p2,v as m2,w as ac,x as Nv,y as Rv,z as h2,B as g2,D as Ov,G as ss,I as Ji,J as zv,K as Hd,V as ki,N as v2,O as b2,Q as x2,U as y2,_ as w2,$ as Mv,a0 as P0,a1 as E2,a2 as Dv,a3 as Wl,a4 as S2,a5 as zf,a6 as Iv,a7 as k2,a8 as T2,a9 as _2,aa as A2,ab as Bv,ac as Lv,ad as C2,ae as q0,af as j2,ag as N2}from"./vendor-CeHftxGE.js";import{_ as R2,C as O2,r as Uv,S as z2,a as M2,F as D2,g as I2,b as B2,c as L2,d as U2,i as P2,p as q2,e as H2,f as F2,h as V2,j as Y2,G as G2,o as X2,k as Pv,l as Z2,s as qv,m as K2,n as W2,q as Q2}from"./firebase-BNl3QwzB.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const l of c)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const l={};return c.integrity&&(l.integrity=c.integrity),c.referrerPolicy&&(l.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?l.credentials="include":c.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(c){if(c.ep)return;c.ep=!0;const l=i(c);fetch(c.href,l)}})();var Fd={exports:{}},es={},Vd={exports:{}},Yd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hv;function J2(){return Hv||(Hv=1,(function(n){function r(I,V){var W=I.length;I.push(V);e:for(;0<W;){var O=W-1>>>1,F=I[O];if(0<c(F,V))I[O]=V,I[W]=F,W=O;else break e}}function i(I){return I.length===0?null:I[0]}function s(I){if(I.length===0)return null;var V=I[0],W=I.pop();if(W!==V){I[0]=W;e:for(var O=0,F=I.length,X=F>>>1;O<X;){var H=2*(O+1)-1,te=I[H],$=H+1,J=I[$];if(0>c(te,W))$<F&&0>c(J,te)?(I[O]=J,I[$]=W,O=$):(I[O]=te,I[H]=W,O=H);else if($<F&&0>c(J,W))I[O]=J,I[$]=W,O=$;else break e}}return V}function c(I,V){var W=I.sortIndex-V.sortIndex;return W!==0?W:I.id-V.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var d=Date,p=d.now();n.unstable_now=function(){return d.now()-p}}var g=[],v=[],w=1,h=null,_=3,x=!1,k=!1,b=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,j=typeof setImmediate<"u"?setImmediate:null;function N(I){for(var V=i(v);V!==null;){if(V.callback===null)s(v);else if(V.startTime<=I)s(v),V.sortIndex=V.expirationTime,r(g,V);else break;V=i(v)}}function R(I){if(b=!1,N(I),!k)if(i(g)!==null)k=!0,U||(U=!0,B());else{var V=i(v);V!==null&&D(R,V.startTime-I)}}var U=!1,L=-1,z=5,P=-1;function K(){return E?!0:!(n.unstable_now()-P<z)}function oe(){if(E=!1,U){var I=n.unstable_now();P=I;var V=!0;try{e:{k=!1,b&&(b=!1,T(L),L=-1),x=!0;var W=_;try{t:{for(N(I),h=i(g);h!==null&&!(h.expirationTime>I&&K());){var O=h.callback;if(typeof O=="function"){h.callback=null,_=h.priorityLevel;var F=O(h.expirationTime<=I);if(I=n.unstable_now(),typeof F=="function"){h.callback=F,N(I),V=!0;break t}h===i(g)&&s(g),N(I)}else s(g);h=i(g)}if(h!==null)V=!0;else{var X=i(v);X!==null&&D(R,X.startTime-I),V=!1}}break e}finally{h=null,_=W,x=!1}V=void 0}}finally{V?B():U=!1}}}var B;if(typeof j=="function")B=function(){j(oe)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,S=Z.port2;Z.port1.onmessage=oe,B=function(){S.postMessage(null)}}else B=function(){y(oe,0)};function D(I,V){L=y(function(){I(n.unstable_now())},V)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(I){I.callback=null},n.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<I?Math.floor(1e3/I):5},n.unstable_getCurrentPriorityLevel=function(){return _},n.unstable_next=function(I){switch(_){case 1:case 2:case 3:var V=3;break;default:V=_}var W=_;_=V;try{return I()}finally{_=W}},n.unstable_requestPaint=function(){E=!0},n.unstable_runWithPriority=function(I,V){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var W=_;_=I;try{return V()}finally{_=W}},n.unstable_scheduleCallback=function(I,V,W){var O=n.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?O+W:O):W=O,I){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=W+F,I={id:w++,callback:V,priorityLevel:I,startTime:W,expirationTime:F,sortIndex:-1},W>O?(I.sortIndex=W,r(v,I),i(g)===null&&I===i(v)&&(b?(T(L),L=-1):b=!0,D(R,W-O))):(I.sortIndex=F,r(g,I),k||x||(k=!0,U||(U=!0,B()))),I},n.unstable_shouldYield=K,n.unstable_wrapCallback=function(I){var V=_;return function(){var W=_;_=V;try{return I.apply(this,arguments)}finally{_=W}}}})(Yd)),Yd}var Fv;function $2(){return Fv||(Fv=1,Vd.exports=J2()),Vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vv;function eE(){if(Vv)return es;Vv=1;var n=$2(),r=nr(),i=D0();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function d(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function p(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(l(e)!==e)throw Error(s(188))}function v(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t!==e?null:e}for(var a=e,o=t;;){var u=a.return;if(u===null)break;var m=u.alternate;if(m===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===m.child){for(m=u.child;m;){if(m===a)return g(u),e;if(m===o)return g(u),t;m=m.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=m;else{for(var A=!1,q=u.child;q;){if(q===a){A=!0,a=u,o=m;break}if(q===o){A=!0,o=u,a=m;break}q=q.sibling}if(!A){for(q=m.child;q;){if(q===a){A=!0,a=m,o=u;break}if(q===o){A=!0,o=m,a=u;break}q=q.sibling}if(!A)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:t}function w(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=w(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,_=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),T=Symbol.for("react.consumer"),j=Symbol.for("react.context"),N=Symbol.for("react.forward_ref"),R=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),K=Symbol.for("react.memo_cache_sentinel"),oe=Symbol.iterator;function B(e){return e===null||typeof e!="object"?null:(e=oe&&e[oe]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Symbol.for("react.client.reference");function S(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Z?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case b:return"Fragment";case y:return"Profiler";case E:return"StrictMode";case R:return"Suspense";case U:return"SuspenseList";case P:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case k:return"Portal";case j:return e.displayName||"Context";case T:return(e._context.displayName||"Context")+".Consumer";case N:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case L:return t=e.displayName||null,t!==null?t:S(e.type)||"Memo";case z:t=e._payload,e=e._init;try{return S(e(t))}catch{}}return null}var D=Array.isArray,I=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W={pending:!1,data:null,method:null,action:null},O=[],F=-1;function X(e){return{current:e}}function H(e){0>F||(e.current=O[F],O[F]=null,F--)}function te(e,t){F++,O[F]=e.current,e.current=t}var $=X(null),J=X(null),ce=X(null),Se=X(null);function ue(e,t){switch(te(ce,t),te(J,e),te($,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Jg(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Jg(t),e=$g(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}H($),te($,e)}function Ee(){H($),H(J),H(ce)}function Re(e){e.memoizedState!==null&&te(Se,e);var t=$.current,a=$g(t,e.type);t!==a&&(te(J,e),te($,a))}function Me(e){J.current===e&&(H($),H(J)),Se.current===e&&(H(Se),Wo._currentValue=W)}var Ne,je;function C(e){if(Ne===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Ne=t&&t[1]||"",je=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ne+e+je}var be=!1;function se(e,t){if(!e||be)return"";be=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(t){var Te=function(){throw Error()};if(Object.defineProperty(Te.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Te,[])}catch(xe){var ve=xe}Reflect.construct(e,[],Te)}else{try{Te.call()}catch(xe){ve=xe}e.call(Te.prototype)}}else{try{throw Error()}catch(xe){ve=xe}(Te=e())&&typeof Te.catch=="function"&&Te.catch(function(){})}}catch(xe){if(xe&&ve&&typeof xe.stack=="string")return[xe.stack,ve.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=o.DetermineComponentFrameRoot(),A=m[0],q=m[1];if(A&&q){var ee=A.split(`
`),he=q.split(`
`);for(u=o=0;o<ee.length&&!ee[o].includes("DetermineComponentFrameRoot");)o++;for(;u<he.length&&!he[u].includes("DetermineComponentFrameRoot");)u++;if(o===ee.length||u===he.length)for(o=ee.length-1,u=he.length-1;1<=o&&0<=u&&ee[o]!==he[u];)u--;for(;1<=o&&0<=u;o--,u--)if(ee[o]!==he[u]){if(o!==1||u!==1)do if(o--,u--,0>u||ee[o]!==he[u]){var we=`
`+ee[o].replace(" at new "," at ");return e.displayName&&we.includes("<anonymous>")&&(we=we.replace("<anonymous>",e.displayName)),we}while(1<=o&&0<=u);break}}}finally{be=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?C(a):""}function G(e,t){switch(e.tag){case 26:case 27:case 5:return C(e.type);case 16:return C("Lazy");case 13:return e.child!==t&&t!==null?C("Suspense Fallback"):C("Suspense");case 19:return C("SuspenseList");case 0:case 15:return se(e.type,!1);case 11:return se(e.type.render,!1);case 1:return se(e.type,!0);case 31:return C("Activity");default:return""}}function Y(e){try{var t="",a=null;do t+=G(e,a),a=e,e=e.return;while(e);return t}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Q=Object.prototype.hasOwnProperty,fe=n.unstable_scheduleCallback,pe=n.unstable_cancelCallback,ae=n.unstable_shouldYield,re=n.unstable_requestPaint,de=n.unstable_now,ne=n.unstable_getCurrentPriorityLevel,ge=n.unstable_ImmediatePriority,Ae=n.unstable_UserBlockingPriority,Ce=n.unstable_NormalPriority,Be=n.unstable_LowPriority,We=n.unstable_IdlePriority,Je=n.log,mt=n.unstable_setDisableYieldValue,He=null,ye=null;function _e(e){if(typeof Je=="function"&&mt(e),ye&&typeof ye.setStrictMode=="function")try{ye.setStrictMode(He,e)}catch{}}var Oe=Math.clz32?Math.clz32:ht,Ze=Math.log,St=Math.LN2;function ht(e){return e>>>=0,e===0?32:31-(Ze(e)/St|0)|0}var Fe=256,Qe=262144,vt=4194304;function tt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Le(e,t,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,m=e.suspendedLanes,A=e.pingedLanes;e=e.warmLanes;var q=o&134217727;return q!==0?(o=q&~m,o!==0?u=tt(o):(A&=q,A!==0?u=tt(A):a||(a=q&~e,a!==0&&(u=tt(a))))):(q=o&~m,q!==0?u=tt(q):A!==0?u=tt(A):a||(a=o&~e,a!==0&&(u=tt(a)))),u===0?0:t!==0&&t!==u&&(t&m)===0&&(m=u&-u,a=t&-t,m>=a||m===32&&(a&4194048)!==0)?t:u}function Ke(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ct(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ye(){var e=vt;return vt<<=1,(vt&62914560)===0&&(vt=4194304),e}function Tt(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function at(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Dt(e,t,a,o,u,m){var A=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var q=e.entanglements,ee=e.expirationTimes,he=e.hiddenUpdates;for(a=A&~a;0<a;){var we=31-Oe(a),Te=1<<we;q[we]=0,ee[we]=-1;var ve=he[we];if(ve!==null)for(he[we]=null,we=0;we<ve.length;we++){var xe=ve[we];xe!==null&&(xe.lane&=-536870913)}a&=~Te}o!==0&&Qn(e,o,0),m!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=m&~(A&~t))}function Qn(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var o=31-Oe(t);e.entangledLanes|=t,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function cn(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var o=31-Oe(a),u=1<<o;u&t|e[o]&t&&(e[o]|=t),a&=~u}}function tn(e,t){var a=t&-t;return a=(a&42)!==0?1:Ea(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ea(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Tn(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function co(){var e=V.p;return e!==0?e:(e=window.event,e===void 0?32:Ev(e.type))}function Ka(e,t){var a=V.p;try{return V.p=e,t()}finally{V.p=a}}var oa=Math.random().toString(36).slice(2),Qt="__reactFiber$"+oa,un="__reactProps$"+oa,Sa="__reactContainer$"+oa,sr="__reactEvents$"+oa,ys="__reactListeners$"+oa,Xy="__reactHandles$"+oa,Up="__reactResources$"+oa,uo="__reactMarker$"+oa;function Mc(e){delete e[Qt],delete e[un],delete e[sr],delete e[ys],delete e[Xy]}function lr(e){var t=e[Qt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Sa]||a[Qt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=ov(e);e!==null;){if(a=e[Qt])return a;e=ov(e)}return t}e=a,a=e.parentNode}return null}function cr(e){if(e=e[Qt]||e[Sa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function fo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function ur(e){var t=e[Up];return t||(t=e[Up]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function nn(e){e[uo]=!0}var Pp=new Set,qp={};function ji(e,t){dr(e,t),dr(e+"Capture",t)}function dr(e,t){for(qp[e]=t,e=0;e<t.length;e++)Pp.add(t[e])}var Zy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Hp={},Fp={};function Ky(e){return Q.call(Fp,e)?!0:Q.call(Hp,e)?!1:Zy.test(e)?Fp[e]=!0:(Hp[e]=!0,!1)}function ws(e,t,a){if(Ky(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var o=t.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Es(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function ka(e,t,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+o)}}function In(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Vp(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Wy(e,t,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,m=o.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return u.call(this)},set:function(A){a=""+A,m.call(this,A)}}),Object.defineProperty(e,t,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(A){a=""+A},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Dc(e){if(!e._valueTracker){var t=Vp(e)?"checked":"value";e._valueTracker=Wy(e,t,""+e[t])}}function Yp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),o="";return e&&(o=Vp(e)?e.checked?"true":"false":e.value),e=o,e!==a?(t.setValue(e),!0):!1}function Ss(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Qy=/[\n"\\]/g;function Bn(e){return e.replace(Qy,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ic(e,t,a,o,u,m,A,q){e.name="",A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.type=A:e.removeAttribute("type"),t!=null?A==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+In(t)):e.value!==""+In(t)&&(e.value=""+In(t)):A!=="submit"&&A!=="reset"||e.removeAttribute("value"),t!=null?Bc(e,A,In(t)):a!=null?Bc(e,A,In(a)):o!=null&&e.removeAttribute("value"),u==null&&m!=null&&(e.defaultChecked=!!m),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),q!=null&&typeof q!="function"&&typeof q!="symbol"&&typeof q!="boolean"?e.name=""+In(q):e.removeAttribute("name")}function Gp(e,t,a,o,u,m,A,q){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.type=m),t!=null||a!=null){if(!(m!=="submit"&&m!=="reset"||t!=null)){Dc(e);return}a=a!=null?""+In(a):"",t=t!=null?""+In(t):a,q||t===e.value||(e.value=t),e.defaultValue=t}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=q?e.checked:!!o,e.defaultChecked=!!o,A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"&&(e.name=A),Dc(e)}function Bc(e,t,a){t==="number"&&Ss(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function fr(e,t,a,o){if(e=e.options,t){t={};for(var u=0;u<a.length;u++)t["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=t.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+In(a),t=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}t!==null||e[u].disabled||(t=e[u])}t!==null&&(t.selected=!0)}}function Xp(e,t,a){if(t!=null&&(t=""+In(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+In(a):""}function Zp(e,t,a,o){if(t==null){if(o!=null){if(a!=null)throw Error(s(92));if(D(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),t=a}a=In(t),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Dc(e)}function pr(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Jy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kp(e,t,a){var o=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":o?e.setProperty(t,a):typeof a!="number"||a===0||Jy.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Wp(e,t,a){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||t!=null&&t.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="");for(var u in t)o=t[u],t.hasOwnProperty(u)&&a[u]!==o&&Kp(e,u,o)}else for(var m in t)t.hasOwnProperty(m)&&Kp(e,m,t[m])}function Lc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $y=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),e1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ks(e){return e1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ta(){}var Uc=null;function Pc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mr=null,hr=null;function Qp(e){var t=cr(e);if(t&&(e=t.stateNode)){var a=e[un]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ic(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Bn(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var o=a[t];if(o!==e&&o.form===e.form){var u=o[un]||null;if(!u)throw Error(s(90));Ic(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(t=0;t<a.length;t++)o=a[t],o.form===e.form&&Yp(o)}break e;case"textarea":Xp(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&fr(e,!!a.multiple,t,!1)}}}var qc=!1;function Jp(e,t,a){if(qc)return e(t,a);qc=!0;try{var o=e(t);return o}finally{if(qc=!1,(mr!==null||hr!==null)&&(dl(),mr&&(t=mr,e=hr,hr=mr=null,Qp(t),e)))for(t=0;t<e.length;t++)Qp(e[t])}}function po(e,t){var a=e.stateNode;if(a===null)return null;var o=a[un]||null;if(o===null)return null;a=o[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,t,typeof a));return a}var _a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hc=!1;if(_a)try{var mo={};Object.defineProperty(mo,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",mo,mo),window.removeEventListener("test",mo,mo)}catch{Hc=!1}var Wa=null,Fc=null,Ts=null;function $p(){if(Ts)return Ts;var e,t=Fc,a=t.length,o,u="value"in Wa?Wa.value:Wa.textContent,m=u.length;for(e=0;e<a&&t[e]===u[e];e++);var A=a-e;for(o=1;o<=A&&t[a-o]===u[m-o];o++);return Ts=u.slice(e,1<o?1-o:void 0)}function _s(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function As(){return!0}function em(){return!1}function hn(e){function t(a,o,u,m,A){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=m,this.target=A,this.currentTarget=null;for(var q in e)e.hasOwnProperty(q)&&(a=e[q],this[q]=a?a(m):m[q]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?As:em,this.isPropagationStopped=em,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=As)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=As)},persist:function(){},isPersistent:As}),t}var Ni={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cs=hn(Ni),ho=h({},Ni,{view:0,detail:0}),t1=hn(ho),Vc,Yc,go,js=h({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==go&&(go&&e.type==="mousemove"?(Vc=e.screenX-go.screenX,Yc=e.screenY-go.screenY):Yc=Vc=0,go=e),Vc)},movementY:function(e){return"movementY"in e?e.movementY:Yc}}),tm=hn(js),n1=h({},js,{dataTransfer:0}),a1=hn(n1),i1=h({},ho,{relatedTarget:0}),Gc=hn(i1),r1=h({},Ni,{animationName:0,elapsedTime:0,pseudoElement:0}),o1=hn(r1),s1=h({},Ni,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),l1=hn(s1),c1=h({},Ni,{data:0}),nm=hn(c1),u1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},d1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},f1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function p1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=f1[e])?!!t[e]:!1}function Xc(){return p1}var m1=h({},ho,{key:function(e){if(e.key){var t=u1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=_s(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?d1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xc,charCode:function(e){return e.type==="keypress"?_s(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_s(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),h1=hn(m1),g1=h({},js,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=hn(g1),v1=h({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xc}),b1=hn(v1),x1=h({},Ni,{propertyName:0,elapsedTime:0,pseudoElement:0}),y1=hn(x1),w1=h({},js,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),E1=hn(w1),S1=h({},Ni,{newState:0,oldState:0}),k1=hn(S1),T1=[9,13,27,32],Zc=_a&&"CompositionEvent"in window,vo=null;_a&&"documentMode"in document&&(vo=document.documentMode);var _1=_a&&"TextEvent"in window&&!vo,im=_a&&(!Zc||vo&&8<vo&&11>=vo),rm=" ",om=!1;function sm(e,t){switch(e){case"keyup":return T1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function A1(e,t){switch(e){case"compositionend":return lm(t);case"keypress":return t.which!==32?null:(om=!0,rm);case"textInput":return e=t.data,e===rm&&om?null:e;default:return null}}function C1(e,t){if(gr)return e==="compositionend"||!Zc&&sm(e,t)?(e=$p(),Ts=Fc=Wa=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return im&&t.locale!=="ko"?null:t.data;default:return null}}var j1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!j1[e.type]:t==="textarea"}function um(e,t,a,o){mr?hr?hr.push(o):hr=[o]:mr=o,t=bl(t,"onChange"),0<t.length&&(a=new Cs("onChange","change",null,a,o),e.push({event:a,listeners:t}))}var bo=null,xo=null;function N1(e){Gg(e,0)}function Ns(e){var t=fo(e);if(Yp(t))return e}function dm(e,t){if(e==="change")return t}var fm=!1;if(_a){var Kc;if(_a){var Wc="oninput"in document;if(!Wc){var pm=document.createElement("div");pm.setAttribute("oninput","return;"),Wc=typeof pm.oninput=="function"}Kc=Wc}else Kc=!1;fm=Kc&&(!document.documentMode||9<document.documentMode)}function mm(){bo&&(bo.detachEvent("onpropertychange",hm),xo=bo=null)}function hm(e){if(e.propertyName==="value"&&Ns(xo)){var t=[];um(t,xo,e,Pc(e)),Jp(N1,t)}}function R1(e,t,a){e==="focusin"?(mm(),bo=t,xo=a,bo.attachEvent("onpropertychange",hm)):e==="focusout"&&mm()}function O1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ns(xo)}function z1(e,t){if(e==="click")return Ns(t)}function M1(e,t){if(e==="input"||e==="change")return Ns(t)}function D1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var _n=typeof Object.is=="function"?Object.is:D1;function yo(e,t){if(_n(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Q.call(t,u)||!_n(e[u],t[u]))return!1}return!0}function gm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vm(e,t){var a=gm(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=t&&o>=t)return{node:a,offset:t-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=gm(a)}}function bm(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?bm(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ss(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Ss(e.document)}return t}function Qc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var I1=_a&&"documentMode"in document&&11>=document.documentMode,vr=null,Jc=null,wo=null,$c=!1;function ym(e,t,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||vr==null||vr!==Ss(o)||(o=vr,"selectionStart"in o&&Qc(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),wo&&yo(wo,o)||(wo=o,o=bl(Jc,"onSelect"),0<o.length&&(t=new Cs("onSelect","select",null,t,a),e.push({event:t,listeners:o}),t.target=vr)))}function Ri(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var br={animationend:Ri("Animation","AnimationEnd"),animationiteration:Ri("Animation","AnimationIteration"),animationstart:Ri("Animation","AnimationStart"),transitionrun:Ri("Transition","TransitionRun"),transitionstart:Ri("Transition","TransitionStart"),transitioncancel:Ri("Transition","TransitionCancel"),transitionend:Ri("Transition","TransitionEnd")},eu={},wm={};_a&&(wm=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function Oi(e){if(eu[e])return eu[e];if(!br[e])return e;var t=br[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in wm)return eu[e]=t[a];return e}var Em=Oi("animationend"),Sm=Oi("animationiteration"),km=Oi("animationstart"),B1=Oi("transitionrun"),L1=Oi("transitionstart"),U1=Oi("transitioncancel"),Tm=Oi("transitionend"),_m=new Map,tu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");tu.push("scrollEnd");function Jn(e,t){_m.set(e,t),ji(t,[e])}var Rs=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ln=[],xr=0,nu=0;function Os(){for(var e=xr,t=nu=xr=0;t<e;){var a=Ln[t];Ln[t++]=null;var o=Ln[t];Ln[t++]=null;var u=Ln[t];Ln[t++]=null;var m=Ln[t];if(Ln[t++]=null,o!==null&&u!==null){var A=o.pending;A===null?u.next=u:(u.next=A.next,A.next=u),o.pending=u}m!==0&&Am(a,u,m)}}function zs(e,t,a,o){Ln[xr++]=e,Ln[xr++]=t,Ln[xr++]=a,Ln[xr++]=o,nu|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function au(e,t,a,o){return zs(e,t,a,o),Ms(e)}function zi(e,t){return zs(e,null,null,t),Ms(e)}function Am(e,t,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,m=e.return;m!==null;)m.childLanes|=a,o=m.alternate,o!==null&&(o.childLanes|=a),m.tag===22&&(e=m.stateNode,e===null||e._visibility&1||(u=!0)),e=m,m=m.return;return e.tag===3?(m=e.stateNode,u&&t!==null&&(u=31-Oe(a),e=m.hiddenUpdates,o=e[u],o===null?e[u]=[t]:o.push(t),t.lane=a|536870912),m):null}function Ms(e){if(50<Fo)throw Fo=0,fd=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var yr={};function P1(e,t,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function An(e,t,a,o){return new P1(e,t,a,o)}function iu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Aa(e,t){var a=e.alternate;return a===null?(a=An(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Cm(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ds(e,t,a,o,u,m){var A=0;if(o=e,typeof e=="function")iu(e)&&(A=1);else if(typeof e=="string")A=Yw(e,a,$.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case P:return e=An(31,a,t,u),e.elementType=P,e.lanes=m,e;case b:return Mi(a.children,u,m,t);case E:A=8,u|=24;break;case y:return e=An(12,a,t,u|2),e.elementType=y,e.lanes=m,e;case R:return e=An(13,a,t,u),e.elementType=R,e.lanes=m,e;case U:return e=An(19,a,t,u),e.elementType=U,e.lanes=m,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case j:A=10;break e;case T:A=9;break e;case N:A=11;break e;case L:A=14;break e;case z:A=16,o=null;break e}A=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return t=An(A,a,t,u),t.elementType=e,t.type=o,t.lanes=m,t}function Mi(e,t,a,o){return e=An(7,e,o,t),e.lanes=a,e}function ru(e,t,a){return e=An(6,e,null,t),e.lanes=a,e}function jm(e){var t=An(18,null,null,0);return t.stateNode=e,t}function ou(e,t,a){return t=An(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Nm=new WeakMap;function Un(e,t){if(typeof e=="object"&&e!==null){var a=Nm.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Y(t)},Nm.set(e,t),t)}return{value:e,source:t,stack:Y(t)}}var wr=[],Er=0,Is=null,Eo=0,Pn=[],qn=0,Qa=null,sa=1,la="";function Ca(e,t){wr[Er++]=Eo,wr[Er++]=Is,Is=e,Eo=t}function Rm(e,t,a){Pn[qn++]=sa,Pn[qn++]=la,Pn[qn++]=Qa,Qa=e;var o=sa;e=la;var u=32-Oe(o)-1;o&=~(1<<u),a+=1;var m=32-Oe(t)+u;if(30<m){var A=u-u%5;m=(o&(1<<A)-1).toString(32),o>>=A,u-=A,sa=1<<32-Oe(t)+u|a<<u|o,la=m+e}else sa=1<<m|a<<u|o,la=e}function su(e){e.return!==null&&(Ca(e,1),Rm(e,1,0))}function lu(e){for(;e===Is;)Is=wr[--Er],wr[Er]=null,Eo=wr[--Er],wr[Er]=null;for(;e===Qa;)Qa=Pn[--qn],Pn[qn]=null,la=Pn[--qn],Pn[qn]=null,sa=Pn[--qn],Pn[qn]=null}function Om(e,t){Pn[qn++]=sa,Pn[qn++]=la,Pn[qn++]=Qa,sa=t.id,la=t.overflow,Qa=e}var rn=null,It=null,ft=!1,Ja=null,Hn=!1,cu=Error(s(519));function $a(e){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw So(Un(t,e)),cu}function zm(e){var t=e.stateNode,a=e.type,o=e.memoizedProps;switch(t[Qt]=e,t[un]=o,a){case"dialog":lt("cancel",t),lt("close",t);break;case"iframe":case"object":case"embed":lt("load",t);break;case"video":case"audio":for(a=0;a<Yo.length;a++)lt(Yo[a],t);break;case"source":lt("error",t);break;case"img":case"image":case"link":lt("error",t),lt("load",t);break;case"details":lt("toggle",t);break;case"input":lt("invalid",t),Gp(t,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":lt("invalid",t);break;case"textarea":lt("invalid",t),Zp(t,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||o.suppressHydrationWarning===!0||Wg(t.textContent,a)?(o.popover!=null&&(lt("beforetoggle",t),lt("toggle",t)),o.onScroll!=null&&lt("scroll",t),o.onScrollEnd!=null&&lt("scrollend",t),o.onClick!=null&&(t.onclick=Ta),t=!0):t=!1,t||$a(e,!0)}function Mm(e){for(rn=e.return;rn;)switch(rn.tag){case 5:case 31:case 13:Hn=!1;return;case 27:case 3:Hn=!0;return;default:rn=rn.return}}function Sr(e){if(e!==rn)return!1;if(!ft)return Mm(e),ft=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Ad(e.type,e.memoizedProps)),a=!a),a&&It&&$a(e),Mm(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));It=rv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));It=rv(e)}else t===27?(t=It,pi(e.type)?(e=Od,Od=null,It=e):It=t):It=rn?Vn(e.stateNode.nextSibling):null;return!0}function Di(){It=rn=null,ft=!1}function uu(){var e=Ja;return e!==null&&(xn===null?xn=e:xn.push.apply(xn,e),Ja=null),e}function So(e){Ja===null?Ja=[e]:Ja.push(e)}var du=X(null),Ii=null,ja=null;function ei(e,t,a){te(du,t._currentValue),t._currentValue=a}function Na(e){e._currentValue=du.current,H(du)}function fu(e,t,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,o!==null&&(o.childLanes|=t)):o!==null&&(o.childLanes&t)!==t&&(o.childLanes|=t),e===a)break;e=e.return}}function pu(e,t,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var m=u.dependencies;if(m!==null){var A=u.child;m=m.firstContext;e:for(;m!==null;){var q=m;m=u;for(var ee=0;ee<t.length;ee++)if(q.context===t[ee]){m.lanes|=a,q=m.alternate,q!==null&&(q.lanes|=a),fu(m.return,a,e),o||(A=null);break e}m=q.next}}else if(u.tag===18){if(A=u.return,A===null)throw Error(s(341));A.lanes|=a,m=A.alternate,m!==null&&(m.lanes|=a),fu(A,a,e),A=null}else A=u.child;if(A!==null)A.return=u;else for(A=u;A!==null;){if(A===e){A=null;break}if(u=A.sibling,u!==null){u.return=A.return,A=u;break}A=A.return}u=A}}function kr(e,t,a,o){e=null;for(var u=t,m=!1;u!==null;){if(!m){if((u.flags&524288)!==0)m=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var A=u.alternate;if(A===null)throw Error(s(387));if(A=A.memoizedProps,A!==null){var q=u.type;_n(u.pendingProps.value,A.value)||(e!==null?e.push(q):e=[q])}}else if(u===Se.current){if(A=u.alternate,A===null)throw Error(s(387));A.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Wo):e=[Wo])}u=u.return}e!==null&&pu(t,e,a,o),t.flags|=262144}function Bs(e){for(e=e.firstContext;e!==null;){if(!_n(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Bi(e){Ii=e,ja=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function on(e){return Dm(Ii,e)}function Ls(e,t){return Ii===null&&Bi(e),Dm(e,t)}function Dm(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ja===null){if(e===null)throw Error(s(308));ja=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ja=ja.next=t;return a}var q1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},H1=n.unstable_scheduleCallback,F1=n.unstable_NormalPriority,Gt={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function mu(){return{controller:new q1,data:new Map,refCount:0}}function ko(e){e.refCount--,e.refCount===0&&H1(F1,function(){e.controller.abort()})}var To=null,hu=0,Tr=0,_r=null;function V1(e,t){if(To===null){var a=To=[];hu=0,Tr=bd(),_r={status:"pending",value:void 0,then:function(o){a.push(o)}}}return hu++,t.then(Im,Im),t}function Im(){if(--hu===0&&To!==null){_r!==null&&(_r.status="fulfilled");var e=To;To=null,Tr=0,_r=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Y1(e,t){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=t;for(var u=0;u<a.length;u++)(0,a[u])(t)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var Bm=I.S;I.S=function(e,t){yg=de(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&V1(e,t),Bm!==null&&Bm(e,t)};var Li=X(null);function gu(){var e=Li.current;return e!==null?e:zt.pooledCache}function Us(e,t){t===null?te(Li,Li.current):te(Li,t.pool)}function Lm(){var e=gu();return e===null?null:{parent:Gt._currentValue,pool:e}}var Ar=Error(s(460)),vu=Error(s(474)),Ps=Error(s(542)),qs={then:function(){}};function Um(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Pm(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ta,Ta),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Hm(e),e;default:if(typeof t.status=="string")t.then(Ta,Ta);else{if(e=zt,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(o){if(t.status==="pending"){var u=t;u.status="fulfilled",u.value=o}},function(o){if(t.status==="pending"){var u=t;u.status="rejected",u.reason=o}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Hm(e),e}throw Pi=t,Ar}}function Ui(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Pi=a,Ar):a}}var Pi=null;function qm(){if(Pi===null)throw Error(s(459));var e=Pi;return Pi=null,e}function Hm(e){if(e===Ar||e===Ps)throw Error(s(483))}var Cr=null,_o=0;function Hs(e){var t=_o;return _o+=1,Cr===null&&(Cr=[]),Pm(Cr,e,t)}function Ao(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Fs(e,t){throw t.$$typeof===_?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Fm(e){function t(le,ie){if(e){var me=le.deletions;me===null?(le.deletions=[ie],le.flags|=16):me.push(ie)}}function a(le,ie){if(!e)return null;for(;ie!==null;)t(le,ie),ie=ie.sibling;return null}function o(le){for(var ie=new Map;le!==null;)le.key!==null?ie.set(le.key,le):ie.set(le.index,le),le=le.sibling;return ie}function u(le,ie){return le=Aa(le,ie),le.index=0,le.sibling=null,le}function m(le,ie,me){return le.index=me,e?(me=le.alternate,me!==null?(me=me.index,me<ie?(le.flags|=67108866,ie):me):(le.flags|=67108866,ie)):(le.flags|=1048576,ie)}function A(le){return e&&le.alternate===null&&(le.flags|=67108866),le}function q(le,ie,me,ke){return ie===null||ie.tag!==6?(ie=ru(me,le.mode,ke),ie.return=le,ie):(ie=u(ie,me),ie.return=le,ie)}function ee(le,ie,me,ke){var Ve=me.type;return Ve===b?we(le,ie,me.props.children,ke,me.key):ie!==null&&(ie.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===z&&Ui(Ve)===ie.type)?(ie=u(ie,me.props),Ao(ie,me),ie.return=le,ie):(ie=Ds(me.type,me.key,me.props,null,le.mode,ke),Ao(ie,me),ie.return=le,ie)}function he(le,ie,me,ke){return ie===null||ie.tag!==4||ie.stateNode.containerInfo!==me.containerInfo||ie.stateNode.implementation!==me.implementation?(ie=ou(me,le.mode,ke),ie.return=le,ie):(ie=u(ie,me.children||[]),ie.return=le,ie)}function we(le,ie,me,ke,Ve){return ie===null||ie.tag!==7?(ie=Mi(me,le.mode,ke,Ve),ie.return=le,ie):(ie=u(ie,me),ie.return=le,ie)}function Te(le,ie,me){if(typeof ie=="string"&&ie!==""||typeof ie=="number"||typeof ie=="bigint")return ie=ru(""+ie,le.mode,me),ie.return=le,ie;if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case x:return me=Ds(ie.type,ie.key,ie.props,null,le.mode,me),Ao(me,ie),me.return=le,me;case k:return ie=ou(ie,le.mode,me),ie.return=le,ie;case z:return ie=Ui(ie),Te(le,ie,me)}if(D(ie)||B(ie))return ie=Mi(ie,le.mode,me,null),ie.return=le,ie;if(typeof ie.then=="function")return Te(le,Hs(ie),me);if(ie.$$typeof===j)return Te(le,Ls(le,ie),me);Fs(le,ie)}return null}function ve(le,ie,me,ke){var Ve=ie!==null?ie.key:null;if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return Ve!==null?null:q(le,ie,""+me,ke);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case x:return me.key===Ve?ee(le,ie,me,ke):null;case k:return me.key===Ve?he(le,ie,me,ke):null;case z:return me=Ui(me),ve(le,ie,me,ke)}if(D(me)||B(me))return Ve!==null?null:we(le,ie,me,ke,null);if(typeof me.then=="function")return ve(le,ie,Hs(me),ke);if(me.$$typeof===j)return ve(le,ie,Ls(le,me),ke);Fs(le,me)}return null}function xe(le,ie,me,ke,Ve){if(typeof ke=="string"&&ke!==""||typeof ke=="number"||typeof ke=="bigint")return le=le.get(me)||null,q(ie,le,""+ke,Ve);if(typeof ke=="object"&&ke!==null){switch(ke.$$typeof){case x:return le=le.get(ke.key===null?me:ke.key)||null,ee(ie,le,ke,Ve);case k:return le=le.get(ke.key===null?me:ke.key)||null,he(ie,le,ke,Ve);case z:return ke=Ui(ke),xe(le,ie,me,ke,Ve)}if(D(ke)||B(ke))return le=le.get(me)||null,we(ie,le,ke,Ve,null);if(typeof ke.then=="function")return xe(le,ie,me,Hs(ke),Ve);if(ke.$$typeof===j)return xe(le,ie,me,Ls(ie,ke),Ve);Fs(ie,ke)}return null}function De(le,ie,me,ke){for(var Ve=null,xt=null,Pe=ie,nt=ie=0,dt=null;Pe!==null&&nt<me.length;nt++){Pe.index>nt?(dt=Pe,Pe=null):dt=Pe.sibling;var yt=ve(le,Pe,me[nt],ke);if(yt===null){Pe===null&&(Pe=dt);break}e&&Pe&&yt.alternate===null&&t(le,Pe),ie=m(yt,ie,nt),xt===null?Ve=yt:xt.sibling=yt,xt=yt,Pe=dt}if(nt===me.length)return a(le,Pe),ft&&Ca(le,nt),Ve;if(Pe===null){for(;nt<me.length;nt++)Pe=Te(le,me[nt],ke),Pe!==null&&(ie=m(Pe,ie,nt),xt===null?Ve=Pe:xt.sibling=Pe,xt=Pe);return ft&&Ca(le,nt),Ve}for(Pe=o(Pe);nt<me.length;nt++)dt=xe(Pe,le,nt,me[nt],ke),dt!==null&&(e&&dt.alternate!==null&&Pe.delete(dt.key===null?nt:dt.key),ie=m(dt,ie,nt),xt===null?Ve=dt:xt.sibling=dt,xt=dt);return e&&Pe.forEach(function(bi){return t(le,bi)}),ft&&Ca(le,nt),Ve}function Ge(le,ie,me,ke){if(me==null)throw Error(s(151));for(var Ve=null,xt=null,Pe=ie,nt=ie=0,dt=null,yt=me.next();Pe!==null&&!yt.done;nt++,yt=me.next()){Pe.index>nt?(dt=Pe,Pe=null):dt=Pe.sibling;var bi=ve(le,Pe,yt.value,ke);if(bi===null){Pe===null&&(Pe=dt);break}e&&Pe&&bi.alternate===null&&t(le,Pe),ie=m(bi,ie,nt),xt===null?Ve=bi:xt.sibling=bi,xt=bi,Pe=dt}if(yt.done)return a(le,Pe),ft&&Ca(le,nt),Ve;if(Pe===null){for(;!yt.done;nt++,yt=me.next())yt=Te(le,yt.value,ke),yt!==null&&(ie=m(yt,ie,nt),xt===null?Ve=yt:xt.sibling=yt,xt=yt);return ft&&Ca(le,nt),Ve}for(Pe=o(Pe);!yt.done;nt++,yt=me.next())yt=xe(Pe,le,nt,yt.value,ke),yt!==null&&(e&&yt.alternate!==null&&Pe.delete(yt.key===null?nt:yt.key),ie=m(yt,ie,nt),xt===null?Ve=yt:xt.sibling=yt,xt=yt);return e&&Pe.forEach(function(n2){return t(le,n2)}),ft&&Ca(le,nt),Ve}function Nt(le,ie,me,ke){if(typeof me=="object"&&me!==null&&me.type===b&&me.key===null&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case x:e:{for(var Ve=me.key;ie!==null;){if(ie.key===Ve){if(Ve=me.type,Ve===b){if(ie.tag===7){a(le,ie.sibling),ke=u(ie,me.props.children),ke.return=le,le=ke;break e}}else if(ie.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===z&&Ui(Ve)===ie.type){a(le,ie.sibling),ke=u(ie,me.props),Ao(ke,me),ke.return=le,le=ke;break e}a(le,ie);break}else t(le,ie);ie=ie.sibling}me.type===b?(ke=Mi(me.props.children,le.mode,ke,me.key),ke.return=le,le=ke):(ke=Ds(me.type,me.key,me.props,null,le.mode,ke),Ao(ke,me),ke.return=le,le=ke)}return A(le);case k:e:{for(Ve=me.key;ie!==null;){if(ie.key===Ve)if(ie.tag===4&&ie.stateNode.containerInfo===me.containerInfo&&ie.stateNode.implementation===me.implementation){a(le,ie.sibling),ke=u(ie,me.children||[]),ke.return=le,le=ke;break e}else{a(le,ie);break}else t(le,ie);ie=ie.sibling}ke=ou(me,le.mode,ke),ke.return=le,le=ke}return A(le);case z:return me=Ui(me),Nt(le,ie,me,ke)}if(D(me))return De(le,ie,me,ke);if(B(me)){if(Ve=B(me),typeof Ve!="function")throw Error(s(150));return me=Ve.call(me),Ge(le,ie,me,ke)}if(typeof me.then=="function")return Nt(le,ie,Hs(me),ke);if(me.$$typeof===j)return Nt(le,ie,Ls(le,me),ke);Fs(le,me)}return typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint"?(me=""+me,ie!==null&&ie.tag===6?(a(le,ie.sibling),ke=u(ie,me),ke.return=le,le=ke):(a(le,ie),ke=ru(me,le.mode,ke),ke.return=le,le=ke),A(le)):a(le,ie)}return function(le,ie,me,ke){try{_o=0;var Ve=Nt(le,ie,me,ke);return Cr=null,Ve}catch(Pe){if(Pe===Ar||Pe===Ps)throw Pe;var xt=An(29,Pe,null,le.mode);return xt.lanes=ke,xt.return=le,xt}finally{}}}var qi=Fm(!0),Vm=Fm(!1),ti=!1;function bu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ni(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ai(e,t,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(wt&2)!==0){var u=o.pending;return u===null?t.next=t:(t.next=u.next,u.next=t),o.pending=t,t=Ms(e),Am(e,null,a),t}return zs(e,o,t,a),Ms(e)}function Co(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,cn(e,a)}}function yu(e,t){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var A={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};m===null?u=m=A:m=m.next=A,a=a.next}while(a!==null);m===null?u=m=t:m=m.next=t}else u=m=t;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:m,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var wu=!1;function jo(){if(wu){var e=_r;if(e!==null)throw e}}function No(e,t,a,o){wu=!1;var u=e.updateQueue;ti=!1;var m=u.firstBaseUpdate,A=u.lastBaseUpdate,q=u.shared.pending;if(q!==null){u.shared.pending=null;var ee=q,he=ee.next;ee.next=null,A===null?m=he:A.next=he,A=ee;var we=e.alternate;we!==null&&(we=we.updateQueue,q=we.lastBaseUpdate,q!==A&&(q===null?we.firstBaseUpdate=he:q.next=he,we.lastBaseUpdate=ee))}if(m!==null){var Te=u.baseState;A=0,we=he=ee=null,q=m;do{var ve=q.lane&-536870913,xe=ve!==q.lane;if(xe?(ut&ve)===ve:(o&ve)===ve){ve!==0&&ve===Tr&&(wu=!0),we!==null&&(we=we.next={lane:0,tag:q.tag,payload:q.payload,callback:null,next:null});e:{var De=e,Ge=q;ve=t;var Nt=a;switch(Ge.tag){case 1:if(De=Ge.payload,typeof De=="function"){Te=De.call(Nt,Te,ve);break e}Te=De;break e;case 3:De.flags=De.flags&-65537|128;case 0:if(De=Ge.payload,ve=typeof De=="function"?De.call(Nt,Te,ve):De,ve==null)break e;Te=h({},Te,ve);break e;case 2:ti=!0}}ve=q.callback,ve!==null&&(e.flags|=64,xe&&(e.flags|=8192),xe=u.callbacks,xe===null?u.callbacks=[ve]:xe.push(ve))}else xe={lane:ve,tag:q.tag,payload:q.payload,callback:q.callback,next:null},we===null?(he=we=xe,ee=Te):we=we.next=xe,A|=ve;if(q=q.next,q===null){if(q=u.shared.pending,q===null)break;xe=q,q=xe.next,xe.next=null,u.lastBaseUpdate=xe,u.shared.pending=null}}while(!0);we===null&&(ee=Te),u.baseState=ee,u.firstBaseUpdate=he,u.lastBaseUpdate=we,m===null&&(u.shared.lanes=0),li|=A,e.lanes=A,e.memoizedState=Te}}function Ym(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function Gm(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Ym(a[e],t)}var jr=X(null),Vs=X(0);function Xm(e,t){e=Ua,te(Vs,e),te(jr,t),Ua=e|t.baseLanes}function Eu(){te(Vs,Ua),te(jr,jr.current)}function Su(){Ua=Vs.current,H(jr),H(Vs)}var Cn=X(null),Fn=null;function ii(e){var t=e.alternate;te(Ft,Ft.current&1),te(Cn,e),Fn===null&&(t===null||jr.current!==null||t.memoizedState!==null)&&(Fn=e)}function ku(e){te(Ft,Ft.current),te(Cn,e),Fn===null&&(Fn=e)}function Zm(e){e.tag===22?(te(Ft,Ft.current),te(Cn,e),Fn===null&&(Fn=e)):ri()}function ri(){te(Ft,Ft.current),te(Cn,Cn.current)}function jn(e){H(Cn),Fn===e&&(Fn=null),H(Ft)}var Ft=X(0);function Ys(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Nd(a)||Rd(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ra=0,$e=null,Ct=null,Xt=null,Gs=!1,Nr=!1,Hi=!1,Xs=0,Ro=0,Rr=null,G1=0;function qt(){throw Error(s(321))}function Tu(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!_n(e[a],t[a]))return!1;return!0}function _u(e,t,a,o,u,m){return Ra=m,$e=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,I.H=e===null||e.memoizedState===null?Rh:qu,Hi=!1,m=a(o,u),Hi=!1,Nr&&(m=Wm(t,a,o,u)),Km(e),m}function Km(e){I.H=Mo;var t=Ct!==null&&Ct.next!==null;if(Ra=0,Xt=Ct=$e=null,Gs=!1,Ro=0,Rr=null,t)throw Error(s(300));e===null||Zt||(e=e.dependencies,e!==null&&Bs(e)&&(Zt=!0))}function Wm(e,t,a,o){$e=e;var u=0;do{if(Nr&&(Rr=null),Ro=0,Nr=!1,25<=u)throw Error(s(301));if(u+=1,Xt=Ct=null,e.updateQueue!=null){var m=e.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}I.H=Oh,m=t(a,o)}while(Nr);return m}function X1(){var e=I.H,t=e.useState()[0];return t=typeof t.then=="function"?Oo(t):t,e=e.useState()[0],(Ct!==null?Ct.memoizedState:null)!==e&&($e.flags|=1024),t}function Au(){var e=Xs!==0;return Xs=0,e}function Cu(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function ju(e){if(Gs){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Gs=!1}Ra=0,Xt=Ct=$e=null,Nr=!1,Ro=Xs=0,Rr=null}function fn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Xt===null?$e.memoizedState=Xt=e:Xt=Xt.next=e,Xt}function Vt(){if(Ct===null){var e=$e.alternate;e=e!==null?e.memoizedState:null}else e=Ct.next;var t=Xt===null?$e.memoizedState:Xt.next;if(t!==null)Xt=t,Ct=e;else{if(e===null)throw $e.alternate===null?Error(s(467)):Error(s(310));Ct=e,e={memoizedState:Ct.memoizedState,baseState:Ct.baseState,baseQueue:Ct.baseQueue,queue:Ct.queue,next:null},Xt===null?$e.memoizedState=Xt=e:Xt=Xt.next=e}return Xt}function Zs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oo(e){var t=Ro;return Ro+=1,Rr===null&&(Rr=[]),e=Pm(Rr,e,t),t=$e,(Xt===null?t.memoizedState:Xt.next)===null&&(t=t.alternate,I.H=t===null||t.memoizedState===null?Rh:qu),e}function Ks(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Oo(e);if(e.$$typeof===j)return on(e)}throw Error(s(438,String(e)))}function Nu(e){var t=null,a=$e.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var o=$e.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(t={data:o.data.map(function(u){return u.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Zs(),$e.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),o=0;o<e;o++)a[o]=K;return t.index++,a}function Oa(e,t){return typeof t=="function"?t(e):t}function Ws(e){var t=Vt();return Ru(t,Ct,e)}function Ru(e,t,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,m=o.pending;if(m!==null){if(u!==null){var A=u.next;u.next=m.next,m.next=A}t.baseQueue=u=m,o.pending=null}if(m=e.baseState,u===null)e.memoizedState=m;else{t=u.next;var q=A=null,ee=null,he=t,we=!1;do{var Te=he.lane&-536870913;if(Te!==he.lane?(ut&Te)===Te:(Ra&Te)===Te){var ve=he.revertLane;if(ve===0)ee!==null&&(ee=ee.next={lane:0,revertLane:0,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),Te===Tr&&(we=!0);else if((Ra&ve)===ve){he=he.next,ve===Tr&&(we=!0);continue}else Te={lane:0,revertLane:he.revertLane,gesture:null,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},ee===null?(q=ee=Te,A=m):ee=ee.next=Te,$e.lanes|=ve,li|=ve;Te=he.action,Hi&&a(m,Te),m=he.hasEagerState?he.eagerState:a(m,Te)}else ve={lane:Te,revertLane:he.revertLane,gesture:he.gesture,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null},ee===null?(q=ee=ve,A=m):ee=ee.next=ve,$e.lanes|=Te,li|=Te;he=he.next}while(he!==null&&he!==t);if(ee===null?A=m:ee.next=q,!_n(m,e.memoizedState)&&(Zt=!0,we&&(a=_r,a!==null)))throw a;e.memoizedState=m,e.baseState=A,e.baseQueue=ee,o.lastRenderedState=m}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Ou(e){var t=Vt(),a=t.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,m=t.memoizedState;if(u!==null){a.pending=null;var A=u=u.next;do m=e(m,A.action),A=A.next;while(A!==u);_n(m,t.memoizedState)||(Zt=!0),t.memoizedState=m,t.baseQueue===null&&(t.baseState=m),a.lastRenderedState=m}return[m,o]}function Qm(e,t,a){var o=$e,u=Vt(),m=ft;if(m){if(a===void 0)throw Error(s(407));a=a()}else a=t();var A=!_n((Ct||u).memoizedState,a);if(A&&(u.memoizedState=a,Zt=!0),u=u.queue,Du(eh.bind(null,o,u,e),[e]),u.getSnapshot!==t||A||Xt!==null&&Xt.memoizedState.tag&1){if(o.flags|=2048,Or(9,{destroy:void 0},$m.bind(null,o,u,a,t),null),zt===null)throw Error(s(349));m||(Ra&127)!==0||Jm(o,t,a)}return a}function Jm(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=$e.updateQueue,t===null?(t=Zs(),$e.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function $m(e,t,a,o){t.value=a,t.getSnapshot=o,th(t)&&nh(e)}function eh(e,t,a){return a(function(){th(t)&&nh(e)})}function th(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!_n(e,a)}catch{return!0}}function nh(e){var t=zi(e,2);t!==null&&yn(t,e,2)}function zu(e){var t=fn();if(typeof e=="function"){var a=e;if(e=a(),Hi){_e(!0);try{a()}finally{_e(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:e},t}function ah(e,t,a,o){return e.baseState=a,Ru(e,Ct,typeof o=="function"?o:Oa)}function Z1(e,t,a,o,u){if($s(e))throw Error(s(485));if(e=t.action,e!==null){var m={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(A){m.listeners.push(A)}};I.T!==null?a(!0):m.isTransition=!1,o(m),a=t.pending,a===null?(m.next=t.pending=m,ih(t,m)):(m.next=a.next,t.pending=a.next=m)}}function ih(e,t){var a=t.action,o=t.payload,u=e.state;if(t.isTransition){var m=I.T,A={};I.T=A;try{var q=a(u,o),ee=I.S;ee!==null&&ee(A,q),rh(e,t,q)}catch(he){Mu(e,t,he)}finally{m!==null&&A.types!==null&&(m.types=A.types),I.T=m}}else try{m=a(u,o),rh(e,t,m)}catch(he){Mu(e,t,he)}}function rh(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){oh(e,t,o)},function(o){return Mu(e,t,o)}):oh(e,t,a)}function oh(e,t,a){t.status="fulfilled",t.value=a,sh(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,ih(e,a)))}function Mu(e,t,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do t.status="rejected",t.reason=a,sh(t),t=t.next;while(t!==o)}e.action=null}function sh(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function lh(e,t){return t}function ch(e,t){if(ft){var a=zt.formState;if(a!==null){e:{var o=$e;if(ft){if(It){t:{for(var u=It,m=Hn;u.nodeType!==8;){if(!m){u=null;break t}if(u=Vn(u.nextSibling),u===null){u=null;break t}}m=u.data,u=m==="F!"||m==="F"?u:null}if(u){It=Vn(u.nextSibling),o=u.data==="F!";break e}}$a(o)}o=!1}o&&(t=a[0])}}return a=fn(),a.memoizedState=a.baseState=t,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lh,lastRenderedState:t},a.queue=o,a=Ch.bind(null,$e,o),o.dispatch=a,o=zu(!1),m=Pu.bind(null,$e,!1,o.queue),o=fn(),u={state:t,dispatch:null,action:e,pending:null},o.queue=u,a=Z1.bind(null,$e,u,m,a),u.dispatch=a,o.memoizedState=e,[t,a,!1]}function uh(e){var t=Vt();return dh(t,Ct,e)}function dh(e,t,a){if(t=Ru(e,t,lh)[0],e=Ws(Oa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var o=Oo(t)}catch(A){throw A===Ar?Ps:A}else o=t;t=Vt();var u=t.queue,m=u.dispatch;return a!==t.memoizedState&&($e.flags|=2048,Or(9,{destroy:void 0},K1.bind(null,u,a),null)),[o,m,e]}function K1(e,t){e.action=t}function fh(e){var t=Vt(),a=Ct;if(a!==null)return dh(t,a,e);Vt(),t=t.memoizedState,a=Vt();var o=a.queue.dispatch;return a.memoizedState=e,[t,o,!1]}function Or(e,t,a,o){return e={tag:e,create:a,deps:o,inst:t,next:null},t=$e.updateQueue,t===null&&(t=Zs(),$e.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,t.lastEffect=e),e}function ph(){return Vt().memoizedState}function Qs(e,t,a,o){var u=fn();$e.flags|=e,u.memoizedState=Or(1|t,{destroy:void 0},a,o===void 0?null:o)}function Js(e,t,a,o){var u=Vt();o=o===void 0?null:o;var m=u.memoizedState.inst;Ct!==null&&o!==null&&Tu(o,Ct.memoizedState.deps)?u.memoizedState=Or(t,m,a,o):($e.flags|=e,u.memoizedState=Or(1|t,m,a,o))}function mh(e,t){Qs(8390656,8,e,t)}function Du(e,t){Js(2048,8,e,t)}function W1(e){$e.flags|=4;var t=$e.updateQueue;if(t===null)t=Zs(),$e.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function hh(e){var t=Vt().memoizedState;return W1({ref:t,nextImpl:e}),function(){if((wt&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function gh(e,t){return Js(4,2,e,t)}function vh(e,t){return Js(4,4,e,t)}function bh(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function xh(e,t,a){a=a!=null?a.concat([e]):null,Js(4,4,bh.bind(null,t,e),a)}function Iu(){}function yh(e,t){var a=Vt();t=t===void 0?null:t;var o=a.memoizedState;return t!==null&&Tu(t,o[1])?o[0]:(a.memoizedState=[e,t],e)}function wh(e,t){var a=Vt();t=t===void 0?null:t;var o=a.memoizedState;if(t!==null&&Tu(t,o[1]))return o[0];if(o=e(),Hi){_e(!0);try{e()}finally{_e(!1)}}return a.memoizedState=[o,t],o}function Bu(e,t,a){return a===void 0||(Ra&1073741824)!==0&&(ut&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Eg(),$e.lanes|=e,li|=e,a)}function Eh(e,t,a,o){return _n(a,t)?a:jr.current!==null?(e=Bu(e,a,o),_n(e,t)||(Zt=!0),e):(Ra&42)===0||(Ra&1073741824)!==0&&(ut&261930)===0?(Zt=!0,e.memoizedState=a):(e=Eg(),$e.lanes|=e,li|=e,t)}function Sh(e,t,a,o,u){var m=V.p;V.p=m!==0&&8>m?m:8;var A=I.T,q={};I.T=q,Pu(e,!1,t,a);try{var ee=u(),he=I.S;if(he!==null&&he(q,ee),ee!==null&&typeof ee=="object"&&typeof ee.then=="function"){var we=Y1(ee,o);zo(e,t,we,On(e))}else zo(e,t,o,On(e))}catch(Te){zo(e,t,{then:function(){},status:"rejected",reason:Te},On())}finally{V.p=m,A!==null&&q.types!==null&&(A.types=q.types),I.T=A}}function Q1(){}function Lu(e,t,a,o){if(e.tag!==5)throw Error(s(476));var u=kh(e).queue;Sh(e,u,t,W,a===null?Q1:function(){return Th(e),a(o)})}function kh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:W,baseState:W,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:W},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Th(e){var t=kh(e);t.next===null&&(t=e.alternate.memoizedState),zo(e,t.next.queue,{},On())}function Uu(){return on(Wo)}function _h(){return Vt().memoizedState}function Ah(){return Vt().memoizedState}function J1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=On();e=ni(a);var o=ai(t,e,a);o!==null&&(yn(o,t,a),Co(o,t,a)),t={cache:mu()},e.payload=t;return}t=t.return}}function $1(e,t,a){var o=On();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},$s(e)?jh(t,a):(a=au(e,t,a,o),a!==null&&(yn(a,e,o),Nh(a,t,o)))}function Ch(e,t,a){var o=On();zo(e,t,a,o)}function zo(e,t,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if($s(e))jh(t,u);else{var m=e.alternate;if(e.lanes===0&&(m===null||m.lanes===0)&&(m=t.lastRenderedReducer,m!==null))try{var A=t.lastRenderedState,q=m(A,a);if(u.hasEagerState=!0,u.eagerState=q,_n(q,A))return zs(e,t,u,0),zt===null&&Os(),!1}catch{}finally{}if(a=au(e,t,u,o),a!==null)return yn(a,e,o),Nh(a,t,o),!0}return!1}function Pu(e,t,a,o){if(o={lane:2,revertLane:bd(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},$s(e)){if(t)throw Error(s(479))}else t=au(e,a,o,2),t!==null&&yn(t,e,2)}function $s(e){var t=e.alternate;return e===$e||t!==null&&t===$e}function jh(e,t){Nr=Gs=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Nh(e,t,a){if((a&4194048)!==0){var o=t.lanes;o&=e.pendingLanes,a|=o,t.lanes=a,cn(e,a)}}var Mo={readContext:on,use:Ks,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useLayoutEffect:qt,useInsertionEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useSyncExternalStore:qt,useId:qt,useHostTransitionStatus:qt,useFormState:qt,useActionState:qt,useOptimistic:qt,useMemoCache:qt,useCacheRefresh:qt};Mo.useEffectEvent=qt;var Rh={readContext:on,use:Ks,useCallback:function(e,t){return fn().memoizedState=[e,t===void 0?null:t],e},useContext:on,useEffect:mh,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Qs(4194308,4,bh.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Qs(4194308,4,e,t)},useInsertionEffect:function(e,t){Qs(4,2,e,t)},useMemo:function(e,t){var a=fn();t=t===void 0?null:t;var o=e();if(Hi){_e(!0);try{e()}finally{_e(!1)}}return a.memoizedState=[o,t],o},useReducer:function(e,t,a){var o=fn();if(a!==void 0){var u=a(t);if(Hi){_e(!0);try{a(t)}finally{_e(!1)}}}else u=t;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=$1.bind(null,$e,e),[o.memoizedState,e]},useRef:function(e){var t=fn();return e={current:e},t.memoizedState=e},useState:function(e){e=zu(e);var t=e.queue,a=Ch.bind(null,$e,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:Iu,useDeferredValue:function(e,t){var a=fn();return Bu(a,e,t)},useTransition:function(){var e=zu(!1);return e=Sh.bind(null,$e,e.queue,!0,!1),fn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var o=$e,u=fn();if(ft){if(a===void 0)throw Error(s(407));a=a()}else{if(a=t(),zt===null)throw Error(s(349));(ut&127)!==0||Jm(o,t,a)}u.memoizedState=a;var m={value:a,getSnapshot:t};return u.queue=m,mh(eh.bind(null,o,m,e),[e]),o.flags|=2048,Or(9,{destroy:void 0},$m.bind(null,o,m,a,t),null),a},useId:function(){var e=fn(),t=zt.identifierPrefix;if(ft){var a=la,o=sa;a=(o&~(1<<32-Oe(o)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Xs++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=G1++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Uu,useFormState:ch,useActionState:ch,useOptimistic:function(e){var t=fn();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Pu.bind(null,$e,!0,a),a.dispatch=t,[e,t]},useMemoCache:Nu,useCacheRefresh:function(){return fn().memoizedState=J1.bind(null,$e)},useEffectEvent:function(e){var t=fn(),a={impl:e};return t.memoizedState=a,function(){if((wt&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},qu={readContext:on,use:Ks,useCallback:yh,useContext:on,useEffect:Du,useImperativeHandle:xh,useInsertionEffect:gh,useLayoutEffect:vh,useMemo:wh,useReducer:Ws,useRef:ph,useState:function(){return Ws(Oa)},useDebugValue:Iu,useDeferredValue:function(e,t){var a=Vt();return Eh(a,Ct.memoizedState,e,t)},useTransition:function(){var e=Ws(Oa)[0],t=Vt().memoizedState;return[typeof e=="boolean"?e:Oo(e),t]},useSyncExternalStore:Qm,useId:_h,useHostTransitionStatus:Uu,useFormState:uh,useActionState:uh,useOptimistic:function(e,t){var a=Vt();return ah(a,Ct,e,t)},useMemoCache:Nu,useCacheRefresh:Ah};qu.useEffectEvent=hh;var Oh={readContext:on,use:Ks,useCallback:yh,useContext:on,useEffect:Du,useImperativeHandle:xh,useInsertionEffect:gh,useLayoutEffect:vh,useMemo:wh,useReducer:Ou,useRef:ph,useState:function(){return Ou(Oa)},useDebugValue:Iu,useDeferredValue:function(e,t){var a=Vt();return Ct===null?Bu(a,e,t):Eh(a,Ct.memoizedState,e,t)},useTransition:function(){var e=Ou(Oa)[0],t=Vt().memoizedState;return[typeof e=="boolean"?e:Oo(e),t]},useSyncExternalStore:Qm,useId:_h,useHostTransitionStatus:Uu,useFormState:fh,useActionState:fh,useOptimistic:function(e,t){var a=Vt();return Ct!==null?ah(a,Ct,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Nu,useCacheRefresh:Ah};Oh.useEffectEvent=hh;function Hu(e,t,a,o){t=e.memoizedState,a=a(o,t),a=a==null?t:h({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Fu={enqueueSetState:function(e,t,a){e=e._reactInternals;var o=On(),u=ni(o);u.payload=t,a!=null&&(u.callback=a),t=ai(e,u,o),t!==null&&(yn(t,e,o),Co(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var o=On(),u=ni(o);u.tag=1,u.payload=t,a!=null&&(u.callback=a),t=ai(e,u,o),t!==null&&(yn(t,e,o),Co(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=On(),o=ni(a);o.tag=2,t!=null&&(o.callback=t),t=ai(e,o,a),t!==null&&(yn(t,e,a),Co(t,e,a))}};function zh(e,t,a,o,u,m,A){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,m,A):t.prototype&&t.prototype.isPureReactComponent?!yo(a,o)||!yo(u,m):!0}function Mh(e,t,a,o){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,o),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,o),t.state!==e&&Fu.enqueueReplaceState(t,t.state,null)}function Fi(e,t){var a=t;if("ref"in t){a={};for(var o in t)o!=="ref"&&(a[o]=t[o])}if(e=e.defaultProps){a===t&&(a=h({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Dh(e){Rs(e)}function Ih(e){console.error(e)}function Bh(e){Rs(e)}function el(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(o){setTimeout(function(){throw o})}}function Lh(e,t,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Vu(e,t,a){return a=ni(a),a.tag=3,a.payload={element:null},a.callback=function(){el(e,t)},a}function Uh(e){return e=ni(e),e.tag=3,e}function Ph(e,t,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var m=o.value;e.payload=function(){return u(m)},e.callback=function(){Lh(t,a,o)}}var A=a.stateNode;A!==null&&typeof A.componentDidCatch=="function"&&(e.callback=function(){Lh(t,a,o),typeof u!="function"&&(ci===null?ci=new Set([this]):ci.add(this));var q=o.stack;this.componentDidCatch(o.value,{componentStack:q!==null?q:""})})}function ew(e,t,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(t=a.alternate,t!==null&&kr(t,a,u,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:return Fn===null?fl():a.alternate===null&&Ht===0&&(Ht=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===qs?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([o]):t.add(o),hd(e,o,u)),!1;case 22:return a.flags|=65536,o===qs?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([o]):a.add(o)),hd(e,o,u)),!1}throw Error(s(435,a.tag))}return hd(e,o,u),fl(),!1}if(ft)return t=Cn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=u,o!==cu&&(e=Error(s(422),{cause:o}),So(Un(e,a)))):(o!==cu&&(t=Error(s(423),{cause:o}),So(Un(t,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=Un(o,a),u=Vu(e.stateNode,o,u),yu(e,u),Ht!==4&&(Ht=2)),!1;var m=Error(s(520),{cause:o});if(m=Un(m,a),Ho===null?Ho=[m]:Ho.push(m),Ht!==4&&(Ht=2),t===null)return!0;o=Un(o,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Vu(a.stateNode,o,e),yu(a,e),!1;case 1:if(t=a.type,m=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(ci===null||!ci.has(m))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Uh(u),Ph(u,e,a,o),yu(a,u),!1}a=a.return}while(a!==null);return!1}var Yu=Error(s(461)),Zt=!1;function sn(e,t,a,o){t.child=e===null?Vm(t,null,a,o):qi(t,e.child,a,o)}function qh(e,t,a,o,u){a=a.render;var m=t.ref;if("ref"in o){var A={};for(var q in o)q!=="ref"&&(A[q]=o[q])}else A=o;return Bi(t),o=_u(e,t,a,A,m,u),q=Au(),e!==null&&!Zt?(Cu(e,t,u),za(e,t,u)):(ft&&q&&su(t),t.flags|=1,sn(e,t,o,u),t.child)}function Hh(e,t,a,o,u){if(e===null){var m=a.type;return typeof m=="function"&&!iu(m)&&m.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=m,Fh(e,t,m,o,u)):(e=Ds(a.type,null,o,t,t.mode,u),e.ref=t.ref,e.return=t,t.child=e)}if(m=e.child,!$u(e,u)){var A=m.memoizedProps;if(a=a.compare,a=a!==null?a:yo,a(A,o)&&e.ref===t.ref)return za(e,t,u)}return t.flags|=1,e=Aa(m,o),e.ref=t.ref,e.return=t,t.child=e}function Fh(e,t,a,o,u){if(e!==null){var m=e.memoizedProps;if(yo(m,o)&&e.ref===t.ref)if(Zt=!1,t.pendingProps=o=m,$u(e,u))(e.flags&131072)!==0&&(Zt=!0);else return t.lanes=e.lanes,za(e,t,u)}return Gu(e,t,a,o,u)}function Vh(e,t,a,o){var u=o.children,m=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((t.flags&128)!==0){if(m=m!==null?m.baseLanes|a:a,e!==null){for(o=t.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~m}else o=0,t.child=null;return Yh(e,t,m,a,o)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Us(t,m!==null?m.cachePool:null),m!==null?Xm(t,m):Eu(),Zm(t);else return o=t.lanes=536870912,Yh(e,t,m!==null?m.baseLanes|a:a,a,o)}else m!==null?(Us(t,m.cachePool),Xm(t,m),ri(),t.memoizedState=null):(e!==null&&Us(t,null),Eu(),ri());return sn(e,t,u,a),t.child}function Do(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Yh(e,t,a,o,u){var m=gu();return m=m===null?null:{parent:Gt._currentValue,pool:m},t.memoizedState={baseLanes:a,cachePool:m},e!==null&&Us(t,null),Eu(),Zm(t),e!==null&&kr(e,t,o,!0),t.childLanes=u,null}function tl(e,t){return t=al({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gh(e,t,a){return qi(t,e.child,null,a),e=tl(t,t.pendingProps),e.flags|=2,jn(t),t.memoizedState=null,e}function tw(e,t,a){var o=t.pendingProps,u=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ft){if(o.mode==="hidden")return e=tl(t,o),t.lanes=536870912,Do(null,e);if(ku(t),(e=It)?(e=iv(e,Hn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qa!==null?{id:sa,overflow:la}:null,retryLane:536870912,hydrationErrors:null},a=jm(e),a.return=t,t.child=a,rn=t,It=null)):e=null,e===null)throw $a(t);return t.lanes=536870912,null}return tl(t,o)}var m=e.memoizedState;if(m!==null){var A=m.dehydrated;if(ku(t),u)if(t.flags&256)t.flags&=-257,t=Gh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(Zt||kr(e,t,a,!1),u=(a&e.childLanes)!==0,Zt||u){if(o=zt,o!==null&&(A=tn(o,a),A!==0&&A!==m.retryLane))throw m.retryLane=A,zi(e,A),yn(o,e,A),Yu;fl(),t=Gh(e,t,a)}else e=m.treeContext,It=Vn(A.nextSibling),rn=t,ft=!0,Ja=null,Hn=!1,e!==null&&Om(t,e),t=tl(t,o),t.flags|=4096;return t}return e=Aa(e.child,{mode:o.mode,children:o.children}),e.ref=t.ref,t.child=e,e.return=t,e}function nl(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Gu(e,t,a,o,u){return Bi(t),a=_u(e,t,a,o,void 0,u),o=Au(),e!==null&&!Zt?(Cu(e,t,u),za(e,t,u)):(ft&&o&&su(t),t.flags|=1,sn(e,t,a,u),t.child)}function Xh(e,t,a,o,u,m){return Bi(t),t.updateQueue=null,a=Wm(t,o,a,u),Km(e),o=Au(),e!==null&&!Zt?(Cu(e,t,m),za(e,t,m)):(ft&&o&&su(t),t.flags|=1,sn(e,t,a,m),t.child)}function Zh(e,t,a,o,u){if(Bi(t),t.stateNode===null){var m=yr,A=a.contextType;typeof A=="object"&&A!==null&&(m=on(A)),m=new a(o,m),t.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Fu,t.stateNode=m,m._reactInternals=t,m=t.stateNode,m.props=o,m.state=t.memoizedState,m.refs={},bu(t),A=a.contextType,m.context=typeof A=="object"&&A!==null?on(A):yr,m.state=t.memoizedState,A=a.getDerivedStateFromProps,typeof A=="function"&&(Hu(t,a,A,o),m.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(A=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),A!==m.state&&Fu.enqueueReplaceState(m,m.state,null),No(t,o,m,u),jo(),m.state=t.memoizedState),typeof m.componentDidMount=="function"&&(t.flags|=4194308),o=!0}else if(e===null){m=t.stateNode;var q=t.memoizedProps,ee=Fi(a,q);m.props=ee;var he=m.context,we=a.contextType;A=yr,typeof we=="object"&&we!==null&&(A=on(we));var Te=a.getDerivedStateFromProps;we=typeof Te=="function"||typeof m.getSnapshotBeforeUpdate=="function",q=t.pendingProps!==q,we||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(q||he!==A)&&Mh(t,m,o,A),ti=!1;var ve=t.memoizedState;m.state=ve,No(t,o,m,u),jo(),he=t.memoizedState,q||ve!==he||ti?(typeof Te=="function"&&(Hu(t,a,Te,o),he=t.memoizedState),(ee=ti||zh(t,a,ee,o,ve,he,A))?(we||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(t.flags|=4194308)):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=o,t.memoizedState=he),m.props=o,m.state=he,m.context=A,o=ee):(typeof m.componentDidMount=="function"&&(t.flags|=4194308),o=!1)}else{m=t.stateNode,xu(e,t),A=t.memoizedProps,we=Fi(a,A),m.props=we,Te=t.pendingProps,ve=m.context,he=a.contextType,ee=yr,typeof he=="object"&&he!==null&&(ee=on(he)),q=a.getDerivedStateFromProps,(he=typeof q=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(A!==Te||ve!==ee)&&Mh(t,m,o,ee),ti=!1,ve=t.memoizedState,m.state=ve,No(t,o,m,u),jo();var xe=t.memoizedState;A!==Te||ve!==xe||ti||e!==null&&e.dependencies!==null&&Bs(e.dependencies)?(typeof q=="function"&&(Hu(t,a,q,o),xe=t.memoizedState),(we=ti||zh(t,a,we,o,ve,xe,ee)||e!==null&&e.dependencies!==null&&Bs(e.dependencies))?(he||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(o,xe,ee),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(o,xe,ee)),typeof m.componentDidUpdate=="function"&&(t.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof m.componentDidUpdate!="function"||A===e.memoizedProps&&ve===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||A===e.memoizedProps&&ve===e.memoizedState||(t.flags|=1024),t.memoizedProps=o,t.memoizedState=xe),m.props=o,m.state=xe,m.context=ee,o=we):(typeof m.componentDidUpdate!="function"||A===e.memoizedProps&&ve===e.memoizedState||(t.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||A===e.memoizedProps&&ve===e.memoizedState||(t.flags|=1024),o=!1)}return m=o,nl(e,t),o=(t.flags&128)!==0,m||o?(m=t.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:m.render(),t.flags|=1,e!==null&&o?(t.child=qi(t,e.child,null,u),t.child=qi(t,null,a,u)):sn(e,t,a,u),t.memoizedState=m.state,e=t.child):e=za(e,t,u),e}function Kh(e,t,a,o){return Di(),t.flags|=256,sn(e,t,a,o),t.child}var Xu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zu(e){return{baseLanes:e,cachePool:Lm()}}function Ku(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Rn),e}function Wh(e,t,a){var o=t.pendingProps,u=!1,m=(t.flags&128)!==0,A;if((A=m)||(A=e!==null&&e.memoizedState===null?!1:(Ft.current&2)!==0),A&&(u=!0,t.flags&=-129),A=(t.flags&32)!==0,t.flags&=-33,e===null){if(ft){if(u?ii(t):ri(),(e=It)?(e=iv(e,Hn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qa!==null?{id:sa,overflow:la}:null,retryLane:536870912,hydrationErrors:null},a=jm(e),a.return=t,t.child=a,rn=t,It=null)):e=null,e===null)throw $a(t);return Rd(e)?t.lanes=32:t.lanes=536870912,null}var q=o.children;return o=o.fallback,u?(ri(),u=t.mode,q=al({mode:"hidden",children:q},u),o=Mi(o,u,a,null),q.return=t,o.return=t,q.sibling=o,t.child=q,o=t.child,o.memoizedState=Zu(a),o.childLanes=Ku(e,A,a),t.memoizedState=Xu,Do(null,o)):(ii(t),Wu(t,q))}var ee=e.memoizedState;if(ee!==null&&(q=ee.dehydrated,q!==null)){if(m)t.flags&256?(ii(t),t.flags&=-257,t=Qu(e,t,a)):t.memoizedState!==null?(ri(),t.child=e.child,t.flags|=128,t=null):(ri(),q=o.fallback,u=t.mode,o=al({mode:"visible",children:o.children},u),q=Mi(q,u,a,null),q.flags|=2,o.return=t,q.return=t,o.sibling=q,t.child=o,qi(t,e.child,null,a),o=t.child,o.memoizedState=Zu(a),o.childLanes=Ku(e,A,a),t.memoizedState=Xu,t=Do(null,o));else if(ii(t),Rd(q)){if(A=q.nextSibling&&q.nextSibling.dataset,A)var he=A.dgst;A=he,o=Error(s(419)),o.stack="",o.digest=A,So({value:o,source:null,stack:null}),t=Qu(e,t,a)}else if(Zt||kr(e,t,a,!1),A=(a&e.childLanes)!==0,Zt||A){if(A=zt,A!==null&&(o=tn(A,a),o!==0&&o!==ee.retryLane))throw ee.retryLane=o,zi(e,o),yn(A,e,o),Yu;Nd(q)||fl(),t=Qu(e,t,a)}else Nd(q)?(t.flags|=192,t.child=e.child,t=null):(e=ee.treeContext,It=Vn(q.nextSibling),rn=t,ft=!0,Ja=null,Hn=!1,e!==null&&Om(t,e),t=Wu(t,o.children),t.flags|=4096);return t}return u?(ri(),q=o.fallback,u=t.mode,ee=e.child,he=ee.sibling,o=Aa(ee,{mode:"hidden",children:o.children}),o.subtreeFlags=ee.subtreeFlags&65011712,he!==null?q=Aa(he,q):(q=Mi(q,u,a,null),q.flags|=2),q.return=t,o.return=t,o.sibling=q,t.child=o,Do(null,o),o=t.child,q=e.child.memoizedState,q===null?q=Zu(a):(u=q.cachePool,u!==null?(ee=Gt._currentValue,u=u.parent!==ee?{parent:ee,pool:ee}:u):u=Lm(),q={baseLanes:q.baseLanes|a,cachePool:u}),o.memoizedState=q,o.childLanes=Ku(e,A,a),t.memoizedState=Xu,Do(e.child,o)):(ii(t),a=e.child,e=a.sibling,a=Aa(a,{mode:"visible",children:o.children}),a.return=t,a.sibling=null,e!==null&&(A=t.deletions,A===null?(t.deletions=[e],t.flags|=16):A.push(e)),t.child=a,t.memoizedState=null,a)}function Wu(e,t){return t=al({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function al(e,t){return e=An(22,e,null,t),e.lanes=0,e}function Qu(e,t,a){return qi(t,e.child,null,a),e=Wu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Qh(e,t,a){e.lanes|=t;var o=e.alternate;o!==null&&(o.lanes|=t),fu(e.return,t,a)}function Ju(e,t,a,o,u,m){var A=e.memoizedState;A===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:m}:(A.isBackwards=t,A.rendering=null,A.renderingStartTime=0,A.last=o,A.tail=a,A.tailMode=u,A.treeForkCount=m)}function Jh(e,t,a){var o=t.pendingProps,u=o.revealOrder,m=o.tail;o=o.children;var A=Ft.current,q=(A&2)!==0;if(q?(A=A&1|2,t.flags|=128):A&=1,te(Ft,A),sn(e,t,o,a),o=ft?Eo:0,!q&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qh(e,a,t);else if(e.tag===19)Qh(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=t.child,u=null;a!==null;)e=a.alternate,e!==null&&Ys(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=t.child,t.child=null):(u=a.sibling,a.sibling=null),Ju(t,!1,u,a,m,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=t.child,t.child=null;u!==null;){if(e=u.alternate,e!==null&&Ys(e)===null){t.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Ju(t,!0,a,null,m,o);break;case"together":Ju(t,!1,null,null,void 0,o);break;default:t.memoizedState=null}return t.child}function za(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),li|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(kr(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,a=Aa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Aa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function $u(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Bs(e)))}function nw(e,t,a){switch(t.tag){case 3:ue(t,t.stateNode.containerInfo),ei(t,Gt,e.memoizedState.cache),Di();break;case 27:case 5:Re(t);break;case 4:ue(t,t.stateNode.containerInfo);break;case 10:ei(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ku(t),null;break;case 13:var o=t.memoizedState;if(o!==null)return o.dehydrated!==null?(ii(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Wh(e,t,a):(ii(t),e=za(e,t,a),e!==null?e.sibling:null);ii(t);break;case 19:var u=(e.flags&128)!==0;if(o=(a&t.childLanes)!==0,o||(kr(e,t,a,!1),o=(a&t.childLanes)!==0),u){if(o)return Jh(e,t,a);t.flags|=128}if(u=t.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),te(Ft,Ft.current),o)break;return null;case 22:return t.lanes=0,Vh(e,t,a,t.pendingProps);case 24:ei(t,Gt,e.memoizedState.cache)}return za(e,t,a)}function $h(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Zt=!0;else{if(!$u(e,a)&&(t.flags&128)===0)return Zt=!1,nw(e,t,a);Zt=(e.flags&131072)!==0}else Zt=!1,ft&&(t.flags&1048576)!==0&&Rm(t,Eo,t.index);switch(t.lanes=0,t.tag){case 16:e:{var o=t.pendingProps;if(e=Ui(t.elementType),t.type=e,typeof e=="function")iu(e)?(o=Fi(e,o),t.tag=1,t=Zh(null,t,e,o,a)):(t.tag=0,t=Gu(null,t,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===N){t.tag=11,t=qh(null,t,e,o,a);break e}else if(u===L){t.tag=14,t=Hh(null,t,e,o,a);break e}}throw t=S(e)||e,Error(s(306,t,""))}}return t;case 0:return Gu(e,t,t.type,t.pendingProps,a);case 1:return o=t.type,u=Fi(o,t.pendingProps),Zh(e,t,o,u,a);case 3:e:{if(ue(t,t.stateNode.containerInfo),e===null)throw Error(s(387));o=t.pendingProps;var m=t.memoizedState;u=m.element,xu(e,t),No(t,o,null,a);var A=t.memoizedState;if(o=A.cache,ei(t,Gt,o),o!==m.cache&&pu(t,[Gt],a,!0),jo(),o=A.element,m.isDehydrated)if(m={element:o,isDehydrated:!1,cache:A.cache},t.updateQueue.baseState=m,t.memoizedState=m,t.flags&256){t=Kh(e,t,o,a);break e}else if(o!==u){u=Un(Error(s(424)),t),So(u),t=Kh(e,t,o,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(It=Vn(e.firstChild),rn=t,ft=!0,Ja=null,Hn=!0,a=Vm(t,null,o,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Di(),o===u){t=za(e,t,a);break e}sn(e,t,o,a)}t=t.child}return t;case 26:return nl(e,t),e===null?(a=uv(t.type,null,t.pendingProps,null))?t.memoizedState=a:ft||(a=t.type,e=t.pendingProps,o=xl(ce.current).createElement(a),o[Qt]=t,o[un]=e,ln(o,a,e),nn(o),t.stateNode=o):t.memoizedState=uv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Re(t),e===null&&ft&&(o=t.stateNode=sv(t.type,t.pendingProps,ce.current),rn=t,Hn=!0,u=It,pi(t.type)?(Od=u,It=Vn(o.firstChild)):It=u),sn(e,t,t.pendingProps.children,a),nl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ft&&((u=o=It)&&(o=Ow(o,t.type,t.pendingProps,Hn),o!==null?(t.stateNode=o,rn=t,It=Vn(o.firstChild),Hn=!1,u=!0):u=!1),u||$a(t)),Re(t),u=t.type,m=t.pendingProps,A=e!==null?e.memoizedProps:null,o=m.children,Ad(u,m)?o=null:A!==null&&Ad(u,A)&&(t.flags|=32),t.memoizedState!==null&&(u=_u(e,t,X1,null,null,a),Wo._currentValue=u),nl(e,t),sn(e,t,o,a),t.child;case 6:return e===null&&ft&&((e=a=It)&&(a=zw(a,t.pendingProps,Hn),a!==null?(t.stateNode=a,rn=t,It=null,e=!0):e=!1),e||$a(t)),null;case 13:return Wh(e,t,a);case 4:return ue(t,t.stateNode.containerInfo),o=t.pendingProps,e===null?t.child=qi(t,null,o,a):sn(e,t,o,a),t.child;case 11:return qh(e,t,t.type,t.pendingProps,a);case 7:return sn(e,t,t.pendingProps,a),t.child;case 8:return sn(e,t,t.pendingProps.children,a),t.child;case 12:return sn(e,t,t.pendingProps.children,a),t.child;case 10:return o=t.pendingProps,ei(t,t.type,o.value),sn(e,t,o.children,a),t.child;case 9:return u=t.type._context,o=t.pendingProps.children,Bi(t),u=on(u),o=o(u),t.flags|=1,sn(e,t,o,a),t.child;case 14:return Hh(e,t,t.type,t.pendingProps,a);case 15:return Fh(e,t,t.type,t.pendingProps,a);case 19:return Jh(e,t,a);case 31:return tw(e,t,a);case 22:return Vh(e,t,a,t.pendingProps);case 24:return Bi(t),o=on(Gt),e===null?(u=gu(),u===null&&(u=zt,m=mu(),u.pooledCache=m,m.refCount++,m!==null&&(u.pooledCacheLanes|=a),u=m),t.memoizedState={parent:o,cache:u},bu(t),ei(t,Gt,u)):((e.lanes&a)!==0&&(xu(e,t),No(t,null,null,a),jo()),u=e.memoizedState,m=t.memoizedState,u.parent!==o?(u={parent:o,cache:o},t.memoizedState=u,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=u),ei(t,Gt,o)):(o=m.cache,ei(t,Gt,o),o!==u.cache&&pu(t,[Gt],a,!0))),sn(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function Ma(e){e.flags|=4}function ed(e,t,a,o,u){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(_g())e.flags|=8192;else throw Pi=qs,vu}else e.flags&=-16777217}function eg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!hv(t))if(_g())e.flags|=8192;else throw Pi=qs,vu}function il(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Ye():536870912,e.lanes|=t,Ir|=t)}function Io(e,t){if(!ft)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null}}function Bt(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(t)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&65011712,o|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,t}function aw(e,t,a){var o=t.pendingProps;switch(lu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bt(t),null;case 1:return Bt(t),null;case 3:return a=t.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),t.memoizedState.cache!==o&&(t.flags|=2048),Na(Gt),Ee(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Sr(t)?Ma(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,uu())),Bt(t),null;case 26:var u=t.type,m=t.memoizedState;return e===null?(Ma(t),m!==null?(Bt(t),eg(t,m)):(Bt(t),ed(t,u,null,o,a))):m?m!==e.memoizedState?(Ma(t),Bt(t),eg(t,m)):(Bt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==o&&Ma(t),Bt(t),ed(t,u,e,o,a)),null;case 27:if(Me(t),a=ce.current,u=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ma(t);else{if(!o){if(t.stateNode===null)throw Error(s(166));return Bt(t),null}e=$.current,Sr(t)?zm(t):(e=sv(u,o,a),t.stateNode=e,Ma(t))}return Bt(t),null;case 5:if(Me(t),u=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==o&&Ma(t);else{if(!o){if(t.stateNode===null)throw Error(s(166));return Bt(t),null}if(m=$.current,Sr(t))zm(t);else{var A=xl(ce.current);switch(m){case 1:m=A.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:m=A.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":m=A.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":m=A.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":m=A.createElement("div"),m.innerHTML="<script><\/script>",m=m.removeChild(m.firstChild);break;case"select":m=typeof o.is=="string"?A.createElement("select",{is:o.is}):A.createElement("select"),o.multiple?m.multiple=!0:o.size&&(m.size=o.size);break;default:m=typeof o.is=="string"?A.createElement(u,{is:o.is}):A.createElement(u)}}m[Qt]=t,m[un]=o;e:for(A=t.child;A!==null;){if(A.tag===5||A.tag===6)m.appendChild(A.stateNode);else if(A.tag!==4&&A.tag!==27&&A.child!==null){A.child.return=A,A=A.child;continue}if(A===t)break e;for(;A.sibling===null;){if(A.return===null||A.return===t)break e;A=A.return}A.sibling.return=A.return,A=A.sibling}t.stateNode=m;e:switch(ln(m,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Ma(t)}}return Bt(t),ed(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==o&&Ma(t);else{if(typeof o!="string"&&t.stateNode===null)throw Error(s(166));if(e=ce.current,Sr(t)){if(e=t.stateNode,a=t.memoizedProps,o=null,u=rn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Qt]=t,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Wg(e.nodeValue,a)),e||$a(t,!0)}else e=xl(e).createTextNode(o),e[Qt]=t,t.stateNode=e}return Bt(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(o=Sr(t),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Qt]=t}else Di(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Bt(t),e=!1}else a=uu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(jn(t),t):(jn(t),null);if((t.flags&128)!==0)throw Error(s(558))}return Bt(t),null;case 13:if(o=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Sr(t),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=t.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Qt]=t}else Di(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Bt(t),u=!1}else u=uu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return t.flags&256?(jn(t),t):(jn(t),null)}return jn(t),(t.flags&128)!==0?(t.lanes=a,t):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=t.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),m=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(m=o.memoizedState.cachePool.pool),m!==u&&(o.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),il(t,t.updateQueue),Bt(t),null);case 4:return Ee(),e===null&&Ed(t.stateNode.containerInfo),Bt(t),null;case 10:return Na(t.type),Bt(t),null;case 19:if(H(Ft),o=t.memoizedState,o===null)return Bt(t),null;if(u=(t.flags&128)!==0,m=o.rendering,m===null)if(u)Io(o,!1);else{if(Ht!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(m=Ys(e),m!==null){for(t.flags|=128,Io(o,!1),e=m.updateQueue,t.updateQueue=e,il(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Cm(a,e),a=a.sibling;return te(Ft,Ft.current&1|2),ft&&Ca(t,o.treeForkCount),t.child}e=e.sibling}o.tail!==null&&de()>cl&&(t.flags|=128,u=!0,Io(o,!1),t.lanes=4194304)}else{if(!u)if(e=Ys(m),e!==null){if(t.flags|=128,u=!0,e=e.updateQueue,t.updateQueue=e,il(t,e),Io(o,!0),o.tail===null&&o.tailMode==="hidden"&&!m.alternate&&!ft)return Bt(t),null}else 2*de()-o.renderingStartTime>cl&&a!==536870912&&(t.flags|=128,u=!0,Io(o,!1),t.lanes=4194304);o.isBackwards?(m.sibling=t.child,t.child=m):(e=o.last,e!==null?e.sibling=m:t.child=m,o.last=m)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=de(),e.sibling=null,a=Ft.current,te(Ft,u?a&1|2:a&1),ft&&Ca(t,o.treeForkCount),e):(Bt(t),null);case 22:case 23:return jn(t),Su(),o=t.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(t.flags|=8192):o&&(t.flags|=8192),o?(a&536870912)!==0&&(t.flags&128)===0&&(Bt(t),t.subtreeFlags&6&&(t.flags|=8192)):Bt(t),a=t.updateQueue,a!==null&&il(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==a&&(t.flags|=2048),e!==null&&H(Li),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Na(Gt),Bt(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function iw(e,t){switch(lu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Na(Gt),Ee(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Me(t),null;case 31:if(t.memoizedState!==null){if(jn(t),t.alternate===null)throw Error(s(340));Di()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(jn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Di()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return H(Ft),null;case 4:return Ee(),null;case 10:return Na(t.type),null;case 22:case 23:return jn(t),Su(),e!==null&&H(Li),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Na(Gt),null;case 25:return null;default:return null}}function tg(e,t){switch(lu(t),t.tag){case 3:Na(Gt),Ee();break;case 26:case 27:case 5:Me(t);break;case 4:Ee();break;case 31:t.memoizedState!==null&&jn(t);break;case 13:jn(t);break;case 19:H(Ft);break;case 10:Na(t.type);break;case 22:case 23:jn(t),Su(),e!==null&&H(Li);break;case 24:Na(Gt)}}function Bo(e,t){try{var a=t.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var m=a.create,A=a.inst;o=m(),A.destroy=o}a=a.next}while(a!==u)}}catch(q){At(t,t.return,q)}}function oi(e,t,a){try{var o=t.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var m=u.next;o=m;do{if((o.tag&e)===e){var A=o.inst,q=A.destroy;if(q!==void 0){A.destroy=void 0,u=t;var ee=a,he=q;try{he()}catch(we){At(u,ee,we)}}}o=o.next}while(o!==m)}}catch(we){At(t,t.return,we)}}function ng(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Gm(t,a)}catch(o){At(e,e.return,o)}}}function ag(e,t,a){a.props=Fi(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){At(e,t,o)}}function Lo(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(u){At(e,t,u)}}function ca(e,t){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){At(e,t,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){At(e,t,u)}else a.current=null}function ig(e){var t=e.type,a=e.memoizedProps,o=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){At(e,e.return,u)}}function td(e,t,a){try{var o=e.stateNode;_w(o,e.type,a,t),o[un]=t}catch(u){At(e,e.return,u)}}function rg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pi(e.type)||e.tag===4}function nd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pi(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ad(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ta));else if(o!==4&&(o===27&&pi(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(ad(e,t,a),e=e.sibling;e!==null;)ad(e,t,a),e=e.sibling}function rl(e,t,a){var o=e.tag;if(o===5||o===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(o!==4&&(o===27&&pi(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(rl(e,t,a),e=e.sibling;e!==null;)rl(e,t,a),e=e.sibling}function og(e){var t=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=t.attributes;u.length;)t.removeAttributeNode(u[0]);ln(t,o,a),t[Qt]=e,t[un]=a}catch(m){At(e,e.return,m)}}var Da=!1,Kt=!1,id=!1,sg=typeof WeakSet=="function"?WeakSet:Set,an=null;function rw(e,t){if(e=e.containerInfo,Td=_l,e=xm(e),Qc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var u=o.anchorOffset,m=o.focusNode;o=o.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var A=0,q=-1,ee=-1,he=0,we=0,Te=e,ve=null;t:for(;;){for(var xe;Te!==a||u!==0&&Te.nodeType!==3||(q=A+u),Te!==m||o!==0&&Te.nodeType!==3||(ee=A+o),Te.nodeType===3&&(A+=Te.nodeValue.length),(xe=Te.firstChild)!==null;)ve=Te,Te=xe;for(;;){if(Te===e)break t;if(ve===a&&++he===u&&(q=A),ve===m&&++we===o&&(ee=A),(xe=Te.nextSibling)!==null)break;Te=ve,ve=Te.parentNode}Te=xe}a=q===-1||ee===-1?null:{start:q,end:ee}}else a=null}a=a||{start:0,end:0}}else a=null;for(_d={focusedElem:e,selectionRange:a},_l=!1,an=t;an!==null;)if(t=an,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,an=e;else for(;an!==null;){switch(t=an,m=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&m!==null){e=void 0,a=t,u=m.memoizedProps,m=m.memoizedState,o=a.stateNode;try{var De=Fi(a.type,u);e=o.getSnapshotBeforeUpdate(De,m),o.__reactInternalSnapshotBeforeUpdate=e}catch(Ge){At(a,a.return,Ge)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)jd(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":jd(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=t.sibling,e!==null){e.return=t.return,an=e;break}an=t.return}}function lg(e,t,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ba(e,a),o&4&&Bo(5,a);break;case 1:if(Ba(e,a),o&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(A){At(a,a.return,A)}else{var u=Fi(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(u,t,e.__reactInternalSnapshotBeforeUpdate)}catch(A){At(a,a.return,A)}}o&64&&ng(a),o&512&&Lo(a,a.return);break;case 3:if(Ba(e,a),o&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Gm(e,t)}catch(A){At(a,a.return,A)}}break;case 27:t===null&&o&4&&og(a);case 26:case 5:Ba(e,a),t===null&&o&4&&ig(a),o&512&&Lo(a,a.return);break;case 12:Ba(e,a);break;case 31:Ba(e,a),o&4&&dg(e,a);break;case 13:Ba(e,a),o&4&&fg(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=mw.bind(null,a),Mw(e,a))));break;case 22:if(o=a.memoizedState!==null||Da,!o){t=t!==null&&t.memoizedState!==null||Kt,u=Da;var m=Kt;Da=o,(Kt=t)&&!m?La(e,a,(a.subtreeFlags&8772)!==0):Ba(e,a),Da=u,Kt=m}break;case 30:break;default:Ba(e,a)}}function cg(e){var t=e.alternate;t!==null&&(e.alternate=null,cg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Mc(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ut=null,gn=!1;function Ia(e,t,a){for(a=a.child;a!==null;)ug(e,t,a),a=a.sibling}function ug(e,t,a){if(ye&&typeof ye.onCommitFiberUnmount=="function")try{ye.onCommitFiberUnmount(He,a)}catch{}switch(a.tag){case 26:Kt||ca(a,t),Ia(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Kt||ca(a,t);var o=Ut,u=gn;pi(a.type)&&(Ut=a.stateNode,gn=!1),Ia(e,t,a),Xo(a.stateNode),Ut=o,gn=u;break;case 5:Kt||ca(a,t);case 6:if(o=Ut,u=gn,Ut=null,Ia(e,t,a),Ut=o,gn=u,Ut!==null)if(gn)try{(Ut.nodeType===9?Ut.body:Ut.nodeName==="HTML"?Ut.ownerDocument.body:Ut).removeChild(a.stateNode)}catch(m){At(a,t,m)}else try{Ut.removeChild(a.stateNode)}catch(m){At(a,t,m)}break;case 18:Ut!==null&&(gn?(e=Ut,nv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Vr(e)):nv(Ut,a.stateNode));break;case 4:o=Ut,u=gn,Ut=a.stateNode.containerInfo,gn=!0,Ia(e,t,a),Ut=o,gn=u;break;case 0:case 11:case 14:case 15:oi(2,a,t),Kt||oi(4,a,t),Ia(e,t,a);break;case 1:Kt||(ca(a,t),o=a.stateNode,typeof o.componentWillUnmount=="function"&&ag(a,t,o)),Ia(e,t,a);break;case 21:Ia(e,t,a);break;case 22:Kt=(o=Kt)||a.memoizedState!==null,Ia(e,t,a),Kt=o;break;default:Ia(e,t,a)}}function dg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Vr(e)}catch(a){At(t,t.return,a)}}}function fg(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Vr(e)}catch(a){At(t,t.return,a)}}function ow(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new sg),t;default:throw Error(s(435,e.tag))}}function ol(e,t){var a=ow(e);t.forEach(function(o){if(!a.has(o)){a.add(o);var u=hw.bind(null,e,o);o.then(u,u)}})}function vn(e,t){var a=t.deletions;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o],m=e,A=t,q=A;e:for(;q!==null;){switch(q.tag){case 27:if(pi(q.type)){Ut=q.stateNode,gn=!1;break e}break;case 5:Ut=q.stateNode,gn=!1;break e;case 3:case 4:Ut=q.stateNode.containerInfo,gn=!0;break e}q=q.return}if(Ut===null)throw Error(s(160));ug(m,A,u),Ut=null,gn=!1,m=u.alternate,m!==null&&(m.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)pg(t,e),t=t.sibling}var $n=null;function pg(e,t){var a=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:vn(t,e),bn(e),o&4&&(oi(3,e,e.return),Bo(3,e),oi(5,e,e.return));break;case 1:vn(t,e),bn(e),o&512&&(Kt||a===null||ca(a,a.return)),o&64&&Da&&(e=e.updateQueue,e!==null&&(o=e.callbacks,o!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var u=$n;if(vn(t,e),bn(e),o&512&&(Kt||a===null||ca(a,a.return)),o&4){var m=a!==null?a.memoizedState:null;if(o=e.memoizedState,a===null)if(o===null)if(e.stateNode===null){e:{o=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(o){case"title":m=u.getElementsByTagName("title")[0],(!m||m[uo]||m[Qt]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=u.createElement(o),u.head.insertBefore(m,u.querySelector("head > title"))),ln(m,o,a),m[Qt]=e,nn(m),o=m;break e;case"link":var A=pv("link","href",u).get(o+(a.href||""));if(A){for(var q=0;q<A.length;q++)if(m=A[q],m.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&m.getAttribute("rel")===(a.rel==null?null:a.rel)&&m.getAttribute("title")===(a.title==null?null:a.title)&&m.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){A.splice(q,1);break t}}m=u.createElement(o),ln(m,o,a),u.head.appendChild(m);break;case"meta":if(A=pv("meta","content",u).get(o+(a.content||""))){for(q=0;q<A.length;q++)if(m=A[q],m.getAttribute("content")===(a.content==null?null:""+a.content)&&m.getAttribute("name")===(a.name==null?null:a.name)&&m.getAttribute("property")===(a.property==null?null:a.property)&&m.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&m.getAttribute("charset")===(a.charSet==null?null:a.charSet)){A.splice(q,1);break t}}m=u.createElement(o),ln(m,o,a),u.head.appendChild(m);break;default:throw Error(s(468,o))}m[Qt]=e,nn(m),o=m}e.stateNode=o}else mv(u,e.type,e.stateNode);else e.stateNode=fv(u,o,e.memoizedProps);else m!==o?(m===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):m.count--,o===null?mv(u,e.type,e.stateNode):fv(u,o,e.memoizedProps)):o===null&&e.stateNode!==null&&td(e,e.memoizedProps,a.memoizedProps)}break;case 27:vn(t,e),bn(e),o&512&&(Kt||a===null||ca(a,a.return)),a!==null&&o&4&&td(e,e.memoizedProps,a.memoizedProps);break;case 5:if(vn(t,e),bn(e),o&512&&(Kt||a===null||ca(a,a.return)),e.flags&32){u=e.stateNode;try{pr(u,"")}catch(De){At(e,e.return,De)}}o&4&&e.stateNode!=null&&(u=e.memoizedProps,td(e,u,a!==null?a.memoizedProps:u)),o&1024&&(id=!0);break;case 6:if(vn(t,e),bn(e),o&4){if(e.stateNode===null)throw Error(s(162));o=e.memoizedProps,a=e.stateNode;try{a.nodeValue=o}catch(De){At(e,e.return,De)}}break;case 3:if(El=null,u=$n,$n=yl(t.containerInfo),vn(t,e),$n=u,bn(e),o&4&&a!==null&&a.memoizedState.isDehydrated)try{Vr(t.containerInfo)}catch(De){At(e,e.return,De)}id&&(id=!1,mg(e));break;case 4:o=$n,$n=yl(e.stateNode.containerInfo),vn(t,e),bn(e),$n=o;break;case 12:vn(t,e),bn(e);break;case 31:vn(t,e),bn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,ol(e,o)));break;case 13:vn(t,e),bn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ll=de()),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,ol(e,o)));break;case 22:u=e.memoizedState!==null;var ee=a!==null&&a.memoizedState!==null,he=Da,we=Kt;if(Da=he||u,Kt=we||ee,vn(t,e),Kt=we,Da=he,bn(e),o&8192)e:for(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,u&&(a===null||ee||Da||Kt||Vi(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){ee=a=t;try{if(m=ee.stateNode,u)A=m.style,typeof A.setProperty=="function"?A.setProperty("display","none","important"):A.display="none";else{q=ee.stateNode;var Te=ee.memoizedProps.style,ve=Te!=null&&Te.hasOwnProperty("display")?Te.display:null;q.style.display=ve==null||typeof ve=="boolean"?"":(""+ve).trim()}}catch(De){At(ee,ee.return,De)}}}else if(t.tag===6){if(a===null){ee=t;try{ee.stateNode.nodeValue=u?"":ee.memoizedProps}catch(De){At(ee,ee.return,De)}}}else if(t.tag===18){if(a===null){ee=t;try{var xe=ee.stateNode;u?av(xe,!0):av(ee.stateNode,!1)}catch(De){At(ee,ee.return,De)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}o&4&&(o=e.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,ol(e,a))));break;case 19:vn(t,e),bn(e),o&4&&(o=e.updateQueue,o!==null&&(e.updateQueue=null,ol(e,o)));break;case 30:break;case 21:break;default:vn(t,e),bn(e)}}function bn(e){var t=e.flags;if(t&2){try{for(var a,o=e.return;o!==null;){if(rg(o)){a=o;break}o=o.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,m=nd(e);rl(e,m,u);break;case 5:var A=a.stateNode;a.flags&32&&(pr(A,""),a.flags&=-33);var q=nd(e);rl(e,q,A);break;case 3:case 4:var ee=a.stateNode.containerInfo,he=nd(e);ad(e,he,ee);break;default:throw Error(s(161))}}catch(we){At(e,e.return,we)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function mg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;mg(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ba(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lg(e,t.alternate,t),t=t.sibling}function Vi(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:oi(4,t,t.return),Vi(t);break;case 1:ca(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&ag(t,t.return,a),Vi(t);break;case 27:Xo(t.stateNode);case 26:case 5:ca(t,t.return),Vi(t);break;case 22:t.memoizedState===null&&Vi(t);break;case 30:Vi(t);break;default:Vi(t)}e=e.sibling}}function La(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var o=t.alternate,u=e,m=t,A=m.flags;switch(m.tag){case 0:case 11:case 15:La(u,m,a),Bo(4,m);break;case 1:if(La(u,m,a),o=m,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(he){At(o,o.return,he)}if(o=m,u=o.updateQueue,u!==null){var q=o.stateNode;try{var ee=u.shared.hiddenCallbacks;if(ee!==null)for(u.shared.hiddenCallbacks=null,u=0;u<ee.length;u++)Ym(ee[u],q)}catch(he){At(o,o.return,he)}}a&&A&64&&ng(m),Lo(m,m.return);break;case 27:og(m);case 26:case 5:La(u,m,a),a&&o===null&&A&4&&ig(m),Lo(m,m.return);break;case 12:La(u,m,a);break;case 31:La(u,m,a),a&&A&4&&dg(u,m);break;case 13:La(u,m,a),a&&A&4&&fg(u,m);break;case 22:m.memoizedState===null&&La(u,m,a),Lo(m,m.return);break;case 30:break;default:La(u,m,a)}t=t.sibling}}function rd(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ko(a))}function od(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ko(e))}function ea(e,t,a,o){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)hg(e,t,a,o),t=t.sibling}function hg(e,t,a,o){var u=t.flags;switch(t.tag){case 0:case 11:case 15:ea(e,t,a,o),u&2048&&Bo(9,t);break;case 1:ea(e,t,a,o);break;case 3:ea(e,t,a,o),u&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ko(e)));break;case 12:if(u&2048){ea(e,t,a,o),e=t.stateNode;try{var m=t.memoizedProps,A=m.id,q=m.onPostCommit;typeof q=="function"&&q(A,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(ee){At(t,t.return,ee)}}else ea(e,t,a,o);break;case 31:ea(e,t,a,o);break;case 13:ea(e,t,a,o);break;case 23:break;case 22:m=t.stateNode,A=t.alternate,t.memoizedState!==null?m._visibility&2?ea(e,t,a,o):Uo(e,t):m._visibility&2?ea(e,t,a,o):(m._visibility|=2,zr(e,t,a,o,(t.subtreeFlags&10256)!==0||!1)),u&2048&&rd(A,t);break;case 24:ea(e,t,a,o),u&2048&&od(t.alternate,t);break;default:ea(e,t,a,o)}}function zr(e,t,a,o,u){for(u=u&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var m=e,A=t,q=a,ee=o,he=A.flags;switch(A.tag){case 0:case 11:case 15:zr(m,A,q,ee,u),Bo(8,A);break;case 23:break;case 22:var we=A.stateNode;A.memoizedState!==null?we._visibility&2?zr(m,A,q,ee,u):Uo(m,A):(we._visibility|=2,zr(m,A,q,ee,u)),u&&he&2048&&rd(A.alternate,A);break;case 24:zr(m,A,q,ee,u),u&&he&2048&&od(A.alternate,A);break;default:zr(m,A,q,ee,u)}t=t.sibling}}function Uo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,o=t,u=o.flags;switch(o.tag){case 22:Uo(a,o),u&2048&&rd(o.alternate,o);break;case 24:Uo(a,o),u&2048&&od(o.alternate,o);break;default:Uo(a,o)}t=t.sibling}}var Po=8192;function Mr(e,t,a){if(e.subtreeFlags&Po)for(e=e.child;e!==null;)gg(e,t,a),e=e.sibling}function gg(e,t,a){switch(e.tag){case 26:Mr(e,t,a),e.flags&Po&&e.memoizedState!==null&&Gw(a,$n,e.memoizedState,e.memoizedProps);break;case 5:Mr(e,t,a);break;case 3:case 4:var o=$n;$n=yl(e.stateNode.containerInfo),Mr(e,t,a),$n=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=Po,Po=16777216,Mr(e,t,a),Po=o):Mr(e,t,a));break;default:Mr(e,t,a)}}function vg(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function qo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];an=o,xg(o,e)}vg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)bg(e),e=e.sibling}function bg(e){switch(e.tag){case 0:case 11:case 15:qo(e),e.flags&2048&&oi(9,e,e.return);break;case 3:qo(e);break;case 12:qo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,sl(e)):qo(e);break;default:qo(e)}}function sl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var o=t[a];an=o,xg(o,e)}vg(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:oi(8,t,t.return),sl(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,sl(t));break;default:sl(t)}e=e.sibling}}function xg(e,t){for(;an!==null;){var a=an;switch(a.tag){case 0:case 11:case 15:oi(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:ko(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,an=o;else e:for(a=e;an!==null;){o=an;var u=o.sibling,m=o.return;if(cg(o),o===a){an=null;break e}if(u!==null){u.return=m,an=u;break e}an=m}}}var sw={getCacheForType:function(e){var t=on(Gt),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return on(Gt).controller.signal}},lw=typeof WeakMap=="function"?WeakMap:Map,wt=0,zt=null,st=null,ut=0,_t=0,Nn=null,si=!1,Dr=!1,sd=!1,Ua=0,Ht=0,li=0,Yi=0,ld=0,Rn=0,Ir=0,Ho=null,xn=null,cd=!1,ll=0,yg=0,cl=1/0,ul=null,ci=null,Jt=0,ui=null,Br=null,Pa=0,ud=0,dd=null,wg=null,Fo=0,fd=null;function On(){return(wt&2)!==0&&ut!==0?ut&-ut:I.T!==null?bd():co()}function Eg(){if(Rn===0)if((ut&536870912)===0||ft){var e=Qe;Qe<<=1,(Qe&3932160)===0&&(Qe=262144),Rn=e}else Rn=536870912;return e=Cn.current,e!==null&&(e.flags|=32),Rn}function yn(e,t,a){(e===zt&&(_t===2||_t===9)||e.cancelPendingCommit!==null)&&(Lr(e,0),di(e,ut,Rn,!1)),at(e,a),((wt&2)===0||e!==zt)&&(e===zt&&((wt&2)===0&&(Yi|=a),Ht===4&&di(e,ut,Rn,!1)),ua(e))}function Sg(e,t,a){if((wt&6)!==0)throw Error(s(327));var o=!a&&(t&127)===0&&(t&e.expiredLanes)===0||Ke(e,t),u=o?dw(e,t):md(e,t,!0),m=o;do{if(u===0){Dr&&!o&&di(e,t,0,!1);break}else{if(a=e.current.alternate,m&&!cw(a)){u=md(e,t,!1),m=!1;continue}if(u===2){if(m=t,e.errorRecoveryDisabledLanes&m)var A=0;else A=e.pendingLanes&-536870913,A=A!==0?A:A&536870912?536870912:0;if(A!==0){t=A;e:{var q=e;u=Ho;var ee=q.current.memoizedState.isDehydrated;if(ee&&(Lr(q,A).flags|=256),A=md(q,A,!1),A!==2){if(sd&&!ee){q.errorRecoveryDisabledLanes|=m,Yi|=m,u=4;break e}m=xn,xn=u,m!==null&&(xn===null?xn=m:xn.push.apply(xn,m))}u=A}if(m=!1,u!==2)continue}}if(u===1){Lr(e,0),di(e,t,0,!0);break}e:{switch(o=e,m=u,m){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:di(o,t,Rn,!si);break e;case 2:xn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(u=ll+300-de(),10<u)){if(di(o,t,Rn,!si),Le(o,0,!0)!==0)break e;Pa=t,o.timeoutHandle=ev(kg.bind(null,o,a,xn,ul,cd,t,Rn,Yi,Ir,si,m,"Throttled",-0,0),u);break e}kg(o,a,xn,ul,cd,t,Rn,Yi,Ir,si,m,null,-0,0)}}break}while(!0);ua(e)}function kg(e,t,a,o,u,m,A,q,ee,he,we,Te,ve,xe){if(e.timeoutHandle=-1,Te=t.subtreeFlags,Te&8192||(Te&16785408)===16785408){Te={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ta},gg(t,m,Te);var De=(m&62914560)===m?ll-de():(m&4194048)===m?yg-de():0;if(De=Xw(Te,De),De!==null){Pa=m,e.cancelPendingCommit=De(Og.bind(null,e,t,m,a,o,u,A,q,ee,we,Te,null,ve,xe)),di(e,m,A,!he);return}}Og(e,t,m,a,o,u,A,q,ee)}function cw(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],m=u.getSnapshot;u=u.value;try{if(!_n(m(),u))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function di(e,t,a,o){t&=~ld,t&=~Yi,e.suspendedLanes|=t,e.pingedLanes&=~t,o&&(e.warmLanes|=t),o=e.expirationTimes;for(var u=t;0<u;){var m=31-Oe(u),A=1<<m;o[m]=-1,u&=~A}a!==0&&Qn(e,a,t)}function dl(){return(wt&6)===0?(Vo(0),!1):!0}function pd(){if(st!==null){if(_t===0)var e=st.return;else e=st,ja=Ii=null,ju(e),Cr=null,_o=0,e=st;for(;e!==null;)tg(e.alternate,e),e=e.return;st=null}}function Lr(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,jw(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Pa=0,pd(),zt=e,st=a=Aa(e.current,null),ut=t,_t=0,Nn=null,si=!1,Dr=Ke(e,t),sd=!1,Ir=Rn=ld=Yi=li=Ht=0,xn=Ho=null,cd=!1,(t&8)!==0&&(t|=t&32);var o=e.entangledLanes;if(o!==0)for(e=e.entanglements,o&=t;0<o;){var u=31-Oe(o),m=1<<u;t|=e[u],o&=~m}return Ua=t,Os(),a}function Tg(e,t){$e=null,I.H=Mo,t===Ar||t===Ps?(t=qm(),_t=3):t===vu?(t=qm(),_t=4):_t=t===Yu?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Nn=t,st===null&&(Ht=1,el(e,Un(t,e.current)))}function _g(){var e=Cn.current;return e===null?!0:(ut&4194048)===ut?Fn===null:(ut&62914560)===ut||(ut&536870912)!==0?e===Fn:!1}function Ag(){var e=I.H;return I.H=Mo,e===null?Mo:e}function Cg(){var e=I.A;return I.A=sw,e}function fl(){Ht=4,si||(ut&4194048)!==ut&&Cn.current!==null||(Dr=!0),(li&134217727)===0&&(Yi&134217727)===0||zt===null||di(zt,ut,Rn,!1)}function md(e,t,a){var o=wt;wt|=2;var u=Ag(),m=Cg();(zt!==e||ut!==t)&&(ul=null,Lr(e,t)),t=!1;var A=Ht;e:do try{if(_t!==0&&st!==null){var q=st,ee=Nn;switch(_t){case 8:pd(),A=6;break e;case 3:case 2:case 9:case 6:Cn.current===null&&(t=!0);var he=_t;if(_t=0,Nn=null,Ur(e,q,ee,he),a&&Dr){A=0;break e}break;default:he=_t,_t=0,Nn=null,Ur(e,q,ee,he)}}uw(),A=Ht;break}catch(we){Tg(e,we)}while(!0);return t&&e.shellSuspendCounter++,ja=Ii=null,wt=o,I.H=u,I.A=m,st===null&&(zt=null,ut=0,Os()),A}function uw(){for(;st!==null;)jg(st)}function dw(e,t){var a=wt;wt|=2;var o=Ag(),u=Cg();zt!==e||ut!==t?(ul=null,cl=de()+500,Lr(e,t)):Dr=Ke(e,t);e:do try{if(_t!==0&&st!==null){t=st;var m=Nn;t:switch(_t){case 1:_t=0,Nn=null,Ur(e,t,m,1);break;case 2:case 9:if(Um(m)){_t=0,Nn=null,Ng(t);break}t=function(){_t!==2&&_t!==9||zt!==e||(_t=7),ua(e)},m.then(t,t);break e;case 3:_t=7;break e;case 4:_t=5;break e;case 7:Um(m)?(_t=0,Nn=null,Ng(t)):(_t=0,Nn=null,Ur(e,t,m,7));break;case 5:var A=null;switch(st.tag){case 26:A=st.memoizedState;case 5:case 27:var q=st;if(A?hv(A):q.stateNode.complete){_t=0,Nn=null;var ee=q.sibling;if(ee!==null)st=ee;else{var he=q.return;he!==null?(st=he,pl(he)):st=null}break t}}_t=0,Nn=null,Ur(e,t,m,5);break;case 6:_t=0,Nn=null,Ur(e,t,m,6);break;case 8:pd(),Ht=6;break e;default:throw Error(s(462))}}fw();break}catch(we){Tg(e,we)}while(!0);return ja=Ii=null,I.H=o,I.A=u,wt=a,st!==null?0:(zt=null,ut=0,Os(),Ht)}function fw(){for(;st!==null&&!ae();)jg(st)}function jg(e){var t=$h(e.alternate,e,Ua);e.memoizedProps=e.pendingProps,t===null?pl(e):st=t}function Ng(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Xh(a,t,t.pendingProps,t.type,void 0,ut);break;case 11:t=Xh(a,t,t.pendingProps,t.type.render,t.ref,ut);break;case 5:ju(t);default:tg(a,t),t=st=Cm(t,Ua),t=$h(a,t,Ua)}e.memoizedProps=e.pendingProps,t===null?pl(e):st=t}function Ur(e,t,a,o){ja=Ii=null,ju(t),Cr=null,_o=0;var u=t.return;try{if(ew(e,u,t,a,ut)){Ht=1,el(e,Un(a,e.current)),st=null;return}}catch(m){if(u!==null)throw st=u,m;Ht=1,el(e,Un(a,e.current)),st=null;return}t.flags&32768?(ft||o===1?e=!0:Dr||(ut&536870912)!==0?e=!1:(si=e=!0,(o===2||o===9||o===3||o===6)&&(o=Cn.current,o!==null&&o.tag===13&&(o.flags|=16384))),Rg(t,e)):pl(t)}function pl(e){var t=e;do{if((t.flags&32768)!==0){Rg(t,si);return}e=t.return;var a=aw(t.alternate,t,Ua);if(a!==null){st=a;return}if(t=t.sibling,t!==null){st=t;return}st=t=e}while(t!==null);Ht===0&&(Ht=5)}function Rg(e,t){do{var a=iw(e.alternate,e);if(a!==null){a.flags&=32767,st=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){st=e;return}st=e=a}while(e!==null);Ht=6,st=null}function Og(e,t,a,o,u,m,A,q,ee){e.cancelPendingCommit=null;do ml();while(Jt!==0);if((wt&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));if(m=t.lanes|t.childLanes,m|=nu,Dt(e,a,m,A,q,ee),e===zt&&(st=zt=null,ut=0),Br=t,ui=e,Pa=a,ud=m,dd=u,wg=o,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,gw(Ce,function(){return Bg(),null})):(e.callbackNode=null,e.callbackPriority=0),o=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||o){o=I.T,I.T=null,u=V.p,V.p=2,A=wt,wt|=4;try{rw(e,t,a)}finally{wt=A,V.p=u,I.T=o}}Jt=1,zg(),Mg(),Dg()}}function zg(){if(Jt===1){Jt=0;var e=ui,t=Br,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var o=V.p;V.p=2;var u=wt;wt|=4;try{pg(t,e);var m=_d,A=xm(e.containerInfo),q=m.focusedElem,ee=m.selectionRange;if(A!==q&&q&&q.ownerDocument&&bm(q.ownerDocument.documentElement,q)){if(ee!==null&&Qc(q)){var he=ee.start,we=ee.end;if(we===void 0&&(we=he),"selectionStart"in q)q.selectionStart=he,q.selectionEnd=Math.min(we,q.value.length);else{var Te=q.ownerDocument||document,ve=Te&&Te.defaultView||window;if(ve.getSelection){var xe=ve.getSelection(),De=q.textContent.length,Ge=Math.min(ee.start,De),Nt=ee.end===void 0?Ge:Math.min(ee.end,De);!xe.extend&&Ge>Nt&&(A=Nt,Nt=Ge,Ge=A);var le=vm(q,Ge),ie=vm(q,Nt);if(le&&ie&&(xe.rangeCount!==1||xe.anchorNode!==le.node||xe.anchorOffset!==le.offset||xe.focusNode!==ie.node||xe.focusOffset!==ie.offset)){var me=Te.createRange();me.setStart(le.node,le.offset),xe.removeAllRanges(),Ge>Nt?(xe.addRange(me),xe.extend(ie.node,ie.offset)):(me.setEnd(ie.node,ie.offset),xe.addRange(me))}}}}for(Te=[],xe=q;xe=xe.parentNode;)xe.nodeType===1&&Te.push({element:xe,left:xe.scrollLeft,top:xe.scrollTop});for(typeof q.focus=="function"&&q.focus(),q=0;q<Te.length;q++){var ke=Te[q];ke.element.scrollLeft=ke.left,ke.element.scrollTop=ke.top}}_l=!!Td,_d=Td=null}finally{wt=u,V.p=o,I.T=a}}e.current=t,Jt=2}}function Mg(){if(Jt===2){Jt=0;var e=ui,t=Br,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var o=V.p;V.p=2;var u=wt;wt|=4;try{lg(e,t.alternate,t)}finally{wt=u,V.p=o,I.T=a}}Jt=3}}function Dg(){if(Jt===4||Jt===3){Jt=0,re();var e=ui,t=Br,a=Pa,o=wg;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Jt=5:(Jt=0,Br=ui=null,Ig(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(ci=null),Tn(a),t=t.stateNode,ye&&typeof ye.onCommitFiberRoot=="function")try{ye.onCommitFiberRoot(He,t,void 0,(t.current.flags&128)===128)}catch{}if(o!==null){t=I.T,u=V.p,V.p=2,I.T=null;try{for(var m=e.onRecoverableError,A=0;A<o.length;A++){var q=o[A];m(q.value,{componentStack:q.stack})}}finally{I.T=t,V.p=u}}(Pa&3)!==0&&ml(),ua(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===fd?Fo++:(Fo=0,fd=e):Fo=0,Vo(0)}}function Ig(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ko(t)))}function ml(){return zg(),Mg(),Dg(),Bg()}function Bg(){if(Jt!==5)return!1;var e=ui,t=ud;ud=0;var a=Tn(Pa),o=I.T,u=V.p;try{V.p=32>a?32:a,I.T=null,a=dd,dd=null;var m=ui,A=Pa;if(Jt=0,Br=ui=null,Pa=0,(wt&6)!==0)throw Error(s(331));var q=wt;if(wt|=4,bg(m.current),hg(m,m.current,A,a),wt=q,Vo(0,!1),ye&&typeof ye.onPostCommitFiberRoot=="function")try{ye.onPostCommitFiberRoot(He,m)}catch{}return!0}finally{V.p=u,I.T=o,Ig(e,t)}}function Lg(e,t,a){t=Un(a,t),t=Vu(e.stateNode,t,2),e=ai(e,t,2),e!==null&&(at(e,2),ua(e))}function At(e,t,a){if(e.tag===3)Lg(e,e,a);else for(;t!==null;){if(t.tag===3){Lg(t,e,a);break}else if(t.tag===1){var o=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ci===null||!ci.has(o))){e=Un(a,e),a=Uh(2),o=ai(t,a,2),o!==null&&(Ph(a,o,t,e),at(o,2),ua(o));break}}t=t.return}}function hd(e,t,a){var o=e.pingCache;if(o===null){o=e.pingCache=new lw;var u=new Set;o.set(t,u)}else u=o.get(t),u===void 0&&(u=new Set,o.set(t,u));u.has(a)||(sd=!0,u.add(a),e=pw.bind(null,e,t,a),t.then(e,e))}function pw(e,t,a){var o=e.pingCache;o!==null&&o.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,zt===e&&(ut&a)===a&&(Ht===4||Ht===3&&(ut&62914560)===ut&&300>de()-ll?(wt&2)===0&&Lr(e,0):ld|=a,Ir===ut&&(Ir=0)),ua(e)}function Ug(e,t){t===0&&(t=Ye()),e=zi(e,t),e!==null&&(at(e,t),ua(e))}function mw(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Ug(e,a)}function hw(e,t){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(t),Ug(e,a)}function gw(e,t){return fe(e,t)}var hl=null,Pr=null,gd=!1,gl=!1,vd=!1,fi=0;function ua(e){e!==Pr&&e.next===null&&(Pr===null?hl=Pr=e:Pr=Pr.next=e),gl=!0,gd||(gd=!0,bw())}function Vo(e,t){if(!vd&&gl){vd=!0;do for(var a=!1,o=hl;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var m=0;else{var A=o.suspendedLanes,q=o.pingedLanes;m=(1<<31-Oe(42|e)+1)-1,m&=u&~(A&~q),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(a=!0,Fg(o,m))}else m=ut,m=Le(o,o===zt?m:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(m&3)===0||Ke(o,m)||(a=!0,Fg(o,m));o=o.next}while(a);vd=!1}}function vw(){Pg()}function Pg(){gl=gd=!1;var e=0;fi!==0&&Cw()&&(e=fi);for(var t=de(),a=null,o=hl;o!==null;){var u=o.next,m=qg(o,t);m===0?(o.next=null,a===null?hl=u:a.next=u,u===null&&(Pr=a)):(a=o,(e!==0||(m&3)!==0)&&(gl=!0)),o=u}Jt!==0&&Jt!==5||Vo(e),fi!==0&&(fi=0)}function qg(e,t){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,m=e.pendingLanes&-62914561;0<m;){var A=31-Oe(m),q=1<<A,ee=u[A];ee===-1?((q&a)===0||(q&o)!==0)&&(u[A]=ct(q,t)):ee<=t&&(e.expiredLanes|=q),m&=~q}if(t=zt,a=ut,a=Le(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===t&&(_t===2||_t===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&pe(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ke(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(o!==null&&pe(o),Tn(a)){case 2:case 8:a=Ae;break;case 32:a=Ce;break;case 268435456:a=We;break;default:a=Ce}return o=Hg.bind(null,e),a=fe(a,o),e.callbackPriority=t,e.callbackNode=a,t}return o!==null&&o!==null&&pe(o),e.callbackPriority=2,e.callbackNode=null,2}function Hg(e,t){if(Jt!==0&&Jt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ml()&&e.callbackNode!==a)return null;var o=ut;return o=Le(e,e===zt?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(Sg(e,o,t),qg(e,de()),e.callbackNode!=null&&e.callbackNode===a?Hg.bind(null,e):null)}function Fg(e,t){if(ml())return null;Sg(e,t,!0)}function bw(){Nw(function(){(wt&6)!==0?fe(ge,vw):Pg()})}function bd(){if(fi===0){var e=Tr;e===0&&(e=Fe,Fe<<=1,(Fe&261888)===0&&(Fe=256)),fi=e}return fi}function Vg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ks(""+e)}function Yg(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function xw(e,t,a,o,u){if(t==="submit"&&a&&a.stateNode===u){var m=Vg((u[un]||null).action),A=o.submitter;A&&(t=(t=A[un]||null)?Vg(t.formAction):A.getAttribute("formAction"),t!==null&&(m=t,A=null));var q=new Cs("action","action",null,o,u);e.push({event:q,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(fi!==0){var ee=A?Yg(u,A):new FormData(u);Lu(a,{pending:!0,data:ee,method:u.method,action:m},null,ee)}}else typeof m=="function"&&(q.preventDefault(),ee=A?Yg(u,A):new FormData(u),Lu(a,{pending:!0,data:ee,method:u.method,action:m},m,ee))},currentTarget:u}]})}}for(var xd=0;xd<tu.length;xd++){var yd=tu[xd],yw=yd.toLowerCase(),ww=yd[0].toUpperCase()+yd.slice(1);Jn(yw,"on"+ww)}Jn(Em,"onAnimationEnd"),Jn(Sm,"onAnimationIteration"),Jn(km,"onAnimationStart"),Jn("dblclick","onDoubleClick"),Jn("focusin","onFocus"),Jn("focusout","onBlur"),Jn(B1,"onTransitionRun"),Jn(L1,"onTransitionStart"),Jn(U1,"onTransitionCancel"),Jn(Tm,"onTransitionEnd"),dr("onMouseEnter",["mouseout","mouseover"]),dr("onMouseLeave",["mouseout","mouseover"]),dr("onPointerEnter",["pointerout","pointerover"]),dr("onPointerLeave",["pointerout","pointerover"]),ji("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ji("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ji("onBeforeInput",["compositionend","keypress","textInput","paste"]),ji("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ji("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ji("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ew=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yo));function Gg(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;e:{var m=void 0;if(t)for(var A=o.length-1;0<=A;A--){var q=o[A],ee=q.instance,he=q.currentTarget;if(q=q.listener,ee!==m&&u.isPropagationStopped())break e;m=q,u.currentTarget=he;try{m(u)}catch(we){Rs(we)}u.currentTarget=null,m=ee}else for(A=0;A<o.length;A++){if(q=o[A],ee=q.instance,he=q.currentTarget,q=q.listener,ee!==m&&u.isPropagationStopped())break e;m=q,u.currentTarget=he;try{m(u)}catch(we){Rs(we)}u.currentTarget=null,m=ee}}}}function lt(e,t){var a=t[sr];a===void 0&&(a=t[sr]=new Set);var o=e+"__bubble";a.has(o)||(Xg(t,e,2,!1),a.add(o))}function wd(e,t,a){var o=0;t&&(o|=4),Xg(a,e,o,t)}var vl="_reactListening"+Math.random().toString(36).slice(2);function Ed(e){if(!e[vl]){e[vl]=!0,Pp.forEach(function(a){a!=="selectionchange"&&(Ew.has(a)||wd(a,!1,e),wd(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[vl]||(t[vl]=!0,wd("selectionchange",!1,t))}}function Xg(e,t,a,o){switch(Ev(t)){case 2:var u=Ww;break;case 8:u=Qw;break;default:u=Bd}a=u.bind(null,t,a,e),u=void 0,!Hc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(t,a,{capture:!0,passive:u}):e.addEventListener(t,a,!0):u!==void 0?e.addEventListener(t,a,{passive:u}):e.addEventListener(t,a,!1)}function Sd(e,t,a,o,u){var m=o;if((t&1)===0&&(t&2)===0&&o!==null)e:for(;;){if(o===null)return;var A=o.tag;if(A===3||A===4){var q=o.stateNode.containerInfo;if(q===u)break;if(A===4)for(A=o.return;A!==null;){var ee=A.tag;if((ee===3||ee===4)&&A.stateNode.containerInfo===u)return;A=A.return}for(;q!==null;){if(A=lr(q),A===null)return;if(ee=A.tag,ee===5||ee===6||ee===26||ee===27){o=m=A;continue e}q=q.parentNode}}o=o.return}Jp(function(){var he=m,we=Pc(a),Te=[];e:{var ve=_m.get(e);if(ve!==void 0){var xe=Cs,De=e;switch(e){case"keypress":if(_s(a)===0)break e;case"keydown":case"keyup":xe=h1;break;case"focusin":De="focus",xe=Gc;break;case"focusout":De="blur",xe=Gc;break;case"beforeblur":case"afterblur":xe=Gc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":xe=tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":xe=a1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":xe=b1;break;case Em:case Sm:case km:xe=o1;break;case Tm:xe=y1;break;case"scroll":case"scrollend":xe=t1;break;case"wheel":xe=E1;break;case"copy":case"cut":case"paste":xe=l1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":xe=am;break;case"toggle":case"beforetoggle":xe=k1}var Ge=(t&4)!==0,Nt=!Ge&&(e==="scroll"||e==="scrollend"),le=Ge?ve!==null?ve+"Capture":null:ve;Ge=[];for(var ie=he,me;ie!==null;){var ke=ie;if(me=ke.stateNode,ke=ke.tag,ke!==5&&ke!==26&&ke!==27||me===null||le===null||(ke=po(ie,le),ke!=null&&Ge.push(Go(ie,ke,me))),Nt)break;ie=ie.return}0<Ge.length&&(ve=new xe(ve,De,null,a,we),Te.push({event:ve,listeners:Ge}))}}if((t&7)===0){e:{if(ve=e==="mouseover"||e==="pointerover",xe=e==="mouseout"||e==="pointerout",ve&&a!==Uc&&(De=a.relatedTarget||a.fromElement)&&(lr(De)||De[Sa]))break e;if((xe||ve)&&(ve=we.window===we?we:(ve=we.ownerDocument)?ve.defaultView||ve.parentWindow:window,xe?(De=a.relatedTarget||a.toElement,xe=he,De=De?lr(De):null,De!==null&&(Nt=l(De),Ge=De.tag,De!==Nt||Ge!==5&&Ge!==27&&Ge!==6)&&(De=null)):(xe=null,De=he),xe!==De)){if(Ge=tm,ke="onMouseLeave",le="onMouseEnter",ie="mouse",(e==="pointerout"||e==="pointerover")&&(Ge=am,ke="onPointerLeave",le="onPointerEnter",ie="pointer"),Nt=xe==null?ve:fo(xe),me=De==null?ve:fo(De),ve=new Ge(ke,ie+"leave",xe,a,we),ve.target=Nt,ve.relatedTarget=me,ke=null,lr(we)===he&&(Ge=new Ge(le,ie+"enter",De,a,we),Ge.target=me,Ge.relatedTarget=Nt,ke=Ge),Nt=ke,xe&&De)t:{for(Ge=Sw,le=xe,ie=De,me=0,ke=le;ke;ke=Ge(ke))me++;ke=0;for(var Ve=ie;Ve;Ve=Ge(Ve))ke++;for(;0<me-ke;)le=Ge(le),me--;for(;0<ke-me;)ie=Ge(ie),ke--;for(;me--;){if(le===ie||ie!==null&&le===ie.alternate){Ge=le;break t}le=Ge(le),ie=Ge(ie)}Ge=null}else Ge=null;xe!==null&&Zg(Te,ve,xe,Ge,!1),De!==null&&Nt!==null&&Zg(Te,Nt,De,Ge,!0)}}e:{if(ve=he?fo(he):window,xe=ve.nodeName&&ve.nodeName.toLowerCase(),xe==="select"||xe==="input"&&ve.type==="file")var xt=dm;else if(cm(ve))if(fm)xt=M1;else{xt=O1;var Pe=R1}else xe=ve.nodeName,!xe||xe.toLowerCase()!=="input"||ve.type!=="checkbox"&&ve.type!=="radio"?he&&Lc(he.elementType)&&(xt=dm):xt=z1;if(xt&&(xt=xt(e,he))){um(Te,xt,a,we);break e}Pe&&Pe(e,ve,he),e==="focusout"&&he&&ve.type==="number"&&he.memoizedProps.value!=null&&Bc(ve,"number",ve.value)}switch(Pe=he?fo(he):window,e){case"focusin":(cm(Pe)||Pe.contentEditable==="true")&&(vr=Pe,Jc=he,wo=null);break;case"focusout":wo=Jc=vr=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,ym(Te,a,we);break;case"selectionchange":if(I1)break;case"keydown":case"keyup":ym(Te,a,we)}var nt;if(Zc)e:{switch(e){case"compositionstart":var dt="onCompositionStart";break e;case"compositionend":dt="onCompositionEnd";break e;case"compositionupdate":dt="onCompositionUpdate";break e}dt=void 0}else gr?sm(e,a)&&(dt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(dt="onCompositionStart");dt&&(im&&a.locale!=="ko"&&(gr||dt!=="onCompositionStart"?dt==="onCompositionEnd"&&gr&&(nt=$p()):(Wa=we,Fc="value"in Wa?Wa.value:Wa.textContent,gr=!0)),Pe=bl(he,dt),0<Pe.length&&(dt=new nm(dt,e,null,a,we),Te.push({event:dt,listeners:Pe}),nt?dt.data=nt:(nt=lm(a),nt!==null&&(dt.data=nt)))),(nt=_1?A1(e,a):C1(e,a))&&(dt=bl(he,"onBeforeInput"),0<dt.length&&(Pe=new nm("onBeforeInput","beforeinput",null,a,we),Te.push({event:Pe,listeners:dt}),Pe.data=nt)),xw(Te,e,he,a,we)}Gg(Te,t)})}function Go(e,t,a){return{instance:e,listener:t,currentTarget:a}}function bl(e,t){for(var a=t+"Capture",o=[];e!==null;){var u=e,m=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||m===null||(u=po(e,a),u!=null&&o.unshift(Go(e,u,m)),u=po(e,t),u!=null&&o.push(Go(e,u,m))),e.tag===3)return o;e=e.return}return[]}function Sw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zg(e,t,a,o,u){for(var m=t._reactName,A=[];a!==null&&a!==o;){var q=a,ee=q.alternate,he=q.stateNode;if(q=q.tag,ee!==null&&ee===o)break;q!==5&&q!==26&&q!==27||he===null||(ee=he,u?(he=po(a,m),he!=null&&A.unshift(Go(a,he,ee))):u||(he=po(a,m),he!=null&&A.push(Go(a,he,ee)))),a=a.return}A.length!==0&&e.push({event:t,listeners:A})}var kw=/\r\n?/g,Tw=/\u0000|\uFFFD/g;function Kg(e){return(typeof e=="string"?e:""+e).replace(kw,`
`).replace(Tw,"")}function Wg(e,t){return t=Kg(t),Kg(e)===t}function jt(e,t,a,o,u,m){switch(a){case"children":typeof o=="string"?t==="body"||t==="textarea"&&o===""||pr(e,o):(typeof o=="number"||typeof o=="bigint")&&t!=="body"&&pr(e,""+o);break;case"className":Es(e,"class",o);break;case"tabIndex":Es(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Es(e,a,o);break;case"style":Wp(e,o,m);break;case"data":if(t!=="object"){Es(e,"data",o);break}case"src":case"href":if(o===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=ks(""+o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(a==="formAction"?(t!=="input"&&jt(e,t,"name",u.name,u,null),jt(e,t,"formEncType",u.formEncType,u,null),jt(e,t,"formMethod",u.formMethod,u,null),jt(e,t,"formTarget",u.formTarget,u,null)):(jt(e,t,"encType",u.encType,u,null),jt(e,t,"method",u.method,u,null),jt(e,t,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=ks(""+o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=Ta);break;case"onScroll":o!=null&&lt("scroll",e);break;case"onScrollEnd":o!=null&&lt("scrollend",e);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=ks(""+o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""+o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":lt("beforetoggle",e),lt("toggle",e),ws(e,"popover",o);break;case"xlinkActuate":ka(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":ka(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":ka(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":ka(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":ka(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":ka(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":ka(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":ka(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":ka(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ws(e,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=$y.get(a)||a,ws(e,a,o))}}function kd(e,t,a,o,u,m){switch(a){case"style":Wp(e,o,m);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof o=="string"?pr(e,o):(typeof o=="number"||typeof o=="bigint")&&pr(e,""+o);break;case"onScroll":o!=null&&lt("scroll",e);break;case"onScrollEnd":o!=null&&lt("scrollend",e);break;case"onClick":o!=null&&(e.onclick=Ta);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!qp.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),t=a.slice(2,u?a.length-7:void 0),m=e[un]||null,m=m!=null?m[a]:null,typeof m=="function"&&e.removeEventListener(t,m,u),typeof o=="function")){typeof m!="function"&&m!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,o,u);break e}a in e?e[a]=o:o===!0?e.setAttribute(a,""):ws(e,a,o)}}}function ln(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":lt("error",e),lt("load",e);var o=!1,u=!1,m;for(m in a)if(a.hasOwnProperty(m)){var A=a[m];if(A!=null)switch(m){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:jt(e,t,m,A,a,null)}}u&&jt(e,t,"srcSet",a.srcSet,a,null),o&&jt(e,t,"src",a.src,a,null);return;case"input":lt("invalid",e);var q=m=A=u=null,ee=null,he=null;for(o in a)if(a.hasOwnProperty(o)){var we=a[o];if(we!=null)switch(o){case"name":u=we;break;case"type":A=we;break;case"checked":ee=we;break;case"defaultChecked":he=we;break;case"value":m=we;break;case"defaultValue":q=we;break;case"children":case"dangerouslySetInnerHTML":if(we!=null)throw Error(s(137,t));break;default:jt(e,t,o,we,a,null)}}Gp(e,m,q,ee,he,A,u,!1);return;case"select":lt("invalid",e),o=A=m=null;for(u in a)if(a.hasOwnProperty(u)&&(q=a[u],q!=null))switch(u){case"value":m=q;break;case"defaultValue":A=q;break;case"multiple":o=q;default:jt(e,t,u,q,a,null)}t=m,a=A,e.multiple=!!o,t!=null?fr(e,!!o,t,!1):a!=null&&fr(e,!!o,a,!0);return;case"textarea":lt("invalid",e),m=u=o=null;for(A in a)if(a.hasOwnProperty(A)&&(q=a[A],q!=null))switch(A){case"value":o=q;break;case"defaultValue":u=q;break;case"children":m=q;break;case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(91));break;default:jt(e,t,A,q,a,null)}Zp(e,o,u,m);return;case"option":for(ee in a)if(a.hasOwnProperty(ee)&&(o=a[ee],o!=null))switch(ee){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:jt(e,t,ee,o,a,null)}return;case"dialog":lt("beforetoggle",e),lt("toggle",e),lt("cancel",e),lt("close",e);break;case"iframe":case"object":lt("load",e);break;case"video":case"audio":for(o=0;o<Yo.length;o++)lt(Yo[o],e);break;case"image":lt("error",e),lt("load",e);break;case"details":lt("toggle",e);break;case"embed":case"source":case"link":lt("error",e),lt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(he in a)if(a.hasOwnProperty(he)&&(o=a[he],o!=null))switch(he){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:jt(e,t,he,o,a,null)}return;default:if(Lc(t)){for(we in a)a.hasOwnProperty(we)&&(o=a[we],o!==void 0&&kd(e,t,we,o,a,void 0));return}}for(q in a)a.hasOwnProperty(q)&&(o=a[q],o!=null&&jt(e,t,q,o,a,null))}function _w(e,t,a,o){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,m=null,A=null,q=null,ee=null,he=null,we=null;for(xe in a){var Te=a[xe];if(a.hasOwnProperty(xe)&&Te!=null)switch(xe){case"checked":break;case"value":break;case"defaultValue":ee=Te;default:o.hasOwnProperty(xe)||jt(e,t,xe,null,o,Te)}}for(var ve in o){var xe=o[ve];if(Te=a[ve],o.hasOwnProperty(ve)&&(xe!=null||Te!=null))switch(ve){case"type":m=xe;break;case"name":u=xe;break;case"checked":he=xe;break;case"defaultChecked":we=xe;break;case"value":A=xe;break;case"defaultValue":q=xe;break;case"children":case"dangerouslySetInnerHTML":if(xe!=null)throw Error(s(137,t));break;default:xe!==Te&&jt(e,t,ve,xe,o,Te)}}Ic(e,A,q,ee,he,we,m,u);return;case"select":xe=A=q=ve=null;for(m in a)if(ee=a[m],a.hasOwnProperty(m)&&ee!=null)switch(m){case"value":break;case"multiple":xe=ee;default:o.hasOwnProperty(m)||jt(e,t,m,null,o,ee)}for(u in o)if(m=o[u],ee=a[u],o.hasOwnProperty(u)&&(m!=null||ee!=null))switch(u){case"value":ve=m;break;case"defaultValue":q=m;break;case"multiple":A=m;default:m!==ee&&jt(e,t,u,m,o,ee)}t=q,a=A,o=xe,ve!=null?fr(e,!!a,ve,!1):!!o!=!!a&&(t!=null?fr(e,!!a,t,!0):fr(e,!!a,a?[]:"",!1));return;case"textarea":xe=ve=null;for(q in a)if(u=a[q],a.hasOwnProperty(q)&&u!=null&&!o.hasOwnProperty(q))switch(q){case"value":break;case"children":break;default:jt(e,t,q,null,o,u)}for(A in o)if(u=o[A],m=a[A],o.hasOwnProperty(A)&&(u!=null||m!=null))switch(A){case"value":ve=u;break;case"defaultValue":xe=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==m&&jt(e,t,A,u,o,m)}Xp(e,ve,xe);return;case"option":for(var De in a)if(ve=a[De],a.hasOwnProperty(De)&&ve!=null&&!o.hasOwnProperty(De))switch(De){case"selected":e.selected=!1;break;default:jt(e,t,De,null,o,ve)}for(ee in o)if(ve=o[ee],xe=a[ee],o.hasOwnProperty(ee)&&ve!==xe&&(ve!=null||xe!=null))switch(ee){case"selected":e.selected=ve&&typeof ve!="function"&&typeof ve!="symbol";break;default:jt(e,t,ee,ve,o,xe)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ge in a)ve=a[Ge],a.hasOwnProperty(Ge)&&ve!=null&&!o.hasOwnProperty(Ge)&&jt(e,t,Ge,null,o,ve);for(he in o)if(ve=o[he],xe=a[he],o.hasOwnProperty(he)&&ve!==xe&&(ve!=null||xe!=null))switch(he){case"children":case"dangerouslySetInnerHTML":if(ve!=null)throw Error(s(137,t));break;default:jt(e,t,he,ve,o,xe)}return;default:if(Lc(t)){for(var Nt in a)ve=a[Nt],a.hasOwnProperty(Nt)&&ve!==void 0&&!o.hasOwnProperty(Nt)&&kd(e,t,Nt,void 0,o,ve);for(we in o)ve=o[we],xe=a[we],!o.hasOwnProperty(we)||ve===xe||ve===void 0&&xe===void 0||kd(e,t,we,ve,o,xe);return}}for(var le in a)ve=a[le],a.hasOwnProperty(le)&&ve!=null&&!o.hasOwnProperty(le)&&jt(e,t,le,null,o,ve);for(Te in o)ve=o[Te],xe=a[Te],!o.hasOwnProperty(Te)||ve===xe||ve==null&&xe==null||jt(e,t,Te,ve,o,xe)}function Qg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Aw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],m=u.transferSize,A=u.initiatorType,q=u.duration;if(m&&q&&Qg(A)){for(A=0,q=u.responseEnd,o+=1;o<a.length;o++){var ee=a[o],he=ee.startTime;if(he>q)break;var we=ee.transferSize,Te=ee.initiatorType;we&&Qg(Te)&&(ee=ee.responseEnd,A+=we*(ee<q?1:(q-he)/(ee-he)))}if(--o,t+=8*(m+A)/(u.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Td=null,_d=null;function xl(e){return e.nodeType===9?e:e.ownerDocument}function Jg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $g(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ad(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Cd=null;function Cw(){var e=window.event;return e&&e.type==="popstate"?e===Cd?!1:(Cd=e,!0):(Cd=null,!1)}var ev=typeof setTimeout=="function"?setTimeout:void 0,jw=typeof clearTimeout=="function"?clearTimeout:void 0,tv=typeof Promise=="function"?Promise:void 0,Nw=typeof queueMicrotask=="function"?queueMicrotask:typeof tv<"u"?function(e){return tv.resolve(null).then(e).catch(Rw)}:ev;function Rw(e){setTimeout(function(){throw e})}function pi(e){return e==="head"}function nv(e,t){var a=t,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),Vr(t);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Xo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Xo(a);for(var m=a.firstChild;m;){var A=m.nextSibling,q=m.nodeName;m[uo]||q==="SCRIPT"||q==="STYLE"||q==="LINK"&&m.rel.toLowerCase()==="stylesheet"||a.removeChild(m),m=A}}else a==="body"&&Xo(e.ownerDocument.body);a=u}while(a);Vr(t)}function av(e,t){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function jd(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jd(a),Mc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Ow(e,t,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[uo])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(m=e.getAttribute("rel"),m==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(m!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(m=e.getAttribute("src"),(m!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&m&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var m=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===m)return e}else return e;if(e=Vn(e.nextSibling),e===null)break}return null}function zw(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Vn(e.nextSibling),e===null))return null;return e}function iv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Vn(e.nextSibling),e===null))return null;return e}function Nd(e){return e.data==="$?"||e.data==="$~"}function Rd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Mw(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var o=function(){t(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Vn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Od=null;function rv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Vn(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function ov(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function sv(e,t,a){switch(t=xl(a),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Xo(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Mc(e)}var Yn=new Map,lv=new Set;function yl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var qa=V.d;V.d={f:Dw,r:Iw,D:Bw,C:Lw,L:Uw,m:Pw,X:Hw,S:qw,M:Fw};function Dw(){var e=qa.f(),t=dl();return e||t}function Iw(e){var t=cr(e);t!==null&&t.tag===5&&t.type==="form"?Th(t):qa.r(e)}var qr=typeof document>"u"?null:document;function cv(e,t,a){var o=qr;if(o&&typeof t=="string"&&t){var u=Bn(t);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),lv.has(u)||(lv.add(u),e={rel:e,crossOrigin:a,href:t},o.querySelector(u)===null&&(t=o.createElement("link"),ln(t,"link",e),nn(t),o.head.appendChild(t)))}}function Bw(e){qa.D(e),cv("dns-prefetch",e,null)}function Lw(e,t){qa.C(e,t),cv("preconnect",e,t)}function Uw(e,t,a){qa.L(e,t,a);var o=qr;if(o&&e&&t){var u='link[rel="preload"][as="'+Bn(t)+'"]';t==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Bn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Bn(a.imageSizes)+'"]')):u+='[href="'+Bn(e)+'"]';var m=u;switch(t){case"style":m=Hr(e);break;case"script":m=Fr(e)}Yn.has(m)||(e=h({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Yn.set(m,e),o.querySelector(u)!==null||t==="style"&&o.querySelector(Zo(m))||t==="script"&&o.querySelector(Ko(m))||(t=o.createElement("link"),ln(t,"link",e),nn(t),o.head.appendChild(t)))}}function Pw(e,t){qa.m(e,t);var a=qr;if(a&&e){var o=t&&typeof t.as=="string"?t.as:"script",u='link[rel="modulepreload"][as="'+Bn(o)+'"][href="'+Bn(e)+'"]',m=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=Fr(e)}if(!Yn.has(m)&&(e=h({rel:"modulepreload",href:e},t),Yn.set(m,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Ko(m)))return}o=a.createElement("link"),ln(o,"link",e),nn(o),a.head.appendChild(o)}}}function qw(e,t,a){qa.S(e,t,a);var o=qr;if(o&&e){var u=ur(o).hoistableStyles,m=Hr(e);t=t||"default";var A=u.get(m);if(!A){var q={loading:0,preload:null};if(A=o.querySelector(Zo(m)))q.loading=5;else{e=h({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Yn.get(m))&&zd(e,a);var ee=A=o.createElement("link");nn(ee),ln(ee,"link",e),ee._p=new Promise(function(he,we){ee.onload=he,ee.onerror=we}),ee.addEventListener("load",function(){q.loading|=1}),ee.addEventListener("error",function(){q.loading|=2}),q.loading|=4,wl(A,t,o)}A={type:"stylesheet",instance:A,count:1,state:q},u.set(m,A)}}}function Hw(e,t){qa.X(e,t);var a=qr;if(a&&e){var o=ur(a).hoistableScripts,u=Fr(e),m=o.get(u);m||(m=a.querySelector(Ko(u)),m||(e=h({src:e,async:!0},t),(t=Yn.get(u))&&Md(e,t),m=a.createElement("script"),nn(m),ln(m,"link",e),a.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},o.set(u,m))}}function Fw(e,t){qa.M(e,t);var a=qr;if(a&&e){var o=ur(a).hoistableScripts,u=Fr(e),m=o.get(u);m||(m=a.querySelector(Ko(u)),m||(e=h({src:e,async:!0,type:"module"},t),(t=Yn.get(u))&&Md(e,t),m=a.createElement("script"),nn(m),ln(m,"link",e),a.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},o.set(u,m))}}function uv(e,t,a,o){var u=(u=ce.current)?yl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Hr(a.href),a=ur(u).hoistableStyles,o=a.get(t),o||(o={type:"style",instance:null,count:0,state:null},a.set(t,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Hr(a.href);var m=ur(u).hoistableStyles,A=m.get(e);if(A||(u=u.ownerDocument||u,A={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(e,A),(m=u.querySelector(Zo(e)))&&!m._p&&(A.instance=m,A.state.loading=5),Yn.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Yn.set(e,a),m||Vw(u,e,a,A.state))),t&&o===null)throw Error(s(528,""));return A}if(t&&o!==null)throw Error(s(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Fr(a),a=ur(u).hoistableScripts,o=a.get(t),o||(o={type:"script",instance:null,count:0,state:null},a.set(t,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Hr(e){return'href="'+Bn(e)+'"'}function Zo(e){return'link[rel="stylesheet"]['+e+"]"}function dv(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Vw(e,t,a,o){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?o.loading=1:(t=e.createElement("link"),o.preload=t,t.addEventListener("load",function(){return o.loading|=1}),t.addEventListener("error",function(){return o.loading|=2}),ln(t,"link",a),nn(t),e.head.appendChild(t))}function Fr(e){return'[src="'+Bn(e)+'"]'}function Ko(e){return"script[async]"+e}function fv(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var o=e.querySelector('style[data-href~="'+Bn(a.href)+'"]');if(o)return t.instance=o,nn(o),o;var u=h({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),nn(o),ln(o,"style",u),wl(o,a.precedence,e),t.instance=o;case"stylesheet":u=Hr(a.href);var m=e.querySelector(Zo(u));if(m)return t.state.loading|=4,t.instance=m,nn(m),m;o=dv(a),(u=Yn.get(u))&&zd(o,u),m=(e.ownerDocument||e).createElement("link"),nn(m);var A=m;return A._p=new Promise(function(q,ee){A.onload=q,A.onerror=ee}),ln(m,"link",o),t.state.loading|=4,wl(m,a.precedence,e),t.instance=m;case"script":return m=Fr(a.src),(u=e.querySelector(Ko(m)))?(t.instance=u,nn(u),u):(o=a,(u=Yn.get(m))&&(o=h({},a),Md(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),nn(u),ln(u,"link",o),e.head.appendChild(u),t.instance=u);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(o=t.instance,t.state.loading|=4,wl(o,a.precedence,e));return t.instance}function wl(e,t,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,m=u,A=0;A<o.length;A++){var q=o[A];if(q.dataset.precedence===t)m=q;else if(m!==u)break}m?m.parentNode.insertBefore(e,m.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function zd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Md(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var El=null;function pv(e,t,a){if(El===null){var o=new Map,u=El=new Map;u.set(a,o)}else u=El,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var m=a[u];if(!(m[uo]||m[Qt]||e==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var A=m.getAttribute(t)||"";A=e+A;var q=o.get(A);q?q.push(m):o.set(A,[m])}}return o}function mv(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Yw(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function hv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Gw(e,t,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Hr(o.href),m=t.querySelector(Zo(u));if(m){t=m._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Sl.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=m,nn(m);return}m=t.ownerDocument||t,o=dv(o),(u=Yn.get(u))&&zd(o,u),m=m.createElement("link"),nn(m);var A=m;A._p=new Promise(function(q,ee){A.onload=q,A.onerror=ee}),ln(m,"link",o),a.instance=m}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Sl.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Dd=0;function Xw(e,t){return e.stylesheets&&e.count===0&&Tl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&Tl(e,e.stylesheets),e.unsuspend){var m=e.unsuspend;e.unsuspend=null,m()}},6e4+t);0<e.imgBytes&&Dd===0&&(Dd=62500*Aw());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Tl(e,e.stylesheets),e.unsuspend)){var m=e.unsuspend;e.unsuspend=null,m()}},(e.imgBytes>Dd?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Sl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Tl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var kl=null;function Tl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,kl=new Map,t.forEach(Zw,e),kl=null,Sl.call(e))}function Zw(e,t){if(!(t.state.loading&4)){var a=kl.get(e);if(a)var o=a.get(null);else{a=new Map,kl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<u.length;m++){var A=u[m];(A.nodeName==="LINK"||A.getAttribute("media")!=="not all")&&(a.set(A.dataset.precedence,A),o=A)}o&&a.set(null,o)}u=t.instance,A=u.getAttribute("data-precedence"),m=a.get(A)||o,m===o&&a.set(null,u),a.set(A,u),this.count++,o=Sl.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),m?m.parentNode.insertBefore(u,m.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),t.state.loading|=4}}var Wo={$$typeof:j,Provider:null,Consumer:null,_currentValue:W,_currentValue2:W,_threadCount:0};function Kw(e,t,a,o,u,m,A,q,ee){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tt(0),this.hiddenUpdates=Tt(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=m,this.onRecoverableError=A,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=ee,this.incompleteTransitions=new Map}function gv(e,t,a,o,u,m,A,q,ee,he,we,Te){return e=new Kw(e,t,a,A,ee,he,we,Te,q),t=1,m===!0&&(t|=24),m=An(3,null,null,t),e.current=m,m.stateNode=e,t=mu(),t.refCount++,e.pooledCache=t,t.refCount++,m.memoizedState={element:o,isDehydrated:a,cache:t},bu(m),e}function vv(e){return e?(e=yr,e):yr}function bv(e,t,a,o,u,m){u=vv(u),o.context===null?o.context=u:o.pendingContext=u,o=ni(t),o.payload={element:a},m=m===void 0?null:m,m!==null&&(o.callback=m),a=ai(e,o,t),a!==null&&(yn(a,e,t),Co(a,e,t))}function xv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Id(e,t){xv(e,t),(e=e.alternate)&&xv(e,t)}function yv(e){if(e.tag===13||e.tag===31){var t=zi(e,67108864);t!==null&&yn(t,e,67108864),Id(e,67108864)}}function wv(e){if(e.tag===13||e.tag===31){var t=On();t=Ea(t);var a=zi(e,t);a!==null&&yn(a,e,t),Id(e,t)}}var _l=!0;function Ww(e,t,a,o){var u=I.T;I.T=null;var m=V.p;try{V.p=2,Bd(e,t,a,o)}finally{V.p=m,I.T=u}}function Qw(e,t,a,o){var u=I.T;I.T=null;var m=V.p;try{V.p=8,Bd(e,t,a,o)}finally{V.p=m,I.T=u}}function Bd(e,t,a,o){if(_l){var u=Ld(o);if(u===null)Sd(e,t,o,Al,a),Sv(e,o);else if($w(u,e,t,a,o))o.stopPropagation();else if(Sv(e,o),t&4&&-1<Jw.indexOf(e)){for(;u!==null;){var m=cr(u);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var A=tt(m.pendingLanes);if(A!==0){var q=m;for(q.pendingLanes|=2,q.entangledLanes|=2;A;){var ee=1<<31-Oe(A);q.entanglements[1]|=ee,A&=~ee}ua(m),(wt&6)===0&&(cl=de()+500,Vo(0))}}break;case 31:case 13:q=zi(m,2),q!==null&&yn(q,m,2),dl(),Id(m,2)}if(m=Ld(o),m===null&&Sd(e,t,o,Al,a),m===u)break;u=m}u!==null&&o.stopPropagation()}else Sd(e,t,o,null,a)}}function Ld(e){return e=Pc(e),Ud(e)}var Al=null;function Ud(e){if(Al=null,e=lr(e),e!==null){var t=l(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=d(t),e!==null)return e;e=null}else if(a===31){if(e=p(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Al=e,null}function Ev(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ne()){case ge:return 2;case Ae:return 8;case Ce:case Be:return 32;case We:return 268435456;default:return 32}default:return 32}}var Pd=!1,mi=null,hi=null,gi=null,Qo=new Map,Jo=new Map,vi=[],Jw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sv(e,t){switch(e){case"focusin":case"focusout":mi=null;break;case"dragenter":case"dragleave":hi=null;break;case"mouseover":case"mouseout":gi=null;break;case"pointerover":case"pointerout":Qo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jo.delete(t.pointerId)}}function $o(e,t,a,o,u,m){return e===null||e.nativeEvent!==m?(e={blockedOn:t,domEventName:a,eventSystemFlags:o,nativeEvent:m,targetContainers:[u]},t!==null&&(t=cr(t),t!==null&&yv(t)),e):(e.eventSystemFlags|=o,t=e.targetContainers,u!==null&&t.indexOf(u)===-1&&t.push(u),e)}function $w(e,t,a,o,u){switch(t){case"focusin":return mi=$o(mi,e,t,a,o,u),!0;case"dragenter":return hi=$o(hi,e,t,a,o,u),!0;case"mouseover":return gi=$o(gi,e,t,a,o,u),!0;case"pointerover":var m=u.pointerId;return Qo.set(m,$o(Qo.get(m)||null,e,t,a,o,u)),!0;case"gotpointercapture":return m=u.pointerId,Jo.set(m,$o(Jo.get(m)||null,e,t,a,o,u)),!0}return!1}function kv(e){var t=lr(e.target);if(t!==null){var a=l(t);if(a!==null){if(t=a.tag,t===13){if(t=d(a),t!==null){e.blockedOn=t,Ka(e.priority,function(){wv(a)});return}}else if(t===31){if(t=p(a),t!==null){e.blockedOn=t,Ka(e.priority,function(){wv(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ld(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Uc=o,a.target.dispatchEvent(o),Uc=null}else return t=cr(a),t!==null&&yv(t),e.blockedOn=a,!1;t.shift()}return!0}function Tv(e,t,a){Cl(e)&&a.delete(t)}function e2(){Pd=!1,mi!==null&&Cl(mi)&&(mi=null),hi!==null&&Cl(hi)&&(hi=null),gi!==null&&Cl(gi)&&(gi=null),Qo.forEach(Tv),Jo.forEach(Tv)}function jl(e,t){e.blockedOn===t&&(e.blockedOn=null,Pd||(Pd=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,e2)))}var Nl=null;function _v(e){Nl!==e&&(Nl=e,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){Nl===e&&(Nl=null);for(var t=0;t<e.length;t+=3){var a=e[t],o=e[t+1],u=e[t+2];if(typeof o!="function"){if(Ud(o||a)===null)continue;break}var m=cr(a);m!==null&&(e.splice(t,3),t-=3,Lu(m,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Vr(e){function t(ee){return jl(ee,e)}mi!==null&&jl(mi,e),hi!==null&&jl(hi,e),gi!==null&&jl(gi,e),Qo.forEach(t),Jo.forEach(t);for(var a=0;a<vi.length;a++){var o=vi[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<vi.length&&(a=vi[0],a.blockedOn===null);)kv(a),a.blockedOn===null&&vi.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],m=a[o+1],A=u[un]||null;if(typeof m=="function")A||_v(a);else if(A){var q=null;if(m&&m.hasAttribute("formAction")){if(u=m,A=m[un]||null)q=A.formAction;else if(Ud(u)!==null)continue}else q=A.action;typeof q=="function"?a[o+1]=q:(a.splice(o,3),o-=3),_v(a)}}}function Av(){function e(m){m.canIntercept&&m.info==="react-transition"&&m.intercept({handler:function(){return new Promise(function(A){return u=A})},focusReset:"manual",scroll:"manual"})}function t(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var m=navigation.currentEntry;m&&m.url!=null&&navigation.navigate(m.url,{state:m.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),u!==null&&(u(),u=null)}}}function qd(e){this._internalRoot=e}Rl.prototype.render=qd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var a=t.current,o=On();bv(a,o,e,t,null,null)},Rl.prototype.unmount=qd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bv(e.current,2,null,e,null,null),dl(),t[Sa]=null}};function Rl(e){this._internalRoot=e}Rl.prototype.unstable_scheduleHydration=function(e){if(e){var t=co();e={blockedOn:null,target:e,priority:t};for(var a=0;a<vi.length&&t!==0&&t<vi[a].priority;a++);vi.splice(a,0,e),a===0&&kv(e)}};var Cv=r.version;if(Cv!=="19.2.5")throw Error(s(527,Cv,"19.2.5"));V.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=v(t),e=e!==null?w(e):null,e=e===null?null:e.stateNode,e};var t2={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ol.isDisabled&&Ol.supportsFiber)try{He=Ol.inject(t2),ye=Ol}catch{}}return es.createRoot=function(e,t){if(!c(e))throw Error(s(299));var a=!1,o="",u=Dh,m=Ih,A=Bh;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(m=t.onCaughtError),t.onRecoverableError!==void 0&&(A=t.onRecoverableError)),t=gv(e,1,!1,null,null,a,o,null,u,m,A,Av),e[Sa]=t.current,Ed(e),new qd(t)},es.hydrateRoot=function(e,t,a){if(!c(e))throw Error(s(299));var o=!1,u="",m=Dh,A=Ih,q=Bh,ee=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(m=a.onUncaughtError),a.onCaughtError!==void 0&&(A=a.onCaughtError),a.onRecoverableError!==void 0&&(q=a.onRecoverableError),a.formState!==void 0&&(ee=a.formState)),t=gv(e,1,!0,t,a??null,o,u,ee,m,A,q,Av),t.context=vv(null),a=t.current,o=On(),o=Ea(o),u=ni(o),u.callback=null,ai(a,u,o),a=o,t.current.lanes=a,at(t,a),ua(t),e[Sa]=t.current,Ed(e),new Rl(t)},es.version="19.2.5",es}var Yv;function tE(){if(Yv)return Fd.exports;Yv=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(r){console.error(r)}}return n(),Fd.exports=eE(),Fd.exports}var nE=tE();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H0="firebasestorage.googleapis.com",aE="storageBucket",iE=120*1e3,rE=600*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xa extends D2{constructor(r,i,s=0){super(Gd(r),`Firebase Storage: ${i} (${Gd(r)})`),this.status_=s,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,xa.prototype)}get status(){return this.status_}set status(r){this.status_=r}_codeEquals(r){return Gd(r)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(r){this.customData.serverResponse=r,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var va;(function(n){n.UNKNOWN="unknown",n.OBJECT_NOT_FOUND="object-not-found",n.BUCKET_NOT_FOUND="bucket-not-found",n.PROJECT_NOT_FOUND="project-not-found",n.QUOTA_EXCEEDED="quota-exceeded",n.UNAUTHENTICATED="unauthenticated",n.UNAUTHORIZED="unauthorized",n.UNAUTHORIZED_APP="unauthorized-app",n.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",n.INVALID_CHECKSUM="invalid-checksum",n.CANCELED="canceled",n.INVALID_EVENT_NAME="invalid-event-name",n.INVALID_URL="invalid-url",n.INVALID_DEFAULT_BUCKET="invalid-default-bucket",n.NO_DEFAULT_BUCKET="no-default-bucket",n.CANNOT_SLICE_BLOB="cannot-slice-blob",n.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",n.NO_DOWNLOAD_URL="no-download-url",n.INVALID_ARGUMENT="invalid-argument",n.INVALID_ARGUMENT_COUNT="invalid-argument-count",n.APP_DELETED="app-deleted",n.INVALID_ROOT_OPERATION="invalid-root-operation",n.INVALID_FORMAT="invalid-format",n.INTERNAL_ERROR="internal-error",n.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(va||(va={}));function Gd(n){return"storage/"+n}function oE(){const n="An unknown error occurred, please check the error payload for server response.";return new xa(va.UNKNOWN,n)}function sE(){return new xa(va.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function lE(){return new xa(va.CANCELED,"User canceled the upload/download.")}function cE(n){return new xa(va.INVALID_URL,"Invalid URL '"+n+"'.")}function uE(n){return new xa(va.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+n+"'.")}function Gv(n){return new xa(va.INVALID_ARGUMENT,n)}function F0(){return new xa(va.APP_DELETED,"The Firebase app was deleted.")}function dE(n){return new xa(va.INVALID_ROOT_OPERATION,"The operation '"+n+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class na{constructor(r,i){this.bucket=r,this.path_=i}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const r=encodeURIComponent;return"/b/"+r(this.bucket)+"/o/"+r(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(r,i){let s;try{s=na.makeFromUrl(r,i)}catch{return new na(r,"")}if(s.path==="")return s;throw uE(r)}static makeFromUrl(r,i){let s=null;const c="([A-Za-z0-9.\\-_]+)";function l(N){N.path.charAt(N.path.length-1)==="/"&&(N.path_=N.path_.slice(0,-1))}const d="(/(.*))?$",p=new RegExp("^gs://"+c+d,"i"),g={bucket:1,path:3};function v(N){N.path_=decodeURIComponent(N.path)}const w="v[A-Za-z0-9_]+",h=i.replace(/[.]/g,"\\."),_="(/([^?#]*).*)?$",x=new RegExp(`^https?://${h}/${w}/b/${c}/o${_}`,"i"),k={bucket:1,path:3},b=i===H0?"(?:storage.googleapis.com|storage.cloud.google.com)":i,E="([^?#]*)",y=new RegExp(`^https?://${b}/${c}/${E}`,"i"),j=[{regex:p,indices:g,postModify:l},{regex:x,indices:k,postModify:v},{regex:y,indices:{bucket:1,path:2},postModify:v}];for(let N=0;N<j.length;N++){const R=j[N],U=R.regex.exec(r);if(U){const L=U[R.indices.bucket];let z=U[R.indices.path];z||(z=""),s=new na(L,z),R.postModify(s);break}}if(s==null)throw cE(r);return s}}class fE{constructor(r){this.promise_=Promise.reject(r)}getPromise(){return this.promise_}cancel(r=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pE(n,r,i){let s=1,c=null,l=null,d=!1,p=0;function g(){return p===2}let v=!1;function w(...E){v||(v=!0,r.apply(null,E))}function h(E){c=setTimeout(()=>{c=null,n(x,g())},E)}function _(){l&&clearTimeout(l)}function x(E,...y){if(v){_();return}if(E){_(),w.call(null,E,...y);return}if(g()||d){_(),w.call(null,E,...y);return}s<64&&(s*=2);let j;p===1?(p=2,j=0):j=(s+Math.random())*1e3,h(j)}let k=!1;function b(E){k||(k=!0,_(),!v&&(c!==null?(E||(p=2),clearTimeout(c),h(0)):E||(p=1)))}return h(0),l=setTimeout(()=>{d=!0,b(!0)},i),b}function mE(n){n(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hE(n){return n!==void 0}function Xv(n,r,i,s){if(s<r)throw Gv(`Invalid value for '${n}'. Expected ${r} or greater.`);if(s>i)throw Gv(`Invalid value for '${n}'. Expected ${i} or less.`)}function gE(n){const r=encodeURIComponent;let i="?";for(const s in n)if(n.hasOwnProperty(s)){const c=r(s)+"="+r(n[s]);i=i+c+"&"}return i=i.slice(0,-1),i}var ic;(function(n){n[n.NO_ERROR=0]="NO_ERROR",n[n.NETWORK_ERROR=1]="NETWORK_ERROR",n[n.ABORT=2]="ABORT"})(ic||(ic={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vE(n,r){const i=n>=500&&n<600,c=[408,429].indexOf(n)!==-1,l=r.indexOf(n)!==-1;return i||c||l}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bE{constructor(r,i,s,c,l,d,p,g,v,w,h,_=!0,x=!1){this.url_=r,this.method_=i,this.headers_=s,this.body_=c,this.successCodes_=l,this.additionalRetryCodes_=d,this.callback_=p,this.errorCallback_=g,this.timeout_=v,this.progressCallback_=w,this.connectionFactory_=h,this.retry=_,this.isUsingEmulator=x,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((k,b)=>{this.resolve_=k,this.reject_=b,this.start_()})}start_(){const r=(s,c)=>{if(c){s(!1,new zl(!1,null,!0));return}const l=this.connectionFactory_();this.pendingConnection_=l;const d=p=>{const g=p.loaded,v=p.lengthComputable?p.total:-1;this.progressCallback_!==null&&this.progressCallback_(g,v)};this.progressCallback_!==null&&l.addUploadProgressListener(d),l.send(this.url_,this.method_,this.isUsingEmulator,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&l.removeUploadProgressListener(d),this.pendingConnection_=null;const p=l.getErrorCode()===ic.NO_ERROR,g=l.getStatus();if(!p||vE(g,this.additionalRetryCodes_)&&this.retry){const w=l.getErrorCode()===ic.ABORT;s(!1,new zl(!1,null,w));return}const v=this.successCodes_.indexOf(g)!==-1;s(!0,new zl(v,l))})},i=(s,c)=>{const l=this.resolve_,d=this.reject_,p=c.connection;if(c.wasSuccessCode)try{const g=this.callback_(p,p.getResponse());hE(g)?l(g):l()}catch(g){d(g)}else if(p!==null){const g=oE();g.serverResponse=p.getErrorText(),this.errorCallback_?d(this.errorCallback_(p,g)):d(g)}else if(c.canceled){const g=this.appDelete_?F0():lE();d(g)}else{const g=sE();d(g)}};this.canceled_?i(!1,new zl(!1,null,!0)):this.backoffId_=pE(r,i,this.timeout_)}getPromise(){return this.promise_}cancel(r){this.canceled_=!0,this.appDelete_=r||!1,this.backoffId_!==null&&mE(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class zl{constructor(r,i,s){this.wasSuccessCode=r,this.connection=i,this.canceled=!!s}}function xE(n,r){r!==null&&r.length>0&&(n.Authorization="Firebase "+r)}function yE(n,r){n["X-Firebase-Storage-Version"]="webjs/"+(r??"AppManager")}function wE(n,r){r&&(n["X-Firebase-GMPID"]=r)}function EE(n,r){r!==null&&(n["X-Firebase-AppCheck"]=r)}function SE(n,r,i,s,c,l,d=!0,p=!1){const g=gE(n.urlParams),v=n.url+g,w=Object.assign({},n.headers);return wE(w,r),xE(w,i),yE(w,l),EE(w,s),new bE(v,n.method,w,n.body,n.successCodes,n.additionalRetryCodes,n.handler,n.errorHandler,n.timeout,n.progressCallback,c,d,p)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kE(n){if(n.length===0)return null;const r=n.lastIndexOf("/");return r===-1?"":n.slice(0,r)}function TE(n){const r=n.lastIndexOf("/",n.length-2);return r===-1?n:n.slice(r+1)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rc{constructor(r,i){this._service=r,i instanceof na?this._location=i:this._location=na.makeFromUrl(i,r.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(r,i){return new rc(r,i)}get root(){const r=new na(this._location.bucket,"");return this._newRef(this._service,r)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return TE(this._location.path)}get storage(){return this._service}get parent(){const r=kE(this._location.path);if(r===null)return null;const i=new na(this._location.bucket,r);return new rc(this._service,i)}_throwIfRoot(r){if(this._location.path==="")throw dE(r)}}function Zv(n,r){const i=r==null?void 0:r[aE];return i==null?null:na.makeFromBucketSpec(i,n)}function _E(n,r,i,s={}){n.host=`${r}:${i}`;const c=P2(r);c&&q2(`https://${n.host}/b`),n._isUsingEmulator=!0,n._protocol=c?"https":"http";const{mockUserToken:l}=s;l&&(n._overrideAuthToken=typeof l=="string"?l:H2(l,n.app.options.projectId))}class AE{constructor(r,i,s,c,l,d=!1){this.app=r,this._authProvider=i,this._appCheckProvider=s,this._url=c,this._firebaseVersion=l,this._isUsingEmulator=d,this._bucket=null,this._host=H0,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=iE,this._maxUploadRetryTime=rE,this._requests=new Set,c!=null?this._bucket=na.makeFromBucketSpec(c,this._host):this._bucket=Zv(this._host,this.app.options)}get host(){return this._host}set host(r){this._host=r,this._url!=null?this._bucket=na.makeFromBucketSpec(this._url,r):this._bucket=Zv(r,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(r){Xv("time",0,Number.POSITIVE_INFINITY,r),this._maxUploadRetryTime=r}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(r){Xv("time",0,Number.POSITIVE_INFINITY,r),this._maxOperationRetryTime=r}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const r=this._authProvider.getImmediate({optional:!0});if(r){const i=await r.getToken();if(i!==null)return i.accessToken}return null}async _getAppCheckToken(){if(M2(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const r=this._appCheckProvider.getImmediate({optional:!0});return r?(await r.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(r=>r.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(r){return new rc(this,r)}_makeRequest(r,i,s,c,l=!0){if(this._deleted)return new fE(F0());{const d=SE(r,this._appId,s,c,i,this._firebaseVersion,l,this._isUsingEmulator);return this._requests.add(d),d.getPromise().then(()=>this._requests.delete(d),()=>this._requests.delete(d)),d}}async makeRequestWithTokens(r,i){const[s,c]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(r,i,s,c).getPromise()}}const Kv="@firebase/storage",Wv="0.14.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V0="storage";function CE(n=U2(),r){n=I2(n);const s=B2(n,V0).getImmediate({identifier:r}),c=L2("storage");return c&&jE(s,...c),s}function jE(n,r,i,s={}){_E(n,r,i,s)}function NE(n,{instanceIdentifier:r}){const i=n.getProvider("app").getImmediate(),s=n.getProvider("auth-internal"),c=n.getProvider("app-check-internal");return new AE(i,s,c,r,z2)}function RE(){R2(new O2(V0,NE,"PUBLIC").setMultipleInstances(!0)),Uv(Kv,Wv,""),Uv(Kv,Wv,"esm2020")}RE();const OE="gen-lang-client-0940722768",zE="1:69569898006:web:dd71da1db3a414ce3e7737",ME="AIzaSyD8vcRAC5_hQ3SN38A2lIYMwJxSr4ZxxWw",DE="gen-lang-client-0940722768.firebaseapp.com",IE="ai-studio-110de884-43a1-43ec-8bb0-eedc032b0a2c",BE="gen-lang-client-0940722768.firebasestorage.app",LE="69569898006",UE="",sp={projectId:OE,appId:zE,apiKey:ME,authDomain:DE,firestoreDatabaseId:IE,storageBucket:BE,messagingSenderId:LE,measurementId:UE},lp=F2(sp),Qi=V2(lp),Qv=Y2(lp,sp.firestoreDatabaseId);CE(lp,sp.storageBucket);const PE=new G2;var Mf=(n=>(n.CREATE="create",n.UPDATE="update",n.DELETE="delete",n.LIST="list",n.GET="get",n.WRITE="write",n))(Mf||{});function Jv(n,r,i){var c,l,d,p;const s={error:n instanceof Error?n.message:String(n),authInfo:{userId:(c=Qi.currentUser)==null?void 0:c.uid,email:(l=Qi.currentUser)==null?void 0:l.email,emailVerified:(d=Qi.currentUser)==null?void 0:d.emailVerified,isAnonymous:(p=Qi.currentUser)==null?void 0:p.isAnonymous},operationType:r,path:i};throw console.error("Firestore Error: ",JSON.stringify(s)),new Error(JSON.stringify(s))}const Gi="listenmusic_offline_guest",Xd={uid:"offline_local_user",displayName:"Modo Offline (Local)",email:"offline@listenmusic.local",photoURL:null},Y0=M.createContext(void 0);function qE({children:n}){const[r,i]=M.useState(()=>typeof window<"u"&&(localStorage.getItem(Gi)==="true"||!navigator.onLine)?Xd:null),[s,c]=M.useState(()=>typeof window<"u"?localStorage.getItem(Gi)==="true"||!navigator.onLine:!1),[l,d]=M.useState(!0),[p,g]=M.useState(!1);M.useEffect(()=>{const x=setTimeout(()=>{d(!1)},2500),k=X2(Qi,b=>{if(clearTimeout(x),b){i(b),c(!1);try{localStorage.removeItem(Gi)}catch{}(async()=>{var y;try{const T=Pv(Qv,"users",b.uid),j=await Z2(T);j.exists()?g(((y=j.data())==null?void 0:y.isPremium)===!0):(await qv(T,{uid:b.uid,email:b.email,displayName:b.displayName,photoURL:b.photoURL,createdAt:K2(),isPremium:!1}),g(!1)),d(!1)}catch(T){Jv(T,Mf.WRITE,`users/${b.uid}`),d(!1)}})()}else typeof window<"u"&&(!navigator.onLine||localStorage.getItem(Gi)==="true")?(i(Xd),c(!0)):(i(null),c(!1)),g(!1),d(!1)});return()=>k()},[]);const v=()=>{try{localStorage.setItem(Gi,"true")}catch{}c(!0),i(Xd),d(!1)},w=async()=>{try{await Q2(Qi,PE);try{localStorage.removeItem(Gi)}catch{}c(!1)}catch(x){throw console.error("Login error:",x),x}},h=async()=>{try{try{localStorage.removeItem(Gi)}catch{}c(!1),i(null),await W2(Qi)}catch(x){throw console.error("Logout error:",x),x}},_=async x=>{if(!(!r||s))try{const k=Pv(Qv,"users",r.uid);await qv(k,{isPremium:x},{merge:!0}),g(x)}catch(k){Jv(k,Mf.WRITE,`users/${r.uid}`)}};return f.jsx(Y0.Provider,{value:{user:r,loading:l,isPremium:p,isGuest:s,continueAsGuest:v,loginWithGoogle:w,logout:h,updatePremiumStatus:_},children:n})}function ar(){const n=M.useContext(Y0);if(n===void 0)throw new Error("useAuth must be used within an AuthProvider");return n}function Ec(){return typeof window<"u"}function dn(n){return cp(n)?(n.nodeName||"").toLowerCase():"#document"}function en(n){var r;return(n==null||(r=n.ownerDocument)==null?void 0:r.defaultView)||window}function ya(n){var r;return(r=(cp(n)?n.ownerDocument:n.document)||window.document)==null?void 0:r.documentElement}function cp(n){return Ec()?n instanceof Node||n instanceof en(n).Node:!1}function gt(n){return Ec()?n instanceof Element||n instanceof en(n).Element:!1}function Pt(n){return Ec()?n instanceof HTMLElement||n instanceof en(n).HTMLElement:!1}function Jr(n){return!Ec()||typeof ShadowRoot>"u"?!1:n instanceof ShadowRoot||n instanceof en(n).ShadowRoot}function _i(n){const{overflow:r,overflowX:i,overflowY:s,display:c}=Dn(n);return/auto|scroll|overlay|hidden|clip/.test(r+s+i)&&c!=="inline"&&c!=="contents"}function HE(n){return/^(table|td|th)$/.test(dn(n))}function Sc(n){try{if(n.matches(":popover-open"))return!0}catch{}try{return n.matches(":modal")}catch{return!1}}const FE=/transform|translate|scale|rotate|perspective|filter/,VE=/paint|layout|strict|content/,Xi=n=>!!n&&n!=="none";let Zd;function up(n){const r=gt(n)?Dn(n):n;return Xi(r.transform)||Xi(r.translate)||Xi(r.scale)||Xi(r.rotate)||Xi(r.perspective)||!kc()&&(Xi(r.backdropFilter)||Xi(r.filter))||FE.test(r.willChange||"")||VE.test(r.contain||"")}function YE(n){let r=Ga(n);for(;Pt(r)&&!Va(r);){if(up(r))return r;if(Sc(r))return null;r=Ga(r)}return null}function kc(){return Zd==null&&(Zd=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Zd}function Va(n){return/^(html|body|#document)$/.test(dn(n))}function Dn(n){return en(n).getComputedStyle(n)}function Tc(n){return gt(n)?{scrollLeft:n.scrollLeft,scrollTop:n.scrollTop}:{scrollLeft:n.scrollX,scrollTop:n.scrollY}}function Ga(n){if(dn(n)==="html")return n;const r=n.assignedSlot||n.parentNode||Jr(n)&&n.host||ya(n);return Jr(r)?r.host:r}function G0(n){const r=Ga(n);return Va(r)?n.ownerDocument?n.ownerDocument.body:n.body:Pt(r)&&_i(r)?r:G0(r)}function us(n,r,i){var s;r===void 0&&(r=[]),i===void 0&&(i=!0);const c=G0(n),l=c===((s=n.ownerDocument)==null?void 0:s.body),d=en(c);if(l){const p=Df(d);return r.concat(d,d.visualViewport||[],_i(c)?c:[],p&&i?us(p):[])}else return r.concat(c,us(c,[],i))}function Df(n){return n.parent&&Object.getPrototypeOf(n.parent)?n.frameElement:null}const $v={};function Wn(n,r){const i=M.useRef($v);return i.current===$v&&(i.current=n(r)),i}const Kd=I0[`useInsertionEffect${Math.random().toFixed(1)}`.slice(0,-3)],GE=Kd&&Kd!==M.useLayoutEffect?Kd:n=>n();function et(n){const r=Wn(XE).current;return r.next=n,GE(r.effect),r.trampoline}function XE(){const n={next:void 0,callback:ZE,trampoline:(...r)=>{var i;return(i=n.callback)==null?void 0:i.call(n,...r)},effect:()=>{n.callback=n.next}};return n}function ZE(){}const KE={...I0},WE=()=>{},it=typeof document<"u"?M.useLayoutEffect:WE;function If(n,r){if(n&&!r)return n;if(!n&&r)return r;if(n||r)return{...n,...r}}const dp={};function fp(n,r,i,s,c){if(!i&&!s&&!n)return oc(r);let l=oc(n);return r&&(l=Ql(l,r)),i&&(l=Ql(l,i)),s&&(l=Ql(l,s)),l}function QE(n){if(n.length===0)return dp;if(n.length===1)return oc(n[0]);let r=oc(n[0]);for(let i=1;i<n.length;i+=1)r=Ql(r,n[i]);return r}function oc(n){return pp(n)?{...Z0(n,dp)}:JE(n)}function Ql(n,r){return pp(r)?Z0(r,n):$E(n,r)}function JE(n){const r={...n};for(const i in r){const s=r[i];X0(i,s)&&(r[i]=K0(s))}return r}function $E(n,r){if(!r)return n;for(const i in r){const s=r[i];switch(i){case"style":{n[i]=If(n.style,s);break}case"className":{n[i]=W0(n.className,s);break}default:X0(i,s)?n[i]=e5(n[i],s):n[i]=s}}return n}function X0(n,r){const i=n.charCodeAt(0),s=n.charCodeAt(1),c=n.charCodeAt(2);return i===111&&s===110&&c>=65&&c<=90&&(typeof r=="function"||typeof r>"u")}function pp(n){return typeof n=="function"}function Z0(n,r){return pp(n)?n(r):n??dp}function e5(n,r){return r?n?i=>{if(Q0(i)){const c=i;sc(c);const l=r(c);return c.baseUIHandlerPrevented||n==null||n(c),l}const s=r(i);return n==null||n(i),s}:K0(r):n}function K0(n){return n&&(r=>(Q0(r)&&sc(r),n(r)))}function sc(n){return n.preventBaseUIHandler=()=>{n.baseUIHandlerPrevented=!0},n}function W0(n,r){return r?n?r+" "+n:r:n}function Q0(n){return n!=null&&typeof n=="object"&&"nativeEvent"in n}function t5(n,r){return function(s,...c){const l=new URL(n);return l.searchParams.set("code",s.toString()),c.forEach(d=>l.searchParams.append("args[]",d)),`${r} error #${s}; visit ${l} for the full message.`}}const wa=t5("https://base-ui.com/production-error","Base UI"),n5=M.createContext(void 0);function a5(n=!1){const r=M.useContext(n5);if(r===void 0&&!n)throw new Error(wa(16));return r}function i5(n){const{focusableWhenDisabled:r,disabled:i,composite:s=!1,tabIndex:c=0,isNativeButton:l}=n,d=s&&r!==!1,p=s&&r===!1;return{props:M.useMemo(()=>{const v={onKeyDown(w){i&&r&&w.key!=="Tab"&&w.preventDefault()}};return s||(v.tabIndex=c,!l&&i&&(v.tabIndex=r?c:-1)),(l&&(r||d)||!l&&i)&&(v["aria-disabled"]=i),l&&(!r||p)&&(v.disabled=i),v},[s,i,r,d,p,l,c])}}function J0(n={}){const{disabled:r=!1,focusableWhenDisabled:i,tabIndex:s=0,native:c=!0,composite:l}=n,d=M.useRef(null),p=a5(!0),g=l??p!==void 0,{props:v}=i5({focusableWhenDisabled:i,disabled:r,composite:g,tabIndex:s,isNativeButton:c}),w=M.useCallback(()=>{const x=d.current;Wd(x)&&g&&r&&v.disabled===void 0&&x.disabled&&(x.disabled=!1)},[r,v.disabled,g]);it(w,[w]);const h=M.useCallback((x={})=>{const{onClick:k,onMouseDown:b,onKeyUp:E,onKeyDown:y,onPointerDown:T,...j}=x;return fp({type:c?"button":void 0,onClick(R){if(r){R.preventDefault();return}k==null||k(R)},onMouseDown(R){r||b==null||b(R)},onKeyDown(R){if(r||(sc(R),y==null||y(R),R.baseUIHandlerPrevented))return;const U=R.target===R.currentTarget,L=R.currentTarget,z=Wd(L),P=!c&&r5(L),K=U&&(c?z:!P),oe=R.key==="Enter",B=R.key===" ",Z=L.getAttribute("role"),S=(Z==null?void 0:Z.startsWith("menuitem"))||Z==="option"||Z==="gridcell";if(U&&g&&B){if(R.defaultPrevented&&S)return;R.preventDefault(),P||c&&z?(L.click(),R.preventBaseUIHandler()):K&&(k==null||k(R),R.preventBaseUIHandler());return}K&&(!c&&(B||oe)&&R.preventDefault(),!c&&oe&&(k==null||k(R)))},onKeyUp(R){if(!r){if(sc(R),E==null||E(R),R.target===R.currentTarget&&c&&g&&Wd(R.currentTarget)&&R.key===" "){R.preventDefault();return}R.baseUIHandlerPrevented||R.target===R.currentTarget&&!c&&!g&&R.key===" "&&(k==null||k(R))}},onPointerDown(R){if(r){R.preventDefault();return}T==null||T(R)}},c?void 0:{role:"button"},v,j)},[r,v,g,c]),_=et(x=>{d.current=x,w()});return{getButtonProps:h,buttonRef:_}}function Wd(n){return Pt(n)&&n.tagName==="BUTTON"}function r5(n){return!!((n==null?void 0:n.tagName)==="A"&&(n!=null&&n.href))}function lc(n,r,i,s){const c=Wn($0).current;return s5(c,n,r,i,s)&&ex(c,[n,r,i,s]),c.callback}function o5(n){const r=Wn($0).current;return l5(r,n)&&ex(r,n),r.callback}function $0(){return{callback:null,cleanup:null,refs:[]}}function s5(n,r,i,s,c){return n.refs[0]!==r||n.refs[1]!==i||n.refs[2]!==s||n.refs[3]!==c}function l5(n,r){return n.refs.length!==r.length||n.refs.some((i,s)=>i!==r[s])}function ex(n,r){if(n.refs=r,r.every(i=>i==null)){n.callback=null;return}n.callback=i=>{if(n.cleanup&&(n.cleanup(),n.cleanup=null),i!=null){const s=Array(r.length).fill(null);for(let c=0;c<r.length;c+=1){const l=r[c];if(l!=null)switch(typeof l){case"function":{const d=l(i);typeof d=="function"&&(s[c]=d);break}case"object":{l.current=i;break}}}n.cleanup=()=>{for(let c=0;c<r.length;c+=1){const l=r[c];if(l!=null)switch(typeof l){case"function":{const d=s[c];typeof d=="function"?d():l(null);break}case"object":{l.current=null;break}}}}}}}const c5=parseInt(M.version,10);function mp(n){return c5>=n}function eb(n){if(!M.isValidElement(n))return null;const r=n,i=r.props;return(mp(19)?i==null?void 0:i.ref:r.ref)??null}function u5(n,r){const i={};for(const s in n){const c=n[s];if(r!=null&&r.hasOwnProperty(s)){const l=r[s](c);l!=null&&Object.assign(i,l);continue}c===!0?i[`data-${s.toLowerCase()}`]="":c&&(i[`data-${s.toLowerCase()}`]=c.toString())}return i}function d5(n,r){return typeof n=="function"?n(r):n}function f5(n,r){return typeof n=="function"?n(r):n}function pn(){}const mn=Object.freeze({}),p5=500,m5={style:{transition:"none"}},tx="data-base-ui-click-trigger",h5={fallbackAxisSide:"end"},g5={clipPath:"inset(50%)",position:"fixed",top:0,left:0};function ra(n,r,i={}){const s=r.render,c=v5(r,i);if(i.enabled===!1)return null;const l=i.state??mn;return y5(n,s,c,l)}function v5(n,r={}){const{className:i,style:s,render:c}=n,{state:l=mn,ref:d,props:p,stateAttributesMapping:g,enabled:v=!0}=r,w=v?d5(i,l):void 0,h=v?f5(s,l):void 0,_=v?u5(l,g):mn,x=v&&p?b5(p):void 0,k=v?If(_,x)??{}:mn;return typeof document<"u"&&(v?Array.isArray(d)?k.ref=o5([k.ref,eb(c),...d]):k.ref=lc(k.ref,eb(c),d):lc(null,null)),v?(w!==void 0&&(k.className=W0(k.className,w)),h!==void 0&&(k.style=If(k.style,h)),k):mn}function b5(n){return Array.isArray(n)?QE(n):fp(void 0,n)}const x5=Symbol.for("react.lazy");function y5(n,r,i,s){if(r){if(typeof r=="function")return r(i,s);const c=fp(i,r.props);c.ref=i.ref;let l=r;return(l==null?void 0:l.$$typeof)===x5&&(l=M.Children.toArray(r)[0]),M.cloneElement(l,c)}if(n&&typeof n=="string")return w5(n,i);throw new Error(wa(8))}function w5(n,r){return n==="button"?M.createElement("button",{type:"button",...r,key:r.key}):n==="img"?M.createElement("img",{alt:"",...r,key:r.key}):M.createElement(n,r)}const E5=M.forwardRef(function(r,i){const{render:s,className:c,disabled:l=!1,focusableWhenDisabled:d=!1,nativeButton:p=!0,style:g,...v}=r,{getButtonProps:w,buttonRef:h}=J0({disabled:l,focusableWhenDisabled:d,native:p});return ra("button",r,{state:{disabled:l},ref:[i,h],props:[v,w]})});function nx(n){var r,i,s="";if(typeof n=="string"||typeof n=="number")s+=n;else if(typeof n=="object")if(Array.isArray(n)){var c=n.length;for(r=0;r<c;r++)n[r]&&(i=nx(n[r]))&&(s&&(s+=" "),s+=i)}else for(i in n)n[i]&&(s&&(s+=" "),s+=i);return s}function hp(){for(var n,r,i=0,s="",c=arguments.length;i<c;i++)(n=arguments[i])&&(r=nx(n))&&(s&&(s+=" "),s+=r);return s}const tb=n=>typeof n=="boolean"?`${n}`:n===0?"0":n,nb=hp,S5=(n,r)=>i=>{var s;if((r==null?void 0:r.variants)==null)return nb(n,i==null?void 0:i.class,i==null?void 0:i.className);const{variants:c,defaultVariants:l}=r,d=Object.keys(c).map(v=>{const w=i==null?void 0:i[v],h=l==null?void 0:l[v];if(w===null)return null;const _=tb(w)||tb(h);return c[v][_]}),p=i&&Object.entries(i).reduce((v,w)=>{let[h,_]=w;return _===void 0||(v[h]=_),v},{}),g=r==null||(s=r.compoundVariants)===null||s===void 0?void 0:s.reduce((v,w)=>{let{class:h,className:_,...x}=w;return Object.entries(x).every(k=>{let[b,E]=k;return Array.isArray(E)?E.includes({...l,...p}[b]):{...l,...p}[b]===E})?[...v,h,_]:v},[]);return nb(n,d,g,i==null?void 0:i.class,i==null?void 0:i.className)},k5=(n,r)=>{const i=new Array(n.length+r.length);for(let s=0;s<n.length;s++)i[s]=n[s];for(let s=0;s<r.length;s++)i[n.length+s]=r[s];return i},T5=(n,r)=>({classGroupId:n,validator:r}),ax=(n=new Map,r=null,i)=>({nextPart:n,validators:r,classGroupId:i}),cc="-",ab=[],_5="arbitrary..",A5=n=>{const r=j5(n),{conflictingClassGroups:i,conflictingClassGroupModifiers:s}=n;return{getClassGroupId:d=>{if(d.startsWith("[")&&d.endsWith("]"))return C5(d);const p=d.split(cc),g=p[0]===""&&p.length>1?1:0;return ix(p,g,r)},getConflictingClassGroupIds:(d,p)=>{if(p){const g=s[d],v=i[d];return g?v?k5(v,g):g:v||ab}return i[d]||ab}}},ix=(n,r,i)=>{if(n.length-r===0)return i.classGroupId;const c=n[r],l=i.nextPart.get(c);if(l){const v=ix(n,r+1,l);if(v)return v}const d=i.validators;if(d===null)return;const p=r===0?n.join(cc):n.slice(r).join(cc),g=d.length;for(let v=0;v<g;v++){const w=d[v];if(w.validator(p))return w.classGroupId}},C5=n=>n.slice(1,-1).indexOf(":")===-1?void 0:(()=>{const r=n.slice(1,-1),i=r.indexOf(":"),s=r.slice(0,i);return s?_5+s:void 0})(),j5=n=>{const{theme:r,classGroups:i}=n;return N5(i,r)},N5=(n,r)=>{const i=ax();for(const s in n){const c=n[s];gp(c,i,s,r)}return i},gp=(n,r,i,s)=>{const c=n.length;for(let l=0;l<c;l++){const d=n[l];R5(d,r,i,s)}},R5=(n,r,i,s)=>{if(typeof n=="string"){O5(n,r,i);return}if(typeof n=="function"){z5(n,r,i,s);return}M5(n,r,i,s)},O5=(n,r,i)=>{const s=n===""?r:rx(r,n);s.classGroupId=i},z5=(n,r,i,s)=>{if(D5(n)){gp(n(s),r,i,s);return}r.validators===null&&(r.validators=[]),r.validators.push(T5(i,n))},M5=(n,r,i,s)=>{const c=Object.entries(n),l=c.length;for(let d=0;d<l;d++){const[p,g]=c[d];gp(g,rx(r,p),i,s)}},rx=(n,r)=>{let i=n;const s=r.split(cc),c=s.length;for(let l=0;l<c;l++){const d=s[l];let p=i.nextPart.get(d);p||(p=ax(),i.nextPart.set(d,p)),i=p}return i},D5=n=>"isThemeGetter"in n&&n.isThemeGetter===!0,I5=n=>{if(n<1)return{get:()=>{},set:()=>{}};let r=0,i=Object.create(null),s=Object.create(null);const c=(l,d)=>{i[l]=d,r++,r>n&&(r=0,s=i,i=Object.create(null))};return{get(l){let d=i[l];if(d!==void 0)return d;if((d=s[l])!==void 0)return c(l,d),d},set(l,d){l in i?i[l]=d:c(l,d)}}},Bf="!",ib=":",B5=[],rb=(n,r,i,s,c)=>({modifiers:n,hasImportantModifier:r,baseClassName:i,maybePostfixModifierPosition:s,isExternal:c}),L5=n=>{const{prefix:r,experimentalParseClassName:i}=n;let s=c=>{const l=[];let d=0,p=0,g=0,v;const w=c.length;for(let b=0;b<w;b++){const E=c[b];if(d===0&&p===0){if(E===ib){l.push(c.slice(g,b)),g=b+1;continue}if(E==="/"){v=b;continue}}E==="["?d++:E==="]"?d--:E==="("?p++:E===")"&&p--}const h=l.length===0?c:c.slice(g);let _=h,x=!1;h.endsWith(Bf)?(_=h.slice(0,-1),x=!0):h.startsWith(Bf)&&(_=h.slice(1),x=!0);const k=v&&v>g?v-g:void 0;return rb(l,x,_,k)};if(r){const c=r+ib,l=s;s=d=>d.startsWith(c)?l(d.slice(c.length)):rb(B5,!1,d,void 0,!0)}if(i){const c=s;s=l=>i({className:l,parseClassName:c})}return s},U5=n=>{const r=new Map;return n.orderSensitiveModifiers.forEach((i,s)=>{r.set(i,1e6+s)}),i=>{const s=[];let c=[];for(let l=0;l<i.length;l++){const d=i[l],p=d[0]==="[",g=r.has(d);p||g?(c.length>0&&(c.sort(),s.push(...c),c=[]),s.push(d)):c.push(d)}return c.length>0&&(c.sort(),s.push(...c)),s}},P5=n=>({cache:I5(n.cacheSize),parseClassName:L5(n),sortModifiers:U5(n),...A5(n)}),q5=/\s+/,H5=(n,r)=>{const{parseClassName:i,getClassGroupId:s,getConflictingClassGroupIds:c,sortModifiers:l}=r,d=[],p=n.trim().split(q5);let g="";for(let v=p.length-1;v>=0;v-=1){const w=p[v],{isExternal:h,modifiers:_,hasImportantModifier:x,baseClassName:k,maybePostfixModifierPosition:b}=i(w);if(h){g=w+(g.length>0?" "+g:g);continue}let E=!!b,y=s(E?k.substring(0,b):k);if(!y){if(!E){g=w+(g.length>0?" "+g:g);continue}if(y=s(k),!y){g=w+(g.length>0?" "+g:g);continue}E=!1}const T=_.length===0?"":_.length===1?_[0]:l(_).join(":"),j=x?T+Bf:T,N=j+y;if(d.indexOf(N)>-1)continue;d.push(N);const R=c(y,E);for(let U=0;U<R.length;++U){const L=R[U];d.push(j+L)}g=w+(g.length>0?" "+g:g)}return g},F5=(...n)=>{let r=0,i,s,c="";for(;r<n.length;)(i=n[r++])&&(s=ox(i))&&(c&&(c+=" "),c+=s);return c},ox=n=>{if(typeof n=="string")return n;let r,i="";for(let s=0;s<n.length;s++)n[s]&&(r=ox(n[s]))&&(i&&(i+=" "),i+=r);return i},V5=(n,...r)=>{let i,s,c,l;const d=g=>{const v=r.reduce((w,h)=>h(w),n());return i=P5(v),s=i.cache.get,c=i.cache.set,l=p,p(g)},p=g=>{const v=s(g);if(v)return v;const w=H5(g,i);return c(g,w),w};return l=d,(...g)=>l(F5(...g))},Y5=[],$t=n=>{const r=i=>i[n]||Y5;return r.isThemeGetter=!0,r},sx=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,lx=/^\((?:(\w[\w-]*):)?(.+)\)$/i,G5=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,X5=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Z5=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,K5=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,W5=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,Q5=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,xi=n=>G5.test(n),rt=n=>!!n&&!Number.isNaN(Number(n)),yi=n=>!!n&&Number.isInteger(Number(n)),Qd=n=>n.endsWith("%")&&rt(n.slice(0,-1)),Ha=n=>X5.test(n),cx=()=>!0,J5=n=>Z5.test(n)&&!K5.test(n),vp=()=>!1,$5=n=>W5.test(n),eS=n=>Q5.test(n),tS=n=>!Ie(n)&&!Ue(n),nS=n=>Ai(n,fx,vp),Ie=n=>sx.test(n),Zi=n=>Ai(n,px,J5),ob=n=>Ai(n,uS,rt),aS=n=>Ai(n,hx,cx),iS=n=>Ai(n,mx,vp),sb=n=>Ai(n,ux,vp),rS=n=>Ai(n,dx,eS),Ml=n=>Ai(n,gx,$5),Ue=n=>lx.test(n),ts=n=>ir(n,px),oS=n=>ir(n,mx),lb=n=>ir(n,ux),sS=n=>ir(n,fx),lS=n=>ir(n,dx),Dl=n=>ir(n,gx,!0),cS=n=>ir(n,hx,!0),Ai=(n,r,i)=>{const s=sx.exec(n);return s?s[1]?r(s[1]):i(s[2]):!1},ir=(n,r,i=!1)=>{const s=lx.exec(n);return s?s[1]?r(s[1]):i:!1},ux=n=>n==="position"||n==="percentage",dx=n=>n==="image"||n==="url",fx=n=>n==="length"||n==="size"||n==="bg-size",px=n=>n==="length",uS=n=>n==="number",mx=n=>n==="family-name",hx=n=>n==="number"||n==="weight",gx=n=>n==="shadow",dS=()=>{const n=$t("color"),r=$t("font"),i=$t("text"),s=$t("font-weight"),c=$t("tracking"),l=$t("leading"),d=$t("breakpoint"),p=$t("container"),g=$t("spacing"),v=$t("radius"),w=$t("shadow"),h=$t("inset-shadow"),_=$t("text-shadow"),x=$t("drop-shadow"),k=$t("blur"),b=$t("perspective"),E=$t("aspect"),y=$t("ease"),T=$t("animate"),j=()=>["auto","avoid","all","avoid-page","page","left","right","column"],N=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],R=()=>[...N(),Ue,Ie],U=()=>["auto","hidden","clip","visible","scroll"],L=()=>["auto","contain","none"],z=()=>[Ue,Ie,g],P=()=>[xi,"full","auto",...z()],K=()=>[yi,"none","subgrid",Ue,Ie],oe=()=>["auto",{span:["full",yi,Ue,Ie]},yi,Ue,Ie],B=()=>[yi,"auto",Ue,Ie],Z=()=>["auto","min","max","fr",Ue,Ie],S=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],D=()=>["start","end","center","stretch","center-safe","end-safe"],I=()=>["auto",...z()],V=()=>[xi,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...z()],W=()=>[xi,"screen","full","dvw","lvw","svw","min","max","fit",...z()],O=()=>[xi,"screen","full","lh","dvh","lvh","svh","min","max","fit",...z()],F=()=>[n,Ue,Ie],X=()=>[...N(),lb,sb,{position:[Ue,Ie]}],H=()=>["no-repeat",{repeat:["","x","y","space","round"]}],te=()=>["auto","cover","contain",sS,nS,{size:[Ue,Ie]}],$=()=>[Qd,ts,Zi],J=()=>["","none","full",v,Ue,Ie],ce=()=>["",rt,ts,Zi],Se=()=>["solid","dashed","dotted","double"],ue=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],Ee=()=>[rt,Qd,lb,sb],Re=()=>["","none",k,Ue,Ie],Me=()=>["none",rt,Ue,Ie],Ne=()=>["none",rt,Ue,Ie],je=()=>[rt,Ue,Ie],C=()=>[xi,"full",...z()];return{cacheSize:500,theme:{animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[Ha],breakpoint:[Ha],color:[cx],container:[Ha],"drop-shadow":[Ha],ease:["in","out","in-out"],font:[tS],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[Ha],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[Ha],shadow:[Ha],spacing:["px",rt],text:[Ha],"text-shadow":[Ha],tracking:["tighter","tight","normal","wide","wider","widest"]},classGroups:{aspect:[{aspect:["auto","square",xi,Ie,Ue,E]}],container:["container"],columns:[{columns:[rt,Ie,Ue,p]}],"break-after":[{"break-after":j()}],"break-before":[{"break-before":j()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only","not-sr-only"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:R()}],overflow:[{overflow:U()}],"overflow-x":[{"overflow-x":U()}],"overflow-y":[{"overflow-y":U()}],overscroll:[{overscroll:L()}],"overscroll-x":[{"overscroll-x":L()}],"overscroll-y":[{"overscroll-y":L()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:P()}],"inset-x":[{"inset-x":P()}],"inset-y":[{"inset-y":P()}],start:[{"inset-s":P(),start:P()}],end:[{"inset-e":P(),end:P()}],"inset-bs":[{"inset-bs":P()}],"inset-be":[{"inset-be":P()}],top:[{top:P()}],right:[{right:P()}],bottom:[{bottom:P()}],left:[{left:P()}],visibility:["visible","invisible","collapse"],z:[{z:[yi,"auto",Ue,Ie]}],basis:[{basis:[xi,"full","auto",p,...z()]}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["nowrap","wrap","wrap-reverse"]}],flex:[{flex:[rt,xi,"auto","initial","none",Ie]}],grow:[{grow:["",rt,Ue,Ie]}],shrink:[{shrink:["",rt,Ue,Ie]}],order:[{order:[yi,"first","last","none",Ue,Ie]}],"grid-cols":[{"grid-cols":K()}],"col-start-end":[{col:oe()}],"col-start":[{"col-start":B()}],"col-end":[{"col-end":B()}],"grid-rows":[{"grid-rows":K()}],"row-start-end":[{row:oe()}],"row-start":[{"row-start":B()}],"row-end":[{"row-end":B()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":Z()}],"auto-rows":[{"auto-rows":Z()}],gap:[{gap:z()}],"gap-x":[{"gap-x":z()}],"gap-y":[{"gap-y":z()}],"justify-content":[{justify:[...S(),"normal"]}],"justify-items":[{"justify-items":[...D(),"normal"]}],"justify-self":[{"justify-self":["auto",...D()]}],"align-content":[{content:["normal",...S()]}],"align-items":[{items:[...D(),{baseline:["","last"]}]}],"align-self":[{self:["auto",...D(),{baseline:["","last"]}]}],"place-content":[{"place-content":S()}],"place-items":[{"place-items":[...D(),"baseline"]}],"place-self":[{"place-self":["auto",...D()]}],p:[{p:z()}],px:[{px:z()}],py:[{py:z()}],ps:[{ps:z()}],pe:[{pe:z()}],pbs:[{pbs:z()}],pbe:[{pbe:z()}],pt:[{pt:z()}],pr:[{pr:z()}],pb:[{pb:z()}],pl:[{pl:z()}],m:[{m:I()}],mx:[{mx:I()}],my:[{my:I()}],ms:[{ms:I()}],me:[{me:I()}],mbs:[{mbs:I()}],mbe:[{mbe:I()}],mt:[{mt:I()}],mr:[{mr:I()}],mb:[{mb:I()}],ml:[{ml:I()}],"space-x":[{"space-x":z()}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":z()}],"space-y-reverse":["space-y-reverse"],size:[{size:V()}],"inline-size":[{inline:["auto",...W()]}],"min-inline-size":[{"min-inline":["auto",...W()]}],"max-inline-size":[{"max-inline":["none",...W()]}],"block-size":[{block:["auto",...O()]}],"min-block-size":[{"min-block":["auto",...O()]}],"max-block-size":[{"max-block":["none",...O()]}],w:[{w:[p,"screen",...V()]}],"min-w":[{"min-w":[p,"screen","none",...V()]}],"max-w":[{"max-w":[p,"screen","none","prose",{screen:[d]},...V()]}],h:[{h:["screen","lh",...V()]}],"min-h":[{"min-h":["screen","lh","none",...V()]}],"max-h":[{"max-h":["screen","lh",...V()]}],"font-size":[{text:["base",i,ts,Zi]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:[s,cS,aS]}],"font-stretch":[{"font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Qd,Ie]}],"font-family":[{font:[oS,iS,r]}],"font-features":[{"font-features":[Ie]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:[c,Ue,Ie]}],"line-clamp":[{"line-clamp":[rt,"none",Ue,ob]}],leading:[{leading:[l,...z()]}],"list-image":[{"list-image":["none",Ue,Ie]}],"list-style-position":[{list:["inside","outside"]}],"list-style-type":[{list:["disc","decimal","none",Ue,Ie]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"placeholder-color":[{placeholder:F()}],"text-color":[{text:F()}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...Se(),"wavy"]}],"text-decoration-thickness":[{decoration:[rt,"from-font","auto",Ue,Zi]}],"text-decoration-color":[{decoration:F()}],"underline-offset":[{"underline-offset":[rt,"auto",Ue,Ie]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:z()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",Ue,Ie]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],wrap:[{wrap:["break-word","anywhere","normal"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",Ue,Ie]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:X()}],"bg-repeat":[{bg:H()}],"bg-size":[{bg:te()}],"bg-image":[{bg:["none",{linear:[{to:["t","tr","r","br","b","bl","l","tl"]},yi,Ue,Ie],radial:["",Ue,Ie],conic:[yi,Ue,Ie]},lS,rS]}],"bg-color":[{bg:F()}],"gradient-from-pos":[{from:$()}],"gradient-via-pos":[{via:$()}],"gradient-to-pos":[{to:$()}],"gradient-from":[{from:F()}],"gradient-via":[{via:F()}],"gradient-to":[{to:F()}],rounded:[{rounded:J()}],"rounded-s":[{"rounded-s":J()}],"rounded-e":[{"rounded-e":J()}],"rounded-t":[{"rounded-t":J()}],"rounded-r":[{"rounded-r":J()}],"rounded-b":[{"rounded-b":J()}],"rounded-l":[{"rounded-l":J()}],"rounded-ss":[{"rounded-ss":J()}],"rounded-se":[{"rounded-se":J()}],"rounded-ee":[{"rounded-ee":J()}],"rounded-es":[{"rounded-es":J()}],"rounded-tl":[{"rounded-tl":J()}],"rounded-tr":[{"rounded-tr":J()}],"rounded-br":[{"rounded-br":J()}],"rounded-bl":[{"rounded-bl":J()}],"border-w":[{border:ce()}],"border-w-x":[{"border-x":ce()}],"border-w-y":[{"border-y":ce()}],"border-w-s":[{"border-s":ce()}],"border-w-e":[{"border-e":ce()}],"border-w-bs":[{"border-bs":ce()}],"border-w-be":[{"border-be":ce()}],"border-w-t":[{"border-t":ce()}],"border-w-r":[{"border-r":ce()}],"border-w-b":[{"border-b":ce()}],"border-w-l":[{"border-l":ce()}],"divide-x":[{"divide-x":ce()}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":ce()}],"divide-y-reverse":["divide-y-reverse"],"border-style":[{border:[...Se(),"hidden","none"]}],"divide-style":[{divide:[...Se(),"hidden","none"]}],"border-color":[{border:F()}],"border-color-x":[{"border-x":F()}],"border-color-y":[{"border-y":F()}],"border-color-s":[{"border-s":F()}],"border-color-e":[{"border-e":F()}],"border-color-bs":[{"border-bs":F()}],"border-color-be":[{"border-be":F()}],"border-color-t":[{"border-t":F()}],"border-color-r":[{"border-r":F()}],"border-color-b":[{"border-b":F()}],"border-color-l":[{"border-l":F()}],"divide-color":[{divide:F()}],"outline-style":[{outline:[...Se(),"none","hidden"]}],"outline-offset":[{"outline-offset":[rt,Ue,Ie]}],"outline-w":[{outline:["",rt,ts,Zi]}],"outline-color":[{outline:F()}],shadow:[{shadow:["","none",w,Dl,Ml]}],"shadow-color":[{shadow:F()}],"inset-shadow":[{"inset-shadow":["none",h,Dl,Ml]}],"inset-shadow-color":[{"inset-shadow":F()}],"ring-w":[{ring:ce()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:F()}],"ring-offset-w":[{"ring-offset":[rt,Zi]}],"ring-offset-color":[{"ring-offset":F()}],"inset-ring-w":[{"inset-ring":ce()}],"inset-ring-color":[{"inset-ring":F()}],"text-shadow":[{"text-shadow":["none",_,Dl,Ml]}],"text-shadow-color":[{"text-shadow":F()}],opacity:[{opacity:[rt,Ue,Ie]}],"mix-blend":[{"mix-blend":[...ue(),"plus-darker","plus-lighter"]}],"bg-blend":[{"bg-blend":ue()}],"mask-clip":[{"mask-clip":["border","padding","content","fill","stroke","view"]},"mask-no-clip"],"mask-composite":[{mask:["add","subtract","intersect","exclude"]}],"mask-image-linear-pos":[{"mask-linear":[rt]}],"mask-image-linear-from-pos":[{"mask-linear-from":Ee()}],"mask-image-linear-to-pos":[{"mask-linear-to":Ee()}],"mask-image-linear-from-color":[{"mask-linear-from":F()}],"mask-image-linear-to-color":[{"mask-linear-to":F()}],"mask-image-t-from-pos":[{"mask-t-from":Ee()}],"mask-image-t-to-pos":[{"mask-t-to":Ee()}],"mask-image-t-from-color":[{"mask-t-from":F()}],"mask-image-t-to-color":[{"mask-t-to":F()}],"mask-image-r-from-pos":[{"mask-r-from":Ee()}],"mask-image-r-to-pos":[{"mask-r-to":Ee()}],"mask-image-r-from-color":[{"mask-r-from":F()}],"mask-image-r-to-color":[{"mask-r-to":F()}],"mask-image-b-from-pos":[{"mask-b-from":Ee()}],"mask-image-b-to-pos":[{"mask-b-to":Ee()}],"mask-image-b-from-color":[{"mask-b-from":F()}],"mask-image-b-to-color":[{"mask-b-to":F()}],"mask-image-l-from-pos":[{"mask-l-from":Ee()}],"mask-image-l-to-pos":[{"mask-l-to":Ee()}],"mask-image-l-from-color":[{"mask-l-from":F()}],"mask-image-l-to-color":[{"mask-l-to":F()}],"mask-image-x-from-pos":[{"mask-x-from":Ee()}],"mask-image-x-to-pos":[{"mask-x-to":Ee()}],"mask-image-x-from-color":[{"mask-x-from":F()}],"mask-image-x-to-color":[{"mask-x-to":F()}],"mask-image-y-from-pos":[{"mask-y-from":Ee()}],"mask-image-y-to-pos":[{"mask-y-to":Ee()}],"mask-image-y-from-color":[{"mask-y-from":F()}],"mask-image-y-to-color":[{"mask-y-to":F()}],"mask-image-radial":[{"mask-radial":[Ue,Ie]}],"mask-image-radial-from-pos":[{"mask-radial-from":Ee()}],"mask-image-radial-to-pos":[{"mask-radial-to":Ee()}],"mask-image-radial-from-color":[{"mask-radial-from":F()}],"mask-image-radial-to-color":[{"mask-radial-to":F()}],"mask-image-radial-shape":[{"mask-radial":["circle","ellipse"]}],"mask-image-radial-size":[{"mask-radial":[{closest:["side","corner"],farthest:["side","corner"]}]}],"mask-image-radial-pos":[{"mask-radial-at":N()}],"mask-image-conic-pos":[{"mask-conic":[rt]}],"mask-image-conic-from-pos":[{"mask-conic-from":Ee()}],"mask-image-conic-to-pos":[{"mask-conic-to":Ee()}],"mask-image-conic-from-color":[{"mask-conic-from":F()}],"mask-image-conic-to-color":[{"mask-conic-to":F()}],"mask-mode":[{mask:["alpha","luminance","match"]}],"mask-origin":[{"mask-origin":["border","padding","content","fill","stroke","view"]}],"mask-position":[{mask:X()}],"mask-repeat":[{mask:H()}],"mask-size":[{mask:te()}],"mask-type":[{"mask-type":["alpha","luminance"]}],"mask-image":[{mask:["none",Ue,Ie]}],filter:[{filter:["","none",Ue,Ie]}],blur:[{blur:Re()}],brightness:[{brightness:[rt,Ue,Ie]}],contrast:[{contrast:[rt,Ue,Ie]}],"drop-shadow":[{"drop-shadow":["","none",x,Dl,Ml]}],"drop-shadow-color":[{"drop-shadow":F()}],grayscale:[{grayscale:["",rt,Ue,Ie]}],"hue-rotate":[{"hue-rotate":[rt,Ue,Ie]}],invert:[{invert:["",rt,Ue,Ie]}],saturate:[{saturate:[rt,Ue,Ie]}],sepia:[{sepia:["",rt,Ue,Ie]}],"backdrop-filter":[{"backdrop-filter":["","none",Ue,Ie]}],"backdrop-blur":[{"backdrop-blur":Re()}],"backdrop-brightness":[{"backdrop-brightness":[rt,Ue,Ie]}],"backdrop-contrast":[{"backdrop-contrast":[rt,Ue,Ie]}],"backdrop-grayscale":[{"backdrop-grayscale":["",rt,Ue,Ie]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[rt,Ue,Ie]}],"backdrop-invert":[{"backdrop-invert":["",rt,Ue,Ie]}],"backdrop-opacity":[{"backdrop-opacity":[rt,Ue,Ie]}],"backdrop-saturate":[{"backdrop-saturate":[rt,Ue,Ie]}],"backdrop-sepia":[{"backdrop-sepia":["",rt,Ue,Ie]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":z()}],"border-spacing-x":[{"border-spacing-x":z()}],"border-spacing-y":[{"border-spacing-y":z()}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["","all","colors","opacity","shadow","transform","none",Ue,Ie]}],"transition-behavior":[{transition:["normal","discrete"]}],duration:[{duration:[rt,"initial",Ue,Ie]}],ease:[{ease:["linear","initial",y,Ue,Ie]}],delay:[{delay:[rt,Ue,Ie]}],animate:[{animate:["none",T,Ue,Ie]}],backface:[{backface:["hidden","visible"]}],perspective:[{perspective:[b,Ue,Ie]}],"perspective-origin":[{"perspective-origin":R()}],rotate:[{rotate:Me()}],"rotate-x":[{"rotate-x":Me()}],"rotate-y":[{"rotate-y":Me()}],"rotate-z":[{"rotate-z":Me()}],scale:[{scale:Ne()}],"scale-x":[{"scale-x":Ne()}],"scale-y":[{"scale-y":Ne()}],"scale-z":[{"scale-z":Ne()}],"scale-3d":["scale-3d"],skew:[{skew:je()}],"skew-x":[{"skew-x":je()}],"skew-y":[{"skew-y":je()}],transform:[{transform:[Ue,Ie,"","none","gpu","cpu"]}],"transform-origin":[{origin:R()}],"transform-style":[{transform:["3d","flat"]}],translate:[{translate:C()}],"translate-x":[{"translate-x":C()}],"translate-y":[{"translate-y":C()}],"translate-z":[{"translate-z":C()}],"translate-none":["translate-none"],accent:[{accent:F()}],appearance:[{appearance:["none","auto"]}],"caret-color":[{caret:F()}],"color-scheme":[{scheme:["normal","dark","light","light-dark","only-dark","only-light"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",Ue,Ie]}],"field-sizing":[{"field-sizing":["fixed","content"]}],"pointer-events":[{"pointer-events":["auto","none"]}],resize:[{resize:["none","","y","x"]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":z()}],"scroll-mx":[{"scroll-mx":z()}],"scroll-my":[{"scroll-my":z()}],"scroll-ms":[{"scroll-ms":z()}],"scroll-me":[{"scroll-me":z()}],"scroll-mbs":[{"scroll-mbs":z()}],"scroll-mbe":[{"scroll-mbe":z()}],"scroll-mt":[{"scroll-mt":z()}],"scroll-mr":[{"scroll-mr":z()}],"scroll-mb":[{"scroll-mb":z()}],"scroll-ml":[{"scroll-ml":z()}],"scroll-p":[{"scroll-p":z()}],"scroll-px":[{"scroll-px":z()}],"scroll-py":[{"scroll-py":z()}],"scroll-ps":[{"scroll-ps":z()}],"scroll-pe":[{"scroll-pe":z()}],"scroll-pbs":[{"scroll-pbs":z()}],"scroll-pbe":[{"scroll-pbe":z()}],"scroll-pt":[{"scroll-pt":z()}],"scroll-pr":[{"scroll-pr":z()}],"scroll-pb":[{"scroll-pb":z()}],"scroll-pl":[{"scroll-pl":z()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",Ue,Ie]}],fill:[{fill:["none",...F()]}],"stroke-w":[{stroke:[rt,ts,Zi,ob]}],stroke:[{stroke:["none",...F()]}],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]},orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]}},vx=V5(dS);function vs(...n){return vx(hp(n))}const fS=S5("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground [a]:hover:bg-primary/80",outline:"border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",ghost:"hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",destructive:"bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",xs:"h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",lg:"h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",icon:"size-8","icon-xs":"size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg","icon-lg":"size-9"}},defaultVariants:{variant:"default",size:"default"}});function Xe({className:n,variant:r="default",size:i="default",...s}){return f.jsx(E5,{"data-slot":"button",className:vs(fS({variant:r,size:i,className:n})),...s})}var Xa=D0();const pS=hs(Xa);function mS(n){if(typeof document>"u")return;let r=document.head||document.getElementsByTagName("head")[0],i=document.createElement("style");i.type="text/css",r.appendChild(i),i.styleSheet?i.styleSheet.cssText=n:i.appendChild(document.createTextNode(n))}const hS=n=>{switch(n){case"success":return bS;case"info":return yS;case"warning":return xS;case"error":return wS;default:return null}},gS=Array(12).fill(0),vS=({visible:n,className:r})=>ze.createElement("div",{className:["sonner-loading-wrapper",r].filter(Boolean).join(" "),"data-visible":n},ze.createElement("div",{className:"sonner-spinner"},gS.map((i,s)=>ze.createElement("div",{className:"sonner-loading-bar",key:`spinner-bar-${s}`})))),bS=ze.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},ze.createElement("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",clipRule:"evenodd"})),xS=ze.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",height:"20",width:"20"},ze.createElement("path",{fillRule:"evenodd",d:"M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",clipRule:"evenodd"})),yS=ze.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},ze.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",clipRule:"evenodd"})),wS=ze.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 20 20",fill:"currentColor",height:"20",width:"20"},ze.createElement("path",{fillRule:"evenodd",d:"M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",clipRule:"evenodd"})),ES=ze.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},ze.createElement("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),ze.createElement("line",{x1:"6",y1:"6",x2:"18",y2:"18"})),SS=()=>{const[n,r]=ze.useState(document.hidden);return ze.useEffect(()=>{const i=()=>{r(document.hidden)};return document.addEventListener("visibilitychange",i),()=>window.removeEventListener("visibilitychange",i)},[]),n};let Lf=1;class kS{constructor(){this.subscribe=r=>(this.subscribers.push(r),()=>{const i=this.subscribers.indexOf(r);this.subscribers.splice(i,1)}),this.publish=r=>{this.subscribers.forEach(i=>i(r))},this.addToast=r=>{this.publish(r),this.toasts=[...this.toasts,r]},this.create=r=>{var i;const{message:s,...c}=r,l=typeof(r==null?void 0:r.id)=="number"||((i=r.id)==null?void 0:i.length)>0?r.id:Lf++,d=this.toasts.find(g=>g.id===l),p=r.dismissible===void 0?!0:r.dismissible;return this.dismissedToasts.has(l)&&this.dismissedToasts.delete(l),d?this.toasts=this.toasts.map(g=>g.id===l?(this.publish({...g,...r,id:l,title:s}),{...g,...r,id:l,dismissible:p,title:s}):g):this.addToast({title:s,...c,dismissible:p,id:l}),l},this.dismiss=r=>(r?(this.dismissedToasts.add(r),requestAnimationFrame(()=>this.subscribers.forEach(i=>i({id:r,dismiss:!0})))):this.toasts.forEach(i=>{this.subscribers.forEach(s=>s({id:i.id,dismiss:!0}))}),r),this.message=(r,i)=>this.create({...i,message:r}),this.error=(r,i)=>this.create({...i,message:r,type:"error"}),this.success=(r,i)=>this.create({...i,type:"success",message:r}),this.info=(r,i)=>this.create({...i,type:"info",message:r}),this.warning=(r,i)=>this.create({...i,type:"warning",message:r}),this.loading=(r,i)=>this.create({...i,type:"loading",message:r}),this.promise=(r,i)=>{if(!i)return;let s;i.loading!==void 0&&(s=this.create({...i,promise:r,type:"loading",message:i.loading,description:typeof i.description!="function"?i.description:void 0}));const c=Promise.resolve(r instanceof Function?r():r);let l=s!==void 0,d;const p=c.then(async v=>{if(d=["resolve",v],ze.isValidElement(v))l=!1,this.create({id:s,type:"default",message:v});else if(_S(v)&&!v.ok){l=!1;const h=typeof i.error=="function"?await i.error(`HTTP error! status: ${v.status}`):i.error,_=typeof i.description=="function"?await i.description(`HTTP error! status: ${v.status}`):i.description,k=typeof h=="object"&&!ze.isValidElement(h)?h:{message:h};this.create({id:s,type:"error",description:_,...k})}else if(v instanceof Error){l=!1;const h=typeof i.error=="function"?await i.error(v):i.error,_=typeof i.description=="function"?await i.description(v):i.description,k=typeof h=="object"&&!ze.isValidElement(h)?h:{message:h};this.create({id:s,type:"error",description:_,...k})}else if(i.success!==void 0){l=!1;const h=typeof i.success=="function"?await i.success(v):i.success,_=typeof i.description=="function"?await i.description(v):i.description,k=typeof h=="object"&&!ze.isValidElement(h)?h:{message:h};this.create({id:s,type:"success",description:_,...k})}}).catch(async v=>{if(d=["reject",v],i.error!==void 0){l=!1;const w=typeof i.error=="function"?await i.error(v):i.error,h=typeof i.description=="function"?await i.description(v):i.description,x=typeof w=="object"&&!ze.isValidElement(w)?w:{message:w};this.create({id:s,type:"error",description:h,...x})}}).finally(()=>{l&&(this.dismiss(s),s=void 0),i.finally==null||i.finally.call(i)}),g=()=>new Promise((v,w)=>p.then(()=>d[0]==="reject"?w(d[1]):v(d[1])).catch(w));return typeof s!="string"&&typeof s!="number"?{unwrap:g}:Object.assign(s,{unwrap:g})},this.custom=(r,i)=>{const s=(i==null?void 0:i.id)||Lf++;return this.create({jsx:r(s),id:s,...i}),s},this.getActiveToasts=()=>this.toasts.filter(r=>!this.dismissedToasts.has(r.id)),this.subscribers=[],this.toasts=[],this.dismissedToasts=new Set}}const wn=new kS,TS=(n,r)=>{const i=(r==null?void 0:r.id)||Lf++;return wn.addToast({title:n,...r,id:i}),i},_S=n=>n&&typeof n=="object"&&"ok"in n&&typeof n.ok=="boolean"&&"status"in n&&typeof n.status=="number",AS=TS,CS=()=>wn.toasts,jS=()=>wn.getActiveToasts(),qe=Object.assign(AS,{success:wn.success,info:wn.info,warning:wn.warning,error:wn.error,custom:wn.custom,message:wn.message,promise:wn.promise,dismiss:wn.dismiss,loading:wn.loading},{getHistory:CS,getToasts:jS});mS("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");function Il(n){return n.label!==void 0}const NS=3,RS="24px",OS="16px",cb=4e3,zS=356,MS=14,DS=45,IS=200;function da(...n){return n.filter(Boolean).join(" ")}function BS(n){const[r,i]=n.split("-"),s=[];return r&&s.push(r),i&&s.push(i),s}const LS=n=>{var r,i,s,c,l,d,p,g,v;const{invert:w,toast:h,unstyled:_,interacting:x,setHeights:k,visibleToasts:b,heights:E,index:y,toasts:T,expanded:j,removeToast:N,defaultRichColors:R,closeButton:U,style:L,cancelButtonStyle:z,actionButtonStyle:P,className:K="",descriptionClassName:oe="",duration:B,position:Z,gap:S,expandByDefault:D,classNames:I,icons:V,closeButtonAriaLabel:W="Close toast"}=n,[O,F]=ze.useState(null),[X,H]=ze.useState(null),[te,$]=ze.useState(!1),[J,ce]=ze.useState(!1),[Se,ue]=ze.useState(!1),[Ee,Re]=ze.useState(!1),[Me,Ne]=ze.useState(!1),[je,C]=ze.useState(0),[be,se]=ze.useState(0),G=ze.useRef(h.duration||B||cb),Y=ze.useRef(null),Q=ze.useRef(null),fe=y===0,pe=y+1<=b,ae=h.type,re=h.dismissible!==!1,de=h.className||"",ne=h.descriptionClassName||"",ge=ze.useMemo(()=>E.findIndex(Le=>Le.toastId===h.id)||0,[E,h.id]),Ae=ze.useMemo(()=>{var Le;return(Le=h.closeButton)!=null?Le:U},[h.closeButton,U]),Ce=ze.useMemo(()=>h.duration||B||cb,[h.duration,B]),Be=ze.useRef(0),We=ze.useRef(0),Je=ze.useRef(0),mt=ze.useRef(null),[He,ye]=Z.split("-"),_e=ze.useMemo(()=>E.reduce((Le,Ke,ct)=>ct>=ge?Le:Le+Ke.height,0),[E,ge]),Oe=SS(),Ze=h.invert||w,St=ae==="loading";We.current=ze.useMemo(()=>ge*S+_e,[ge,_e]),ze.useEffect(()=>{G.current=Ce},[Ce]),ze.useEffect(()=>{$(!0)},[]),ze.useEffect(()=>{const Le=Q.current;if(Le){const Ke=Le.getBoundingClientRect().height;return se(Ke),k(ct=>[{toastId:h.id,height:Ke,position:h.position},...ct]),()=>k(ct=>ct.filter(Ye=>Ye.toastId!==h.id))}},[k,h.id]),ze.useLayoutEffect(()=>{if(!te)return;const Le=Q.current,Ke=Le.style.height;Le.style.height="auto";const ct=Le.getBoundingClientRect().height;Le.style.height=Ke,se(ct),k(Ye=>Ye.find(at=>at.toastId===h.id)?Ye.map(at=>at.toastId===h.id?{...at,height:ct}:at):[{toastId:h.id,height:ct,position:h.position},...Ye])},[te,h.title,h.description,k,h.id,h.jsx,h.action,h.cancel]);const ht=ze.useCallback(()=>{ce(!0),C(We.current),k(Le=>Le.filter(Ke=>Ke.toastId!==h.id)),setTimeout(()=>{N(h)},IS)},[h,N,k,We]);ze.useEffect(()=>{if(h.promise&&ae==="loading"||h.duration===1/0||h.type==="loading")return;let Le;return j||x||Oe?(()=>{if(Je.current<Be.current){const Ye=new Date().getTime()-Be.current;G.current=G.current-Ye}Je.current=new Date().getTime()})():(()=>{G.current!==1/0&&(Be.current=new Date().getTime(),Le=setTimeout(()=>{h.onAutoClose==null||h.onAutoClose.call(h,h),ht()},G.current))})(),()=>clearTimeout(Le)},[j,x,h,ae,Oe,ht]),ze.useEffect(()=>{h.delete&&(ht(),h.onDismiss==null||h.onDismiss.call(h,h))},[ht,h.delete]);function Fe(){var Le;if(V!=null&&V.loading){var Ke;return ze.createElement("div",{className:da(I==null?void 0:I.loader,h==null||(Ke=h.classNames)==null?void 0:Ke.loader,"sonner-loader"),"data-visible":ae==="loading"},V.loading)}return ze.createElement(vS,{className:da(I==null?void 0:I.loader,h==null||(Le=h.classNames)==null?void 0:Le.loader),visible:ae==="loading"})}const Qe=h.icon||(V==null?void 0:V[ae])||hS(ae);var vt,tt;return ze.createElement("li",{tabIndex:0,ref:Q,className:da(K,de,I==null?void 0:I.toast,h==null||(r=h.classNames)==null?void 0:r.toast,I==null?void 0:I.default,I==null?void 0:I[ae],h==null||(i=h.classNames)==null?void 0:i[ae]),"data-sonner-toast":"","data-rich-colors":(vt=h.richColors)!=null?vt:R,"data-styled":!(h.jsx||h.unstyled||_),"data-mounted":te,"data-promise":!!h.promise,"data-swiped":Me,"data-removed":J,"data-visible":pe,"data-y-position":He,"data-x-position":ye,"data-index":y,"data-front":fe,"data-swiping":Se,"data-dismissible":re,"data-type":ae,"data-invert":Ze,"data-swipe-out":Ee,"data-swipe-direction":X,"data-expanded":!!(j||D&&te),"data-testid":h.testId,style:{"--index":y,"--toasts-before":y,"--z-index":T.length-y,"--offset":`${J?je:We.current}px`,"--initial-height":D?"auto":`${be}px`,...L,...h.style},onDragEnd:()=>{ue(!1),F(null),mt.current=null},onPointerDown:Le=>{Le.button!==2&&(St||!re||(Y.current=new Date,C(We.current),Le.target.setPointerCapture(Le.pointerId),Le.target.tagName!=="BUTTON"&&(ue(!0),mt.current={x:Le.clientX,y:Le.clientY})))},onPointerUp:()=>{var Le,Ke,ct;if(Ee||!re)return;mt.current=null;const Ye=Number(((Le=Q.current)==null?void 0:Le.style.getPropertyValue("--swipe-amount-x").replace("px",""))||0),Tt=Number(((Ke=Q.current)==null?void 0:Ke.style.getPropertyValue("--swipe-amount-y").replace("px",""))||0),at=new Date().getTime()-((ct=Y.current)==null?void 0:ct.getTime()),Dt=O==="x"?Ye:Tt,Qn=Math.abs(Dt)/at;if(Math.abs(Dt)>=DS||Qn>.11){C(We.current),h.onDismiss==null||h.onDismiss.call(h,h),H(O==="x"?Ye>0?"right":"left":Tt>0?"down":"up"),ht(),Re(!0);return}else{var cn,tn;(cn=Q.current)==null||cn.style.setProperty("--swipe-amount-x","0px"),(tn=Q.current)==null||tn.style.setProperty("--swipe-amount-y","0px")}Ne(!1),ue(!1),F(null)},onPointerMove:Le=>{var Ke,ct,Ye;if(!mt.current||!re||((Ke=window.getSelection())==null?void 0:Ke.toString().length)>0)return;const at=Le.clientY-mt.current.y,Dt=Le.clientX-mt.current.x;var Qn;const cn=(Qn=n.swipeDirections)!=null?Qn:BS(Z);!O&&(Math.abs(Dt)>1||Math.abs(at)>1)&&F(Math.abs(Dt)>Math.abs(at)?"x":"y");let tn={x:0,y:0};const Ea=Tn=>1/(1.5+Math.abs(Tn)/20);if(O==="y"){if(cn.includes("top")||cn.includes("bottom"))if(cn.includes("top")&&at<0||cn.includes("bottom")&&at>0)tn.y=at;else{const Tn=at*Ea(at);tn.y=Math.abs(Tn)<Math.abs(at)?Tn:at}}else if(O==="x"&&(cn.includes("left")||cn.includes("right")))if(cn.includes("left")&&Dt<0||cn.includes("right")&&Dt>0)tn.x=Dt;else{const Tn=Dt*Ea(Dt);tn.x=Math.abs(Tn)<Math.abs(Dt)?Tn:Dt}(Math.abs(tn.x)>0||Math.abs(tn.y)>0)&&Ne(!0),(ct=Q.current)==null||ct.style.setProperty("--swipe-amount-x",`${tn.x}px`),(Ye=Q.current)==null||Ye.style.setProperty("--swipe-amount-y",`${tn.y}px`)}},Ae&&!h.jsx&&ae!=="loading"?ze.createElement("button",{"aria-label":W,"data-disabled":St,"data-close-button":!0,onClick:St||!re?()=>{}:()=>{ht(),h.onDismiss==null||h.onDismiss.call(h,h)},className:da(I==null?void 0:I.closeButton,h==null||(s=h.classNames)==null?void 0:s.closeButton)},(tt=V==null?void 0:V.close)!=null?tt:ES):null,(ae||h.icon||h.promise)&&h.icon!==null&&((V==null?void 0:V[ae])!==null||h.icon)?ze.createElement("div",{"data-icon":"",className:da(I==null?void 0:I.icon,h==null||(c=h.classNames)==null?void 0:c.icon)},h.promise||h.type==="loading"&&!h.icon?h.icon||Fe():null,h.type!=="loading"?Qe:null):null,ze.createElement("div",{"data-content":"",className:da(I==null?void 0:I.content,h==null||(l=h.classNames)==null?void 0:l.content)},ze.createElement("div",{"data-title":"",className:da(I==null?void 0:I.title,h==null||(d=h.classNames)==null?void 0:d.title)},h.jsx?h.jsx:typeof h.title=="function"?h.title():h.title),h.description?ze.createElement("div",{"data-description":"",className:da(oe,ne,I==null?void 0:I.description,h==null||(p=h.classNames)==null?void 0:p.description)},typeof h.description=="function"?h.description():h.description):null),ze.isValidElement(h.cancel)?h.cancel:h.cancel&&Il(h.cancel)?ze.createElement("button",{"data-button":!0,"data-cancel":!0,style:h.cancelButtonStyle||z,onClick:Le=>{Il(h.cancel)&&re&&(h.cancel.onClick==null||h.cancel.onClick.call(h.cancel,Le),ht())},className:da(I==null?void 0:I.cancelButton,h==null||(g=h.classNames)==null?void 0:g.cancelButton)},h.cancel.label):null,ze.isValidElement(h.action)?h.action:h.action&&Il(h.action)?ze.createElement("button",{"data-button":!0,"data-action":!0,style:h.actionButtonStyle||P,onClick:Le=>{Il(h.action)&&(h.action.onClick==null||h.action.onClick.call(h.action,Le),!Le.defaultPrevented&&ht())},className:da(I==null?void 0:I.actionButton,h==null||(v=h.classNames)==null?void 0:v.actionButton)},h.action.label):null)};function ub(){if(typeof window>"u"||typeof document>"u")return"ltr";const n=document.documentElement.getAttribute("dir");return n==="auto"||!n?window.getComputedStyle(document.documentElement).direction:n}function US(n,r){const i={};return[n,r].forEach((s,c)=>{const l=c===1,d=l?"--mobile-offset":"--offset",p=l?OS:RS;function g(v){["top","right","bottom","left"].forEach(w=>{i[`${d}-${w}`]=typeof v=="number"?`${v}px`:v})}typeof s=="number"||typeof s=="string"?g(s):typeof s=="object"?["top","right","bottom","left"].forEach(v=>{s[v]===void 0?i[`${d}-${v}`]=p:i[`${d}-${v}`]=typeof s[v]=="number"?`${s[v]}px`:s[v]}):g(p)}),i}const PS=ze.forwardRef(function(r,i){const{id:s,invert:c,position:l="bottom-right",hotkey:d=["altKey","KeyT"],expand:p,closeButton:g,className:v,offset:w,mobileOffset:h,theme:_="light",richColors:x,duration:k,style:b,visibleToasts:E=NS,toastOptions:y,dir:T=ub(),gap:j=MS,icons:N,containerAriaLabel:R="Notifications"}=r,[U,L]=ze.useState([]),z=ze.useMemo(()=>s?U.filter(te=>te.toasterId===s):U.filter(te=>!te.toasterId),[U,s]),P=ze.useMemo(()=>Array.from(new Set([l].concat(z.filter(te=>te.position).map(te=>te.position)))),[z,l]),[K,oe]=ze.useState([]),[B,Z]=ze.useState(!1),[S,D]=ze.useState(!1),[I,V]=ze.useState(_!=="system"?_:typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"),W=ze.useRef(null),O=d.join("+").replace(/Key/g,"").replace(/Digit/g,""),F=ze.useRef(null),X=ze.useRef(!1),H=ze.useCallback(te=>{L($=>{var J;return(J=$.find(ce=>ce.id===te.id))!=null&&J.delete||wn.dismiss(te.id),$.filter(({id:ce})=>ce!==te.id)})},[]);return ze.useEffect(()=>wn.subscribe(te=>{if(te.dismiss){requestAnimationFrame(()=>{L($=>$.map(J=>J.id===te.id?{...J,delete:!0}:J))});return}setTimeout(()=>{pS.flushSync(()=>{L($=>{const J=$.findIndex(ce=>ce.id===te.id);return J!==-1?[...$.slice(0,J),{...$[J],...te},...$.slice(J+1)]:[te,...$]})})})}),[U]),ze.useEffect(()=>{if(_!=="system"){V(_);return}if(_==="system"&&(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?V("dark"):V("light")),typeof window>"u")return;const te=window.matchMedia("(prefers-color-scheme: dark)");try{te.addEventListener("change",({matches:$})=>{V($?"dark":"light")})}catch{te.addListener(({matches:J})=>{try{V(J?"dark":"light")}catch(ce){console.error(ce)}})}},[_]),ze.useEffect(()=>{U.length<=1&&Z(!1)},[U]),ze.useEffect(()=>{const te=$=>{var J;if(d.every(ue=>$[ue]||$.code===ue)){var Se;Z(!0),(Se=W.current)==null||Se.focus()}$.code==="Escape"&&(document.activeElement===W.current||(J=W.current)!=null&&J.contains(document.activeElement))&&Z(!1)};return document.addEventListener("keydown",te),()=>document.removeEventListener("keydown",te)},[d]),ze.useEffect(()=>{if(W.current)return()=>{F.current&&(F.current.focus({preventScroll:!0}),F.current=null,X.current=!1)}},[W.current]),ze.createElement("section",{ref:i,"aria-label":`${R} ${O}`,tabIndex:-1,"aria-live":"polite","aria-relevant":"additions text","aria-atomic":"false",suppressHydrationWarning:!0},P.map((te,$)=>{var J;const[ce,Se]=te.split("-");return z.length?ze.createElement("ol",{key:te,dir:T==="auto"?ub():T,tabIndex:-1,ref:W,className:v,"data-sonner-toaster":!0,"data-sonner-theme":I,"data-y-position":ce,"data-x-position":Se,style:{"--front-toast-height":`${((J=K[0])==null?void 0:J.height)||0}px`,"--width":`${zS}px`,"--gap":`${j}px`,...b,...US(w,h)},onBlur:ue=>{X.current&&!ue.currentTarget.contains(ue.relatedTarget)&&(X.current=!1,F.current&&(F.current.focus({preventScroll:!0}),F.current=null))},onFocus:ue=>{ue.target instanceof HTMLElement&&ue.target.dataset.dismissible==="false"||X.current||(X.current=!0,F.current=ue.relatedTarget)},onMouseEnter:()=>Z(!0),onMouseMove:()=>Z(!0),onMouseLeave:()=>{S||Z(!1)},onDragEnd:()=>Z(!1),onPointerDown:ue=>{ue.target instanceof HTMLElement&&ue.target.dataset.dismissible==="false"||D(!0)},onPointerUp:()=>D(!1)},z.filter(ue=>!ue.position&&$===0||ue.position===te).map((ue,Ee)=>{var Re,Me;return ze.createElement(LS,{key:ue.id,icons:N,index:Ee,toast:ue,defaultRichColors:x,duration:(Re=y==null?void 0:y.duration)!=null?Re:k,className:y==null?void 0:y.className,descriptionClassName:y==null?void 0:y.descriptionClassName,invert:c,visibleToasts:E,closeButton:(Me=y==null?void 0:y.closeButton)!=null?Me:g,interacting:S,position:te,style:y==null?void 0:y.style,unstyled:y==null?void 0:y.unstyled,classNames:y==null?void 0:y.classNames,cancelButtonStyle:y==null?void 0:y.cancelButtonStyle,actionButtonStyle:y==null?void 0:y.actionButtonStyle,closeButtonAriaLabel:y==null?void 0:y.closeButtonAriaLabel,removeToast:H,toasts:z.filter(Ne=>Ne.position==ue.position),heights:K.filter(Ne=>Ne.position==ue.position),setHeights:oe,expandByDefault:p,gap:j,expanded:B,swipeDirections:r.swipeDirections})})):null}))}),Jd=`<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <meta name="theme-color" content="#0a0a0a" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="ListenMusic" />
  <title>ListenMusic - Player Offline, Mixer DJ &amp; Equalizador</title>
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta name="description" content="Ouça músicas e vídeos 100% offline sem conexão, com equalizador profissional de 10 bandas, Mixer DJ e biblioteca local." />
  <style>
    :root {
      --bg: #0a0a0a;
      --surface: rgba(255, 255, 255, 0.045);
      --surface-hover: rgba(255, 255, 255, 0.085);
      --surface-solid: #141417;
      --border: rgba(255, 255, 255, 0.08);
      --border-strong: rgba(255, 255, 255, 0.14);
      --text: #f4f4f5;
      --text-muted: #a1a1aa;
      --text-dim: #71717a;
      --blue: #3b82f6;
      --blue-strong: #2563eb;
      --purple: #a855f7;
      --emerald: #10b981;
      --amber: #f59e0b;
      --red: #ef4444;
      --yellow: #eab308;
      --safe-top: env(safe-area-inset-top, 0px);
      --safe-bottom: env(safe-area-inset-bottom, 0px);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background-color: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      user-select: none;
    }

    input, textarea {
      user-select: text;
      font-family: inherit;
    }

    button {
      font-family: inherit;
      cursor: pointer;
      border: none;
      background: none;
      color: inherit;
      padding: 0;
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .tabular {
      font-variant-numeric: tabular-nums;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    .hidden {
      display: none !important;
    }

    .w-full { width: 100%; }
    .h-full { height: 100%; object-fit: cover; display: block; }

    .sr-only-input {
      position: fixed;
      left: -1px;
      top: -1px;
      width: 1px;
      height: 1px;
      opacity: 0.001;
      overflow: hidden;
    }

    .truncate {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Scrollbar */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.12);
      border-radius: 999px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.25);
    }

    /* Ambient Glow */
    .ambient-bg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
    }
    .ambient-glow-1 {
      position: absolute;
      top: -12%;
      left: -10%;
      width: 45%;
      height: 45%;
      background: rgba(37, 99, 235, 0.13);
      filter: blur(110px);
      border-radius: 999px;
    }
    .ambient-glow-2 {
      position: absolute;
      bottom: -12%;
      right: -10%;
      width: 45%;
      height: 45%;
      background: rgba(147, 51, 234, 0.11);
      filter: blur(110px);
      border-radius: 999px;
    }

    /* Custom Range Inputs */
    input[type="range"].lm-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 6px;
      background: rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      outline: none;
      cursor: pointer;
    }
    input[type="range"].lm-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
      border: 2px solid var(--blue);
      cursor: pointer;
      transition: transform 0.12s ease;
    }
    input[type="range"].lm-slider::-webkit-slider-thumb:active {
      transform: scale(1.2);
    }
    input[type="range"].lm-slider::-moz-range-thumb {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--blue);
      cursor: pointer;
    }

    /* Vertical EQ sliders (cross-browser reliable via rotated track wrapper) */
    .eq-slider-wrap {
      position: relative;
      width: 34px;
      height: 136px;
      display: flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
    }
    .eq-slider-wrap::before {
      content: "";
      position: absolute;
      top: 8px;
      bottom: 8px;
      left: 50%;
      width: 1px;
      background: rgba(255, 255, 255, 0.08);
      transform: translateX(-50%);
      pointer-events: none;
    }
    input[type="range"].eq-vertical {
      -webkit-appearance: none;
      appearance: none;
      width: 128px;
      height: 28px;
      background: transparent;
      transform: rotate(-90deg);
      cursor: pointer;
      margin: 0;
      touch-action: none;
    }
    input[type="range"].eq-vertical:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
    input[type="range"].eq-vertical::-webkit-slider-runnable-track {
      height: 4px;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 999px;
    }
    input[type="range"].eq-vertical::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--blue);
      margin-top: -5px;
      box-shadow: 0 0 8px rgba(59, 130, 246, 0.4);
    }
    input[type="range"].eq-vertical::-moz-range-track {
      height: 4px;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 999px;
    }
    input[type="range"].eq-vertical::-moz-range-thumb {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--blue);
    }
    /* Vertical channel faders (Mixer Center Console) */
    .mixer-fader-wrap {
      position: relative;
      width: 36px;
      height: 170px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mixer-fader-wrap::before {
      content: "";
      position: absolute;
      top: 10px;
      bottom: 10px;
      left: 50%;
      width: 3px;
      background: rgba(255, 255, 255, 0.08);
      border-radius: 999px;
      transform: translateX(-50%);
      pointer-events: none;
    }
    input[type="range"].mixer-vertical {
      -webkit-appearance: none;
      appearance: none;
      width: 162px;
      height: 28px;
      background: transparent;
      transform: rotate(-90deg);
      cursor: pointer;
      margin: 0;
    }
    input[type="range"].mixer-vertical::-webkit-slider-runnable-track {
      height: 5px;
      background: rgba(255, 255, 255, 0.16);
      border-radius: 999px;
    }
    input[type="range"].mixer-vertical::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--blue);
      margin-top: -6.5px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
    }
    input[type="range"].mixer-vertical.purple::-webkit-slider-thumb {
      border-color: var(--purple);
    }
    input[type="range"].mixer-vertical::-moz-range-thumb {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--blue);
    }
    input[type="range"].mixer-vertical.purple::-moz-range-thumb {
      border-color: var(--purple);
    }
    .mobile-only { display: none; }
    @media (max-width: 767px) { .mobile-only { display: block; } }

    /* Auth Screen */
    #auth-screen {
      position: fixed;
      inset: 0;
      z-index: 90;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: calc(20px + var(--safe-top)) 20px calc(24px + var(--safe-bottom));
      background: var(--bg);
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    .auth-card {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 430px;
      margin: auto;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 32px;
      padding: 32px 28px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }
    .brand-logo-lg {
      width: 76px;
      height: 76px;
      border-radius: 22px;
      background: var(--blue-strong);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 16px 36px rgba(37, 99, 235, 0.35);
    }
    .btn-primary-lg {
      width: 100%;
      min-height: 52px;
      padding: 14px 20px;
      border-radius: 16px;
      background: var(--blue-strong);
      color: #fff;
      font-weight: 700;
      font-size: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 12px 28px rgba(37, 99, 235, 0.25);
      transition: background 0.15s, transform 0.12s;
    }
    .btn-primary-lg:hover { background: #1d4ed8; }
    .btn-primary-lg:active { transform: scale(0.98); }

    .btn-secondary-lg {
      width: 100%;
      min-height: 48px;
      padding: 12px 18px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #fff;
      font-weight: 700;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: background 0.15s, transform 0.12s;
    }
    .btn-secondary-lg:hover { background: rgba(255, 255, 255, 0.11); }
    .btn-secondary-lg:active { transform: scale(0.98); }

    /* Main App Shell */
    #app-shell {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100vh;
      height: 100dvh;
      width: 100%;
      overflow: hidden;
      z-index: 1;
    }
    .app-body {
      display: flex;
      flex: 1;
      min-height: 0;
      overflow: hidden;
      position: relative;
      z-index: 5;
    }

    /* Desktop Sidebar */
    .sidebar {
      width: 256px;
      flex-shrink: 0;
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow-y: auto;
    }
    .sidebar-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 32px;
      padding: 0 8px;
    }
    .sidebar-logo {
      width: 40px;
      height: 40px;
      background: var(--blue-strong);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.25);
      flex-shrink: 0;
    }
    .nav-btn {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 10px;
      color: var(--text-muted);
      font-weight: 500;
      font-size: 14px;
      transition: all 0.16s ease;
      text-align: left;
      min-height: 44px;
    }
    .nav-btn:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.05);
    }
    .nav-btn.active {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
    }
    .nav-btn.active .nav-icon {
      color: var(--blue);
    }
    .nav-indicator {
      margin-left: auto;
      width: 4px;
      height: 16px;
      border-radius: 999px;
      background: var(--blue);
    }

    /* Mobile Top Header (Only < 768px) */
    .mobile-topbar {
      display: none;
      align-items: center;
      justify-content: space-between;
      padding: calc(10px + var(--safe-top)) 16px 10px;
      background: rgba(10, 10, 10, 0.88);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border);
      z-index: 30;
      flex-shrink: 0;
    }

    /* Scrollable Main Area */
    .main-area {
      flex: 1;
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-overflow-scrolling: touch;
      position: relative;
    }
    .content-wrap {
      max-width: 1480px;
      margin: 0 auto;
      padding: 20px 16px 206px;
    }
    @media (min-width: 768px) {
      .content-wrap {
        padding: 36px 40px 64px;
      }
    }

    /* Cards & Grids */
    .home-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
    }
    @media (min-width: 640px) { .home-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; } }
    @media (min-width: 900px) { .home-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    @media (min-width: 1180px) { .home-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; } }
    @media (min-width: 1400px) { .home-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); } }

    .song-card {
      cursor: pointer;
      display: flex;
      flex-direction: column;
    }
    .song-card-cover-wrap {
      position: relative;
      aspect-ratio: 1 / 1;
      border-radius: 16px;
      overflow: hidden;
      background: #18181b;
      border: 1px solid var(--border);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      margin-bottom: 10px;
    }
    .song-card-cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .song-card:hover .song-card-cover {
      transform: scale(1.06);
    }
    .song-card-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    .song-card:hover .song-card-overlay {
      opacity: 1;
    }
    .play-fab {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--blue-strong);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 24px rgba(37, 99, 235, 0.45);
    }
    .badge-tl {
      position: absolute;
      top: 8px;
      left: 8px;
      padding: 4px 7px;
      border-radius: 7px;
      background: rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 10px;
      font-weight: 700;
    }
    .heart-btn-tr {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
      transition: transform 0.15s ease;
    }
    .heart-btn-tr:active { transform: scale(0.9); }

    /* Glass Panel */
    .glass-box {
      background: var(--surface);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--border);
      border-radius: 24px;
    }

    /* Library Hero & Table */
    .lib-container {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .lib-hero-backdrop {
      position: absolute;
      top: -36px;
      left: -40px;
      right: -40px;
      height: 480px;
      overflow: hidden;
      pointer-events: none;
      z-index: 0;
      opacity: 0.38;
    }
    .lib-hero-backdrop img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: blur(90px);
      transform: scale(1.4);
    }
    .lib-hero-fade {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 0%, rgba(10, 10, 10, 0.82) 72%, var(--bg) 100%);
    }
    .lib-hero-header {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
      margin-bottom: 10px;
    }
    .lib-hero-cover {
      width: 184px;
      height: 184px;
      border-radius: 22px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      flex-shrink: 0;
    }
    .lib-hero-title {
      margin: 0 0 14px;
      font-size: 46px;
      font-weight: 900;
      letter-spacing: -0.04em;
      line-height: 0.92;
    }
    @media (min-width: 768px) {
      .lib-hero-header {
        flex-direction: row;
        align-items: flex-end;
        gap: 32px;
      }
      .lib-hero-cover {
        width: 244px;
        height: 244px;
        border-radius: 26px;
      }
      .lib-hero-title {
        font-size: 76px;
      }
    }
    .lib-table-header {
      display: none;
    }
    @media (min-width: 768px) {
      .lib-table-header {
        display: grid;
        grid-template-columns: 44px 1.4fr 1fr 180px;
        gap: 16px;
        padding: 14px 26px;
        color: var(--text-dim);
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.14em;
        border-bottom: 1px solid var(--border);
      }
    }

    /* Library List Row */
    .lib-row {
      display: grid;
      grid-template-columns: 30px 1fr auto;
      gap: 10px;
      align-items: center;
      padding: 10px 14px;
      cursor: pointer;
      transition: background 0.15s ease;
      border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    }
    @media (min-width: 768px) {
      .lib-row {
        grid-template-columns: 44px 1.4fr 1fr 180px;
        gap: 16px;
        padding: 12px 26px;
      }
    }
    .lib-row:hover {
      background: rgba(255, 255, 255, 0.055);
    }
    .lib-row.playing {
      background: rgba(59, 130, 246, 0.09);
    }
    .lib-idx-play { display: none; color: var(--blue); }
    .lib-row:hover .lib-idx-num { display: none; }
    .lib-row:hover .lib-idx-play { display: flex; align-items: center; justify-content: center; }
    .lib-cover-wrap {
      position: relative;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--border);
      flex-shrink: 0;
    }
    .lib-cover-hover {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.15s;
      color: #fff;
    }
    .lib-row:hover .lib-cover-hover { opacity: 1; }

    /* DJ Mixer Layout */
    .mixer-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    @media (min-width: 1024px) {
      .mixer-grid {
        grid-template-columns: 5fr 2fr 5fr;
      }
    }
    .deck-card {
      background: rgba(24, 24, 27, 0.62);
      border: 1px solid var(--border);
      border-radius: 26px;
      padding: 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    .deck-card.active-a {
      border-color: rgba(59, 130, 246, 0.45);
      box-shadow: 0 0 40px -12px rgba(59, 130, 246, 0.3);
    }
    .deck-card.active-b {
      border-color: rgba(168, 85, 247, 0.45);
      box-shadow: 0 0 40px -12px rgba(168, 85, 247, 0.3);
    }

    @keyframes spinSlow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .spin-disc {
      animation: spinSlow 10s linear infinite;
    }

    /* Bottom Player & Mobile Nav */
    .player-wrapper {
      position: relative;
      z-index: 40;
      flex-shrink: 0;
    }
    .visualizer-strip {
      height: 40px;
      background: rgba(0, 0, 0, 0.68);
      backdrop-filter: blur(18px);
      border-top: 1px solid var(--border);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    @media (min-width: 768px) {
      .visualizer-strip { height: 52px; }
    }
    .vis-controls {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      gap: 6px;
      z-index: 4;
    }
    .player-bar {
      position: relative;
      min-height: 76px;
      background: rgba(8, 8, 10, 0.94);
      backdrop-filter: blur(28px);
      -webkit-backdrop-filter: blur(28px);
      border-top: 1px solid var(--border);
      padding: 10px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .player-center-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      flex: 0 0 auto;
    }
    @media (max-width: 420px) {
      .player-bar { gap: 6px; padding: 8px 10px; }
      #player-song-info { gap: 8px !important; }
      #player-cover-box { width: 38px !important; height: 38px !important; }
      .player-center-btns { gap: 2px !important; }
      #btn-prev, #btn-next, #btn-toggle-video, #btn-open-cast { width: 28px !important; height: 28px !important; }
      #btn-play-pause { width: 36px !important; height: 36px !important; }
      #btn-eq-open { width: 32px !important; height: 32px !important; }
    }
    @media (min-width: 768px) {
      .player-bar {
        min-height: 98px;
        padding: 12px 24px;
        gap: 12px;
      }
      .player-center-wrap {
        flex: 1;
        max-width: 520px;
      }
    }
    .top-progress-track {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: rgba(255, 255, 255, 0.08);
      z-index: 10;
      cursor: pointer;
    }
    .top-progress-fill {
      height: 100%;
      background: var(--blue);
      box-shadow: 0 0 10px var(--blue);
      width: 0%;
      pointer-events: none;
    }
    .top-progress-input {
      position: absolute;
      inset: -6px 0 -8px 0;
      width: 100%;
      opacity: 0;
      cursor: pointer;
      margin: 0;
    }

    /* Mobile Bottom Navigation */
    .mobile-nav {
      display: none;
      background: rgba(5, 5, 7, 0.94);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border-top: 1px solid var(--border);
      padding: 6px 8px calc(8px + var(--safe-bottom));
      align-items: center;
      justify-content: space-around;
      z-index: 45;
      flex-shrink: 0;
    }
    .m-nav-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      min-width: 52px;
      min-height: 44px;
      color: var(--text-dim);
      font-size: 10px;
      font-weight: 600;
      transition: color 0.15s;
    }
    .m-nav-btn.active {
      color: #fff;
    }
    .m-nav-btn.active svg {
      color: var(--blue);
    }

    @media (max-width: 767px) {
      .sidebar { display: none !important; }
      .mobile-topbar { display: flex; }
      .mobile-nav { display: flex; }
      .desktop-only { display: none !important; }
      .player-wrapper {
        position: fixed;
        left: 0;
        right: 0;
        bottom: calc(60px + var(--safe-bottom));
      }
      .mobile-nav {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        min-height: calc(60px + var(--safe-bottom));
      }
    }

    /* Floating Video Container */
    .video-floating {
      position: fixed;
      right: 16px;
      bottom: calc(184px + var(--safe-bottom));
      width: 256px;
      aspect-ratio: 16 / 9;
      background: #000;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 24px 54px rgba(0, 0, 0, 0.8);
      z-index: 55;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    @media (min-width: 768px) {
      .video-floating {
        right: 28px;
        bottom: 162px;
        width: 384px;
      }
    }
    .video-floating.video-hidden {
      opacity: 0;
      transform: translateY(20px) scale(0.85);
      pointer-events: none;
    }
    .video-floating.video-fullscreen-fallback {
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      max-width: none !important;
      aspect-ratio: auto !important;
      border-radius: 0 !important;
      z-index: 120 !important;
    }
    .video-actions {
      position: absolute;
      top: 8px;
      right: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 15;
    }
    .video-icon-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .video-cast-banner {
      position: absolute;
      bottom: 8px;
      left: 8px;
      right: 8px;
      background: rgba(0, 0, 0, 0.86);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(16, 185, 129, 0.45);
      border-radius: 12px;
      padding: 8px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      z-index: 20;
      font-size: 11px;
    }

    /* Modals & Overlays */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 80;
      background: rgba(0, 0, 0, 0.84);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-card {
      position: relative;
      width: 100%;
      max-width: 500px;
      max-height: 88vh;
      overflow-y: auto;
      background: #121216;
      border: 1px solid var(--border-strong);
      border-radius: 26px;
      padding: 24px;
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.8);
    }

    /* Fullscreen Visualizer Overlay */
    .fs-vis-overlay {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(0, 0, 0, 0.96);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }

    /* Offline Banner */
    .offline-pill {
      position: fixed;
      top: calc(10px + var(--safe-top));
      left: 50%;
      transform: translateX(-50%);
      z-index: 95;
      background: rgba(245, 158, 11, 0.95);
      color: #000;
      font-size: 11px;
      font-weight: 800;
      padding: 6px 14px;
      border-radius: 999px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.5);
      white-space: nowrap;
    }

    /* Toast */
    #toast-container {
      position: fixed;
      top: calc(16px + var(--safe-top));
      left: 50%;
      transform: translateX(-50%);
      z-index: 150;
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: calc(100% - 32px);
      max-width: 380px;
      pointer-events: none;
    }
    .toast-item {
      background: #18181b;
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #fff;
      padding: 12px 16px;
      border-radius: 14px;
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      gap: 10px;
      pointer-events: auto;
      animation: fadeSlide 0.2s ease;
    }
    .toast-item.success { border-color: rgba(16, 185, 129, 0.45); }
    .toast-item.error { border-color: rgba(239, 68, 68, 0.45); }
    .toast-item.warning { border-color: rgba(245, 158, 11, 0.45); }

    @keyframes fadeSlide {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Responsive utilities */
    .upload-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 960px) {
      .upload-grid { grid-template-columns: 1fr 1fr; }
    }
    .yt-info-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    @media (min-width: 768px) {
      .yt-info-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
    }

    .icon-btn-round {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s, transform 0.1s;
      color: var(--text-muted);
    }
    .icon-btn-round:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }
    .icon-btn-round:active {
      transform: scale(0.92);
    }

    .input-field {
      width: 100%;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 14px;
      color: #fff;
      font-size: 14px;
      padding: 12px 16px;
      outline: none;
      transition: border-color 0.15s, background 0.15s;
    }
    .input-field:focus {
      border-color: rgba(59, 130, 246, 0.6);
      background: rgba(255, 255, 255, 0.08);
    }
    .input-field::placeholder {
      color: var(--text-dim);
    }
  </style>
</head>
<body>
  <div class="ambient-bg">
    <div class="ambient-glow-1"></div>
    <div class="ambient-glow-2"></div>
  </div>

  <div id="toast-container"></div>

  <div id="offline-banner" class="offline-pill hidden">
    <span>●</span>
    <span>Modo Offline Ativo — Arquivos Locais</span>
  </div>

  <!-- Auth / Entry Screen -->
  <section id="auth-screen" class="hidden">
    <div class="auth-card">
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div class="brand-logo-lg" id="auth-brand-icon"></div>
        <h1 style="margin:0;font-size:34px;font-weight:900;letter-spacing:-0.04em;">ListenMusic</h1>
      </div>

      <div style="text-align:center;">
        <h2 style="margin:0 0 8px;font-size:22px;font-weight:700;">Sua música, seu jeito.</h2>
        <p style="margin:0;font-size:14px;color:var(--text-muted);line-height:1.5;">
          Acesse suas faixas favoritas, faça uploads locais e reproduza 100% offline no seu dispositivo.
        </p>
      </div>

      <div id="auth-offline-notice" class="hidden" style="width:100%;padding:12px;border-radius:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);color:#fcd34d;font-size:12px;font-weight:600;display:flex;align-items:center;gap:10px;">
        <span id="auth-offline-svg"></span>
        <span>Sem internet detectada. Use o Modo Offline para ouvir suas músicas salvas.</span>
      </div>

      <div style="width:100%;display:flex;flex-direction:column;gap:10px;">
        <input id="auth-name-input" type="text" class="input-field" placeholder="Seu nome no player (opcional)" maxlength="40" />
        <button id="btn-auth-google" class="btn-primary-lg" type="button">
          <span style="width:20px;height:20px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg width="13" height="13" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
          </span>
          <span>Entrar com Google</span>
        </button>
        <button id="btn-auth-offline" class="btn-secondary-lg" type="button">
          <span id="auth-drive-icon" style="color:var(--emerald);"></span>
          <span>Usar Modo Offline (Sem Login)</span>
        </button>
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;color:var(--text-dim);padding-top:6px;">
          <span id="auth-shield-icon"></span>
          <span style="font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">Armazenamento 100% Local no Navegador</span>
        </div>
      </div>

      <p style="margin:0;font-size:11px;color:#52525b;text-align:center;max-width:250px;line-height:1.5;">
        Ao entrar, você concorda com nossos <button id="btn-terms" type="button" style="color:var(--text-muted);text-decoration:underline;font-size:inherit;">Termos de Uso</button> e <button id="btn-privacy" type="button" style="color:var(--text-muted);text-decoration:underline;font-size:inherit;">Políticas de Privacidade</button>.
      </p>
    </div>
    <div style="margin-top:24px;font-size:10px;font-weight:700;letter-spacing:0.28em;color:#3f3f46;text-transform:uppercase;">
      ListenMusic &copy; 2026
    </div>
  </section>

  <!-- Main App -->
  <div id="app-shell" class="hidden">
    <!-- Mobile Header -->
    <header class="mobile-topbar">
      <div style="display:flex;align-items:center;gap:10px;">
        <div style="width:32px;height:32px;background:var(--blue-strong);border-radius:9px;display:flex;align-items:center;justify-content:center;" id="mob-brand-icon"></div>
        <span style="font-weight:800;font-size:17px;letter-spacing:-0.02em;">ListenMusic</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <button id="mob-btn-liked" class="icon-btn-round" title="Curtidas" style="width:36px;height:36px;"></button>
        <button id="mob-btn-premium" class="icon-btn-round" title="Acesso Total" style="width:36px;height:36px;color:var(--yellow);"></button>
        <button id="mob-btn-logout" class="icon-btn-round" title="Perfil / Sair" style="width:36px;height:36px;"></button>
      </div>
    </header>

    <div class="app-body">
      <!-- Desktop Sidebar -->
      <aside class="sidebar">
        <div style="padding:24px 20px;">
          <div class="sidebar-brand">
            <div class="sidebar-logo" id="side-brand-icon"></div>
            <span style="font-weight:800;font-size:20px;letter-spacing:-0.02em;">ListenMusic</span>
          </div>
          <nav id="desktop-nav" style="display:flex;flex-direction:column;gap:4px;"></nav>
        </div>

        <div style="margin-top:auto;padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div id="sidebar-premium-box" style="padding:16px;background:linear-gradient(135deg, rgba(234,179,8,0.12), rgba(249,115,22,0.1));border:1px solid rgba(234,179,8,0.25);border-radius:18px;">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px;color:var(--yellow);font-size:10px;font-weight:900;letter-spacing:0.12em;text-transform:uppercase;">
              <span id="side-crown-icon"></span>
              <span>Acesso Total</span>
            </div>
            <p style="margin:0 0 10px;font-size:11px;color:var(--text-muted);line-height:1.35;">
              Libere upload ilimitado de pastas e vários arquivos de uma vez.
            </p>
            <button id="btn-side-premium" type="button" style="width:100%;height:34px;border-radius:9px;background:var(--yellow);color:#000;font-size:11px;font-weight:800;">
              Quero Acesso Total
            </button>
          </div>

          <div style="padding:10px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid var(--border);display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:10px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.3);display:flex;align-items:center;justify-content:center;color:var(--emerald);flex-shrink:0;" id="side-user-icon"></div>
            <div style="min-width:0;">
              <div id="side-user-name" class="truncate" style="font-size:12px;font-weight:700;color:#fff;">Modo Offline</div>
              <div id="side-user-plan" class="truncate" style="font-size:10px;font-weight:700;color:var(--emerald);">Modo Offline Ativo</div>
            </div>
          </div>

          <button id="btn-side-logout" class="nav-btn" type="button" style="color:var(--text-muted);">
            <span id="side-logout-icon"></span>
            <span>Sair</span>
          </button>
        </div>
      </aside>

      <!-- Main Scroll Area -->
      <main class="main-area" id="main-scroll">
        <div class="content-wrap" id="tab-content"></div>
      </main>
    </div>

    <!-- Bottom Player -->
    <div class="player-wrapper hidden" id="player-wrapper">
      <div class="visualizer-strip" id="vis-strip">
        <canvas id="vis-canvas" style="width:100%;height:100%;max-width:920px;display:block;"></canvas>
        <div class="vis-controls">
          <div id="vis-style-mini" style="display:flex;align-items:center;background:rgba(0,0,0,0.55);border:1px solid var(--border);border-radius:999px;padding:2px;gap:2px;"></div>
          <button id="btn-vis-fullscreen" class="icon-btn-round" style="width:32px;height:32px;" title="Visualizador Tela Cheia"></button>
        </div>
      </div>

      <div class="player-bar">
        <div class="top-progress-track">
          <div class="top-progress-fill" id="top-progress-fill"></div>
          <input type="range" min="0" max="1" step="0.001" value="0" class="top-progress-input" id="top-seek-slider" aria-label="Progresso" />
        </div>

        <!-- Song Info -->
        <div id="player-song-info" style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;max-width:280px;cursor:pointer;">
          <div id="player-cover-box" style="width:48px;height:48px;border-radius:12px;overflow:hidden;border:1px solid var(--border);background:#18181b;flex-shrink:0;display:flex;align-items:center;justify-content:center;"></div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span id="player-type-icon" style="flex-shrink:0;"></span>
              <span id="player-title" class="truncate" style="font-size:13px;font-weight:700;color:#fff;">Nenhuma música</span>
            </div>
            <div id="player-artist" class="truncate" style="font-size:11px;color:var(--text-muted);">Local</div>
            <div id="player-error" class="truncate hidden" style="font-size:10px;color:var(--red);font-weight:700;"></div>
          </div>
        </div>

        <!-- Center Controls -->
        <div class="player-center-wrap">
          <div class="player-center-btns" style="display:flex;align-items:center;gap:10px;">
            <div id="player-video-btns" class="hidden" style="display:flex;align-items:center;gap:4px;">
              <button id="btn-toggle-video" class="icon-btn-round" style="width:34px;height:34px;" title="Mostrar/Ocultar Vídeo"></button>
              <button id="btn-open-cast" class="icon-btn-round" style="width:34px;height:34px;position:relative;" title="Transmitir TV / Janela Flutuante"></button>
              <button id="btn-video-fs-bar" class="icon-btn-round desktop-only" style="width:34px;height:34px;" title="Tela Cheia"></button>
            </div>
            <button id="btn-shuffle" class="icon-btn-round desktop-only" style="width:34px;height:34px;" title="Aleatório"></button>
            <button id="btn-prev" class="icon-btn-round" style="width:38px;height:38px;" title="Anterior"></button>
            <button id="btn-play-pause" type="button" style="width:44px;height:44px;border-radius:50%;background:#fff;color:#000;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,0.45);flex-shrink:0;" title="Reproduzir/Pausar"></button>
            <button id="btn-next" class="icon-btn-round" style="width:38px;height:38px;" title="Próxima"></button>
            <button id="btn-repeat" class="icon-btn-round desktop-only" style="width:34px;height:34px;" title="Repetir"></button>
          </div>
          <div class="desktop-only" style="display:flex;align-items:center;gap:10px;width:100%;">
            <span id="time-current" class="tabular" style="font-size:11px;color:var(--text-dim);width:38px;text-align:right;">0:00</span>
            <input type="range" min="0" max="1" step="0.001" value="0" class="lm-slider" id="desktop-seek-slider" />
            <span id="time-total" class="tabular" style="font-size:11px;color:var(--text-dim);width:38px;">0:00</span>
          </div>
        </div>

        <!-- Right Controls (EQ & Volume) -->
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;flex:0 0 auto;">
          <button id="btn-eq-open" class="icon-btn-round" style="width:40px;height:40px;background:rgba(59,130,246,0.12);color:var(--blue);" title="Equalizador 10 Bandas"></button>
          <div class="desktop-only" style="display:flex;align-items:center;gap:8px;width:128px;">
            <button id="btn-mute" class="icon-btn-round" style="width:34px;height:34px;" title="Mudo"></button>
            <input type="range" min="0" max="1" step="0.01" value="0.7" class="lm-slider" id="volume-slider" aria-label="Volume" />
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Bottom Nav -->
    <nav class="mobile-nav" id="mobile-nav"></nav>
  </div>

  <!-- Floating Video Box -->
  <div id="video-floating" class="video-floating video-hidden">
    <video id="main-media" playsinline webkit-playsinline="true" style="width:100%;height:100%;object-fit:contain;display:block;cursor:pointer;"></video>
    <div id="yt-iframe-host" class="hidden" style="width:100%;height:100%;background:#000;"></div>
    <div id="video-cast-banner" class="video-cast-banner hidden">
      <span id="video-cast-label" class="truncate" style="color:#34d399;font-weight:700;">Transmitindo em: Smart TV</span>
      <button id="btn-video-cast-stop" type="button" style="padding:3px 8px;border-radius:6px;background:rgba(239,68,68,0.2);color:#f87171;font-size:10px;font-weight:800;text-transform:uppercase;flex-shrink:0;">Parar</button>
    </div>
    <div class="video-actions">
      <button id="vbtn-cast" class="video-icon-btn" title="Transmitir TV"></button>
      <button id="vbtn-pip" class="video-icon-btn" title="Janela Flutuante (PiP)"></button>
      <button id="vbtn-fs" class="video-icon-btn" title="Tela Cheia"></button>
      <button id="vbtn-close" class="video-icon-btn" style="background:rgba(239,68,68,0.7);" title="Ocultar Vídeo"></button>
    </div>
  </div>

  <!-- Fullscreen Visualizer -->
  <div id="fs-vis-modal" class="fs-vis-overlay hidden">
    <div style="position:absolute;top:calc(16px + var(--safe-top));right:16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end;">
      <div id="fs-vis-styles" style="display:flex;align-items:center;gap:4px;background:rgba(255,255,255,0.06);padding:4px;border-radius:999px;border:1px solid var(--border);"></div>
      <button id="btn-fs-vis-close" style="width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.12);border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;"></button>
    </div>
    <div style="width:100%;max-width:1024px;display:flex;flex-direction:column;align-items:center;gap:28px;">
      <div style="width:100%;height:42vh;min-height:220px;">
        <canvas id="fs-vis-canvas" style="width:100%;height:100%;display:block;"></canvas>
      </div>
      <div style="text-align:center;">
        <h2 id="fs-vis-title" style="margin:0 0 6px;font-size:28px;font-weight:900;text-transform:uppercase;letter-spacing:-0.03em;"></h2>
        <p id="fs-vis-artist" style="margin:0;font-size:16px;color:var(--text-muted);"></p>
      </div>
      <div style="display:flex;align-items:center;gap:24px;">
        <button id="fs-btn-prev" style="width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,0.06);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;"></button>
        <button id="fs-btn-play" style="width:74px;height:74px;border-radius:50%;background:#fff;color:#000;display:flex;align-items:center;justify-content:center;box-shadow:0 0 28px rgba(255,255,255,0.3);"></button>
        <button id="fs-btn-next" style="width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,0.06);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;"></button>
      </div>
    </div>
  </div>

  <!-- Equalizer Modal -->
  <div id="eq-modal" class="modal-backdrop hidden">
    <div class="modal-card" style="max-width:540px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
        <div>
          <h3 style="margin:0;font-size:18px;font-weight:800;display:flex;align-items:center;gap:8px;">
            <span id="eq-title-icon"></span>
            Equalizador Profissional
          </h3>
          <p id="eq-media-note" style="margin:4px 0 0;font-size:10px;font-weight:700;letter-spacing:0.1em;color:var(--text-dim);text-transform:uppercase;">10 Bandas · Amplificador Áudio &amp; Vídeo</p>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button id="btn-eq-toggle" type="button" style="padding:6px 12px;border-radius:999px;font-size:11px;font-weight:800;text-transform:uppercase;"></button>
          <button id="btn-eq-close" class="icon-btn-round" style="width:36px;height:36px;"></button>
        </div>
      </div>

      <div id="eq-youtube-notice" class="hidden" style="margin-bottom:10px;padding:9px 12px;border-radius:12px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);color:#fde68a;font-size:11px;line-height:1.4;">
        O navegador bloqueia filtros de frequência em players externos do YouTube. O <strong>Amp</strong> ajusta o volume; para usar as 10 bandas em vídeos, importe o arquivo de vídeo na aba <strong>Upload</strong>.
      </div>

      <div style="display:flex;align-items:flex-end;gap:10px;padding:12px 6px;overflow-x:auto;">
        <div style="display:flex;flex-direction:column;align-items:center;border-right:1px solid var(--border);padding-right:10px;flex-shrink:0;">
          <span style="font-size:10px;font-weight:900;color:var(--blue);text-transform:uppercase;margin-bottom:6px;">Amp</span>
          <div class="eq-slider-wrap">
            <input id="eq-preamp-slider" type="range" min="-12" max="24" step="0.5" value="0" class="eq-vertical" />
          </div>
          <span id="eq-preamp-val" class="tabular" style="font-size:10px;font-weight:700;color:var(--text-muted);margin-top:6px;">0</span>
        </div>
        <div id="eq-bands-container" style="display:flex;flex:1;justify-content:space-between;gap:4px;"></div>
      </div>

      <div class="mobile-only" style="margin-top:14px;padding:12px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid var(--border);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-size:11px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em;">Volume do Player</span>
          <span id="mob-vol-pct" class="tabular" style="font-size:11px;font-weight:700;color:var(--blue);">70%</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="btn-mob-mute" class="icon-btn-round" style="width:34px;height:34px;" title="Mudo"></button>
          <input id="mob-volume-slider" type="range" min="0" max="1" step="0.01" value="0.7" class="lm-slider" />
        </div>
      </div>

      <div style="padding-top:14px;border-top:1px solid var(--border);display:flex;gap:8px;margin-top:12px;">
        <button id="btn-eq-reset" type="button" style="flex:1;height:38px;border-radius:10px;background:rgba(255,255,255,0.05);font-size:11px;font-weight:800;text-transform:uppercase;color:var(--text-muted);">Resetar</button>
        <button id="btn-eq-vboost" type="button" style="flex:1;height:38px;border-radius:10px;background:rgba(59,130,246,0.12);font-size:11px;font-weight:800;text-transform:uppercase;color:#60a5fa;">Reforço V</button>
        <button id="btn-eq-bass" type="button" style="flex:1;height:38px;border-radius:10px;background:rgba(168,85,247,0.12);font-size:11px;font-weight:800;text-transform:uppercase;color:#c084fc;">Super Bass</button>
      </div>
    </div>
  </div>

  <!-- Cast / TV Modal -->
  <div id="cast-modal" class="modal-backdrop hidden">
    <div class="modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid var(--border);">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#2563eb,#6366f1);display:flex;align-items:center;justify-content:center;" id="cast-header-icon"></div>
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;">Transmitir para TV</h3>
            <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Envie vídeo e som ou use janela flutuante.</p>
          </div>
        </div>
        <button id="btn-cast-close" class="icon-btn-round" style="width:36px;height:36px;"></button>
      </div>
      <div id="cast-modal-body" style="padding:18px 0;display:flex;flex-direction:column;gap:14px;"></div>
      <div style="padding-top:12px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
        <button id="btn-cast-done" type="button" style="padding:10px 20px;border-radius:12px;background:rgba(255,255,255,0.08);font-size:13px;font-weight:700;">Fechar</button>
      </div>
    </div>
  </div>

  <!-- Premium Modal -->
  <div id="premium-modal" class="modal-backdrop hidden">
    <div class="modal-card" style="max-width:460px;">
      <button id="btn-prem-close" class="icon-btn-round" style="position:absolute;top:16px;right:16px;width:36px;height:36px;"></button>
      <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;padding-top:8px;">
        <div style="width:68px;height:68px;border-radius:20px;background:rgba(234,179,8,0.16);border:1px solid rgba(234,179,8,0.28);display:flex;align-items:center;justify-content:center;color:var(--yellow);" id="prem-crown-lg"></div>
        <div>
          <h2 style="margin:0 0 6px;font-size:26px;font-weight:900;text-transform:uppercase;">Acesso Total</h2>
          <p style="margin:0;font-size:13px;color:var(--text-muted);">Libere todo o potencial do aplicativo no seu dispositivo.</p>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;margin:20px 0;">
        <div style="padding:11px 14px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid var(--border);font-size:13px;font-weight:600;">⚡ Upload ilimitado de arquivos</div>
        <div style="padding:11px 14px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid var(--border);font-size:13px;font-weight:600;">📁 Importação de pastas completas</div>
        <div style="padding:11px 14px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid var(--border);font-size:13px;font-weight:600;">🎨 Capas de álbuns ilimitadas</div>
      </div>

      <div style="padding:16px;border-radius:16px;background:rgba(255,255,255,0.04);border:1px solid var(--border);text-align:center;margin-bottom:18px;">
        <div style="font-size:10px;font-weight:900;letter-spacing:0.18em;color:var(--yellow);text-transform:uppercase;">Contribuição Única</div>
        <div style="font-size:28px;font-weight:900;margin-top:4px;">R$ 10,00</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <a href="https://mpago.la/1brXcKy" target="_blank" rel="noopener noreferrer" class="btn-primary-lg" style="text-decoration:none;">
          Ir para o Mercado Pago
        </a>
        <button id="btn-prem-activate" type="button" class="btn-secondary-lg">
          Já paguei, ativar acesso
        </button>
      </div>
    </div>
  </div>

  <!-- Mixer Deck Picker Modal -->
  <div id="mixer-modal" class="modal-backdrop hidden">
    <div class="modal-card" style="max-width:580px;">
      <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid var(--border);">
        <div>
          <h3 id="mixer-modal-title" style="margin:0;font-size:18px;font-weight:800;">Selecionar para Deck A</h3>
          <p style="margin:2px 0 0;font-size:12px;color:var(--text-muted);">Apenas arquivos de áudio/vídeo locais disponíveis para mixagem</p>
        </div>
        <button id="btn-mixer-modal-close" class="icon-btn-round" style="width:36px;height:36px;"></button>
      </div>
      <div id="mixer-modal-list" style="padding-top:14px;display:flex;flex-direction:column;gap:8px;max-height:58vh;overflow-y:auto;"></div>
    </div>
  </div>

  <!-- Hidden File Inputs -->
  <input id="cover-upload-input" type="file" accept="image/*" class="sr-only-input" />
  <input id="backup-import-input" type="file" accept=".zip,.json,application/zip,application/json" class="sr-only-input" />

  <script>
  (function () {
    'use strict';

    /* =========================================================================
     * 1. SVG ICON LIBRARY (100% OFFLINE)
     * ========================================================================= */
    var SVG_PATHS = {
      music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
      library: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
      sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
      youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
      upload: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/>',
      heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
      crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
      logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
      prev: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>',
      next: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',
      shuffle: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
      repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
      volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
      mute: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
      eq: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
      monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
      cast: '<path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M2 12a9 9 0 0 1 8 8"/><path d="M2 16a5 5 0 0 1 4 4"/><line x1="2" x2="2.01" y1="20" y2="20"/>',
      pip: '<path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4"/><rect width="10" height="7" x="12" y="13" rx="2"/>',
      maximize: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      drive: '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
      shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
      check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
      alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
      uploadArrow: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
      plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
      disc: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/>',
      mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
      activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
      zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
      waves: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
      circle: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>',
      bars: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
      layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
      wifiOff: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>',
      tv: '<rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
      externalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
    };

    function svgIcon(name, size, cls, fill) {
      size = size || 20;
      cls = cls || '';
      var f = fill ? 'currentColor' : 'none';
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + f + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' + cls + '">' + (SVG_PATHS[name] || '') + '</svg>';
    }

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function formatTime(sec) {
      if (!sec || !isFinite(sec) || sec < 0) return '0:00';
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ':' + (s < 10 ? '0' : '') + s;
    }

    /* =========================================================================
     * 2. SAFE STORAGE & INDEXEDDB (COMPATIBLE WITH WEBVIEW & DESKTOP)
     * ========================================================================= */
    var memStore = {};
    function lsGet(key, def) {
      try {
        var v = window.localStorage.getItem(key);
        return v !== null ? v : def;
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : def;
      }
    }
    function lsSet(key, val) {
      memStore[key] = String(val);
      try { window.localStorage.setItem(key, String(val)); } catch (e) {}
    }

    var DB_NAME = 'spotify-clone-local-storage';
    var STORE_FILES = 'audio-files';
    var STORE_META = 'media-metadata';
    var dbPromise = null;
    var useMemFallback = false;
    var memFilesMap = {};
    var memMetaMap = (function () {
      try {
        var raw = lsGet('lm_meta_fallback', '');
        return raw ? JSON.parse(raw) : {};
      } catch (e) { return {}; }
    })();

    function saveMemMeta() {
      try { lsSet('lm_meta_fallback', JSON.stringify(memMetaMap)); } catch (e) {}
    }

    function openLocalDB() {
      if (useMemFallback) return Promise.reject(new Error('FALLBACK'));
      if (dbPromise) return dbPromise;
      dbPromise = new Promise(function (resolve, reject) {
        if (!window.indexedDB) {
          useMemFallback = true;
          reject(new Error('FALLBACK'));
          return;
        }
        try {
          var req = window.indexedDB.open(DB_NAME, 2);
          req.onupgradeneeded = function (e) {
            var db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_FILES)) {
              db.createObjectStore(STORE_FILES);
            }
            if (!db.objectStoreNames.contains(STORE_META)) {
              db.createObjectStore(STORE_META, { keyPath: 'id' });
            }
          };
          req.onsuccess = function (e) { resolve(e.target.result); };
          req.onerror = function () {
            useMemFallback = true;
            reject(new Error('FALLBACK'));
          };
          req.onblocked = function () {
            useMemFallback = true;
            reject(new Error('FALLBACK'));
          };
        } catch (err) {
          useMemFallback = true;
          reject(new Error('FALLBACK'));
        }
      });
      return dbPromise;
    }

    function unwrapStoredBlob(res) {
      if (!res) return null;
      if (res && res.__ab && res.data) {
        try { return new Blob([res.data], { type: res.type || '' }); } catch (e) { return null; }
      }
      return res;
    }

    function idbPutRaw(db, storeName, value, key) {
      return new Promise(function (resolve, reject) {
        try {
          var tx = db.transaction(storeName, 'readwrite');
          var store = tx.objectStore(storeName);
          var req = key !== undefined ? store.put(value, key) : store.put(value);
          req.onsuccess = function () { resolve(); };
          req.onerror = function () { reject(req.error || new Error('IDB put error')); };
        } catch (err) {
          reject(err);
        }
      });
    }

    function idbPut(storeName, value, key) {
      return openLocalDB().then(function (db) {
        return idbPutRaw(db, storeName, value, key).catch(function (err) {
          if (storeName === STORE_FILES && value && typeof value.arrayBuffer === 'function') {
            return value.arrayBuffer().then(function (ab) {
              return idbPutRaw(db, storeName, { __ab: true, type: value.type || '', data: ab }, key);
            });
          }
          throw err;
        });
      }).catch(function () {
        if (storeName === STORE_FILES && key !== undefined) {
          memFilesMap[String(key)] = value;
          return;
        }
        if (storeName === STORE_META && value && value.id) {
          memMetaMap[value.id] = value;
          saveMemMeta();
          return;
        }
      });
    }

    function idbGet(storeName, key) {
      var kStr = String(key);
      return openLocalDB().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(storeName, 'readonly');
          var req = tx.objectStore(storeName).get(key);
          req.onsuccess = function () {
            var res = req.result || null;
            if (storeName === STORE_FILES) {
              res = unwrapStoredBlob(res) || memFilesMap[kStr] || null;
            } else if (storeName === STORE_META && !res) {
              res = memMetaMap[kStr] || null;
            }
            resolve(res);
          };
          req.onerror = function () { reject(req.error); };
        });
      }).catch(function () {
        if (storeName === STORE_FILES) return unwrapStoredBlob(memFilesMap[kStr]) || null;
        if (storeName === STORE_META) return memMetaMap[kStr] || null;
        return null;
      });
    }

    function idbGetAll(storeName) {
      return openLocalDB().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(storeName, 'readonly');
          var req = tx.objectStore(storeName).getAll();
          req.onsuccess = function () {
            var list = req.result || [];
            if (storeName === STORE_META) {
              var seen = {};
              list.forEach(function (it) { if (it && it.id) seen[it.id] = true; });
              Object.keys(memMetaMap).forEach(function (k) {
                if (memMetaMap[k] && !seen[k]) list.push(memMetaMap[k]);
              });
            }
            resolve(list);
          };
          req.onerror = function () { reject(req.error); };
        });
      }).catch(function () {
        if (storeName === STORE_META) return Object.keys(memMetaMap).map(function (k) { return memMetaMap[k]; });
        return [];
      });
    }

    function idbGetAllKeys(storeName) {
      return openLocalDB().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(storeName, 'readonly');
          var req = tx.objectStore(storeName).getAllKeys();
          req.onsuccess = function () {
            var keys = (req.result || []).map(String);
            var seen = {};
            keys.forEach(function (k) { seen[k] = true; });
            var extra = storeName === STORE_FILES ? memFilesMap : storeName === STORE_META ? memMetaMap : {};
            Object.keys(extra).forEach(function (k) {
              if (!seen[k]) keys.push(k);
            });
            resolve(keys);
          };
          req.onerror = function () { reject(req.error); };
        });
      }).catch(function () {
        if (storeName === STORE_FILES) return Object.keys(memFilesMap);
        if (storeName === STORE_META) return Object.keys(memMetaMap);
        return [];
      });
    }

    function idbDelete(storeName, key) {
      var kStr = String(key);
      if (storeName === STORE_FILES) delete memFilesMap[kStr];
      if (storeName === STORE_META) { delete memMetaMap[kStr]; saveMemMeta(); }
      return openLocalDB().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(storeName, 'readwrite');
          var req = tx.objectStore(storeName).delete(key);
          req.onsuccess = function () { resolve(); };
          req.onerror = function () { reject(req.error); };
        });
      }).catch(function () {});
    }

    function inferMimeType(fileName, rawType) {
      if (rawType && rawType !== 'application/octet-stream') return rawType;
      var ext = (String(fileName || '').split('.').pop() || '').toLowerCase();
      var map = {
        mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', opus: 'audio/opus',
        m4a: 'audio/mp4', m4b: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac',
        wma: 'audio/x-ms-wma', amr: 'audio/amr', '3gp': 'video/3gpp',
        mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm',
        mkv: 'video/x-matroska', mov: 'video/quicktime', avi: 'video/x-msvideo',
        wmv: 'video/x-ms-wmv', mpeg: 'video/mpeg', mpg: 'video/mpeg'
      };
      return map[ext] || rawType || 'audio/mpeg';
    }

    /* =========================================================================
     * 3. TOAST & COVER CACHE HELPERS
     * ========================================================================= */
    function showToast(msg, type) {
      var container = document.getElementById('toast-container');
      var el = document.createElement('div');
      el.className = 'toast-item ' + (type || 'info');
      var ico = type === 'success' ? svgIcon('check', 16, '') : type === 'error' ? svgIcon('alert', 16, '') : svgIcon('music', 16, '');
      el.innerHTML = '<span style="flex-shrink:0;color:' + (type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6') + ';">' + ico + '</span><span style="flex:1;">' + escapeHtml(msg) + '</span>';
      container.appendChild(el);
      setTimeout(function () {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.2s';
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 200);
      }, 3200);
    }

    var localImgUrlCache = {};
    function resolveLocalImages(root) {
      var imgs = (root || document).querySelectorAll('img[data-local-src]');
      imgs.forEach(function (img) {
        var src = img.getAttribute('data-local-src');
        if (!src) return;
        if (src.indexOf('local://') === 0) {
          var id = src.replace('local://', '');
          if (localImgUrlCache[id]) {
            img.src = localImgUrlCache[id];
            return;
          }
          idbGet(STORE_FILES, id).then(function (blob) {
            if (blob) {
              var u = URL.createObjectURL(blob);
              localImgUrlCache[id] = u;
              img.src = u;
            } else {
              img.style.display = 'none';
              if (img.nextElementSibling) img.nextElementSibling.style.display = 'flex';
            }
          }).catch(function () {
            img.style.display = 'none';
            if (img.nextElementSibling) img.nextElementSibling.style.display = 'flex';
          });
        } else if (src.indexOf('http') === 0 || src.indexOf('data:') === 0 || src.indexOf('blob:') === 0) {
          img.src = src;
        }
      });
    }

    function coverMarkup(coverUrl, title, cls, mediaType) {
      var iconName = mediaType === 'video' ? 'video' : 'music';
      var iconColor = mediaType === 'video' ? '#60a5fa' : '#71717a';
      var fallbackHtml = '<div style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;background:linear-gradient(135deg,#1e293b,#0f172a);color:' + iconColor + ';">' + svgIcon(iconName, 28, '') + '</div>';
      if (coverUrl) {
        var isDirect = coverUrl.indexOf('http') === 0 || coverUrl.indexOf('data:') === 0 || coverUrl.indexOf('blob:') === 0;
        var attr = isDirect ? ('src="' + escapeHtml(coverUrl) + '"') : ('data-local-src="' + escapeHtml(coverUrl) + '"');
        return '<img ' + attr + ' alt="' + escapeHtml(title || '') + '" class="' + (cls || 'w-full h-full') + '" onerror="this.style.display=\\'none\\';if(this.nextElementSibling)this.nextElementSibling.style.display=\\'flex\\';" />' +
          '<div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;background:linear-gradient(135deg,#1e293b,#0f172a);color:' + iconColor + ';">' + svgIcon(iconName, 28, '') + '</div>';
      }
      return fallbackHtml;
    }

    /* =========================================================================
     * 4. YOUTUBE UTILITIES (NO ADS / NO COOKIE)
     * ========================================================================= */
    var YT_REGEX = /(?:youtu\\.be\\/|youtube(?:-nocookie|education)?\\.com\\/(?:embed\\/|v\\/|watch\\/|watch\\?v=|watch\\?.+&v=|shorts\\/|live\\/))([\\w-]{11})/;
    function extractYouTubeId(url) {
      if (!url || typeof url !== 'string') return null;
      var t = url.trim();
      var m = t.match(YT_REGEX);
      if (m && m[1] && m[1].length === 11) return m[1];
      if (/^[\\w-]{11}$/.test(t)) return t;
      return null;
    }
    function isYouTubeSong(song) {
      if (!song) return false;
      if (song.source === 'youtube') return true;
      var u = song.audioUrl || '';
      return u.indexOf('local://') !== 0 && u.indexOf('blob:') !== 0 && (u.indexOf('youtube.com') !== -1 || u.indexOf('youtu.be') !== -1 || u.indexOf('youtube-nocookie.com') !== -1);
    }

    /* =========================================================================
     * 5. ZERO-DEPENDENCY ZIP BACKUP GENERATOR & IMPORTER
     * ========================================================================= */
    var crcTable = (function () {
      var t = new Uint32Array(256);
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) {
          c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        t[n] = c >>> 0;
      }
      return t;
    })();

    function crc32(bytes) {
      var c = 0xffffffff;
      for (var i = 0; i < bytes.length; i++) {
        c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
      }
      return (c ^ 0xffffffff) >>> 0;
    }

    function createZipBlob(entries) {
      var encoder = new TextEncoder();
      var localParts = [];
      var centralParts = [];
      var offset = 0;

      entries.forEach(function (entry) {
        var nameBytes = encoder.encode(entry.name);
        var data = entry.data;
        var crc = crc32(data);
        var size = data.length;

        var lh = new ArrayBuffer(30 + nameBytes.length);
        var lv = new DataView(lh);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true); // UTF-8
        lv.setUint16(8, 0, true); // STORE
        lv.setUint16(10, 0, true);
        lv.setUint16(12, 0, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, size, true);
        lv.setUint32(22, size, true);
        lv.setUint16(26, nameBytes.length, true);
        lv.setUint16(28, 0, true);
        new Uint8Array(lh, 30).set(nameBytes);

        localParts.push(new Uint8Array(lh));
        localParts.push(data);

        var ch = new ArrayBuffer(46 + nameBytes.length);
        var cv = new DataView(ch);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint16(12, 0, true);
        cv.setUint16(14, 0, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, size, true);
        cv.setUint32(24, size, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);
        new Uint8Array(ch, 46).set(nameBytes);

        centralParts.push(new Uint8Array(ch));
        offset += 30 + nameBytes.length + size;
      });

      var cdSize = 0;
      centralParts.forEach(function (p) { cdSize += p.length; });

      var eocd = new ArrayBuffer(22);
      var ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, entries.length, true);
      ev.setUint16(10, entries.length, true);
      ev.setUint32(12, cdSize, true);
      ev.setUint32(16, offset, true);
      ev.setUint16(20, 0, true);

      return new Blob(localParts.concat(centralParts, [new Uint8Array(eocd)]), { type: 'application/zip' });
    }

    async function readZipEntries(arrayBuffer) {
      var bytes = new Uint8Array(arrayBuffer);
      var view = new DataView(arrayBuffer);
      var decoder = new TextDecoder();
      var eocdOffset = -1;
      for (var i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
        if (view.getUint32(i, true) === 0x06054b50) {
          eocdOffset = i;
          break;
        }
      }
      if (eocdOffset === -1) throw new Error('Arquivo ZIP inválido.');

      var totalEntries = view.getUint16(eocdOffset + 10, true);
      var cdOffset = view.getUint32(eocdOffset + 16, true);
      var pos = cdOffset;
      var out = [];

      for (var idx = 0; idx < totalEntries; idx++) {
        if (view.getUint32(pos, true) !== 0x02014b50) break;
        var method = view.getUint16(pos + 10, true);
        var compSize = view.getUint32(pos + 20, true);
        var nameLen = view.getUint16(pos + 28, true);
        var extraLen = view.getUint16(pos + 30, true);
        var commentLen = view.getUint16(pos + 32, true);
        var localOffset = view.getUint32(pos + 42, true);
        var name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
        pos += 46 + nameLen + extraLen + commentLen;

        if (name.endsWith('/')) continue;
        var lhNameLen = view.getUint16(localOffset + 26, true);
        var lhExtraLen = view.getUint16(localOffset + 28, true);
        var dataStart = localOffset + 30 + lhNameLen + lhExtraLen;
        var rawSlice = bytes.subarray(dataStart, dataStart + compSize);

        var finalData = rawSlice;
        if (method === 8) {
          if (typeof DecompressionStream !== 'undefined') {
            var ds = new DecompressionStream('deflate-raw');
            var writer = ds.writable.getWriter();
            writer.write(rawSlice);
            writer.close();
            var ab = await new Response(ds.readable).arrayBuffer();
            finalData = new Uint8Array(ab);
          } else {
            throw new Error('Navegador não suporta descompressão DEFLATE.');
          }
        } else if (method !== 0) {
          throw new Error('Método de compressão ZIP não suportado (' + method + ').');
        }
        out.push({ name: name, data: finalData });
      }
      return out;
    }

    /* =========================================================================
     * 6. APPLICATION STATE
     * ========================================================================= */
    var EQ_FREQS = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
    var state = {
      user: lsGet('lm_offline_user', null) ? {
        displayName: lsGet('lm_user_name', 'Modo Offline (Local)')
      } : null,
      isPremium: lsGet('lm_is_premium', 'false') === 'true',
      activeTab: 'home',
      songs: [],
      missingFiles: {},
      searchQuery: '',
      deletingId: null,
      editingCoverId: null,
      showBackup: false,
      backupBusy: false,
      backupStatus: '',
      backupProgress: 0,
      uploadFiles: [],
      uploading: false,
      uploadStatus: '',
      uploadProgress: 0,
      uploadIdx: 0,
      ytUrl: '',
      ytLoading: false,
      ytMeta: null,
      ytHadTracking: false,

      // Player
      currentSong: null,
      isPlaying: false,
      shuffle: false,
      repeat: false,
      volume: 0.7,
      isMuted: false,
      played: 0,
      duration: 0,
      isSeeking: false,
      showVideo: false,
      visStyle: 'spectrum',
      isFsVis: false,
      eqEnabled: true,
      preamp: 0,
      eqGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      activeBlobUrl: null,
      errorStatus: null,
      castState: 'disconnected',
      castDevice: null,

      // Mixer
      mixerSide: 'A',
      mixerRecording: false,
      mixerSaving: false,
      crossfader: 0.5,
      deckA: { song: null, isPlaying: false, volume: 1, pitch: 1, currentTime: 0, duration: 0, eqLow: 0, eqMid: 0, eqHigh: 0 },
      deckB: { song: null, isPlaying: false, volume: 1, pitch: 1, currentTime: 0, duration: 0, eqLow: 0, eqMid: 0, eqHigh: 0 }
    };

    /* =========================================================================
     * 7. AUDIO ENGINE (PLAYER 10-BAND EQ + VISUALIZER)
     * ========================================================================= */
    var mediaEl = document.getElementById('main-media');
    var audioCtx = null;
    var sourceNode = null;
    var analyserNode = null;
    var preampNode = null;
    var eqFilterNodes = [];
    var masterVolNode = null;
    var audioEngineReady = false;

    function initPlayerAudio() {
      if (isYouTubeSong(state.currentSong)) {
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
        return;
      }
      if (audioCtx) {
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
        return;
      }
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
        sourceNode = audioCtx.createMediaElementSource(mediaEl);
        analyserNode = audioCtx.createAnalyser();
        analyserNode.fftSize = 256;

        preampNode = audioCtx.createGain();
        preampNode.gain.value = Math.pow(10, state.preamp / 15);

        eqFilterNodes = EQ_FREQS.map(function (freq, idx) {
          var f = audioCtx.createBiquadFilter();
          if (idx === 0) f.type = 'lowshelf';
          else if (idx === EQ_FREQS.length - 1) f.type = 'highshelf';
          else { f.type = 'peaking'; f.Q.value = 1.4; }
          f.frequency.value = freq;
          f.gain.value = state.eqEnabled ? state.eqGains[idx] : 0;
          return f;
        });

        masterVolNode = audioCtx.createGain();
        masterVolNode.gain.value = state.isMuted ? 0 : state.volume;

        var limiter = audioCtx.createDynamicsCompressor();
        limiter.threshold.value = -0.3;
        limiter.knee.value = 0;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.001;
        limiter.release.value = 0.06;

        sourceNode.connect(analyserNode);
        analyserNode.connect(preampNode);
        var prev = preampNode;
        eqFilterNodes.forEach(function (f) {
          prev.connect(f);
          prev = f;
        });
        prev.connect(masterVolNode);
        masterVolNode.connect(limiter);
        limiter.connect(audioCtx.destination);
        audioCtx.addEventListener('statechange', function () {
          if (audioCtx && audioCtx.state === 'running') {
            applyEqParams();
            applyVolume();
          }
        });
        audioEngineReady = true;
        applyEqParams();
        applyVolume();
        if (audioCtx.state === 'suspended') audioCtx.resume().then(function () {
          applyEqParams();
          applyVolume();
        }).catch(function () {});
      } catch (e) {
        console.warn('WebAudio fallback active:', e);
      }
    }

    function resumeAudioContexts() {
      if (!isYouTubeSong(state.currentSong) && !audioEngineReady) {
        initPlayerAudio();
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().then(function () {
          applyEqParams();
          applyVolume();
        }).catch(function () {});
      }
      if (mixerCtx && mixerCtx.state === 'suspended') mixerCtx.resume().catch(function () {});
    }

    ['pointerdown', 'touchstart', 'click'].forEach(function (evtName) {
      document.addEventListener(evtName, function () {
        resumeAudioContexts();
      }, { passive: true });
    });

    function syncYouTubeVolume() {
      var iframe = document.getElementById('yt-embed-iframe');
      if (!iframe || !iframe.contentWindow) return;
      try {
        if (state.isMuted || state.volume <= 0) {
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'mute', args: [] }), '*');
          return;
        }
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'unMute', args: [] }), '*');
        var ampFactor = state.preamp >= 0 ? Math.min(2.5, Math.pow(10, state.preamp / 20)) : Math.pow(10, state.preamp / 20);
        var ytPct = Math.min(100, Math.max(0, Math.round(state.volume * 100 * ampFactor)));
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [ytPct] }), '*');
      } catch (e) {}
    }

    function applyEqParams() {
      if (isYouTubeSong(state.currentSong)) {
        syncYouTubeVolume();
        return;
      }
      if (!audioEngineReady || !audioCtx) {
        initPlayerAudio();
      }
      if (!audioEngineReady || !audioCtx) return;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      var now = audioCtx.currentTime;
      if (preampNode) {
        var mult = Math.pow(10, state.preamp / 15);
        if (isFinite(mult)) {
          preampNode.gain.cancelScheduledValues(now);
          preampNode.gain.value = mult;
          preampNode.gain.setTargetAtTime(mult, now, 0.01);
        }
      }
      eqFilterNodes.forEach(function (f, i) {
        var v = state.eqEnabled ? state.eqGains[i] : 0;
        if (isFinite(v)) {
          f.gain.cancelScheduledValues(now);
          f.gain.value = v;
          f.gain.setTargetAtTime(v, now, 0.01);
        }
      });
    }

    function applyVolume() {
      var target = state.isMuted ? 0 : state.volume;
      if (isYouTubeSong(state.currentSong)) {
        syncYouTubeVolume();
        return;
      }
      if (!audioEngineReady || !audioCtx) {
        mediaEl.volume = target;
      } else if (masterVolNode && audioCtx) {
        mediaEl.volume = 1;
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
        var now = audioCtx.currentTime;
        masterVolNode.gain.cancelScheduledValues(now);
        masterVolNode.gain.value = target;
        masterVolNode.gain.setTargetAtTime(target, now, 0.01);
      }
    }

    /* =========================================================================
     * 8. VISUALIZER RENDER LOOP (6 MODES)
     * ========================================================================= */
    var visAnimId = null;
    function drawVisualizerCanvas(canvas) {
      if (!canvas) return;
      var ctx = canvas.getContext('2d');
      if (!ctx) return;
      var dpr = window.devicePixelRatio || 1;
      var rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }
      ctx.save();
      ctx.scale(dpr, dpr);
      var w = rect.width;
      var h = rect.height;
      var cy = h / 2;

      if (state.visStyle === 'lightning') {
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }

      if (!state.isPlaying || !analyserNode) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.moveTo(0, cy);
        ctx.lineTo(w, cy);
        ctx.stroke();
        ctx.restore();
        return;
      }

      var len = analyserNode.frequencyBinCount;
      var freq = new Uint8Array(len);
      var wave = new Uint8Array(len);
      analyserNode.getByteFrequencyData(freq);
      analyserNode.getByteTimeDomainData(wave);

      if (state.visStyle === 'spectrum') {
        var count = 90;
        var pad = 1;
        var bw = (w / count) - pad;
        for (var i = 0; i < count; i++) {
          var fi = Math.floor((i / count) * (len / 1.5));
          var v = freq[fi] / 255;
          var bh = v * h * 1.15;
          if (bh > 2) {
            var p = i / count;
            var col = p < 0.2 ? 'hsla(20,100%,55%,0.9)' : p < 0.4 ? 'hsla(45,100%,50%,0.9)' : p < 0.6 ? 'hsla(320,100%,65%,0.9)' : p < 0.8 ? 'hsla(190,100%,55%,0.9)' : 'hsla(210,100%,70%,0.9)';
            ctx.fillStyle = col;
            ctx.shadowBlur = 12;
            ctx.shadowColor = col;
            var x = i * (bw + pad);
            var y = cy - bh / 2;
            ctx.fillRect(x, y, Math.max(1, bw), bh);
            if (v > 0.5 && bw >= 2) {
              ctx.fillStyle = 'rgba(255,255,255,0.5)';
              ctx.fillRect(x + bw / 4, y, bw / 2, bh);
            }
          }
        }
      } else if (state.visStyle === 'lightning') {
        ctx.beginPath();
        ctx.lineWidth = 1.6;
        ctx.lineJoin = 'round';
        var flicker = Math.random() > 0.8 ? 1 : 0.65 + Math.random() * 0.35;
        ctx.strokeStyle = 'rgba(0,242,255,' + flicker + ')';
        ctx.shadowBlur = 16 * flicker;
        ctx.shadowColor = '#00f2ff';
        var sw = w / (len / 2);
        var lx = 0;
        ctx.moveTo(0, cy);
        for (var i2 = 0; i2 < len / 2; i2++) {
          var v2 = freq[i2] / 255;
          var y2 = cy + (v2 * h * (i2 % 2 === 0 ? 1 : -1)) + (Math.random() - 0.5) * 12;
          ctx.lineTo(lx, y2);
          lx += sw;
        }
        ctx.stroke();
      } else if (state.visStyle === 'wave') {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#00ffcc';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ffcc';
        var sw2 = w / len;
        var wx = 0;
        for (var i3 = 0; i3 < len; i3++) {
          var v3 = wave[i3] / 128;
          var y3 = v3 * cy;
          if (i3 === 0) ctx.moveTo(wx, y3);
          else ctx.lineTo(wx, y3);
          wx += sw2;
        }
        ctx.stroke();
      } else if (state.visStyle === 'circles') {
        var cx = w / 2;
        var mr = Math.min(w, h) / 3;
        for (var c = 0; c < 3; c++) {
          var v4 = freq[c * 10] / 255;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(2, mr * v4 + c * 8), 0, Math.PI * 2);
          ctx.strokeStyle = 'hsla(' + (200 + c * 40) + ',100%,60%,0.8)';
          ctx.lineWidth = 2 + v4 * 6;
          ctx.shadowBlur = 12;
          ctx.shadowColor = ctx.strokeStyle;
          ctx.stroke();
        }
      } else if (state.visStyle === 'bars') {
        var bc = 32;
        var fbw = w / bc;
        for (var b = 0; b < bc; b++) {
          var v5 = freq[b * 4] / 255;
          var bh2 = v5 * h * 0.8;
          var grad = ctx.createLinearGradient(0, cy - bh2, 0, cy + bh2);
          grad.addColorStop(0, '#ff00cc');
          grad.addColorStop(1, '#3333ff');
          ctx.fillStyle = grad;
          ctx.fillRect(b * fbw + 2, cy - bh2, Math.max(2, fbw - 4), bh2 * 2);
        }
      } else if (state.visStyle === 'particles') {
        for (var pt = 0; pt < 40; pt++) {
          var fval = freq[Math.min(len - 1, pt * 3)] / 255;
          ctx.fillStyle = 'rgba(255,255,255,' + (0.15 + fval * 0.7) + ')';
          ctx.fillRect((pt / 40) * w, cy - (fval * h) / 2, 2.5, Math.max(2, fval * h));
        }
      }
      ctx.restore();
    }

    function startVisualizerLoop() {
      if (visAnimId) cancelAnimationFrame(visAnimId);
      function tick() {
        visAnimId = requestAnimationFrame(tick);
        if (state.currentSong) {
          drawVisualizerCanvas(document.getElementById('vis-canvas'));
        }
        if (state.isFsVis) {
          drawVisualizerCanvas(document.getElementById('fs-vis-canvas'));
        }
      }
      tick();
    }

    /* =========================================================================
     * 9. PLAYER ACTIONS & MEDIA SYNC
     * ========================================================================= */
    var ytProgressTimer = null;
    var ytListenTimer = null;
    var ytWatchdogTimer = null;
    var ytHandshakeDone = false;
    var playSeq = 0;
    var ytEmbedQueue = [];
    var ytEmbedIndex = 0;
    var APP_YT_BRIDGE_URL = '';
    var KNOWN_PUBLIC_BRIDGES = [
      'https://gibasuport-ti.github.io/ListenMusic/yt-embed.html'
    ];
    var resolvedBridgeUrl = undefined; // undefined | string | null

    function isFileOrRestrictedOrigin() {
      var proto = window.location.protocol;
      var origin = window.location.origin || '';
      return !((proto === 'http:' || proto === 'https:') && origin && origin !== 'null');
    }

    function clearYtListenTimer() {
      if (ytListenTimer) {
        clearInterval(ytListenTimer);
        ytListenTimer = null;
      }
      if (ytWatchdogTimer) {
        clearTimeout(ytWatchdogTimer);
        ytWatchdogTimer = null;
      }
    }

    function probeBridgeUrl(url) {
      if (!url) return Promise.resolve(null);
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tid = ctrl ? setTimeout(function () { ctrl.abort(); }, 1500) : null;
      return fetch(url, ctrl ? { mode: 'cors', signal: ctrl.signal } : { mode: 'cors' }).then(function (r) {
        if (tid) clearTimeout(tid);
        if (!r || !r.ok) return null;
        return r.text().then(function (txt) {
          return (txt && txt.indexOf('lmBridgeLoaded') !== -1) ? url : null;
        });
      }).catch(function () {
        if (tid) clearTimeout(tid);
        return null;
      });
    }

    function checkBridgeAvailability() {
      if (resolvedBridgeUrl !== undefined) return Promise.resolve(resolvedBridgeUrl);
      var candidates = [];
      if (APP_YT_BRIDGE_URL) candidates.push(APP_YT_BRIDGE_URL);
      KNOWN_PUBLIC_BRIDGES.forEach(function (u) {
        if (u && candidates.indexOf(u) === -1) candidates.push(u);
      });
      if (!candidates.length) {
        resolvedBridgeUrl = null;
        return Promise.resolve(null);
      }
      var p = Promise.resolve(null);
      candidates.forEach(function (cUrl) {
        p = p.then(function (found) {
          return found ? found : probeBridgeUrl(cUrl);
        });
      });
      return p.then(function (foundUrl) {
        resolvedBridgeUrl = foundUrl || null;
        return resolvedBridgeUrl;
      });
    }

    function buildYouTubeEmbedQueue(vid, bridgeUrl) {
      var list = [];
      if (bridgeUrl) {
        list.push(bridgeUrl + '?v=' + encodeURIComponent(vid) + '&autoplay=1');
      }
      var isRestricted = isFileOrRestrictedOrigin();
      if (!isRestricted) {
        var encOrigin = encodeURIComponent(window.location.origin);
        list.push(
          'https://www.youtube.com/embed/' + vid + '?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0&origin=' + encOrigin,
          'https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0&origin=' + encOrigin,
          'https://www.youtube.com/embed/' + vid + '?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0',
          'https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&controls=1&playsinline=1&rel=0'
        );
      } else {
        list.push(
          'https://www.youtube.com/embed/' + vid + '?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0',
          'https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&controls=1&enablejsapi=1&playsinline=1&rel=0'
        );
      }
      return list;
    }

    function renderYouTubeFallbackCard(host, vid) {
      if (!host || !vid) return;
      var song = state.currentSong;
      var thumb = (song && song.coverUrl) || ('https://img.youtube.com/vi/' + vid + '/hqdefault.jpg');
      var title = (song && song.title) || ('Vídeo do YouTube');
      host.innerHTML =
        '<div style="position:relative;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;text-align:center;gap:8px;background:#09090b;overflow:hidden;">' +
          '<img src="' + escapeHtml(thumb) + '" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.25;filter:blur(4px);pointer-events:none;" />' +
          '<div style="position:relative;z-index:2;max-width:92%;">' +
            '<div class="truncate" style="font-size:12px;font-weight:800;color:#fff;margin-bottom:4px;">' + escapeHtml(title) + '</div>' +
            '<div style="font-size:10px;color:var(--text-muted);line-height:1.35;margin-bottom:10px;">Reprodução direta bloqueada para este arquivo local. Abra no YouTube ou acesse via web/APK.</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">' +
              '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(vid) + '" target="_blank" rel="noopener noreferrer" style="padding:7px 14px;border-radius:10px;background:#dc2626;color:#fff;font-size:11px;font-weight:800;text-decoration:none;">Assistir no YouTube</a>' +
              '<button id="yt-retry-embed-btn" type="button" style="padding:7px 12px;border-radius:10px;background:rgba(255,255,255,0.14);color:#fff;font-size:11px;font-weight:700;">Tentar Novamente</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      var rBtn = document.getElementById('yt-retry-embed-btn');
      if (rBtn) rBtn.onclick = function () {
        resolvedBridgeUrl = undefined;
        startYouTubePlayback(vid, playSeq);
      };
    }

    function sendYtListeningHandshake(iframeEl) {
      if (!iframeEl || !iframeEl.contentWindow) return;
      try {
        iframeEl.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
        syncYouTubeVolume();
      } catch (e) {}
    }

    function mountYouTubeEmbedAt(vid, idx) {
      var host = document.getElementById('yt-iframe-host');
      if (!host) return false;
      if (!ytEmbedQueue.length || idx >= ytEmbedQueue.length) return false;
      clearYtListenTimer();
      ytHandshakeDone = false;
      ytEmbedIndex = idx;
      var srcUrl = ytEmbedQueue[idx];
      host.innerHTML = '<iframe id="yt-embed-iframe" src="' + srcUrl + '" referrerpolicy="strict-origin-when-cross-origin" style="width:100%;height:100%;border:0;display:block;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe>';
      var ytIf = document.getElementById('yt-embed-iframe');
      if (ytIf) {
        var polls = 0;
        ytIf.onload = function () {
          sendYtListeningHandshake(ytIf);
          clearYtListenTimer();
          ytListenTimer = setInterval(function () {
            polls++;
            var curIf = document.getElementById('yt-embed-iframe');
            if (!curIf || curIf !== ytIf || polls > 15) {
              clearInterval(ytListenTimer);
              ytListenTimer = null;
              return;
            }
            sendYtListeningHandshake(curIf);
          }, 350);
          if (isFileOrRestrictedOrigin()) {
            ytWatchdogTimer = setTimeout(function () {
              var curIf = document.getElementById('yt-embed-iframe');
              if (curIf === ytIf && !ytHandshakeDone && isYouTubeSong(state.currentSong)) {
                if ((ytEmbedIndex + 1) < ytEmbedQueue.length) {
                  mountYouTubeEmbedAt(vid, ytEmbedIndex + 1);
                } else {
                  renderYouTubeFallbackCard(host, vid);
                  state.isPlaying = false;
                  updatePlayerUI();
                }
              }
            }, 4500);
          }
        };
      }
      return true;
    }

    function startYouTubePlayback(vid, reqSeq) {
      if (!isFileOrRestrictedOrigin()) {
        ytEmbedQueue = buildYouTubeEmbedQueue(vid, null);
        mountYouTubeEmbedAt(vid, 0);
        return;
      }
      checkBridgeAvailability().then(function (bridgeUrl) {
        if (reqSeq !== playSeq || !isYouTubeSong(state.currentSong)) return;
        ytEmbedQueue = buildYouTubeEmbedQueue(vid, bridgeUrl);
        mountYouTubeEmbedAt(vid, 0);
      });
    }

    function playSong(song) {
      if (!song) return;
      var reqSeq = ++playSeq;
      clearYtListenTimer();
      try { mediaEl.pause(); } catch (e) {}
      state.currentSong = song;
      state.errorStatus = null;
      state.played = 0;
      state.duration = 0;
      initPlayerAudio();
      resumeAudioContexts();

      if (isYouTubeSong(song)) {
        try {
          mediaEl.removeAttribute('src');
          mediaEl.load();
        } catch (e) {}
        var vid = extractYouTubeId(song.audioUrl || song.videoId || '');
        var host = document.getElementById('yt-iframe-host');
        mediaEl.classList.add('hidden');
        host.classList.remove('hidden');
        if (navigator.onLine === false) {
          state.errorStatus = 'Offline - Requer Internet';
          state.isPlaying = false;
          showToast('Vídeos do YouTube precisam de conexão com a internet.', 'warning');
          updatePlayerUI();
          return;
        }
        if (vid) {
          startYouTubePlayback(vid, reqSeq);
          state.showVideo = true;
          state.isPlaying = true;
        } else {
          state.errorStatus = 'ID do YouTube inválido';
          state.isPlaying = false;
        }
      } else {
        document.getElementById('yt-iframe-host').classList.add('hidden');
        document.getElementById('yt-iframe-host').innerHTML = '';
        mediaEl.classList.remove('hidden');
        var isLocalVid = song.type === 'video' || (song.mimeType && song.mimeType.indexOf('video/') === 0);
        state.showVideo = Boolean(isLocalVid);

        if (song.audioUrl && song.audioUrl.indexOf('local://') === 0) {
          mediaEl.removeAttribute('crossorigin');
          var mediaId = song.audioUrl.replace('local://', '');
          idbGet(STORE_FILES, mediaId).then(function (blob) {
            if (reqSeq !== playSeq) return;
            if (!blob) {
              state.errorStatus = 'Arquivo não encontrado';
              state.isPlaying = false;
              showToast('Arquivo local não encontrado.', 'error');
              updatePlayerUI();
              return;
            }
            if (!blob.type) {
              try {
                blob = new Blob([blob], { type: song.mimeType || inferMimeType(song.title, '') });
              } catch (mimeErr) {}
            }
            if (state.activeBlobUrl) URL.revokeObjectURL(state.activeBlobUrl);
            state.activeBlobUrl = URL.createObjectURL(blob);
            mediaEl.src = state.activeBlobUrl;
            mediaEl.load();
            initPlayerAudio();
            applyEqParams();
            applyVolume();
            resumeAudioContexts();
            mediaEl.play().then(function () {
              if (reqSeq !== playSeq) return;
              state.isPlaying = true;
              if (isLocalVid) state.showVideo = true;
              updatePlayerUI();
            }).catch(function (err) {
              if (reqSeq !== playSeq) return;
              if (err && err.name === 'AbortError') return;
              state.errorStatus = isLocalVid ? 'Toque no vídeo para iniciar' : 'Toque para iniciar';
              state.isPlaying = false;
              updatePlayerUI();
            });
          }).catch(function () {
            if (reqSeq !== playSeq) return;
            state.errorStatus = 'Erro ao ler arquivo';
            state.isPlaying = false;
            updatePlayerUI();
          });
        } else {
          mediaEl.setAttribute('crossorigin', 'anonymous');
          mediaEl.src = song.audioUrl;
          mediaEl.load();
          initPlayerAudio();
          applyEqParams();
          applyVolume();
          resumeAudioContexts();
          mediaEl.play().then(function () {
            if (reqSeq !== playSeq) return;
            state.isPlaying = true;
            if (isLocalVid) state.showVideo = true;
            updatePlayerUI();
          }).catch(function (err) {
            if (reqSeq !== playSeq) return;
            if (err && err.name === 'AbortError') return;
            state.errorStatus = isLocalVid ? 'Toque no vídeo para iniciar' : 'Toque para iniciar';
            state.isPlaying = false;
            updatePlayerUI();
          });
        }
      }
      updatePlayerUI();
    }

    function togglePlayPause() {
      if (!state.currentSong) return;
      initPlayerAudio();
      if (isYouTubeSong(state.currentSong)) {
        var iframe = document.getElementById('yt-embed-iframe');
        state.isPlaying = !state.isPlaying;
        if (iframe && iframe.contentWindow) {
          iframe.contentWindow.postMessage(JSON.stringify({
            event: 'command',
            func: state.isPlaying ? 'playVideo' : 'pauseVideo',
            args: []
          }), '*');
        }
        updatePlayerUI();
        return;
      }
      if (state.isPlaying) {
        mediaEl.pause();
        state.isPlaying = false;
      } else {
        mediaEl.play().then(function () {
          state.isPlaying = true;
          state.errorStatus = null;
          updatePlayerUI();
        }).catch(function () {
          state.errorStatus = 'Toque novamente';
          updatePlayerUI();
        });
      }
      updatePlayerUI();
    }

    function playNext() {
      if (!state.songs.length) return;
      if (state.repeat && state.currentSong) {
        playSong(state.currentSong);
        return;
      }
      if (state.shuffle && state.songs.length > 1) {
        var randIdx = Math.floor(Math.random() * state.songs.length);
        playSong(state.songs[randIdx]);
        return;
      }
      var idx = state.currentSong ? state.songs.findIndex(function (s) { return s.id === state.currentSong.id; }) : -1;
      var next = state.songs[(idx + 1) % state.songs.length];
      playSong(next);
    }

    function playPrev() {
      if (!state.songs.length) return;
      var idx = state.currentSong ? state.songs.findIndex(function (s) { return s.id === state.currentSong.id; }) : 0;
      var prev = state.songs[(idx - 1 + state.songs.length) % state.songs.length];
      playSong(prev);
    }

    mediaEl.addEventListener('timeupdate', function () {
      if (!state.isSeeking && mediaEl.duration) {
        state.played = mediaEl.currentTime / mediaEl.duration;
        state.duration = mediaEl.duration;
        updateProgressUI();
      }
    });
    mediaEl.addEventListener('loadedmetadata', function () {
      state.duration = mediaEl.duration || 0;
      updateProgressUI();
    });
    mediaEl.addEventListener('ended', function () {
      playNext();
    });
    mediaEl.addEventListener('error', function () {
      if (!mediaEl.getAttribute('src') || !mediaEl.src) return;
      if (mediaEl.hasAttribute('crossorigin') && mediaEl.src.indexOf('blob:') !== 0) {
        mediaEl.removeAttribute('crossorigin');
        mediaEl.load();
        if (state.isPlaying) mediaEl.play().catch(function () {});
        return;
      }
      state.errorStatus = 'Erro no formato';
      state.isPlaying = false;
      updatePlayerUI();
    });

    mediaEl.addEventListener('loadeddata', function () {
      initPlayerAudio();
      applyEqParams();
      applyVolume();
    });
    mediaEl.addEventListener('play', function () {
      resumeAudioContexts();
      applyEqParams();
      applyVolume();
    });
    mediaEl.addEventListener('playing', function () {
      resumeAudioContexts();
      applyEqParams();
      applyVolume();
    });

    // Listen to YouTube IFrame API postMessage events for time & state sync
    window.addEventListener('message', function (ev) {
      if (!isYouTubeSong(state.currentSong)) return;
      var curIf = document.getElementById('yt-embed-iframe');
      if (!curIf || (curIf.contentWindow && ev.source && ev.source !== curIf.contentWindow)) return;
      if (typeof ev.data !== 'string' || ev.data.charAt(0) !== '{') return;
      try {
        var msg = JSON.parse(ev.data);
        if (msg.event === 'onError') {
          clearYtListenTimer();
          var ytVid = extractYouTubeId(state.currentSong.audioUrl || state.currentSong.videoId || '');
          if (ytVid && (ytEmbedIndex + 1) < ytEmbedQueue.length) {
            mountYouTubeEmbedAt(ytVid, ytEmbedIndex + 1);
            return;
          }
          var host = document.getElementById('yt-iframe-host');
          if (host && ytVid) {
            renderYouTubeFallbackCard(host, ytVid);
          }
          state.isPlaying = false;
          updatePlayerUI();
          return;
        }
        if (msg.event === 'onReady' || msg.event === 'initialDelivery' || msg.event === 'lmBridgeLoaded') {
          ytHandshakeDone = true;
          if (msg.event !== 'lmBridgeLoaded') clearYtListenTimer();
          syncYouTubeVolume();
        }
        if (msg.event === 'infoDelivery' && msg.info) {
          ytHandshakeDone = true;
          clearYtListenTimer();
          if (typeof msg.info.duration === 'number' && msg.info.duration > 0) {
            state.duration = msg.info.duration;
          }
          if (!state.isSeeking && typeof msg.info.currentTime === 'number' && state.duration > 0) {
            state.played = Math.min(1, Math.max(0, msg.info.currentTime / state.duration));
            updateProgressUI();
          }
          if (typeof msg.info.playerState === 'number') {
            if (msg.info.playerState === 1 && !state.isPlaying) { state.isPlaying = true; updatePlayerUI(); }
            else if (msg.info.playerState === 2 && state.isPlaying) { state.isPlaying = false; updatePlayerUI(); }
            else if (msg.info.playerState === 0) { playNext(); }
          }
        }
      } catch (e) {}
    });

    // Remote Playback (Smart TV / Cast) listeners
    if (mediaEl.remote) {
      mediaEl.remote.addEventListener('connecting', function () {
        state.castState = 'connecting';
        updatePlayerUI();
      });
      mediaEl.remote.addEventListener('connect', function () {
        state.castState = 'connected';
        state.castDevice = 'Smart TV / Dispositivo';
        showToast('Conectado à TV com sucesso!', 'success');
        updatePlayerUI();
      });
      mediaEl.remote.addEventListener('disconnect', function () {
        state.castState = 'disconnected';
        state.castDevice = null;
        showToast('Desconectado da TV.', 'info');
        updatePlayerUI();
      });
    }

    function updateProgressUI() {
      var pct = Math.max(0, Math.min(100, (state.played || 0) * 100));
      document.getElementById('top-progress-fill').style.width = pct + '%';
      document.getElementById('top-seek-slider').value = state.played || 0;
      document.getElementById('desktop-seek-slider').value = state.played || 0;
      document.getElementById('time-current').textContent = formatTime((state.played || 0) * (state.duration || 0));
      document.getElementById('time-total').textContent = formatTime(state.duration || 0);
    }

    function updatePlayerUI() {
      var wrapper = document.getElementById('player-wrapper');
      var videoFloat = document.getElementById('video-floating');
      if (!state.currentSong) {
        wrapper.classList.add('hidden');
        videoFloat.classList.add('video-hidden');
        return;
      }
      wrapper.classList.remove('hidden');

      var song = state.currentSong;
      var isVid = song.type === 'video' || (song.mimeType && song.mimeType.indexOf('video/') === 0) || isYouTubeSong(song);
      document.getElementById('player-title').textContent = song.title;
      document.getElementById('player-artist').textContent = song.artist || 'Local';
      document.getElementById('player-type-icon').innerHTML = isVid ? svgIcon('video', 13, '', false) : svgIcon('music', 13, '', false);
      document.getElementById('player-cover-box').innerHTML = coverMarkup(song.coverUrl, song.title, 'w-full h-full', isVid ? 'video' : 'audio');
      resolveLocalImages(document.getElementById('player-cover-box'));

      var errEl = document.getElementById('player-error');
      if (state.errorStatus) {
        errEl.textContent = state.errorStatus;
        errEl.classList.remove('hidden');
      } else {
        errEl.classList.add('hidden');
      }

      document.getElementById('btn-play-pause').innerHTML = state.isPlaying ? svgIcon('pause', 20, '', true) : svgIcon('play', 20, '', true);
      document.getElementById('fs-btn-play').innerHTML = state.isPlaying ? svgIcon('pause', 30, '', true) : svgIcon('play', 30, '', true);
      document.getElementById('fs-vis-title').textContent = song.title;
      document.getElementById('fs-vis-artist').textContent = song.artist || 'Local';

      document.getElementById('btn-shuffle').style.color = state.shuffle ? 'var(--blue)' : 'var(--text-muted)';
      document.getElementById('btn-repeat').style.color = state.repeat ? 'var(--blue)' : 'var(--text-muted)';
      var muteSvg = (state.isMuted || state.volume === 0) ? svgIcon('mute', 18, '') : svgIcon('volume', 18, '');
      document.getElementById('btn-mute').innerHTML = muteSvg;
      var mobMuteBtn = document.getElementById('btn-mob-mute');
      if (mobMuteBtn) mobMuteBtn.innerHTML = muteSvg;
      var mobVol = document.getElementById('mob-volume-slider');
      if (mobVol) mobVol.value = state.isMuted ? 0 : state.volume;
      var mobVolPct = document.getElementById('mob-vol-pct');
      if (mobVolPct) mobVolPct.textContent = (state.isMuted ? 0 : Math.round(state.volume * 100)) + '%';

      var vidBtns = document.getElementById('player-video-btns');
      var castBanner = document.getElementById('video-cast-banner');
      var barCastBtn = document.getElementById('btn-open-cast');
      var vCastBtn = document.getElementById('vbtn-cast');
      if (state.castState === 'connected') {
        if (castBanner) {
          castBanner.classList.remove('hidden');
          document.getElementById('video-cast-label').textContent = 'Transmitindo em: ' + (state.castDevice || 'Smart TV');
        }
        if (barCastBtn) barCastBtn.style.color = '#34d399';
        if (vCastBtn) vCastBtn.style.background = '#059669';
      } else {
        if (castBanner) castBanner.classList.add('hidden');
        if (barCastBtn) barCastBtn.style.color = '';
        if (vCastBtn) vCastBtn.style.background = 'rgba(0,0,0,0.65)';
      }

      if (isVid) {
        vidBtns.classList.remove('hidden');
        document.getElementById('btn-toggle-video').style.color = state.showVideo ? 'var(--blue)' : 'var(--text-muted)';
        if (state.showVideo) videoFloat.classList.remove('video-hidden');
        else videoFloat.classList.add('video-hidden');
      } else {
        vidBtns.classList.add('hidden');
        videoFloat.classList.add('video-hidden');
      }

      document.getElementById('btn-eq-open').style.color = state.eqEnabled ? 'var(--blue)' : 'var(--text-dim)';
      updateProgressUI();

      // Highlight playing row without destroying Library search input / scroll
      if (state.activeTab === 'library') refreshLibraryRowStates();
    }

    /* =========================================================================
     * 10. DJ MIXER ENGINE (2 DECKS + 3-BAND EQ + CROSSFADER + RECORDER)
     * ========================================================================= */
    var mixerCtx = null;
    var mixerMaster = null;
    var mixerDest = null;
    var mixerRecorder = null;
    var mixerChunks = [];
    var deckRefs = {
      A: { source: null, gain: null, eqLow: null, eqMid: null, eqHigh: null, buffer: null, startTime: 0, pausedAt: 0 },
      B: { source: null, gain: null, eqLow: null, eqMid: null, eqHigh: null, buffer: null, startTime: 0, pausedAt: 0 }
    };

    function initMixerAudio() {
      if (mixerCtx) {
        if (mixerCtx.state === 'suspended') mixerCtx.resume().catch(function () {});
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      mixerCtx = new AC();
      if (mixerCtx.state === 'suspended') mixerCtx.resume().catch(function () {});
      mixerMaster = mixerCtx.createGain();
      mixerMaster.connect(mixerCtx.destination);
      if (mixerCtx.createMediaStreamDestination) {
        mixerDest = mixerCtx.createMediaStreamDestination();
        mixerMaster.connect(mixerDest);
      }
    }

    function decodeAudioBufferSafe(ctx, ab) {
      return new Promise(function (resolve, reject) {
        try {
          var res = ctx.decodeAudioData(ab, resolve, reject);
          if (res && typeof res.then === 'function') res.then(resolve, reject);
        } catch (err) {
          reject(err);
        }
      });
    }

    function syncMixerNodes() {
      if (!mixerCtx) return;
      var cf = state.crossfader;
      var volA = Math.cos(cf * 0.5 * Math.PI) * state.deckA.volume;
      var volB = Math.sin(cf * 0.5 * Math.PI) * state.deckB.volume;
      if (deckRefs.A.gain) deckRefs.A.gain.gain.value = volA;
      if (deckRefs.B.gain) deckRefs.B.gain.gain.value = volB;

      ['A', 'B'].forEach(function (side) {
        var ds = side === 'A' ? state.deckA : state.deckB;
        var dr = deckRefs[side];
        if (dr.eqLow) dr.eqLow.gain.value = ds.eqLow;
        if (dr.eqMid) dr.eqMid.gain.value = ds.eqMid;
        if (dr.eqHigh) dr.eqHigh.gain.value = ds.eqHigh;
        if (dr.source) dr.source.playbackRate.value = ds.pitch;
      });
    }

    async function loadSongToDeck(song, side) {
      initMixerAudio();
      if (!mixerCtx) {
        showToast('WebAudio indisponível neste dispositivo.', 'error');
        return;
      }
      if (mixerCtx.state === 'suspended') {
        await mixerCtx.resume().catch(function () {});
      }
      var dr = deckRefs[side];
      var ds = side === 'A' ? state.deckA : state.deckB;
      try {
        showToast('Decodificando ' + song.title + '...', 'info');
        if (!song.audioUrl || song.audioUrl.indexOf('local://') !== 0) throw new Error('Apenas mídia local');
        var mediaId = song.audioUrl.replace('local://', '');
        var blob = await idbGet(STORE_FILES, mediaId);
        if (!blob) throw new Error('Arquivo não encontrado');
        var ab = await blob.arrayBuffer();
        var buffer = await decodeAudioBufferSafe(mixerCtx, ab);

        if (dr.source) {
          try { dr.source.onended = null; dr.source.stop(); } catch (e) {}
          dr.source = null;
        }
        dr.buffer = buffer;
        dr.pausedAt = 0;
        dr.startTime = 0;

        var gain = mixerCtx.createGain();
        var eqLow = mixerCtx.createBiquadFilter(); eqLow.type = 'lowshelf'; eqLow.frequency.value = 320;
        var eqMid = mixerCtx.createBiquadFilter(); eqMid.type = 'peaking'; eqMid.frequency.value = 1000; eqMid.Q.value = 1;
        var eqHigh = mixerCtx.createBiquadFilter(); eqHigh.type = 'highshelf'; eqHigh.frequency.value = 3200;

        eqLow.connect(eqMid);
        eqMid.connect(eqHigh);
        eqHigh.connect(gain);
        gain.connect(mixerMaster);

        dr.gain = gain; dr.eqLow = eqLow; dr.eqMid = eqMid; dr.eqHigh = eqHigh;
        ds.song = song;
        ds.isPlaying = false;
        ds.duration = buffer.duration;
        ds.currentTime = 0;
        ds.eqLow = 0; ds.eqMid = 0; ds.eqHigh = 0;
        syncMixerNodes();
        document.getElementById('mixer-modal').classList.add('hidden');
        showToast(song.title + ' carregada no Deck ' + side, 'success');
        if (state.activeTab === 'mixer') renderTabContent();
      } catch (err) {
        showToast('Erro ao carregar faixa no Mixer.', 'error');
      }
    }

    function toggleMixerDeck(side) {
      initMixerAudio();
      var dr = deckRefs[side];
      var ds = side === 'A' ? state.deckA : state.deckB;
      if (!dr.buffer) return;

      if (ds.isPlaying) {
        if (dr.source) {
          try { dr.source.onended = null; dr.source.stop(); } catch (e) {}
          dr.source = null;
        }
        dr.pausedAt = (mixerCtx.currentTime - dr.startTime) * ds.pitch;
        ds.isPlaying = false;
      } else {
        var src = mixerCtx.createBufferSource();
        src.buffer = dr.buffer;
        src.playbackRate.value = ds.pitch;
        src.connect(dr.eqLow);
        var offset = dr.pausedAt % dr.buffer.duration;
        src.start(0, offset);
        dr.source = src;
        dr.startTime = mixerCtx.currentTime - (offset / ds.pitch);
        ds.isPlaying = true;
        src.onended = function () {
          if (dr.source === src) {
            dr.source = null;
            dr.pausedAt = 0;
            ds.isPlaying = false;
            ds.currentTime = 0;
            if (state.activeTab === 'mixer') renderTabContent();
          }
        };
      }
      if (state.activeTab === 'mixer') renderTabContent();
    }

    function seekMixerDeck(side, time) {
      initMixerAudio();
      var dr = deckRefs[side];
      var ds = side === 'A' ? state.deckA : state.deckB;
      if (!dr.buffer) return;
      var newOff = Math.max(0, Math.min(time, dr.buffer.duration));
      if (ds.isPlaying) {
        if (dr.source) {
          try { dr.source.onended = null; dr.source.stop(); } catch (e) {}
          dr.source = null;
        }
        var src = mixerCtx.createBufferSource();
        src.buffer = dr.buffer;
        src.playbackRate.value = ds.pitch;
        src.connect(dr.eqLow);
        src.start(0, newOff);
        dr.source = src;
        dr.startTime = mixerCtx.currentTime - (newOff / ds.pitch);
        src.onended = function () {
          if (dr.source === src) {
            dr.source = null;
            dr.pausedAt = 0;
            ds.isPlaying = false;
            ds.currentTime = 0;
            if (state.activeTab === 'mixer') renderTabContent();
          }
        };
      } else {
        dr.pausedAt = newOff;
      }
      ds.currentTime = newOff;
    }

    setInterval(function () {
      if (state.activeTab !== 'mixer' || !mixerCtx) return;
      var changed = false;
      ['A', 'B'].forEach(function (side) {
        var ds = side === 'A' ? state.deckA : state.deckB;
        var dr = deckRefs[side];
        if (ds.isPlaying && dr.buffer) {
          ds.currentTime = Math.min(dr.buffer.duration, (mixerCtx.currentTime - dr.startTime) * ds.pitch);
          var tEl = document.getElementById('deck-' + side + '-time');
          var sEl = document.getElementById('deck-' + side + '-seek');
          if (tEl) tEl.textContent = formatTime(ds.currentTime) + ' / ' + formatTime(ds.duration);
          if (sEl) sEl.value = ds.currentTime;
          changed = true;
        }
      });
      return changed;
    }, 150);

    function toggleMixerRecording() {
      if (state.mixerRecording) {
        if (mixerRecorder) mixerRecorder.stop();
        state.mixerRecording = false;
        renderTabContent();
        return;
      }
      if (!mixerDest || typeof MediaRecorder === 'undefined') {
        showToast('Carregue e toque uma faixa primeiro (ou gravador indisponível).', 'error');
        return;
      }
      try {
        var mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus'
          : MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '';
        mixerRecorder = mime ? new MediaRecorder(mixerDest.stream, { mimeType: mime }) : new MediaRecorder(mixerDest.stream);
        mixerChunks = [];
        mixerRecorder.ondataavailable = function (e) { if (e.data.size > 0) mixerChunks.push(e.data); };
        mixerRecorder.onstop = async function () {
          state.mixerSaving = true;
          renderTabContent();
          try {
            var blob = new Blob(mixerChunks, { type: mime || 'audio/webm' });
            var id = 'mix_' + Date.now();
            await idbPut(STORE_FILES, blob, id);
            await idbPut(STORE_META, {
              id: id,
              title: 'Mixagem ' + new Date().toLocaleTimeString(),
              artist: 'ListenMusic Mixer',
              album: 'Mixes DJ',
              coverUrl: '',
              audioUrl: 'local://' + id,
              source: 'local',
              type: 'audio',
              uploadedBy: 'mixer',
              createdAt: Date.now()
            });
            await loadSongs();
            showToast('Mixagem gravada e salva na biblioteca!', 'success');
          } catch (e) {
            showToast('Erro ao salvar mixagem.', 'error');
          } finally {
            state.mixerSaving = false;
            renderTabContent();
          }
        };
        mixerRecorder.start();
        state.mixerRecording = true;
        showToast('Gravação da mixagem iniciada!', 'info');
        renderTabContent();
      } catch (err) {
        showToast('Gravação não suportada neste WebView.', 'error');
      }
    }

    /* =========================================================================
     * 11. LIBRARY LOADING & ACTIONS
     * ========================================================================= */
    function extractVideoThumbnailBlob(videoBlob) {
      return new Promise(function (resolve) {
        if (!videoBlob) { resolve(null); return; }
        var v = document.createElement('video');
        var url = URL.createObjectURL(videoBlob);
        var settled = false;
        function cleanup() {
          try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
          URL.revokeObjectURL(url);
        }
        function finish(out) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          cleanup();
          resolve(out);
        }
        function capture() {
          try {
            var vw = v.videoWidth, vh = v.videoHeight;
            if (!vw || !vh) { finish(null); return; }
            var scale = vw > 640 ? (640 / vw) : 1;
            var cw = Math.max(1, Math.round(vw * scale));
            var ch = Math.max(1, Math.round(vh * scale));
            var canvas = document.createElement('canvas');
            canvas.width = cw;
            canvas.height = ch;
            var ctx = canvas.getContext('2d');
            if (!ctx) { finish(null); return; }
            ctx.drawImage(v, 0, 0, cw, ch);
            canvas.toBlob(function (b) { finish(b || null); }, 'image/jpeg', 0.85);
          } catch (e) {
            finish(null);
          }
        }
        var timer = setTimeout(function () {
          if (v.readyState >= 2 && v.videoWidth > 0) capture();
          else finish(null);
        }, 6000);
        v.preload = 'auto';
        v.muted = true;
        v.playsInline = true;
        v.setAttribute('playsinline', 'true');
        v.onloadeddata = function () {
          var dur = (isFinite(v.duration) && v.duration > 0) ? v.duration : 0;
          var t = dur > 0.6 ? Math.min(1.5, dur * 0.15) : 0;
          if (t > 0.05) {
            try { v.currentTime = t; } catch (e) { capture(); }
          } else {
            capture();
          }
        };
        v.onseeked = capture;
        v.onerror = function () { finish(null); };
        v.src = url;
        try { v.load(); } catch (e) { finish(null); }
      });
    }

    var thumbBackfillBusy = {};
    async function backfillMissingVideoThumbnails(items) {
      var changed = false;
      for (var i = 0; i < items.length; i++) {
        var s = items[i];
        if (!s || s.type !== 'video' || isYouTubeSong(s)) continue;
        if (!s.audioUrl || s.audioUrl.indexOf('local://') !== 0) continue;
        if (s.coverUrl && s.coverUrl.indexOf('picsum.photos') === -1) continue;
        if (thumbBackfillBusy[s.id]) continue;
        if (state.isPlaying && state.currentSong && state.currentSong.type === 'video' && !isYouTubeSong(state.currentSong)) continue;
        thumbBackfillBusy[s.id] = true;
        try {
          var mid = s.audioUrl.replace('local://', '');
          var thumbId = 'thumb_' + mid;
          var existing = await idbGet(STORE_FILES, thumbId);
          if (existing) {
            s.coverUrl = 'local://' + thumbId;
            await idbPut(STORE_META, s);
            changed = true;
            continue;
          }
          var vBlob = await idbGet(STORE_FILES, mid);
          if (!vBlob) continue;
          var tBlob = await extractVideoThumbnailBlob(vBlob);
          if (tBlob) {
            await idbPut(STORE_FILES, tBlob, thumbId);
            s.coverUrl = 'local://' + thumbId;
            await idbPut(STORE_META, s);
            changed = true;
          }
        } catch (e) {} finally {
          delete thumbBackfillBusy[s.id];
        }
      }
      if (changed) {
        if (state.currentSong) {
          var cur = items.find(function (x) { return x.id === state.currentSong.id; });
          if (cur) {
            state.currentSong.coverUrl = cur.coverUrl;
            updatePlayerUI();
          }
        }
        renderTabContent();
      }
    }

    async function loadSongs() {
      try {
        var results = await Promise.all([idbGetAll(STORE_META), idbGetAllKeys(STORE_FILES)]);
        var items = results[0];
        var keys = {};
        results[1].forEach(function (k) { keys[k] = true; });
        items.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });

        var missing = {};
        items.forEach(function (s) {
          if (s.audioUrl && s.audioUrl.indexOf('local://') === 0) {
            var lid = s.audioUrl.replace('local://', '');
            if (!keys[lid]) missing[s.id] = true;
          }
        });
        state.songs = items;
        state.missingFiles = missing;
        if (state.currentSong) {
          var freshCur = items.find(function (x) { return x.id === state.currentSong.id; });
          if (freshCur && freshCur.coverUrl !== state.currentSong.coverUrl) {
            state.currentSong.coverUrl = freshCur.coverUrl;
            updatePlayerUI();
          }
        }
        backfillMissingVideoThumbnails(items).catch(function () {});
      } catch (e) {
        console.warn('Erro ao carregar biblioteca:', e);
      }
      renderTabContent();
    }

    async function toggleLikeSong(songId) {
      var song = state.songs.find(function (s) { return s.id === songId; });
      if (!song) return;
      song.liked = !song.liked;
      try { await idbPut(STORE_META, song); } catch (e) {}
      showToast(song.liked ? 'Adicionada às Curtidas!' : 'Removida das Curtidas.', 'info');
      renderTabContent();
    }

    async function searchItunesMetadata(titleStr) {
      var clean = titleStr.replace(/\\[.*?\\]/g, '').replace(/\\(.*?\\)/g, '').replace(/official (video|audio|music|lyric)/gi, '').replace(/hd|hq|4k|high quality/gi, '').replace(/\\d{4}/g, '').trim();
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tid = controller ? setTimeout(function () { controller.abort(); }, 3500) : null;
      try {
        var res = await fetch('https://itunes.apple.com/search?term=' + encodeURIComponent(clean) + '&limit=1&media=music', controller ? { signal: controller.signal } : undefined);
        var data = await res.json();
        if ((!data.results || !data.results.length) && clean.indexOf(' - ') !== -1) {
          var parts = clean.split(' - ');
          var res2 = await fetch('https://itunes.apple.com/search?term=' + encodeURIComponent(parts[parts.length - 1].trim()) + '&limit=1&media=music', controller ? { signal: controller.signal } : undefined);
          data = await res2.json();
        }
        if (tid) clearTimeout(tid);
        if (data.results && data.results.length) return data.results[0];
      } catch (e) {
        if (tid) clearTimeout(tid);
      }
      return null;
    }

    async function searchCoverForSong(songId) {
      var song = state.songs.find(function (s) { return s.id === songId; });
      if (!song) return;
      showToast('Buscando capa para "' + song.title + '"...', 'info');
      var queryText = (song.artist && song.artist !== 'Arquivo Local') ? (song.artist + ' ' + song.title) : song.title;
      var hit = await searchItunesMetadata(queryText);
      if (hit && hit.artworkUrl100) {
        song.coverUrl = hit.artworkUrl100.replace('100x100bb', '800x800bb');
        if (song.artist === 'Arquivo Local' && hit.artistName) song.artist = hit.artistName;
        if ((!song.album || song.album === 'Local' || song.album === 'Single') && hit.collectionName) song.album = hit.collectionName;
        await idbPut(STORE_META, song);
        showToast('Capa e informações atualizadas!', 'success');
        await loadSongs();
      } else {
        showToast('Nenhuma capa encontrada online. Use o upload de imagem.', 'warning');
      }
    }

    async function captureVideoCoverForSong(songId) {
      var song = state.songs.find(function (s) { return s.id === songId; });
      if (!song || !song.audioUrl || song.audioUrl.indexOf('local://') !== 0) return;
      showToast('Capturando imagem original de "' + song.title + '"...', 'info');
      try {
        var mid = song.audioUrl.replace('local://', '');
        var vBlob = await idbGet(STORE_FILES, mid);
        if (!vBlob) {
          showToast('Arquivo de vídeo não encontrado.', 'error');
          return;
        }
        var tBlob = await extractVideoThumbnailBlob(vBlob);
        if (!tBlob) {
          showToast('Não foi possível extrair o quadro deste vídeo.', 'warning');
          return;
        }
        var thumbId = 'thumb_' + mid + '_' + Date.now();
        await idbPut(STORE_FILES, tBlob, thumbId);
        song.coverUrl = 'local://' + thumbId;
        await idbPut(STORE_META, song);
        showToast('Imagem original do vídeo atualizada!', 'success');
        await loadSongs();
      } catch (e) {
        showToast('Erro ao capturar miniatura do vídeo.', 'error');
      }
    }

    async function deleteSong(songId) {
      var song = state.songs.find(function (s) { return s.id === songId; });
      if (!song) return;
      if (song.audioUrl && song.audioUrl.indexOf('local://') === 0) {
        await idbDelete(STORE_FILES, song.audioUrl.replace('local://', ''));
      }
      if (song.coverUrl && song.coverUrl.indexOf('local://') === 0) {
        await idbDelete(STORE_FILES, song.coverUrl.replace('local://', '')).catch(function () {});
      }
      await idbDelete(STORE_META, song.id);
      state.deletingId = null;
      showToast('Item removido com sucesso.', 'success');
      await loadSongs();
    }

    async function exportBackupZip() {
      if (!state.songs.length) {
        showToast('Sua biblioteca está vazia para exportar.', 'error');
        return;
      }
      state.backupBusy = true;
      state.backupStatus = 'Preparando metadados...';
      state.backupProgress = 10;
      renderTabContent();

      try {
        var encoder = new TextEncoder();
        var entries = [];
        var meta = await idbGetAll(STORE_META);
        entries.push({ name: 'metadata.json', data: encoder.encode(JSON.stringify(meta, null, 2)) });

        var keys = await idbGetAllKeys(STORE_FILES);
        for (var i = 0; i < keys.length; i++) {
          state.backupStatus = 'Empacotando arquivo ' + (i + 1) + ' de ' + keys.length + '...';
          state.backupProgress = 15 + ((i + 1) / Math.max(1, keys.length)) * 75;
          renderTabContent();
          var blob = await idbGet(STORE_FILES, keys[i]);
          if (blob) {
            var ab = await blob.arrayBuffer();
            entries.push({ name: 'files/' + keys[i], data: new Uint8Array(ab) });
          }
        }
        state.backupStatus = 'Gerando arquivo ZIP...';
        state.backupProgress = 95;
        renderTabContent();

        var zipBlob = createZipBlob(entries);
        var url = URL.createObjectURL(zipBlob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'backup_listenmusic_' + new Date().toISOString().split('T')[0] + '.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
        showToast('Backup ZIP exportado com sucesso!', 'success');
      } catch (err) {
        showToast('Erro ao exportar backup: ' + (err.message || 'falha'), 'error');
      } finally {
        state.backupBusy = false;
        state.backupStatus = '';
        state.backupProgress = 0;
        renderTabContent();
      }
    }

    async function importBackupFile(file) {
      if (!file) return;
      state.backupBusy = true;
      state.backupStatus = 'Lendo arquivo de backup...';
      state.backupProgress = 10;
      renderTabContent();

      try {
        var isJson = (file.name || '').toLowerCase().endsWith('.json') || (file.type || '').indexOf('json') !== -1;
        if (isJson) {
          var txt = await file.text();
          var parsed = JSON.parse(txt);
          var list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.metadata) ? parsed.metadata : []);
          if (!list.length) throw new Error('Arquivo JSON sem faixas válidas.');
          for (var jIdx = 0; jIdx < list.length; jIdx++) {
            await idbPut(STORE_META, list[jIdx]);
          }
          showToast('Lista JSON restaurada com sucesso!', 'success');
          await loadSongs();
          return;
        }
        var ab = await file.arrayBuffer();
        var entries = await readZipEntries(ab);
        var metaEntry = entries.find(function (e) { return e.name === 'metadata.json'; });
        if (!metaEntry) throw new Error('metadata.json não encontrado no backup.');
        var metaList = JSON.parse(new TextDecoder().decode(metaEntry.data));
        var fileEntries = entries.filter(function (e) { return e.name.indexOf('files/') === 0; });
        var total = metaList.length + fileEntries.length;
        var done = 0;

        for (var i = 0; i < metaList.length; i++) {
          await idbPut(STORE_META, metaList[i]);
          done++;
          state.backupProgress = (done / Math.max(1, total)) * 100;
          state.backupStatus = 'Restaurando lista (' + (i + 1) + '/' + metaList.length + ')';
          if (i % 5 === 0) renderTabContent();
        }
        for (var j = 0; j < fileEntries.length; j++) {
          var key = fileEntries[j].name.split('/').pop();
          if (key) {
            await idbPut(STORE_FILES, new Blob([fileEntries[j].data]), key);
          }
          done++;
          state.backupProgress = (done / Math.max(1, total)) * 100;
          state.backupStatus = 'Restaurando mídias (' + (j + 1) + '/' + fileEntries.length + ')';
          renderTabContent();
        }
        showToast('Backup restaurado com sucesso!', 'success');
        await loadSongs();
      } catch (err) {
        showToast('Erro ao importar backup: ' + (err.message || 'inválido'), 'error');
      } finally {
        state.backupBusy = false;
        state.backupStatus = '';
        state.backupProgress = 0;
        renderTabContent();
      }
    }

    /* =========================================================================
     * 12. UPLOAD & YOUTUBE IMPORT ACTIONS
     * ========================================================================= */
    function queueUploadFiles(fileList) {
      var arr = Array.prototype.slice.call(fileList || []).filter(function (f) {
        return f.size <= 500 * 1024 * 1024 && (f.type.indexOf('audio/') === 0 || f.type.indexOf('video/') === 0 || /\\.(mp3|wav|ogg|opus|m4a|m4b|aac|flac|wma|amr|mp4|m4v|mkv|avi|webm|mov|wmv|3gp|mpeg|mpg)$/i.test(f.name));
      });
      if (!arr.length) {
        showToast('Nenhum arquivo de áudio ou vídeo válido selecionado.', 'warning');
        return;
      }
      if (!state.isPremium && arr.length > 1) {
        showToast('Apenas o 1º arquivo foi selecionado. Ative o Acesso Total para pastas e lotes.', 'info');
        state.uploadFiles = [arr[0]];
      } else {
        state.uploadFiles = state.isPremium ? state.uploadFiles.concat(arr) : [arr[0]];
      }
      renderTabContent();
    }

    async function processUpload() {
      if (!state.uploadFiles.length) return;
      state.uploading = true;
      var okCount = 0;

      for (var i = 0; i < state.uploadFiles.length; i++) {
        var f = state.uploadFiles[i];
        state.uploadIdx = i;
        state.uploadProgress = 15;
        state.uploadStatus = 'Salvando ' + f.name + '...';
        renderTabContent();

        var rel = f.webkitRelativePath || '';
        var folder = rel.indexOf('/') !== -1 ? rel.split('/')[0] : null;
        var localId = 'local_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
        var isVid = f.type.indexOf('video/') === 0 || /\\.(mp4|m4v|mkv|avi|webm|mov|wmv|3gp|mpeg|mpg)$/i.test(f.name);

        var mime = inferMimeType(f.name, f.type);
        try {
          var blob;
          try {
            blob = (f.type === mime) ? f : f.slice(0, f.size, mime);
          } catch (sliceErr) {
            blob = new Blob([f], { type: mime });
          }
          await idbPut(STORE_FILES, blob, localId);
        } catch (err) {
          showToast('Armazenamento cheio ou erro ao salvar ' + f.name, 'error');
          continue;
        }

        state.uploadProgress = 65;
        state.uploadStatus = 'Processando metadados...';
        renderTabContent();

        var rawTitle = f.name.replace(/\\.[^/.]+$/, '');
        var meta = {
          id: localId,
          title: rawTitle,
          artist: 'Arquivo Local',
          album: folder || 'Single',
          audioUrl: 'local://' + localId,
          source: 'local',
          uploadedBy: 'local-user',
          createdAt: Date.now(),
          coverUrl: '',
          type: isVid ? 'video' : 'audio',
          mimeType: mime,
          liked: false
        };

        if (isVid) {
          state.uploadStatus = 'Extraindo imagem do vídeo...';
          renderTabContent();
          try {
            var thumbBlob = await extractVideoThumbnailBlob(f);
            if (thumbBlob) {
              var thumbId = 'thumb_' + localId;
              await idbPut(STORE_FILES, thumbBlob, thumbId);
              meta.coverUrl = 'local://' + thumbId;
            }
          } catch (thumbErr) {}
        } else if (navigator.onLine) {
          var hit = await searchItunesMetadata(rawTitle);
          if (hit) {
            meta.coverUrl = hit.artworkUrl100 ? hit.artworkUrl100.replace('100x100bb', '800x800bb') : '';
            meta.artist = hit.artistName || meta.artist;
            meta.title = hit.trackName || meta.title;
            if (!folder && hit.collectionName) meta.album = hit.collectionName;
          }
        }

        await idbPut(STORE_META, meta);
        state.uploadProgress = 100;
        okCount++;
      }

      if (okCount > 0) showToast(okCount + ' arquivo(s) adicionados para reprodução offline!', 'success');
      state.uploadFiles = [];
      state.uploading = false;
      state.uploadProgress = 0;
      state.uploadStatus = '';
      await loadSongs();
    }

    async function fetchYouTubeMeta() {
      var input = state.ytUrl.trim();
      var vid = extractYouTubeId(input);
      if (!vid) {
        showToast('URL do YouTube inválida ou não reconhecida.', 'error');
        return;
      }
      var hadTrack = /[?&](si|pp|feature|ab_channel|attribution_tag|fbclid|gclid)=/i.test(input);
      state.ytHadTracking = hadTrack;
      if (hadTrack) showToast('Rastreadores e parâmetros de anúncios removidos!', 'success');

      state.ytLoading = true;
      renderTabContent();

      var cleanEmbed = 'https://www.youtube-nocookie.com/embed/' + vid;
      var endpoints = isFileOrRestrictedOrigin()
        ? [
            'https://noembed.com/embed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + vid),
            'https://www.youtube.com/oembed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + vid) + '&format=json'
          ]
        : [
            'https://www.youtube.com/oembed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + vid) + '&format=json',
            'https://noembed.com/embed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + vid)
          ];

      var data = null;
      for (var epIdx = 0; epIdx < endpoints.length; epIdx++) {
        try {
          var res = await fetch(endpoints[epIdx]);
          if (!res.ok) continue;
          var parsed = await res.json();
          if (parsed && parsed.title && !parsed.error) {
            data = parsed;
            break;
          }
        } catch (errFetch) {}
      }

      if (data) {
        state.ytMeta = {
          id: 'yt_' + vid,
          title: data.title,
          artist: data.author_name || 'YouTube',
          coverUrl: data.thumbnail_url || ('https://img.youtube.com/vi/' + vid + '/hqdefault.jpg'),
          audioUrl: cleanEmbed,
          source: 'youtube',
          type: 'video',
          videoId: vid,
          noAds: true
        };
      } else {
        state.ytMeta = {
          id: 'yt_' + vid,
          title: 'Vídeo do YouTube (' + vid + ')',
          artist: 'YouTube',
          coverUrl: 'https://img.youtube.com/vi/' + vid + '/hqdefault.jpg',
          audioUrl: cleanEmbed,
          source: 'youtube',
          type: 'video',
          videoId: vid,
          noAds: true
        };
        showToast('Link limpo sem anúncios gerado com sucesso.', 'info');
      }
      state.ytLoading = false;
      renderTabContent();
    }

    async function saveYouTubeMeta() {
      if (!state.ytMeta) return;
      try {
        await idbPut(STORE_META, Object.assign({}, state.ytMeta, {
          uploadedBy: 'local-user',
          createdAt: Date.now(),
          liked: false
        }));
        showToast('Vídeo sem anúncios adicionado à biblioteca!', 'success');
        state.ytMeta = null;
        state.ytUrl = '';
        state.ytHadTracking = false;
        await loadSongs();
      } catch (e) {
        showToast('Não foi possível salvar na biblioteca.', 'error');
      }
    }

    /* =========================================================================
     * 13. RENDER VIEWS
     * ========================================================================= */
    var NAV_ITEMS = [
      { id: 'home', icon: 'home', label: 'Início' },
      { id: 'library', icon: 'library', label: 'Biblioteca' },
      { id: 'mixer', icon: 'sliders', label: 'Mixer DJ' },
      { id: 'youtube', icon: 'youtube', label: 'YouTube' },
      { id: 'upload', icon: 'upload', label: 'Upload' },
      { id: 'liked', icon: 'heart', label: 'Curtidas' }
    ];

    function renderNavigation() {
      var dNav = document.getElementById('desktop-nav');
      dNav.innerHTML = NAV_ITEMS.map(function (it) {
        var act = state.activeTab === it.id;
        return '<button type="button" class="nav-btn ' + (act ? 'active' : '') + '" data-tab="' + it.id + '">' +
          '<span class="nav-icon">' + svgIcon(it.icon, 19, '') + '</span>' +
          '<span>' + it.label + '</span>' +
          (act ? '<span class="nav-indicator"></span>' : '') +
          '</button>';
      }).join('');

      var mNav = document.getElementById('mobile-nav');
      mNav.innerHTML = NAV_ITEMS.slice(0, 5).map(function (it) {
        var act = state.activeTab === it.id;
        return '<button type="button" class="m-nav-btn ' + (act ? 'active' : '') + '" data-tab="' + it.id + '">' +
          svgIcon(it.icon, 21, '') +
          '<span>' + (it.id === 'mixer' ? 'Mixer' : it.label) + '</span>' +
          '</button>';
      }).join('');

      document.querySelectorAll('[data-tab]').forEach(function (btn) {
        btn.onclick = function () {
          switchTab(btn.getAttribute('data-tab'));
        };
      });

      // Premium UI sync
      var pBox = document.getElementById('sidebar-premium-box');
      if (state.isPremium) {
        pBox.classList.add('hidden');
        document.getElementById('side-user-plan').textContent = '💎 Acesso Total Ativo';
        document.getElementById('side-user-plan').style.color = 'var(--yellow)';
      } else {
        pBox.classList.remove('hidden');
        document.getElementById('side-user-plan').textContent = 'Modo Offline Ativo';
        document.getElementById('side-user-plan').style.color = 'var(--emerald)';
      }
      if (state.user) {
        document.getElementById('side-user-name').textContent = state.user.displayName;
      }
    }

    function switchTab(tab) {
      state.activeTab = tab;
      if (tab === 'mixer' && state.isPlaying) {
        togglePlayPause();
      }
      renderNavigation();
      renderTabContent();
      document.getElementById('main-scroll').scrollTop = 0;
    }

    function renderSongCard(item) {
      return '<div class="song-card" data-play-id="' + escapeHtml(item.id) + '">' +
        '<div class="song-card-cover-wrap">' +
          coverMarkup(item.coverUrl, item.title, 'song-card-cover', item.type) +
          '<div class="badge-tl">' + (item.type === 'video' ? '<span style="color:#60a5fa">' + svgIcon('video', 12, '') + '</span>' : '<span style="color:#a1a1aa">' + svgIcon('music', 12, '') + '</span>') + '</div>' +
          '<button type="button" class="heart-btn-tr" data-like-id="' + escapeHtml(item.id) + '" style="color:' + (item.liked ? '#ef4444' : '#a1a1aa') + ';">' + svgIcon('heart', 14, '', Boolean(item.liked)) + '</button>' +
          '<div class="song-card-overlay"><div class="play-fab">' + svgIcon('play', 22, '', true) + '</div></div>' +
        '</div>' +
        '<div class="truncate" style="font-weight:700;font-size:14px;color:#fff;">' + escapeHtml(item.title) + '</div>' +
        '<div class="truncate" style="font-size:11px;font-weight:600;color:var(--text-dim);text-transform:uppercase;letter-spacing:0.04em;margin-top:2px;">' + escapeHtml(item.artist || 'Local') + '</div>' +
      '</div>';
    }

    function renderHomeView() {
      var html = '<div style="display:flex;flex-direction:column;gap:34px;">' +
        '<header style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">' +
          '<div>' +
            '<h1 style="margin:0 0 6px;font-size:30px;font-weight:800;letter-spacing:-0.02em;">Bem-vindo de volta</h1>' +
            '<p style="margin:0;font-size:14px;color:var(--text-dim);font-weight:500;">Sua biblioteca de músicas, vídeos e downloads em destaque.</p>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,0.05);border:1px solid var(--border);color:var(--text-muted);font-size:12px;font-weight:700;">' +
            svgIcon('clock', 15, '') +
            '<span>Sua Coleção (' + state.songs.length + ')</span>' +
          '</div>' +
        '</header>' +
        '<section>' +
          '<div style="display:flex;align-items:center;gap:12px;margin-bottom:22px;">' +
            '<div style="width:32px;height:32px;border-radius:9px;background:rgba(37,99,235,0.2);color:var(--blue);display:flex;align-items:center;justify-content:center;">' + svgIcon('sparkles', 16, '') + '</div>' +
            '<h2 style="margin:0;font-size:22px;font-weight:800;letter-spacing:-0.02em;">Sua Biblioteca</h2>' +
          '</div>';

      if (!state.songs.length) {
        html += '<div class="glass-box" style="padding:56px 20px;text-align:center;border-style:dashed;">' +
          '<div style="width:68px;height:68px;border-radius:50%;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;color:var(--text-dim);">' + svgIcon('music', 32, '') + '</div>' +
          '<h3 style="margin:0 0 6px;font-size:19px;font-weight:700;">Nenhum item encontrado</h3>' +
          '<p style="margin:0 auto 18px;max-width:300px;font-size:13px;color:var(--text-dim);">Sua biblioteca está vazia. Vá para a aba de Upload para adicionar suas músicas e vídeos.</p>' +
          '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" data-goto="upload" style="padding:10px 18px;border-radius:12px;background:var(--blue-strong);color:#fff;font-size:13px;font-weight:700;">Fazer Upload</button>' +
            '<button type="button" data-goto="youtube" style="padding:10px 18px;border-radius:12px;background:rgba(255,255,255,0.08);color:#fff;font-size:13px;font-weight:700;">Importar YouTube</button>' +
          '</div>' +
        '</div>';
      } else {
        html += '<div class="home-grid">' + state.songs.map(renderSongCard).join('') + '</div>';
      }
      html += '</section></div>';
      return html;
    }

    function renderLibraryListHtml() {
      var q = state.searchQuery.toLowerCase();
      var filtered = state.songs.filter(function (s) {
        return (s.title || '').toLowerCase().indexOf(q) !== -1 ||
               (s.artist || '').toLowerCase().indexOf(q) !== -1 ||
               (s.album || '').toLowerCase().indexOf(q) !== -1;
      });
      var groups = {};
      filtered.forEach(function (s) {
        var key = (s.id && s.id.indexOf('local_') === 0) ? (s.album || 'Arquivos Soltos') : 'Geral';
        if (!groups[key]) groups[key] = [];
        groups[key].push(s);
      });

      var html = '<div class="lib-table-header"><span style="text-align:center;">#</span><span>Título</span><span>Álbum</span><div style="display:flex;justify-content:flex-end;padding-right:10px;">' + svgIcon('clock', 13, '') + '</div></div>';

      if (filtered.length) {
        Object.keys(groups).forEach(function (gName) {
          var list = groups[gName];
          html += '<div style="padding:11px 20px;background:rgba(255,255,255,0.035);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px;">' +
            '<div style="width:30px;height:30px;border-radius:8px;background:rgba(59,130,246,0.16);color:var(--blue);display:flex;align-items:center;justify-content:center;">' + svgIcon('library', 14, '') + '</div>' +
            '<div><div style="font-size:10px;font-weight:900;color:var(--blue);text-transform:uppercase;">' + (gName === 'Arquivos Soltos' ? 'Individual' : 'Álbum / Pasta') + '</div><div style="font-size:13px;font-weight:700;">' + escapeHtml(gName) + '</div></div>' +
            '<span style="margin-left:auto;font-size:11px;color:var(--text-dim);">' + list.length + ' itens</span>' +
          '</div>';

          list.forEach(function (s, idx) {
            var isCur = state.currentSong && state.currentSong.id === s.id;
            var missing = Boolean(state.missingFiles[s.id]);
            var statusBadge = s.source === 'youtube'
              ? '<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.25);color:#34d399;font-size:10px;font-weight:800;">' + svgIcon('shield', 11, '') + ' Sem Anúncios</span>'
              : missing
              ? '<span style="color:var(--red);font-size:10px;font-weight:800;text-transform:uppercase;">Não encontrado</span>'
              : '<span style="display:inline-flex;align-items:center;gap:4px;color:var(--text-dim);font-size:11px;font-weight:600;"><span style="color:#22c55e;display:inline-flex;">' + svgIcon('check', 12, '') + '</span> Offline</span>';

            html += '<div class="lib-row ' + (isCur ? 'playing' : '') + '" data-play-id="' + escapeHtml(s.id) + '">' +
              '<div style="display:flex;align-items:center;justify-content:center;">' +
                '<span class="lib-idx-num tabular" style="font-size:12px;color:' + (isCur ? 'var(--blue)' : 'var(--text-dim)') + ';">' + (idx + 1) + '</span>' +
                '<span class="lib-idx-play">' + svgIcon('play', 13, '', true) + '</span>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:12px;min-width:0;">' +
                '<div class="lib-cover-wrap">' + coverMarkup(s.coverUrl, s.title, 'w-full h-full', s.type) + '<div class="lib-cover-hover">' + svgIcon(s.type === 'video' ? 'video' : 'music', 15, '') + '</div></div>' +
                '<div style="min-width:0;">' +
                  '<div class="truncate lib-row-title" style="font-size:14px;font-weight:700;color:' + (isCur ? 'var(--blue)' : '#fff') + ';">' + escapeHtml(s.title) + '</div>' +
                  '<div class="truncate" style="font-size:11px;color:var(--text-dim);">' + escapeHtml(s.artist || 'Local') + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="desktop-only truncate" style="font-size:12px;color:var(--text-dim);">' + escapeHtml(s.album || 'Single') + '</div>' +
              '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;" data-stop-row="1">' +
                '<div class="desktop-only" style="margin-right:6px;">' + statusBadge + '</div>' +
                '<button type="button" class="icon-btn-round" style="width:32px;height:32px;color:' + (s.liked ? 'var(--red)' : 'var(--text-dim)') + ';" data-like-id="' + escapeHtml(s.id) + '" title="Curtir">' + svgIcon('heart', 14, '', Boolean(s.liked)) + '</button>' +
                (!missing ? (s.type === 'video' && !isYouTubeSong(s) ? '<button type="button" class="icon-btn-round" style="width:32px;height:32px;" data-video-thumb="' + escapeHtml(s.id) + '" title="Capturar imagem original do vídeo">' + svgIcon('video', 14, '') + '</button>' : s.type !== 'video' ? '<button type="button" class="icon-btn-round" style="width:32px;height:32px;" data-cover-search="' + escapeHtml(s.id) + '" title="Buscar capa">' + svgIcon('search', 14, '') + '</button>' : '') +
                '<button type="button" class="icon-btn-round" style="width:32px;height:32px;" data-cover-upload="' + escapeHtml(s.id) + '" title="Capa personalizada">' + svgIcon('uploadArrow', 14, '') + '</button>' : '') +
                (state.deletingId === s.id
                  ? '<div style="display:flex;align-items:center;gap:6px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.3);border-radius:999px;padding:4px 10px;">' +
                      '<button type="button" data-del-confirm="' + escapeHtml(s.id) + '" style="font-size:11px;font-weight:800;color:var(--red);">Excluir</button>' +
                      '<button type="button" data-del-cancel="1" style="font-size:11px;font-weight:700;color:var(--text-muted);padding-left:6px;border-left:1px solid rgba(255,255,255,0.12);">Sair</button>' +
                    '</div>'
                  : '<button type="button" class="icon-btn-round" style="width:32px;height:32px;" data-del-ask="' + escapeHtml(s.id) + '" title="Excluir">' + svgIcon('trash', 14, '') + '</button>') +
              '</div>' +
            '</div>';
          });
        });
      } else {
        html += '<div style="padding:56px 20px;text-align:center;color:var(--text-dim);">' +
          '<div style="margin-bottom:10px;">' + svgIcon('library', 34, '') + '</div>' +
          '<div style="font-size:16px;font-weight:700;color:#fff;margin-bottom:4px;">' + (state.songs.length ? 'Nenhum resultado para "' + escapeHtml(state.searchQuery) + '"' : 'Sua biblioteca está vazia') + '</div>' +
          '<div style="font-size:13px;">Importe arquivos locais ou vídeos do YouTube para começar.</div>' +
        '</div>';
      }
      return html;
    }

    function refreshLibraryRowStates() {
      var listBox = document.getElementById('lib-list-container');
      if (!listBox) return;
      var curId = state.currentSong ? state.currentSong.id : null;
      listBox.querySelectorAll('.lib-row[data-play-id]').forEach(function (row) {
        var isCur = curId && row.getAttribute('data-play-id') === curId;
        if (isCur) row.classList.add('playing');
        else row.classList.remove('playing');
        var numEl = row.querySelector('.lib-idx-num');
        if (numEl) numEl.style.color = isCur ? 'var(--blue)' : 'var(--text-dim)';
        var titleEl = row.querySelector('.lib-row-title');
        if (titleEl) titleEl.style.color = isCur ? 'var(--blue)' : '#fff';
      });
    }

    function renderLibraryView() {
      var heroCover = (state.currentSong && state.currentSong.coverUrl) || (state.songs[0] && state.songs[0].coverUrl) || '';
      var html = '<div class="lib-container">' +
        '<div class="lib-hero-backdrop">' +
          (heroCover ? coverMarkup(heroCover, '', '') : '<div style="width:100%;height:100%;background:rgba(30,58,138,0.2);"></div>') +
          '<div class="lib-hero-fade"></div>' +
        '</div>' +

        '<header class="lib-hero-header">' +
          '<div class="lib-hero-cover">' + coverMarkup(heroCover, 'Biblioteca', 'w-full h-full') + '</div>' +
          '<div style="flex:1;min-width:220px;text-align:left;">' +
            '<div style="display:inline-block;padding:4px 10px;background:rgba(59,130,246,0.12);border:1px solid rgba(59,130,246,0.25);border-radius:6px;font-size:10px;font-weight:800;color:var(--blue);text-transform:uppercase;letter-spacing:0.14em;margin-bottom:12px;">Sua Biblioteca</div>' +
            '<h1 class="lib-hero-title">Músicas</h1>' +
            '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;font-size:13px;color:var(--text-muted);font-weight:600;">' +
              '<span style="width:22px;height:22px;border-radius:50%;background:rgba(59,130,246,0.2);color:var(--blue);display:inline-flex;align-items:center;justify-content:center;">' + svgIcon('music', 12, '') + '</span>' +
              '<span style="color:#fff;">' + escapeHtml(state.user ? state.user.displayName : 'Local') + '</span>' +
              '<span>•</span>' +
              '<span>' + state.songs.length + ' músicas salvas</span>' +
            '</div>' +
          '</div>' +
        '</header>' +

        '<div style="position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">' +
          '<div style="position:relative;flex:1;min-width:220px;max-width:440px;">' +
            '<span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--text-dim);pointer-events:none;">' + svgIcon('search', 17, '') + '</span>' +
            '<input id="lib-search-input" type="text" class="input-field" style="padding-left:42px;padding-right:36px;" placeholder="Buscar na sua biblioteca..." value="' + escapeHtml(state.searchQuery) + '" />' +
            '<button id="lib-search-clear" type="button" class="' + (state.searchQuery ? '' : 'hidden') + '" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);color:var(--text-dim);">' + svgIcon('x', 15, '') + '</button>' +
          '</div>' +
          '<button id="btn-toggle-backup" type="button" style="height:44px;padding:0 18px;border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid var(--border);display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;">' +
            svgIcon('drive', 16, '') +
            '<span>Backup &amp; Restaurar</span>' +
          '</button>' +
        '</div>';

      if (state.showBackup) {
        html += '<div class="glass-box" style="position:relative;z-index:1;padding:20px;background:linear-gradient(135deg,rgba(37,99,235,0.1),rgba(147,51,234,0.08));">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">' +
            '<div style="max-width:480px;">' +
              '<h3 style="margin:0 0 6px;font-size:16px;font-weight:800;display:flex;align-items:center;gap:8px;">' + svgIcon('drive', 18, '') + ' Backup &amp; Restauração Local</h3>' +
              '<p style="margin:0;font-size:12px;color:var(--text-muted);line-height:1.5;">Exporte suas músicas e capas em um arquivo ZIP para restaurar em outro aparelho ou após reinstalar o APK.</p>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
              '<button id="btn-export-zip" type="button" ' + (state.backupBusy ? 'disabled' : '') + ' style="height:42px;padding:0 18px;border-radius:12px;background:var(--blue-strong);color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;gap:8px;">' + svgIcon('download', 16, '') + '<span>Exportar Músicas (.zip)</span></button>' +
              '<button id="btn-import-zip" type="button" ' + (state.backupBusy ? 'disabled' : '') + ' style="height:42px;padding:0 18px;border-radius:12px;background:rgba(255,255,255,0.08);border:1px solid var(--border);color:#fff;font-size:13px;font-weight:700;display:flex;align-items:center;gap:8px;">' + svgIcon('uploadArrow', 16, '') + '<span>Importar Backup (.zip)</span></button>' +
            '</div>' +
          '</div>' +
          (state.backupBusy ? '<div style="margin-top:14px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:6px;"><span>' + escapeHtml(state.backupStatus) + '</span><span>' + Math.round(state.backupProgress) + '%</span></div>' +
            '<div style="height:4px;background:rgba(255,255,255,0.08);border-radius:999px;overflow:hidden;"><div style="height:100%;background:var(--blue);width:' + state.backupProgress + '%;"></div></div>' +
          '</div>' : '') +
        '</div>';
      }

      html += '<div id="lib-list-container" class="glass-box" style="position:relative;z-index:1;overflow:hidden;">' +
        renderLibraryListHtml() +
      '</div></div>';
      return html;
    }

    function renderDeckHtml(side, ds) {
      var isA = side === 'A';
      var accent = isA ? 'var(--blue)' : 'var(--purple)';
      var btnBg = isA ? 'var(--blue-strong)' : '#9333ea';
      var playBtn = '<button type="button" ' + (!ds.song ? 'disabled' : '') + ' data-deck-toggle="' + side + '" style="flex:1;height:56px;border-radius:16px;background:' + (ds.isPlaying ? '#27272a' : btnBg) + ';color:#fff;font-size:14px;font-weight:900;letter-spacing:0.1em;text-transform:uppercase;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,0.3);">' +
        (ds.isPlaying ? svgIcon('pause', 20, '', true) + '<span>Pause</span>' : svgIcon('play', 20, '', true) + '<span>Play</span>') +
      '</button>';
      var volBadge = '<div style="width:62px;height:56px;border-radius:16px;background:#18181b;border:1px solid var(--border);display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;">' +
        '<span style="font-size:9px;font-weight:800;color:var(--text-dim);">VOL</span>' +
        '<span id="deck-' + side + '-badge-vol" class="tabular" style="font-size:12px;font-weight:800;color:' + accent + ';">' + Math.round(ds.volume * 100) + '%</span>' +
      '</div>';

      return '<div class="deck-card ' + (ds.isPlaying ? (isA ? 'active-a' : 'active-b') : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:10px;font-weight:900;letter-spacing:0.14em;color:' + accent + ';background:' + (isA ? 'rgba(59,130,246,0.1)' : 'rgba(168,85,247,0.1)') + ';border:1px solid ' + (isA ? 'rgba(59,130,246,0.22)' : 'rgba(168,85,247,0.22)') + ';padding:4px 10px;border-radius:999px;text-transform:uppercase;">Deck ' + side + '</span>' +
          '<button type="button" class="icon-btn-round" style="background:rgba(255,255,255,0.06);color:#fff;" data-mixer-pick="' + side + '" title="Selecionar música">' + svgIcon('plus', 18, '') + '</button>' +
        '</div>' +
        (ds.song
          ? '<div style="display:flex;align-items:center;gap:14px;' + (isA ? '' : 'flex-direction:row-reverse;text-align:right;') + '">' +
              '<div class="' + (ds.isPlaying ? 'spin-disc' : '') + '" style="width:82px;height:82px;border-radius:16px;overflow:hidden;border:1px solid var(--border-strong);flex-shrink:0;">' + coverMarkup(ds.song.coverUrl, ds.song.title, 'w-full h-full') + '</div>' +
              '<div style="min-width:0;flex:1;">' +
                '<div class="truncate" style="font-size:18px;font-weight:800;">' + escapeHtml(ds.song.title) + '</div>' +
                '<div class="truncate" style="font-size:13px;color:var(--text-dim);">' + escapeHtml(ds.song.artist) + '</div>' +
                '<div id="deck-' + side + '-time" class="tabular" style="font-size:12px;color:' + accent + ';background:' + (isA ? 'rgba(59,130,246,0.08)' : 'rgba(168,85,247,0.08)') + ';padding:3px 8px;border-radius:6px;display:inline-block;margin-top:6px;">' + formatTime(ds.currentTime) + ' / ' + formatTime(ds.duration) + '</div>' +
              '</div>' +
            '</div>'
          : '<div style="padding:32px 16px;border:2px dashed var(--border);border-radius:16px;text-align:center;color:var(--text-dim);cursor:pointer;" data-mixer-pick="' + side + '">' +
              '<div style="margin-bottom:8px;">' + svgIcon('disc', 34, '') + '</div>' +
              '<div style="font-size:13px;font-weight:600;">Selecione uma música</div>' +
            '</div>') +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:var(--text-dim);text-transform:uppercase;margin-bottom:6px;">' + (isA ? '<span>Navegação</span>' : '<span></span>') + (isA ? '' : '<span>Navegação</span>') + '</div>' +
          '<input id="deck-' + side + '-seek" type="range" min="0" max="' + (ds.duration || 100) + '" step="0.1" value="' + ds.currentTime + '" class="lm-slider" data-deck-seek="' + side + '" />' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">' +
          '<div><div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:var(--text-dim);margin-bottom:6px;"><span>VELOCIDADE (PITCH)</span><span id="deck-' + side + '-pitch-val">' + ds.pitch.toFixed(2) + 'x</span></div>' +
          '<input type="range" min="0.5" max="1.5" step="0.01" value="' + ds.pitch + '" class="lm-slider" data-deck-pitch="' + side + '" /></div>' +
          '<div><div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:var(--text-dim);margin-bottom:6px;"><span>MASTER GAIN</span><span id="deck-' + side + '-vol-val">' + Math.round(ds.volume * 100) + '%</span></div>' +
          '<input id="deck-' + side + '-gain-slider" type="range" min="0" max="1.5" step="0.01" value="' + ds.volume + '" class="lm-slider" data-deck-vol="' + side + '" /></div>' +
        '</div>' +
        '<div style="padding-top:4px;">' +
          '<div style="display:flex;align-items:center;gap:6px;font-size:10px;font-weight:800;color:var(--text-dim);text-transform:uppercase;margin-bottom:10px;' + (isA ? '' : 'flex-direction:row-reverse;') + '">' +
            '<span style="color:' + accent + ';">' + svgIcon('activity', 13, '') + '</span>' +
            '<span>Equalizador de Precisão (Deck ' + side + ')</span>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">' +
            ['Low', 'Mid', 'High'].map(function (b) {
              var val = ds['eq' + b];
              return '<div><div style="display:flex;justify-content:space-between;font-size:9px;font-weight:800;margin-bottom:6px;">' +
                (isA ? '<span id="deck-' + side + '-' + b + '-val">' + val.toFixed(1) + 'dB</span><span style="color:' + accent + ';">' + b.toUpperCase() + '</span>' : '<span style="color:' + accent + ';">' + b.toUpperCase() + '</span><span id="deck-' + side + '-' + b + '-val">' + val.toFixed(1) + 'dB</span>') +
                '</div><input type="range" min="-40" max="12" step="0.5" value="' + val + '" class="lm-slider" data-deck-eq="' + side + ':' + b + '" /></div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;padding-top:8px;">' +
          (isA ? (playBtn + volBadge) : (volBadge + playBtn)) +
        '</div>' +
      '</div>';
    }

    function renderMixerView() {
      return '<div style="display:flex;flex-direction:column;gap:24px;">' +
        '<header style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">' +
          '<div>' +
            '<h1 style="margin:0 0 4px;font-size:28px;font-weight:800;display:flex;align-items:center;gap:10px;"><span style="color:var(--blue);">' + svgIcon('sliders', 26, '') + '</span> Studio de Mixagem</h1>' +
            '<p style="margin:0;font-size:14px;color:var(--text-dim);">Misture suas músicas favoritas e crie novos sets.</p>' +
          '</div>' +
          '<button id="btn-mixer-rec" type="button" ' + (state.mixerSaving ? 'disabled' : '') + ' style="height:46px;padding:0 22px;border-radius:14px;background:' + (state.mixerRecording ? 'var(--red)' : '#27272a') + ';border:1px solid var(--border);color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;gap:8px;">' +
            svgIcon('mic', 17, '') +
            '<span>' + (state.mixerSaving ? 'Salvando...' : state.mixerRecording ? 'Parar Gravação' : 'Gravar Mixagem') + '</span>' +
          '</button>' +
        '</header>' +
        '<div class="mixer-grid">' +
          renderDeckHtml('A', state.deckA) +
          '<div class="glass-box" style="padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:22px;">' +
            '<div style="display:flex;align-items:center;justify-content:center;gap:24px;flex:1;padding:8px 0;">' +
              '<div style="display:flex;flex-direction:column;align-items:center;gap:10px;">' +
                '<span style="font-size:9px;font-weight:900;letter-spacing:0.14em;color:var(--blue);">DECK A</span>' +
                '<div class="mixer-fader-wrap"><input id="center-fader-A" type="range" min="0" max="1" step="0.01" value="' + Math.min(1, state.deckA.volume) + '" class="mixer-vertical" data-deck-vol="A" /></div>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;align-items:center;gap:10px;">' +
                '<span style="font-size:9px;font-weight:900;letter-spacing:0.14em;color:var(--purple);">DECK B</span>' +
                '<div class="mixer-fader-wrap"><input id="center-fader-B" type="range" min="0" max="1" step="0.01" value="' + Math.min(1, state.deckB.volume) + '" class="mixer-vertical purple" data-deck-vol="B" /></div>' +
              '</div>' +
            '</div>' +
            '<div style="width:100%;">' +
              '<div style="display:flex;justify-content:space-between;font-size:9px;font-weight:900;color:var(--text-dim);margin-bottom:8px;"><span>LEFT</span><span>CROSSFADER</span><span>RIGHT</span></div>' +
              '<input id="mixer-crossfader" type="range" min="0" max="1" step="0.01" value="' + state.crossfader + '" class="lm-slider" />' +
            '</div>' +
          '</div>' +
          renderDeckHtml('B', state.deckB) +
        '</div>' +
      '</div>';
    }

    function renderYouTubeView() {
      var html = '<div style="max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:28px;">' +
        '<header>' +
          '<h1 style="margin:0 0 6px;font-size:30px;font-weight:800;">Importar do YouTube</h1>' +
          '<p style="margin:0;font-size:14px;color:var(--text-dim);">Adicione vídeos do YouTube diretamente à sua coleção sem parâmetros de anúncios.</p>' +
        '</header>' +
        '<div class="glass-box" style="padding:24px;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;">' +
            '<div style="position:relative;flex:1;min-width:220px;">' +
              '<span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--red);">' + svgIcon('youtube', 20, '') + '</span>' +
              '<input id="yt-url-input" type="text" class="input-field" style="padding-left:44px;height:52px;background:rgba(0,0,0,0.45);" placeholder="Cole aqui o link do vídeo (ex: https://youtube.com/watch?v=...)" value="' + escapeHtml(state.ytUrl) + '" />' +
            '</div>' +
            '<button id="btn-yt-fetch" type="button" ' + (state.ytLoading ? 'disabled' : '') + ' style="height:52px;padding:0 26px;border-radius:14px;background:#dc2626;color:#fff;font-size:14px;font-weight:800;display:flex;align-items:center;gap:8px;">' +
              svgIcon('search', 18, '') +
              '<span>' + (state.ytLoading ? 'Buscando...' : 'Buscar') + '</span>' +
            '</button>' +
          '</div>';

      if (state.ytMeta) {
        html += '<div style="background:rgba(255,255,255,0.05);border:1px solid var(--border-strong);border-radius:18px;padding:18px;display:flex;flex-wrap:wrap;gap:18px;align-items:center;">' +
          '<img src="' + escapeHtml(state.ytMeta.coverUrl) + '" style="width:180px;aspect-ratio:16/9;object-fit:cover;border-radius:12px;border:1px solid var(--border);" />' +
          '<div style="flex:1;min-width:200px;">' +
            '<div style="font-size:11px;font-weight:800;color:var(--emerald);text-transform:uppercase;margin-bottom:6px;">YouTube · Sem Anúncios / No-Cookie</div>' +
            '<h3 style="margin:0 0 4px;font-size:18px;font-weight:800;">' + escapeHtml(state.ytMeta.title) + '</h3>' +
            '<p style="margin:0 0 12px;font-size:13px;color:var(--text-muted);">' + escapeHtml(state.ytMeta.artist) + '</p>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
              '<button id="btn-yt-save" type="button" style="height:42px;padding:0 20px;border-radius:12px;background:var(--blue-strong);color:#fff;font-size:13px;font-weight:800;">Salvar na Biblioteca</button>' +
              '<button id="btn-yt-cancel" type="button" style="height:42px;padding:0 16px;border-radius:12px;background:rgba(255,255,255,0.08);color:var(--text-muted);font-size:13px;font-weight:700;">Cancelar</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      } else {
        html += '<div style="padding:36px 16px;border:2px dashed var(--border);border-radius:18px;text-align:center;color:var(--text-dim);">' +
          '<div style="margin-bottom:8px;">' + svgIcon('youtube', 38, '') + '</div>' +
          '<div style="font-size:13px;">Insira um link do YouTube acima para importar para a sua coleção.</div>' +
        '</div>';
      }

      html += '</div>' +
        '<div class="yt-info-grid">' +
          '<div class="glass-box" style="padding:22px;"><div style="color:var(--emerald);margin-bottom:10px;">' + svgIcon('shield', 22, '') + '</div><h4 style="margin:0 0 6px;font-size:16px;font-weight:800;">URLs sem Anúncios</h4><p style="margin:0;font-size:13px;color:var(--text-dim);line-height:1.5;">Rastreadores e cookies publicitários são removidos automaticamente usando youtube-nocookie.</p></div>' +
          '<div class="glass-box" style="padding:22px;"><div style="color:var(--blue);margin-bottom:10px;">' + svgIcon('check', 22, '') + '</div><h4 style="margin:0 0 6px;font-size:16px;font-weight:800;">Coleção Unificada</h4><p style="margin:0;font-size:13px;color:var(--text-dim);line-height:1.5;">Vídeos reproduzem integrados na mesma interface dos seus arquivos locais.</p></div>' +
        '</div>' +
      '</div>';
      return html;
    }

    function renderUploadView() {
      var html = '<div style="max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:24px;">' +
        '<header>' +
          '<h1 style="margin:0 0 6px;font-size:30px;font-weight:800;">Biblioteca Local</h1>' +
          '<p style="margin:0;font-size:14px;color:var(--text-dim);">Os arquivos ficam salvos no armazenamento do dispositivo para tocar 100% offline.</p>' +
          (!state.isPremium
            ? '<div style="margin-top:16px;padding:16px;border-radius:18px;background:linear-gradient(90deg,rgba(234,179,8,0.16),rgba(249,115,22,0.14));border:1px solid rgba(234,179,8,0.28);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
                '<div style="display:flex;align-items:center;gap:12px;"><span style="color:var(--yellow);">' + svgIcon('crown', 24, '') + '</span><div><div style="font-size:13px;font-weight:900;text-transform:uppercase;">Obtenha Acesso Total</div><div style="font-size:12px;color:var(--text-muted);">Importe pastas inteiras e vários arquivos de uma só vez.</div></div></div>' +
                '<button id="btn-upload-prem" type="button" style="height:36px;padding:0 16px;border-radius:10px;background:var(--yellow);color:#000;font-size:12px;font-weight:800;">Liberar Agora</button>' +
              '</div>'
            : '') +
        '</header>' +
        '<div class="upload-grid">';

      if (!state.uploadFiles.length) {
        html += '<div id="upload-dropzone" class="glass-box" style="padding:36px 24px;border:2px dashed rgba(255,255,255,0.14);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:310px;">' +
          '<div style="width:68px;height:68px;border-radius:18px;background:rgba(37,99,235,0.18);border:1px solid rgba(59,130,246,0.28);color:var(--blue);display:flex;align-items:center;justify-content:center;margin-bottom:18px;">' + svgIcon('uploadArrow', 30, '') + '</div>' +
          '<h3 style="margin:0 0 6px;font-size:19px;font-weight:800;">Arraste ou Selecione</h3>' +
          '<p style="margin:0 0 22px;font-size:13px;color:var(--text-dim);max-width:240px;">Áudio ou Vídeo (MP3, MP4, WAV, M4A, MKV, OGG, FLAC)</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">' +
            '<div style="position:relative;overflow:hidden;height:46px;padding:0 20px;border-radius:12px;background:var(--blue-strong);color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;cursor:pointer;">' +
              '<span>Selecionar Arquivos</span>' +
              '<input id="input-upload-files" type="file" accept="audio/*,video/*,.mp3,.wav,.ogg,.opus,.m4a,.m4b,.aac,.flac,.wma,.amr,.mp4,.m4v,.mkv,.avi,.webm,.mov,.wmv,.3gp" ' + (state.isPremium ? 'multiple' : '') + ' style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:2;" />' +
            '</div>' +
            '<div style="position:relative;overflow:hidden;height:46px;padding:0 18px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid var(--border-strong);color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;gap:8px;cursor:pointer;">' +
              svgIcon('drive', 16, '') +
              '<span>Pasta</span>' +
              '<input id="input-upload-folder" type="file" webkitdirectory directory multiple style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:2;" />' +
            '</div>' +
          '</div>' +
        '</div>';
      } else {
        html += '<div class="glass-box" style="padding:24px;display:flex;flex-direction:column;gap:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<h3 style="margin:0;font-size:16px;font-weight:800;">Selecionados (' + state.uploadFiles.length + ')</h3>' +
            '<button id="btn-upload-clear" type="button" ' + (state.uploading ? 'disabled' : '') + ' style="font-size:12px;font-weight:700;color:var(--text-muted);">Limpar</button>' +
          '</div>' +
          '<div style="max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">' +
            state.uploadFiles.map(function (f, i) {
              return '<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.05);border:1px solid var(--border);">' +
                '<span class="truncate" style="font-size:13px;">' + escapeHtml(f.name) + '</span>' +
                (!state.uploading ? '<button type="button" data-up-rem="' + i + '" style="color:var(--text-dim);margin-left:8px;">' + svgIcon('x', 15, '') + '</button>' : '') +
              '</div>';
            }).join('') +
          '</div>' +
          (state.uploading ? '<div>' +
            '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:6px;"><span>' + escapeHtml(state.uploadStatus) + '</span><span>' + Math.round(state.uploadProgress) + '%</span></div>' +
            '<div style="height:5px;background:rgba(255,255,255,0.08);border-radius:999px;overflow:hidden;"><div style="height:100%;background:var(--blue);width:' + state.uploadProgress + '%;"></div></div>' +
          '</div>' : '') +
          '<button id="btn-upload-confirm" type="button" ' + (state.uploading ? 'disabled' : '') + ' class="btn-primary-lg">' +
            (state.uploading ? 'Importando...' : 'Confirmar Importação') +
          '</button>' +
        '</div>';
      }

      html += '<div class="glass-box" style="padding:28px;background:linear-gradient(135deg,rgba(37,99,235,0.1),rgba(147,51,234,0.1));display:flex;flex-direction:column;justify-content:center;gap:18px;">' +
        '<h3 style="margin:0;font-size:21px;font-weight:800;">Privacidade e Velocidade</h3>' +
        '<ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--text-muted);">' +
          '<li>Arquivos salvos diretamente no aparelho (IndexedDB).</li>' +
          '<li>Não consome internet após a importação.</li>' +
          '<li>Músicas e vídeos ficam disponíveis 100% offline.</li>' +
          '<li>Compatível com equalizador de 10 bandas e Mixer DJ.</li>' +
        '</ul>' +
        '<div style="padding:14px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid var(--border);font-size:12px;font-style:italic;color:var(--text-dim);">"A música é a linguagem universal da humanidade."</div>' +
      '</div></div></div>';
      return html;
    }

    function renderLikedView() {
      var liked = state.songs.filter(function (s) { return Boolean(s.liked); });
      var html = '<div style="display:flex;flex-direction:column;gap:24px;">' +
        '<header>' +
          '<h1 style="margin:0 0 4px;font-size:28px;font-weight:800;">Músicas Curtidas</h1>' +
          '<p style="margin:0;font-size:14px;color:var(--text-dim);">' + liked.length + ' faixas favoritadas na sua coleção.</p>' +
        '</header>';
      if (!liked.length) {
        html += '<div class="glass-box" style="padding:52px 20px;text-align:center;">' +
          '<div style="width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;color:var(--text-dim);">' + svgIcon('heart', 28, '') + '</div>' +
          '<h3 style="margin:0 0 6px;font-size:18px;font-weight:700;">Nenhuma música curtida ainda</h3>' +
          '<p style="margin:0;font-size:13px;color:var(--text-dim);">Toque no ícone de coração em qualquer faixa no Início ou na Biblioteca.</p>' +
        '</div>';
      } else {
        html += '<div class="home-grid">' + liked.map(renderSongCard).join('') + '</div>';
      }
      html += '</div>';
      return html;
    }

    function renderTabContent() {
      if (!state.user) return;
      var container = document.getElementById('tab-content');
      if (state.activeTab === 'home') container.innerHTML = renderHomeView();
      else if (state.activeTab === 'library') container.innerHTML = renderLibraryView();
      else if (state.activeTab === 'mixer') container.innerHTML = renderMixerView();
      else if (state.activeTab === 'youtube') container.innerHTML = renderYouTubeView();
      else if (state.activeTab === 'upload') container.innerHTML = renderUploadView();
      else if (state.activeTab === 'liked') container.innerHTML = renderLikedView();

      resolveLocalImages(container);
      bindTabEvents(container);
    }

    function hasAttrAncestor(node, attr) {
      while (node && node.nodeType === 1) {
        if (node.getAttribute && node.getAttribute(attr) !== null) return true;
        node = node.parentNode;
      }
      return false;
    }

    function bindRowInteractions(root) {
      root.querySelectorAll('[data-play-id]').forEach(function (el) {
        el.onclick = function (e) {
          if (hasAttrAncestor(e.target, 'data-stop-row') || hasAttrAncestor(e.target, 'data-like-id')) return;
          var s = state.songs.find(function (x) { return x.id === el.getAttribute('data-play-id'); });
          if (s) playSong(s);
        };
      });
      root.querySelectorAll('[data-like-id]').forEach(function (el) {
        el.onclick = function (e) {
          e.stopPropagation();
          toggleLikeSong(el.getAttribute('data-like-id'));
        };
      });
      root.querySelectorAll('[data-video-thumb]').forEach(function (el) {
        el.onclick = function () { captureVideoCoverForSong(el.getAttribute('data-video-thumb')); };
      });
      root.querySelectorAll('[data-cover-search]').forEach(function (el) {
        el.onclick = function () { searchCoverForSong(el.getAttribute('data-cover-search')); };
      });
      root.querySelectorAll('[data-cover-upload]').forEach(function (el) {
        el.onclick = function () {
          state.editingCoverId = el.getAttribute('data-cover-upload');
          document.getElementById('cover-upload-input').click();
        };
      });
      root.querySelectorAll('[data-del-ask]').forEach(function (el) {
        el.onclick = function () { state.deletingId = el.getAttribute('data-del-ask'); renderLibraryListOnly(); };
      });
      root.querySelectorAll('[data-del-cancel]').forEach(function (el) {
        el.onclick = function () { state.deletingId = null; renderLibraryListOnly(); };
      });
      root.querySelectorAll('[data-del-confirm]').forEach(function (el) {
        el.onclick = function () { deleteSong(el.getAttribute('data-del-confirm')); };
      });
    }

    function renderLibraryListOnly() {
      var listBox = document.getElementById('lib-list-container');
      if (!listBox) {
        renderTabContent();
        return;
      }
      listBox.innerHTML = renderLibraryListHtml();
      resolveLocalImages(listBox);
      bindRowInteractions(listBox);
    }

    function bindTabEvents(root) {
      root.querySelectorAll('[data-goto]').forEach(function (el) {
        el.onclick = function () { switchTab(el.getAttribute('data-goto')); };
      });
      bindRowInteractions(root);

      // Library
      var libSearch = document.getElementById('lib-search-input');
      var libClear = document.getElementById('lib-search-clear');
      if (libSearch) {
        libSearch.oninput = function () {
          state.searchQuery = libSearch.value;
          if (libClear) {
            if (state.searchQuery) libClear.classList.remove('hidden');
            else libClear.classList.add('hidden');
          }
          renderLibraryListOnly();
        };
      }
      if (libClear) {
        libClear.onclick = function () {
          state.searchQuery = '';
          if (libSearch) { libSearch.value = ''; libSearch.focus(); }
          libClear.classList.add('hidden');
          renderLibraryListOnly();
        };
      }

      var btnBackup = document.getElementById('btn-toggle-backup');
      if (btnBackup) btnBackup.onclick = function () { state.showBackup = !state.showBackup; renderTabContent(); };
      var btnExp = document.getElementById('btn-export-zip');
      if (btnExp) btnExp.onclick = exportBackupZip;
      var btnImp = document.getElementById('btn-import-zip');
      if (btnImp) btnImp.onclick = function () { document.getElementById('backup-import-input').click(); };

      // Upload
      var dz = document.getElementById('upload-dropzone');
      if (dz) {
        dz.ondragover = function (e) { e.preventDefault(); dz.style.borderColor = 'var(--blue)'; };
        dz.ondragleave = function () { dz.style.borderColor = 'rgba(255,255,255,0.14)'; };
        dz.ondrop = function (e) { e.preventDefault(); queueUploadFiles(e.dataTransfer.files); };
      }
      var inFiles = document.getElementById('input-upload-files');
      if (inFiles) inFiles.onchange = function () {
        var files = inFiles.files ? Array.prototype.slice.call(inFiles.files) : [];
        inFiles.value = '';
        if (files.length) queueUploadFiles(files);
      };
      var inFolder = document.getElementById('input-upload-folder');
      if (inFolder) inFolder.onchange = function () {
        var files = inFolder.files ? Array.prototype.slice.call(inFolder.files) : [];
        inFolder.value = '';
        if (files.length) queueUploadFiles(files);
      };
      var btnUpClr = document.getElementById('btn-upload-clear');
      if (btnUpClr) btnUpClr.onclick = function () { state.uploadFiles = []; renderTabContent(); };
      var btnUpConf = document.getElementById('btn-upload-confirm');
      if (btnUpConf) btnUpConf.onclick = processUpload;
      var btnUpPrem = document.getElementById('btn-upload-prem');
      if (btnUpPrem) btnUpPrem.onclick = function () { document.getElementById('premium-modal').classList.remove('hidden'); };
      root.querySelectorAll('[data-up-rem]').forEach(function (el) {
        el.onclick = function () {
          state.uploadFiles.splice(Number(el.getAttribute('data-up-rem')), 1);
          renderTabContent();
        };
      });

      // YouTube
      var ytIn = document.getElementById('yt-url-input');
      if (ytIn) {
        ytIn.oninput = function () { state.ytUrl = ytIn.value; };
        ytIn.onkeydown = function (e) { if (e.key === 'Enter' && state.ytUrl && !state.ytLoading) fetchYouTubeMeta(); };
      }
      var btnYtFetch = document.getElementById('btn-yt-fetch');
      if (btnYtFetch) btnYtFetch.onclick = fetchYouTubeMeta;
      var btnYtSave = document.getElementById('btn-yt-save');
      if (btnYtSave) btnYtSave.onclick = saveYouTubeMeta;
      var btnYtCancel = document.getElementById('btn-yt-cancel');
      if (btnYtCancel) btnYtCancel.onclick = function () { state.ytMeta = null; renderTabContent(); };

      // Mixer
      var btnRec = document.getElementById('btn-mixer-rec');
      if (btnRec) btnRec.onclick = toggleMixerRecording;
      var cfEl = document.getElementById('mixer-crossfader');
      if (cfEl) cfEl.oninput = function () { state.crossfader = parseFloat(cfEl.value); syncMixerNodes(); };
      root.querySelectorAll('[data-mixer-pick]').forEach(function (el) {
        el.onclick = function () { openMixerPicker(el.getAttribute('data-mixer-pick')); };
      });
      root.querySelectorAll('[data-deck-toggle]').forEach(function (el) {
        el.onclick = function () { toggleMixerDeck(el.getAttribute('data-deck-toggle')); };
      });
      root.querySelectorAll('[data-deck-seek]').forEach(function (el) {
        el.oninput = function () { seekMixerDeck(el.getAttribute('data-deck-seek'), parseFloat(el.value)); };
      });
      root.querySelectorAll('[data-deck-pitch]').forEach(function (el) {
        el.oninput = function () {
          var s = el.getAttribute('data-deck-pitch');
          var ds = s === 'A' ? state.deckA : state.deckB;
          ds.pitch = parseFloat(el.value);
          var lbl = document.getElementById('deck-' + s + '-pitch-val');
          if (lbl) lbl.textContent = ds.pitch.toFixed(2) + 'x';
          syncMixerNodes();
        };
      });
      root.querySelectorAll('[data-deck-vol]').forEach(function (el) {
        el.oninput = function () {
          var s = el.getAttribute('data-deck-vol');
          var ds = s === 'A' ? state.deckA : state.deckB;
          ds.volume = parseFloat(el.value);
          var lbl = document.getElementById('deck-' + s + '-vol-val');
          if (lbl) lbl.textContent = Math.round(ds.volume * 100) + '%';
          var bLbl = document.getElementById('deck-' + s + '-badge-vol');
          if (bLbl) bLbl.textContent = Math.round(ds.volume * 100) + '%';
          var gainEl = document.getElementById('deck-' + s + '-gain-slider');
          if (gainEl && gainEl !== el) gainEl.value = ds.volume;
          var centerEl = document.getElementById('center-fader-' + s);
          if (centerEl && centerEl !== el) centerEl.value = Math.min(1, ds.volume);
          syncMixerNodes();
        };
      });
      root.querySelectorAll('[data-deck-eq]').forEach(function (el) {
        el.oninput = function () {
          var parts = el.getAttribute('data-deck-eq').split(':');
          var s = parts[0], band = parts[1];
          var ds = s === 'A' ? state.deckA : state.deckB;
          ds['eq' + band] = parseFloat(el.value);
          var lbl = document.getElementById('deck-' + s + '-' + band + '-val');
          if (lbl) lbl.textContent = ds['eq' + band].toFixed(1) + 'dB';
          syncMixerNodes();
        };
      });
    }

    /* =========================================================================
     * 14. MODALS (EQ, CAST/TV, MIXER PICKER, PREMIUM, AUTH)
     * ========================================================================= */
    function renderEqModal() {
      var isYt = isYouTubeSong(state.currentSong);
      var isVid = state.currentSong && state.currentSong.type === 'video' && !isYt;
      var tog = document.getElementById('btn-eq-toggle');
      tog.disabled = isYt;
      tog.textContent = state.eqEnabled ? 'Ativado' : 'Desativado';
      tog.style.background = (state.eqEnabled && !isYt) ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)';
      tog.style.color = (state.eqEnabled && !isYt) ? '#34d399' : '#f87171';

      var noteEl = document.getElementById('eq-media-note');
      if (noteEl) {
        if (isYt) {
          noteEl.textContent = 'YouTube (Iframe) · Amp Ativo até 100%';
          noteEl.style.color = '#fbbf24';
        } else if (isVid) {
          noteEl.textContent = 'Vídeo Local · 10 Bandas + Amp (+24dB) Ativos';
          noteEl.style.color = '#34d399';
        } else {
          noteEl.textContent = '10 Bandas · Amplificador Ativo (Áudio & Vídeo até +24dB)';
          noteEl.style.color = 'var(--text-dim)';
        }
      }
      var ytNotice = document.getElementById('eq-youtube-notice');
      if (ytNotice) {
        ytNotice.classList.toggle('hidden', !isYt);
      }

      var preEl = document.getElementById('eq-preamp-slider');
      preEl.value = state.preamp;
      preEl.disabled = false;
      document.getElementById('eq-preamp-val').textContent = (state.preamp > 0 ? '+' : '') + state.preamp;

      var wrap = document.getElementById('eq-bands-container');
      wrap.innerHTML = EQ_FREQS.map(function (f, idx) {
        var label = f >= 1000 ? (f / 1000) + 'k' : String(f);
        var val = state.eqGains[idx];
        return '<div style="display:flex;flex-direction:column;align-items:center;min-width:34px;">' +
          '<span style="font-size:10px;font-weight:800;color:var(--text-dim);margin-bottom:6px;">' + label + '</span>' +
          '<div class="eq-slider-wrap"><input type="range" min="-12" max="18" step="0.5" value="' + val + '" ' + ((state.eqEnabled && !isYt) ? '' : 'disabled') + ' class="eq-vertical" data-eq-idx="' + idx + '" /></div>' +
          '<span id="eq-val-' + idx + '" class="tabular" style="font-size:10px;color:' + (val > 0 ? 'var(--blue)' : 'var(--text-dim)') + ';margin-top:6px;">' + (val > 0 ? '+' : '') + val.toFixed(1) + '</span>' +
        '</div>';
      }).join('');

      wrap.querySelectorAll('[data-eq-idx]').forEach(function (inp) {
        inp.oninput = function () {
          initPlayerAudio();
          resumeAudioContexts();
          var idx = Number(inp.getAttribute('data-eq-idx'));
          state.eqGains[idx] = parseFloat(inp.value);
          var lbl = document.getElementById('eq-val-' + idx);
          lbl.textContent = (state.eqGains[idx] > 0 ? '+' : '') + state.eqGains[idx].toFixed(1);
          lbl.style.color = state.eqGains[idx] > 0 ? 'var(--blue)' : 'var(--text-dim)';
          applyEqParams();
        };
      });
    }

    function openCastModal() {
      var song = state.currentSong;
      var body = document.getElementById('cast-modal-body');
      var canRemote = typeof mediaEl.remote !== 'undefined';
      var canAirPlay = typeof mediaEl.webkitShowPlaybackTargetPicker === 'function';
      var canPip = Boolean(document.pictureInPictureEnabled && !isYouTubeSong(song));
      var ytId = song && isYouTubeSong(song) ? extractYouTubeId(song.audioUrl || song.videoId || '') : null;

      var html = '';
      if (song) {
        html += '<div style="padding:12px;border-radius:16px;background:rgba(255,255,255,0.05);border:1px solid var(--border);display:flex;align-items:center;gap:12px;">' +
          '<div style="width:52px;height:52px;border-radius:12px;overflow:hidden;flex-shrink:0;">' + coverMarkup(song.coverUrl, song.title, 'w-full h-full') + '</div>' +
          '<div style="min-width:0;flex:1;"><div style="font-size:10px;font-weight:800;color:var(--blue);text-transform:uppercase;">Mídia Pronta para Transmissão</div><div class="truncate" style="font-size:14px;font-weight:700;">' + escapeHtml(song.title) + '</div><div class="truncate" style="font-size:12px;color:var(--text-muted);">' + escapeHtml(song.artist) + '</div></div>' +
        '</div>';
      }

      if (state.castState === 'connected') {
        html += '<div style="padding:16px;border-radius:16px;background:rgba(6,78,59,0.45);border:1px solid rgba(16,185,129,0.4);display:flex;flex-direction:column;gap:10px;">' +
          '<div style="color:#34d399;font-size:13px;font-weight:800;">Transmitindo em: ' + escapeHtml(state.castDevice || 'Smart TV') + '</div>' +
          '<button id="cast-disconnect-btn" type="button" class="btn-secondary-lg" style="border-color:rgba(239,68,68,0.35);color:#f87171;">Desconectar da TV</button>' +
        '</div>';
      } else if (canRemote || canAirPlay) {
        html += '<div style="padding:16px;border-radius:16px;background:rgba(30,58,138,0.22);border:1px solid rgba(59,130,246,0.35);display:flex;flex-direction:column;gap:12px;">' +
          '<div style="font-size:13px;font-weight:800;color:#fff;">Detectar &amp; Transmitir</div>' +
          '<div style="font-size:12px;color:var(--text-muted);line-height:1.45;">Localiza aparelhos Chromecast, Android TV, Samsung Smart TV, LG webOS e Apple TV na mesma rede Wi-Fi.</div>' +
          '<button id="cast-remote-btn" type="button" class="btn-primary-lg">' + svgIcon('cast', 18, '') + '<span>Buscar Dispositivos &amp; Transmitir</span></button>' +
        '</div>';
      }

      html += '<div style="display:grid;grid-template-columns:1fr;gap:10px;">';
      if (canPip) {
        html += '<button id="cast-pip-btn" type="button" class="btn-secondary-lg">' + svgIcon('pip', 18, '') + '<span>Janela Flutuante (Picture-in-Picture)</span></button>';
      }
      if (ytId) {
        html += '<a href="https://www.youtube.com/watch?v=' + ytId + '" target="_blank" rel="noopener noreferrer" class="btn-secondary-lg" style="text-decoration:none;">' + svgIcon('tv', 18, '') + '<span>YouTube na TV / Parear</span>' + svgIcon('externalLink', 14, '') + '</a>';
      }
      html += '</div>';

      html += '<div style="padding:14px;border-radius:16px;background:rgba(255,255,255,0.03);border:1px solid var(--border);font-size:12px;color:var(--text-muted);line-height:1.5;">' +
        '<strong>Dicas para detectar sua TV:</strong><br/>• Certifique-se de que a TV e este aparelho estão na mesma rede Wi-Fi.<br/>• Em Android APKs, vídeos locais também funcionam via espelhamento do sistema (Smart View / Transmitir Tela).' +
      '</div>';

      body.innerHTML = html;
      resolveLocalImages(body);

      var dBtn = document.getElementById('cast-disconnect-btn');
      if (dBtn) dBtn.onclick = function () {
        state.castState = 'disconnected';
        state.castDevice = null;
        document.getElementById('cast-modal').classList.add('hidden');
        updatePlayerUI();
      };
      var rBtn = document.getElementById('cast-remote-btn');
      if (rBtn) rBtn.onclick = function () {
        if (mediaEl.remote && mediaEl.remote.prompt) {
          mediaEl.remote.prompt().catch(function () {
            showToast('Use Transmitir / Smart View do seu aparelho para este arquivo local.', 'info');
          });
        } else if (typeof mediaEl.webkitShowPlaybackTargetPicker === 'function') {
          mediaEl.webkitShowPlaybackTargetPicker();
        }
      };
      var pBtn = document.getElementById('cast-pip-btn');
      if (pBtn) pBtn.onclick = function () { togglePip(); };

      document.getElementById('cast-modal').classList.remove('hidden');
    }

    async function togglePip() {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else if (document.pictureInPictureEnabled && !isYouTubeSong(state.currentSong)) {
          await mediaEl.requestPictureInPicture();
        } else {
          showToast('Picture-in-Picture indisponível para este vídeo.', 'info');
        }
      } catch (e) {
        showToast('Picture-in-Picture não suportado neste aparelho.', 'info');
      }
    }

    function toggleVideoFullscreen() {
      var box = document.getElementById('video-floating');
      if (box.classList.contains('video-fullscreen-fallback')) {
        box.classList.remove('video-fullscreen-fallback');
        if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
        return;
      }
      if (box.requestFullscreen) {
        box.requestFullscreen().catch(function () {
          box.classList.add('video-fullscreen-fallback');
        });
      } else {
        box.classList.add('video-fullscreen-fallback');
      }
    }

    function openMixerPicker(side) {
      state.mixerSide = side;
      document.getElementById('mixer-modal-title').textContent = 'Selecionar para Deck ' + side;
      var locals = state.songs.filter(function (s) { return s.source === 'local'; });
      var listEl = document.getElementById('mixer-modal-list');
      if (!locals.length) {
        listEl.innerHTML = '<div style="padding:32px;text-align:center;color:var(--text-dim);">Nenhuma faixa local encontrada. Faça upload na aba Upload primeiro.</div>';
      } else {
        listEl.innerHTML = locals.map(function (s) {
          return '<button type="button" data-pick-id="' + escapeHtml(s.id) + '" style="display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;background:rgba(255,255,255,0.04);text-align:left;width:100%;">' +
            '<div style="width:44px;height:44px;border-radius:10px;overflow:hidden;flex-shrink:0;">' + coverMarkup(s.coverUrl, s.title, 'w-full h-full') + '</div>' +
            '<div style="min-width:0;flex:1;"><div class="truncate" style="font-size:14px;font-weight:700;">' + escapeHtml(s.title) + '</div><div class="truncate" style="font-size:12px;color:var(--text-dim);">' + escapeHtml(s.artist) + '</div></div>' +
            '<span style="font-size:10px;font-weight:800;color:var(--blue);padding:4px 8px;border-radius:6px;background:rgba(59,130,246,0.14);">CARREGAR</span>' +
          '</button>';
        }).join('');
        resolveLocalImages(listEl);
        listEl.querySelectorAll('[data-pick-id]').forEach(function (b) {
          b.onclick = function () {
            var s = state.songs.find(function (x) { return x.id === b.getAttribute('data-pick-id'); });
            if (s) loadSongToDeck(s, state.mixerSide);
          };
        });
      }
      document.getElementById('mixer-modal').classList.remove('hidden');
    }

    /* =========================================================================
     * 15. INITIALIZATION & GLOBAL EVENT BINDINGS
     * ========================================================================= */
    function initIcons() {
      document.getElementById('auth-brand-icon').innerHTML = svgIcon('music', 38, '');
      document.getElementById('auth-offline-svg').innerHTML = svgIcon('wifiOff', 16, '');
      document.getElementById('auth-drive-icon').innerHTML = svgIcon('drive', 18, '');
      document.getElementById('auth-shield-icon').innerHTML = svgIcon('shield', 14, '');
      document.getElementById('mob-brand-icon').innerHTML = svgIcon('music', 18, '');
      document.getElementById('mob-btn-liked').innerHTML = svgIcon('heart', 18, '');
      document.getElementById('mob-btn-premium').innerHTML = svgIcon('crown', 18, '');
      document.getElementById('mob-btn-logout').innerHTML = svgIcon('logout', 18, '');
      document.getElementById('side-brand-icon').innerHTML = svgIcon('music', 22, '');
      document.getElementById('side-crown-icon').innerHTML = svgIcon('crown', 14, '');
      document.getElementById('side-user-icon').innerHTML = svgIcon('music', 16, '');
      document.getElementById('side-logout-icon').innerHTML = svgIcon('logout', 18, '');

      document.getElementById('btn-vis-fullscreen').innerHTML = svgIcon('maximize', 15, '');
      document.getElementById('btn-fs-vis-close').innerHTML = svgIcon('x', 20, '');
      document.getElementById('btn-toggle-video').innerHTML = svgIcon('monitor', 16, '');
      document.getElementById('btn-open-cast').innerHTML = svgIcon('cast', 16, '');
      document.getElementById('btn-video-fs-bar').innerHTML = svgIcon('maximize', 16, '');
      document.getElementById('btn-shuffle').innerHTML = svgIcon('shuffle', 16, '');
      document.getElementById('btn-prev').innerHTML = svgIcon('prev', 18, '', true);
      document.getElementById('btn-next').innerHTML = svgIcon('next', 18, '', true);
      document.getElementById('btn-repeat').innerHTML = svgIcon('repeat', 16, '');
      document.getElementById('btn-eq-open').innerHTML = svgIcon('eq', 18, '');
      document.getElementById('fs-btn-prev').innerHTML = svgIcon('prev', 24, '', true);
      document.getElementById('fs-btn-next').innerHTML = svgIcon('next', 24, '', true);
      document.getElementById('vbtn-cast').innerHTML = svgIcon('cast', 16, '');
      document.getElementById('vbtn-pip').innerHTML = svgIcon('pip', 16, '');
      document.getElementById('vbtn-fs').innerHTML = svgIcon('maximize', 16, '');
      document.getElementById('vbtn-close').innerHTML = svgIcon('x', 16, '');
      document.getElementById('eq-title-icon').innerHTML = svgIcon('eq', 18, '');
      document.getElementById('btn-eq-close').innerHTML = svgIcon('x', 18, '');
      document.getElementById('cast-header-icon').innerHTML = svgIcon('cast', 20, '');
      document.getElementById('btn-cast-close').innerHTML = svgIcon('x', 18, '');
      document.getElementById('btn-prem-close').innerHTML = svgIcon('x', 18, '');
      document.getElementById('prem-crown-lg').innerHTML = svgIcon('crown', 34, '');
      document.getElementById('btn-mixer-modal-close').innerHTML = svgIcon('x', 18, '');

      // Visualizer style buttons
      var visOpts = [
        { id: 'spectrum', icon: 'activity', title: 'Espectro' },
        { id: 'lightning', icon: 'zap', title: 'Raio' },
        { id: 'wave', icon: 'waves', title: 'Onda' },
        { id: 'circles', icon: 'circle', title: 'Círculos' },
        { id: 'bars', icon: 'bars', title: 'Barras' },
        { id: 'particles', icon: 'layers', title: 'Partículas' }
      ];
      function renderVisBtns() {
        document.getElementById('vis-style-mini').innerHTML = visOpts.slice(0, 4).map(function (v) {
          return '<button type="button" data-vis-id="' + v.id + '" style="width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:' + (state.visStyle === v.id ? 'var(--blue)' : 'var(--text-dim)') + ';" title="' + v.title + '">' + svgIcon(v.icon, 13, '') + '</button>';
        }).join('');
        document.getElementById('fs-vis-styles').innerHTML = visOpts.map(function (v) {
          return '<button type="button" data-vis-id="' + v.id + '" style="width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:' + (state.visStyle === v.id ? 'var(--blue)' : 'transparent') + ';color:' + (state.visStyle === v.id ? '#fff' : 'var(--text-muted)') + ';" title="' + v.title + '">' + svgIcon(v.icon, 16, '') + '</button>';
        }).join('');
        document.querySelectorAll('[data-vis-id]').forEach(function (b) {
          b.onclick = function () { state.visStyle = b.getAttribute('data-vis-id'); renderVisBtns(); };
        });
      }
      renderVisBtns();
    }

    function updateOnlineState() {
      var online = navigator.onLine !== false;
      var banner = document.getElementById('offline-banner');
      var authOff = document.getElementById('auth-offline-notice');
      if (online) {
        banner.classList.add('hidden');
        authOff.classList.add('hidden');
      } else {
        banner.classList.remove('hidden');
        authOff.classList.remove('hidden');
      }
    }

    function enterApp(name) {
      var cleanName = (name || '').trim() || 'Modo Offline (Local)';
      lsSet('lm_offline_user', '1');
      lsSet('lm_user_name', cleanName);
      state.user = { displayName: cleanName };
      document.getElementById('auth-screen').classList.add('hidden');
      document.getElementById('app-shell').classList.remove('hidden');
      renderNavigation();
      loadSongs();
      startVisualizerLoop();
    }

    function logoutApp() {
      lsSet('lm_offline_user', '');
      playSeq++;
      clearYtListenTimer();
      try {
        mediaEl.pause();
        mediaEl.removeAttribute('src');
        mediaEl.load();
      } catch (e) {}
      var ytHost = document.getElementById('yt-iframe-host');
      if (ytHost) {
        ytHost.innerHTML = '';
        ytHost.classList.add('hidden');
      }
      ['A', 'B'].forEach(function (side) {
        var dr = deckRefs[side];
        var ds = side === 'A' ? state.deckA : state.deckB;
        if (dr && dr.source) {
          try { dr.source.onended = null; dr.source.stop(); } catch (e) {}
          dr.source = null;
        }
        ds.isPlaying = false;
      });
      state.user = null;
      state.currentSong = null;
      state.isPlaying = false;
      state.showVideo = false;
      state.isFsVis = false;
      ['player-wrapper', 'fs-vis-modal', 'eq-modal', 'cast-modal', 'premium-modal', 'mixer-modal'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
      var vf = document.getElementById('video-floating');
      if (vf) {
        vf.classList.add('video-hidden');
        vf.classList.remove('video-fullscreen-fallback');
      }
      document.getElementById('app-shell').classList.add('hidden');
      document.getElementById('auth-screen').classList.remove('hidden');
    }

    // Bind global UI events
    document.getElementById('btn-auth-google').onclick = function () {
      var nm = document.getElementById('auth-name-input').value.trim();
      showToast('Entrando com perfil local neste dispositivo/APK.', 'info');
      enterApp(nm || 'Usuário ListenMusic');
    };
    document.getElementById('btn-auth-offline').onclick = function () {
      enterApp(document.getElementById('auth-name-input').value);
    };
    document.getElementById('btn-terms').onclick = function () {
      showToast('Seus arquivos e playlists ficam armazenados apenas no seu dispositivo.', 'info');
    };
    document.getElementById('btn-privacy').onclick = function () {
      showToast('Privacidade 100% local: nenhum dado é enviado a servidores externos.', 'info');
    };
    document.getElementById('btn-side-logout').onclick = logoutApp;
    document.getElementById('mob-btn-logout').onclick = logoutApp;
    document.getElementById('mob-btn-liked').onclick = function () { switchTab('liked'); };
    document.getElementById('mob-btn-premium').onclick = function () { document.getElementById('premium-modal').classList.remove('hidden'); };
    document.getElementById('btn-side-premium').onclick = function () { document.getElementById('premium-modal').classList.remove('hidden'); };
    document.getElementById('btn-prem-close').onclick = function () { document.getElementById('premium-modal').classList.add('hidden'); };
    document.getElementById('btn-prem-activate').onclick = function () {
      state.isPremium = true;
      lsSet('lm_is_premium', 'true');
      document.getElementById('premium-modal').classList.add('hidden');
      showToast('Acesso Total ativado com sucesso!', 'success');
      renderNavigation();
      renderTabContent();
    };

    // Player controls
    document.getElementById('player-song-info').onclick = togglePlayPause;
    document.getElementById('btn-play-pause').onclick = togglePlayPause;
    document.getElementById('fs-btn-play').onclick = togglePlayPause;
    document.getElementById('btn-next').onclick = playNext;
    document.getElementById('fs-btn-next').onclick = playNext;
    document.getElementById('btn-prev').onclick = playPrev;
    document.getElementById('fs-btn-prev').onclick = playPrev;
    document.getElementById('btn-shuffle').onclick = function () { state.shuffle = !state.shuffle; updatePlayerUI(); };
    document.getElementById('btn-repeat').onclick = function () { state.repeat = !state.repeat; updatePlayerUI(); };
    document.getElementById('btn-mute').onclick = function () { state.isMuted = !state.isMuted; applyVolume(); updatePlayerUI(); };
    document.getElementById('btn-mob-mute').onclick = function () { state.isMuted = !state.isMuted; applyVolume(); updatePlayerUI(); };
    document.getElementById('volume-slider').oninput = function (e) {
      state.volume = parseFloat(e.target.value);
      state.isMuted = state.volume === 0;
      applyVolume();
      updatePlayerUI();
    };
    document.getElementById('mob-volume-slider').oninput = function (e) {
      state.volume = parseFloat(e.target.value);
      state.isMuted = state.volume === 0;
      applyVolume();
      document.getElementById('volume-slider').value = state.volume;
      updatePlayerUI();
    };

    function bindSeek(inp) {
      inp.oninput = function () {
        state.isSeeking = true;
        state.played = parseFloat(inp.value);
        updateProgressUI();
      };
      inp.onchange = function () {
        var t = parseFloat(inp.value) * (state.duration || 0);
        if (isYouTubeSong(state.currentSong)) {
          var iframe = document.getElementById('yt-embed-iframe');
          if (iframe && iframe.contentWindow && isFinite(t)) {
            iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [t, true] }), '*');
          }
        } else if (isFinite(t) && state.duration > 0) {
          mediaEl.currentTime = t;
        }
        state.isSeeking = false;
      };
    }
    bindSeek(document.getElementById('top-seek-slider'));
    bindSeek(document.getElementById('desktop-seek-slider'));

    document.getElementById('btn-toggle-video').onclick = function () { state.showVideo = !state.showVideo; updatePlayerUI(); };
    document.getElementById('vbtn-close').onclick = function () { state.showVideo = false; updatePlayerUI(); };
    document.getElementById('btn-open-cast').onclick = openCastModal;
    document.getElementById('vbtn-cast').onclick = openCastModal;
    document.getElementById('btn-video-cast-stop').onclick = function () {
      state.castState = 'disconnected';
      state.castDevice = null;
      updatePlayerUI();
    };
    document.getElementById('btn-cast-close').onclick = function () { document.getElementById('cast-modal').classList.add('hidden'); };
    document.getElementById('btn-cast-done').onclick = function () { document.getElementById('cast-modal').classList.add('hidden'); };
    document.getElementById('vbtn-pip').onclick = togglePip;
    document.getElementById('vbtn-fs').onclick = toggleVideoFullscreen;
    document.getElementById('btn-video-fs-bar').onclick = toggleVideoFullscreen;
    mediaEl.onclick = togglePlayPause;
    mediaEl.ondblclick = toggleVideoFullscreen;

    // Equalizer modal
    document.getElementById('btn-eq-open').onclick = function () {
      initPlayerAudio();
      resumeAudioContexts();
      renderEqModal();
      document.getElementById('eq-modal').classList.remove('hidden');
    };
    document.getElementById('btn-eq-close').onclick = function () { document.getElementById('eq-modal').classList.add('hidden'); };
    document.getElementById('btn-eq-toggle').onclick = function () {
      if (isYouTubeSong(state.currentSong)) return;
      initPlayerAudio();
      resumeAudioContexts();
      state.eqEnabled = !state.eqEnabled;
      applyEqParams();
      renderEqModal();
      updatePlayerUI();
    };
    document.getElementById('eq-preamp-slider').oninput = function (e) {
      initPlayerAudio();
      resumeAudioContexts();
      state.preamp = parseFloat(e.target.value);
      document.getElementById('eq-preamp-val').textContent = (state.preamp > 0 ? '+' : '') + state.preamp;
      applyEqParams();
    };
    document.getElementById('btn-eq-reset').onclick = function () {
      initPlayerAudio();
      resumeAudioContexts();
      state.eqGains = [0,0,0,0,0,0,0,0,0,0];
      state.preamp = 0;
      applyEqParams();
      renderEqModal();
    };
    document.getElementById('btn-eq-vboost').onclick = function () {
      if (isYouTubeSong(state.currentSong)) return;
      initPlayerAudio();
      resumeAudioContexts();
      state.eqEnabled = true;
      state.eqGains = [8,6,4,0,-2,-1,2,5,7,9];
      applyEqParams();
      renderEqModal();
      updatePlayerUI();
    };
    document.getElementById('btn-eq-bass').onclick = function () {
      if (isYouTubeSong(state.currentSong)) return;
      initPlayerAudio();
      resumeAudioContexts();
      state.eqEnabled = true;
      state.eqGains = [12,10,5,0,0,0,0,0,0,0];
      applyEqParams();
      renderEqModal();
      updatePlayerUI();
    };

    // Fullscreen visualizer
    document.getElementById('btn-vis-fullscreen').onclick = function () {
      state.isFsVis = true;
      document.getElementById('fs-vis-modal').classList.remove('hidden');
    };
    document.getElementById('btn-fs-vis-close').onclick = function () {
      state.isFsVis = false;
      document.getElementById('fs-vis-modal').classList.add('hidden');
    };

    // Mixer modal close
    document.getElementById('btn-mixer-modal-close').onclick = function () {
      document.getElementById('mixer-modal').classList.add('hidden');
    };

    // Cover & Backup file inputs
    document.getElementById('cover-upload-input').onchange = async function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file || !state.editingCoverId) return;
      var song = state.songs.find(function (s) { return s.id === state.editingCoverId; });
      if (!song) return;
      try {
        var imgId = 'cover_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
        await idbPut(STORE_FILES, file, imgId);
        song.coverUrl = 'local://' + imgId;
        await idbPut(STORE_META, song);
        state.editingCoverId = null;
        showToast('Capa personalizada salva!', 'success');
        await loadSongs();
      } catch (err) {
        showToast('Erro ao salvar capa personalizada.', 'error');
      }
    };

    document.getElementById('backup-import-input').onchange = function (e) {
      var file = e.target.files && e.target.files[0];
      if (file) importBackupFile(file);
      e.target.value = '';
    };

    // Start app & unlock mobile WebAudio on first user gesture
    window.addEventListener('touchstart', resumeAudioContexts, { passive: true });
    window.addEventListener('click', resumeAudioContexts);
    window.addEventListener('online', updateOnlineState);
    window.addEventListener('offline', updateOnlineState);
    initIcons();
    updateOnlineState();

    if (state.user) {
      enterApp(state.user.displayName);
    } else {
      document.getElementById('auth-screen').classList.remove('hidden');
    }
  })();
  <\/script>
</body>
</html>
`;function bp(){try{if(!Jd||Jd.indexOf("<!DOCTYPE html>")===-1)throw new Error("Conteúdo HTML inválido");let n=Jd;try{const c=window.location.protocol,l=window.location.hostname||"",d=l.includes("ais-dev")||l.endsWith(".scf.usercontent.goog");if((c==="http:"||c==="https:")&&!d){const p=new URL("./yt-embed.html",window.location.href).href;n=n.replace("var APP_YT_BRIDGE_URL = '';",`var APP_YT_BRIDGE_URL = ${JSON.stringify(p)};`)}}catch{}const r=new Blob([n],{type:"text/html;charset=utf-8"}),i=URL.createObjectURL(r),s=document.createElement("a");s.href=i,s.download="ListenMusic-APK.html",s.rel="noopener",s.style.display="none",document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(i),1e4),qe.success("Arquivo ListenMusic-APK.html baixado com sucesso!")}catch(n){console.error("Erro ao gerar ListenMusic-APK.html:",n),qe.error("Não foi possível baixar o arquivo HTML.")}}function qS(){const{loginWithGoogle:n,continueAsGuest:r}=ar(),[i,s]=M.useState(!1),[c,l]=M.useState(typeof navigator<"u"?navigator.onLine:!0);M.useEffect(()=>{const p=()=>l(!0),g=()=>l(!1);return window.addEventListener("online",p),window.addEventListener("offline",g),()=>{window.removeEventListener("online",p),window.removeEventListener("offline",g)}},[]);const d=async()=>{if(!c){qe.info("Você está offline. Entrando automaticamente no Modo Offline."),r();return}s(!0);try{await n()}catch(p){console.error("Login error:",p),p.code==="auth/popup-blocked"?qe.error("O popup de login foi bloqueado pelo seu navegador. Por favor, permita popups para este site."):qe.error("Erro ao entrar com Google. Tente novamente ou use o Modo Offline.")}finally{s(!1)}};return f.jsxs("div",{className:"flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white p-6 overflow-hidden relative",children:[f.jsxs("div",{className:"absolute inset-0 pointer-events-none overflow-hidden z-0",children:[f.jsx("div",{className:"absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full"}),f.jsx("div",{className:"absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full"})]}),f.jsxs(Sn.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},className:"flex flex-col items-center space-y-8 max-w-md w-full z-10 bg-white/5 backdrop-blur-2xl p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl",children:[f.jsxs("div",{className:"flex flex-col items-center space-y-4",children:[f.jsx("div",{className:"w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-600/20",children:f.jsx(Mn,{className:"w-10 h-10 text-white"})}),f.jsx("h1",{className:"text-4xl font-black tracking-tighter text-white",children:"ListenMusic"})]}),f.jsxs("div",{className:"text-center space-y-2",children:[f.jsx("h2",{className:"text-2xl font-bold text-white tracking-tight",children:"Sua música, seu jeito."}),f.jsx("p",{className:"text-zinc-400 text-sm leading-relaxed",children:"Acesse suas faixas favoritas, faça uploads locais e reproduza 100% offline no seu dispositivo."})]}),!c&&f.jsxs("div",{className:"w-full p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center gap-3 text-amber-300 text-xs font-semibold",children:[f.jsx(r2,{className:"w-4 h-4 shrink-0 text-amber-400"}),f.jsx("span",{children:"Sem internet detectada. Use o Modo Offline para ouvir suas músicas salvas."})]}),f.jsxs("div",{className:"w-full space-y-3",children:[f.jsx(Xe,{onClick:d,disabled:i,className:"w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-2xl text-base transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center space-x-3 h-auto",children:i?f.jsx(aa,{className:"w-5 h-5 animate-spin"}):f.jsxs(f.Fragment,{children:[f.jsx("img",{src:"https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg",className:"w-5 h-5 bg-white rounded-full p-0.5",alt:""}),f.jsx("span",{children:"Entrar com Google"})]})}),f.jsxs(Xe,{onClick:r,variant:"outline",className:"w-full bg-white/5 hover:bg-white/10 border-white/15 text-white font-bold py-5 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2.5 h-auto active:scale-98",children:[f.jsx(ec,{className:"w-4 h-4 text-emerald-400"}),f.jsx("span",{children:"Usar Modo Offline (Sem Login)"})]}),f.jsxs("button",{type:"button",onClick:bp,className:"w-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold py-3.5 px-4 rounded-2xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer",children:[f.jsx(ip,{className:"w-4 h-4 text-blue-400"}),f.jsx("span",{children:"Baixar HTML Completo para APK"})]}),f.jsxs("div",{className:"flex items-center justify-center space-x-2 text-zinc-500 pt-2",children:[f.jsx(Zr,{className:"w-3.5 h-3.5"}),f.jsx("span",{className:"text-[10px] font-bold uppercase tracking-widest",children:"Armazenamento 100% Local no Navegador"})]})]}),f.jsxs("p",{className:"text-[10px] text-zinc-600 text-center font-medium max-w-[240px] leading-relaxed",children:["Ao entrar, você concorda com nossos ",f.jsx("span",{className:"text-zinc-400 hover:text-blue-400 cursor-pointer transition-colors",children:"Termos de Uso"})," e ",f.jsx("span",{className:"text-zinc-400 hover:text-blue-400 cursor-pointer transition-colors",children:"Políticas de Privacidade"}),"."]})]}),f.jsx("div",{className:"absolute bottom-10 text-zinc-700 text-[10px] font-bold uppercase tracking-[0.3em]",children:"ListenMusic © 2026"})]})}function Et(...n){return vx(hp(n))}function bx({isOpen:n,onClose:r}){const{updatePremiumStatus:i}=ar(),[s,c]=M.useState(!1),l=async()=>{window.open("https://mpago.la/1brXcKy","_blank"),qe.success("Link de contribuição aberto! Agradecemos seu apoio.")},d=async()=>{c(!0),qe.info("Validando sua solicitação..."),await new Promise(p=>setTimeout(p,2e3));try{await i(!0),qe.success("Acesso Total ativado com sucesso! Aproveite."),r()}catch{qe.error("Erro ao ativar acesso. Tente novamente.")}finally{c(!1)}};return f.jsx(gs,{children:n&&f.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4",children:[f.jsx(Sn.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"absolute inset-0 bg-black/90 backdrop-blur-md",onClick:r}),f.jsxs(Sn.div,{initial:{opacity:0,scale:.9,y:20},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.9,y:20},className:"relative w-full max-w-lg bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl",children:[f.jsx("div",{className:"absolute top-4 right-4 z-10",children:f.jsx("button",{onClick:r,className:"p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors",children:f.jsx(Ti,{className:"w-5 h-5 text-white"})})}),f.jsxs("div",{className:"p-6 md:p-10",children:[f.jsx("div",{className:"flex justify-center mb-6",children:f.jsx("div",{className:"w-20 h-20 bg-yellow-500/20 rounded-2xl flex items-center justify-center border border-yellow-500/20 shadow-[0_0_30px_rgba(234,179,8,0.2)]",children:f.jsx(os,{className:"w-10 h-10 text-yellow-500"})})}),f.jsxs("div",{className:"text-center mb-8",children:[f.jsx("h2",{className:"text-3xl font-black text-white mb-2 tracking-tighter uppercase",children:"Acesso Total"}),f.jsx("p",{className:"text-zinc-400 text-sm",children:"Libere todo o potencial do aplicativo agora mesmo."})]}),f.jsx("div",{className:"space-y-3 mb-8",children:[{icon:tc,text:"Upload ilimitado de arquivos"},{icon:o2,text:"Importação de pastas (Drag & Drop)"},{icon:Zr,text:"Capas de álbuns ilimitadas"},{icon:os,text:"Selo de Usuário Premium verificado"}].map((p,g)=>f.jsxs("div",{className:"flex items-center space-x-3 text-sm text-zinc-300 bg-white/5 p-3 rounded-xl border border-white/5",children:[f.jsx("div",{className:"w-6 h-6 rounded-lg bg-yellow-500/10 flex items-center justify-center border border-yellow-500/10",children:f.jsx(p.icon,{className:"w-3.5 h-3.5 text-yellow-500"})}),f.jsx("span",{className:"font-medium",children:p.text})]},g))}),f.jsxs("div",{className:"bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/5 rounded-2xl p-6 text-center mb-8 relative overflow-hidden group",children:[f.jsx("div",{className:"absolute top-0 right-0 p-2 opacity-10 blur-xl group-hover:opacity-20 transition-opacity",children:f.jsx(os,{className:"w-24 h-24 text-yellow-500"})}),f.jsx("div",{className:"text-[10px] text-yellow-500 font-black uppercase tracking-[0.2em] mb-1",children:"Contribuição Única"}),f.jsx("div",{className:"text-3xl font-black text-white italic tracking-tighter",children:"R$ 10,00"}),f.jsx("div",{className:"text-[10px] text-zinc-500 mt-2 font-bold",children:"PAGAMENTO ÚNICO • SEM ASSINATURA"})]}),f.jsxs("div",{className:"grid grid-cols-1 gap-3",children:[f.jsxs(Xe,{onClick:l,className:"w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 px-6 rounded-xl text-base shadow-xl shadow-blue-600/10 transition-all active:scale-[0.98] flex items-center justify-center gap-2 whitespace-normal h-auto min-h-[56px] leading-tight",children:[f.jsx(tc,{className:"w-5 h-5 fill-current shrink-0 shadow-[0_0_10px_rgba(255,255,255,0.3)]"}),f.jsx("span",{className:"text-center",children:"Ir para o Mercado Pago"})]}),f.jsx(Xe,{onClick:d,disabled:s,variant:"outline",className:"w-full border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-white font-bold py-4 rounded-xl text-sm transition-all bg-transparent",children:s?"Verificando...":"Já paguei, ativar acesso"})]}),f.jsx("p",{className:"text-[10px] text-zinc-600 text-center mt-4 uppercase tracking-widest font-black italic",children:"Agradecemos sua colaboração!"})]})]})]})})}function HS(){const[n,r]=M.useState(null),[i,s]=M.useState(!1),[c,l]=M.useState(!1);return M.useEffect(()=>{const p=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0;s(p);const g=window.navigator.userAgent.toLowerCase(),v=/iphone|ipad|ipod/.test(g);l(v);const w=_=>{_.preventDefault(),r(_)},h=()=>{s(!0),r(null)};return window.addEventListener("beforeinstallprompt",w),window.addEventListener("appinstalled",h),()=>{window.removeEventListener("beforeinstallprompt",w),window.removeEventListener("appinstalled",h)}},[]),{isInstallable:!!n,isInstalled:i,isIOS:c,install:async()=>{if(!n)return!1;await n.prompt();const{outcome:p}=await n.userChoice;return p==="accepted"?(s(!0),r(null),!0):!1}}}const xx=({className:n="",compact:r=!1})=>{const{isInstallable:i,isInstalled:s,isIOS:c,install:l}=HS(),[d,p]=M.useState(!1);return s?null:i?f.jsxs(Xe,{onClick:l,size:r?"sm":"default",className:`bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium shadow-lg shadow-blue-500/20 border border-blue-400/30 transition-all ${n}`,children:[f.jsx(s2,{className:"w-4 h-4 mr-2"}),r?"Instalar App":"Instalar App (Offline / Metrô)"]}):c?f.jsxs(f.Fragment,{children:[f.jsxs(Xe,{onClick:()=>p(!0),size:r?"sm":"default",variant:"outline",className:`border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs ${n}`,children:[f.jsx(jv,{className:"w-3.5 h-3.5 mr-1.5 text-blue-400"}),"Instalar no iPhone"]}),d&&f.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4",children:f.jsxs("div",{className:"w-full max-w-sm rounded-2xl bg-zinc-950 border border-zinc-800 p-6 shadow-2xl relative text-left",children:[f.jsx("button",{onClick:()=>p(!1),className:"absolute top-4 right-4 text-zinc-400 hover:text-white",children:f.jsx(Ti,{className:"w-5 h-5"})}),f.jsx("div",{className:"w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30",children:f.jsx(jv,{className:"w-6 h-6 text-white"})}),f.jsx("h3",{className:"text-lg font-bold text-white",children:"Instalar no iPhone / iPad"}),f.jsx("p",{className:"mt-1 text-xs text-zinc-400",children:"Adicione o ListenMusic à tela de início para assistir seus vídeos no metrô sem internet:"}),f.jsxs("div",{className:"mt-4 space-y-3 text-sm text-zinc-300",children:[f.jsxs("div",{className:"flex items-start gap-3 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800/80",children:[f.jsx(l2,{className:"w-5 h-5 text-blue-400 shrink-0 mt-0.5"}),f.jsxs("div",{children:[f.jsx("span",{className:"font-semibold text-white",children:"1. Toque em Compartilhar"}),f.jsx("p",{className:"text-xs text-zinc-400",children:"No botão central da barra inferior do Safari."})]})]}),f.jsxs("div",{className:"flex items-start gap-3 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800/80",children:[f.jsx(rp,{className:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"}),f.jsxs("div",{children:[f.jsx("span",{className:"font-semibold text-white",children:"2. Adicionar à Tela de Início"}),f.jsx("p",{className:"text-xs text-zinc-400",children:"Role a lista para baixo e selecione esta opção."})]})]})]}),f.jsx(Xe,{onClick:()=>p(!1),className:"mt-6 w-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium",children:"Entendi"})]})})]}):null};function FS({activeTab:n,setActiveTab:r,className:i,id:s}){const{logout:c,user:l,isPremium:d}=ar(),[p,g]=M.useState(!1),v=[{id:"home",icon:B0,label:"Início"},{id:"library",icon:L0,label:"Biblioteca"},{id:"mixer",icon:op,label:"Mixer DJ"},{id:"youtube",icon:nc,label:"YouTube"},{id:"upload",icon:rp,label:"Upload"},{id:"liked",icon:c2,label:"Curtidas"}];return f.jsxs("aside",{id:s,className:Et("w-64 bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col h-full",i),children:[f.jsxs("div",{className:"p-6",children:[f.jsxs("div",{className:"flex items-center space-x-3 mb-10 px-2",children:[f.jsx("div",{className:"w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20",children:f.jsx(Mn,{className:"w-6 h-6 text-white"})}),f.jsx("span",{className:"font-bold text-xl tracking-tight text-white",children:"ListenMusic"})]}),f.jsx("nav",{className:"space-y-1",children:v.map(w=>f.jsxs("button",{onClick:()=>r(w.id),className:Et("w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group",n===w.id?"bg-white/10 text-white shadow-sm":"text-zinc-400 hover:text-zinc-100 hover:bg-white/5"),children:[f.jsx(w.icon,{className:Et("w-5 h-5 transition-colors",n===w.id?"text-blue-500":"text-zinc-400 group-hover:text-zinc-100")}),f.jsx("span",{className:"font-medium",children:w.label}),n===w.id&&f.jsx("div",{className:"ml-auto w-1 h-4 bg-blue-500 rounded-full"})]},w.id))})]}),f.jsxs("div",{className:"mt-auto p-6 space-y-4",children:[!d&&f.jsxs("div",{className:"p-4 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-2xl mb-4",children:[f.jsxs("div",{className:"flex items-center space-x-2 mb-2",children:[f.jsx(os,{className:"w-4 h-4 text-yellow-500"}),f.jsx("span",{className:"text-[10px] font-black text-yellow-500 uppercase tracking-widest",children:"Acesso Total"})]}),f.jsx("p",{className:"text-[10px] text-zinc-400 mb-3 leading-tight",children:"Libere upload ilimitado e muito mais por apenas R$ 10,00."}),f.jsx(Xe,{onClick:()=>g(!0),size:"sm",className:"w-full bg-yellow-500 hover:bg-yellow-600 text-black text-[10px] font-bold h-8 rounded-lg",children:"Quero Acesso Total"})]}),f.jsxs("div",{className:"px-2",children:[f.jsx(xx,{className:"w-full justify-center mb-4 text-xs"}),f.jsxs("button",{type:"button",onClick:bp,className:"w-full flex items-center justify-center gap-2 mb-4 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 text-xs font-semibold transition-all cursor-pointer",children:[f.jsx(ip,{className:"w-4 h-4 text-blue-400"}),f.jsx("span",{children:"Baixar HTML (APK)"})]}),f.jsx("h3",{className:"text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4 text-center",children:"Sua Conta"}),f.jsxs("div",{className:"flex items-center space-x-3 p-2 rounded-xl bg-white/5 border border-white/5",children:[l!=null&&l.photoURL?f.jsx("img",{src:l.photoURL,alt:"",className:"w-8 h-8 rounded-lg object-cover border border-white/10"}):f.jsx("div",{className:"w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400",children:f.jsx(Mn,{className:"w-4 h-4"})}),f.jsxs("div",{className:"flex flex-col truncate",children:[f.jsx("span",{className:"text-xs font-semibold text-white truncate",children:(l==null?void 0:l.displayName)||"Modo Offline (Local)"}),f.jsx("span",{className:Et("text-[10px] truncate font-bold",(l==null?void 0:l.uid)==="offline_local_user"?"text-emerald-400":d?"text-yellow-500":"text-zinc-500"),children:(l==null?void 0:l.uid)==="offline_local_user"?"🟢 Modo Offline Ativo":d?"💎 Premium User":"Standard Plan"})]})]})]}),f.jsxs("button",{onClick:c,className:"w-full flex items-center space-x-3 px-4 py-3 text-zinc-400 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-all group",children:[f.jsx(u2,{className:"w-5 h-5"}),f.jsx("span",{className:"font-medium",children:"Sair"})]})]}),f.jsx(bx,{isOpen:p,onClose:()=>g(!1)})]})}function Wt({className:n,value:r,defaultValue:i,min:s=0,max:c=100,step:l=1,orientation:d="horizontal",onValueChange:p,onValueCommitted:g,disabled:v=!1,id:w}){const[h,_]=M.useState((r==null?void 0:r[0])??(i==null?void 0:i[0])??s);M.useEffect(()=>{r!==void 0&&_(r[0])},[r]);const x=E=>{const y=parseFloat(E.target.value);_(y),p==null||p([y])},k=()=>{g==null||g([h])},b=(h-s)/(c-s)*100;return f.jsxs("div",{className:Et("relative flex select-none items-center justify-center group/slider",d==="horizontal"?"w-full h-6":"h-full w-6",v&&"opacity-50 pointer-events-none",n),id:w,children:[f.jsx("div",{className:Et("absolute rounded-full bg-white/10 overflow-hidden",d==="horizontal"?"w-full h-1.5":"h-full w-1.5"),children:f.jsx("div",{className:"absolute bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]",style:d==="horizontal"?{width:`${b}%`,height:"100%",left:0}:{height:`${b}%`,width:"100%",bottom:0}})}),f.jsx("input",{type:"range",min:s,max:c,step:l,value:h,disabled:v,onChange:x,onMouseUp:k,onTouchEnd:k,onBlur:k,className:Et("absolute opacity-0 z-20 touch-none",v?"cursor-not-allowed":"cursor-pointer",d==="horizontal"?"w-full h-full":"w-36 h-8"),style:d==="vertical"?{transform:"rotate(-90deg)",width:"144px",height:"32px",position:"absolute"}:{}}),f.jsx("div",{className:Et("absolute size-4 rounded-full border border-white/40 bg-white shadow-xl pointer-events-none z-10 transition-transform group-hover/slider:scale-110",d==="horizontal"?"translate-y-0":"translate-x-0"),style:d==="horizontal"?{left:`calc(${b}% - 8px)`}:{bottom:`calc(${b}% - 8px)`}})]})}function VS(n){const r=M.useRef(!0);r.current&&(r.current=!1,n())}const YS=[];function _c(n){M.useEffect(n,YS)}const ns=0;class ia{constructor(){kt(this,"currentId",ns);kt(this,"clear",()=>{this.currentId!==ns&&(clearTimeout(this.currentId),this.currentId=ns)});kt(this,"disposeEffect",()=>this.clear)}static create(){return new ia}start(r,i){this.clear(),this.currentId=setTimeout(()=>{this.currentId=ns,i()},r)}isStarted(){return this.currentId!==ns}}function ba(){const n=Wn(ia.create).current;return _c(n.disposeEffect),n}const ro=typeof navigator<"u",$d=ZS(),yx=WS(),wx=KS(),xp=typeof CSS>"u"||!CSS.supports?!1:CSS.supports("-webkit-backdrop-filter:none"),Ex=$d.platform==="MacIntel"&&$d.maxTouchPoints>1?!0:/iP(hone|ad|od)|iOS/.test($d.platform),GS=ro&&/apple/i.test(navigator.vendor),Uf=ro&&/android/i.test(yx)||/android/i.test(wx);ro&&yx.toLowerCase().startsWith("mac")&&navigator.maxTouchPoints;const XS=wx.includes("jsdom/");function ZS(){if(!ro)return{platform:"",maxTouchPoints:-1};const n=navigator.userAgentData;return n!=null&&n.platform?{platform:n.platform,maxTouchPoints:navigator.maxTouchPoints}:{platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??-1}}function KS(){if(!ro)return"";const n=navigator.userAgentData;return n&&Array.isArray(n.brands)?n.brands.map(({brand:r,version:i})=>`${r}/${i}`).join(" "):navigator.userAgent}function WS(){if(!ro)return"";const n=navigator.userAgentData;return n!=null&&n.platform?n.platform:navigator.platform??""}function QS(n){n.preventDefault(),n.stopPropagation()}function JS(n){return"nativeEvent"in n}function $S(n){return n.pointerType===""&&n.isTrusted?!0:Uf&&n.pointerType?n.type==="click"&&n.buttons===1:n.detail===0&&!n.pointerType}function ek(n){return XS?!1:!Uf&&n.width===0&&n.height===0||Uf&&n.width===1&&n.height===1&&n.pressure===0&&n.detail===0&&n.pointerType==="mouse"||n.width<1&&n.height<1&&n.pressure===0&&n.detail===0&&n.pointerType==="touch"}function ds(n,r){const i=["mouse","pen"];return r||i.push("",void 0),i.includes(n)}function Sx(n){const r=n.type;return r==="click"||r==="mousedown"||r==="keydown"||r==="keyup"}function tk(n,r){return r!=null&&!ds(r)?0:typeof n=="function"?n():n}function Pf(n,r,i){const s=tk(n,i);return typeof s=="number"?s:s==null?void 0:s[r]}function db(n){return typeof n=="function"?n():n}function kx(n,r){return r||n==="click"||n==="mousedown"}const nk="none",$r="trigger-press",En="trigger-hover",Tx="outside-press",fs="focus-out",_x="escape-key",ak="imperative-action";function Yt(n,r,i,s){let c=!1,l=!1;const d=mn;return{reason:n,event:r??new Event("base-ui"),cancel(){c=!0},allowPropagation(){l=!0},get isCanceled(){return c},get isPropagationAllowed(){return l},trigger:i,...d}}function pt(n,r,i,s){return n.addEventListener(r,i,s),()=>{n.removeEventListener(r,i,s)}}function Ya(...n){return()=>{for(let r=0;r<n.length;r+=1){const i=n[r];i&&i()}}}function Gn(n){const r=Wn(ik,n).current;return r.next=n,it(r.effect),r}function ik(n){const r={current:n,next:n,effect:()=>{r.current=r.next}};return r}const Bl=null;class rk{constructor(){kt(this,"callbacks",[]);kt(this,"callbacksCount",0);kt(this,"nextId",1);kt(this,"startId",1);kt(this,"isScheduled",!1);kt(this,"tick",r=>{var c;this.isScheduled=!1;const i=this.callbacks,s=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,s>0)for(let l=0;l<i.length;l+=1)(c=i[l])==null||c.call(i,r)})}request(r){const i=this.nextId;return this.nextId+=1,this.callbacks.push(r),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),i}cancel(r){const i=r-this.startId;i<0||i>=this.callbacks.length||(this.callbacks[i]=null,this.callbacksCount-=1)}}const Ll=new rk;class pa{constructor(){kt(this,"currentId",Bl);kt(this,"cancel",()=>{this.currentId!==Bl&&(Ll.cancel(this.currentId),this.currentId=Bl)});kt(this,"disposeEffect",()=>this.cancel)}static create(){return new pa}static request(r){return Ll.request(r)}static cancel(r){return Ll.cancel(r)}request(r){this.cancel(),this.currentId=Ll.request(()=>{this.currentId=Bl,r()})}}function yp(){const n=Wn(pa.create).current;return _c(n.disposeEffect),n}function Ot(n){return(n==null?void 0:n.ownerDocument)||document}const ok={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},sk={...ok,position:"fixed",top:0,left:0},eo=M.forwardRef(function(r,i){const[s,c]=M.useState();it(()=>{GS&&c("button")},[]);const l={tabIndex:0,role:s};return f.jsx("span",{...r,ref:i,style:sk,"aria-hidden":s?void 0:!0,...l,"data-base-ui-focus-guard":""})}),qf="data-base-ui-focusable",Ax="active",Cx="selected",jx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";function wi(n){var i;let r=n.activeElement;for(;((i=r==null?void 0:r.shadowRoot)==null?void 0:i.activeElement)!=null;)r=r.shadowRoot.activeElement;return r}function ot(n,r){var s;if(!n||!r)return!1;const i=(s=r.getRootNode)==null?void 0:s.call(r);if(n.contains(r))return!0;if(i&&Jr(i)){let c=r;for(;c;){if(n===c)return!0;c=c.parentNode||c.host}}return!1}function Kn(n){return"composedPath"in n?n.composedPath()[0]:n.target}function Nx(n,r){if(!gt(n))return!1;const i=n;if(r.hasElement(i))return!i.hasAttribute("data-trigger-disabled");for(const[,s]of r.entries())if(ot(s,i))return!s.hasAttribute("data-trigger-disabled");return!1}function ta(n,r){if(r==null)return!1;if("composedPath"in n)return n.composedPath().includes(r);const i=n;return i.target!=null&&r.contains(i.target)}function lk(n){return n.matches("html,body")}function wp(n){return Pt(n)&&n.matches(jx)}function ck(n){return(n==null?void 0:n.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${jx}`))!=null}function fb(n){return n?n.getAttribute("role")==="combobox"&&wp(n):!1}function Hf(n){return n?n.hasAttribute(qf)?n:n.querySelector(`[${qf}]`)||n:null}const uk=["top","right","bottom","left"],to=Math.min,zn=Math.max,uc=Math.round,Ul=Math.floor,ha=n=>({x:n,y:n}),dk={left:"right",right:"left",bottom:"top",top:"bottom"};function Ff(n,r,i){return zn(n,to(r,i))}function Za(n,r){return typeof n=="function"?n(r):n}function kn(n){return n.split("-")[0]}function Ci(n){return n.split("-")[1]}function Ep(n){return n==="x"?"y":"x"}function Sp(n){return n==="y"?"height":"width"}function Xn(n){const r=n[0];return r==="t"||r==="b"?"y":"x"}function kp(n){return Ep(Xn(n))}function fk(n,r,i){i===void 0&&(i=!1);const s=Ci(n),c=kp(n),l=Sp(c);let d=c==="x"?s===(i?"end":"start")?"right":"left":s==="start"?"bottom":"top";return r.reference[l]>r.floating[l]&&(d=dc(d)),[d,dc(d)]}function pk(n){const r=dc(n);return[Vf(n),r,Vf(r)]}function Vf(n){return n.includes("start")?n.replace("start","end"):n.replace("end","start")}const pb=["left","right"],mb=["right","left"],mk=["top","bottom"],hk=["bottom","top"];function gk(n,r,i){switch(n){case"top":case"bottom":return i?r?mb:pb:r?pb:mb;case"left":case"right":return r?mk:hk;default:return[]}}function vk(n,r,i,s){const c=Ci(n);let l=gk(kn(n),i==="start",s);return c&&(l=l.map(d=>d+"-"+c),r&&(l=l.concat(l.map(Vf)))),l}function dc(n){const r=kn(n);return dk[r]+n.slice(r.length)}function bk(n){return{top:0,right:0,bottom:0,left:0,...n}}function Rx(n){return typeof n!="number"?bk(n):{top:n,right:n,bottom:n,left:n}}function fc(n){const{x:r,y:i,width:s,height:c}=n;return{width:s,height:c,top:i,left:r,right:r+s,bottom:i+c,x:r,y:i}}function Ox(n){return typeof n.checkVisibility=="function"?n.checkVisibility():Dn(n).display!=="none"}const xk='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';function yk(n){const r=n.assignedSlot;if(r)return r;if(n.parentElement)return n.parentElement;const i=n.getRootNode();return Jr(i)?i.host:null}function Yf(n){for(const r of Array.from(n.children))if(dn(r)==="summary")return r;return null}function wk(n,r){const i=Yf(r);return!!i&&(n===i||ot(i,n))}function zx(n){const r=n?dn(n):"";return n!=null&&n.matches(xk)&&(r!=="summary"||n.parentElement!=null&&dn(n.parentElement)==="details"&&Yf(n.parentElement)===n)&&(r!=="details"||Yf(n)==null)&&(r!=="input"||n.type!=="hidden")}function Mx(n){if(!zx(n)||!n.isConnected||n.matches(":disabled"))return!1;for(let r=n;r;r=yk(r)){const i=dn(r)==="slot";if(r.hasAttribute("inert")||r!==n&&dn(r)==="details"&&!r.open&&!wk(n,r)||r.hasAttribute("hidden")||!i&&!Ox(r))return!1}return!0}function Dx(n){const r=n.tabIndex;if(r<0){const i=dn(n);if(i==="details"||i==="audio"||i==="video"||Pt(n)&&n.isContentEditable)return 0}return r}function ef(n){if(dn(n)!=="input")return null;const r=n;return r.type==="radio"&&r.name!==""?r:null}function Ek(n,r){const i=ef(n);if(!i)return!0;const s=r.find(c=>{const l=ef(c);return(l==null?void 0:l.name)===i.name&&l.form===i.form&&l.checked});return s?s===i:r.find(c=>{const l=ef(c);return(l==null?void 0:l.name)===i.name&&l.form===i.form})===i}function Ix(n){if(Pt(n)&&dn(n)==="slot"){const r=n.assignedElements({flatten:!0});if(r.length>0)return r}return Pt(n)&&n.shadowRoot?Array.from(n.shadowRoot.children):Array.from(n.children)}function Bx(n,r){Ix(n).forEach(i=>{zx(i)&&r.push(i),Bx(i,r)})}function Lx(n,r,i){Ix(n).forEach(s=>{Pt(s)&&s.matches(r)&&i.push(s),Lx(s,r,i)})}function Tp(n){return Mx(n)&&Dx(n)>=0}function Ux(n){const r=[];return Bx(n,r),r.filter(Mx)}function bs(n){const r=Ux(n);return r.filter(i=>Dx(i)>=0&&Ek(i,r))}function Px(n,r){const i=bs(n),s=i.length;if(s===0)return;const c=wi(Ot(n)),l=i.indexOf(c),d=l===-1?r===1?0:s-1:l+r;return i[d]}function _p(n){return Px(Ot(n).body,1)||n}function qx(n){return Px(Ot(n).body,-1)||n}function Hx(n,r){if(!n)return null;const i=bs(Ot(n).body),s=i.length;if(s===0)return null;const c=i.indexOf(n);if(c===-1)return null;const l=(c+r+s)%s;return i[l]}function Sk(n){return Hx(n,1)}function kk(n){return Hx(n,-1)}function Kr(n,r){const i=r||n.currentTarget,s=n.relatedTarget;return!s||!ot(i,s)}function Tk(n){bs(n).forEach(i=>{i.dataset.tabindex=i.getAttribute("tabindex")||"",i.setAttribute("tabindex","-1")})}function hb(n){const r=[];Lx(n,"[data-tabindex]",r),r.forEach(i=>{const s=i.dataset.tabindex;delete i.dataset.tabindex,s?i.setAttribute("tabindex",s):i.removeAttribute("tabindex")})}function ga(n,r,i=!0){return n.filter(c=>c.parentId===r).flatMap(c=>{var l;return[...!i||(l=c.context)!=null&&l.open?[c]:[],...ga(n,c.id,i)]})}function gb(n,r){var c;let i=[],s=(c=n.find(l=>l.id===r))==null?void 0:c.parentId;for(;s;){const l=n.find(d=>d.id===s);s=l==null?void 0:l.parentId,l&&(i=i.concat(l))}return i}function pc(n){return`data-base-ui-${n}`}let Pl=0;function tf(n,r={}){const{preventScroll:i=!1,cancelPrevious:s=!0,sync:c=!1}=r;s&&cancelAnimationFrame(Pl);const l=()=>n==null?void 0:n.focus({preventScroll:i});if(c)return l(),pn;const d=requestAnimationFrame(l);return Pl=d,()=>{Pl===d&&(cancelAnimationFrame(d),Pl=0)}}const nf={inert:new WeakMap,"aria-hidden":new WeakMap},vb="data-base-ui-inert",Gf={inert:new WeakSet,"aria-hidden":new WeakSet};let as=new WeakMap,af=0;function _k(n){return Gf[n]}function Fx(n){return n?Jr(n)?n.host:Fx(n.parentNode):null}const rf=(n,r)=>r.map(i=>{if(n.contains(i))return i;const s=Fx(i);return n.contains(s)?s:null}).filter(i=>i!=null),bb=n=>{const r=new Set;return n.forEach(i=>{let s=i;for(;s&&!r.has(s);)r.add(s),s=s.parentNode}),r},xb=(n,r,i)=>{const s=[],c=l=>{!l||i.has(l)||Array.from(l.children).forEach(d=>{dn(d)!=="script"&&(r.has(d)?c(d):s.push(d))})};return c(n),s};function Ak(n,r,i,s,{mark:c=!0,markerIgnoreElements:l=[]}){const d=s?"inert":i?"aria-hidden":null;let p=null,g=null;const v=rf(r,n),w=c?rf(r,l):[],h=new Set(w),_=c?xb(r,bb(v),new Set(v)).filter(b=>!h.has(b)):[],x=[],k=[];if(d){const b=nf[d],E=_k(d);g=E,p=b;const y=rf(r,Array.from(r.querySelectorAll("[aria-live]"))),T=v.concat(y);xb(r,bb(T),new Set(T)).forEach(N=>{const R=N.getAttribute(d),U=R!==null&&R!=="false",L=(b.get(N)||0)+1;b.set(N,L),x.push(N),L===1&&U&&E.add(N),U||N.setAttribute(d,d==="inert"?"":"true")})}return c&&_.forEach(b=>{const E=(as.get(b)||0)+1;as.set(b,E),k.push(b),E===1&&b.setAttribute(vb,"")}),af+=1,()=>{p&&x.forEach(b=>{const y=(p.get(b)||0)-1;p.set(b,y),y||(!(g!=null&&g.has(b))&&d&&b.removeAttribute(d),g==null||g.delete(b))}),c&&k.forEach(b=>{const E=(as.get(b)||0)-1;as.set(b,E),E||b.removeAttribute(vb)}),af-=1,af||(nf.inert=new WeakMap,nf["aria-hidden"]=new WeakMap,Gf.inert=new WeakSet,Gf["aria-hidden"]=new WeakSet,as=new WeakMap)}}function yb(n,r={}){const{ariaHidden:i=!1,inert:s=!1,mark:c=!0,markerIgnoreElements:l=[]}=r,d=Ot(n[0]).body;return Ak(n,d,i,s,{mark:c,markerIgnoreElements:l})}let wb=0;function Ck(n,r="mui"){const[i,s]=M.useState(n),c=n||i;return M.useEffect(()=>{i==null&&(wb+=1,s(`${r}-${wb}`))},[i,r]),c}const Eb=KE.useId;function oo(n,r){if(Eb!==void 0){const i=Eb();return n??(r?`${r}-${i}`:i)}return Ck(n,r)}const Vx=M.createContext(null),Yx=()=>M.useContext(Vx),jk=pc("portal");function Nk(n={}){const{ref:r,container:i,componentProps:s=mn,elementProps:c}=n,l=oo(),d=Yx(),p=d==null?void 0:d.portalNode,[g,v]=M.useState(null),[w,h]=M.useState(null),_=et(E=>{E!==null&&h(E)}),x=M.useRef(null);it(()=>{if(i===null){x.current&&(x.current=null,h(null),v(null));return}if(l==null)return;const E=(i&&(cp(i)?i:i.current))??p??document.body;if(E==null){x.current&&(x.current=null,h(null),v(null));return}x.current!==E&&(x.current=E,h(null),v(E))},[i,p,l]);const k=ra("div",s,{ref:[r,_],props:[{id:l,[jk]:""},c]});return{portalNode:w,portalSubtree:g&&k?Xa.createPortal(k,g):null}}const Rk=M.forwardRef(function(r,i){const{children:s,container:c,className:l,render:d,renderGuards:p,style:g,...v}=r,{portalNode:w,portalSubtree:h}=Nk({container:c,ref:i,componentProps:r,elementProps:v}),_=M.useRef(null),x=M.useRef(null),k=M.useRef(null),b=M.useRef(null),[E,y]=M.useState(null),T=M.useRef(!1),j=E==null?void 0:E.modal,N=E==null?void 0:E.open,R=typeof p=="boolean"?p:!!E&&!E.modal&&E.open&&!!w;M.useEffect(()=>{if(!w||j)return;function L(z){w&&z.relatedTarget&&Kr(z)&&(z.type==="focusin"?T.current&&(hb(w),T.current=!1):(Tk(w),T.current=!0))}return Ya(pt(w,"focusin",L,!0),pt(w,"focusout",L,!0))},[w,j]),M.useEffect(()=>{!w||N!==!1||(hb(w),T.current=!1)},[N,w]);const U=M.useMemo(()=>({beforeOutsideRef:_,afterOutsideRef:x,beforeInsideRef:k,afterInsideRef:b,portalNode:w,setFocusManagerState:y}),[w]);return f.jsxs(M.Fragment,{children:[h,f.jsxs(Vx.Provider,{value:U,children:[R&&w&&f.jsx(eo,{"data-type":"outside",ref:_,onFocus:L=>{var z;if(Kr(L,w))(z=k.current)==null||z.focus();else{const P=E?E.domReference:null,K=qx(P);K==null||K.focus()}}}),R&&w&&f.jsx("span",{"aria-owns":w.id,style:g5}),w&&Xa.createPortal(s,w),R&&w&&f.jsx(eo,{"data-type":"outside",ref:x,onFocus:L=>{var z;if(Kr(L,w))(z=b.current)==null||z.focus();else{const P=E?E.domReference:null,K=_p(P);K==null||K.focus(),E!=null&&E.closeOnFocusOut&&(E==null||E.onOpenChange(!1,Yt(fs,L.nativeEvent)))}}})]})]})});function Gx(){const n=new Map;return{emit(r,i){var s;(s=n.get(r))==null||s.forEach(c=>c(i))},on(r,i){n.has(r)||n.set(r,new Set),n.get(r).add(i)},off(r,i){var s;(s=n.get(r))==null||s.delete(i)}}}class Ok{constructor(){kt(this,"nodesRef",{current:[]});kt(this,"events",Gx())}addNode(r){this.nodesRef.current.push(r)}removeNode(r){const i=this.nodesRef.current.findIndex(s=>s===r);i!==-1&&this.nodesRef.current.splice(i,1)}}const Xx=M.createContext(null),Zx=M.createContext(null),rr=()=>{var n;return((n=M.useContext(Xx))==null?void 0:n.id)||null},so=n=>{const r=M.useContext(Zx);return n??r};function zk(n){const r=oo(),i=so(n),s=rr();return it(()=>{if(!r)return;const c={id:r,parentId:s};return i==null||i.addNode(c),()=>{i==null||i.removeNode(c)}},[i,r,s]),r}function Mk(n){const{children:r,id:i}=n,s=rr();return f.jsx(Xx.Provider,{value:M.useMemo(()=>({id:i,parentId:s}),[i,s]),children:r})}function Dk(n){const{children:r,externalTree:i}=n,s=Wn(()=>i??new Ok).current;return f.jsx(Zx.Provider,{value:s,children:r})}function Fa(n){return n==null?n:"current"in n?n.current:n}function Ik(n,r){const i=en(Kn(n));return n instanceof i.KeyboardEvent?"keyboard":n instanceof i.FocusEvent?r||"keyboard":"pointerType"in n?n.pointerType||"keyboard":"touches"in n?"touch":n instanceof i.MouseEvent?r||(n.detail===0?"keyboard":"mouse"):""}const Sb=20;let Ei=[];function Ap(){Ei=Ei.filter(n=>{var r;return(r=n.deref())==null?void 0:r.isConnected})}function Bk(n){Ap(),n&&dn(n)!=="body"&&(Ei.push(new WeakRef(n)),Ei.length>Sb&&(Ei=Ei.slice(-Sb)))}function of(){var n;return Ap(),(n=Ei[Ei.length-1])==null?void 0:n.deref()}function Lk(n){return n?Tp(n)?n:bs(n)[0]||n:null}function Uk(n){return!n||!n.isConnected?!1:typeof n.checkVisibility=="function"?n.checkVisibility():Ox(n)}function kb(n,r){var l;if(n.hasAttribute("tabindex")&&!n.hasAttribute("data-tabindex")||!r.current.includes("floating")&&!((l=n.getAttribute("role"))!=null&&l.includes("dialog")))return;const s=Ux(n).filter(d=>{const p=d.getAttribute("data-tabindex")||"";return Tp(d)||d.hasAttribute("data-tabindex")&&!p.startsWith("-")}),c=n.getAttribute("tabindex");r.current.includes("floating")||s.length===0?c!=="0"&&n.setAttribute("tabindex","0"):(c!=="-1"||n.hasAttribute("data-tabindex")&&n.getAttribute("data-tabindex")!=="-1")&&(n.setAttribute("tabindex","-1"),n.setAttribute("data-tabindex","-1"))}function Pk(n){const{context:r,children:i,disabled:s=!1,initialFocus:c=!0,returnFocus:l=!0,restoreFocus:d=!1,modal:p=!0,closeOnFocusOut:g=!0,openInteractionType:v="",nextFocusableElement:w,previousFocusableElement:h,beforeContentFocusGuardRef:_,externalTree:x,getInsideElements:k}=n,b="rootStore"in r?r.rootStore:r,E=b.useState("open"),y=b.useState("domReferenceElement"),T=b.useState("floatingElement"),{events:j,dataRef:N}=b.context,R=et(()=>{var Ne;return(Ne=N.current.floatingContext)==null?void 0:Ne.nodeId}),U=c===!1,L=fb(y)&&U,z=M.useRef(["content"]),P=Gn(c),K=Gn(l),oe=Gn(v),B=so(x),Z=Yx(),S=M.useRef(!1),D=M.useRef(!1),I=M.useRef(!1),V=M.useRef(null),W=M.useRef(""),O=M.useRef(""),F=M.useRef(null),X=M.useRef(null),H=lc(F,_,Z==null?void 0:Z.beforeInsideRef),te=lc(X,Z==null?void 0:Z.afterInsideRef),$=ba(),J=ba(),ce=yp(),Se=Z!=null,ue=Hf(T),Ee=et((Ne=ue)=>Ne?bs(Ne):[]),Re=et(()=>(k==null?void 0:k().filter(Ne=>Ne!=null))??[]);M.useEffect(()=>{if(s||!p)return;function Ne(C){C.key==="Tab"&&ot(ue,wi(Ot(ue)))&&Ee().length===0&&!L&&QS(C)}const je=Ot(ue);return pt(je,"keydown",Ne)},[s,y,ue,p,z,L,Ee]),M.useEffect(()=>{if(s||!E)return;const Ne=Ot(ue);function je(){I.current=!1}function C(se){const G=Kn(se),Y=Re(),Q=ot(T,G)||ot(y,G)||ot(Z==null?void 0:Z.portalNode,G)||Y.some(fe=>fe===G||ot(fe,G));I.current=!Q,O.current=se.pointerType||"keyboard",G!=null&&G.closest(`[${tx}]`)&&(D.current=!0)}function be(){O.current="keyboard"}return Ya(pt(Ne,"pointerdown",C,!0),pt(Ne,"pointerup",je,!0),pt(Ne,"pointercancel",je,!0),pt(Ne,"keydown",be,!0))},[s,T,y,ue,E,Z,Re]),M.useEffect(()=>{if(s||!g)return;const Ne=Ot(ue);function je(){D.current=!0,J.start(0,()=>{D.current=!1})}function C(Y){const Q=Kn(Y);Tp(Q)&&(V.current=Q)}function be(Y){const Q=Y.relatedTarget,fe=Y.currentTarget,pe=Kn(Y);queueMicrotask(()=>{const ae=R(),re=b.context.triggerElements,de=Re(),ne=(Q==null?void 0:Q.hasAttribute(pc("focus-guard")))&&[F.current,X.current,Z==null?void 0:Z.beforeInsideRef.current,Z==null?void 0:Z.afterInsideRef.current,Z==null?void 0:Z.beforeOutsideRef.current,Z==null?void 0:Z.afterOutsideRef.current,Fa(h),Fa(w)].includes(Q),ge=!(ot(y,Q)||ot(T,Q)||ot(Q,T)||ot(Z==null?void 0:Z.portalNode,Q)||de.some(Ae=>Ae===Q||ot(Ae,Q))||Q!=null&&re.hasElement(Q)||re.hasMatchingElement(Ae=>ot(Ae,Q))||ne||B&&(ga(B.nodesRef.current,ae).find(Ae=>{var Ce,Be;return ot((Ce=Ae.context)==null?void 0:Ce.elements.floating,Q)||ot((Be=Ae.context)==null?void 0:Be.elements.domReference,Q)})||gb(B.nodesRef.current,ae).find(Ae=>{var Ce,Be,We;return[(Ce=Ae.context)==null?void 0:Ce.elements.floating,Hf((Be=Ae.context)==null?void 0:Be.elements.floating)].includes(Q)||((We=Ae.context)==null?void 0:We.elements.domReference)===Q})));if(fe===y&&ue&&kb(ue,z),d&&fe!==y&&!Uk(pe)&&wi(Ne)===Ne.body){if(Pt(ue)&&(ue.focus(),d==="popup")){ce.request(()=>{ue.focus()});return}const Ae=Ee(),Ce=V.current,Be=(Ce&&Ae.includes(Ce)?Ce:null)||Ae[Ae.length-1]||ue;Pt(Be)&&Be.focus()}if(N.current.insideReactTree){N.current.insideReactTree=!1;return}(L||!p)&&Q&&ge&&!D.current&&(L||Q!==of())&&(S.current=!0,b.setOpen(!1,Yt(fs,Y)))})}function se(){I.current||(N.current.insideReactTree=!0,$.start(0,()=>{N.current.insideReactTree=!1}))}const G=Pt(y)?y:null;if(!(!T&&!G))return Ya(G&&pt(G,"focusout",be),G&&pt(G,"pointerdown",je),T&&pt(T,"focusin",C),T&&pt(T,"focusout",be),T&&Z&&pt(T,"focusout",se,!0))},[s,y,T,ue,p,B,Z,b,g,d,Ee,L,R,z,N,$,J,ce,w,h,Re]),M.useEffect(()=>{var fe,pe,ae;if(s||!T||!E)return;const Ne=Array.from(((fe=Z==null?void 0:Z.portalNode)==null?void 0:fe.querySelectorAll(`[${pc("portal")}]`))||[]),C=(ae=(pe=(B?gb(B.nodesRef.current,R()):[]).find(re=>{var de;return fb(((de=re.context)==null?void 0:de.elements.domReference)||null)}))==null?void 0:pe.context)==null?void 0:ae.elements.domReference,se=[...[T,...Ne,F.current,X.current,Z==null?void 0:Z.beforeOutsideRef.current,Z==null?void 0:Z.afterOutsideRef.current,...Re()],C,Fa(h),Fa(w),L?y:null].filter(re=>re!=null),G=yb(se,{ariaHidden:p||L,mark:!1}),Y=[T,...Ne].filter(re=>re!=null),Q=yb(Y);return()=>{Q(),G()}},[E,s,y,T,p,z,Z,L,B,R,w,h,Re]),it(()=>{if(!E||s||!Pt(ue))return;const Ne=Ot(ue),je=wi(Ne);queueMicrotask(()=>{const C=P.current,be=typeof C=="function"?C(oe.current||""):C;if(be===void 0||be===!1||ot(ue,je))return;let G=null;const Y=()=>(G==null&&(G=Ee(ue)),G[0]||ue);let Q;be===!0||be===null?Q=Y():Q=Fa(be),Q=Q||Y(),tf(Q,{preventScroll:Q===ue})})},[s,E,ue,U,Ee,P,oe]),it(()=>{if(s||!ue)return;const Ne=Ot(ue),je=wi(Ne);Bk(je);function C(se){if(se.open||(W.current=Ik(se.nativeEvent,O.current)),se.reason===En&&se.nativeEvent.type==="mouseleave"&&(S.current=!0),se.reason===Tx)if(se.nested)S.current=!1;else if($S(se.nativeEvent)||ek(se.nativeEvent))S.current=!1;else{let G=!1;Ot(ue).createElement("div").focus({get preventScroll(){return G=!0,!1}}),G?S.current=!1:S.current=!0}}j.on("openchange",C);function be(){const se=K.current;let G=typeof se=="function"?se(W.current):se;if(G===void 0||G===!1)return null;if(G===null&&(G=!0),typeof G=="boolean"){const Q=y||of();return Q&&Q.isConnected?Q:null}const Y=y||of();return Fa(G)||Y||null}return()=>{j.off("openchange",C);const se=wi(Ne),G=Re(),Y=ot(T,se)||G.some(pe=>pe===se||ot(pe,se))||B&&ga(B.nodesRef.current,R(),!1).some(pe=>{var ae;return ot((ae=pe.context)==null?void 0:ae.elements.floating,se)}),Q=K.current,fe=be();queueMicrotask(()=>{const pe=Lk(fe),ae=typeof Q!="boolean";Q&&!S.current&&Pt(pe)&&(!(!ae&&pe!==se&&se!==Ne.body)||Y)&&pe.focus({preventScroll:!0}),S.current=!1})}},[s,T,ue,K,N,j,B,y,R,Re]),it(()=>{if(!xp||E||!T)return;const Ne=wi(Ot(T));!Pt(Ne)||!wp(Ne)||ot(T,Ne)&&Ne.blur()},[E,T]),it(()=>{if(!(s||!Z))return Z.setFocusManagerState({modal:p,closeOnFocusOut:g,open:E,onOpenChange:b.setOpen,domReference:y}),()=>{Z.setFocusManagerState(null)}},[s,Z,p,E,b,g,y]),it(()=>{if(!(s||!ue))return kb(ue,z),()=>{queueMicrotask(Ap)}},[s,ue,z]);const Me=!s&&(p?!L:!0)&&(Se||p);return f.jsxs(M.Fragment,{children:[Me&&f.jsx(eo,{"data-type":"inside",ref:H,onFocus:Ne=>{var je;if(p){const C=Ee();tf(C[C.length-1])}else if(Z!=null&&Z.portalNode)if(S.current=!1,Kr(Ne,Z.portalNode)){const C=_p(y);C==null||C.focus()}else(je=Fa(h??Z.beforeOutsideRef))==null||je.focus()}}),i,Me&&f.jsx(eo,{"data-type":"inside",ref:te,onFocus:Ne=>{var je;if(p)tf(Ee()[0]);else if(Z!=null&&Z.portalNode)if(g&&(S.current=!0),Kr(Ne,Z.portalNode)){const C=qx(y);C==null||C.focus()}else(je=Fa(w??Z.afterOutsideRef))==null||je.focus()}})]})}function qk(n,r={}){const i="rootStore"in n?n.rootStore:n,s=i.context.dataRef,{enabled:c=!0,event:l="click",toggle:d=!0,ignoreMouse:p=!1,stickIfOpen:g=!0,touchOpenDelay:v=0,reason:w=$r}=r,h=M.useRef(void 0),_=yp(),x=ba(),k=M.useMemo(()=>({onPointerDown(b){h.current=b.pointerType},onMouseDown(b){const E=h.current,y=b.nativeEvent,T=i.select("open");if(b.button!==0||l==="click"||ds(E,!0)&&p)return;const j=s.current.openEvent,N=j==null?void 0:j.type,R=i.select("domReferenceElement")!==b.currentTarget,U=T&&R||!(T&&d&&(!(j&&g)||N==="click"||N==="mousedown")),L=Kn(y);if(wp(L)){const P=Yt(w,y,L);U&&E==="touch"&&v>0?x.start(v,()=>{i.setOpen(!0,P)}):i.setOpen(U,P);return}const z=b.currentTarget;_.request(()=>{const P=Yt(w,y,z);U&&E==="touch"&&v>0?x.start(v,()=>{i.setOpen(!0,P)}):i.setOpen(U,P)})},onClick(b){if(l==="mousedown-only")return;const E=h.current;if(l==="mousedown"&&E){h.current=void 0;return}if(ds(E,!0)&&p)return;const y=i.select("open"),T=s.current.openEvent,j=i.select("domReferenceElement")!==b.currentTarget,N=y&&j||!(y&&d&&(!(T&&g)||Sx(T))),R=Yt(w,b.nativeEvent,b.currentTarget);N&&E==="touch"&&v>0?x.start(v,()=>{i.setOpen(!0,R)}):i.setOpen(N,R)},onKeyDown(){h.current=void 0}}),[s,l,p,i,g,d,_,x,v,w]);return M.useMemo(()=>c?{reference:k}:mn,[c,k])}const Hk={intentional:"onClick",sloppy:"onPointerDown"};function Fk(){return!1}function Vk(n){return{escapeKey:typeof n=="boolean"?n:(n==null?void 0:n.escapeKey)??!1,outsidePress:typeof n=="boolean"?n:(n==null?void 0:n.outsidePress)??!0}}function Yk(n,r={}){const i="rootStore"in n?n.rootStore:n,s=i.useState("open"),c=i.useState("floatingElement"),{dataRef:l}=i.context,{enabled:d=!0,escapeKey:p=!0,outsidePress:g=!0,outsidePressEvent:v="sloppy",referencePress:w=Fk,referencePressEvent:h="sloppy",bubbles:_,externalTree:x}=r,k=so(x),b=et(typeof g=="function"?g:()=>!1),E=typeof g=="function"?b:g,y=E!==!1,T=et(()=>v),j=M.useRef(!1),N=M.useRef(!1),R=M.useRef(!1),{escapeKey:U,outsidePress:L}=Vk(_),z=M.useRef(null),P=ba(),K=ba(),oe=et(()=>{K.clear(),l.current.insideReactTree=!1}),B=M.useRef(!1),Z=M.useRef(""),S=et(w),D=et(X=>{var ce;if(!s||!d||!p||X.key!=="Escape"||B.current)return;const H=(ce=l.current.floatingContext)==null?void 0:ce.nodeId,te=k?ga(k.nodesRef.current,H):[];if(!U&&te.length>0){let Se=!0;if(te.forEach(ue=>{var Ee;(Ee=ue.context)!=null&&Ee.open&&!ue.context.dataRef.current.__escapeKeyBubbles&&(Se=!1)}),!Se)return}const $=JS(X)?X.nativeEvent:X,J=Yt(_x,$);i.setOpen(!1,J),!U&&!J.isPropagationAllowed&&X.stopPropagation()}),I=et(()=>{l.current.insideReactTree=!0,K.start(0,oe)});M.useEffect(()=>{if(!s||!d)return;l.current.__escapeKeyBubbles=U,l.current.__outsidePressBubbles=L;const X=new ia,H=new ia;function te(){X.clear(),B.current=!0}function $(){X.start(kc()?5:0,()=>{B.current=!1})}function J(){R.current=!0,H.start(0,()=>{R.current=!1})}function ce(){j.current=!1,N.current=!1}function Se(){const re=Z.current,de=re==="pen"||!re?"mouse":re,ne=T(),ge=typeof ne=="function"?ne():ne;return typeof ge=="string"?ge:ge[de]}function ue(re){const de=Se();return de==="intentional"&&re.type!=="click"||de==="sloppy"&&re.type==="click"}function Ee(re){var ge;const de=(ge=l.current.floatingContext)==null?void 0:ge.nodeId,ne=k&&ga(k.nodesRef.current,de).some(Ae=>{var Ce;return ta(re,(Ce=Ae.context)==null?void 0:Ce.elements.floating)});return ta(re,i.select("floatingElement"))||ta(re,i.select("domReferenceElement"))||ne}function Re(re){var mt;if(ue(re)){oe();return}if(l.current.insideReactTree){oe();return}const de=Kn(re),ne=`[${pc("inert")}]`,ge=gt(de)?de.getRootNode():null,Ae=Array.from((Jr(ge)?ge:Ot(i.select("floatingElement"))).querySelectorAll(ne)),Ce=i.context.triggerElements;if(de&&(Ce.hasElement(de)||Ce.hasMatchingElement(He=>ot(He,de))))return;let Be=gt(de)?de:null;for(;Be&&!Va(Be);){const He=Ga(Be);if(Va(He)||!gt(He))break;Be=He}if(Ae.length&&gt(de)&&!lk(de)&&!ot(de,i.select("floatingElement"))&&Ae.every(He=>!ot(Be,He)))return;if(Pt(de)&&!("touches"in re)){const He=Va(de),ye=Dn(de),_e=/auto|scroll/,Oe=He||_e.test(ye.overflowX),Ze=He||_e.test(ye.overflowY),St=Oe&&de.clientWidth>0&&de.scrollWidth>de.clientWidth,ht=Ze&&de.clientHeight>0&&de.scrollHeight>de.clientHeight,Fe=ye.direction==="rtl",Qe=ht&&(Fe?re.offsetX<=de.offsetWidth-de.clientWidth:re.offsetX>de.clientWidth),vt=St&&re.offsetY>de.clientHeight;if(Qe||vt)return}if(Ee(re))return;if(Se()==="intentional"&&R.current){H.clear(),R.current=!1;return}if(typeof E=="function"&&!E(re))return;const We=(mt=l.current.floatingContext)==null?void 0:mt.nodeId,Je=k?ga(k.nodesRef.current,We):[];if(Je.length>0){let He=!0;if(Je.forEach(ye=>{var _e;(_e=ye.context)!=null&&_e.open&&!ye.context.dataRef.current.__outsidePressBubbles&&(He=!1)}),!He)return}i.setOpen(!1,Yt(Tx,re)),oe()}function Me(re){Se()!=="sloppy"||re.pointerType==="touch"||!i.select("open")||!d||ta(re,i.select("floatingElement"))||ta(re,i.select("domReferenceElement"))||Re(re)}function Ne(re){if(Se()!=="sloppy"||!i.select("open")||!d||ta(re,i.select("floatingElement"))||ta(re,i.select("domReferenceElement")))return;const de=re.touches[0];de&&(z.current={startTime:Date.now(),startX:de.clientX,startY:de.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},P.start(1e3,()=>{z.current&&(z.current.dismissOnTouchEnd=!1,z.current.dismissOnMouseDown=!1)}))}function je(re,de){const ne=Kn(re);if(!ne)return;const ge=pt(ne,re.type,()=>{de(re),ge()})}function C(re){Z.current="touch",je(re,Ne)}function be(re){P.clear(),re.type==="pointerdown"&&(Z.current=re.pointerType),!(re.type==="mousedown"&&z.current&&!z.current.dismissOnMouseDown)&&je(re,de=>{de.type==="pointerdown"?Me(de):Re(de)})}function se(re){if(!j.current)return;const de=N.current;if(ce(),Se()==="intentional"){if(re.type==="pointercancel"){de&&J();return}if(!Ee(re)){if(de){J();return}typeof E=="function"&&!E(re)||(H.clear(),R.current=!0,oe())}}}function G(re){if(Se()!=="sloppy"||!z.current||ta(re,i.select("floatingElement"))||ta(re,i.select("domReferenceElement")))return;const de=re.touches[0];if(!de)return;const ne=Math.abs(de.clientX-z.current.startX),ge=Math.abs(de.clientY-z.current.startY),Ae=Math.sqrt(ne*ne+ge*ge);Ae>5&&(z.current.dismissOnTouchEnd=!0),Ae>10&&(Re(re),P.clear(),z.current=null)}function Y(re){je(re,G)}function Q(re){Se()!=="sloppy"||!z.current||ta(re,i.select("floatingElement"))||ta(re,i.select("domReferenceElement"))||(z.current.dismissOnTouchEnd&&Re(re),P.clear(),z.current=null)}function fe(re){je(re,Q)}const pe=Ot(c),ae=Ya(p&&Ya(pt(pe,"keydown",D),pt(pe,"compositionstart",te),pt(pe,"compositionend",$)),y&&Ya(pt(pe,"click",be,!0),pt(pe,"pointerdown",be,!0),pt(pe,"pointerup",se,!0),pt(pe,"pointercancel",se,!0),pt(pe,"mousedown",be,!0),pt(pe,"mouseup",se,!0),pt(pe,"touchstart",C,!0),pt(pe,"touchmove",Y,!0),pt(pe,"touchend",fe,!0)));return()=>{ae(),X.clear(),H.clear(),ce(),R.current=!1}},[l,c,p,y,E,s,d,U,L,D,oe,T,k,i,P]),M.useEffect(oe,[E,oe]);const V=M.useMemo(()=>({onKeyDown:D,[Hk[h]]:X=>{S()&&i.setOpen(!1,Yt($r,X.nativeEvent))},...h!=="intentional"&&{onClick(X){S()&&i.setOpen(!1,Yt($r,X.nativeEvent))}}}),[D,i,h,S]),W=et(X=>{if(!s||!d||X.button!==0)return;const H=Kn(X.nativeEvent);ot(i.select("floatingElement"),H)&&(j.current||(j.current=!0,N.current=!1))}),O=et(X=>{!s||!d||(X.defaultPrevented||X.nativeEvent.defaultPrevented)&&j.current&&(N.current=!0)}),F=M.useMemo(()=>({onKeyDown:D,onPointerDown:O,onMouseDown:O,onClickCapture:I,onMouseDownCapture(X){I(),W(X)},onPointerDownCapture(X){I(),W(X)},onMouseUpCapture:I,onTouchEndCapture:I,onTouchMoveCapture:I}),[D,I,W,O]);return M.useMemo(()=>d?{reference:V,floating:F,trigger:V}:{},[d,V,F])}function Tb(n,r,i){let{reference:s,floating:c}=n;const l=Xn(r),d=kp(r),p=Sp(d),g=kn(r),v=l==="y",w=s.x+s.width/2-c.width/2,h=s.y+s.height/2-c.height/2,_=s[p]/2-c[p]/2;let x;switch(g){case"top":x={x:w,y:s.y-c.height};break;case"bottom":x={x:w,y:s.y+s.height};break;case"right":x={x:s.x+s.width,y:h};break;case"left":x={x:s.x-c.width,y:h};break;default:x={x:s.x,y:s.y}}switch(Ci(r)){case"start":x[d]-=_*(i&&v?-1:1);break;case"end":x[d]+=_*(i&&v?-1:1);break}return x}async function Gk(n,r){var i;r===void 0&&(r={});const{x:s,y:c,platform:l,rects:d,elements:p,strategy:g}=n,{boundary:v="clippingAncestors",rootBoundary:w="viewport",elementContext:h="floating",altBoundary:_=!1,padding:x=0}=Za(r,n),k=Rx(x),E=p[_?h==="floating"?"reference":"floating":h],y=fc(await l.getClippingRect({element:(i=await(l.isElement==null?void 0:l.isElement(E)))==null||i?E:E.contextElement||await(l.getDocumentElement==null?void 0:l.getDocumentElement(p.floating)),boundary:v,rootBoundary:w,strategy:g})),T=h==="floating"?{x:s,y:c,width:d.floating.width,height:d.floating.height}:d.reference,j=await(l.getOffsetParent==null?void 0:l.getOffsetParent(p.floating)),N=await(l.isElement==null?void 0:l.isElement(j))?await(l.getScale==null?void 0:l.getScale(j))||{x:1,y:1}:{x:1,y:1},R=fc(l.convertOffsetParentRelativeRectToViewportRelativeRect?await l.convertOffsetParentRelativeRectToViewportRelativeRect({elements:p,rect:T,offsetParent:j,strategy:g}):T);return{top:(y.top-R.top+k.top)/N.y,bottom:(R.bottom-y.bottom+k.bottom)/N.y,left:(y.left-R.left+k.left)/N.x,right:(R.right-y.right+k.right)/N.x}}const Xk=50,Zk=async(n,r,i)=>{const{placement:s="bottom",strategy:c="absolute",middleware:l=[],platform:d}=i,p=d.detectOverflow?d:{...d,detectOverflow:Gk},g=await(d.isRTL==null?void 0:d.isRTL(r));let v=await d.getElementRects({reference:n,floating:r,strategy:c}),{x:w,y:h}=Tb(v,s,g),_=s,x=0;const k={};for(let b=0;b<l.length;b++){const E=l[b];if(!E)continue;const{name:y,fn:T}=E,{x:j,y:N,data:R,reset:U}=await T({x:w,y:h,initialPlacement:s,placement:_,strategy:c,middlewareData:k,rects:v,platform:p,elements:{reference:n,floating:r}});w=j??w,h=N??h,k[y]={...k[y],...R},U&&x<Xk&&(x++,typeof U=="object"&&(U.placement&&(_=U.placement),U.rects&&(v=U.rects===!0?await d.getElementRects({reference:n,floating:r,strategy:c}):U.rects),{x:w,y:h}=Tb(v,_,g)),b=-1)}return{x:w,y:h,placement:_,strategy:c,middlewareData:k}},Kk=function(n){return n===void 0&&(n={}),{name:"flip",options:n,async fn(r){var i,s;const{placement:c,middlewareData:l,rects:d,initialPlacement:p,platform:g,elements:v}=r,{mainAxis:w=!0,crossAxis:h=!0,fallbackPlacements:_,fallbackStrategy:x="bestFit",fallbackAxisSideDirection:k="none",flipAlignment:b=!0,...E}=Za(n,r);if((i=l.arrow)!=null&&i.alignmentOffset)return{};const y=kn(c),T=Xn(p),j=kn(p)===p,N=await(g.isRTL==null?void 0:g.isRTL(v.floating)),R=_||(j||!b?[dc(p)]:pk(p)),U=k!=="none";!_&&U&&R.push(...vk(p,b,k,N));const L=[p,...R],z=await g.detectOverflow(r,E),P=[];let K=((s=l.flip)==null?void 0:s.overflows)||[];if(w&&P.push(z[y]),h){const S=fk(c,d,N);P.push(z[S[0]],z[S[1]])}if(K=[...K,{placement:c,overflows:P}],!P.every(S=>S<=0)){var oe,B;const S=(((oe=l.flip)==null?void 0:oe.index)||0)+1,D=L[S];if(D&&(!(h==="alignment"?T!==Xn(D):!1)||K.every(W=>Xn(W.placement)===T?W.overflows[0]>0:!0)))return{data:{index:S,overflows:K},reset:{placement:D}};let I=(B=K.filter(V=>V.overflows[0]<=0).sort((V,W)=>V.overflows[1]-W.overflows[1])[0])==null?void 0:B.placement;if(!I)switch(x){case"bestFit":{var Z;const V=(Z=K.filter(W=>{if(U){const O=Xn(W.placement);return O===T||O==="y"}return!0}).map(W=>[W.placement,W.overflows.filter(O=>O>0).reduce((O,F)=>O+F,0)]).sort((W,O)=>W[1]-O[1])[0])==null?void 0:Z[0];V&&(I=V);break}case"initialPlacement":I=p;break}if(c!==I)return{reset:{placement:I}}}return{}}}};function _b(n,r){return{top:n.top-r.height,right:n.right-r.width,bottom:n.bottom-r.height,left:n.left-r.width}}function Ab(n){return uk.some(r=>n[r]>=0)}const Wk=function(n){return n===void 0&&(n={}),{name:"hide",options:n,async fn(r){const{rects:i,platform:s}=r,{strategy:c="referenceHidden",...l}=Za(n,r);switch(c){case"referenceHidden":{const d=await s.detectOverflow(r,{...l,elementContext:"reference"}),p=_b(d,i.reference);return{data:{referenceHiddenOffsets:p,referenceHidden:Ab(p)}}}case"escaped":{const d=await s.detectOverflow(r,{...l,altBoundary:!0}),p=_b(d,i.floating);return{data:{escapedOffsets:p,escaped:Ab(p)}}}default:return{}}}}},Kx=new Set(["left","top"]);async function Qk(n,r){const{placement:i,platform:s,elements:c}=n,l=await(s.isRTL==null?void 0:s.isRTL(c.floating)),d=kn(i),p=Ci(i),g=Xn(i)==="y",v=Kx.has(d)?-1:1,w=l&&g?-1:1,h=Za(r,n);let{mainAxis:_,crossAxis:x,alignmentAxis:k}=typeof h=="number"?{mainAxis:h,crossAxis:0,alignmentAxis:null}:{mainAxis:h.mainAxis||0,crossAxis:h.crossAxis||0,alignmentAxis:h.alignmentAxis};return p&&typeof k=="number"&&(x=p==="end"?k*-1:k),g?{x:x*w,y:_*v}:{x:_*v,y:x*w}}const Jk=function(n){return n===void 0&&(n=0),{name:"offset",options:n,async fn(r){var i,s;const{x:c,y:l,placement:d,middlewareData:p}=r,g=await Qk(r,n);return d===((i=p.offset)==null?void 0:i.placement)&&(s=p.arrow)!=null&&s.alignmentOffset?{}:{x:c+g.x,y:l+g.y,data:{...g,placement:d}}}}},$k=function(n){return n===void 0&&(n={}),{name:"shift",options:n,async fn(r){const{x:i,y:s,placement:c,platform:l}=r,{mainAxis:d=!0,crossAxis:p=!1,limiter:g={fn:y=>{let{x:T,y:j}=y;return{x:T,y:j}}},...v}=Za(n,r),w={x:i,y:s},h=await l.detectOverflow(r,v),_=Xn(kn(c)),x=Ep(_);let k=w[x],b=w[_];if(d){const y=x==="y"?"top":"left",T=x==="y"?"bottom":"right",j=k+h[y],N=k-h[T];k=Ff(j,k,N)}if(p){const y=_==="y"?"top":"left",T=_==="y"?"bottom":"right",j=b+h[y],N=b-h[T];b=Ff(j,b,N)}const E=g.fn({...r,[x]:k,[_]:b});return{...E,data:{x:E.x-i,y:E.y-s,enabled:{[x]:d,[_]:p}}}}}},eT=function(n){return n===void 0&&(n={}),{options:n,fn(r){const{x:i,y:s,placement:c,rects:l,middlewareData:d}=r,{offset:p=0,mainAxis:g=!0,crossAxis:v=!0}=Za(n,r),w={x:i,y:s},h=Xn(c),_=Ep(h);let x=w[_],k=w[h];const b=Za(p,r),E=typeof b=="number"?{mainAxis:b,crossAxis:0}:{mainAxis:0,crossAxis:0,...b};if(g){const j=_==="y"?"height":"width",N=l.reference[_]-l.floating[j]+E.mainAxis,R=l.reference[_]+l.reference[j]-E.mainAxis;x<N?x=N:x>R&&(x=R)}if(v){var y,T;const j=_==="y"?"width":"height",N=Kx.has(kn(c)),R=l.reference[h]-l.floating[j]+(N&&((y=d.offset)==null?void 0:y[h])||0)+(N?0:E.crossAxis),U=l.reference[h]+l.reference[j]+(N?0:((T=d.offset)==null?void 0:T[h])||0)-(N?E.crossAxis:0);k<R?k=R:k>U&&(k=U)}return{[_]:x,[h]:k}}}},tT=function(n){return n===void 0&&(n={}),{name:"size",options:n,async fn(r){var i,s;const{placement:c,rects:l,platform:d,elements:p}=r,{apply:g=()=>{},...v}=Za(n,r),w=await d.detectOverflow(r,v),h=kn(c),_=Ci(c),x=Xn(c)==="y",{width:k,height:b}=l.floating;let E,y;h==="top"||h==="bottom"?(E=h,y=_===(await(d.isRTL==null?void 0:d.isRTL(p.floating))?"start":"end")?"left":"right"):(y=h,E=_==="end"?"top":"bottom");const T=b-w.top-w.bottom,j=k-w.left-w.right,N=to(b-w[E],T),R=to(k-w[y],j),U=!r.middlewareData.shift;let L=N,z=R;if((i=r.middlewareData.shift)!=null&&i.enabled.x&&(z=j),(s=r.middlewareData.shift)!=null&&s.enabled.y&&(L=T),U&&!_){const K=zn(w.left,0),oe=zn(w.right,0),B=zn(w.top,0),Z=zn(w.bottom,0);x?z=k-2*(K!==0||oe!==0?K+oe:zn(w.left,w.right)):L=b-2*(B!==0||Z!==0?B+Z:zn(w.top,w.bottom))}await g({...r,availableWidth:z,availableHeight:L});const P=await d.getDimensions(p.floating);return k!==P.width||b!==P.height?{reset:{rects:!0}}:{}}}};function Wx(n){const r=Dn(n);let i=parseFloat(r.width)||0,s=parseFloat(r.height)||0;const c=Pt(n),l=c?n.offsetWidth:i,d=c?n.offsetHeight:s,p=uc(i)!==l||uc(s)!==d;return p&&(i=l,s=d),{width:i,height:s,$:p}}function Cp(n){return gt(n)?n:n.contextElement}function Wr(n){const r=Cp(n);if(!Pt(r))return ha(1);const i=r.getBoundingClientRect(),{width:s,height:c,$:l}=Wx(r);let d=(l?uc(i.width):i.width)/s,p=(l?uc(i.height):i.height)/c;return(!d||!Number.isFinite(d))&&(d=1),(!p||!Number.isFinite(p))&&(p=1),{x:d,y:p}}const nT=ha(0);function Qx(n){const r=en(n);return!kc()||!r.visualViewport?nT:{x:r.visualViewport.offsetLeft,y:r.visualViewport.offsetTop}}function aT(n,r,i){return r===void 0&&(r=!1),!i||r&&i!==en(n)?!1:r}function tr(n,r,i,s){r===void 0&&(r=!1),i===void 0&&(i=!1);const c=n.getBoundingClientRect(),l=Cp(n);let d=ha(1);r&&(s?gt(s)&&(d=Wr(s)):d=Wr(n));const p=aT(l,i,s)?Qx(l):ha(0);let g=(c.left+p.x)/d.x,v=(c.top+p.y)/d.y,w=c.width/d.x,h=c.height/d.y;if(l){const _=en(l),x=s&&gt(s)?en(s):s;let k=_,b=Df(k);for(;b&&s&&x!==k;){const E=Wr(b),y=b.getBoundingClientRect(),T=Dn(b),j=y.left+(b.clientLeft+parseFloat(T.paddingLeft))*E.x,N=y.top+(b.clientTop+parseFloat(T.paddingTop))*E.y;g*=E.x,v*=E.y,w*=E.x,h*=E.y,g+=j,v+=N,k=en(b),b=Df(k)}}return fc({width:w,height:h,x:g,y:v})}function Ac(n,r){const i=Tc(n).scrollLeft;return r?r.left+i:tr(ya(n)).left+i}function Jx(n,r){const i=n.getBoundingClientRect(),s=i.left+r.scrollLeft-Ac(n,i),c=i.top+r.scrollTop;return{x:s,y:c}}function iT(n){let{elements:r,rect:i,offsetParent:s,strategy:c}=n;const l=c==="fixed",d=ya(s),p=r?Sc(r.floating):!1;if(s===d||p&&l)return i;let g={scrollLeft:0,scrollTop:0},v=ha(1);const w=ha(0),h=Pt(s);if((h||!h&&!l)&&((dn(s)!=="body"||_i(d))&&(g=Tc(s)),h)){const x=tr(s);v=Wr(s),w.x=x.x+s.clientLeft,w.y=x.y+s.clientTop}const _=d&&!h&&!l?Jx(d,g):ha(0);return{width:i.width*v.x,height:i.height*v.y,x:i.x*v.x-g.scrollLeft*v.x+w.x+_.x,y:i.y*v.y-g.scrollTop*v.y+w.y+_.y}}function rT(n){return Array.from(n.getClientRects())}function oT(n){const r=ya(n),i=Tc(n),s=n.ownerDocument.body,c=zn(r.scrollWidth,r.clientWidth,s.scrollWidth,s.clientWidth),l=zn(r.scrollHeight,r.clientHeight,s.scrollHeight,s.clientHeight);let d=-i.scrollLeft+Ac(n);const p=-i.scrollTop;return Dn(s).direction==="rtl"&&(d+=zn(r.clientWidth,s.clientWidth)-c),{width:c,height:l,x:d,y:p}}const Cb=25;function sT(n,r){const i=en(n),s=ya(n),c=i.visualViewport;let l=s.clientWidth,d=s.clientHeight,p=0,g=0;if(c){l=c.width,d=c.height;const w=kc();(!w||w&&r==="fixed")&&(p=c.offsetLeft,g=c.offsetTop)}const v=Ac(s);if(v<=0){const w=s.ownerDocument,h=w.body,_=getComputedStyle(h),x=w.compatMode==="CSS1Compat"&&parseFloat(_.marginLeft)+parseFloat(_.marginRight)||0,k=Math.abs(s.clientWidth-h.clientWidth-x);k<=Cb&&(l-=k)}else v<=Cb&&(l+=v);return{width:l,height:d,x:p,y:g}}function lT(n,r){const i=tr(n,!0,r==="fixed"),s=i.top+n.clientTop,c=i.left+n.clientLeft,l=Pt(n)?Wr(n):ha(1),d=n.clientWidth*l.x,p=n.clientHeight*l.y,g=c*l.x,v=s*l.y;return{width:d,height:p,x:g,y:v}}function jb(n,r,i){let s;if(r==="viewport")s=sT(n,i);else if(r==="document")s=oT(ya(n));else if(gt(r))s=lT(r,i);else{const c=Qx(n);s={x:r.x-c.x,y:r.y-c.y,width:r.width,height:r.height}}return fc(s)}function $x(n,r){const i=Ga(n);return i===r||!gt(i)||Va(i)?!1:Dn(i).position==="fixed"||$x(i,r)}function cT(n,r){const i=r.get(n);if(i)return i;let s=us(n,[],!1).filter(p=>gt(p)&&dn(p)!=="body"),c=null;const l=Dn(n).position==="fixed";let d=l?Ga(n):n;for(;gt(d)&&!Va(d);){const p=Dn(d),g=up(d);!g&&p.position==="fixed"&&(c=null),(l?!g&&!c:!g&&p.position==="static"&&!!c&&(c.position==="absolute"||c.position==="fixed")||_i(d)&&!g&&$x(n,d))?s=s.filter(w=>w!==d):c=p,d=Ga(d)}return r.set(n,s),s}function uT(n){let{element:r,boundary:i,rootBoundary:s,strategy:c}=n;const d=[...i==="clippingAncestors"?Sc(r)?[]:cT(r,this._c):[].concat(i),s],p=jb(r,d[0],c);let g=p.top,v=p.right,w=p.bottom,h=p.left;for(let _=1;_<d.length;_++){const x=jb(r,d[_],c);g=zn(x.top,g),v=to(x.right,v),w=to(x.bottom,w),h=zn(x.left,h)}return{width:v-h,height:w-g,x:h,y:g}}function dT(n){const{width:r,height:i}=Wx(n);return{width:r,height:i}}function fT(n,r,i){const s=Pt(r),c=ya(r),l=i==="fixed",d=tr(n,!0,l,r);let p={scrollLeft:0,scrollTop:0};const g=ha(0);function v(){g.x=Ac(c)}if(s||!s&&!l)if((dn(r)!=="body"||_i(c))&&(p=Tc(r)),s){const x=tr(r,!0,l,r);g.x=x.x+r.clientLeft,g.y=x.y+r.clientTop}else c&&v();l&&!s&&c&&v();const w=c&&!s&&!l?Jx(c,p):ha(0),h=d.left+p.scrollLeft-g.x-w.x,_=d.top+p.scrollTop-g.y-w.y;return{x:h,y:_,width:d.width,height:d.height}}function sf(n){return Dn(n).position==="static"}function Nb(n,r){if(!Pt(n)||Dn(n).position==="fixed")return null;if(r)return r(n);let i=n.offsetParent;return ya(n)===i&&(i=i.ownerDocument.body),i}function ey(n,r){const i=en(n);if(Sc(n))return i;if(!Pt(n)){let c=Ga(n);for(;c&&!Va(c);){if(gt(c)&&!sf(c))return c;c=Ga(c)}return i}let s=Nb(n,r);for(;s&&HE(s)&&sf(s);)s=Nb(s,r);return s&&Va(s)&&sf(s)&&!up(s)?i:s||YE(n)||i}const pT=async function(n){const r=this.getOffsetParent||ey,i=this.getDimensions,s=await i(n.floating);return{reference:fT(n.reference,await r(n.floating),n.strategy),floating:{x:0,y:0,width:s.width,height:s.height}}};function mT(n){return Dn(n).direction==="rtl"}const hT={convertOffsetParentRelativeRectToViewportRelativeRect:iT,getDocumentElement:ya,getClippingRect:uT,getOffsetParent:ey,getElementRects:pT,getClientRects:rT,getDimensions:dT,getScale:Wr,isElement:gt,isRTL:mT};function ty(n,r){return n.x===r.x&&n.y===r.y&&n.width===r.width&&n.height===r.height}function gT(n,r){let i=null,s;const c=ya(n);function l(){var p;clearTimeout(s),(p=i)==null||p.disconnect(),i=null}function d(p,g){p===void 0&&(p=!1),g===void 0&&(g=1),l();const v=n.getBoundingClientRect(),{left:w,top:h,width:_,height:x}=v;if(p||r(),!_||!x)return;const k=Ul(h),b=Ul(c.clientWidth-(w+_)),E=Ul(c.clientHeight-(h+x)),y=Ul(w),j={rootMargin:-k+"px "+-b+"px "+-E+"px "+-y+"px",threshold:zn(0,to(1,g))||1};let N=!0;function R(U){const L=U[0].intersectionRatio;if(L!==g){if(!N)return d();L?d(!1,L):s=setTimeout(()=>{d(!1,1e-7)},1e3)}L===1&&!ty(v,n.getBoundingClientRect())&&d(),N=!1}try{i=new IntersectionObserver(R,{...j,root:c.ownerDocument})}catch{i=new IntersectionObserver(R,j)}i.observe(n)}return d(!0),l}function Rb(n,r,i,s){s===void 0&&(s={});const{ancestorScroll:c=!0,ancestorResize:l=!0,elementResize:d=typeof ResizeObserver=="function",layoutShift:p=typeof IntersectionObserver=="function",animationFrame:g=!1}=s,v=Cp(n),w=c||l?[...v?us(v):[],...r?us(r):[]]:[];w.forEach(y=>{c&&y.addEventListener("scroll",i,{passive:!0}),l&&y.addEventListener("resize",i)});const h=v&&p?gT(v,i):null;let _=-1,x=null;d&&(x=new ResizeObserver(y=>{let[T]=y;T&&T.target===v&&x&&r&&(x.unobserve(r),cancelAnimationFrame(_),_=requestAnimationFrame(()=>{var j;(j=x)==null||j.observe(r)})),i()}),v&&!g&&x.observe(v),r&&x.observe(r));let k,b=g?tr(n):null;g&&E();function E(){const y=tr(n);b&&!ty(b,y)&&i(),b=y,k=requestAnimationFrame(E)}return i(),()=>{var y;w.forEach(T=>{c&&T.removeEventListener("scroll",i),l&&T.removeEventListener("resize",i)}),h==null||h(),(y=x)==null||y.disconnect(),x=null,g&&cancelAnimationFrame(k)}}const vT=Jk,bT=$k,xT=Kk,yT=tT,wT=Wk,ET=eT,ST=(n,r,i)=>{const s=new Map,c={platform:hT,...i},l={...c.platform,_c:s};return Zk(n,r,{...c,platform:l})};var kT=typeof document<"u",TT=function(){},Jl=kT?M.useLayoutEffect:TT;function mc(n,r){if(n===r)return!0;if(typeof n!=typeof r)return!1;if(typeof n=="function"&&n.toString()===r.toString())return!0;let i,s,c;if(n&&r&&typeof n=="object"){if(Array.isArray(n)){if(i=n.length,i!==r.length)return!1;for(s=i;s--!==0;)if(!mc(n[s],r[s]))return!1;return!0}if(c=Object.keys(n),i=c.length,i!==Object.keys(r).length)return!1;for(s=i;s--!==0;)if(!{}.hasOwnProperty.call(r,c[s]))return!1;for(s=i;s--!==0;){const l=c[s];if(!(l==="_owner"&&n.$$typeof)&&!mc(n[l],r[l]))return!1}return!0}return n!==n&&r!==r}function ny(n){return typeof window>"u"?1:(n.ownerDocument.defaultView||window).devicePixelRatio||1}function Ob(n,r){const i=ny(n);return Math.round(r*i)/i}function lf(n){const r=M.useRef(n);return Jl(()=>{r.current=n}),r}function _T(n){n===void 0&&(n={});const{placement:r="bottom",strategy:i="absolute",middleware:s=[],platform:c,elements:{reference:l,floating:d}={},transform:p=!0,whileElementsMounted:g,open:v}=n,[w,h]=M.useState({x:0,y:0,strategy:i,placement:r,middlewareData:{},isPositioned:!1}),[_,x]=M.useState(s);mc(_,s)||x(s);const[k,b]=M.useState(null),[E,y]=M.useState(null),T=M.useCallback(W=>{W!==U.current&&(U.current=W,b(W))},[]),j=M.useCallback(W=>{W!==L.current&&(L.current=W,y(W))},[]),N=l||k,R=d||E,U=M.useRef(null),L=M.useRef(null),z=M.useRef(w),P=g!=null,K=lf(g),oe=lf(c),B=lf(v),Z=M.useCallback(()=>{if(!U.current||!L.current)return;const W={placement:r,strategy:i,middleware:_};oe.current&&(W.platform=oe.current),ST(U.current,L.current,W).then(O=>{const F={...O,isPositioned:B.current!==!1};S.current&&!mc(z.current,F)&&(z.current=F,Xa.flushSync(()=>{h(F)}))})},[_,r,i,oe,B]);Jl(()=>{v===!1&&z.current.isPositioned&&(z.current.isPositioned=!1,h(W=>({...W,isPositioned:!1})))},[v]);const S=M.useRef(!1);Jl(()=>(S.current=!0,()=>{S.current=!1}),[]),Jl(()=>{if(N&&(U.current=N),R&&(L.current=R),N&&R){if(K.current)return K.current(N,R,Z);Z()}},[N,R,Z,K,P]);const D=M.useMemo(()=>({reference:U,floating:L,setReference:T,setFloating:j}),[T,j]),I=M.useMemo(()=>({reference:N,floating:R}),[N,R]),V=M.useMemo(()=>{const W={position:i,left:0,top:0};if(!I.floating)return W;const O=Ob(I.floating,w.x),F=Ob(I.floating,w.y);return p?{...W,transform:"translate("+O+"px, "+F+"px)",...ny(I.floating)>=1.5&&{willChange:"transform"}}:{position:i,left:O,top:F}},[i,p,I.floating,w.x,w.y]);return M.useMemo(()=>({...w,update:Z,refs:D,elements:I,floatingStyles:V}),[w,Z,D,I,V])}const AT=(n,r)=>{const i=vT(n);return{name:i.name,fn:i.fn,options:[n,r]}},CT=(n,r)=>{const i=bT(n);return{name:i.name,fn:i.fn,options:[n,r]}},jT=(n,r)=>({fn:ET(n).fn,options:[n,r]}),NT=(n,r)=>{const i=xT(n);return{name:i.name,fn:i.fn,options:[n,r]}},RT=(n,r)=>{const i=yT(n);return{name:i.name,fn:i.fn,options:[n,r]}},OT=(n,r)=>{const i=wT(n);return{name:i.name,fn:i.fn,options:[n,r]}},bt=(n,r,i,s,c,l,...d)=>{if(d.length>0)throw new Error(wa(1));let p;if(n)p=n;else throw new Error("Missing arguments");return p};var cf={exports:{}},uf={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zb;function zT(){if(zb)return uf;zb=1;var n=nr();function r(h,_){return h===_&&(h!==0||1/h===1/_)||h!==h&&_!==_}var i=typeof Object.is=="function"?Object.is:r,s=n.useState,c=n.useEffect,l=n.useLayoutEffect,d=n.useDebugValue;function p(h,_){var x=_(),k=s({inst:{value:x,getSnapshot:_}}),b=k[0].inst,E=k[1];return l(function(){b.value=x,b.getSnapshot=_,g(b)&&E({inst:b})},[h,x,_]),c(function(){return g(b)&&E({inst:b}),h(function(){g(b)&&E({inst:b})})},[h]),d(x),x}function g(h){var _=h.getSnapshot;h=h.value;try{var x=_();return!i(h,x)}catch{return!0}}function v(h,_){return _()}var w=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?v:p;return uf.useSyncExternalStore=n.useSyncExternalStore!==void 0?n.useSyncExternalStore:w,uf}var Mb;function ay(){return Mb||(Mb=1,cf.exports=zT()),cf.exports}var MT=ay(),df={exports:{}},ff={};/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Db;function DT(){if(Db)return ff;Db=1;var n=nr(),r=ay();function i(v,w){return v===w&&(v!==0||1/v===1/w)||v!==v&&w!==w}var s=typeof Object.is=="function"?Object.is:i,c=r.useSyncExternalStore,l=n.useRef,d=n.useEffect,p=n.useMemo,g=n.useDebugValue;return ff.useSyncExternalStoreWithSelector=function(v,w,h,_,x){var k=l(null);if(k.current===null){var b={hasValue:!1,value:null};k.current=b}else b=k.current;k=p(function(){function y(U){if(!T){if(T=!0,j=U,U=_(U),x!==void 0&&b.hasValue){var L=b.value;if(x(L,U))return N=L}return N=U}if(L=N,s(j,U))return L;var z=_(U);return x!==void 0&&x(L,z)?(j=U,L):(j=U,N=z)}var T=!1,j,N,R=h===void 0?null:h;return[function(){return y(w())},R===null?void 0:function(){return y(R())}]},[w,h,_,x]);var E=c(v,k[0],k[1]);return d(function(){b.hasValue=!0,b.value=E},[E]),g(E),E},ff}var Ib;function IT(){return Ib||(Ib=1,df.exports=DT()),df.exports}var BT=IT();const LT=mp(19),UT=LT?qT:HT;function iy(n,r,i,s,c){return UT(n,r,i,s,c)}function PT(n,r,i,s,c){const l=M.useCallback(()=>r(n.getSnapshot(),i,s,c),[n,r,i,s,c]);return MT.useSyncExternalStore(n.subscribe,l,l)}function qT(n,r,i,s,c){return PT(n,r,i,s,c)}function HT(n,r,i,s,c){return BT.useSyncExternalStoreWithSelector(n.subscribe,n.getSnapshot,n.getSnapshot,l=>r(l,i,s,c))}class FT{constructor(r){kt(this,"subscribe",r=>(this.listeners.add(r),()=>{this.listeners.delete(r)}));kt(this,"getSnapshot",()=>this.state);this.state=r,this.listeners=new Set,this.updateTick=0}setState(r){if(this.state===r)return;this.state=r,this.updateTick+=1;const i=this.updateTick;for(const s of this.listeners){if(i!==this.updateTick)return;s(r)}}update(r){for(const i in r)if(!Object.is(this.state[i],r[i])){this.setState({...this.state,...r});return}}set(r,i){Object.is(this.state[r],i)||this.setState({...this.state,[r]:i})}notifyAll(){const r={...this.state};this.setState(r)}use(r,i,s,c){return iy(this,r,i,s,c)}}class ry extends FT{constructor(r,i={},s){super(r),this.context=i,this.selectors=s}useSyncedValue(r,i){M.useDebugValue(r),it(()=>{this.state[r]!==i&&this.set(r,i)},[r,i])}useSyncedValueWithCleanup(r,i){const s=this;it(()=>(s.state[r]!==i&&s.set(r,i),()=>{s.set(r,void 0)}),[s,r,i])}useSyncedValues(r){const i=this,s=Object.values(r);it(()=>{i.update(r)},[i,...s])}useControlledProp(r,i){M.useDebugValue(r);const s=i!==void 0;it(()=>{s&&!Object.is(this.state[r],i)&&super.setState({...this.state,[r]:i})},[r,i,s])}select(r,i,s,c){const l=this.selectors[r];return l(this.state,i,s,c)}useState(r,i,s,c){return M.useDebugValue(r),iy(this,this.selectors[r],i,s,c)}useContextCallback(r,i){M.useDebugValue(r);const s=et(i??pn);this.context[r]=s}useStateSetter(r){const i=M.useRef(void 0);return i.current===void 0&&(i.current=s=>{this.set(r,s)}),i.current}observe(r,i){let s;typeof r=="function"?s=r:s=this.selectors[r];let c=s(this.state);return i(c,c,this),this.subscribe(l=>{const d=s(l);if(!Object.is(c,d)){const p=c;c=d,i(d,p,this)}})}}const VT={open:bt(n=>n.open),transitionStatus:bt(n=>n.transitionStatus),domReferenceElement:bt(n=>n.domReferenceElement),referenceElement:bt(n=>n.positionReference??n.referenceElement),floatingElement:bt(n=>n.floatingElement),floatingId:bt(n=>n.floatingId)};class jp extends ry{constructor(i){const{syncOnly:s,nested:c,onOpenChange:l,triggerElements:d,...p}=i;super({...p,positionReference:p.referenceElement,domReferenceElement:p.referenceElement},{onOpenChange:l,dataRef:{current:{}},events:Gx(),nested:c,triggerElements:d},VT);kt(this,"syncOpenEvent",(i,s)=>{(!i||!this.state.open||s!=null&&Sx(s))&&(this.context.dataRef.current.openEvent=i?s:void 0)});kt(this,"dispatchOpenChange",(i,s)=>{this.syncOpenEvent(i,s.event);const c={open:i,reason:s.reason,nativeEvent:s.event,nested:this.context.nested,triggerElement:s.trigger};this.context.events.emit("openchange",c)});kt(this,"setOpen",(i,s)=>{var c,l,d,p;if(this.syncOnly){(l=(c=this.context).onOpenChange)==null||l.call(c,i,s);return}this.dispatchOpenChange(i,s),(p=(d=this.context).onOpenChange)==null||p.call(d,i,s)});this.syncOnly=s}}function YT(n,r=!1,i=!1){const[s,c]=M.useState(n&&r?"idle":void 0),[l,d]=M.useState(n);return n&&!l&&(d(!0),c("starting")),!n&&l&&s!=="ending"&&!i&&c("ending"),!n&&!l&&s==="ending"&&c(void 0),it(()=>{if(!n&&l&&s!=="ending"&&i){const p=pa.request(()=>{c("ending")});return()=>{pa.cancel(p)}}},[n,l,s,i]),it(()=>{if(!n||r)return;const p=pa.request(()=>{c(void 0)});return()=>{pa.cancel(p)}},[r,n]),it(()=>{if(!n||!r)return;n&&l&&s!=="idle"&&c("starting");const p=pa.request(()=>{c("idle")});return()=>{pa.cancel(p)}},[r,n,l,s]),{mounted:l,setMounted:d,transitionStatus:s}}let ps=(function(n){return n.startingStyle="data-starting-style",n.endingStyle="data-ending-style",n})({});const GT={[ps.startingStyle]:""},XT={[ps.endingStyle]:""},ZT={transitionStatus(n){return n==="starting"?GT:n==="ending"?XT:null}};function oy(n,r=!1,i=!0){const s=yp();return et((c,l=null)=>{s.cancel();const d=Fa(n);if(d==null)return;const p=d,g=()=>{Xa.flushSync(c)};if(typeof p.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){c();return}function v(){Promise.all(p.getAnimations().map(w=>w.finished)).then(()=>{l!=null&&l.aborted||g()}).catch(()=>{if(i){l!=null&&l.aborted||g();return}const w=p.getAnimations();!(l!=null&&l.aborted)&&w.length>0&&w.some(h=>h.pending||h.playState!=="finished")&&v()})}if(r){const w=ps.startingStyle;if(!p.hasAttribute(w)){s.request(v);return}const h=new MutationObserver(()=>{p.hasAttribute(w)||(h.disconnect(),v())});h.observe(p,{attributes:!0,attributeFilter:[w]}),l==null||l.addEventListener("abort",()=>h.disconnect(),{once:!0});return}s.request(v)})}function sy(n){const{enabled:r=!0,open:i,ref:s,onComplete:c}=n,l=et(c),d=oy(s,i,!1);M.useEffect(()=>{if(!r)return;const p=new AbortController;return d(l,p.signal),()=>{p.abort()}},[r,i,l,d])}function KT(n,r){const i=M.useRef(null),s=M.useRef(null);return M.useCallback(c=>{if(n!==void 0){if(i.current!==null){const l=i.current,d=s.current,p=r.context.triggerElements.getById(l);d&&p===d&&r.context.triggerElements.delete(l),i.current=null,s.current=null}c!==null&&(i.current=n,s.current=c,r.context.triggerElements.add(n,c))}},[r,n])}function WT(n,r,i,s){const c=i.useState("isMountedByTrigger",n),l=KT(n,i),d=et(p=>{if(l(p),!p||!i.select("open"))return;const g=i.select("activeTriggerId");if(g===n){i.update({activeTriggerElement:p,...s});return}g==null&&i.update({activeTriggerId:n,activeTriggerElement:p,...s})});return it(()=>{c&&i.update({activeTriggerElement:r.current,...s})},[c,i,r,...Object.values(s)]),{registerTrigger:d,isMountedByThisTrigger:c}}function QT(n){const r=n.useState("open");it(()=>{if(r&&!n.select("activeTriggerId")&&n.context.triggerElements.size===1){const i=n.context.triggerElements.entries().next();if(!i.done){const[s,c]=i.value;n.update({activeTriggerId:s,activeTriggerElement:c})}}},[r,n])}function JT(n,r,i){const{mounted:s,setMounted:c,transitionStatus:l}=YT(n);r.useSyncedValues({mounted:s,transitionStatus:l});const d=et(()=>{var g,v;c(!1),r.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1}),i==null||i(),(v=(g=r.context).onOpenChangeComplete)==null||v.call(g,!1)}),p=r.useState("preventUnmountingOnClose");return sy({enabled:!p,open:n,ref:r.context.popupRef,onComplete(){n||d()}}),{forceUnmount:d,transitionStatus:l}}class Np{constructor(){this.elementsSet=new Set,this.idMap=new Map}add(r,i){const s=this.idMap.get(r);s!==i&&(s!==void 0&&this.elementsSet.delete(s),this.elementsSet.add(i),this.idMap.set(r,i))}delete(r){const i=this.idMap.get(r);i&&(this.elementsSet.delete(i),this.idMap.delete(r))}hasElement(r){return this.elementsSet.has(r)}hasMatchingElement(r){for(const i of this.elementsSet)if(r(i))return!0;return!1}getById(r){return this.idMap.get(r)}entries(){return this.idMap.entries()}elements(){return this.elementsSet.values()}get size(){return this.idMap.size}}function $T(){return new jp({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:new Np,floatingId:"",syncOnly:!1,nested:!1,onOpenChange:void 0})}function e_(){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:$T(),preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:mn,inactiveTriggerProps:mn,popupProps:mn}}const ql=bt(n=>n.triggerIdProp??n.activeTriggerId),t_={open:bt(n=>n.openProp??n.open),mounted:bt(n=>n.mounted),transitionStatus:bt(n=>n.transitionStatus),floatingRootContext:bt(n=>n.floatingRootContext),preventUnmountingOnClose:bt(n=>n.preventUnmountingOnClose),payload:bt(n=>n.payload),activeTriggerId:ql,activeTriggerElement:bt(n=>n.mounted?n.activeTriggerElement:null),isTriggerActive:bt((n,r)=>r!==void 0&&ql(n)===r),isOpenedByTrigger:bt((n,r)=>r!==void 0&&ql(n)===r&&n.open),isMountedByTrigger:bt((n,r)=>r!==void 0&&ql(n)===r&&n.mounted),triggerProps:bt((n,r)=>r?n.activeTriggerProps:n.inactiveTriggerProps),popupProps:bt(n=>n.popupProps),popupElement:bt(n=>n.popupElement),positionerElement:bt(n=>n.positionerElement)};function n_(n){const{open:r=!1,onOpenChange:i,elements:s={}}=n,c=oo(),l=rr()!=null,d=Wn(()=>new jp({open:r,transitionStatus:void 0,onOpenChange:i,referenceElement:s.reference??null,floatingElement:s.floating??null,triggerElements:new Np,floatingId:c,syncOnly:!1,nested:l})).current;return it(()=>{const p={open:r,floatingId:c};s.reference!==void 0&&(p.referenceElement=s.reference,p.domReferenceElement=gt(s.reference)?s.reference:null),s.floating!==void 0&&(p.floatingElement=s.floating),d.update(p)},[r,c,s.reference,s.floating,d]),d.context.onOpenChange=i,d.context.nested=l,d}function a_(n={}){const{nodeId:r,externalTree:i}=n,s=n_(n),c=n.rootContext||s,l={reference:c.useState("referenceElement"),floating:c.useState("floatingElement"),domReference:c.useState("domReferenceElement")},[d,p]=M.useState(null),g=M.useRef(null),v=so(i);it(()=>{l.domReference&&(g.current=l.domReference)},[l.domReference]);const w=_T({...n,elements:{...l,...d&&{reference:d}}}),h=M.useCallback(z=>{const P=gt(z)?{getBoundingClientRect:()=>z.getBoundingClientRect(),getClientRects:()=>z.getClientRects(),contextElement:z}:z;p(P),w.refs.setReference(P)},[w.refs]),[_,x]=M.useState(void 0),[k,b]=M.useState(null);c.useSyncedValue("referenceElement",_??null);const E=gt(_)?_:null;c.useSyncedValue("domReferenceElement",_===void 0?l.domReference:E),c.useSyncedValue("floatingElement",k);const y=M.useCallback(z=>{(gt(z)||z===null)&&(g.current=z,x(z)),(gt(w.refs.reference.current)||w.refs.reference.current===null||z!==null&&!gt(z))&&w.refs.setReference(z)},[w.refs,x]),T=M.useCallback(z=>{b(z),w.refs.setFloating(z)},[w.refs]),j=M.useMemo(()=>({...w.refs,setReference:y,setFloating:T,setPositionReference:h,domReference:g}),[w.refs,y,T,h]),N=M.useMemo(()=>({...w.elements,domReference:l.domReference}),[w.elements,l.domReference]),R=c.useState("open"),U=c.useState("floatingId"),L=M.useMemo(()=>({...w,dataRef:c.context.dataRef,open:R,onOpenChange:c.setOpen,events:c.context.events,floatingId:U,refs:j,elements:N,nodeId:r,rootStore:c}),[w,j,N,r,c,R,U]);return it(()=>{c.context.dataRef.current.floatingContext=L;const z=v==null?void 0:v.nodesRef.current.find(P=>P.id===r);z&&(z.context=L)}),M.useMemo(()=>({...w,context:L,refs:j,elements:N,rootStore:c}),[w,j,N,L,c])}function i_(n){const{popupStore:r,treatPopupAsFloatingElement:i=!1,onOpenChange:s}=n,c=oo(),l=rr()!=null,d=r.useState("open"),p=r.useState("activeTriggerElement"),g=r.useState(i?"popupElement":"positionerElement"),v=r.context.triggerElements,w=Wn(()=>new jp({open:d,transitionStatus:void 0,referenceElement:p,floatingElement:g,triggerElements:v,onOpenChange:s,floatingId:c,syncOnly:!0,nested:l})).current;return it(()=>{const h={open:d,floatingId:c,referenceElement:p,floatingElement:g};gt(p)&&(h.domReferenceElement=p),w.state.positionReference===w.state.referenceElement&&(h.positionReference=p),w.update(h)},[d,c,p,g,w]),w.context.onOpenChange=s,w.context.nested=l,w}class Rp{constructor(){kt(this,"dispose",()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()});kt(this,"disposeEffect",()=>this.dispose);this.pointerType=void 0,this.interactedInside=!1,this.handler=void 0,this.blockMouseMove=!0,this.performedPointerEventsMutation=!1,this.pointerEventsScopeElement=null,this.pointerEventsReferenceElement=null,this.pointerEventsFloatingElement=null,this.restTimeoutPending=!1,this.openChangeTimeout=new ia,this.restTimeout=new ia,this.handleCloseOptions=void 0}static create(){return new Rp}}const hc=new WeakMap;function gc(n){var i,s,c;if(!n.performedPointerEventsMutation)return;const r=n.pointerEventsScopeElement;r&&hc.get(r)===n&&((i=n.pointerEventsScopeElement)==null||i.style.removeProperty("pointer-events"),(s=n.pointerEventsReferenceElement)==null||s.style.removeProperty("pointer-events"),(c=n.pointerEventsFloatingElement)==null||c.style.removeProperty("pointer-events"),hc.delete(r)),n.performedPointerEventsMutation=!1,n.pointerEventsScopeElement=null,n.pointerEventsReferenceElement=null,n.pointerEventsFloatingElement=null}function ly(n,r){const{scopeElement:i,referenceElement:s,floatingElement:c}=r,l=hc.get(i);l&&l!==n&&gc(l),gc(n),n.performedPointerEventsMutation=!0,n.pointerEventsScopeElement=i,n.pointerEventsReferenceElement=s,n.pointerEventsFloatingElement=c,hc.set(i,n),i.style.pointerEvents="none",s.style.pointerEvents="auto",c.style.pointerEvents="auto"}function cy(n){const r=Wn(Rp.create).current,i=n.context.dataRef.current;return i.hoverInteractionState||(i.hoverInteractionState=r),_c(i.hoverInteractionState.disposeEffect),i.hoverInteractionState}function r_(n,r={}){const i="rootStore"in n?n.rootStore:n,s=i.useState("open"),c=i.useState("floatingElement"),l=i.useState("domReferenceElement"),{dataRef:d}=i.context,{enabled:p=!0,closeDelay:g=0,nodeId:v}=r,w=cy(i),h=so(),_=rr(),x=et(()=>{var N;return kx((N=d.current.openEvent)==null?void 0:N.type,w.interactedInside)}),k=et(()=>{var R;const N=(R=d.current.openEvent)==null?void 0:R.type;return(N==null?void 0:N.includes("mouse"))&&N!=="mousedown"}),b=et(N=>Nx(N,i.context.triggerElements)),E=M.useCallback(N=>{const R=Pf(g,"close",w.pointerType),U=()=>{i.setOpen(!1,Yt(En,N)),h==null||h.events.emit("floating.closed",N)};R?w.openChangeTimeout.start(R,U):(w.openChangeTimeout.clear(),U())},[g,i,w,h]),y=et(()=>{gc(w)}),T=et(N=>{const R=Kn(N);if(!ck(R)){w.interactedInside=!1;return}w.interactedInside=(R==null?void 0:R.closest("[aria-haspopup]"))!=null});it(()=>{s||(w.pointerType=void 0,w.restTimeoutPending=!1,w.interactedInside=!1,y())},[s,w,y]),M.useEffect(()=>y,[y]),it(()=>{var N,R,U,L,z;if(p&&s&&(N=w.handleCloseOptions)!=null&&N.blockPointerEvents&&k()&&gt(l)&&c){const P=l,K=c,oe=Ot(c),B=(U=(R=h==null?void 0:h.nodesRef.current.find(S=>S.id===_))==null?void 0:R.context)==null?void 0:U.elements.floating;B&&(B.style.pointerEvents="");const Z=((z=(L=w.handleCloseOptions)==null?void 0:L.getScope)==null?void 0:z.call(L))??w.pointerEventsScopeElement??B??P.closest("[data-rootownerid]")??oe.body;return ly(w,{scopeElement:Z,referenceElement:P,floatingElement:K}),()=>{y()}}},[p,s,l,c,w,k,h,_,y]);const j=ba();M.useEffect(()=>{if(!p)return;function N(){w.openChangeTimeout.clear(),j.clear(),h==null||h.events.off("floating.closed",U),y()}function R(z){var B;if(h&&_&&ga(h.nodesRef.current,_).length>0){h.events.on("floating.closed",U);return}if(b(z.relatedTarget))return;const P=((B=d.current.floatingContext)==null?void 0:B.nodeId)??v,K=z.relatedTarget;if(!(h&&P&&gt(K)&&ga(h.nodesRef.current,P,!1).some(Z=>{var S;return ot((S=Z.context)==null?void 0:S.elements.floating,K)}))){if(w.handler){w.handler(z);return}y(),x()||E(z)}}function U(z){!h||!_||ga(h.nodesRef.current,_).length>0||j.start(0,()=>{h.events.off("floating.closed",U),i.setOpen(!1,Yt(En,z)),h.events.emit("floating.closed",z)})}const L=c;return Ya(L&&pt(L,"mouseenter",N),L&&pt(L,"mouseleave",R),L&&pt(L,"pointerdown",T,!0),()=>{h==null||h.events.off("floating.closed",U)})},[p,c,i,d,v,x,b,E,y,T,w,h,_,j])}const o_={current:null};function s_(n,r={}){var S;const i="rootStore"in n?n.rootStore:n,{dataRef:s,events:c}=i.context,{enabled:l=!0,delay:d=0,handleClose:p=null,mouseOnly:g=!1,restMs:v=0,move:w=!0,triggerElementRef:h=o_,externalTree:_,isActiveTrigger:x=!0,getHandleCloseContext:k,isClosing:b}=r,E=so(_),y=cy(i),T=M.useRef(!1),j=Gn(p),N=Gn(d),R=Gn(v),U=Gn(l),L=Gn(b);x&&(y.handleCloseOptions=(S=j.current)==null?void 0:S.__options);const z=et(()=>{var D;return kx((D=s.current.openEvent)==null?void 0:D.type,y.interactedInside)}),P=et(D=>Nx(D,i.context.triggerElements)),K=et((D,I,V)=>{const W=i.context.triggerElements;if(W.hasElement(I))return!D||!ot(D,I);if(!gt(V))return!1;const O=V;return W.hasMatchingElement(F=>ot(F,O))&&(!D||!ot(D,O))}),oe=et((D,I=!0)=>{const V=Pf(N.current,"close",y.pointerType);V?y.openChangeTimeout.start(V,()=>{i.setOpen(!1,Yt(En,D)),E==null||E.events.emit("floating.closed",D)}):I&&(y.openChangeTimeout.clear(),i.setOpen(!1,Yt(En,D)),E==null||E.events.emit("floating.closed",D))}),B=et(()=>{if(!y.handler)return;Ot(i.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),Z=et(()=>{gc(y)});return M.useEffect(()=>B,[B]),M.useEffect(()=>{if(!l)return;function D(I){I.open?T.current=!1:(T.current=I.reason===En,B(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return c.on("openchange",D),()=>{c.off("openchange",D)}},[l,c,y,B]),M.useEffect(()=>{if(!l)return;const D=h.current??(x?i.select("domReferenceElement"):null);if(!gt(D))return;function I(W){var je;if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,g&&!ds(y.pointerType))return;const O=db(R.current),F=Pf(N.current,"open",y.pointerType),X=Kn(W),H=W.currentTarget??null,te=i.select("domReferenceElement");let $=H;if(gt(X)&&!i.context.triggerElements.hasElement(X)){for(const C of i.context.triggerElements.elements())if(ot(C,X)){$=C;break}}gt(H)&&gt(te)&&!i.context.triggerElements.hasElement(H)&&ot(H,te)&&($=te);const J=$==null?!1:K(te,$,X),ce=i.select("open"),Se=((je=L.current)==null?void 0:je.call(L))??i.select("transitionStatus")==="ending",ue=!ce&&Se&&T.current,Ee=!J&&gt($)&&gt(te)&&ot(te,$)&&ue,Re=O>0&&!F,Me=J&&(ce||ue)||Ee,Ne=!ce||J;if(Me){i.setOpen(!0,Yt(En,W,$));return}Re||(F?y.openChangeTimeout.start(F,()=>{Ne&&i.setOpen(!0,Yt(En,W,$))}):Ne&&i.setOpen(!0,Yt(En,W,$)))}function V(W){if(z()){Z();return}B();const O=i.select("domReferenceElement"),F=Ot(O);y.restTimeout.clear(),y.restTimeoutPending=!1;const X=s.current.floatingContext??(k==null?void 0:k());if(P(W.relatedTarget))return;if(j.current&&X){i.select("open")||y.openChangeTimeout.clear();const $=h.current;y.handler=j.current({...X,tree:E,x:W.clientX,y:W.clientY,onClose(){Z(),B(),U.current&&!z()&&$===i.select("domReferenceElement")&&oe(W,!0)}}),F.addEventListener("mousemove",y.handler),y.handler(W);return}(y.pointerType==="touch"?!ot(i.select("floatingElement"),W.relatedTarget):!0)&&oe(W)}return w?Ya(pt(D,"mousemove",I,{once:!0}),pt(D,"mouseenter",I),pt(D,"mouseleave",V)):Ya(pt(D,"mouseenter",I),pt(D,"mouseleave",V))},[B,Z,s,N,oe,i,l,j,y,x,K,z,P,g,w,R,h,E,U,k,L]),M.useMemo(()=>{if(!l)return;function D(I){y.pointerType=I.pointerType}return{onPointerDown:D,onPointerEnter:D,onMouseMove(I){var $,J,ce;const{nativeEvent:V}=I,W=I.currentTarget,O=i.select("domReferenceElement"),F=i.select("open"),X=K(O,W,I.target);if(g&&!ds(y.pointerType))return;if(F&&X&&(($=y.handleCloseOptions)!=null&&$.blockPointerEvents)){const Se=i.select("floatingElement");if(Se){const ue=((ce=(J=y.handleCloseOptions)==null?void 0:J.getScope)==null?void 0:ce.call(J))??W.ownerDocument.body;ly(y,{scopeElement:ue,referenceElement:W,floatingElement:Se})}}const H=db(R.current);if(F&&!X||H===0||!X&&y.restTimeoutPending&&I.movementX**2+I.movementY**2<2)return;y.restTimeout.clear();function te(){if(y.restTimeoutPending=!1,z())return;const Se=i.select("open");!y.blockMouseMove&&(!Se||X)&&i.setOpen(!0,Yt(En,V,W))}y.pointerType==="touch"?Xa.flushSync(()=>{te()}):X&&F?te():(y.restTimeoutPending=!0,y.restTimeout.start(H,te))}}},[l,y,z,K,g,i,R])}function uy(n=[]){const r=n.map(v=>v==null?void 0:v.reference),i=n.map(v=>v==null?void 0:v.floating),s=n.map(v=>v==null?void 0:v.item),c=n.map(v=>v==null?void 0:v.trigger),l=M.useCallback(v=>Hl(v,n,"reference"),r),d=M.useCallback(v=>Hl(v,n,"floating"),i),p=M.useCallback(v=>Hl(v,n,"item"),s),g=M.useCallback(v=>Hl(v,n,"trigger"),c);return M.useMemo(()=>({getReferenceProps:l,getFloatingProps:d,getItemProps:p,getTriggerProps:g}),[l,d,p,g])}function Hl(n,r,i){var d;const s=new Map,c=i==="item",l={};i==="floating"&&(l.tabIndex=-1,l[qf]="");for(const p in n)c&&n&&(p===Ax||p===Cx)||(l[p]=n[p]);for(let p=0;p<r.length;p+=1){let g;const v=(d=r[p])==null?void 0:d[i];typeof v=="function"?g=n?v(n):null:g=v,g&&Bb(l,g,c,s)}return Bb(l,n,c,s),l}function Bb(n,r,i,s){var c;for(const l in r){const d=r[l];i&&(l===Ax||l===Cx)||(l.startsWith("on")?(s.has(l)||s.set(l,[]),typeof d=="function"&&((c=s.get(l))==null||c.push(d),n[l]=(...p)=>{var g;return(g=s.get(l))==null?void 0:g.map(v=>v(...p)).find(v=>v!==void 0)})):n[l]=d)}}const l_=new Map([["select","listbox"],["combobox","listbox"],["label",!1]]);function c_(n,r={}){const i="rootStore"in n?n.rootStore:n,s=i.useState("open"),c=i.useState("floatingId"),l=i.useState("domReferenceElement"),d=i.useState("floatingElement"),{role:p="dialog"}=r,g=oo(),v=(l==null?void 0:l.id)||g,w=M.useMemo(()=>{var T;return((T=Hf(d))==null?void 0:T.id)||c},[d,c]),h=l_.get(p)??p,x=rr()!=null,k=M.useMemo(()=>h==="tooltip"||p==="label"?mn:{"aria-haspopup":h==="alertdialog"?"dialog":h,"aria-expanded":"false",...h==="listbox"&&{role:"combobox"},...h==="menu"&&x&&{role:"menuitem"},...p==="select"&&{"aria-autocomplete":"none"},...p==="combobox"&&{"aria-autocomplete":"list"}},[h,x,p]),b=M.useMemo(()=>h==="tooltip"||p==="label"?{[`aria-${p==="label"?"labelledby":"describedby"}`]:s?w:void 0}:{...k,"aria-expanded":s?"true":"false","aria-controls":s?w:void 0,...h==="menu"&&{id:v}},[h,w,s,v,p,k]),E=M.useMemo(()=>{const T={id:w,...h&&{role:h}};return h==="tooltip"||p==="label"?T:{...T,...h==="menu"&&{"aria-labelledby":v}}},[h,w,v,p]),y=M.useCallback(({active:T,selected:j})=>{const N={role:"option",...T&&{id:`${w}-fui-option`}};switch(p){case"select":case"combobox":return{...N,"aria-selected":j}}return{}},[w,p]);return M.useMemo(()=>({reference:b,floating:E,item:y,trigger:k}),[b,E,k,y])}const Lb=.1,u_=Lb*Lb,Rt=.5;function Fl(n,r,i,s,c,l){return s>=r!=l>=r&&n<=(c-i)*(r-s)/(l-s)+i}function Vl(n,r,i,s,c,l,d,p,g,v){let w=!1;return Fl(n,r,i,s,c,l)&&(w=!w),Fl(n,r,c,l,d,p)&&(w=!w),Fl(n,r,d,p,g,v)&&(w=!w),Fl(n,r,g,v,i,s)&&(w=!w),w}function d_(n,r,i){return n>=i.x&&n<=i.x+i.width&&r>=i.y&&r<=i.y+i.height}function Yl(n,r,i,s,c,l){const d=Math.min(i,c),p=Math.max(i,c),g=Math.min(s,l),v=Math.max(s,l);return n>=d&&n<=p&&r>=g&&r<=v}function f_(n={}){const{blockPointerEvents:r=!1}=n,i=new ia,s=({x:c,y:l,placement:d,elements:p,onClose:g,nodeId:v,tree:w})=>{const h=d==null?void 0:d.split("-")[0];let _=!1,x=null,k=null,b=typeof performance<"u"?performance.now():0;function E(T,j){const N=performance.now(),R=N-b;if(x===null||k===null||R===0)return x=T,k=j,b=N,!1;const U=T-x,L=j-k,z=U*U+L*L,P=R*R*u_;return x=T,k=j,b=N,z<P}function y(){i.clear(),g()}return function(j){i.clear();const N=p.domReference,R=p.floating;if(!N||!R||h==null||c==null||l==null)return;const{clientX:U,clientY:L}=j,z=Kn(j),P=j.type==="mouseleave",K=ot(R,z),oe=ot(N,z);if(K&&(_=!0,!P))return;if(oe&&(_=!1,!P)){_=!0;return}if(P&&gt(j.relatedTarget)&&ot(R,j.relatedTarget))return;function B(){return!!(w&&ga(w.nodesRef.current,v).length>0)}function Z(){B()||y()}if(B())return;const S=N.getBoundingClientRect(),D=R.getBoundingClientRect(),I=c>D.right-D.width/2,V=l>D.bottom-D.height/2,W=D.width>S.width,O=D.height>S.height,F=(W?S:D).left,X=(W?S:D).right,H=(O?S:D).top,te=(O?S:D).bottom;if(h==="top"&&l>=S.bottom-1||h==="bottom"&&l<=S.top+1||h==="left"&&c>=S.right-1||h==="right"&&c<=S.left+1){Z();return}let $=!1;switch(h){case"top":$=Yl(U,L,F,S.top+1,X,D.bottom-1);break;case"bottom":$=Yl(U,L,F,D.top+1,X,S.bottom-1);break;case"left":$=Yl(U,L,D.right-1,te,S.left+1,H);break;case"right":$=Yl(U,L,S.right-1,te,D.left+1,H);break}if($)return;if(_&&!d_(U,L,S)){Z();return}if(!P&&E(U,L)){Z();return}let J=!1;switch(h){case"top":{const ce=W?Rt/2:Rt*4,Se=W||I?c+ce:c-ce,ue=W?c-ce:I?c+ce:c-ce,Ee=l+Rt+1,Re=I||W?D.bottom-Rt:D.top,Me=I?W?D.bottom-Rt:D.top:D.bottom-Rt;J=Vl(U,L,Se,Ee,ue,Ee,D.left,Re,D.right,Me);break}case"bottom":{const ce=W?Rt/2:Rt*4,Se=W||I?c+ce:c-ce,ue=W?c-ce:I?c+ce:c-ce,Ee=l-Rt,Re=I||W?D.top+Rt:D.bottom,Me=I?W?D.top+Rt:D.bottom:D.top+Rt;J=Vl(U,L,Se,Ee,ue,Ee,D.left,Re,D.right,Me);break}case"left":{const ce=O?Rt/2:Rt*4,Se=O||V?l+ce:l-ce,ue=O?l-ce:V?l+ce:l-ce,Ee=c+Rt+1,Re=V||O?D.right-Rt:D.left,Me=V?O?D.right-Rt:D.left:D.right-Rt;J=Vl(U,L,Re,D.top,Me,D.bottom,Ee,Se,Ee,ue);break}case"right":{const ce=O?Rt/2:Rt*4,Se=O||V?l+ce:l-ce,ue=O?l-ce:V?l+ce:l-ce,Ee=c-Rt,Re=V||O?D.left+Rt:D.right,Me=V?O?D.left+Rt:D.right:D.left+Rt;J=Vl(U,L,Ee,Se,Ee,ue,Re,D.top,Me,D.bottom);break}}J?_||i.start(40,Z):Z()}};return s.__options={...n,blockPointerEvents:r},s}const dy=M.createContext(void 0);function xs(n){const r=M.useContext(dy);if(r===void 0&&!n)throw new Error(wa(47));return r}function p_(){return{...e_(),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,stickIfOpen:!0,nested:!1,openOnHover:!1,closeDelay:0,hasViewport:!1}}const m_={...t_,disabled:bt(n=>n.disabled),instantType:bt(n=>n.instantType),openMethod:bt(n=>n.openMethod),openChangeReason:bt(n=>n.openChangeReason),modal:bt(n=>n.modal),focusManagerModal:bt(n=>n.focusManagerModal),stickIfOpen:bt(n=>n.stickIfOpen),titleElementId:bt(n=>n.titleElementId),descriptionElementId:bt(n=>n.descriptionElementId),openOnHover:bt(n=>n.openOnHover),closeDelay:bt(n=>n.closeDelay),hasViewport:bt(n=>n.hasViewport)};class Op extends ry{constructor(i){const s={...p_(),...i};s.open&&(i==null?void 0:i.mounted)===void 0&&(s.mounted=!0);super(s,{popupRef:M.createRef(),backdropRef:M.createRef(),internalBackdropRef:M.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:M.createRef(),beforeContentFocusGuardRef:M.createRef(),stickIfOpenTimeout:new ia,triggerElements:new Np},m_);kt(this,"setOpen",(i,s)=>{var g,v;const c=s.reason===En,l=s.reason===$r&&s.event.detail===0,d=!i&&(s.reason===_x||s.reason==null);if(s.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},(v=(g=this.context).onOpenChange)==null||v.call(g,i,s),s.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(i,s);const p=()=>{var _;const w={open:i,openChangeReason:s.reason},h=((_=s.trigger)==null?void 0:_.id)??null;(h||i)&&(w.activeTriggerId=h,w.activeTriggerElement=s.trigger??null),this.update(w)};c?(this.set("stickIfOpen",!0),this.context.stickIfOpenTimeout.start(p5,()=>{this.set("stickIfOpen",!1)}),Xa.flushSync(p)):p(),l||d?this.set("instantType",l?"click":"dismiss"):s.reason===fs?this.set("instantType","focus"):this.set("instantType",void 0)});kt(this,"disposeEffect",()=>this.context.stickIfOpenTimeout.disposeEffect())}static useStore(i,s){const c=Wn(()=>new Op(s)).current,l=i??c;return _c(c.disposeEffect),l}}function h_(n){const r=M.useRef(""),i=M.useCallback(c=>{c.defaultPrevented||(r.current=c.pointerType,n(c,c.pointerType))},[n]);return{onClick:M.useCallback(c=>{if(c.detail===0){n(c,"keyboard");return}"pointerType"in c?n(c,c.pointerType):n(c,r.current),r.current=""},[n]),onPointerDown:i}}function g_(n,r){const i=M.useRef(n),s=et(r);it(()=>{i.current!==n&&s(i.current)},[n,s]),it(()=>{i.current=n},[n])}function v_(n){const[r,i]=M.useState(null),s=et((d,p)=>{n||i(p||(Ex?"touch":""))});g_(n,d=>{d&&!n&&i(null)});const{onClick:c,onPointerDown:l}=h_(s);return M.useMemo(()=>({openMethod:r,triggerProps:{onClick:c,onPointerDown:l}}),[r,c,l])}function Ub({props:n}){const{children:r,open:i,defaultOpen:s=!1,onOpenChange:c,onOpenChangeComplete:l,modal:d=!1,handle:p,triggerId:g,defaultTriggerId:v=null}=n,w=Op.useStore(p==null?void 0:p.store,{modal:d,open:s,openProp:i,activeTriggerId:v,triggerIdProp:g});VS(()=>{i===void 0&&w.state.open===!1&&s===!0&&w.update({open:!0,activeTriggerId:v})}),w.useControlledProp("openProp",i),w.useControlledProp("triggerIdProp",g);const h=w.useState("open"),_=w.useState("payload");w.useContextCallback("onOpenChange",c),w.useContextCallback("onOpenChangeComplete",l);const{openMethod:x,triggerProps:k}=v_(h);QT(w);const{forceUnmount:b}=JT(h,w,()=>{w.update({stickIfOpen:!0,openChangeReason:null})});M.useEffect(()=>{h||w.context.stickIfOpenTimeout.clear()},[w,h]);const E=M.useCallback(B=>{const Z=Yt(B);return Z.preventUnmountOnClose=()=>{w.set("preventUnmountingOnClose",!0)},Z},[w]),y=M.useCallback(()=>{w.setOpen(!1,E(ak))},[w,E]);M.useImperativeHandle(n.actionsRef,()=>({unmount:b,close:y}),[b,y]);const T=i_({popupStore:w,onOpenChange:w.setOpen}),j=Yk(T,{outsidePressEvent:{mouse:d==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}}),N=c_(T),{getReferenceProps:R,getFloatingProps:U,getTriggerProps:L}=uy([j,N]),z=M.useMemo(()=>R(k),[R,k]),P=M.useMemo(()=>L(k),[L,k]),K=M.useMemo(()=>U(),[U]);w.useSyncedValues({modal:d,openMethod:x,activeTriggerProps:z,inactiveTriggerProps:P,popupProps:K,floatingRootContext:T,nested:rr()!=null});const oe=M.useMemo(()=>({store:w}),[w]);return f.jsx(dy.Provider,{value:oe,children:typeof r=="function"?r({payload:_}):r})}function b_(n){return xs(!0)?f.jsx(Ub,{props:n}):f.jsx(Dk,{children:f.jsx(Ub,{props:n})})}let zp=(function(n){return n.open="data-open",n.closed="data-closed",n[n.startingStyle=ps.startingStyle]="startingStyle",n[n.endingStyle=ps.endingStyle]="endingStyle",n.anchorHidden="data-anchor-hidden",n.side="data-side",n.align="data-align",n})({}),Xf=(function(n){return n.popupOpen="data-popup-open",n.pressed="data-pressed",n})({});const x_={[Xf.popupOpen]:""},y_={[Xf.popupOpen]:"",[Xf.pressed]:""},w_={[zp.open]:""},E_={[zp.closed]:""},S_={[zp.anchorHidden]:""},k_={open(n){return n?x_:null}},T_={open(n){return n?y_:null}},fy={open(n){return n?w_:E_},anchorHidden(n){return n?S_:null}},__=300;function Mp(n){return oo(n,"base-ui")}function A_(n,r){const i=M.useRef(null),s=et(l=>{Xa.flushSync(()=>{n.setOpen(!1,Yt(fs,l.nativeEvent,l.currentTarget))});const d=kk(i.current);d==null||d.focus()}),c=et(l=>{var p;const d=n.select("positionerElement");if(d&&Kr(l,d))(p=n.context.beforeContentFocusGuardRef.current)==null||p.focus();else{Xa.flushSync(()=>{n.setOpen(!1,Yt(fs,l.nativeEvent,l.currentTarget))});let g=Sk(n.context.triggerFocusTargetRef.current||r.current);for(;g!==null&&ot(d,g);){const v=g;if(g=_p(g),g===v)break}g==null||g.focus()}});return{preFocusGuardRef:i,handlePreFocusGuardFocus:s,handleFocusTargetFocus:c}}const C_=M.forwardRef(function(r,i){const{render:s,className:c,disabled:l=!1,nativeButton:d=!0,handle:p,payload:g,openOnHover:v=!1,delay:w=__,closeDelay:h=0,id:_,style:x,...k}=r,b=xs(!0),E=(p==null?void 0:p.store)??(b==null?void 0:b.store);if(!E)throw new Error(wa(74));const y=Mp(_),T=E.useState("isTriggerActive",y),j=E.useState("floatingRootContext"),N=E.useState("isOpenedByTrigger",y),R=M.useRef(null),{registerTrigger:U,isMountedByThisTrigger:L}=WT(y,R,E,{payload:g,disabled:l,openOnHover:v,closeDelay:h}),z=E.useState("openChangeReason"),P=E.useState("stickIfOpen"),K=E.useState("openMethod"),oe=E.useState("focusManagerModal"),B=s_(j,{enabled:j!=null&&v&&(K!=="touch"||z!==$r),mouseOnly:!0,move:!1,handleClose:f_(),restMs:w,delay:{close:h},triggerElementRef:R,isActiveTrigger:T,isClosing:()=>E.select("transitionStatus")==="ending"}),Z=qk(j,{enabled:j!=null,stickIfOpen:P}),S=uy([Z]),D=E.useState("triggerProps",L),I={disabled:l,open:N},{getButtonProps:V,buttonRef:W}=J0({disabled:l,native:d}),O=M.useMemo(()=>({open($){return $&&z===$r?T_.open($):k_.open($)}}),[z]),F=ra("button",r,{state:I,ref:[W,i,U,R],props:[S.getReferenceProps(),B,D,{[tx]:"",id:y},k,V],stateAttributesMapping:O}),{preFocusGuardRef:X,handlePreFocusGuardFocus:H,handleFocusTargetFocus:te}=A_(E,R);return T&&!oe?f.jsxs(M.Fragment,{children:[f.jsx(eo,{ref:X,onFocus:H}),f.jsx(M.Fragment,{children:F},y),f.jsx(eo,{ref:E.context.triggerFocusTargetRef,onFocus:te})]}):f.jsx(M.Fragment,{children:F},y)}),py=M.createContext(void 0);function j_(){const n=M.useContext(py);if(n===void 0)throw new Error(wa(45));return n}const N_=M.forwardRef(function(r,i){const{keepMounted:s=!1,...c}=r,{store:l}=xs();return l.useState("mounted")||s?f.jsx(py.Provider,{value:s,children:f.jsx(Rk,{ref:i,...c})}):null});function R_(n){return mp(19)?n:n?"true":void 0}const my=M.createContext(void 0);function O_(){const n=M.useContext(my);if(!n)throw new Error(wa(46));return n}const z_=M.createContext(void 0);function Dp(){const n=M.useContext(z_);return(n==null?void 0:n.direction)??"ltr"}const M_=n=>({name:"arrow",options:n,async fn(r){var O,F;const{x:i,y:s,placement:c,rects:l,platform:d,elements:p,middlewareData:g}=r,{element:v,padding:w=0,offsetParent:h="real"}=Za(n,r)||{};if(v==null)return{};const _=Rx(w),x={x:i,y:s},k=kp(c),b=Sp(k),E=await d.getDimensions(v),y=k==="y",T=y?"top":"left",j=y?"bottom":"right",N=y?"clientHeight":"clientWidth",R=l.reference[b]+l.reference[k]-x[k]-l.floating[b],U=x[k]-l.reference[k],L=h==="real"?await((O=d.getOffsetParent)==null?void 0:O.call(d,v)):p.floating;let z=p.floating[N]||l.floating[b];(!z||!await((F=d.isElement)==null?void 0:F.call(d,L)))&&(z=p.floating[N]||l.floating[b]);const P=R/2-U/2,K=z/2-E[b]/2-1,oe=Math.min(_[T],K),B=Math.min(_[j],K),Z=oe,S=z-E[b]-B,D=z/2-E[b]/2+P,I=Ff(Z,D,S),V=!g.arrow&&Ci(c)!=null&&D!==I&&l.reference[b]/2-(D<Z?oe:B)-E[b]/2<0,W=V?D<Z?D-Z:D-S:0;return{[k]:x[k]+W,data:{[k]:I,centerOffset:D-I-W,...V&&{alignmentOffset:W}},reset:V}}}),D_=(n,r)=>({...M_(n),options:[n,r]}),I_={name:"hide",async fn(n){var p;const{width:r,height:i,x:s,y:c}=n.rects.reference,l=r===0&&i===0&&s===0&&c===0;return{data:{referenceHidden:((p=(await OT().fn(n)).data)==null?void 0:p.referenceHidden)||l}}}},$l={sideX:"left",sideY:"top"},B_={name:"adaptiveOrigin",async fn(n){var T,j;const{x:r,y:i,rects:{floating:s},elements:{floating:c},platform:l,strategy:d,placement:p}=n,g=en(c),v=g.getComputedStyle(c);if(!(v.transitionDuration!=="0s"&&v.transitionDuration!==""))return{x:r,y:i,data:$l};const h=await((T=l.getOffsetParent)==null?void 0:T.call(l,c));let _={width:0,height:0};if(d==="fixed"&&(g!=null&&g.visualViewport))_={width:g.visualViewport.width,height:g.visualViewport.height};else if(h===g){const N=Ot(c);_={width:N.documentElement.clientWidth,height:N.documentElement.clientHeight}}else await((j=l.isElement)==null?void 0:j.call(l,h))&&(_=await l.getDimensions(h));const x=kn(p);let k=r,b=i;x==="left"&&(k=_.width-(r+s.width)),x==="top"&&(b=_.height-(i+s.height));const E=x==="left"?"right":$l.sideX,y=x==="top"?"bottom":$l.sideY;return{x:k,y:b,data:{sideX:E,sideY:y}}}};function hy(n,r,i){const s=n==="inline-start"||n==="inline-end";return{top:"top",right:s?i?"inline-start":"inline-end":"right",bottom:"bottom",left:s?i?"inline-end":"inline-start":"left"}[r]}function Pb(n,r,i){const{rects:s,placement:c}=n;return{side:hy(r,kn(c),i),align:Ci(c)||"center",anchor:{width:s.reference.width,height:s.reference.height},positioner:{width:s.floating.width,height:s.floating.height}}}function L_(n){var St,ht;const{anchor:r,positionMethod:i="absolute",side:s="bottom",sideOffset:c=0,align:l="center",alignOffset:d=0,collisionBoundary:p,collisionPadding:g=5,sticky:v=!1,arrowPadding:w=5,disableAnchorTracking:h=!1,keepMounted:_=!1,floatingRootContext:x,mounted:k,collisionAvoidance:b,shiftCrossAxis:E=!1,nodeId:y,adaptiveOrigin:T,lazyFlip:j=!1,externalTree:N}=n,[R,U]=M.useState(null);!k&&R!==null&&U(null);const L=b.side||"flip",z=b.align||"flip",P=b.fallbackAxisSide||"end",K=typeof r=="function"?r:void 0,oe=et(K),B=K?oe:r,Z=Gn(r),S=Gn(k),I=Dp()==="rtl",V=R||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":I?"left":"right","inline-start":I?"right":"left"}[s],W=l==="center"?V:`${V}-${l}`;let O=g;const F=1,X=s==="bottom"?F:0,H=s==="top"?F:0,te=s==="right"?F:0,$=s==="left"?F:0;typeof O=="number"?O={top:O+X,right:O+$,bottom:O+H,left:O+te}:O&&(O={top:(O.top||0)+X,right:(O.right||0)+$,bottom:(O.bottom||0)+H,left:(O.left||0)+te});const J={boundary:p==="clipping-ancestors"?"clippingAncestors":p,padding:O},ce=M.useRef(null),Se=Gn(c),ue=Gn(d),Me=[AT(Fe=>{const Qe=Pb(Fe,s,I),vt=typeof Se.current=="function"?Se.current(Qe):Se.current,tt=typeof ue.current=="function"?ue.current(Qe):ue.current;return{mainAxis:vt,crossAxis:tt,alignmentAxis:tt}},[typeof c!="function"?c:0,typeof d!="function"?d:0,I,s])],Ne=z==="none"&&L!=="shift",je=!Ne&&(v||E||L==="shift"),C=L==="none"?null:NT({...J,padding:{top:O.top+F,right:O.right+F,bottom:O.bottom+F,left:O.left+F},mainAxis:!E&&L==="flip",crossAxis:z==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),be=Ne?null:CT(Fe=>{const Qe=Ot(Fe.elements.floating).documentElement;return{...J,rootBoundary:E?{x:0,y:0,width:Qe.clientWidth,height:Qe.clientHeight}:void 0,mainAxis:z!=="none",crossAxis:je,limiter:v||E?void 0:jT(vt=>{if(!ce.current)return{};const{width:tt,height:Le}=ce.current.getBoundingClientRect(),Ke=Xn(kn(vt.placement)),ct=Ke==="y"?tt:Le,Ye=Ke==="y"?O.left+O.right:O.top+O.bottom;return{offset:ct/2+Ye/2}})}},[J,v,E,O,z]);L==="shift"||z==="shift"||l==="center"?Me.push(be,C):Me.push(C,be),Me.push(RT({...J,apply({elements:{floating:Fe},availableWidth:Qe,availableHeight:vt,rects:tt}){if(!S.current)return;const Le=Fe.style;Le.setProperty("--available-width",`${Qe}px`),Le.setProperty("--available-height",`${vt}px`);const Ke=en(Fe).devicePixelRatio||1,{x:ct,y:Ye,width:Tt,height:at}=tt.reference,Dt=(Math.round((ct+Tt)*Ke)-Math.round(ct*Ke))/Ke,Qn=(Math.round((Ye+at)*Ke)-Math.round(Ye*Ke))/Ke;Le.setProperty("--anchor-width",`${Dt}px`),Le.setProperty("--anchor-height",`${Qn}px`)}}),D_(()=>({element:ce.current||Ot(ce.current).createElement("div"),padding:w,offsetParent:"floating"}),[w]),{name:"transformOrigin",fn(Fe){var Sa,sr,ys;const{elements:Qe,middlewareData:vt,placement:tt,rects:Le,y:Ke}=Fe,ct=kn(tt),Ye=Xn(ct),Tt=ce.current,at=((Sa=vt.arrow)==null?void 0:Sa.x)||0,Dt=((sr=vt.arrow)==null?void 0:sr.y)||0,Qn=(Tt==null?void 0:Tt.clientWidth)||0,cn=(Tt==null?void 0:Tt.clientHeight)||0,tn=at+Qn/2,Ea=Dt+cn/2,Tn=Math.abs(((ys=vt.shift)==null?void 0:ys.y)||0),co=Le.reference.height/2,Ka=typeof c=="function"?c(Pb(Fe,s,I)):c,oa=Tn>Ka,Qt={top:`${tn}px calc(100% + ${Ka}px)`,bottom:`${tn}px ${-Ka}px`,left:`calc(100% + ${Ka}px) ${Ea}px`,right:`${-Ka}px ${Ea}px`}[ct],un=`${tn}px ${Le.reference.y+co-Ke}px`;return Qe.floating.style.setProperty("--transform-origin",je&&Ye==="y"&&oa?un:Qt),{}}},I_,T),it(()=>{!k&&x&&x.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[k,x]);const se=M.useMemo(()=>({elementResize:!h&&typeof ResizeObserver<"u",layoutShift:!h&&typeof IntersectionObserver<"u"}),[h]),{refs:G,elements:Y,x:Q,y:fe,middlewareData:pe,update:ae,placement:re,context:de,isPositioned:ne,floatingStyles:ge}=a_({rootContext:x,open:_?k:void 0,placement:W,middleware:Me,strategy:i,whileElementsMounted:_?void 0:(...Fe)=>Rb(...Fe,se),nodeId:y,externalTree:N}),{sideX:Ae,sideY:Ce}=pe.adaptiveOrigin||$l,Be=ne?i:"fixed",We=M.useMemo(()=>{const Fe=T?{position:Be,[Ae]:Q,[Ce]:fe}:{position:Be,...ge};return ne||(Fe.opacity=0),Fe},[T,Be,Ae,Q,Ce,fe,ge,ne]),Je=M.useRef(null);it(()=>{if(!k)return;const Fe=Z.current,Qe=typeof Fe=="function"?Fe():Fe,tt=(qb(Qe)?Qe.current:Qe)||null||null;tt!==Je.current&&(G.setPositionReference(tt),Je.current=tt)},[k,G,B,Z]),M.useEffect(()=>{if(!k)return;const Fe=Z.current;typeof Fe!="function"&&qb(Fe)&&Fe.current!==Je.current&&(G.setPositionReference(Fe.current),Je.current=Fe.current)},[k,G,B,Z]),M.useEffect(()=>{if(_&&k&&Y.domReference&&Y.floating)return Rb(Y.domReference,Y.floating,ae,se)},[_,k,Y,ae,se]);const mt=kn(re),He=hy(s,mt,I),ye=Ci(re)||"center",_e=!!((St=pe.hide)!=null&&St.referenceHidden);it(()=>{j&&k&&ne&&U(mt)},[j,k,ne,mt]);const Oe=M.useMemo(()=>{var Fe,Qe;return{position:"absolute",top:(Fe=pe.arrow)==null?void 0:Fe.y,left:(Qe=pe.arrow)==null?void 0:Qe.x}},[pe.arrow]),Ze=((ht=pe.arrow)==null?void 0:ht.centerOffset)!==0;return M.useMemo(()=>({positionerStyles:We,arrowStyles:Oe,arrowRef:ce,arrowUncentered:Ze,side:He,align:ye,physicalSide:mt,anchorHidden:_e,refs:G,context:de,isPositioned:ne,update:ae}),[We,Oe,ce,Ze,He,ye,mt,_e,G,de,ne,ae])}function qb(n){return n!=null&&"current"in n}const U_=M.forwardRef(function(r,i){const{cutout:s,...c}=r;let l;if(s){const d=s.getBoundingClientRect();l=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${d.left}px ${d.top}px,${d.left}px ${d.bottom}px,${d.right}px ${d.bottom}px,${d.right}px ${d.top}px,${d.left}px ${d.top}px)`}return f.jsx("div",{ref:i,role:"presentation","data-base-ui-inert":"",...c,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:l}})});function gy(n){return n==="starting"?m5:mn}function P_(n,r,{styles:i,transitionStatus:s,props:c,refs:l,hidden:d,inert:p=!1}){const g={...i};return p&&(g.pointerEvents="none"),ra("div",n,{state:r,ref:l,props:[{role:"presentation",hidden:d,style:g},gy(s),c],stateAttributesMapping:fy})}let Hb={},Fb={},Vb="";function q_(n){if(typeof document>"u")return!1;const r=Ot(n);return en(r).innerWidth-r.documentElement.clientWidth>0}function H_(n){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;const i=Ot(n),s=i.documentElement,c=i.body,l=_i(s)?s:c,d=l.style.overflowY,p=s.style.scrollbarGutter;s.style.scrollbarGutter="stable",l.style.overflowY="scroll";const g=l.offsetWidth;l.style.overflowY="hidden";const v=l.offsetWidth;return l.style.overflowY=d,s.style.scrollbarGutter=p,g===v}function F_(n){const r=Ot(n),i=r.documentElement,s=r.body,c=_i(i)?i:s,l={overflowY:c.style.overflowY,overflowX:c.style.overflowX};return Object.assign(c.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(c.style,l)}}function V_(n){var x;const r=Ot(n),i=r.documentElement,s=r.body,c=en(i);let l=0,d=0,p=!1;const g=pa.create();if(xp&&(((x=c.visualViewport)==null?void 0:x.scale)??1)!==1)return()=>{};function v(){const k=c.getComputedStyle(i),b=c.getComputedStyle(s),T=(k.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";l=i.scrollTop,d=i.scrollLeft,Hb={scrollbarGutter:i.style.scrollbarGutter,overflowY:i.style.overflowY,overflowX:i.style.overflowX},Vb=i.style.scrollBehavior,Fb={position:s.style.position,height:s.style.height,width:s.style.width,boxSizing:s.style.boxSizing,overflowY:s.style.overflowY,overflowX:s.style.overflowX,scrollBehavior:s.style.scrollBehavior};const j=i.scrollHeight>i.clientHeight,N=i.scrollWidth>i.clientWidth,R=k.overflowY==="scroll"||b.overflowY==="scroll",U=k.overflowX==="scroll"||b.overflowX==="scroll",L=Math.max(0,c.innerWidth-s.clientWidth),z=Math.max(0,c.innerHeight-s.clientHeight),P=parseFloat(b.marginTop)+parseFloat(b.marginBottom),K=parseFloat(b.marginLeft)+parseFloat(b.marginRight),oe=_i(i)?i:s;if(p=H_(n),p){i.style.scrollbarGutter=T,oe.style.overflowY="hidden",oe.style.overflowX="hidden";return}Object.assign(i.style,{scrollbarGutter:T,overflowY:"hidden",overflowX:"hidden"}),(j||R)&&(i.style.overflowY="scroll"),(N||U)&&(i.style.overflowX="scroll"),Object.assign(s.style,{position:"relative",height:P||z?`calc(100dvh - ${P+z}px)`:"100dvh",width:K||L?`calc(100vw - ${K+L}px)`:"100vw",boxSizing:"border-box",overflow:"hidden",scrollBehavior:"unset"}),s.scrollTop=l,s.scrollLeft=d,i.setAttribute("data-base-ui-scroll-locked",""),i.style.scrollBehavior="unset"}function w(){Object.assign(i.style,Hb),Object.assign(s.style,Fb),p||(i.scrollTop=l,i.scrollLeft=d,i.removeAttribute("data-base-ui-scroll-locked"),i.style.scrollBehavior=Vb)}function h(){w(),g.request(v)}v();const _=pt(c,"resize",h);return()=>{g.cancel(),w(),typeof c.removeEventListener=="function"&&_()}}class Y_{constructor(){kt(this,"lockCount",0);kt(this,"restore",null);kt(this,"timeoutLock",ia.create());kt(this,"timeoutUnlock",ia.create());kt(this,"release",()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)});kt(this,"unlock",()=>{var r;this.lockCount===0&&this.restore&&((r=this.restore)==null||r.call(this),this.restore=null)})}acquire(r){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(r)),this.release}lock(r){if(this.lockCount===0||this.restore!==null)return;const s=Ot(r).documentElement,c=en(s).getComputedStyle(s).overflowY;if(c==="hidden"||c==="clip"){this.restore=pn;return}const l=Ex||!q_(r);this.restore=l?F_(r):V_(r)}}const G_=new Y_;function X_(n=!0,r=null){it(()=>{if(n)return G_.acquire(r)},[n,r])}const Z_=20;function K_(n,r,i,s){const[c,l]=M.useState(!1);it(()=>{if(!n||!r||i==null){l(!1);return}const d=Ot(i).documentElement.clientWidth,p=i.offsetWidth;l(d>0&&p>0&&p>=d-Z_)},[n,r,i]),X_(n&&(!r||c),s)}const W_=M.forwardRef(function(r,i){const{render:s,className:c,anchor:l,positionMethod:d="absolute",side:p="bottom",align:g="center",sideOffset:v=0,alignOffset:w=0,collisionBoundary:h="clipping-ancestors",collisionPadding:_=5,arrowPadding:x=5,sticky:k=!1,disableAnchorTracking:b=!1,collisionAvoidance:E=h5,style:y,...T}=r,{store:j}=xs(),N=j_(),R=zk(),U=j.useState("floatingRootContext"),L=j.useState("mounted"),z=j.useState("open"),P=j.useState("openChangeReason"),K=j.useState("activeTriggerElement"),oe=j.useState("modal"),B=j.useState("openMethod"),Z=j.useState("positionerElement"),S=j.useState("instantType"),D=j.useState("transitionStatus"),I=j.useState("hasViewport"),V=M.useRef(null),W=oy(Z,!1,!1),O=L_({anchor:l,floatingRootContext:U,positionMethod:d,mounted:L,side:p,sideOffset:v,align:g,alignOffset:w,arrowPadding:x,collisionBoundary:h,collisionPadding:_,sticky:k,disableAnchorTracking:b,keepMounted:N,nodeId:R,collisionAvoidance:E,adaptiveOrigin:I?B_:void 0}),F=U.useState("domReferenceElement");it(()=>{const $=F,J=V.current;if($&&(V.current=$),J&&$&&$!==J){j.set("instantType",void 0);const ce=new AbortController;return W(()=>{j.set("instantType","trigger-change")},ce.signal),()=>{ce.abort()}}},[F,W,j]);const X={open:z,side:O.side,align:O.align,anchorHidden:O.anchorHidden,instant:S};K_(z&&oe===!0&&P!==En,B==="touch",Z,K);const H=M.useCallback($=>{j.set("positionerElement",$)},[j]),te=P_(r,X,{styles:O.positionerStyles,transitionStatus:D,props:T,refs:[i,H],hidden:!L,inert:!z});return f.jsxs(my.Provider,{value:O,children:[L&&oe===!0&&P!==En&&f.jsx(U_,{ref:j.context.internalBackdropRef,inert:R_(!z),cutout:K}),f.jsx(Mk,{id:R,children:te})]})}),vy="ArrowUp",by="ArrowDown",xy="ArrowLeft",yy="ArrowRight",wy="Home",Ey="End",Q_=new Set([xy,yy]),J_=new Set([vy,by]),$_=new Set([...Q_,...J_]);[...$_];const e4=new Set([vy,by,xy,yy,wy,Ey]),t4=M.createContext(void 0);function n4(n){return M.useContext(t4)}const a4=M.createContext(void 0);function i4(){const[n,r]=M.useState(0),i=et(()=>(r(c=>c+1),()=>{r(c=>Math.max(0,c-1))}));return{context:M.useMemo(()=>({register:i}),[i]),hasClosePart:n>0}}function r4(n){const{value:r,children:i}=n;return f.jsx(a4.Provider,{value:r,children:i})}const o4={...fy,...ZT},s4=M.forwardRef(function(r,i){const{className:s,render:c,initialFocus:l,finalFocus:d,style:p,...g}=r,{store:v}=xs(),w=O_(),h=n4()!=null,{context:_,hasClosePart:x}=i4(),k=v.useState("open"),b=v.useState("openMethod"),E=v.useState("instantType"),y=v.useState("transitionStatus"),T=v.useState("popupProps"),j=v.useState("titleElementId"),N=v.useState("descriptionElementId"),R=v.useState("modal"),U=v.useState("mounted"),L=v.useState("openChangeReason"),z=v.useState("activeTriggerElement"),P=v.useState("floatingRootContext");sy({open:k,ref:v.context.popupRef,onComplete(){var O,F;k&&((F=(O=v.context).onOpenChangeComplete)==null||F.call(O,!0))}});const K=v.useState("disabled"),oe=v.useState("openOnHover"),B=v.useState("closeDelay");r_(P,{enabled:oe&&!K,closeDelay:B});function Z(O){return O==="touch"?v.context.popupRef.current:!0}const S=l===void 0?Z:l,D={open:k,side:w.side,align:w.align,instant:E,transitionStatus:y},I=R!==!1&&x;v.useSyncedValue("focusManagerModal",I);const V=M.useCallback(O=>{v.set("popupElement",O)},[v]),W=ra("div",r,{state:D,ref:[i,v.context.popupRef,V],props:[T,{"aria-labelledby":j,"aria-describedby":N,onKeyDown(O){h&&e4.has(O.key)&&O.stopPropagation()}},gy(y),g],stateAttributesMapping:o4});return f.jsx(Pk,{context:P,openInteractionType:b,modal:I,disabled:!U||L===En,initialFocus:S,returnFocus:d,restoreFocus:"popup",previousFocusableElement:Pt(z)?z:void 0,nextFocusableElement:v.context.triggerFocusTargetRef,beforeContentFocusGuardRef:v.context.beforeContentFocusGuardRef,children:f.jsx(r4,{value:_,children:W})})});function l4({...n}){return f.jsx(b_,{"data-slot":"popover",...n})}function c4({...n}){return f.jsx(C_,{"data-slot":"popover-trigger",...n})}function u4({className:n,align:r="center",alignOffset:i=0,side:s="bottom",sideOffset:c=4,...l}){return f.jsx(N_,{children:f.jsx(W_,{align:r,alignOffset:i,side:s,sideOffset:c,className:"isolate z-50",children:f.jsx(s4,{"data-slot":"popover-content",className:vs("z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",n),...l})})})}const Zf=(n,r)=>r.some(i=>n instanceof i);let Yb,Gb;function d4(){return Yb||(Yb=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function f4(){return Gb||(Gb=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Kf=new WeakMap,pf=new WeakMap,Cc=new WeakMap;function p4(n){const r=new Promise((i,s)=>{const c=()=>{n.removeEventListener("success",l),n.removeEventListener("error",d)},l=()=>{i($i(n.result)),c()},d=()=>{s(n.error),c()};n.addEventListener("success",l),n.addEventListener("error",d)});return Cc.set(r,n),r}function m4(n){if(Kf.has(n))return;const r=new Promise((i,s)=>{const c=()=>{n.removeEventListener("complete",l),n.removeEventListener("error",d),n.removeEventListener("abort",d)},l=()=>{i(),c()},d=()=>{s(n.error||new DOMException("AbortError","AbortError")),c()};n.addEventListener("complete",l),n.addEventListener("error",d),n.addEventListener("abort",d)});Kf.set(n,r)}let Wf={get(n,r,i){if(n instanceof IDBTransaction){if(r==="done")return Kf.get(n);if(r==="store")return i.objectStoreNames[1]?void 0:i.objectStore(i.objectStoreNames[0])}return $i(n[r])},set(n,r,i){return n[r]=i,!0},has(n,r){return n instanceof IDBTransaction&&(r==="done"||r==="store")?!0:r in n}};function Sy(n){Wf=n(Wf)}function h4(n){return f4().includes(n)?function(...r){return n.apply(Qf(this),r),$i(this.request)}:function(...r){return $i(n.apply(Qf(this),r))}}function g4(n){return typeof n=="function"?h4(n):(n instanceof IDBTransaction&&m4(n),Zf(n,d4())?new Proxy(n,Wf):n)}function $i(n){if(n instanceof IDBRequest)return p4(n);if(pf.has(n))return pf.get(n);const r=g4(n);return r!==n&&(pf.set(n,r),Cc.set(r,n)),r}const Qf=n=>Cc.get(n);function v4(n,r,{blocked:i,upgrade:s,blocking:c,terminated:l}={}){const d=indexedDB.open(n,r),p=$i(d);return s&&d.addEventListener("upgradeneeded",g=>{s($i(d.result),g.oldVersion,g.newVersion,$i(d.transaction),g)}),i&&d.addEventListener("blocked",g=>i(g.oldVersion,g.newVersion,g)),p.then(g=>{l&&g.addEventListener("close",()=>l()),c&&g.addEventListener("versionchange",v=>c(v.oldVersion,v.newVersion,v))}).catch(()=>{}),p}const b4=["get","getKey","getAll","getAllKeys","count"],x4=["put","add","delete","clear"],mf=new Map;function Xb(n,r){if(!(n instanceof IDBDatabase&&!(r in n)&&typeof r=="string"))return;if(mf.get(r))return mf.get(r);const i=r.replace(/FromIndex$/,""),s=r!==i,c=x4.includes(i);if(!(i in(s?IDBIndex:IDBObjectStore).prototype)||!(c||b4.includes(i)))return;const l=async function(d,...p){const g=this.transaction(d,c?"readwrite":"readonly");let v=g.store;return s&&(v=v.index(p.shift())),(await Promise.all([v[i](...p),c&&g.done]))[0]};return mf.set(r,l),l}Sy(n=>({...n,get:(r,i,s)=>Xb(r,i)||n.get(r,i,s),has:(r,i)=>!!Xb(r,i)||n.has(r,i)}));const y4=["continue","continuePrimaryKey","advance"],Zb={},Jf=new WeakMap,ky=new WeakMap,w4={get(n,r){if(!y4.includes(r))return n[r];let i=Zb[r];return i||(i=Zb[r]=function(...s){Jf.set(this,ky.get(this)[r](...s))}),i}};async function*E4(...n){let r=this;if(r instanceof IDBCursor||(r=await r.openCursor(...n)),!r)return;r=r;const i=new Proxy(r,w4);for(ky.set(i,r),Cc.set(i,Qf(r));r;)yield i,r=await(Jf.get(i)||r.continue()),Jf.delete(i)}function Kb(n,r){return r===Symbol.asyncIterator&&Zf(n,[IDBIndex,IDBObjectStore,IDBCursor])||r==="iterate"&&Zf(n,[IDBIndex,IDBObjectStore])}Sy(n=>({...n,get(r,i,s){return Kb(r,i)?E4:n.get(r,i,s)},has(r,i){return Kb(r,i)||n.has(r,i)}}));const S4=/(?:youtu\.be\/|youtube(?:-nocookie|education)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([\w-]{11})/;function jc(n){if(!n||typeof n!="string")return null;const r=n.trim(),i=r.match(S4);return i&&i[1]&&i[1].length===11?i[1]:/^[\w-]{11}$/.test(r)?r:null}function k4(n){return!n||typeof n!="string"?!1:/[?&](si|pp|feature|ab_channel|attribution_tag|fbclid|gclid)=/i.test(n)}function Ty(n){const r=jc(n);return r?`https://www.youtube-nocookie.com/embed/${r}`:n}function T4(n){const r=jc(n);return r?`https://www.youtube.com/watch?v=${r}`:n}function _4(n){const r=jc(n),i=k4(n);return r?{cleanUrl:`https://www.youtube.com/watch?v=${r}`,videoId:r,hadTracking:i,isValid:!0}:{cleanUrl:n,videoId:null,hadTracking:!1,isValid:!1}}const A4="spotify-clone-local-storage",no="audio-files",ao="media-metadata";async function lo(){return v4(A4,2,{upgrade(n,r){n.objectStoreNames.contains(no)||n.createObjectStore(no),n.objectStoreNames.contains(ao)||n.createObjectStore(ao,{keyPath:"id"})}})}async function er(n,r){await(await lo()).put(no,r,n)}async function Nc(n){return await(await lo()).get(no,n)||null}async function C4(n,r){return er(n,r)}async function ma(n){await(await lo()).put(ao,n)}async function ls(){const n=await lo(),r=await n.getAll(ao);for(const i of r)if(i.source==="youtube"||i.audioUrl&&(i.audioUrl.includes("youtube.com")||i.audioUrl.includes("youtu.be"))){const s=Ty(i.audioUrl);s!==i.audioUrl&&(i.audioUrl=s,i.noAds=!0,await n.put(ao,i).catch(()=>{}))}return r}async function hf(n){const r=await lo();await r.delete(no,n),await r.delete(ao,n)}async function Rc(n){return Nc(n)}async function Wb(){return(await(await lo()).getAllKeys(no)).map(i=>String(i))}function cs({src:n,fallback:r,...i}){const[s,c]=M.useState(null),[l,d]=M.useState(!1);return M.useEffect(()=>{let p=!0,g=null;if(!n){c(null),d(!1);return}return n.startsWith("local://")?(c(null),d(!1),(async()=>{try{const w=n.replace("local://",""),h=await Nc(w);if(!p)return;h?(g=URL.createObjectURL(h),c(g),d(!1)):d(!0)}catch(w){console.error("LocalImage resolution failed:",w),p&&d(!0)}})()):(c(n),d(!1)),()=>{p=!1,g&&URL.revokeObjectURL(g)}},[n]),(!n||l)&&r?f.jsx(f.Fragment,{children:r}):f.jsx("img",{src:s||void 0,...i,onError:()=>{if(s&&s.includes("/maxresdefault.jpg")){c(s.replace("/maxresdefault.jpg","/hqdefault.jpg"));return}d(!0)}})}function Qb({analyser:n,isPlaying:r,className:i,style:s="spectrum"}){const c=M.useRef(null),l=M.useRef(null);return M.useEffect(()=>{if(!c.current||!n)return;const d=c.current,p=d.getContext("2d");if(!p)return;const g=()=>{const x=window.devicePixelRatio||1,k=d.getBoundingClientRect();d.width=k.width*x,d.height=k.height*x,p.scale(x,x)};window.addEventListener("resize",g),g();const v=n.frequencyBinCount,w=new Uint8Array(v),h=new Uint8Array(v),_=()=>{l.current=requestAnimationFrame(_),n.getByteFrequencyData(w),n.getByteTimeDomainData(h);const x=d.width/(window.devicePixelRatio||1),k=d.height/(window.devicePixelRatio||1),b=k/2;if(s==="lightning"?(p.fillStyle="rgba(0, 0, 0, 0.3)",p.fillRect(0,0,x,k)):p.clearRect(0,0,x,k),!r){p.beginPath(),p.strokeStyle="rgba(255, 255, 255, 0.1)",p.moveTo(0,b),p.lineTo(x,b),p.stroke();return}switch(s){case"spectrum":{const T=x/100-1;for(let j=0;j<100;j++){const N=Math.floor(j/100*(v/1.5)),R=w[N]/255,U=R*k*1.2;if(U>2){const L=j/100;let z;L<.2?z="hsla(20, 100%, 55%, 0.9)":L<.4?z="hsla(45, 100%, 50%, 0.9)":L<.6?z="hsla(320, 100%, 65%, 0.9)":L<.8?z="hsla(190, 100%, 55%, 0.9)":z="hsla(210, 100%, 70%, 0.9)",p.fillStyle=z,p.shadowBlur=15,p.shadowColor=z;const P=j*(T+1),K=b-U/2;p.fillRect(P,K,T,U),R>.5&&(p.fillStyle="#fff",p.globalAlpha=.5,p.fillRect(P+T/4,K,T/2,U),p.globalAlpha=1)}}break}case"lightning":{const E=x/(v/2);p.beginPath(),p.lineWidth=1.5,p.lineJoin="round";const y=Math.random()>.8?1:.6+Math.random()*.4;p.strokeStyle=`rgba(0, 242, 255, ${y})`,p.shadowBlur=20*y,p.shadowColor="#00f2ff";let T=0;p.moveTo(0,b);for(let j=0;j<v/2;j++){const N=w[j]/255,R=(Math.random()-.5)*15,U=b+N*k*(j%2===0?1:-1)+R;p.lineTo(T,U),T+=E}p.stroke();break}case"wave":{p.beginPath(),p.lineWidth=2,p.strokeStyle="#00ffcc",p.shadowBlur=10,p.shadowColor="#00ffcc";const E=x/v;let y=0;for(let T=0;T<v;T++){const N=h[T]/128*b;T===0?p.moveTo(y,N):p.lineTo(y,N),y+=E}p.lineTo(x,b),p.stroke();break}case"circles":{const E=x/2,y=Math.min(x,k)/3;for(let T=0;T<3;T++){const j=Math.floor(T*10),N=w[j]/255;p.beginPath(),p.arc(E,b,y*N+T*10,0,Math.PI*2),p.strokeStyle=`hsla(${200+T*40}, 100%, 60%, 0.8)`,p.lineWidth=2+N*10,p.shadowBlur=15,p.shadowColor=p.strokeStyle,p.stroke()}break}case"bars":{const y=x/32;for(let T=0;T<32;T++){const N=w[T*4]/255*k*.8,R=T*y,U=p.createLinearGradient(R,b-N,R,b+N);U.addColorStop(0,"#ff00cc"),U.addColorStop(1,"#3333ff"),p.fillStyle=U,p.fillRect(R+2,b-N,y-4,N*2)}break}case"particles":{for(let E=0;E<40;E++){const y=w[E*5]/255,T=E/40*x,j=y*k;p.fillStyle=`rgba(255, 255, 255, ${y*.5})`,p.fillRect(T,b-j/2,2,j)}break}}};return _(),()=>{window.removeEventListener("resize",g),l.current&&cancelAnimationFrame(l.current)}},[n,r,s]),f.jsx("canvas",{ref:c,className:Et("w-full h-full",i)})}const j4="listenmusic-metro-videos-v1",N4="listenmusic-shell-v1";async function R4(n){if(!("caches"in window)||!n)return null;try{const r=await caches.open(j4);let i=await r.match(n,{ignoreSearch:!0});if(!i){const s=new URL(n,window.location.href).href;i=await r.match(s,{ignoreSearch:!0})}if(i||(i=await(await caches.open(N4)).match(n,{ignoreSearch:!0})),i){const s=await i.blob();return URL.createObjectURL(s)}return null}catch(r){return console.warn("[CacheAPI] Erro ao obter Blob URL:",r),null}}const O4="modulepreload",z4=function(n,r){return new URL(n,r).href},Jb={},M4=function(r,i,s){let c=Promise.resolve();if(i&&i.length>0){let d=function(w){return Promise.all(w.map(h=>Promise.resolve(h).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const p=document.getElementsByTagName("link"),g=document.querySelector("meta[property=csp-nonce]"),v=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));c=d(i.map(w=>{if(w=z4(w,s),w in Jb)return;Jb[w]=!0;const h=w.endsWith(".css"),_=h?'[rel="stylesheet"]':"";if(!!s)for(let b=p.length-1;b>=0;b--){const E=p[b];if(E.href===w&&(!h||E.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${w}"]${_}`))return;const k=document.createElement("link");if(k.rel=h?"stylesheet":O4,h||(k.as="script"),k.crossOrigin="",k.href=w,v&&k.setAttribute("nonce",v),document.head.appendChild(k),h)return new Promise((b,E)=>{k.addEventListener("load",b),k.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${w}`)))})}))}function l(d){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=d,window.dispatchEvent(p),!p.defaultPrevented)throw d}return c.then(d=>{for(const p of d||[])p.status==="rejected"&&l(p.reason);return r().catch(l)})};var gf,$b;function _y(){if($b)return gf;$b=1;var n=function(T){return r(T)&&!i(T)};function r(y){return!!y&&typeof y=="object"}function i(y){var T=Object.prototype.toString.call(y);return T==="[object RegExp]"||T==="[object Date]"||l(y)}var s=typeof Symbol=="function"&&Symbol.for,c=s?Symbol.for("react.element"):60103;function l(y){return y.$$typeof===c}function d(y){return Array.isArray(y)?[]:{}}function p(y,T){return T.clone!==!1&&T.isMergeableObject(y)?b(d(y),y,T):y}function g(y,T,j){return y.concat(T).map(function(N){return p(N,j)})}function v(y,T){if(!T.customMerge)return b;var j=T.customMerge(y);return typeof j=="function"?j:b}function w(y){return Object.getOwnPropertySymbols?Object.getOwnPropertySymbols(y).filter(function(T){return Object.propertyIsEnumerable.call(y,T)}):[]}function h(y){return Object.keys(y).concat(w(y))}function _(y,T){try{return T in y}catch{return!1}}function x(y,T){return _(y,T)&&!(Object.hasOwnProperty.call(y,T)&&Object.propertyIsEnumerable.call(y,T))}function k(y,T,j){var N={};return j.isMergeableObject(y)&&h(y).forEach(function(R){N[R]=p(y[R],j)}),h(T).forEach(function(R){x(y,R)||(_(y,R)&&j.isMergeableObject(T[R])?N[R]=v(R,j)(y[R],T[R],j):N[R]=p(T[R],j))}),N}function b(y,T,j){j=j||{},j.arrayMerge=j.arrayMerge||g,j.isMergeableObject=j.isMergeableObject||n,j.cloneUnlessOtherwiseSpecified=p;var N=Array.isArray(T),R=Array.isArray(y),U=N===R;return U?N?j.arrayMerge(y,T,j):k(y,T,j):p(T,j)}b.all=function(T,j){if(!Array.isArray(T))throw new Error("first argument should be an array");return T.reduce(function(N,R){return b(N,R,j)},{})};var E=b;return gf=E,gf}var e0=Number.isNaN||function(r){return typeof r=="number"&&r!==r};function D4(n,r){return!!(n===r||e0(n)&&e0(r))}function I4(n,r){if(n.length!==r.length)return!1;for(var i=0;i<n.length;i++)if(!D4(n[i],r[i]))return!1;return!0}function B4(n,r){r===void 0&&(r=I4);var i,s=[],c,l=!1;function d(){for(var p=[],g=0;g<arguments.length;g++)p[g]=arguments[g];return l&&i===this&&r(p,s)||(c=n.apply(this,p),l=!0,i=this,s=p),c}return d}const L4=Object.freeze(Object.defineProperty({__proto__:null,default:B4},Symbol.toStringTag,{value:"Module"})),U4=d2(L4);var vf,t0;function Ay(){if(t0)return vf;t0=1;var n=typeof Element<"u",r=typeof Map=="function",i=typeof Set=="function",s=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function c(l,d){if(l===d)return!0;if(l&&d&&typeof l=="object"&&typeof d=="object"){if(l.constructor!==d.constructor)return!1;var p,g,v;if(Array.isArray(l)){if(p=l.length,p!=d.length)return!1;for(g=p;g--!==0;)if(!c(l[g],d[g]))return!1;return!0}var w;if(r&&l instanceof Map&&d instanceof Map){if(l.size!==d.size)return!1;for(w=l.entries();!(g=w.next()).done;)if(!d.has(g.value[0]))return!1;for(w=l.entries();!(g=w.next()).done;)if(!c(g.value[1],d.get(g.value[0])))return!1;return!0}if(i&&l instanceof Set&&d instanceof Set){if(l.size!==d.size)return!1;for(w=l.entries();!(g=w.next()).done;)if(!d.has(g.value[0]))return!1;return!0}if(s&&ArrayBuffer.isView(l)&&ArrayBuffer.isView(d)){if(p=l.length,p!=d.length)return!1;for(g=p;g--!==0;)if(l[g]!==d[g])return!1;return!0}if(l.constructor===RegExp)return l.source===d.source&&l.flags===d.flags;if(l.valueOf!==Object.prototype.valueOf&&typeof l.valueOf=="function"&&typeof d.valueOf=="function")return l.valueOf()===d.valueOf();if(l.toString!==Object.prototype.toString&&typeof l.toString=="function"&&typeof d.toString=="function")return l.toString()===d.toString();if(v=Object.keys(l),p=v.length,p!==Object.keys(d).length)return!1;for(g=p;g--!==0;)if(!Object.prototype.hasOwnProperty.call(d,v[g]))return!1;if(n&&l instanceof Element)return!1;for(g=p;g--!==0;)if(!((v[g]==="_owner"||v[g]==="__v"||v[g]==="__o")&&l.$$typeof)&&!c(l[v[g]],d[v[g]]))return!1;return!0}return l!==l&&d!==d}return vf=function(d,p){try{return c(d,p)}catch(g){if((g.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw g}},vf}var bf={exports:{}},xf,n0;function P4(){if(n0)return xf;n0=1;var n="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return xf=n,xf}var yf,a0;function q4(){if(a0)return yf;a0=1;var n=P4();function r(){}function i(){}return i.resetWarningCache=r,yf=function(){function s(d,p,g,v,w,h){if(h!==n){var _=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw _.name="Invariant Violation",_}}s.isRequired=s;function c(){return s}var l={array:s,bigint:s,bool:s,func:s,number:s,object:s,string:s,symbol:s,any:s,arrayOf:c,element:s,elementType:s,instanceOf:c,node:s,objectOf:c,oneOf:c,oneOfType:c,shape:c,exact:c,checkPropTypes:i,resetWarningCache:r};return l.PropTypes=l,l},yf}var i0;function Cy(){return i0||(i0=1,bf.exports=q4()()),bf.exports}var wf,r0;function jy(){if(r0)return wf;r0=1;var n=Object.create,r=Object.defineProperty,i=Object.getOwnPropertyDescriptor,s=Object.getOwnPropertyNames,c=Object.getPrototypeOf,l=Object.prototype.hasOwnProperty,d=(z,P)=>{for(var K in P)r(z,K,{get:P[K],enumerable:!0})},p=(z,P,K,oe)=>{if(P&&typeof P=="object"||typeof P=="function")for(let B of s(P))!l.call(z,B)&&B!==K&&r(z,B,{get:()=>P[B],enumerable:!(oe=i(P,B))||oe.enumerable});return z},g=(z,P,K)=>(K=z!=null?n(c(z)):{},p(!z||!z.__esModule?r(K,"default",{value:z,enumerable:!0}):K,z)),v=z=>p(r({},"__esModule",{value:!0}),z),w={};d(w,{defaultProps:()=>L,propTypes:()=>R}),wf=v(w);var h=g(Cy());const{string:_,bool:x,number:k,array:b,oneOfType:E,shape:y,object:T,func:j,node:N}=h.default,R={url:E([_,b,T]),playing:x,loop:x,controls:x,volume:k,muted:x,playbackRate:k,width:E([_,k]),height:E([_,k]),style:T,progressInterval:k,playsinline:x,pip:x,stopOnUnmount:x,light:E([x,_,T]),playIcon:N,previewTabIndex:k,previewAriaLabel:_,fallback:N,oEmbedUrl:_,wrapper:E([_,j,y({render:j.isRequired})]),config:y({soundcloud:y({options:T}),youtube:y({playerVars:T,embedOptions:T,onUnstarted:j}),facebook:y({appId:_,version:_,playerId:_,attributes:T}),dailymotion:y({params:T}),vimeo:y({playerOptions:T,title:_}),mux:y({attributes:T,version:_}),file:y({attributes:T,tracks:b,forceVideo:x,forceAudio:x,forceHLS:x,forceSafariHLS:x,forceDisableHls:x,forceDASH:x,forceFLV:x,hlsOptions:T,hlsVersion:_,dashVersion:_,flvVersion:_}),wistia:y({options:T,playerId:_,customControls:b}),mixcloud:y({options:T}),twitch:y({options:T,playerId:_}),vidyard:y({options:T})}),onReady:j,onStart:j,onPlay:j,onPause:j,onBuffer:j,onBufferEnd:j,onEnded:j,onError:j,onDuration:j,onSeek:j,onPlaybackRateChange:j,onPlaybackQualityChange:j,onProgress:j,onClickPreview:j,onEnablePIP:j,onDisablePIP:j},U=()=>{},L={playing:!1,loop:!1,controls:!1,volume:null,muted:!1,playbackRate:1,width:"640px",height:"360px",style:{},progressInterval:1e3,playsinline:!1,pip:!1,stopOnUnmount:!0,light:!1,fallback:null,wrapper:"div",previewTabIndex:0,previewAriaLabel:"",oEmbedUrl:"https://noembed.com/embed?url={url}",config:{soundcloud:{options:{visual:!0,buying:!1,liking:!1,download:!1,sharing:!1,show_comments:!1,show_playcount:!1}},youtube:{playerVars:{playsinline:1,showinfo:0,rel:0,iv_load_policy:3,modestbranding:1},embedOptions:{},onUnstarted:U},facebook:{appId:"1309697205772819",version:"v3.3",playerId:null,attributes:{}},dailymotion:{params:{api:1,"endscreen-enable":!1}},vimeo:{playerOptions:{autopause:!1,byline:!1,portrait:!1,title:!1},title:null},mux:{attributes:{},version:"2"},file:{attributes:{},tracks:[],forceVideo:!1,forceAudio:!1,forceHLS:!1,forceDASH:!1,forceFLV:!1,hlsOptions:{},hlsVersion:"1.1.4",dashVersion:"3.1.3",flvVersion:"1.5.0",forceDisableHls:!1},wistia:{options:{},playerId:null,customControls:null},mixcloud:{options:{hide_cover:1}},twitch:{options:{},playerId:null},vidyard:{options:{}}},onReady:U,onStart:U,onPlay:U,onPause:U,onBuffer:U,onBufferEnd:U,onEnded:U,onError:U,onDuration:U,onSeek:U,onPlaybackRateChange:U,onPlaybackQualityChange:U,onProgress:U,onClickPreview:U,onEnablePIP:U,onDisablePIP:U};return wf}var Ef,o0;function H4(){if(o0)return Ef;o0=1,Ef=function(c,l,d){var p=document.head||document.getElementsByTagName("head")[0],g=document.createElement("script");typeof l=="function"&&(d=l,l={}),l=l||{},d=d||function(){},g.type=l.type||"text/javascript",g.charset=l.charset||"utf8",g.async="async"in l?!!l.async:!0,g.src=c,l.attrs&&n(g,l.attrs),l.text&&(g.text=""+l.text);var v="onload"in g?r:i;v(g,d),g.onload||r(g,d),p.appendChild(g)};function n(s,c){for(var l in c)s.setAttribute(l,c[l])}function r(s,c){s.onload=function(){this.onerror=this.onload=null,c(null,s)},s.onerror=function(){this.onerror=this.onload=null,c(new Error("Failed to load "+this.src),s)}}function i(s,c){s.onreadystatechange=function(){this.readyState!="complete"&&this.readyState!="loaded"||(this.onreadystatechange=null,c(null,s))}}return Ef}var Sf,s0;function Oc(){if(s0)return Sf;s0=1;var n=Object.create,r=Object.defineProperty,i=Object.getOwnPropertyDescriptor,s=Object.getOwnPropertyNames,c=Object.getPrototypeOf,l=Object.prototype.hasOwnProperty,d=(O,F)=>{for(var X in F)r(O,X,{get:F[X],enumerable:!0})},p=(O,F,X,H)=>{if(F&&typeof F=="object"||typeof F=="function")for(let te of s(F))!l.call(O,te)&&te!==X&&r(O,te,{get:()=>F[te],enumerable:!(H=i(F,te))||H.enumerable});return O},g=(O,F,X)=>(X=O!=null?n(c(O)):{},p(!O||!O.__esModule?r(X,"default",{value:O,enumerable:!0}):X,O)),v=O=>p(r({},"__esModule",{value:!0}),O),w={};d(w,{callPlayer:()=>S,getConfig:()=>B,getSDK:()=>oe,isBlobUrl:()=>I,isMediaStream:()=>D,lazy:()=>k,omit:()=>Z,parseEndTime:()=>U,parseStartTime:()=>R,queryString:()=>z,randomString:()=>L,supportsWebKitPresentationMode:()=>V}),Sf=v(w);var h=g(nr()),_=g(H4()),x=g(_y());const k=O=>h.default.lazy(async()=>{const F=await O();return typeof F.default=="function"?F:F.default}),b=/[?&#](?:start|t)=([0-9hms]+)/,E=/[?&#]end=([0-9hms]+)/,y=/(\d+)(h|m|s)/g,T=/^\d+$/;function j(O,F){if(O instanceof Array)return;const X=O.match(F);if(X){const H=X[1];if(H.match(y))return N(H);if(T.test(H))return parseInt(H)}}function N(O){let F=0,X=y.exec(O);for(;X!==null;){const[,H,te]=X;te==="h"&&(F+=parseInt(H,10)*60*60),te==="m"&&(F+=parseInt(H,10)*60),te==="s"&&(F+=parseInt(H,10)),X=y.exec(O)}return F}function R(O){return j(O,b)}function U(O){return j(O,E)}function L(){return Math.random().toString(36).substr(2,5)}function z(O){return Object.keys(O).map(F=>`${F}=${O[F]}`).join("&")}function P(O){return window[O]?window[O]:window.exports&&window.exports[O]?window.exports[O]:window.module&&window.module.exports&&window.module.exports[O]?window.module.exports[O]:null}const K={},oe=function(F,X,H=null,te=()=>!0,$=_.default){const J=P(X);return J&&te(J)?Promise.resolve(J):new Promise((ce,Se)=>{if(K[F]){K[F].push({resolve:ce,reject:Se});return}K[F]=[{resolve:ce,reject:Se}];const ue=Ee=>{K[F].forEach(Re=>Re.resolve(Ee))};if(H){const Ee=window[H];window[H]=function(){Ee&&Ee(),ue(P(X))}}$(F,Ee=>{Ee?(K[F].forEach(Re=>Re.reject(Ee)),K[F]=null):H||ue(P(X))})})};function B(O,F){return(0,x.default)(F.config,O.config)}function Z(O,...F){const X=[].concat(...F),H={},te=Object.keys(O);for(const $ of te)X.indexOf($)===-1&&(H[$]=O[$]);return H}function S(O,...F){if(!this.player||!this.player[O]){let X=`ReactPlayer: ${this.constructor.displayName} player could not call %c${O}%c – `;return this.player?this.player[O]||(X+="The method was not available"):X+="The player was not available",console.warn(X,"font-weight: bold",""),null}return this.player[O](...F)}function D(O){return typeof window<"u"&&typeof window.MediaStream<"u"&&O instanceof window.MediaStream}function I(O){return/^blob:/.test(O)}function V(O=document.createElement("video")){const F=/iPhone|iPod/.test(navigator.userAgent)===!1;return O.webkitSupportsPresentationMode&&typeof O.webkitSetPresentationMode=="function"&&F}function W(O){return O}return Sf}var kf,l0;function F4(){if(l0)return kf;l0=1;var n=Object.create,r=Object.defineProperty,i=Object.getOwnPropertyDescriptor,s=Object.getOwnPropertyNames,c=Object.getPrototypeOf,l=Object.prototype.hasOwnProperty,d=(j,N,R)=>N in j?r(j,N,{enumerable:!0,configurable:!0,writable:!0,value:R}):j[N]=R,p=(j,N)=>{for(var R in N)r(j,R,{get:N[R],enumerable:!0})},g=(j,N,R,U)=>{if(N&&typeof N=="object"||typeof N=="function")for(let L of s(N))!l.call(j,L)&&L!==R&&r(j,L,{get:()=>N[L],enumerable:!(U=i(N,L))||U.enumerable});return j},v=(j,N,R)=>(R=j!=null?n(c(j)):{},g(!j||!j.__esModule?r(R,"default",{value:j,enumerable:!0}):R,j)),w=j=>g(r({},"__esModule",{value:!0}),j),h=(j,N,R)=>(d(j,typeof N!="symbol"?N+"":N,R),R),_={};p(_,{default:()=>T}),kf=w(_);var x=v(nr()),k=v(Ay()),b=jy(),E=Oc();const y=5e3;class T extends x.Component{constructor(){super(...arguments),h(this,"mounted",!1),h(this,"isReady",!1),h(this,"isPlaying",!1),h(this,"isLoading",!0),h(this,"loadOnReady",null),h(this,"startOnPlay",!0),h(this,"seekOnPlay",null),h(this,"onDurationCalled",!1),h(this,"handlePlayerMount",N=>{if(this.player){this.progress();return}this.player=N,this.player.load(this.props.url),this.progress()}),h(this,"getInternalPlayer",N=>this.player?this.player[N]:null),h(this,"progress",()=>{if(this.props.url&&this.player&&this.isReady){const N=this.getCurrentTime()||0,R=this.getSecondsLoaded(),U=this.getDuration();if(U){const L={playedSeconds:N,played:N/U};R!==null&&(L.loadedSeconds=R,L.loaded=R/U),(L.playedSeconds!==this.prevPlayed||L.loadedSeconds!==this.prevLoaded)&&this.props.onProgress(L),this.prevPlayed=L.playedSeconds,this.prevLoaded=L.loadedSeconds}}this.progressTimeout=setTimeout(this.progress,this.props.progressFrequency||this.props.progressInterval)}),h(this,"handleReady",()=>{if(!this.mounted)return;this.isReady=!0,this.isLoading=!1;const{onReady:N,playing:R,volume:U,muted:L}=this.props;N(),!L&&U!==null&&this.player.setVolume(U),this.loadOnReady?(this.player.load(this.loadOnReady,!0),this.loadOnReady=null):R&&this.player.play(),this.handleDurationCheck()}),h(this,"handlePlay",()=>{this.isPlaying=!0,this.isLoading=!1;const{onStart:N,onPlay:R,playbackRate:U}=this.props;this.startOnPlay&&(this.player.setPlaybackRate&&U!==1&&this.player.setPlaybackRate(U),N(),this.startOnPlay=!1),R(),this.seekOnPlay&&(this.seekTo(this.seekOnPlay),this.seekOnPlay=null),this.handleDurationCheck()}),h(this,"handlePause",N=>{this.isPlaying=!1,this.isLoading||this.props.onPause(N)}),h(this,"handleEnded",()=>{const{activePlayer:N,loop:R,onEnded:U}=this.props;N.loopOnEnded&&R&&this.seekTo(0),R||(this.isPlaying=!1,U())}),h(this,"handleError",(...N)=>{this.isLoading=!1,this.props.onError(...N)}),h(this,"handleDurationCheck",()=>{clearTimeout(this.durationCheckTimeout);const N=this.getDuration();N?this.onDurationCalled||(this.props.onDuration(N),this.onDurationCalled=!0):this.durationCheckTimeout=setTimeout(this.handleDurationCheck,100)}),h(this,"handleLoaded",()=>{this.isLoading=!1})}componentDidMount(){this.mounted=!0}componentWillUnmount(){clearTimeout(this.progressTimeout),clearTimeout(this.durationCheckTimeout),this.isReady&&this.props.stopOnUnmount&&(this.player.stop(),this.player.disablePIP&&this.player.disablePIP()),this.mounted=!1}componentDidUpdate(N){if(!this.player)return;const{url:R,playing:U,volume:L,muted:z,playbackRate:P,pip:K,loop:oe,activePlayer:B,disableDeferredLoading:Z}=this.props;if(!(0,k.default)(N.url,R)){if(this.isLoading&&!B.forceLoad&&!Z&&!(0,E.isMediaStream)(R)){console.warn(`ReactPlayer: the attempt to load ${R} is being deferred until the player has loaded`),this.loadOnReady=R;return}this.isLoading=!0,this.startOnPlay=!0,this.onDurationCalled=!1,this.player.load(R,this.isReady)}!N.playing&&U&&!this.isPlaying&&this.player.play(),N.playing&&!U&&this.isPlaying&&this.player.pause(),!N.pip&&K&&this.player.enablePIP&&this.player.enablePIP(),N.pip&&!K&&this.player.disablePIP&&this.player.disablePIP(),N.volume!==L&&L!==null&&this.player.setVolume(L),N.muted!==z&&(z?this.player.mute():(this.player.unmute(),L!==null&&setTimeout(()=>this.player.setVolume(L)))),N.playbackRate!==P&&this.player.setPlaybackRate&&this.player.setPlaybackRate(P),N.loop!==oe&&this.player.setLoop&&this.player.setLoop(oe)}getDuration(){return this.isReady?this.player.getDuration():null}getCurrentTime(){return this.isReady?this.player.getCurrentTime():null}getSecondsLoaded(){return this.isReady?this.player.getSecondsLoaded():null}seekTo(N,R,U){if(!this.isReady){N!==0&&(this.seekOnPlay=N,setTimeout(()=>{this.seekOnPlay=null},y));return}if(R?R==="fraction":N>0&&N<1){const z=this.player.getDuration();if(!z){console.warn("ReactPlayer: could not seek using fraction – duration not yet available");return}this.player.seekTo(z*N,U);return}this.player.seekTo(N,U)}render(){const N=this.props.activePlayer;return N?x.default.createElement(N,{...this.props,onMount:this.handlePlayerMount,onReady:this.handleReady,onPlay:this.handlePlay,onPause:this.handlePause,onEnded:this.handleEnded,onLoaded:this.handleLoaded,onError:this.handleError}):null}}return h(T,"displayName","Player"),h(T,"propTypes",b.propTypes),h(T,"defaultProps",b.defaultProps),kf}var Tf,c0;function V4(){if(c0)return Tf;c0=1;var n=Object.create,r=Object.defineProperty,i=Object.getOwnPropertyDescriptor,s=Object.getOwnPropertyNames,c=Object.getPrototypeOf,l=Object.prototype.hasOwnProperty,d=(oe,B,Z)=>B in oe?r(oe,B,{enumerable:!0,configurable:!0,writable:!0,value:Z}):oe[B]=Z,p=(oe,B)=>{for(var Z in B)r(oe,Z,{get:B[Z],enumerable:!0})},g=(oe,B,Z,S)=>{if(B&&typeof B=="object"||typeof B=="function")for(let D of s(B))!l.call(oe,D)&&D!==Z&&r(oe,D,{get:()=>B[D],enumerable:!(S=i(B,D))||S.enumerable});return oe},v=(oe,B,Z)=>(Z=oe!=null?n(c(oe)):{},g(!oe||!oe.__esModule?r(Z,"default",{value:oe,enumerable:!0}):Z,oe)),w=oe=>g(r({},"__esModule",{value:!0}),oe),h=(oe,B,Z)=>(d(oe,typeof B!="symbol"?B+"":B,Z),Z),_={};p(_,{createReactPlayer:()=>K}),Tf=w(_);var x=v(nr()),k=v(_y()),b=v(U4),E=v(Ay()),y=jy(),T=Oc(),j=v(F4());const N=(0,T.lazy)(()=>M4(()=>import("./Preview-BoIqRX7V.js").then(oe=>oe.P),__vite__mapDeps([0,1]),import.meta.url)),R=typeof window<"u"&&window.document&&typeof document<"u",U=typeof Wi<"u"&&Wi.window&&Wi.window.document,L=Object.keys(y.propTypes),z=R||U?x.Suspense:()=>null,P=[],K=(oe,B)=>{var Z;return Z=class extends x.Component{constructor(){super(...arguments),h(this,"state",{showPreview:!!this.props.light}),h(this,"references",{wrapper:S=>{this.wrapper=S},player:S=>{this.player=S}}),h(this,"handleClickPreview",S=>{this.setState({showPreview:!1}),this.props.onClickPreview(S)}),h(this,"showPreview",()=>{this.setState({showPreview:!0})}),h(this,"getDuration",()=>this.player?this.player.getDuration():null),h(this,"getCurrentTime",()=>this.player?this.player.getCurrentTime():null),h(this,"getSecondsLoaded",()=>this.player?this.player.getSecondsLoaded():null),h(this,"getInternalPlayer",(S="player")=>this.player?this.player.getInternalPlayer(S):null),h(this,"seekTo",(S,D,I)=>{if(!this.player)return null;this.player.seekTo(S,D,I)}),h(this,"handleReady",()=>{this.props.onReady(this)}),h(this,"getActivePlayer",(0,b.default)(S=>{for(const D of[...P,...oe])if(D.canPlay(S))return D;return B||null})),h(this,"getConfig",(0,b.default)((S,D)=>{const{config:I}=this.props;return k.default.all([y.defaultProps.config,y.defaultProps.config[D]||{},I,I[D]||{}])})),h(this,"getAttributes",(0,b.default)(S=>(0,T.omit)(this.props,L))),h(this,"renderActivePlayer",S=>{if(!S)return null;const D=this.getActivePlayer(S);if(!D)return null;const I=this.getConfig(S,D.key);return x.default.createElement(j.default,{...this.props,key:D.key,ref:this.references.player,config:I,activePlayer:D.lazyPlayer||D,onReady:this.handleReady})})}shouldComponentUpdate(S,D){return!(0,E.default)(this.props,S)||!(0,E.default)(this.state,D)}componentDidUpdate(S){const{light:D}=this.props;!S.light&&D&&this.setState({showPreview:!0}),S.light&&!D&&this.setState({showPreview:!1})}renderPreview(S){if(!S)return null;const{light:D,playIcon:I,previewTabIndex:V,oEmbedUrl:W,previewAriaLabel:O}=this.props;return x.default.createElement(N,{url:S,light:D,playIcon:I,previewTabIndex:V,previewAriaLabel:O,oEmbedUrl:W,onClick:this.handleClickPreview})}render(){const{url:S,style:D,width:I,height:V,fallback:W,wrapper:O}=this.props,{showPreview:F}=this.state,X=this.getAttributes(S),H=typeof O=="string"?this.references.wrapper:void 0;return x.default.createElement(O,{ref:H,style:{...D,width:I,height:V},...X},x.default.createElement(z,{fallback:W},F?this.renderPreview(S):this.renderActivePlayer(S)))}},h(Z,"displayName","ReactPlayer"),h(Z,"propTypes",y.propTypes),h(Z,"defaultProps",y.defaultProps),h(Z,"addCustomPlayer",S=>{P.push(S)}),h(Z,"removeCustomPlayers",()=>{P.length=0}),h(Z,"canPlay",S=>{for(const D of[...P,...oe])if(D.canPlay(S))return!0;return!1}),h(Z,"canEnablePIP",S=>{for(const D of[...P,...oe])if(D.canEnablePIP&&D.canEnablePIP(S))return!0;return!1}),Z};return Tf}var _f,u0;function Y4(){if(u0)return _f;u0=1;var n=Object.defineProperty,r=Object.getOwnPropertyDescriptor,i=Object.getOwnPropertyNames,s=Object.prototype.hasOwnProperty,c=(S,D)=>{for(var I in D)n(S,I,{get:D[I],enumerable:!0})},l=(S,D,I,V)=>{if(D&&typeof D=="object"||typeof D=="function")for(let W of i(D))!s.call(S,W)&&W!==I&&n(S,W,{get:()=>D[W],enumerable:!(V=r(D,W))||V.enumerable});return S},d=S=>l(n({},"__esModule",{value:!0}),S),p={};c(p,{AUDIO_EXTENSIONS:()=>L,DASH_EXTENSIONS:()=>K,FLV_EXTENSIONS:()=>oe,HLS_EXTENSIONS:()=>P,MATCH_URL_DAILYMOTION:()=>j,MATCH_URL_FACEBOOK:()=>x,MATCH_URL_FACEBOOK_WATCH:()=>k,MATCH_URL_KALTURA:()=>U,MATCH_URL_MIXCLOUD:()=>N,MATCH_URL_MUX:()=>_,MATCH_URL_SOUNDCLOUD:()=>w,MATCH_URL_STREAMABLE:()=>b,MATCH_URL_TWITCH_CHANNEL:()=>T,MATCH_URL_TWITCH_VIDEO:()=>y,MATCH_URL_VIDYARD:()=>R,MATCH_URL_VIMEO:()=>h,MATCH_URL_WISTIA:()=>E,MATCH_URL_YOUTUBE:()=>v,VIDEO_EXTENSIONS:()=>z,canPlay:()=>Z}),_f=d(p);var g=Oc();const v=/(?:youtu\.be\/|youtube(?:-nocookie|education)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))((\w|-){11})|youtube\.com\/playlist\?list=|youtube\.com\/user\//,w=/(?:soundcloud\.com|snd\.sc)\/[^.]+$/,h=/vimeo\.com\/(?!progressive_redirect).+/,_=/stream\.mux\.com\/(?!\w+\.m3u8)(\w+)/,x=/^https?:\/\/(www\.)?facebook\.com.*\/(video(s)?|watch|story)(\.php?|\/).+$/,k=/^https?:\/\/fb\.watch\/.+$/,b=/streamable\.com\/([a-z0-9]+)$/,E=/(?:wistia\.(?:com|net)|wi\.st)\/(?:medias|embed)\/(?:iframe\/)?([^?]+)/,y=/(?:www\.|go\.)?twitch\.tv\/videos\/(\d+)($|\?)/,T=/(?:www\.|go\.)?twitch\.tv\/([a-zA-Z0-9_]+)($|\?)/,j=/^(?:(?:https?):)?(?:\/\/)?(?:www\.)?(?:(?:dailymotion\.com(?:\/embed)?\/video)|dai\.ly)\/([a-zA-Z0-9]+)(?:_[\w_-]+)?(?:[\w.#_-]+)?/,N=/mixcloud\.com\/([^/]+\/[^/]+)/,R=/vidyard.com\/(?:watch\/)?([a-zA-Z0-9-_]+)/,U=/^https?:\/\/[a-zA-Z]+\.kaltura.(com|org)\/p\/([0-9]+)\/sp\/([0-9]+)00\/embedIframeJs\/uiconf_id\/([0-9]+)\/partner_id\/([0-9]+)(.*)entry_id.([a-zA-Z0-9-_].*)$/,L=/\.(m4a|m4b|mp4a|mpga|mp2|mp2a|mp3|m2a|m3a|wav|weba|aac|oga|spx)($|\?)/i,z=/\.(mp4|og[gv]|webm|mov|m4v)(#t=[,\d+]+)?($|\?)/i,P=/\.(m3u8)($|\?)/i,K=/\.(mpd)($|\?)/i,oe=/\.(flv)($|\?)/i,B=S=>{if(S instanceof Array){for(const D of S)if(typeof D=="string"&&B(D)||B(D.src))return!0;return!1}return(0,g.isMediaStream)(S)||(0,g.isBlobUrl)(S)?!0:L.test(S)||z.test(S)||P.test(S)||K.test(S)||oe.test(S)},Z={youtube:S=>S instanceof Array?S.every(D=>v.test(D)):v.test(S),soundcloud:S=>w.test(S)&&!L.test(S),vimeo:S=>h.test(S)&&!z.test(S)&&!P.test(S),mux:S=>_.test(S),facebook:S=>x.test(S)||k.test(S),streamable:S=>b.test(S),wistia:S=>E.test(S),twitch:S=>y.test(S)||T.test(S),dailymotion:S=>j.test(S),mixcloud:S=>N.test(S),vidyard:S=>R.test(S),kaltura:S=>U.test(S),file:B};return _f}var Af,d0;function G4(){if(d0)return Af;d0=1;var n=Object.create,r=Object.defineProperty,i=Object.getOwnPropertyDescriptor,s=Object.getOwnPropertyNames,c=Object.getPrototypeOf,l=Object.prototype.hasOwnProperty,d=(z,P,K)=>P in z?r(z,P,{enumerable:!0,configurable:!0,writable:!0,value:K}):z[P]=K,p=(z,P)=>{for(var K in P)r(z,K,{get:P[K],enumerable:!0})},g=(z,P,K,oe)=>{if(P&&typeof P=="object"||typeof P=="function")for(let B of s(P))!l.call(z,B)&&B!==K&&r(z,B,{get:()=>P[B],enumerable:!(oe=i(P,B))||oe.enumerable});return z},v=(z,P,K)=>(K=z!=null?n(c(z)):{},g(!z||!z.__esModule?r(K,"default",{value:z,enumerable:!0}):K,z)),w=z=>g(r({},"__esModule",{value:!0}),z),h=(z,P,K)=>(d(z,typeof P!="symbol"?P+"":P,K),K),_={};p(_,{default:()=>L}),Af=w(_);var x=v(nr()),k=Oc(),b=Y4();const E="https://www.youtube.com/iframe_api",y="YT",T="onYouTubeIframeAPIReady",j=/[?&](?:list|channel)=([a-zA-Z0-9_-]+)/,N=/user\/([a-zA-Z0-9_-]+)\/?/,R=/youtube-nocookie\.com/,U="https://www.youtube-nocookie.com";class L extends x.Component{constructor(){super(...arguments),h(this,"callPlayer",k.callPlayer),h(this,"parsePlaylist",P=>{if(P instanceof Array)return{listType:"playlist",playlist:P.map(this.getID).join(",")};if(j.test(P)){const[,K]=P.match(j);return{listType:"playlist",list:K.replace(/^UC/,"UU")}}if(N.test(P)){const[,K]=P.match(N);return{listType:"user_uploads",list:K}}return{}}),h(this,"onStateChange",P=>{const{data:K}=P,{onPlay:oe,onPause:B,onBuffer:Z,onBufferEnd:S,onEnded:D,onReady:I,loop:V,config:{playerVars:W,onUnstarted:O}}=this.props,{UNSTARTED:F,PLAYING:X,PAUSED:H,BUFFERING:te,ENDED:$,CUED:J}=window[y].PlayerState;if(K===F&&O(),K===X&&(oe(),S()),K===H&&B(),K===te&&Z(),K===$){const ce=!!this.callPlayer("getPlaylist");V&&!ce&&(W.start?this.seekTo(W.start):this.play()),D()}K===J&&I()}),h(this,"mute",()=>{this.callPlayer("mute")}),h(this,"unmute",()=>{this.callPlayer("unMute")}),h(this,"ref",P=>{this.container=P})}componentDidMount(){this.props.onMount&&this.props.onMount(this)}getID(P){return!P||P instanceof Array||j.test(P)?null:P.match(b.MATCH_URL_YOUTUBE)[1]}load(P,K){const{playing:oe,muted:B,playsinline:Z,controls:S,loop:D,config:I,onError:V}=this.props,{playerVars:W,embedOptions:O}=I,F=this.getID(P);if(K){if(j.test(P)||N.test(P)||P instanceof Array){this.player.loadPlaylist(this.parsePlaylist(P));return}this.player.cueVideoById({videoId:F,startSeconds:(0,k.parseStartTime)(P)||W.start,endSeconds:(0,k.parseEndTime)(P)||W.end});return}(0,k.getSDK)(E,y,T,X=>X.loaded).then(X=>{this.container&&(this.player=new X.Player(this.container,{width:"100%",height:"100%",videoId:F,playerVars:{autoplay:oe?1:0,mute:B?1:0,controls:S?1:0,start:(0,k.parseStartTime)(P),end:(0,k.parseEndTime)(P),origin:window.location.origin,playsinline:Z?1:0,...this.parsePlaylist(P),...W},events:{onReady:()=>{D&&this.player.setLoop(!0),this.props.onReady()},onPlaybackRateChange:H=>this.props.onPlaybackRateChange(H.data),onPlaybackQualityChange:H=>this.props.onPlaybackQualityChange(H),onStateChange:this.onStateChange,onError:H=>V(H.data)},host:R.test(P)?U:void 0,...O}))},V),O.events&&console.warn("Using `embedOptions.events` will likely break things. Use ReactPlayer’s callback props instead, eg onReady, onPlay, onPause")}play(){this.callPlayer("playVideo")}pause(){this.callPlayer("pauseVideo")}stop(){document.body.contains(this.callPlayer("getIframe"))&&this.callPlayer("stopVideo")}seekTo(P,K=!1){this.callPlayer("seekTo",P),!K&&!this.props.playing&&this.pause()}setVolume(P){this.callPlayer("setVolume",P*100)}setPlaybackRate(P){this.callPlayer("setPlaybackRate",P)}setLoop(P){this.callPlayer("setLoop",P)}getDuration(){return this.callPlayer("getDuration")}getCurrentTime(){return this.callPlayer("getCurrentTime")}getSecondsLoaded(){return this.callPlayer("getVideoLoadedFraction")*this.getDuration()}render(){const{display:P}=this.props,K={width:"100%",height:"100%",display:P};return x.default.createElement("div",{style:K},x.default.createElement("div",{ref:this.ref}))}}return h(L,"displayName","YouTube"),h(L,"canPlay",b.canPlay.youtube),Af}var Cf,f0;function X4(){if(f0)return Cf;f0=1;var n=V4().createReactPlayer,r=G4().default;return Cf=n([{key:"youtube",canPlay:r.canPlay,lazyPlayer:r}]),Cf}var Z4=X4();const K4=hs(Z4);function W4(n){const[r,i]=M.useState(!1),[s,c]=M.useState("disconnected"),[l,d]=M.useState(null),[p,g]=M.useState(!1),[v,w]=M.useState(!1),[h,_]=M.useState(!1),x=M.useRef(null);M.useEffect(()=>{var y;const E=()=>{var T,j,N,R,U;try{if((j=(T=window.cast)==null?void 0:T.framework)!=null&&j.CastContext){const L=window.cast.framework.CastContext.getInstance(),z=((U=(R=(N=window.chrome)==null?void 0:N.cast)==null?void 0:R.media)==null?void 0:U.DEFAULT_MEDIA_RECEIVER_APP_ID)||"4F8B3483";L.setOptions({receiverApplicationId:z,autoJoinPolicy:window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED}),g(!0),console.log("[Cast] Google Cast SDK Initialized with App ID:",z),L.addEventListener(window.cast.framework.CastContextEventType.SESSION_STATE_CHANGED,P=>{var oe;const K=P.sessionState;if(console.log("[Cast] Session state changed:",K),K===window.cast.framework.SessionState.SESSION_STARTING)c("connecting");else if(K===window.cast.framework.SessionState.SESSION_STARTED||K===window.cast.framework.SessionState.SESSION_RESUMED){c("connected");const B=L.getCurrentSession(),Z=((oe=B==null?void 0:B.getCastDevice())==null?void 0:oe.friendlyName)||"Chromecast / TV";d(Z),qe.success(`Transmitindo para ${Z}!`)}else K===window.cast.framework.SessionState.SESSION_ENDED&&(c("disconnected"),d(null),qe.info("Transmissão finalizada."))})}}catch(L){console.warn("[Cast] Error initializing CastContext:",L)}};(y=window.cast)!=null&&y.framework?E():window.__onGCastApiAvailable=T=>{T&&E()}},[]),M.useEffect(()=>{const E=n.current;if(E)if(typeof E.webkitShowPlaybackTargetPicker=="function"&&(w(!0),i(!0)),E.remote){_(!0),i(!0);const y=()=>{c("connecting")},T=()=>{c("connected"),d("Smart TV / Dispositivo Remoto"),qe.success("Conectado à TV com sucesso!")},j=()=>{c("disconnected"),d(null),qe.info("Desconectado da TV.")};return E.remote.addEventListener("connecting",y),E.remote.addEventListener("connect",T),E.remote.addEventListener("disconnect",j),typeof E.remote.watchAvailability=="function"&&E.remote.watchAvailability(N=>{N&&i(!0)}).then(N=>{x.current=N}).catch(()=>{i(!0)}),()=>{var N,R,U,L;(N=E.remote)==null||N.removeEventListener("connecting",y),(R=E.remote)==null||R.removeEventListener("connect",T),(U=E.remote)==null||U.removeEventListener("disconnect",j),x.current!==null&&((L=E.remote)!=null&&L.cancelWatchAvailability)&&E.remote.cancelWatchAvailability(x.current).catch(()=>{})}}else i(!0)},[n.current]);const k=M.useCallback(async(E,y,T,j)=>{var R,U,L,z;const N=n.current;if((U=(R=window.cast)==null?void 0:R.framework)!=null&&U.CastContext)try{const P=window.cast.framework.CastContext.getInstance();await P.requestSession();const K=P.getCurrentSession();if(K&&E&&((z=(L=window.chrome)==null?void 0:L.cast)!=null&&z.media)){console.log("[Cast] Loading media into session:",E);const oe=new window.chrome.cast.media.MediaInfo(E,"video/mp4");oe.metadata=new window.chrome.cast.media.GenericMediaMetadata,oe.metadata.title=y||"ListenMusic Video",oe.metadata.subtitle=j||"ListenMusic",T&&(oe.metadata.images=[{url:T}]),oe.streamType=window.chrome.cast.media.StreamType.BUFFERED,oe.contentType="video/mp4";const B=new window.chrome.cast.media.LoadRequest(oe);B.autoplay=!0,await K.loadMedia(B),console.log("[Cast] Media load request sent successfully")}return!0}catch(P){P!=="cancel"&&(P==null?void 0:P.message)!=="cancel"&&console.warn("[Cast] CastContext prompt fallback:",P)}if(N!=null&&N.remote&&typeof N.remote.prompt=="function")try{return await N.remote.prompt(),!0}catch(P){(P==null?void 0:P.name)!=="AbortError"&&(P==null?void 0:P.name)!=="NotAllowedError"&&console.warn("[Cast] Remote Playback prompt error:",P)}if(N&&typeof N.webkitShowPlaybackTargetPicker=="function")try{return N.webkitShowPlaybackTargetPicker(),!0}catch(P){console.warn("[Cast] AirPlay prompt error:",P)}if(N&&document.pictureInPictureEnabled&&!document.pictureInPictureElement)try{return await N.requestPictureInPicture(),qe.success("Vídeo em modo Picture-in-Picture!"),!0}catch(P){console.warn("[Cast] PiP fallback error:",P)}return!1},[n]),b=M.useCallback(async()=>{var E,y;if((y=(E=window.cast)==null?void 0:E.framework)!=null&&y.CastContext)try{window.cast.framework.CastContext.getInstance().endCurrentSession(!0)}catch{}c("disconnected"),d(null)},[]);return{isCastAvailable:r,connectionState:s,connectedDevice:l,isGoogleCastReady:p,isAirPlaySupported:v,isRemotePlaybackSupported:h,requestCast:k,disconnectCast:b}}function Q4({isOpen:n,onClose:r,currentSong:i,connectionState:s,connectedDevice:c,onPromptCast:l,onDisconnectCast:d,onTogglePictureInPicture:p,isPipActive:g=!1}){if(!n)return null;const v=s==="connected",w=s==="connecting",h=(i==null?void 0:i.source)==="youtube"||(i==null?void 0:i.audioUrl)&&(i.audioUrl.includes("youtube.com")||i.audioUrl.includes("youtu.be")),_=i!=null&&i.audioUrl?jc(i.audioUrl):null,x=()=>{_?window.open(`https://www.youtube.com/watch?v=${_}`,"_blank","noopener,noreferrer"):window.open("https://www.youtube.com/pair","_blank","noopener,noreferrer")};return f.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200",onClick:r,children:f.jsxs("div",{className:"relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto",onClick:k=>k.stopPropagation(),children:[f.jsx("div",{className:"absolute top-0 right-0 w-64 h-64 bg-blue-600/15 blur-[90px] rounded-full pointer-events-none"}),f.jsx("div",{className:"absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 blur-[90px] rounded-full pointer-events-none"}),f.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-white/10 shrink-0",children:[f.jsxs("div",{className:"flex items-center space-x-3",children:[f.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-600/25",children:f.jsx(Xr,{className:"w-5 h-5 text-white"})}),f.jsxs("div",{children:[f.jsxs("h3",{className:"text-xl font-bold text-white tracking-tight flex items-center gap-2",children:["Transmitir para TV",f.jsx("span",{className:`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${v?"bg-emerald-500/20 text-emerald-400 border-emerald-500/30":w?"bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse":"bg-blue-500/20 text-blue-400 border-blue-500/30"}`,children:v?"Transmitindo":w?"Conectando...":"Chromecast / Smart TV"})]}),f.jsx("p",{className:"text-xs text-zinc-400",children:"Envie o vídeo e o som diretamente para a sua televisão."})]})]}),f.jsx("button",{onClick:r,className:"w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer",children:f.jsx(Ti,{className:"w-5 h-5"})})]}),f.jsxs("div",{className:"py-5 space-y-5",children:[i&&f.jsxs("div",{className:"bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center gap-3.5",children:[f.jsx("div",{className:"relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black",children:f.jsx("img",{src:i.coverUrl||"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",alt:"",className:"w-full h-full object-cover"})}),f.jsxs("div",{className:"flex-1 min-w-0",children:[f.jsx("span",{className:"text-[10px] font-bold text-blue-400 uppercase tracking-wider block mb-0.5",children:"Mídia Pronta para Transmissão"}),f.jsx("p",{className:"text-sm font-bold text-white truncate",children:i.title}),f.jsx("p",{className:"text-xs text-zinc-400 truncate",children:i.artist})]})]}),v?f.jsxs("div",{className:"bg-emerald-950/40 border-2 border-emerald-500/40 rounded-2xl p-5 shadow-xl space-y-3",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{className:"flex items-center gap-2.5 text-emerald-400 font-bold text-sm",children:[f.jsx(Qr,{className:"w-5 h-5"}),f.jsxs("span",{children:["Transmitindo em: ",c||"Smart TV"]})]}),f.jsx("span",{className:"h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping"})]}),f.jsx("p",{className:"text-xs text-zinc-300 leading-relaxed",children:"O áudio e o vídeo estão sendo reproduzidos na sua TV. Você pode controlar o volume e a reprodução pelo aplicativo."}),f.jsx(Xe,{onClick:d,variant:"outline",className:"w-full h-11 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30 text-xs font-bold cursor-pointer",children:"Desconectar da TV"})]}):f.jsxs("div",{className:"bg-gradient-to-br from-blue-950/50 via-zinc-900 to-zinc-900 border-2 border-blue-500/40 rounded-2xl p-5 shadow-xl space-y-4",children:[f.jsx("div",{className:"flex items-start justify-between gap-3",children:f.jsxs("div",{className:"space-y-1",children:[f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsx("h4",{className:"font-bold text-white text-base",children:"Detectar & Transmitir"}),f.jsx("span",{className:"text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30",children:"Automático"})]}),f.jsxs("p",{className:"text-xs text-zinc-300 leading-relaxed",children:["Localiza aparelhos ",f.jsx("strong",{children:"Chromecast, Android TV, Google TV, Samsung Smart TV, LG webOS"})," ou ",f.jsx("strong",{children:"Apple TV (AirPlay)"})," na mesma rede Wi-Fi."]})]})}),f.jsx(Xe,{onClick:l,disabled:w,className:"w-full h-13 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer",children:w?f.jsxs(f.Fragment,{children:[f.jsx(aa,{className:"w-5 h-5 animate-spin"}),f.jsx("span",{children:"Conectando ao dispositivo..."})]}):f.jsxs(f.Fragment,{children:[f.jsx(Xr,{className:"w-5 h-5"}),f.jsx("span",{children:"Buscar Dispositivos & Transmitir"})]})})]}),f.jsxs("div",{className:"space-y-2.5",children:[f.jsx("h5",{className:"text-xs font-bold text-zinc-400 uppercase tracking-wider",children:"Outras Formas de Transmissão"}),f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:[p&&f.jsxs("button",{type:"button",onClick:p,className:"bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 text-left transition-all flex items-center gap-3 cursor-pointer group",children:[f.jsx("div",{className:"w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300 group-hover:text-blue-400 shrink-0",children:f.jsx(U0,{className:"w-4 h-4"})}),f.jsxs("div",{className:"min-w-0",children:[f.jsx("p",{className:"text-xs font-bold text-white truncate",children:g?"Desativar PiP":"Janela Flutuante"}),f.jsx("p",{className:"text-[10px] text-zinc-400 truncate",children:"Picture-in-Picture"})]})]}),h&&f.jsxs("button",{type:"button",onClick:x,className:"bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 text-left transition-all flex items-center gap-3 cursor-pointer group",children:[f.jsx("div",{className:"w-8 h-8 rounded-lg bg-red-600/20 text-red-400 flex items-center justify-center shrink-0",children:f.jsx(f2,{className:"w-4 h-4"})}),f.jsxs("div",{className:"min-w-0",children:[f.jsxs("p",{className:"text-xs font-bold text-white truncate flex items-center gap-1",children:["YouTube na TV",f.jsx(p2,{className:"w-3 h-3 text-zinc-400"})]}),f.jsx("p",{className:"text-[10px] text-zinc-400 truncate",children:"Abrir ou Parear com TV"})]})]})]})]}),f.jsxs("div",{className:"bg-zinc-900/60 border border-white/5 rounded-2xl p-4 space-y-2",children:[f.jsxs("div",{className:"flex items-center gap-2 text-zinc-300 font-semibold text-xs",children:[f.jsx(m2,{className:"w-4 h-4 text-blue-400"}),f.jsx("span",{children:"Dicas para detectar sua TV"})]}),f.jsxs("ul",{className:"text-[11px] text-zinc-400 space-y-1.5 list-disc list-inside",children:[f.jsxs("li",{children:["Certifique-se de que a ",f.jsx("strong",{children:"TV"})," e este ",f.jsx("strong",{children:"aparelho"})," estão na ",f.jsx("strong",{children:"mesma rede Wi-Fi"}),"."]}),f.jsxs("li",{children:["Compatível nativamente com ",f.jsx("strong",{children:"Chromecast, Android TV, Google TV, Samsung Smart TV (Tizen), LG webOS"})," e ",f.jsx("strong",{children:"Apple TV (AirPlay)"}),"."]}),f.jsx("li",{children:"No Chrome / Edge, a janela oficial do navegador exibirá todos os aparelhos de transmissão encontrados na sua casa."})]})]})]}),f.jsx("div",{className:"pt-4 border-t border-white/10 flex items-center justify-end shrink-0",children:f.jsx(Xe,{onClick:r,variant:"ghost",className:"text-zinc-400 hover:text-white text-xs h-9 px-5 rounded-xl cursor-pointer",children:"Fechar"})})]})})}function J4({currentSong:n,isPlaying:r,setIsPlaying:i,onNext:s,onPrevious:c,id:l}){const[d,p]=M.useState(.5),[g,v]=M.useState(0),[w,h]=M.useState(0),[_,x]=M.useState(!1),[k,b]=M.useState(!1),[E,y]=M.useState(!1),[T,j]=M.useState(null),[N,R]=M.useState(new Array(10).fill(0)),[U,L]=M.useState(0),[z,P]=M.useState(!0),[K,oe]=M.useState(null),[B,Z]=M.useState(!1),[S,D]=M.useState("spectrum"),[I,V]=M.useState(!1),[W,O]=M.useState(!1),[F,X]=M.useState(!1),H=M.useRef(null),te=M.useRef(null),$=M.useRef(null),J=M.useRef(null),{isCastAvailable:ce,connectionState:Se,connectedDevice:ue,requestCast:Ee,disconnectCast:Re}=W4(H),Me=()=>{const ye=K?K.startsWith("http")?K:`${window.location.origin}${K}`:void 0;Ee(ye,n==null?void 0:n.title,n==null?void 0:n.coverUrl,n==null?void 0:n.artist)},Ne=async()=>{const ye=H.current;if(ye)try{const _e=document;_e.pictureInPictureElement?(await _e.exitPictureInPicture(),X(!1)):_e.pictureInPictureEnabled&&(await ye.requestPictureInPicture(),X(!0))}catch(_e){console.warn("PiP error:",_e),qe.info("Picture-in-Picture não disponível para este formato.")}},je=M.useRef(null),C=M.useRef(null),be=M.useRef(null),se=M.useRef(null),G=M.useRef([]),Y=M.useRef(null),Q=M.useRef(null),fe=M.useRef(null),pe=[32,64,125,250,500,1e3,2e3,4e3,8e3,16e3],ae=(n==null?void 0:n.type)==="video",re=(n==null?void 0:n.source)==="youtube"||!!(n!=null&&n.audioUrl)&&!(n!=null&&n.audioUrl.startsWith("local://"))&&!(n!=null&&n.audioUrl.startsWith("blob:"))&&(n.audioUrl.includes("youtube.com")||n.audioUrl.includes("youtu.be")||n.audioUrl.includes("youtube-nocookie.com")),de=M.useRef({eqGains:N,isEqEnabled:z,preampGain:U,volume:d,isMuted:_,isYouTube:re});de.current={eqGains:N,isEqEnabled:z,preampGain:U,volume:d,isMuted:_,isYouTube:re};const ne=()=>{const ye=je.current;if(!ye)return;const{eqGains:_e,isEqEnabled:Oe,preampGain:Ze,volume:St,isMuted:ht}=de.current,Fe=ye.currentTime;if(Y.current){const Qe=Math.pow(10,Ze/15);Number.isFinite(Qe)&&(Y.current.gain.cancelScheduledValues(Fe),Y.current.gain.value=Qe,Y.current.gain.setTargetAtTime(Qe,Fe,.01))}if(G.current.length>0&&G.current.forEach((Qe,vt)=>{const tt=Oe?_e[vt]:0;Number.isFinite(tt)&&(Qe.gain.cancelScheduledValues(Fe),Qe.gain.value=tt,Qe.gain.setTargetAtTime(tt,Fe,.01))}),Q.current){const Qe=ht?0:St;Number.isFinite(Qe)&&(Q.current.gain.cancelScheduledValues(Fe),Q.current.gain.value=Qe,Q.current.gain.setTargetAtTime(Qe,Fe,.01))}},ge=()=>{var _e;if(de.current.isYouTube){((_e=je.current)==null?void 0:_e.state)==="suspended"&&je.current.resume().catch(()=>{});return}const ye=H.current;if(ye){if(je.current&&C.current===ye){je.current.state==="suspended"?je.current.resume().then(ne).catch(console.error):ne();return}try{const Oe=window.AudioContext||window.webkitAudioContext,Ze=je.current||new Oe;je.current=Ze;const St=Ze.createMediaElementSource(ye);C.current=ye,be.current=St;const ht=Ze.createAnalyser();ht.fftSize=256,se.current=ht;const Fe=Ze.createGain(),Qe=Math.pow(10,U/15);Fe.gain.value=Number.isFinite(Qe)?Qe:1,Y.current=Fe;const vt=pe.map((Ye,Tt)=>{const at=Ze.createBiquadFilter();Tt===0?at.type="lowshelf":Tt===pe.length-1?at.type="highshelf":(at.type="peaking",at.Q.value=1.4),at.frequency.value=Ye;const Dt=z?N[Tt]:0;return at.gain.value=Number.isFinite(Dt)?Dt:0,at});G.current=vt;const tt=Ze.createGain(),Le=_?0:d;tt.gain.value=Number.isFinite(Le)?Le:.5,Q.current=tt;const Ke=Ze.createDynamicsCompressor();Ke.threshold.value=-.3,Ke.knee.value=0,Ke.ratio.value=20,Ke.attack.value=.001,Ke.release.value=.06,fe.current=Ke,St.connect(ht),ht.connect(Fe);let ct=Fe;vt.forEach(Ye=>{ct.connect(Ye),ct=Ye}),ct.connect(tt),tt.connect(Ke),Ke.connect(Ze.destination),je.current||Ze.addEventListener("statechange",()=>{Ze.state==="running"&&ne()}),je.current=Ze,Z(!0),ne(),Ze.state==="suspended"&&Ze.resume().then(ne).catch(console.error),console.log("Audio Engine Connected Root Level")}catch(Oe){console.error("Web Audio API Failure:",Oe)}}};M.useEffect(()=>{(ae||re)&&!E&&r&&y(!0)},[ae,re,r]),M.useEffect(()=>{const ye=H.current,_e=_?0:d;if(!re&&ye){if(!B)Number.isFinite(_e)&&(ye.volume=_e);else if(ye.volume=1,Q.current&&je.current){const Oe=je.current;Oe.state==="suspended"&&Oe.resume().catch(()=>{}),Q.current.gain.cancelScheduledValues(Oe.currentTime),Q.current.gain.setTargetAtTime(_e,Oe.currentTime,.01)}}},[d,_,B]),M.useEffect(()=>{if(!H.current)return;const _e=()=>{var Oe;de.current.isYouTube||ge(),((Oe=je.current)==null?void 0:Oe.state)==="suspended"&&je.current.resume().then(ne).catch(()=>{})};return window.addEventListener("pointerdown",_e,{passive:!0}),window.addEventListener("touchstart",_e,{passive:!0}),window.addEventListener("click",_e,{passive:!0}),window.addEventListener("keydown",_e,{passive:!0}),()=>{window.removeEventListener("pointerdown",_e),window.removeEventListener("touchstart",_e),window.removeEventListener("click",_e),window.removeEventListener("keydown",_e),J.current&&URL.revokeObjectURL(J.current)}},[]),M.useEffect(()=>{(async()=>{if(n){if(re){if(typeof navigator<"u"&&!navigator.onLine){j("Offline - Requer Internet"),qe.warning("Músicas do YouTube precisam de internet. Baixe o arquivo ou importe faixas locais para ouvir offline."),i(!1),oe(null);return}oe(null),j(null);return}oe(null);try{let _e=n.audioUrl;if(_e.startsWith("local://")){const Oe=_e.replace("local://",""),Ze=await Rc(Oe);if(Ze){J.current&&URL.revokeObjectURL(J.current);const St=URL.createObjectURL(Ze);J.current=St,_e=St}else{j("Arquivo perdido"),qe.error("Arquivo local não encontrado."),i(!1);return}}else try{const Oe=await R4(_e);Oe&&(J.current&&URL.revokeObjectURL(J.current),J.current=Oe,_e=Oe)}catch(Oe){console.warn("Could not retrieve cached video blob:",Oe)}oe(_e),j(null)}catch(_e){console.error("Error resolving URL:",_e),j("Erro ao carregar")}}})()},[n==null?void 0:n.id]),M.useEffect(()=>{if(re){H.current&&H.current.pause();return}const ye=H.current;if(!ye||!K)return;(async()=>{var Oe;if(K)try{!ye.src.includes(K)&&ye.src!==K&&(console.log("Loading new source:",K),ye.pause(),ye.src=K,ye.load()),r?(ge(),ye.paused&&(((Oe=je.current)==null?void 0:Oe.state)==="suspended"&&await je.current.resume().catch(()=>{}),await ye.play())):ye.paused||ye.pause()}catch(Ze){Ze.name==="NotAllowedError"?j("Clique para tocar"):Ze.name==="NotSupportedError"?(console.error("Not Supported Source:",K),j("Formato inválido"),qe.error("Este arquivo não pode ser reproduzido.")):Ze.name!=="AbortError"&&(console.error("Playback Sync Error:",Ze.name,Ze.message),j("Erro no Player")),i(!1)}})()},[K,r]),M.useEffect(()=>{G.current.length>0&&je.current&&(je.current.state==="suspended"&&je.current.resume().then(ne).catch(()=>{}),ne())},[N,z,B]),M.useEffect(()=>{Y.current&&je.current&&(je.current.state==="suspended"&&je.current.resume().then(ne).catch(()=>{}),ne())},[U,B]);const Ae=(ye,_e)=>{if(!Number.isFinite(_e))return;ge();const Oe=[...N];Oe[ye]=_e,de.current={...de.current,eqGains:Oe},R(Oe),ne()},Ce=()=>{H.current&&!k&&v(H.current.currentTime/H.current.duration||0)},Be=()=>{H.current&&h(H.current.duration)},We=ye=>{b(!0),v(ye[0])},Je=ye=>{const _e=ye[0]*w;re&&te.current?te.current.seekTo(_e,"seconds"):H.current&&Number.isFinite(w)&&w>0&&Number.isFinite(_e)&&(H.current.currentTime=_e),b(!1)},mt=()=>{const ye=$.current;if(!ye)return;const _e=document;if(_e.fullscreenElement||_e.webkitFullscreenElement||_e.mozFullScreenElement||_e.msFullscreenElement)_e.exitFullscreen?_e.exitFullscreen():_e.webkitExitFullscreen?_e.webkitExitFullscreen():_e.mozCancelFullScreen?_e.mozCancelFullScreen():_e.msExitFullscreen&&_e.msExitFullscreen();else{const Oe=ye;Oe.requestFullscreen?Oe.requestFullscreen():Oe.webkitRequestFullscreen?Oe.webkitRequestFullscreen():Oe.webkitEnterFullscreen?Oe.webkitEnterFullscreen():Oe.mozRequestFullScreen?Oe.mozRequestFullScreen():Oe.msRequestFullscreen&&Oe.msRequestFullscreen()}},He=ye=>{if(isNaN(ye))return"0:00";const _e=new Date(ye*1e3),Oe=_e.getUTCMinutes(),Ze=_e.getUTCSeconds().toString().padStart(2,"0");return`${Oe}:${Ze}`};return f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:Et("fixed inset-0 z-[100] bg-black/95 transition-all duration-500 flex flex-col items-center justify-center p-8",I?"opacity-100 pointer-events-auto":"opacity-0 pointer-events-none scale-110"),children:[f.jsxs("div",{className:"absolute top-8 right-8 z-[110] flex items-center space-x-4",children:[f.jsx("div",{className:"flex items-center space-x-2 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md",children:[{id:"spectrum",icon:ac,label:"Espectro"},{id:"lightning",icon:tc,label:"Raio"},{id:"wave",icon:Nv,label:"Onda"},{id:"circles",icon:Rv,label:"Círculos"},{id:"bars",icon:h2,label:"Barras"},{id:"particles",icon:g2,label:"Partículas"}].map(ye=>f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>D(ye.id),className:Et("w-10 h-10 rounded-full transition-all",S===ye.id?"bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]":"text-zinc-400 hover:text-white"),title:ye.label,children:f.jsx(ye.icon,{className:"w-5 h-5"})},ye.id))}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>V(!1),className:"w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20",children:f.jsx(Ti,{className:"w-6 h-6"})})]}),f.jsxs("div",{className:"w-full h-full max-w-6xl mx-auto flex flex-col items-center justify-center space-y-12",children:[f.jsx("div",{className:"w-full h-96 relative",children:f.jsx(Qb,{analyser:se.current,isPlaying:r,style:S,className:"opacity-100 w-full h-full drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]"})}),f.jsxs("div",{className:"text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700",children:[f.jsx("h2",{className:"text-4xl font-black text-white tracking-tighter uppercase",children:n==null?void 0:n.title}),f.jsx("p",{className:"text-xl text-zinc-400 font-medium",children:n==null?void 0:n.artist})]}),f.jsxs("div",{className:"flex items-center space-x-12 pt-8",children:[f.jsx(Xe,{variant:"ghost",size:"icon",onClick:c,className:"text-white hover:bg-white/10 transition-all hover:scale-110 w-16 h-16 rounded-full border border-white/5",children:f.jsx(Ov,{className:"w-8 h-8 fill-current"})}),f.jsx(Xe,{onClick:()=>{ge(),i(!r)},className:"w-24 h-24 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all hover:scale-110 active:scale-95",children:r?f.jsx(ss,{className:"w-10 h-10 fill-current"}):f.jsx(Ji,{className:"w-10 h-10 fill-current ml-2"})}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:s,className:"text-white hover:bg-white/10 transition-all hover:scale-110 w-16 h-16 rounded-full border border-white/5",children:f.jsx(zv,{className:"w-8 h-8 fill-current"})})]})]})]}),f.jsxs("div",{ref:$,className:Et("fixed bottom-[164px] right-4 md:bottom-28 md:right-8 w-64 md:w-96 aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-50 transition-all duration-500 group/video",(ae||re)&&E?"scale-100 opacity-100 translate-y-0":"scale-75 opacity-0 translate-y-20 pointer-events-none"),children:[re&&n&&f.jsx(K4,{ref:te,url:T4(n.audioUrl),playing:r,volume:Math.min(1,Math.max(0,d*(U>=0?Math.min(2.5,Math.pow(10,U/20)):Math.pow(10,U/20)))),muted:_,width:"100%",height:"100%",controls:!1,onProgress:ye=>!k&&v(ye.played),onDuration:ye=>h(ye),onEnded:s,onPlay:()=>i(!0),onPause:()=>i(!1),className:"w-full h-full"}),f.jsx("video",{ref:H,src:re?void 0:K||void 0,onTimeUpdate:Ce,onLoadedMetadata:Be,onLoadedData:()=>{ge(),ne()},onPlay:()=>{ge(),ne()},onPlaying:()=>{ge(),ne()},onEnded:s,playsInline:!0,"webkit-playsinline":"true",crossOrigin:K&&!K.startsWith("blob:")&&!K.startsWith("data:")?"anonymous":void 0,className:Et("w-full h-full object-contain cursor-pointer",re?"hidden":"block"),onDoubleClick:mt,onClick:()=>{var ye,_e;r?((ye=H.current)==null||ye.pause(),i(!1)):(ge(),(_e=H.current)==null||_e.play().catch(()=>{}),i(!0))},onError:ye=>{var St,ht;if(re)return;const _e=ye.target;if(_e.crossOrigin&&K&&!K.startsWith("blob:")){console.warn("CORS retry without crossOrigin for:",K),_e.removeAttribute("crossorigin"),_e.load(),r&&_e.play().catch(()=>{});return}const Oe=((St=_e.error)==null?void 0:St.message)||"Erro de formato ou rede",Ze=(ht=_e.error)==null?void 0:ht.code;console.error("Player Error:",Ze,Oe),j(`Erro ${Ze}`),r&&qe.error(`Erro: ${Oe}`),i(!1)}}),Se==="connected"&&f.jsxs("div",{className:"absolute bottom-2 left-2 right-2 bg-black/85 backdrop-blur-md rounded-xl p-2.5 flex items-center justify-between border border-emerald-500/40 text-xs shadow-xl z-20",children:[f.jsxs("span",{className:"flex items-center gap-2 text-emerald-400 font-bold truncate",children:[f.jsx(Xr,{className:"w-4 h-4 shrink-0 animate-pulse"}),f.jsxs("span",{className:"truncate",children:["Transmitindo em: ",ue||"Smart TV"]})]}),f.jsx("button",{onClick:ye=>{ye.stopPropagation(),Re()},className:"text-[10px] text-red-400 hover:text-red-300 font-bold ml-2 uppercase px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 transition-colors shrink-0",children:"Parar"})]}),f.jsxs("div",{className:"absolute top-2 right-2 md:opacity-0 md:group-hover/video:opacity-100 transition-opacity flex flex-col space-y-2 z-20",children:[ce&&f.jsx(Xe,{variant:"ghost",size:"icon",onClick:ye=>{ye.stopPropagation(),O(!0)},className:Et("w-10 h-10 md:w-8 md:h-8 rounded-full border transition-all",Se==="connected"?"bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/30":Se==="connecting"?"bg-amber-500/80 text-white border-amber-400 animate-pulse":"bg-black/60 md:bg-black/50 hover:bg-black/80 text-white border-white/10"),title:"Transmitir para TV / Chromecast",children:f.jsx(Xr,{className:"w-5 h-5 md:w-4 md:h-4"})}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:ye=>{ye.stopPropagation(),Ne()},className:Et("w-10 h-10 md:w-8 md:h-8 rounded-full border transition-all",F?"bg-blue-600 text-white border-blue-400":"bg-black/60 md:bg-black/50 hover:bg-black/80 text-white border-white/10"),title:"Janela Flutuante (Picture-in-Picture)",children:f.jsx(U0,{className:"w-5 h-5 md:w-4 md:h-4"})}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:ye=>{ye.stopPropagation(),mt()},className:"w-10 h-10 md:w-8 md:h-8 bg-black/60 md:bg-black/50 hover:bg-black/80 text-white rounded-full border border-white/10",title:"Tela Cheia",children:f.jsx(Hd,{className:"w-5 h-5 md:w-4 md:h-4"})}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:ye=>{ye.stopPropagation(),y(!1)},className:"w-10 h-10 md:w-8 md:h-8 bg-red-500/60 md:bg-red-500/50 hover:bg-red-500/80 text-white rounded-full border border-red-500/20",title:"Fechar vídeo",children:f.jsx(Ti,{className:"w-5 h-5 md:w-4 md:h-4"})})]})]}),n&&f.jsxs("div",{id:l,className:"fixed bottom-[74px] md:relative md:bottom-0 left-0 right-0 flex flex-col z-40",children:[f.jsxs("div",{className:"h-10 md:h-14 bg-black/60 backdrop-blur-xl border-t border-white/5 flex items-center justify-center overflow-hidden relative group/vis",children:[f.jsx(Qb,{analyser:se.current,isPlaying:r,style:S,className:"opacity-90 max-w-4xl mx-auto drop-shadow-[0_0_15px_rgba(59,130,246,0.2)]"}),f.jsxs("div",{className:"absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2 opacity-0 group-hover/vis:opacity-100 transition-opacity",children:[f.jsx("div",{className:"flex items-center bg-black/40 rounded-full border border-white/10 p-0.5",children:[{id:"spectrum",icon:ac},{id:"lightning",icon:tc},{id:"wave",icon:Nv},{id:"circles",icon:Rv}].map(ye=>f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>D(ye.id),className:Et("w-6 h-6 p-0 rounded-full",S===ye.id?"text-blue-400 bg-white/5":"text-zinc-500"),children:f.jsx(ye.icon,{className:"w-3.5 h-3.5"})},ye.id))}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>V(!0),className:"w-8 h-8 rounded-full text-zinc-500 hover:text-white",children:f.jsx(Hd,{className:"w-4 h-4"})})]})]}),f.jsxs("div",{className:"relative h-20 md:h-28 bg-black/90 md:bg-black/80 backdrop-blur-3xl border-t border-white/5 px-4 md:px-6 flex items-center justify-between shadow-[0_-20px_50px_rgba(0,0,0,0.5)]",children:[f.jsxs("div",{className:"absolute top-0 left-0 right-0 h-1.5 z-50",children:[f.jsx(Wt,{value:[g],max:1,step:.001,onValueChange:We,onValueCommitted:Je,className:"absolute top-0 left-0 right-0 h-full cursor-pointer opacity-0 hover:opacity-100 transition-opacity"}),f.jsx("div",{className:"absolute top-0 left-0 right-0 h-1 pointer-events-none bg-white/5",children:f.jsx("div",{className:"h-full bg-blue-500 shadow-[0_0_10px_#3b82f6] transition-all duration-150",style:{width:`${g*100}%`}})})]}),f.jsxs("div",{onClick:()=>{r?i(!1):(ge(),i(!0))},className:"flex items-center space-x-3 md:space-x-4 w-auto md:w-1/4 min-w-0 md:min-w-[240px] cursor-pointer group hover:bg-white/5 active:scale-95 transition-all p-2 rounded-xl",title:r?"Pausar":"Reproduzir",children:[f.jsxs("div",{className:"relative flex-shrink-0",children:[f.jsx(cs,{src:n.coverUrl||void 0,className:"w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl shadow-2xl object-cover border border-white/10",fallback:f.jsx("div",{className:"w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl bg-zinc-800 flex items-center justify-center",children:ae||re?f.jsx(ki,{className:"w-6 h-6 text-blue-400/70"}):f.jsx(Mn,{className:"w-6 h-6 text-zinc-600"})})}),f.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg md:rounded-xl",children:r?f.jsx(ss,{className:"w-6 h-6 text-white fill-current"}):f.jsx(Ji,{className:"w-6 h-6 text-white fill-current ml-1"})})]}),f.jsxs("div",{className:"flex flex-col truncate pr-2",children:[f.jsxs("div",{className:"flex items-center space-x-2 truncate",children:[ae?f.jsx(ki,{className:"w-3 h-3 text-blue-400 flex-shrink-0"}):f.jsx(Mn,{className:"w-3 h-3 text-zinc-400 flex-shrink-0"}),f.jsx("span",{className:"text-xs md:text-sm font-bold text-white truncate",children:n.title})]}),f.jsx("span",{className:"text-[10px] md:text-xs text-zinc-400 truncate",children:n.artist}),Se==="connected"&&f.jsxs("span",{className:"text-[9px] text-emerald-400 font-bold flex items-center gap-1",children:[f.jsx(Xr,{className:"w-2.5 h-2.5 animate-pulse"}),"Transmitindo: ",ue||"Smart TV"]}),T&&f.jsx("span",{className:"text-[8px] md:text-[10px] text-red-500 truncate font-bold animate-pulse",children:T})]})]}),f.jsxs("div",{className:"flex items-center md:flex-col md:items-center space-x-4 md:space-x-0 md:flex-1 md:max-w-xl md:px-8",children:[f.jsxs("div",{className:"flex items-center space-x-4 md:space-x-8 md:mb-2",children:[(ae||re)&&f.jsxs("div",{className:"flex items-center space-x-1",children:[f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>y(!E),className:Et("w-8 h-8 rounded-full transition-all",E?"bg-blue-500/20 text-blue-400":"text-zinc-500 hover:text-white"),title:E?"Ocultar vídeo":"Mostrar vídeo",children:f.jsx(v2,{className:"w-4 h-4"})}),ce&&f.jsxs(Xe,{variant:"ghost",size:"icon",onClick:()=>O(!0),className:Et("w-8 h-8 rounded-full transition-all relative",Se==="connected"?"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30":Se==="connecting"?"bg-amber-500/20 text-amber-400 animate-pulse":"text-zinc-500 hover:text-white"),title:Se==="connected"?`Transmitindo em ${ue||"TV"}`:"Transmitir para TV (Chromecast / Smart TV)",children:[f.jsx(Xr,{className:"w-4 h-4"}),Se==="connected"&&f.jsx("span",{className:"absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400"})]}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:mt,className:"w-8 h-8 rounded-full text-zinc-500 hover:text-white hidden md:flex",title:"Tela Cheia",children:f.jsx(Hd,{className:"w-4 h-4"})})]}),f.jsx(Xe,{variant:"ghost",size:"icon",className:"text-zinc-500 hover:text-white transition-colors hidden md:flex",children:f.jsx(b2,{className:"w-4 h-4"})}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:c,className:"text-zinc-400 hover:text-white transition-all hover:scale-110",children:f.jsx(Ov,{className:"w-5 h-5 md:w-6 md:h-6 fill-current"})}),f.jsx(Xe,{onClick:()=>{ge(),i(!r)},className:"w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-white/90 text-black flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-90",children:r?f.jsx(ss,{className:"w-5 h-5 md:w-6 md:h-6 fill-current"}):f.jsx(Ji,{className:"w-5 h-5 md:w-6 md:h-6 fill-current ml-1"})}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:s,className:"text-zinc-400 hover:text-white transition-all hover:scale-110",children:f.jsx(zv,{className:"w-5 h-5 md:w-6 md:h-6 fill-current"})}),f.jsx(Xe,{variant:"ghost",size:"icon",className:"text-zinc-500 hover:text-white transition-colors hidden md:flex",children:f.jsx(x2,{className:"w-4 h-4"})})]}),f.jsxs("div",{className:"hidden md:flex items-center space-x-3 w-full",children:[f.jsx("span",{className:"text-[10px] font-medium text-zinc-500 w-10 text-right tabular-nums",children:He(g*w)}),f.jsx(Wt,{value:[g],max:1,step:.001,onValueChange:We,onValueCommitted:Je,className:"flex-1"}),f.jsx("span",{className:"text-[10px] font-medium text-zinc-500 w-10 tabular-nums",children:He(w)})]})]}),f.jsxs("div",{className:"flex items-center justify-end space-x-2 md:space-x-4 w-auto md:w-1/4 md:min-w-[240px] px-2 md:px-0",children:[f.jsxs(l4,{children:[f.jsx(c4,{className:Et("group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 h-10 w-10 md:mr-2",z?"text-blue-500 bg-blue-500/10":"text-zinc-500 hover:bg-muted"),title:"Equalizador de Qualidade",children:f.jsx(y2,{className:"w-5 h-5"})}),f.jsx(u4,{className:"w-[calc(100vw-32px)] md:w-[480px] bg-zinc-900 border-white/10 p-4 md:p-6 rounded-2xl shadow-2xl",side:"top",align:"end",sideOffset:20,children:f.jsxs("div",{className:"space-y-4",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{children:[f.jsxs("h4",{className:"text-white font-bold flex items-center gap-2",children:[f.jsx(w2,{className:"w-4 h-4 text-blue-500"}),"Equalizador Profissional"]}),f.jsx("p",{className:Et("text-[10px] uppercase tracking-widest font-bold mt-0.5",re?"text-amber-400":ae?"text-emerald-400":"text-zinc-500"),children:re?"YouTube (Iframe) • Amp Ativo até 100%":ae?"Vídeo Local • 10 Bandas + Amp (+24dB) Ativos":"Resolução de 10 Bandas • Precisão Studio"})]}),f.jsx(Xe,{variant:"ghost",size:"sm",disabled:re,className:Et("text-[10px] font-black uppercase tracking-tighter px-3 h-7 rounded-full transition-all",z&&!re?"bg-green-500/20 text-green-500 border border-green-500/20":"bg-red-500/20 text-red-500 border border-red-500/20"),onClick:()=>{ge();const ye=!z;de.current={...de.current,isEqEnabled:ye},P(ye),ne()},children:z?"Ativado":"Desativado"})]}),re&&f.jsxs("div",{className:"rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-[11px] text-amber-200/90 leading-snug",children:["O navegador bloqueia filtros de frequência em players externos do YouTube. O ",f.jsx("strong",{children:"Amp"})," continua ajustando o volume; para usar as 10 bandas em vídeos, importe o vídeo na aba ",f.jsx("strong",{children:"Upload"}),"."]}),f.jsxs("div",{className:"flex justify-between items-end h-56 gap-1 pt-2 px-1",children:[f.jsxs("div",{className:"flex flex-col items-center w-10 h-full border-r border-white/5 pr-2 shrink-0 group/amp",children:[f.jsx("span",{className:"text-[9px] font-black text-blue-500 mb-2 uppercase tracking-tighter text-center h-6 flex items-center group-hover/amp:text-blue-400 transition-colors pointer-events-none",children:"Amp"}),f.jsx("div",{className:"h-36 w-full flex items-center justify-center relative",children:f.jsx(Wt,{orientation:"vertical",value:[U],min:-12,max:24,step:.5,onValueChange:ye=>{ge(),de.current={...de.current,preampGain:ye[0]},L(ye[0]),ne()},className:"h-full"})}),f.jsx("div",{className:"w-full text-center h-5 mt-2 flex items-center justify-center pointer-events-none",children:f.jsx("span",{className:Et("text-[9px] font-mono font-bold tabular-nums transition-colors",U>0?"text-blue-500":"text-zinc-500"),children:U>0?`+${U}`:U})})]}),f.jsx("div",{className:"flex flex-1 justify-between gap-1 h-full overflow-x-auto overflow-y-hidden no-scrollbar pb-1",children:pe.map((ye,_e)=>f.jsxs("div",{className:"flex flex-col items-center w-8 h-full shrink-0 group/band",children:[f.jsx("span",{className:"text-[8px] font-black text-zinc-600 h-6 mb-2 flex items-end justify-center pb-0.5 group-hover/band:text-zinc-400 transition-colors pointer-events-none",children:ye>=1e3?`${ye/1e3}k`:ye}),f.jsxs("div",{className:"h-36 w-full flex items-center justify-center relative",children:[f.jsx("div",{className:"absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/5 -translate-x-1/2 pointer-events-none"}),f.jsx(Wt,{orientation:"vertical",value:[N[_e]],min:-12,max:18,step:.5,onValueChange:Oe=>Ae(_e,Oe[0]),disabled:!z||re,className:"h-full"})]}),f.jsx("div",{className:"w-full text-center h-5 mt-2 flex items-center justify-center pointer-events-none",children:f.jsx("span",{className:Et("text-[8px] font-mono tabular-nums transition-colors",N[_e]>0?"text-blue-400":"text-zinc-500"),children:N[_e]>0?`+${N[_e].toFixed(1)}`:N[_e].toFixed(1)})})]},ye))})]}),f.jsxs("div",{className:"pt-4 border-t border-white/5 flex gap-2",children:[f.jsx(Xe,{variant:"ghost",size:"sm",className:"flex-1 text-[10px] font-bold text-zinc-400 hover:text-white uppercase tracking-tighter",onClick:()=>{ge();const ye=new Array(10).fill(0);de.current={...de.current,eqGains:ye,preampGain:0},R(ye),L(0),ne()},children:"Resetar"}),f.jsx(Xe,{variant:"ghost",size:"sm",disabled:re,className:"flex-1 text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-tighter",onClick:()=>{ge();const ye=[8,6,4,0,-2,-1,2,5,7,9];de.current={...de.current,eqGains:ye,isEqEnabled:!0},P(!0),R(ye),ne()},children:"Reforço V"}),f.jsx(Xe,{variant:"ghost",size:"sm",disabled:re,className:"flex-1 text-[10px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-tighter",onClick:()=>{ge();const ye=[12,10,5,0,0,0,0,0,0,0];de.current={...de.current,eqGains:ye,isEqEnabled:!0},P(!0),R(ye),ne()},children:"Super Bass"})]})]})})]}),f.jsxs("div",{className:"flex items-center space-x-3 group",children:[f.jsx(Xe,{variant:"ghost",size:"icon",className:"text-zinc-500 hover:text-white p-0 h-auto w-auto",onClick:()=>x(!_),children:_||d===0?f.jsx(Mv,{className:"w-5 h-5 text-red-500"}):f.jsx(Mv,{className:"w-5 h-5"})}),f.jsx("div",{className:"w-24",children:f.jsx(Wt,{value:[_?0:d],max:1,step:.01,onValueChange:ye=>p(ye[0]),className:"cursor-pointer"})})]})]})]})]}),f.jsx(Q4,{isOpen:W,onClose:()=>O(!1),currentSong:n,connectionState:Se,connectedDevice:ue,onPromptCast:Me,onDisconnectCast:Re,onTogglePictureInPicture:Ne,isPipActive:F})]})}function $4({songs:n,onPlay:r}){return f.jsxs("div",{className:"p-4 md:p-10 space-y-10",children:[f.jsxs("header",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-0",children:[f.jsxs("div",{children:[f.jsx("h1",{className:"text-3xl md:text-4xl font-bold text-white tracking-tight mb-2 text-center md:text-left",children:"Bem-vindo de volta"}),f.jsx("p",{className:"text-zinc-500 font-medium text-center md:text-left",children:"Sua biblioteca de músicas, vídeos e downloads em destaque."})]}),f.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 mx-auto md:mx-0",children:[f.jsx(xx,{compact:!0}),f.jsxs("button",{type:"button",onClick:bp,className:"flex items-center space-x-2 text-zinc-200 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 text-xs font-semibold transition-colors cursor-pointer",children:[f.jsx(ip,{className:"w-4 h-4 text-blue-400"}),f.jsx("span",{children:"HTML (APK)"})]}),f.jsxs("div",{className:"flex items-center space-x-2 text-zinc-400 bg-white/5 px-4 py-2 rounded-full border border-white/5 w-fit",children:[f.jsx(P0,{className:"w-4 h-4"}),f.jsx("span",{className:"text-xs font-semibold",children:"Sua Coleção"})]})]})]}),f.jsxs("section",{children:[f.jsxs("div",{className:"flex items-center space-x-3 mb-8",children:[f.jsx("div",{className:"w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center",children:f.jsx(E2,{className:"w-4 h-4 text-blue-500"})}),f.jsx("h2",{className:"text-2xl font-bold text-white tracking-tight",children:"Sua Biblioteca"})]}),n.length===0?f.jsxs("div",{className:"py-20 text-center bg-white/5 rounded-3xl border border-dashed border-white/10",children:[f.jsx("div",{className:"w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-full flex items-center justify-center mb-4 mx-auto border border-white/5",children:f.jsx(Mn,{className:"w-8 h-8 md:w-10 md:h-10 text-zinc-700"})}),f.jsx("h3",{className:"text-xl font-bold text-white mb-2",children:"Nenhum item encontrado"}),f.jsx("p",{className:"text-zinc-500 max-w-xs mx-auto text-sm",children:"Sua biblioteca está vazia. Vá para a aba de Upload para adicionar suas músicas e vídeos."})]}):f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8",children:n.map((i,s)=>f.jsxs(Sn.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},transition:{delay:s*.03},className:"group cursor-pointer",children:[f.jsxs("div",{className:"relative aspect-square mb-4 overflow-hidden rounded-2xl shadow-2xl border border-white/5 bg-zinc-900",children:[f.jsx(cs,{src:i.coverUrl,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-110",fallback:f.jsx("div",{className:"w-full h-full flex items-center justify-center bg-zinc-800",children:i.type==="video"?f.jsx(ki,{className:"w-8 h-8 text-blue-400/70"}):f.jsx(Mn,{className:"w-8 h-8 text-zinc-600"})})}),f.jsx("div",{className:"absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md border border-white/10 flex items-center space-x-1",children:i.type==="video"?f.jsx(ki,{className:"w-3 h-3 text-blue-400"}):f.jsx(Mn,{className:"w-3 h-3 text-zinc-400"})}),f.jsx("div",{className:"absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center",children:f.jsx("button",{onClick:c=>{c.stopPropagation(),r(i)},className:"w-12 h-12 md:w-14 md:h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-all duration-300 transform active:scale-95",children:f.jsx(Ji,{className:"w-6 h-6 md:w-7 md:h-7 text-white fill-current ml-1"})})})]}),f.jsxs("div",{className:"space-y-1",children:[f.jsx("h3",{onClick:()=>r(i),className:"font-bold text-white text-sm md:text-base truncate group-hover:text-blue-400 transition-colors",children:i.title}),f.jsx("p",{className:"text-[10px] md:text-xs font-medium text-zinc-500 truncate uppercase tracking-wider",children:i.artist||"Local"})]})]},i.id))})]})]})}function Ip(n){return new Promise(r=>{if(typeof document>"u"||!n){r(null);return}const i=document.createElement("video"),s=URL.createObjectURL(n);let c=!1;const l=()=>{try{i.pause(),i.removeAttribute("src"),i.load()}catch{}URL.revokeObjectURL(s)},d=v=>{c||(c=!0,clearTimeout(g),l(),r(v))},p=()=>{try{const v=i.videoWidth,w=i.videoHeight;if(!v||!w){d(null);return}const h=640,_=v>h?h/v:1,x=Math.max(1,Math.round(v*_)),k=Math.max(1,Math.round(w*_)),b=document.createElement("canvas");b.width=x,b.height=k;const E=b.getContext("2d");if(!E){d(null);return}E.drawImage(i,0,0,x,k),b.toBlob(y=>d(y||null),"image/jpeg",.85)}catch{d(null)}},g=window.setTimeout(()=>{i.readyState>=2&&i.videoWidth>0?p():d(null)},6e3);i.preload="auto",i.muted=!0,i.playsInline=!0,i.setAttribute("playsinline","true"),i.onloadeddata=()=>{const v=Number.isFinite(i.duration)&&i.duration>0?i.duration:0,w=v>.6?Math.min(1.5,v*.15):0;if(w>.05)try{i.currentTime=w}catch{p()}else p()},i.onseeked=()=>{p()},i.onerror=()=>{d(null)},i.src=s;try{i.load()}catch{d(null)}})}const jf=new Set;async function Ny(n){let r=!1;for(const i of n)if(!(!i||i.type!=="video"||i.source==="youtube"||!i.audioUrl||!i.audioUrl.startsWith("local://")||i.coverUrl&&!i.coverUrl.includes("picsum.photos")||jf.has(i.id))){jf.add(i.id);try{const c=i.audioUrl.replace("local://","");if(await Nc(`thumb_${c}`)){await ma({...i,coverUrl:`local://thumb_${c}`}),r=!0;continue}const d=await Rc(c);if(!d)continue;const p=await Ip(d);if(p){const g=`thumb_${c}`;await er(g,p),await ma({...i,coverUrl:`local://${g}`}),r=!0}}catch{}finally{jf.delete(i.id)}}return r}function Gl(n){throw new Error('Could not dynamically require "'+n+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Nf={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var p0;function eA(){return p0||(p0=1,(function(n,r){(function(i){n.exports=i()})(function(){return(function i(s,c,l){function d(v,w){if(!c[v]){if(!s[v]){var h=typeof Gl=="function"&&Gl;if(!w&&h)return h(v,!0);if(p)return p(v,!0);var _=new Error("Cannot find module '"+v+"'");throw _.code="MODULE_NOT_FOUND",_}var x=c[v]={exports:{}};s[v][0].call(x.exports,function(k){var b=s[v][1][k];return d(b||k)},x,x.exports,i,s,c,l)}return c[v].exports}for(var p=typeof Gl=="function"&&Gl,g=0;g<l.length;g++)d(l[g]);return d})({1:[function(i,s,c){var l=i("./utils"),d=i("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";c.encode=function(g){for(var v,w,h,_,x,k,b,E=[],y=0,T=g.length,j=T,N=l.getTypeOf(g)!=="string";y<g.length;)j=T-y,h=N?(v=g[y++],w=y<T?g[y++]:0,y<T?g[y++]:0):(v=g.charCodeAt(y++),w=y<T?g.charCodeAt(y++):0,y<T?g.charCodeAt(y++):0),_=v>>2,x=(3&v)<<4|w>>4,k=1<j?(15&w)<<2|h>>6:64,b=2<j?63&h:64,E.push(p.charAt(_)+p.charAt(x)+p.charAt(k)+p.charAt(b));return E.join("")},c.decode=function(g){var v,w,h,_,x,k,b=0,E=0,y="data:";if(g.substr(0,y.length)===y)throw new Error("Invalid base64 input, it looks like a data url.");var T,j=3*(g=g.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(g.charAt(g.length-1)===p.charAt(64)&&j--,g.charAt(g.length-2)===p.charAt(64)&&j--,j%1!=0)throw new Error("Invalid base64 input, bad content length.");for(T=d.uint8array?new Uint8Array(0|j):new Array(0|j);b<g.length;)v=p.indexOf(g.charAt(b++))<<2|(_=p.indexOf(g.charAt(b++)))>>4,w=(15&_)<<4|(x=p.indexOf(g.charAt(b++)))>>2,h=(3&x)<<6|(k=p.indexOf(g.charAt(b++))),T[E++]=v,x!==64&&(T[E++]=w),k!==64&&(T[E++]=h);return T}},{"./support":30,"./utils":32}],2:[function(i,s,c){var l=i("./external"),d=i("./stream/DataWorker"),p=i("./stream/Crc32Probe"),g=i("./stream/DataLengthProbe");function v(w,h,_,x,k){this.compressedSize=w,this.uncompressedSize=h,this.crc32=_,this.compression=x,this.compressedContent=k}v.prototype={getContentWorker:function(){var w=new d(l.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new g("data_length")),h=this;return w.on("end",function(){if(this.streamInfo.data_length!==h.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),w},getCompressedWorker:function(){return new d(l.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},v.createWorkerFrom=function(w,h,_){return w.pipe(new p).pipe(new g("uncompressedSize")).pipe(h.compressWorker(_)).pipe(new g("compressedSize")).withStreamInfo("compression",h)},s.exports=v},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(i,s,c){var l=i("./stream/GenericWorker");c.STORE={magic:"\0\0",compressWorker:function(){return new l("STORE compression")},uncompressWorker:function(){return new l("STORE decompression")}},c.DEFLATE=i("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(i,s,c){var l=i("./utils"),d=(function(){for(var p,g=[],v=0;v<256;v++){p=v;for(var w=0;w<8;w++)p=1&p?3988292384^p>>>1:p>>>1;g[v]=p}return g})();s.exports=function(p,g){return p!==void 0&&p.length?l.getTypeOf(p)!=="string"?(function(v,w,h,_){var x=d,k=_+h;v^=-1;for(var b=_;b<k;b++)v=v>>>8^x[255&(v^w[b])];return-1^v})(0|g,p,p.length,0):(function(v,w,h,_){var x=d,k=_+h;v^=-1;for(var b=_;b<k;b++)v=v>>>8^x[255&(v^w.charCodeAt(b))];return-1^v})(0|g,p,p.length,0):0}},{"./utils":32}],5:[function(i,s,c){c.base64=!1,c.binary=!1,c.dir=!1,c.createFolders=!0,c.date=null,c.compression=null,c.compressionOptions=null,c.comment=null,c.unixPermissions=null,c.dosPermissions=null},{}],6:[function(i,s,c){var l=null;l=typeof Promise<"u"?Promise:i("lie"),s.exports={Promise:l}},{lie:37}],7:[function(i,s,c){var l=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",d=i("pako"),p=i("./utils"),g=i("./stream/GenericWorker"),v=l?"uint8array":"array";function w(h,_){g.call(this,"FlateWorker/"+h),this._pako=null,this._pakoAction=h,this._pakoOptions=_,this.meta={}}c.magic="\b\0",p.inherits(w,g),w.prototype.processChunk=function(h){this.meta=h.meta,this._pako===null&&this._createPako(),this._pako.push(p.transformTo(v,h.data),!1)},w.prototype.flush=function(){g.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},w.prototype.cleanUp=function(){g.prototype.cleanUp.call(this),this._pako=null},w.prototype._createPako=function(){this._pako=new d[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var h=this;this._pako.onData=function(_){h.push({data:_,meta:h.meta})}},c.compressWorker=function(h){return new w("Deflate",h)},c.uncompressWorker=function(){return new w("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(i,s,c){function l(x,k){var b,E="";for(b=0;b<k;b++)E+=String.fromCharCode(255&x),x>>>=8;return E}function d(x,k,b,E,y,T){var j,N,R=x.file,U=x.compression,L=T!==v.utf8encode,z=p.transformTo("string",T(R.name)),P=p.transformTo("string",v.utf8encode(R.name)),K=R.comment,oe=p.transformTo("string",T(K)),B=p.transformTo("string",v.utf8encode(K)),Z=P.length!==R.name.length,S=B.length!==K.length,D="",I="",V="",W=R.dir,O=R.date,F={crc32:0,compressedSize:0,uncompressedSize:0};k&&!b||(F.crc32=x.crc32,F.compressedSize=x.compressedSize,F.uncompressedSize=x.uncompressedSize);var X=0;k&&(X|=8),L||!Z&&!S||(X|=2048);var H=0,te=0;W&&(H|=16),y==="UNIX"?(te=798,H|=(function(J,ce){var Se=J;return J||(Se=ce?16893:33204),(65535&Se)<<16})(R.unixPermissions,W)):(te=20,H|=(function(J){return 63&(J||0)})(R.dosPermissions)),j=O.getUTCHours(),j<<=6,j|=O.getUTCMinutes(),j<<=5,j|=O.getUTCSeconds()/2,N=O.getUTCFullYear()-1980,N<<=4,N|=O.getUTCMonth()+1,N<<=5,N|=O.getUTCDate(),Z&&(I=l(1,1)+l(w(z),4)+P,D+="up"+l(I.length,2)+I),S&&(V=l(1,1)+l(w(oe),4)+B,D+="uc"+l(V.length,2)+V);var $="";return $+=`
\0`,$+=l(X,2),$+=U.magic,$+=l(j,2),$+=l(N,2),$+=l(F.crc32,4),$+=l(F.compressedSize,4),$+=l(F.uncompressedSize,4),$+=l(z.length,2),$+=l(D.length,2),{fileRecord:h.LOCAL_FILE_HEADER+$+z+D,dirRecord:h.CENTRAL_FILE_HEADER+l(te,2)+$+l(oe.length,2)+"\0\0\0\0"+l(H,4)+l(E,4)+z+D+oe}}var p=i("../utils"),g=i("../stream/GenericWorker"),v=i("../utf8"),w=i("../crc32"),h=i("../signature");function _(x,k,b,E){g.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=k,this.zipPlatform=b,this.encodeFileName=E,this.streamFiles=x,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}p.inherits(_,g),_.prototype.push=function(x){var k=x.meta.percent||0,b=this.entriesCount,E=this._sources.length;this.accumulate?this.contentBuffer.push(x):(this.bytesWritten+=x.data.length,g.prototype.push.call(this,{data:x.data,meta:{currentFile:this.currentFile,percent:b?(k+100*(b-E-1))/b:100}}))},_.prototype.openedSource=function(x){this.currentSourceOffset=this.bytesWritten,this.currentFile=x.file.name;var k=this.streamFiles&&!x.file.dir;if(k){var b=d(x,k,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:b.fileRecord,meta:{percent:0}})}else this.accumulate=!0},_.prototype.closedSource=function(x){this.accumulate=!1;var k=this.streamFiles&&!x.file.dir,b=d(x,k,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(b.dirRecord),k)this.push({data:(function(E){return h.DATA_DESCRIPTOR+l(E.crc32,4)+l(E.compressedSize,4)+l(E.uncompressedSize,4)})(x),meta:{percent:100}});else for(this.push({data:b.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},_.prototype.flush=function(){for(var x=this.bytesWritten,k=0;k<this.dirRecords.length;k++)this.push({data:this.dirRecords[k],meta:{percent:100}});var b=this.bytesWritten-x,E=(function(y,T,j,N,R){var U=p.transformTo("string",R(N));return h.CENTRAL_DIRECTORY_END+"\0\0\0\0"+l(y,2)+l(y,2)+l(T,4)+l(j,4)+l(U.length,2)+U})(this.dirRecords.length,b,x,this.zipComment,this.encodeFileName);this.push({data:E,meta:{percent:100}})},_.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},_.prototype.registerPrevious=function(x){this._sources.push(x);var k=this;return x.on("data",function(b){k.processChunk(b)}),x.on("end",function(){k.closedSource(k.previous.streamInfo),k._sources.length?k.prepareNextSource():k.end()}),x.on("error",function(b){k.error(b)}),this},_.prototype.resume=function(){return!!g.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},_.prototype.error=function(x){var k=this._sources;if(!g.prototype.error.call(this,x))return!1;for(var b=0;b<k.length;b++)try{k[b].error(x)}catch{}return!0},_.prototype.lock=function(){g.prototype.lock.call(this);for(var x=this._sources,k=0;k<x.length;k++)x[k].lock()},s.exports=_},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(i,s,c){var l=i("../compressions"),d=i("./ZipFileWorker");c.generateWorker=function(p,g,v){var w=new d(g.streamFiles,v,g.platform,g.encodeFileName),h=0;try{p.forEach(function(_,x){h++;var k=(function(T,j){var N=T||j,R=l[N];if(!R)throw new Error(N+" is not a valid compression method !");return R})(x.options.compression,g.compression),b=x.options.compressionOptions||g.compressionOptions||{},E=x.dir,y=x.date;x._compressWorker(k,b).withStreamInfo("file",{name:_,dir:E,date:y,comment:x.comment||"",unixPermissions:x.unixPermissions,dosPermissions:x.dosPermissions}).pipe(w)}),w.entriesCount=h}catch(_){w.error(_)}return w}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(i,s,c){function l(){if(!(this instanceof l))return new l;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var d=new l;for(var p in this)typeof this[p]!="function"&&(d[p]=this[p]);return d}}(l.prototype=i("./object")).loadAsync=i("./load"),l.support=i("./support"),l.defaults=i("./defaults"),l.version="3.10.1",l.loadAsync=function(d,p){return new l().loadAsync(d,p)},l.external=i("./external"),s.exports=l},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(i,s,c){var l=i("./utils"),d=i("./external"),p=i("./utf8"),g=i("./zipEntries"),v=i("./stream/Crc32Probe"),w=i("./nodejsUtils");function h(_){return new d.Promise(function(x,k){var b=_.decompressed.getContentWorker().pipe(new v);b.on("error",function(E){k(E)}).on("end",function(){b.streamInfo.crc32!==_.decompressed.crc32?k(new Error("Corrupted zip : CRC32 mismatch")):x()}).resume()})}s.exports=function(_,x){var k=this;return x=l.extend(x||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:p.utf8decode}),w.isNode&&w.isStream(_)?d.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):l.prepareContent("the loaded zip file",_,!0,x.optimizedBinaryString,x.base64).then(function(b){var E=new g(x);return E.load(b),E}).then(function(b){var E=[d.Promise.resolve(b)],y=b.files;if(x.checkCRC32)for(var T=0;T<y.length;T++)E.push(h(y[T]));return d.Promise.all(E)}).then(function(b){for(var E=b.shift(),y=E.files,T=0;T<y.length;T++){var j=y[T],N=j.fileNameStr,R=l.resolve(j.fileNameStr);k.file(R,j.decompressed,{binary:!0,optimizedBinaryString:!0,date:j.date,dir:j.dir,comment:j.fileCommentStr.length?j.fileCommentStr:null,unixPermissions:j.unixPermissions,dosPermissions:j.dosPermissions,createFolders:x.createFolders}),j.dir||(k.file(R).unsafeOriginalName=N)}return E.zipComment.length&&(k.comment=E.zipComment),k})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(i,s,c){var l=i("../utils"),d=i("../stream/GenericWorker");function p(g,v){d.call(this,"Nodejs stream input adapter for "+g),this._upstreamEnded=!1,this._bindStream(v)}l.inherits(p,d),p.prototype._bindStream=function(g){var v=this;(this._stream=g).pause(),g.on("data",function(w){v.push({data:w,meta:{percent:0}})}).on("error",function(w){v.isPaused?this.generatedError=w:v.error(w)}).on("end",function(){v.isPaused?v._upstreamEnded=!0:v.end()})},p.prototype.pause=function(){return!!d.prototype.pause.call(this)&&(this._stream.pause(),!0)},p.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},s.exports=p},{"../stream/GenericWorker":28,"../utils":32}],13:[function(i,s,c){var l=i("readable-stream").Readable;function d(p,g,v){l.call(this,g),this._helper=p;var w=this;p.on("data",function(h,_){w.push(h)||w._helper.pause(),v&&v(_)}).on("error",function(h){w.emit("error",h)}).on("end",function(){w.push(null)})}i("../utils").inherits(d,l),d.prototype._read=function(){this._helper.resume()},s.exports=d},{"../utils":32,"readable-stream":16}],14:[function(i,s,c){s.exports={isNode:typeof Buffer<"u",newBufferFrom:function(l,d){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(l,d);if(typeof l=="number")throw new Error('The "data" argument must not be a number');return new Buffer(l,d)},allocBuffer:function(l){if(Buffer.alloc)return Buffer.alloc(l);var d=new Buffer(l);return d.fill(0),d},isBuffer:function(l){return Buffer.isBuffer(l)},isStream:function(l){return l&&typeof l.on=="function"&&typeof l.pause=="function"&&typeof l.resume=="function"}}},{}],15:[function(i,s,c){function l(R,U,L){var z,P=p.getTypeOf(U),K=p.extend(L||{},w);K.date=K.date||new Date,K.compression!==null&&(K.compression=K.compression.toUpperCase()),typeof K.unixPermissions=="string"&&(K.unixPermissions=parseInt(K.unixPermissions,8)),K.unixPermissions&&16384&K.unixPermissions&&(K.dir=!0),K.dosPermissions&&16&K.dosPermissions&&(K.dir=!0),K.dir&&(R=y(R)),K.createFolders&&(z=E(R))&&T.call(this,z,!0);var oe=P==="string"&&K.binary===!1&&K.base64===!1;L&&L.binary!==void 0||(K.binary=!oe),(U instanceof h&&U.uncompressedSize===0||K.dir||!U||U.length===0)&&(K.base64=!1,K.binary=!0,U="",K.compression="STORE",P="string");var B=null;B=U instanceof h||U instanceof g?U:k.isNode&&k.isStream(U)?new b(R,U):p.prepareContent(R,U,K.binary,K.optimizedBinaryString,K.base64);var Z=new _(R,B,K);this.files[R]=Z}var d=i("./utf8"),p=i("./utils"),g=i("./stream/GenericWorker"),v=i("./stream/StreamHelper"),w=i("./defaults"),h=i("./compressedObject"),_=i("./zipObject"),x=i("./generate"),k=i("./nodejsUtils"),b=i("./nodejs/NodejsStreamInputAdapter"),E=function(R){R.slice(-1)==="/"&&(R=R.substring(0,R.length-1));var U=R.lastIndexOf("/");return 0<U?R.substring(0,U):""},y=function(R){return R.slice(-1)!=="/"&&(R+="/"),R},T=function(R,U){return U=U!==void 0?U:w.createFolders,R=y(R),this.files[R]||l.call(this,R,null,{dir:!0,createFolders:U}),this.files[R]};function j(R){return Object.prototype.toString.call(R)==="[object RegExp]"}var N={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(R){var U,L,z;for(U in this.files)z=this.files[U],(L=U.slice(this.root.length,U.length))&&U.slice(0,this.root.length)===this.root&&R(L,z)},filter:function(R){var U=[];return this.forEach(function(L,z){R(L,z)&&U.push(z)}),U},file:function(R,U,L){if(arguments.length!==1)return R=this.root+R,l.call(this,R,U,L),this;if(j(R)){var z=R;return this.filter(function(K,oe){return!oe.dir&&z.test(K)})}var P=this.files[this.root+R];return P&&!P.dir?P:null},folder:function(R){if(!R)return this;if(j(R))return this.filter(function(P,K){return K.dir&&R.test(P)});var U=this.root+R,L=T.call(this,U),z=this.clone();return z.root=L.name,z},remove:function(R){R=this.root+R;var U=this.files[R];if(U||(R.slice(-1)!=="/"&&(R+="/"),U=this.files[R]),U&&!U.dir)delete this.files[R];else for(var L=this.filter(function(P,K){return K.name.slice(0,R.length)===R}),z=0;z<L.length;z++)delete this.files[L[z].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(R){var U,L={};try{if((L=p.extend(R||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:d.utf8encode})).type=L.type.toLowerCase(),L.compression=L.compression.toUpperCase(),L.type==="binarystring"&&(L.type="string"),!L.type)throw new Error("No output type specified.");p.checkSupport(L.type),L.platform!=="darwin"&&L.platform!=="freebsd"&&L.platform!=="linux"&&L.platform!=="sunos"||(L.platform="UNIX"),L.platform==="win32"&&(L.platform="DOS");var z=L.comment||this.comment||"";U=x.generateWorker(this,L,z)}catch(P){(U=new g("error")).error(P)}return new v(U,L.type||"string",L.mimeType)},generateAsync:function(R,U){return this.generateInternalStream(R).accumulate(U)},generateNodeStream:function(R,U){return(R=R||{}).type||(R.type="nodebuffer"),this.generateInternalStream(R).toNodejsStream(U)}};s.exports=N},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(i,s,c){s.exports=i("stream")},{stream:void 0}],17:[function(i,s,c){var l=i("./DataReader");function d(p){l.call(this,p);for(var g=0;g<this.data.length;g++)p[g]=255&p[g]}i("../utils").inherits(d,l),d.prototype.byteAt=function(p){return this.data[this.zero+p]},d.prototype.lastIndexOfSignature=function(p){for(var g=p.charCodeAt(0),v=p.charCodeAt(1),w=p.charCodeAt(2),h=p.charCodeAt(3),_=this.length-4;0<=_;--_)if(this.data[_]===g&&this.data[_+1]===v&&this.data[_+2]===w&&this.data[_+3]===h)return _-this.zero;return-1},d.prototype.readAndCheckSignature=function(p){var g=p.charCodeAt(0),v=p.charCodeAt(1),w=p.charCodeAt(2),h=p.charCodeAt(3),_=this.readData(4);return g===_[0]&&v===_[1]&&w===_[2]&&h===_[3]},d.prototype.readData=function(p){if(this.checkOffset(p),p===0)return[];var g=this.data.slice(this.zero+this.index,this.zero+this.index+p);return this.index+=p,g},s.exports=d},{"../utils":32,"./DataReader":18}],18:[function(i,s,c){var l=i("../utils");function d(p){this.data=p,this.length=p.length,this.index=0,this.zero=0}d.prototype={checkOffset:function(p){this.checkIndex(this.index+p)},checkIndex:function(p){if(this.length<this.zero+p||p<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+p+"). Corrupted zip ?")},setIndex:function(p){this.checkIndex(p),this.index=p},skip:function(p){this.setIndex(this.index+p)},byteAt:function(){},readInt:function(p){var g,v=0;for(this.checkOffset(p),g=this.index+p-1;g>=this.index;g--)v=(v<<8)+this.byteAt(g);return this.index+=p,v},readString:function(p){return l.transformTo("string",this.readData(p))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var p=this.readInt(4);return new Date(Date.UTC(1980+(p>>25&127),(p>>21&15)-1,p>>16&31,p>>11&31,p>>5&63,(31&p)<<1))}},s.exports=d},{"../utils":32}],19:[function(i,s,c){var l=i("./Uint8ArrayReader");function d(p){l.call(this,p)}i("../utils").inherits(d,l),d.prototype.readData=function(p){this.checkOffset(p);var g=this.data.slice(this.zero+this.index,this.zero+this.index+p);return this.index+=p,g},s.exports=d},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(i,s,c){var l=i("./DataReader");function d(p){l.call(this,p)}i("../utils").inherits(d,l),d.prototype.byteAt=function(p){return this.data.charCodeAt(this.zero+p)},d.prototype.lastIndexOfSignature=function(p){return this.data.lastIndexOf(p)-this.zero},d.prototype.readAndCheckSignature=function(p){return p===this.readData(4)},d.prototype.readData=function(p){this.checkOffset(p);var g=this.data.slice(this.zero+this.index,this.zero+this.index+p);return this.index+=p,g},s.exports=d},{"../utils":32,"./DataReader":18}],21:[function(i,s,c){var l=i("./ArrayReader");function d(p){l.call(this,p)}i("../utils").inherits(d,l),d.prototype.readData=function(p){if(this.checkOffset(p),p===0)return new Uint8Array(0);var g=this.data.subarray(this.zero+this.index,this.zero+this.index+p);return this.index+=p,g},s.exports=d},{"../utils":32,"./ArrayReader":17}],22:[function(i,s,c){var l=i("../utils"),d=i("../support"),p=i("./ArrayReader"),g=i("./StringReader"),v=i("./NodeBufferReader"),w=i("./Uint8ArrayReader");s.exports=function(h){var _=l.getTypeOf(h);return l.checkSupport(_),_!=="string"||d.uint8array?_==="nodebuffer"?new v(h):d.uint8array?new w(l.transformTo("uint8array",h)):new p(l.transformTo("array",h)):new g(h)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(i,s,c){c.LOCAL_FILE_HEADER="PK",c.CENTRAL_FILE_HEADER="PK",c.CENTRAL_DIRECTORY_END="PK",c.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",c.ZIP64_CENTRAL_DIRECTORY_END="PK",c.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(i,s,c){var l=i("./GenericWorker"),d=i("../utils");function p(g){l.call(this,"ConvertWorker to "+g),this.destType=g}d.inherits(p,l),p.prototype.processChunk=function(g){this.push({data:d.transformTo(this.destType,g.data),meta:g.meta})},s.exports=p},{"../utils":32,"./GenericWorker":28}],25:[function(i,s,c){var l=i("./GenericWorker"),d=i("../crc32");function p(){l.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}i("../utils").inherits(p,l),p.prototype.processChunk=function(g){this.streamInfo.crc32=d(g.data,this.streamInfo.crc32||0),this.push(g)},s.exports=p},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(i,s,c){var l=i("../utils"),d=i("./GenericWorker");function p(g){d.call(this,"DataLengthProbe for "+g),this.propName=g,this.withStreamInfo(g,0)}l.inherits(p,d),p.prototype.processChunk=function(g){if(g){var v=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=v+g.data.length}d.prototype.processChunk.call(this,g)},s.exports=p},{"../utils":32,"./GenericWorker":28}],27:[function(i,s,c){var l=i("../utils"),d=i("./GenericWorker");function p(g){d.call(this,"DataWorker");var v=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,g.then(function(w){v.dataIsReady=!0,v.data=w,v.max=w&&w.length||0,v.type=l.getTypeOf(w),v.isPaused||v._tickAndRepeat()},function(w){v.error(w)})}l.inherits(p,d),p.prototype.cleanUp=function(){d.prototype.cleanUp.call(this),this.data=null},p.prototype.resume=function(){return!!d.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,l.delay(this._tickAndRepeat,[],this)),!0)},p.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(l.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},p.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var g=null,v=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":g=this.data.substring(this.index,v);break;case"uint8array":g=this.data.subarray(this.index,v);break;case"array":case"nodebuffer":g=this.data.slice(this.index,v)}return this.index=v,this.push({data:g,meta:{percent:this.max?this.index/this.max*100:0}})},s.exports=p},{"../utils":32,"./GenericWorker":28}],28:[function(i,s,c){function l(d){this.name=d||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}l.prototype={push:function(d){this.emit("data",d)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(d){this.emit("error",d)}return!0},error:function(d){return!this.isFinished&&(this.isPaused?this.generatedError=d:(this.isFinished=!0,this.emit("error",d),this.previous&&this.previous.error(d),this.cleanUp()),!0)},on:function(d,p){return this._listeners[d].push(p),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(d,p){if(this._listeners[d])for(var g=0;g<this._listeners[d].length;g++)this._listeners[d][g].call(this,p)},pipe:function(d){return d.registerPrevious(this)},registerPrevious:function(d){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=d.streamInfo,this.mergeStreamInfo(),this.previous=d;var p=this;return d.on("data",function(g){p.processChunk(g)}),d.on("end",function(){p.end()}),d.on("error",function(g){p.error(g)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var d=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),d=!0),this.previous&&this.previous.resume(),!d},flush:function(){},processChunk:function(d){this.push(d)},withStreamInfo:function(d,p){return this.extraStreamInfo[d]=p,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var d in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,d)&&(this.streamInfo[d]=this.extraStreamInfo[d])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var d="Worker "+this.name;return this.previous?this.previous+" -> "+d:d}},s.exports=l},{}],29:[function(i,s,c){var l=i("../utils"),d=i("./ConvertWorker"),p=i("./GenericWorker"),g=i("../base64"),v=i("../support"),w=i("../external"),h=null;if(v.nodestream)try{h=i("../nodejs/NodejsStreamOutputAdapter")}catch{}function _(k,b){return new w.Promise(function(E,y){var T=[],j=k._internalType,N=k._outputType,R=k._mimeType;k.on("data",function(U,L){T.push(U),b&&b(L)}).on("error",function(U){T=[],y(U)}).on("end",function(){try{var U=(function(L,z,P){switch(L){case"blob":return l.newBlob(l.transformTo("arraybuffer",z),P);case"base64":return g.encode(z);default:return l.transformTo(L,z)}})(N,(function(L,z){var P,K=0,oe=null,B=0;for(P=0;P<z.length;P++)B+=z[P].length;switch(L){case"string":return z.join("");case"array":return Array.prototype.concat.apply([],z);case"uint8array":for(oe=new Uint8Array(B),P=0;P<z.length;P++)oe.set(z[P],K),K+=z[P].length;return oe;case"nodebuffer":return Buffer.concat(z);default:throw new Error("concat : unsupported type '"+L+"'")}})(j,T),R);E(U)}catch(L){y(L)}T=[]}).resume()})}function x(k,b,E){var y=b;switch(b){case"blob":case"arraybuffer":y="uint8array";break;case"base64":y="string"}try{this._internalType=y,this._outputType=b,this._mimeType=E,l.checkSupport(y),this._worker=k.pipe(new d(y)),k.lock()}catch(T){this._worker=new p("error"),this._worker.error(T)}}x.prototype={accumulate:function(k){return _(this,k)},on:function(k,b){var E=this;return k==="data"?this._worker.on(k,function(y){b.call(E,y.data,y.meta)}):this._worker.on(k,function(){l.delay(b,arguments,E)}),this},resume:function(){return l.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(k){if(l.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new h(this,{objectMode:this._outputType!=="nodebuffer"},k)}},s.exports=x},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(i,s,c){if(c.base64=!0,c.array=!0,c.string=!0,c.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",c.nodebuffer=typeof Buffer<"u",c.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")c.blob=!1;else{var l=new ArrayBuffer(0);try{c.blob=new Blob([l],{type:"application/zip"}).size===0}catch{try{var d=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);d.append(l),c.blob=d.getBlob("application/zip").size===0}catch{c.blob=!1}}}try{c.nodestream=!!i("readable-stream").Readable}catch{c.nodestream=!1}},{"readable-stream":16}],31:[function(i,s,c){for(var l=i("./utils"),d=i("./support"),p=i("./nodejsUtils"),g=i("./stream/GenericWorker"),v=new Array(256),w=0;w<256;w++)v[w]=252<=w?6:248<=w?5:240<=w?4:224<=w?3:192<=w?2:1;v[254]=v[254]=1;function h(){g.call(this,"utf-8 decode"),this.leftOver=null}function _(){g.call(this,"utf-8 encode")}c.utf8encode=function(x){return d.nodebuffer?p.newBufferFrom(x,"utf-8"):(function(k){var b,E,y,T,j,N=k.length,R=0;for(T=0;T<N;T++)(64512&(E=k.charCodeAt(T)))==55296&&T+1<N&&(64512&(y=k.charCodeAt(T+1)))==56320&&(E=65536+(E-55296<<10)+(y-56320),T++),R+=E<128?1:E<2048?2:E<65536?3:4;for(b=d.uint8array?new Uint8Array(R):new Array(R),T=j=0;j<R;T++)(64512&(E=k.charCodeAt(T)))==55296&&T+1<N&&(64512&(y=k.charCodeAt(T+1)))==56320&&(E=65536+(E-55296<<10)+(y-56320),T++),E<128?b[j++]=E:(E<2048?b[j++]=192|E>>>6:(E<65536?b[j++]=224|E>>>12:(b[j++]=240|E>>>18,b[j++]=128|E>>>12&63),b[j++]=128|E>>>6&63),b[j++]=128|63&E);return b})(x)},c.utf8decode=function(x){return d.nodebuffer?l.transformTo("nodebuffer",x).toString("utf-8"):(function(k){var b,E,y,T,j=k.length,N=new Array(2*j);for(b=E=0;b<j;)if((y=k[b++])<128)N[E++]=y;else if(4<(T=v[y]))N[E++]=65533,b+=T-1;else{for(y&=T===2?31:T===3?15:7;1<T&&b<j;)y=y<<6|63&k[b++],T--;1<T?N[E++]=65533:y<65536?N[E++]=y:(y-=65536,N[E++]=55296|y>>10&1023,N[E++]=56320|1023&y)}return N.length!==E&&(N.subarray?N=N.subarray(0,E):N.length=E),l.applyFromCharCode(N)})(x=l.transformTo(d.uint8array?"uint8array":"array",x))},l.inherits(h,g),h.prototype.processChunk=function(x){var k=l.transformTo(d.uint8array?"uint8array":"array",x.data);if(this.leftOver&&this.leftOver.length){if(d.uint8array){var b=k;(k=new Uint8Array(b.length+this.leftOver.length)).set(this.leftOver,0),k.set(b,this.leftOver.length)}else k=this.leftOver.concat(k);this.leftOver=null}var E=(function(T,j){var N;for((j=j||T.length)>T.length&&(j=T.length),N=j-1;0<=N&&(192&T[N])==128;)N--;return N<0||N===0?j:N+v[T[N]]>j?N:j})(k),y=k;E!==k.length&&(d.uint8array?(y=k.subarray(0,E),this.leftOver=k.subarray(E,k.length)):(y=k.slice(0,E),this.leftOver=k.slice(E,k.length))),this.push({data:c.utf8decode(y),meta:x.meta})},h.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:c.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},c.Utf8DecodeWorker=h,l.inherits(_,g),_.prototype.processChunk=function(x){this.push({data:c.utf8encode(x.data),meta:x.meta})},c.Utf8EncodeWorker=_},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(i,s,c){var l=i("./support"),d=i("./base64"),p=i("./nodejsUtils"),g=i("./external");function v(b){return b}function w(b,E){for(var y=0;y<b.length;++y)E[y]=255&b.charCodeAt(y);return E}i("setimmediate"),c.newBlob=function(b,E){c.checkSupport("blob");try{return new Blob([b],{type:E})}catch{try{var y=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return y.append(b),y.getBlob(E)}catch{throw new Error("Bug : can't construct the Blob.")}}};var h={stringifyByChunk:function(b,E,y){var T=[],j=0,N=b.length;if(N<=y)return String.fromCharCode.apply(null,b);for(;j<N;)E==="array"||E==="nodebuffer"?T.push(String.fromCharCode.apply(null,b.slice(j,Math.min(j+y,N)))):T.push(String.fromCharCode.apply(null,b.subarray(j,Math.min(j+y,N)))),j+=y;return T.join("")},stringifyByChar:function(b){for(var E="",y=0;y<b.length;y++)E+=String.fromCharCode(b[y]);return E},applyCanBeUsed:{uint8array:(function(){try{return l.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return l.nodebuffer&&String.fromCharCode.apply(null,p.allocBuffer(1)).length===1}catch{return!1}})()}};function _(b){var E=65536,y=c.getTypeOf(b),T=!0;if(y==="uint8array"?T=h.applyCanBeUsed.uint8array:y==="nodebuffer"&&(T=h.applyCanBeUsed.nodebuffer),T)for(;1<E;)try{return h.stringifyByChunk(b,y,E)}catch{E=Math.floor(E/2)}return h.stringifyByChar(b)}function x(b,E){for(var y=0;y<b.length;y++)E[y]=b[y];return E}c.applyFromCharCode=_;var k={};k.string={string:v,array:function(b){return w(b,new Array(b.length))},arraybuffer:function(b){return k.string.uint8array(b).buffer},uint8array:function(b){return w(b,new Uint8Array(b.length))},nodebuffer:function(b){return w(b,p.allocBuffer(b.length))}},k.array={string:_,array:v,arraybuffer:function(b){return new Uint8Array(b).buffer},uint8array:function(b){return new Uint8Array(b)},nodebuffer:function(b){return p.newBufferFrom(b)}},k.arraybuffer={string:function(b){return _(new Uint8Array(b))},array:function(b){return x(new Uint8Array(b),new Array(b.byteLength))},arraybuffer:v,uint8array:function(b){return new Uint8Array(b)},nodebuffer:function(b){return p.newBufferFrom(new Uint8Array(b))}},k.uint8array={string:_,array:function(b){return x(b,new Array(b.length))},arraybuffer:function(b){return b.buffer},uint8array:v,nodebuffer:function(b){return p.newBufferFrom(b)}},k.nodebuffer={string:_,array:function(b){return x(b,new Array(b.length))},arraybuffer:function(b){return k.nodebuffer.uint8array(b).buffer},uint8array:function(b){return x(b,new Uint8Array(b.length))},nodebuffer:v},c.transformTo=function(b,E){if(E=E||"",!b)return E;c.checkSupport(b);var y=c.getTypeOf(E);return k[y][b](E)},c.resolve=function(b){for(var E=b.split("/"),y=[],T=0;T<E.length;T++){var j=E[T];j==="."||j===""&&T!==0&&T!==E.length-1||(j===".."?y.pop():y.push(j))}return y.join("/")},c.getTypeOf=function(b){return typeof b=="string"?"string":Object.prototype.toString.call(b)==="[object Array]"?"array":l.nodebuffer&&p.isBuffer(b)?"nodebuffer":l.uint8array&&b instanceof Uint8Array?"uint8array":l.arraybuffer&&b instanceof ArrayBuffer?"arraybuffer":void 0},c.checkSupport=function(b){if(!l[b.toLowerCase()])throw new Error(b+" is not supported by this platform")},c.MAX_VALUE_16BITS=65535,c.MAX_VALUE_32BITS=-1,c.pretty=function(b){var E,y,T="";for(y=0;y<(b||"").length;y++)T+="\\x"+((E=b.charCodeAt(y))<16?"0":"")+E.toString(16).toUpperCase();return T},c.delay=function(b,E,y){setImmediate(function(){b.apply(y||null,E||[])})},c.inherits=function(b,E){function y(){}y.prototype=E.prototype,b.prototype=new y},c.extend=function(){var b,E,y={};for(b=0;b<arguments.length;b++)for(E in arguments[b])Object.prototype.hasOwnProperty.call(arguments[b],E)&&y[E]===void 0&&(y[E]=arguments[b][E]);return y},c.prepareContent=function(b,E,y,T,j){return g.Promise.resolve(E).then(function(N){return l.blob&&(N instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(N))!==-1)&&typeof FileReader<"u"?new g.Promise(function(R,U){var L=new FileReader;L.onload=function(z){R(z.target.result)},L.onerror=function(z){U(z.target.error)},L.readAsArrayBuffer(N)}):N}).then(function(N){var R=c.getTypeOf(N);return R?(R==="arraybuffer"?N=c.transformTo("uint8array",N):R==="string"&&(j?N=d.decode(N):y&&T!==!0&&(N=(function(U){return w(U,l.uint8array?new Uint8Array(U.length):new Array(U.length))})(N))),N):g.Promise.reject(new Error("Can't read the data of '"+b+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(i,s,c){var l=i("./reader/readerFor"),d=i("./utils"),p=i("./signature"),g=i("./zipEntry"),v=i("./support");function w(h){this.files=[],this.loadOptions=h}w.prototype={checkSignature:function(h){if(!this.reader.readAndCheckSignature(h)){this.reader.index-=4;var _=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+d.pretty(_)+", expected "+d.pretty(h)+")")}},isSignature:function(h,_){var x=this.reader.index;this.reader.setIndex(h);var k=this.reader.readString(4)===_;return this.reader.setIndex(x),k},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var h=this.reader.readData(this.zipCommentLength),_=v.uint8array?"uint8array":"array",x=d.transformTo(_,h);this.zipComment=this.loadOptions.decodeFileName(x)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var h,_,x,k=this.zip64EndOfCentralSize-44;0<k;)h=this.reader.readInt(2),_=this.reader.readInt(4),x=this.reader.readData(_),this.zip64ExtensibleData[h]={id:h,length:_,value:x}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var h,_;for(h=0;h<this.files.length;h++)_=this.files[h],this.reader.setIndex(_.localHeaderOffset),this.checkSignature(p.LOCAL_FILE_HEADER),_.readLocalPart(this.reader),_.handleUTF8(),_.processAttributes()},readCentralDir:function(){var h;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(p.CENTRAL_FILE_HEADER);)(h=new g({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(h);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var h=this.reader.lastIndexOfSignature(p.CENTRAL_DIRECTORY_END);if(h<0)throw this.isSignature(0,p.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(h);var _=h;if(this.checkSignature(p.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===d.MAX_VALUE_16BITS||this.diskWithCentralDirStart===d.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===d.MAX_VALUE_16BITS||this.centralDirRecords===d.MAX_VALUE_16BITS||this.centralDirSize===d.MAX_VALUE_32BITS||this.centralDirOffset===d.MAX_VALUE_32BITS){if(this.zip64=!0,(h=this.reader.lastIndexOfSignature(p.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(h),this.checkSignature(p.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,p.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(p.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(p.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var x=this.centralDirOffset+this.centralDirSize;this.zip64&&(x+=20,x+=12+this.zip64EndOfCentralSize);var k=_-x;if(0<k)this.isSignature(_,p.CENTRAL_FILE_HEADER)||(this.reader.zero=k);else if(k<0)throw new Error("Corrupted zip: missing "+Math.abs(k)+" bytes.")},prepareReader:function(h){this.reader=l(h)},load:function(h){this.prepareReader(h),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},s.exports=w},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(i,s,c){var l=i("./reader/readerFor"),d=i("./utils"),p=i("./compressedObject"),g=i("./crc32"),v=i("./utf8"),w=i("./compressions"),h=i("./support");function _(x,k){this.options=x,this.loadOptions=k}_.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(x){var k,b;if(x.skip(22),this.fileNameLength=x.readInt(2),b=x.readInt(2),this.fileName=x.readData(this.fileNameLength),x.skip(b),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((k=(function(E){for(var y in w)if(Object.prototype.hasOwnProperty.call(w,y)&&w[y].magic===E)return w[y];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+d.pretty(this.compressionMethod)+" unknown (inner file : "+d.transformTo("string",this.fileName)+")");this.decompressed=new p(this.compressedSize,this.uncompressedSize,this.crc32,k,x.readData(this.compressedSize))},readCentralPart:function(x){this.versionMadeBy=x.readInt(2),x.skip(2),this.bitFlag=x.readInt(2),this.compressionMethod=x.readString(2),this.date=x.readDate(),this.crc32=x.readInt(4),this.compressedSize=x.readInt(4),this.uncompressedSize=x.readInt(4);var k=x.readInt(2);if(this.extraFieldsLength=x.readInt(2),this.fileCommentLength=x.readInt(2),this.diskNumberStart=x.readInt(2),this.internalFileAttributes=x.readInt(2),this.externalFileAttributes=x.readInt(4),this.localHeaderOffset=x.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");x.skip(k),this.readExtraFields(x),this.parseZIP64ExtraField(x),this.fileComment=x.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var x=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),x==0&&(this.dosPermissions=63&this.externalFileAttributes),x==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var x=l(this.extraFields[1].value);this.uncompressedSize===d.MAX_VALUE_32BITS&&(this.uncompressedSize=x.readInt(8)),this.compressedSize===d.MAX_VALUE_32BITS&&(this.compressedSize=x.readInt(8)),this.localHeaderOffset===d.MAX_VALUE_32BITS&&(this.localHeaderOffset=x.readInt(8)),this.diskNumberStart===d.MAX_VALUE_32BITS&&(this.diskNumberStart=x.readInt(4))}},readExtraFields:function(x){var k,b,E,y=x.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});x.index+4<y;)k=x.readInt(2),b=x.readInt(2),E=x.readData(b),this.extraFields[k]={id:k,length:b,value:E};x.setIndex(y)},handleUTF8:function(){var x=h.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=v.utf8decode(this.fileName),this.fileCommentStr=v.utf8decode(this.fileComment);else{var k=this.findExtraFieldUnicodePath();if(k!==null)this.fileNameStr=k;else{var b=d.transformTo(x,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(b)}var E=this.findExtraFieldUnicodeComment();if(E!==null)this.fileCommentStr=E;else{var y=d.transformTo(x,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(y)}}},findExtraFieldUnicodePath:function(){var x=this.extraFields[28789];if(x){var k=l(x.value);return k.readInt(1)!==1||g(this.fileName)!==k.readInt(4)?null:v.utf8decode(k.readData(x.length-5))}return null},findExtraFieldUnicodeComment:function(){var x=this.extraFields[25461];if(x){var k=l(x.value);return k.readInt(1)!==1||g(this.fileComment)!==k.readInt(4)?null:v.utf8decode(k.readData(x.length-5))}return null}},s.exports=_},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(i,s,c){function l(k,b,E){this.name=k,this.dir=E.dir,this.date=E.date,this.comment=E.comment,this.unixPermissions=E.unixPermissions,this.dosPermissions=E.dosPermissions,this._data=b,this._dataBinary=E.binary,this.options={compression:E.compression,compressionOptions:E.compressionOptions}}var d=i("./stream/StreamHelper"),p=i("./stream/DataWorker"),g=i("./utf8"),v=i("./compressedObject"),w=i("./stream/GenericWorker");l.prototype={internalStream:function(k){var b=null,E="string";try{if(!k)throw new Error("No output type specified.");var y=(E=k.toLowerCase())==="string"||E==="text";E!=="binarystring"&&E!=="text"||(E="string"),b=this._decompressWorker();var T=!this._dataBinary;T&&!y&&(b=b.pipe(new g.Utf8EncodeWorker)),!T&&y&&(b=b.pipe(new g.Utf8DecodeWorker))}catch(j){(b=new w("error")).error(j)}return new d(b,E,"")},async:function(k,b){return this.internalStream(k).accumulate(b)},nodeStream:function(k,b){return this.internalStream(k||"nodebuffer").toNodejsStream(b)},_compressWorker:function(k,b){if(this._data instanceof v&&this._data.compression.magic===k.magic)return this._data.getCompressedWorker();var E=this._decompressWorker();return this._dataBinary||(E=E.pipe(new g.Utf8EncodeWorker)),v.createWorkerFrom(E,k,b)},_decompressWorker:function(){return this._data instanceof v?this._data.getContentWorker():this._data instanceof w?this._data:new p(this._data)}};for(var h=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],_=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},x=0;x<h.length;x++)l.prototype[h[x]]=_;s.exports=l},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(i,s,c){(function(l){var d,p,g=l.MutationObserver||l.WebKitMutationObserver;if(g){var v=0,w=new g(k),h=l.document.createTextNode("");w.observe(h,{characterData:!0}),d=function(){h.data=v=++v%2}}else if(l.setImmediate||l.MessageChannel===void 0)d="document"in l&&"onreadystatechange"in l.document.createElement("script")?function(){var b=l.document.createElement("script");b.onreadystatechange=function(){k(),b.onreadystatechange=null,b.parentNode.removeChild(b),b=null},l.document.documentElement.appendChild(b)}:function(){setTimeout(k,0)};else{var _=new l.MessageChannel;_.port1.onmessage=k,d=function(){_.port2.postMessage(0)}}var x=[];function k(){var b,E;p=!0;for(var y=x.length;y;){for(E=x,x=[],b=-1;++b<y;)E[b]();y=x.length}p=!1}s.exports=function(b){x.push(b)!==1||p||d()}}).call(this,typeof Wi<"u"?Wi:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(i,s,c){var l=i("immediate");function d(){}var p={},g=["REJECTED"],v=["FULFILLED"],w=["PENDING"];function h(y){if(typeof y!="function")throw new TypeError("resolver must be a function");this.state=w,this.queue=[],this.outcome=void 0,y!==d&&b(this,y)}function _(y,T,j){this.promise=y,typeof T=="function"&&(this.onFulfilled=T,this.callFulfilled=this.otherCallFulfilled),typeof j=="function"&&(this.onRejected=j,this.callRejected=this.otherCallRejected)}function x(y,T,j){l(function(){var N;try{N=T(j)}catch(R){return p.reject(y,R)}N===y?p.reject(y,new TypeError("Cannot resolve promise with itself")):p.resolve(y,N)})}function k(y){var T=y&&y.then;if(y&&(typeof y=="object"||typeof y=="function")&&typeof T=="function")return function(){T.apply(y,arguments)}}function b(y,T){var j=!1;function N(L){j||(j=!0,p.reject(y,L))}function R(L){j||(j=!0,p.resolve(y,L))}var U=E(function(){T(R,N)});U.status==="error"&&N(U.value)}function E(y,T){var j={};try{j.value=y(T),j.status="success"}catch(N){j.status="error",j.value=N}return j}(s.exports=h).prototype.finally=function(y){if(typeof y!="function")return this;var T=this.constructor;return this.then(function(j){return T.resolve(y()).then(function(){return j})},function(j){return T.resolve(y()).then(function(){throw j})})},h.prototype.catch=function(y){return this.then(null,y)},h.prototype.then=function(y,T){if(typeof y!="function"&&this.state===v||typeof T!="function"&&this.state===g)return this;var j=new this.constructor(d);return this.state!==w?x(j,this.state===v?y:T,this.outcome):this.queue.push(new _(j,y,T)),j},_.prototype.callFulfilled=function(y){p.resolve(this.promise,y)},_.prototype.otherCallFulfilled=function(y){x(this.promise,this.onFulfilled,y)},_.prototype.callRejected=function(y){p.reject(this.promise,y)},_.prototype.otherCallRejected=function(y){x(this.promise,this.onRejected,y)},p.resolve=function(y,T){var j=E(k,T);if(j.status==="error")return p.reject(y,j.value);var N=j.value;if(N)b(y,N);else{y.state=v,y.outcome=T;for(var R=-1,U=y.queue.length;++R<U;)y.queue[R].callFulfilled(T)}return y},p.reject=function(y,T){y.state=g,y.outcome=T;for(var j=-1,N=y.queue.length;++j<N;)y.queue[j].callRejected(T);return y},h.resolve=function(y){return y instanceof this?y:p.resolve(new this(d),y)},h.reject=function(y){var T=new this(d);return p.reject(T,y)},h.all=function(y){var T=this;if(Object.prototype.toString.call(y)!=="[object Array]")return this.reject(new TypeError("must be an array"));var j=y.length,N=!1;if(!j)return this.resolve([]);for(var R=new Array(j),U=0,L=-1,z=new this(d);++L<j;)P(y[L],L);return z;function P(K,oe){T.resolve(K).then(function(B){R[oe]=B,++U!==j||N||(N=!0,p.resolve(z,R))},function(B){N||(N=!0,p.reject(z,B))})}},h.race=function(y){var T=this;if(Object.prototype.toString.call(y)!=="[object Array]")return this.reject(new TypeError("must be an array"));var j=y.length,N=!1;if(!j)return this.resolve([]);for(var R=-1,U=new this(d);++R<j;)L=y[R],T.resolve(L).then(function(z){N||(N=!0,p.resolve(U,z))},function(z){N||(N=!0,p.reject(U,z))});var L;return U}},{immediate:36}],38:[function(i,s,c){var l={};(0,i("./lib/utils/common").assign)(l,i("./lib/deflate"),i("./lib/inflate"),i("./lib/zlib/constants")),s.exports=l},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(i,s,c){var l=i("./zlib/deflate"),d=i("./utils/common"),p=i("./utils/strings"),g=i("./zlib/messages"),v=i("./zlib/zstream"),w=Object.prototype.toString,h=0,_=-1,x=0,k=8;function b(y){if(!(this instanceof b))return new b(y);this.options=d.assign({level:_,method:k,chunkSize:16384,windowBits:15,memLevel:8,strategy:x,to:""},y||{});var T=this.options;T.raw&&0<T.windowBits?T.windowBits=-T.windowBits:T.gzip&&0<T.windowBits&&T.windowBits<16&&(T.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new v,this.strm.avail_out=0;var j=l.deflateInit2(this.strm,T.level,T.method,T.windowBits,T.memLevel,T.strategy);if(j!==h)throw new Error(g[j]);if(T.header&&l.deflateSetHeader(this.strm,T.header),T.dictionary){var N;if(N=typeof T.dictionary=="string"?p.string2buf(T.dictionary):w.call(T.dictionary)==="[object ArrayBuffer]"?new Uint8Array(T.dictionary):T.dictionary,(j=l.deflateSetDictionary(this.strm,N))!==h)throw new Error(g[j]);this._dict_set=!0}}function E(y,T){var j=new b(T);if(j.push(y,!0),j.err)throw j.msg||g[j.err];return j.result}b.prototype.push=function(y,T){var j,N,R=this.strm,U=this.options.chunkSize;if(this.ended)return!1;N=T===~~T?T:T===!0?4:0,typeof y=="string"?R.input=p.string2buf(y):w.call(y)==="[object ArrayBuffer]"?R.input=new Uint8Array(y):R.input=y,R.next_in=0,R.avail_in=R.input.length;do{if(R.avail_out===0&&(R.output=new d.Buf8(U),R.next_out=0,R.avail_out=U),(j=l.deflate(R,N))!==1&&j!==h)return this.onEnd(j),!(this.ended=!0);R.avail_out!==0&&(R.avail_in!==0||N!==4&&N!==2)||(this.options.to==="string"?this.onData(p.buf2binstring(d.shrinkBuf(R.output,R.next_out))):this.onData(d.shrinkBuf(R.output,R.next_out)))}while((0<R.avail_in||R.avail_out===0)&&j!==1);return N===4?(j=l.deflateEnd(this.strm),this.onEnd(j),this.ended=!0,j===h):N!==2||(this.onEnd(h),!(R.avail_out=0))},b.prototype.onData=function(y){this.chunks.push(y)},b.prototype.onEnd=function(y){y===h&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=y,this.msg=this.strm.msg},c.Deflate=b,c.deflate=E,c.deflateRaw=function(y,T){return(T=T||{}).raw=!0,E(y,T)},c.gzip=function(y,T){return(T=T||{}).gzip=!0,E(y,T)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(i,s,c){var l=i("./zlib/inflate"),d=i("./utils/common"),p=i("./utils/strings"),g=i("./zlib/constants"),v=i("./zlib/messages"),w=i("./zlib/zstream"),h=i("./zlib/gzheader"),_=Object.prototype.toString;function x(b){if(!(this instanceof x))return new x(b);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},b||{});var E=this.options;E.raw&&0<=E.windowBits&&E.windowBits<16&&(E.windowBits=-E.windowBits,E.windowBits===0&&(E.windowBits=-15)),!(0<=E.windowBits&&E.windowBits<16)||b&&b.windowBits||(E.windowBits+=32),15<E.windowBits&&E.windowBits<48&&(15&E.windowBits)==0&&(E.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new w,this.strm.avail_out=0;var y=l.inflateInit2(this.strm,E.windowBits);if(y!==g.Z_OK)throw new Error(v[y]);this.header=new h,l.inflateGetHeader(this.strm,this.header)}function k(b,E){var y=new x(E);if(y.push(b,!0),y.err)throw y.msg||v[y.err];return y.result}x.prototype.push=function(b,E){var y,T,j,N,R,U,L=this.strm,z=this.options.chunkSize,P=this.options.dictionary,K=!1;if(this.ended)return!1;T=E===~~E?E:E===!0?g.Z_FINISH:g.Z_NO_FLUSH,typeof b=="string"?L.input=p.binstring2buf(b):_.call(b)==="[object ArrayBuffer]"?L.input=new Uint8Array(b):L.input=b,L.next_in=0,L.avail_in=L.input.length;do{if(L.avail_out===0&&(L.output=new d.Buf8(z),L.next_out=0,L.avail_out=z),(y=l.inflate(L,g.Z_NO_FLUSH))===g.Z_NEED_DICT&&P&&(U=typeof P=="string"?p.string2buf(P):_.call(P)==="[object ArrayBuffer]"?new Uint8Array(P):P,y=l.inflateSetDictionary(this.strm,U)),y===g.Z_BUF_ERROR&&K===!0&&(y=g.Z_OK,K=!1),y!==g.Z_STREAM_END&&y!==g.Z_OK)return this.onEnd(y),!(this.ended=!0);L.next_out&&(L.avail_out!==0&&y!==g.Z_STREAM_END&&(L.avail_in!==0||T!==g.Z_FINISH&&T!==g.Z_SYNC_FLUSH)||(this.options.to==="string"?(j=p.utf8border(L.output,L.next_out),N=L.next_out-j,R=p.buf2string(L.output,j),L.next_out=N,L.avail_out=z-N,N&&d.arraySet(L.output,L.output,j,N,0),this.onData(R)):this.onData(d.shrinkBuf(L.output,L.next_out)))),L.avail_in===0&&L.avail_out===0&&(K=!0)}while((0<L.avail_in||L.avail_out===0)&&y!==g.Z_STREAM_END);return y===g.Z_STREAM_END&&(T=g.Z_FINISH),T===g.Z_FINISH?(y=l.inflateEnd(this.strm),this.onEnd(y),this.ended=!0,y===g.Z_OK):T!==g.Z_SYNC_FLUSH||(this.onEnd(g.Z_OK),!(L.avail_out=0))},x.prototype.onData=function(b){this.chunks.push(b)},x.prototype.onEnd=function(b){b===g.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=b,this.msg=this.strm.msg},c.Inflate=x,c.inflate=k,c.inflateRaw=function(b,E){return(E=E||{}).raw=!0,k(b,E)},c.ungzip=k},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(i,s,c){var l=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";c.assign=function(g){for(var v=Array.prototype.slice.call(arguments,1);v.length;){var w=v.shift();if(w){if(typeof w!="object")throw new TypeError(w+"must be non-object");for(var h in w)w.hasOwnProperty(h)&&(g[h]=w[h])}}return g},c.shrinkBuf=function(g,v){return g.length===v?g:g.subarray?g.subarray(0,v):(g.length=v,g)};var d={arraySet:function(g,v,w,h,_){if(v.subarray&&g.subarray)g.set(v.subarray(w,w+h),_);else for(var x=0;x<h;x++)g[_+x]=v[w+x]},flattenChunks:function(g){var v,w,h,_,x,k;for(v=h=0,w=g.length;v<w;v++)h+=g[v].length;for(k=new Uint8Array(h),v=_=0,w=g.length;v<w;v++)x=g[v],k.set(x,_),_+=x.length;return k}},p={arraySet:function(g,v,w,h,_){for(var x=0;x<h;x++)g[_+x]=v[w+x]},flattenChunks:function(g){return[].concat.apply([],g)}};c.setTyped=function(g){g?(c.Buf8=Uint8Array,c.Buf16=Uint16Array,c.Buf32=Int32Array,c.assign(c,d)):(c.Buf8=Array,c.Buf16=Array,c.Buf32=Array,c.assign(c,p))},c.setTyped(l)},{}],42:[function(i,s,c){var l=i("./common"),d=!0,p=!0;try{String.fromCharCode.apply(null,[0])}catch{d=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{p=!1}for(var g=new l.Buf8(256),v=0;v<256;v++)g[v]=252<=v?6:248<=v?5:240<=v?4:224<=v?3:192<=v?2:1;function w(h,_){if(_<65537&&(h.subarray&&p||!h.subarray&&d))return String.fromCharCode.apply(null,l.shrinkBuf(h,_));for(var x="",k=0;k<_;k++)x+=String.fromCharCode(h[k]);return x}g[254]=g[254]=1,c.string2buf=function(h){var _,x,k,b,E,y=h.length,T=0;for(b=0;b<y;b++)(64512&(x=h.charCodeAt(b)))==55296&&b+1<y&&(64512&(k=h.charCodeAt(b+1)))==56320&&(x=65536+(x-55296<<10)+(k-56320),b++),T+=x<128?1:x<2048?2:x<65536?3:4;for(_=new l.Buf8(T),b=E=0;E<T;b++)(64512&(x=h.charCodeAt(b)))==55296&&b+1<y&&(64512&(k=h.charCodeAt(b+1)))==56320&&(x=65536+(x-55296<<10)+(k-56320),b++),x<128?_[E++]=x:(x<2048?_[E++]=192|x>>>6:(x<65536?_[E++]=224|x>>>12:(_[E++]=240|x>>>18,_[E++]=128|x>>>12&63),_[E++]=128|x>>>6&63),_[E++]=128|63&x);return _},c.buf2binstring=function(h){return w(h,h.length)},c.binstring2buf=function(h){for(var _=new l.Buf8(h.length),x=0,k=_.length;x<k;x++)_[x]=h.charCodeAt(x);return _},c.buf2string=function(h,_){var x,k,b,E,y=_||h.length,T=new Array(2*y);for(x=k=0;x<y;)if((b=h[x++])<128)T[k++]=b;else if(4<(E=g[b]))T[k++]=65533,x+=E-1;else{for(b&=E===2?31:E===3?15:7;1<E&&x<y;)b=b<<6|63&h[x++],E--;1<E?T[k++]=65533:b<65536?T[k++]=b:(b-=65536,T[k++]=55296|b>>10&1023,T[k++]=56320|1023&b)}return w(T,k)},c.utf8border=function(h,_){var x;for((_=_||h.length)>h.length&&(_=h.length),x=_-1;0<=x&&(192&h[x])==128;)x--;return x<0||x===0?_:x+g[h[x]]>_?x:_}},{"./common":41}],43:[function(i,s,c){s.exports=function(l,d,p,g){for(var v=65535&l|0,w=l>>>16&65535|0,h=0;p!==0;){for(p-=h=2e3<p?2e3:p;w=w+(v=v+d[g++]|0)|0,--h;);v%=65521,w%=65521}return v|w<<16|0}},{}],44:[function(i,s,c){s.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(i,s,c){var l=(function(){for(var d,p=[],g=0;g<256;g++){d=g;for(var v=0;v<8;v++)d=1&d?3988292384^d>>>1:d>>>1;p[g]=d}return p})();s.exports=function(d,p,g,v){var w=l,h=v+g;d^=-1;for(var _=v;_<h;_++)d=d>>>8^w[255&(d^p[_])];return-1^d}},{}],46:[function(i,s,c){var l,d=i("../utils/common"),p=i("./trees"),g=i("./adler32"),v=i("./crc32"),w=i("./messages"),h=0,_=4,x=0,k=-2,b=-1,E=4,y=2,T=8,j=9,N=286,R=30,U=19,L=2*N+1,z=15,P=3,K=258,oe=K+P+1,B=42,Z=113,S=1,D=2,I=3,V=4;function W(C,be){return C.msg=w[be],be}function O(C){return(C<<1)-(4<C?9:0)}function F(C){for(var be=C.length;0<=--be;)C[be]=0}function X(C){var be=C.state,se=be.pending;se>C.avail_out&&(se=C.avail_out),se!==0&&(d.arraySet(C.output,be.pending_buf,be.pending_out,se,C.next_out),C.next_out+=se,be.pending_out+=se,C.total_out+=se,C.avail_out-=se,be.pending-=se,be.pending===0&&(be.pending_out=0))}function H(C,be){p._tr_flush_block(C,0<=C.block_start?C.block_start:-1,C.strstart-C.block_start,be),C.block_start=C.strstart,X(C.strm)}function te(C,be){C.pending_buf[C.pending++]=be}function $(C,be){C.pending_buf[C.pending++]=be>>>8&255,C.pending_buf[C.pending++]=255&be}function J(C,be){var se,G,Y=C.max_chain_length,Q=C.strstart,fe=C.prev_length,pe=C.nice_match,ae=C.strstart>C.w_size-oe?C.strstart-(C.w_size-oe):0,re=C.window,de=C.w_mask,ne=C.prev,ge=C.strstart+K,Ae=re[Q+fe-1],Ce=re[Q+fe];C.prev_length>=C.good_match&&(Y>>=2),pe>C.lookahead&&(pe=C.lookahead);do if(re[(se=be)+fe]===Ce&&re[se+fe-1]===Ae&&re[se]===re[Q]&&re[++se]===re[Q+1]){Q+=2,se++;do;while(re[++Q]===re[++se]&&re[++Q]===re[++se]&&re[++Q]===re[++se]&&re[++Q]===re[++se]&&re[++Q]===re[++se]&&re[++Q]===re[++se]&&re[++Q]===re[++se]&&re[++Q]===re[++se]&&Q<ge);if(G=K-(ge-Q),Q=ge-K,fe<G){if(C.match_start=be,pe<=(fe=G))break;Ae=re[Q+fe-1],Ce=re[Q+fe]}}while((be=ne[be&de])>ae&&--Y!=0);return fe<=C.lookahead?fe:C.lookahead}function ce(C){var be,se,G,Y,Q,fe,pe,ae,re,de,ne=C.w_size;do{if(Y=C.window_size-C.lookahead-C.strstart,C.strstart>=ne+(ne-oe)){for(d.arraySet(C.window,C.window,ne,ne,0),C.match_start-=ne,C.strstart-=ne,C.block_start-=ne,be=se=C.hash_size;G=C.head[--be],C.head[be]=ne<=G?G-ne:0,--se;);for(be=se=ne;G=C.prev[--be],C.prev[be]=ne<=G?G-ne:0,--se;);Y+=ne}if(C.strm.avail_in===0)break;if(fe=C.strm,pe=C.window,ae=C.strstart+C.lookahead,re=Y,de=void 0,de=fe.avail_in,re<de&&(de=re),se=de===0?0:(fe.avail_in-=de,d.arraySet(pe,fe.input,fe.next_in,de,ae),fe.state.wrap===1?fe.adler=g(fe.adler,pe,de,ae):fe.state.wrap===2&&(fe.adler=v(fe.adler,pe,de,ae)),fe.next_in+=de,fe.total_in+=de,de),C.lookahead+=se,C.lookahead+C.insert>=P)for(Q=C.strstart-C.insert,C.ins_h=C.window[Q],C.ins_h=(C.ins_h<<C.hash_shift^C.window[Q+1])&C.hash_mask;C.insert&&(C.ins_h=(C.ins_h<<C.hash_shift^C.window[Q+P-1])&C.hash_mask,C.prev[Q&C.w_mask]=C.head[C.ins_h],C.head[C.ins_h]=Q,Q++,C.insert--,!(C.lookahead+C.insert<P)););}while(C.lookahead<oe&&C.strm.avail_in!==0)}function Se(C,be){for(var se,G;;){if(C.lookahead<oe){if(ce(C),C.lookahead<oe&&be===h)return S;if(C.lookahead===0)break}if(se=0,C.lookahead>=P&&(C.ins_h=(C.ins_h<<C.hash_shift^C.window[C.strstart+P-1])&C.hash_mask,se=C.prev[C.strstart&C.w_mask]=C.head[C.ins_h],C.head[C.ins_h]=C.strstart),se!==0&&C.strstart-se<=C.w_size-oe&&(C.match_length=J(C,se)),C.match_length>=P)if(G=p._tr_tally(C,C.strstart-C.match_start,C.match_length-P),C.lookahead-=C.match_length,C.match_length<=C.max_lazy_match&&C.lookahead>=P){for(C.match_length--;C.strstart++,C.ins_h=(C.ins_h<<C.hash_shift^C.window[C.strstart+P-1])&C.hash_mask,se=C.prev[C.strstart&C.w_mask]=C.head[C.ins_h],C.head[C.ins_h]=C.strstart,--C.match_length!=0;);C.strstart++}else C.strstart+=C.match_length,C.match_length=0,C.ins_h=C.window[C.strstart],C.ins_h=(C.ins_h<<C.hash_shift^C.window[C.strstart+1])&C.hash_mask;else G=p._tr_tally(C,0,C.window[C.strstart]),C.lookahead--,C.strstart++;if(G&&(H(C,!1),C.strm.avail_out===0))return S}return C.insert=C.strstart<P-1?C.strstart:P-1,be===_?(H(C,!0),C.strm.avail_out===0?I:V):C.last_lit&&(H(C,!1),C.strm.avail_out===0)?S:D}function ue(C,be){for(var se,G,Y;;){if(C.lookahead<oe){if(ce(C),C.lookahead<oe&&be===h)return S;if(C.lookahead===0)break}if(se=0,C.lookahead>=P&&(C.ins_h=(C.ins_h<<C.hash_shift^C.window[C.strstart+P-1])&C.hash_mask,se=C.prev[C.strstart&C.w_mask]=C.head[C.ins_h],C.head[C.ins_h]=C.strstart),C.prev_length=C.match_length,C.prev_match=C.match_start,C.match_length=P-1,se!==0&&C.prev_length<C.max_lazy_match&&C.strstart-se<=C.w_size-oe&&(C.match_length=J(C,se),C.match_length<=5&&(C.strategy===1||C.match_length===P&&4096<C.strstart-C.match_start)&&(C.match_length=P-1)),C.prev_length>=P&&C.match_length<=C.prev_length){for(Y=C.strstart+C.lookahead-P,G=p._tr_tally(C,C.strstart-1-C.prev_match,C.prev_length-P),C.lookahead-=C.prev_length-1,C.prev_length-=2;++C.strstart<=Y&&(C.ins_h=(C.ins_h<<C.hash_shift^C.window[C.strstart+P-1])&C.hash_mask,se=C.prev[C.strstart&C.w_mask]=C.head[C.ins_h],C.head[C.ins_h]=C.strstart),--C.prev_length!=0;);if(C.match_available=0,C.match_length=P-1,C.strstart++,G&&(H(C,!1),C.strm.avail_out===0))return S}else if(C.match_available){if((G=p._tr_tally(C,0,C.window[C.strstart-1]))&&H(C,!1),C.strstart++,C.lookahead--,C.strm.avail_out===0)return S}else C.match_available=1,C.strstart++,C.lookahead--}return C.match_available&&(G=p._tr_tally(C,0,C.window[C.strstart-1]),C.match_available=0),C.insert=C.strstart<P-1?C.strstart:P-1,be===_?(H(C,!0),C.strm.avail_out===0?I:V):C.last_lit&&(H(C,!1),C.strm.avail_out===0)?S:D}function Ee(C,be,se,G,Y){this.good_length=C,this.max_lazy=be,this.nice_length=se,this.max_chain=G,this.func=Y}function Re(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=T,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new d.Buf16(2*L),this.dyn_dtree=new d.Buf16(2*(2*R+1)),this.bl_tree=new d.Buf16(2*(2*U+1)),F(this.dyn_ltree),F(this.dyn_dtree),F(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new d.Buf16(z+1),this.heap=new d.Buf16(2*N+1),F(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new d.Buf16(2*N+1),F(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Me(C){var be;return C&&C.state?(C.total_in=C.total_out=0,C.data_type=y,(be=C.state).pending=0,be.pending_out=0,be.wrap<0&&(be.wrap=-be.wrap),be.status=be.wrap?B:Z,C.adler=be.wrap===2?0:1,be.last_flush=h,p._tr_init(be),x):W(C,k)}function Ne(C){var be=Me(C);return be===x&&(function(se){se.window_size=2*se.w_size,F(se.head),se.max_lazy_match=l[se.level].max_lazy,se.good_match=l[se.level].good_length,se.nice_match=l[se.level].nice_length,se.max_chain_length=l[se.level].max_chain,se.strstart=0,se.block_start=0,se.lookahead=0,se.insert=0,se.match_length=se.prev_length=P-1,se.match_available=0,se.ins_h=0})(C.state),be}function je(C,be,se,G,Y,Q){if(!C)return k;var fe=1;if(be===b&&(be=6),G<0?(fe=0,G=-G):15<G&&(fe=2,G-=16),Y<1||j<Y||se!==T||G<8||15<G||be<0||9<be||Q<0||E<Q)return W(C,k);G===8&&(G=9);var pe=new Re;return(C.state=pe).strm=C,pe.wrap=fe,pe.gzhead=null,pe.w_bits=G,pe.w_size=1<<pe.w_bits,pe.w_mask=pe.w_size-1,pe.hash_bits=Y+7,pe.hash_size=1<<pe.hash_bits,pe.hash_mask=pe.hash_size-1,pe.hash_shift=~~((pe.hash_bits+P-1)/P),pe.window=new d.Buf8(2*pe.w_size),pe.head=new d.Buf16(pe.hash_size),pe.prev=new d.Buf16(pe.w_size),pe.lit_bufsize=1<<Y+6,pe.pending_buf_size=4*pe.lit_bufsize,pe.pending_buf=new d.Buf8(pe.pending_buf_size),pe.d_buf=1*pe.lit_bufsize,pe.l_buf=3*pe.lit_bufsize,pe.level=be,pe.strategy=Q,pe.method=se,Ne(C)}l=[new Ee(0,0,0,0,function(C,be){var se=65535;for(se>C.pending_buf_size-5&&(se=C.pending_buf_size-5);;){if(C.lookahead<=1){if(ce(C),C.lookahead===0&&be===h)return S;if(C.lookahead===0)break}C.strstart+=C.lookahead,C.lookahead=0;var G=C.block_start+se;if((C.strstart===0||C.strstart>=G)&&(C.lookahead=C.strstart-G,C.strstart=G,H(C,!1),C.strm.avail_out===0)||C.strstart-C.block_start>=C.w_size-oe&&(H(C,!1),C.strm.avail_out===0))return S}return C.insert=0,be===_?(H(C,!0),C.strm.avail_out===0?I:V):(C.strstart>C.block_start&&(H(C,!1),C.strm.avail_out),S)}),new Ee(4,4,8,4,Se),new Ee(4,5,16,8,Se),new Ee(4,6,32,32,Se),new Ee(4,4,16,16,ue),new Ee(8,16,32,32,ue),new Ee(8,16,128,128,ue),new Ee(8,32,128,256,ue),new Ee(32,128,258,1024,ue),new Ee(32,258,258,4096,ue)],c.deflateInit=function(C,be){return je(C,be,T,15,8,0)},c.deflateInit2=je,c.deflateReset=Ne,c.deflateResetKeep=Me,c.deflateSetHeader=function(C,be){return C&&C.state?C.state.wrap!==2?k:(C.state.gzhead=be,x):k},c.deflate=function(C,be){var se,G,Y,Q;if(!C||!C.state||5<be||be<0)return C?W(C,k):k;if(G=C.state,!C.output||!C.input&&C.avail_in!==0||G.status===666&&be!==_)return W(C,C.avail_out===0?-5:k);if(G.strm=C,se=G.last_flush,G.last_flush=be,G.status===B)if(G.wrap===2)C.adler=0,te(G,31),te(G,139),te(G,8),G.gzhead?(te(G,(G.gzhead.text?1:0)+(G.gzhead.hcrc?2:0)+(G.gzhead.extra?4:0)+(G.gzhead.name?8:0)+(G.gzhead.comment?16:0)),te(G,255&G.gzhead.time),te(G,G.gzhead.time>>8&255),te(G,G.gzhead.time>>16&255),te(G,G.gzhead.time>>24&255),te(G,G.level===9?2:2<=G.strategy||G.level<2?4:0),te(G,255&G.gzhead.os),G.gzhead.extra&&G.gzhead.extra.length&&(te(G,255&G.gzhead.extra.length),te(G,G.gzhead.extra.length>>8&255)),G.gzhead.hcrc&&(C.adler=v(C.adler,G.pending_buf,G.pending,0)),G.gzindex=0,G.status=69):(te(G,0),te(G,0),te(G,0),te(G,0),te(G,0),te(G,G.level===9?2:2<=G.strategy||G.level<2?4:0),te(G,3),G.status=Z);else{var fe=T+(G.w_bits-8<<4)<<8;fe|=(2<=G.strategy||G.level<2?0:G.level<6?1:G.level===6?2:3)<<6,G.strstart!==0&&(fe|=32),fe+=31-fe%31,G.status=Z,$(G,fe),G.strstart!==0&&($(G,C.adler>>>16),$(G,65535&C.adler)),C.adler=1}if(G.status===69)if(G.gzhead.extra){for(Y=G.pending;G.gzindex<(65535&G.gzhead.extra.length)&&(G.pending!==G.pending_buf_size||(G.gzhead.hcrc&&G.pending>Y&&(C.adler=v(C.adler,G.pending_buf,G.pending-Y,Y)),X(C),Y=G.pending,G.pending!==G.pending_buf_size));)te(G,255&G.gzhead.extra[G.gzindex]),G.gzindex++;G.gzhead.hcrc&&G.pending>Y&&(C.adler=v(C.adler,G.pending_buf,G.pending-Y,Y)),G.gzindex===G.gzhead.extra.length&&(G.gzindex=0,G.status=73)}else G.status=73;if(G.status===73)if(G.gzhead.name){Y=G.pending;do{if(G.pending===G.pending_buf_size&&(G.gzhead.hcrc&&G.pending>Y&&(C.adler=v(C.adler,G.pending_buf,G.pending-Y,Y)),X(C),Y=G.pending,G.pending===G.pending_buf_size)){Q=1;break}Q=G.gzindex<G.gzhead.name.length?255&G.gzhead.name.charCodeAt(G.gzindex++):0,te(G,Q)}while(Q!==0);G.gzhead.hcrc&&G.pending>Y&&(C.adler=v(C.adler,G.pending_buf,G.pending-Y,Y)),Q===0&&(G.gzindex=0,G.status=91)}else G.status=91;if(G.status===91)if(G.gzhead.comment){Y=G.pending;do{if(G.pending===G.pending_buf_size&&(G.gzhead.hcrc&&G.pending>Y&&(C.adler=v(C.adler,G.pending_buf,G.pending-Y,Y)),X(C),Y=G.pending,G.pending===G.pending_buf_size)){Q=1;break}Q=G.gzindex<G.gzhead.comment.length?255&G.gzhead.comment.charCodeAt(G.gzindex++):0,te(G,Q)}while(Q!==0);G.gzhead.hcrc&&G.pending>Y&&(C.adler=v(C.adler,G.pending_buf,G.pending-Y,Y)),Q===0&&(G.status=103)}else G.status=103;if(G.status===103&&(G.gzhead.hcrc?(G.pending+2>G.pending_buf_size&&X(C),G.pending+2<=G.pending_buf_size&&(te(G,255&C.adler),te(G,C.adler>>8&255),C.adler=0,G.status=Z)):G.status=Z),G.pending!==0){if(X(C),C.avail_out===0)return G.last_flush=-1,x}else if(C.avail_in===0&&O(be)<=O(se)&&be!==_)return W(C,-5);if(G.status===666&&C.avail_in!==0)return W(C,-5);if(C.avail_in!==0||G.lookahead!==0||be!==h&&G.status!==666){var pe=G.strategy===2?(function(ae,re){for(var de;;){if(ae.lookahead===0&&(ce(ae),ae.lookahead===0)){if(re===h)return S;break}if(ae.match_length=0,de=p._tr_tally(ae,0,ae.window[ae.strstart]),ae.lookahead--,ae.strstart++,de&&(H(ae,!1),ae.strm.avail_out===0))return S}return ae.insert=0,re===_?(H(ae,!0),ae.strm.avail_out===0?I:V):ae.last_lit&&(H(ae,!1),ae.strm.avail_out===0)?S:D})(G,be):G.strategy===3?(function(ae,re){for(var de,ne,ge,Ae,Ce=ae.window;;){if(ae.lookahead<=K){if(ce(ae),ae.lookahead<=K&&re===h)return S;if(ae.lookahead===0)break}if(ae.match_length=0,ae.lookahead>=P&&0<ae.strstart&&(ne=Ce[ge=ae.strstart-1])===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]){Ae=ae.strstart+K;do;while(ne===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]&&ne===Ce[++ge]&&ge<Ae);ae.match_length=K-(Ae-ge),ae.match_length>ae.lookahead&&(ae.match_length=ae.lookahead)}if(ae.match_length>=P?(de=p._tr_tally(ae,1,ae.match_length-P),ae.lookahead-=ae.match_length,ae.strstart+=ae.match_length,ae.match_length=0):(de=p._tr_tally(ae,0,ae.window[ae.strstart]),ae.lookahead--,ae.strstart++),de&&(H(ae,!1),ae.strm.avail_out===0))return S}return ae.insert=0,re===_?(H(ae,!0),ae.strm.avail_out===0?I:V):ae.last_lit&&(H(ae,!1),ae.strm.avail_out===0)?S:D})(G,be):l[G.level].func(G,be);if(pe!==I&&pe!==V||(G.status=666),pe===S||pe===I)return C.avail_out===0&&(G.last_flush=-1),x;if(pe===D&&(be===1?p._tr_align(G):be!==5&&(p._tr_stored_block(G,0,0,!1),be===3&&(F(G.head),G.lookahead===0&&(G.strstart=0,G.block_start=0,G.insert=0))),X(C),C.avail_out===0))return G.last_flush=-1,x}return be!==_?x:G.wrap<=0?1:(G.wrap===2?(te(G,255&C.adler),te(G,C.adler>>8&255),te(G,C.adler>>16&255),te(G,C.adler>>24&255),te(G,255&C.total_in),te(G,C.total_in>>8&255),te(G,C.total_in>>16&255),te(G,C.total_in>>24&255)):($(G,C.adler>>>16),$(G,65535&C.adler)),X(C),0<G.wrap&&(G.wrap=-G.wrap),G.pending!==0?x:1)},c.deflateEnd=function(C){var be;return C&&C.state?(be=C.state.status)!==B&&be!==69&&be!==73&&be!==91&&be!==103&&be!==Z&&be!==666?W(C,k):(C.state=null,be===Z?W(C,-3):x):k},c.deflateSetDictionary=function(C,be){var se,G,Y,Q,fe,pe,ae,re,de=be.length;if(!C||!C.state||(Q=(se=C.state).wrap)===2||Q===1&&se.status!==B||se.lookahead)return k;for(Q===1&&(C.adler=g(C.adler,be,de,0)),se.wrap=0,de>=se.w_size&&(Q===0&&(F(se.head),se.strstart=0,se.block_start=0,se.insert=0),re=new d.Buf8(se.w_size),d.arraySet(re,be,de-se.w_size,se.w_size,0),be=re,de=se.w_size),fe=C.avail_in,pe=C.next_in,ae=C.input,C.avail_in=de,C.next_in=0,C.input=be,ce(se);se.lookahead>=P;){for(G=se.strstart,Y=se.lookahead-(P-1);se.ins_h=(se.ins_h<<se.hash_shift^se.window[G+P-1])&se.hash_mask,se.prev[G&se.w_mask]=se.head[se.ins_h],se.head[se.ins_h]=G,G++,--Y;);se.strstart=G,se.lookahead=P-1,ce(se)}return se.strstart+=se.lookahead,se.block_start=se.strstart,se.insert=se.lookahead,se.lookahead=0,se.match_length=se.prev_length=P-1,se.match_available=0,C.next_in=pe,C.input=ae,C.avail_in=fe,se.wrap=Q,x},c.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(i,s,c){s.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(i,s,c){s.exports=function(l,d){var p,g,v,w,h,_,x,k,b,E,y,T,j,N,R,U,L,z,P,K,oe,B,Z,S,D;p=l.state,g=l.next_in,S=l.input,v=g+(l.avail_in-5),w=l.next_out,D=l.output,h=w-(d-l.avail_out),_=w+(l.avail_out-257),x=p.dmax,k=p.wsize,b=p.whave,E=p.wnext,y=p.window,T=p.hold,j=p.bits,N=p.lencode,R=p.distcode,U=(1<<p.lenbits)-1,L=(1<<p.distbits)-1;e:do{j<15&&(T+=S[g++]<<j,j+=8,T+=S[g++]<<j,j+=8),z=N[T&U];t:for(;;){if(T>>>=P=z>>>24,j-=P,(P=z>>>16&255)===0)D[w++]=65535&z;else{if(!(16&P)){if((64&P)==0){z=N[(65535&z)+(T&(1<<P)-1)];continue t}if(32&P){p.mode=12;break e}l.msg="invalid literal/length code",p.mode=30;break e}K=65535&z,(P&=15)&&(j<P&&(T+=S[g++]<<j,j+=8),K+=T&(1<<P)-1,T>>>=P,j-=P),j<15&&(T+=S[g++]<<j,j+=8,T+=S[g++]<<j,j+=8),z=R[T&L];n:for(;;){if(T>>>=P=z>>>24,j-=P,!(16&(P=z>>>16&255))){if((64&P)==0){z=R[(65535&z)+(T&(1<<P)-1)];continue n}l.msg="invalid distance code",p.mode=30;break e}if(oe=65535&z,j<(P&=15)&&(T+=S[g++]<<j,(j+=8)<P&&(T+=S[g++]<<j,j+=8)),x<(oe+=T&(1<<P)-1)){l.msg="invalid distance too far back",p.mode=30;break e}if(T>>>=P,j-=P,(P=w-h)<oe){if(b<(P=oe-P)&&p.sane){l.msg="invalid distance too far back",p.mode=30;break e}if(Z=y,(B=0)===E){if(B+=k-P,P<K){for(K-=P;D[w++]=y[B++],--P;);B=w-oe,Z=D}}else if(E<P){if(B+=k+E-P,(P-=E)<K){for(K-=P;D[w++]=y[B++],--P;);if(B=0,E<K){for(K-=P=E;D[w++]=y[B++],--P;);B=w-oe,Z=D}}}else if(B+=E-P,P<K){for(K-=P;D[w++]=y[B++],--P;);B=w-oe,Z=D}for(;2<K;)D[w++]=Z[B++],D[w++]=Z[B++],D[w++]=Z[B++],K-=3;K&&(D[w++]=Z[B++],1<K&&(D[w++]=Z[B++]))}else{for(B=w-oe;D[w++]=D[B++],D[w++]=D[B++],D[w++]=D[B++],2<(K-=3););K&&(D[w++]=D[B++],1<K&&(D[w++]=D[B++]))}break}}break}}while(g<v&&w<_);g-=K=j>>3,T&=(1<<(j-=K<<3))-1,l.next_in=g,l.next_out=w,l.avail_in=g<v?v-g+5:5-(g-v),l.avail_out=w<_?_-w+257:257-(w-_),p.hold=T,p.bits=j}},{}],49:[function(i,s,c){var l=i("../utils/common"),d=i("./adler32"),p=i("./crc32"),g=i("./inffast"),v=i("./inftrees"),w=1,h=2,_=0,x=-2,k=1,b=852,E=592;function y(B){return(B>>>24&255)+(B>>>8&65280)+((65280&B)<<8)+((255&B)<<24)}function T(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new l.Buf16(320),this.work=new l.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function j(B){var Z;return B&&B.state?(Z=B.state,B.total_in=B.total_out=Z.total=0,B.msg="",Z.wrap&&(B.adler=1&Z.wrap),Z.mode=k,Z.last=0,Z.havedict=0,Z.dmax=32768,Z.head=null,Z.hold=0,Z.bits=0,Z.lencode=Z.lendyn=new l.Buf32(b),Z.distcode=Z.distdyn=new l.Buf32(E),Z.sane=1,Z.back=-1,_):x}function N(B){var Z;return B&&B.state?((Z=B.state).wsize=0,Z.whave=0,Z.wnext=0,j(B)):x}function R(B,Z){var S,D;return B&&B.state?(D=B.state,Z<0?(S=0,Z=-Z):(S=1+(Z>>4),Z<48&&(Z&=15)),Z&&(Z<8||15<Z)?x:(D.window!==null&&D.wbits!==Z&&(D.window=null),D.wrap=S,D.wbits=Z,N(B))):x}function U(B,Z){var S,D;return B?(D=new T,(B.state=D).window=null,(S=R(B,Z))!==_&&(B.state=null),S):x}var L,z,P=!0;function K(B){if(P){var Z;for(L=new l.Buf32(512),z=new l.Buf32(32),Z=0;Z<144;)B.lens[Z++]=8;for(;Z<256;)B.lens[Z++]=9;for(;Z<280;)B.lens[Z++]=7;for(;Z<288;)B.lens[Z++]=8;for(v(w,B.lens,0,288,L,0,B.work,{bits:9}),Z=0;Z<32;)B.lens[Z++]=5;v(h,B.lens,0,32,z,0,B.work,{bits:5}),P=!1}B.lencode=L,B.lenbits=9,B.distcode=z,B.distbits=5}function oe(B,Z,S,D){var I,V=B.state;return V.window===null&&(V.wsize=1<<V.wbits,V.wnext=0,V.whave=0,V.window=new l.Buf8(V.wsize)),D>=V.wsize?(l.arraySet(V.window,Z,S-V.wsize,V.wsize,0),V.wnext=0,V.whave=V.wsize):(D<(I=V.wsize-V.wnext)&&(I=D),l.arraySet(V.window,Z,S-D,I,V.wnext),(D-=I)?(l.arraySet(V.window,Z,S-D,D,0),V.wnext=D,V.whave=V.wsize):(V.wnext+=I,V.wnext===V.wsize&&(V.wnext=0),V.whave<V.wsize&&(V.whave+=I))),0}c.inflateReset=N,c.inflateReset2=R,c.inflateResetKeep=j,c.inflateInit=function(B){return U(B,15)},c.inflateInit2=U,c.inflate=function(B,Z){var S,D,I,V,W,O,F,X,H,te,$,J,ce,Se,ue,Ee,Re,Me,Ne,je,C,be,se,G,Y=0,Q=new l.Buf8(4),fe=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!B||!B.state||!B.output||!B.input&&B.avail_in!==0)return x;(S=B.state).mode===12&&(S.mode=13),W=B.next_out,I=B.output,F=B.avail_out,V=B.next_in,D=B.input,O=B.avail_in,X=S.hold,H=S.bits,te=O,$=F,be=_;e:for(;;)switch(S.mode){case k:if(S.wrap===0){S.mode=13;break}for(;H<16;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(2&S.wrap&&X===35615){Q[S.check=0]=255&X,Q[1]=X>>>8&255,S.check=p(S.check,Q,2,0),H=X=0,S.mode=2;break}if(S.flags=0,S.head&&(S.head.done=!1),!(1&S.wrap)||(((255&X)<<8)+(X>>8))%31){B.msg="incorrect header check",S.mode=30;break}if((15&X)!=8){B.msg="unknown compression method",S.mode=30;break}if(H-=4,C=8+(15&(X>>>=4)),S.wbits===0)S.wbits=C;else if(C>S.wbits){B.msg="invalid window size",S.mode=30;break}S.dmax=1<<C,B.adler=S.check=1,S.mode=512&X?10:12,H=X=0;break;case 2:for(;H<16;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(S.flags=X,(255&S.flags)!=8){B.msg="unknown compression method",S.mode=30;break}if(57344&S.flags){B.msg="unknown header flags set",S.mode=30;break}S.head&&(S.head.text=X>>8&1),512&S.flags&&(Q[0]=255&X,Q[1]=X>>>8&255,S.check=p(S.check,Q,2,0)),H=X=0,S.mode=3;case 3:for(;H<32;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}S.head&&(S.head.time=X),512&S.flags&&(Q[0]=255&X,Q[1]=X>>>8&255,Q[2]=X>>>16&255,Q[3]=X>>>24&255,S.check=p(S.check,Q,4,0)),H=X=0,S.mode=4;case 4:for(;H<16;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}S.head&&(S.head.xflags=255&X,S.head.os=X>>8),512&S.flags&&(Q[0]=255&X,Q[1]=X>>>8&255,S.check=p(S.check,Q,2,0)),H=X=0,S.mode=5;case 5:if(1024&S.flags){for(;H<16;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}S.length=X,S.head&&(S.head.extra_len=X),512&S.flags&&(Q[0]=255&X,Q[1]=X>>>8&255,S.check=p(S.check,Q,2,0)),H=X=0}else S.head&&(S.head.extra=null);S.mode=6;case 6:if(1024&S.flags&&(O<(J=S.length)&&(J=O),J&&(S.head&&(C=S.head.extra_len-S.length,S.head.extra||(S.head.extra=new Array(S.head.extra_len)),l.arraySet(S.head.extra,D,V,J,C)),512&S.flags&&(S.check=p(S.check,D,J,V)),O-=J,V+=J,S.length-=J),S.length))break e;S.length=0,S.mode=7;case 7:if(2048&S.flags){if(O===0)break e;for(J=0;C=D[V+J++],S.head&&C&&S.length<65536&&(S.head.name+=String.fromCharCode(C)),C&&J<O;);if(512&S.flags&&(S.check=p(S.check,D,J,V)),O-=J,V+=J,C)break e}else S.head&&(S.head.name=null);S.length=0,S.mode=8;case 8:if(4096&S.flags){if(O===0)break e;for(J=0;C=D[V+J++],S.head&&C&&S.length<65536&&(S.head.comment+=String.fromCharCode(C)),C&&J<O;);if(512&S.flags&&(S.check=p(S.check,D,J,V)),O-=J,V+=J,C)break e}else S.head&&(S.head.comment=null);S.mode=9;case 9:if(512&S.flags){for(;H<16;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(X!==(65535&S.check)){B.msg="header crc mismatch",S.mode=30;break}H=X=0}S.head&&(S.head.hcrc=S.flags>>9&1,S.head.done=!0),B.adler=S.check=0,S.mode=12;break;case 10:for(;H<32;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}B.adler=S.check=y(X),H=X=0,S.mode=11;case 11:if(S.havedict===0)return B.next_out=W,B.avail_out=F,B.next_in=V,B.avail_in=O,S.hold=X,S.bits=H,2;B.adler=S.check=1,S.mode=12;case 12:if(Z===5||Z===6)break e;case 13:if(S.last){X>>>=7&H,H-=7&H,S.mode=27;break}for(;H<3;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}switch(S.last=1&X,H-=1,3&(X>>>=1)){case 0:S.mode=14;break;case 1:if(K(S),S.mode=20,Z!==6)break;X>>>=2,H-=2;break e;case 2:S.mode=17;break;case 3:B.msg="invalid block type",S.mode=30}X>>>=2,H-=2;break;case 14:for(X>>>=7&H,H-=7&H;H<32;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if((65535&X)!=(X>>>16^65535)){B.msg="invalid stored block lengths",S.mode=30;break}if(S.length=65535&X,H=X=0,S.mode=15,Z===6)break e;case 15:S.mode=16;case 16:if(J=S.length){if(O<J&&(J=O),F<J&&(J=F),J===0)break e;l.arraySet(I,D,V,J,W),O-=J,V+=J,F-=J,W+=J,S.length-=J;break}S.mode=12;break;case 17:for(;H<14;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(S.nlen=257+(31&X),X>>>=5,H-=5,S.ndist=1+(31&X),X>>>=5,H-=5,S.ncode=4+(15&X),X>>>=4,H-=4,286<S.nlen||30<S.ndist){B.msg="too many length or distance symbols",S.mode=30;break}S.have=0,S.mode=18;case 18:for(;S.have<S.ncode;){for(;H<3;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}S.lens[fe[S.have++]]=7&X,X>>>=3,H-=3}for(;S.have<19;)S.lens[fe[S.have++]]=0;if(S.lencode=S.lendyn,S.lenbits=7,se={bits:S.lenbits},be=v(0,S.lens,0,19,S.lencode,0,S.work,se),S.lenbits=se.bits,be){B.msg="invalid code lengths set",S.mode=30;break}S.have=0,S.mode=19;case 19:for(;S.have<S.nlen+S.ndist;){for(;Ee=(Y=S.lencode[X&(1<<S.lenbits)-1])>>>16&255,Re=65535&Y,!((ue=Y>>>24)<=H);){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(Re<16)X>>>=ue,H-=ue,S.lens[S.have++]=Re;else{if(Re===16){for(G=ue+2;H<G;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(X>>>=ue,H-=ue,S.have===0){B.msg="invalid bit length repeat",S.mode=30;break}C=S.lens[S.have-1],J=3+(3&X),X>>>=2,H-=2}else if(Re===17){for(G=ue+3;H<G;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}H-=ue,C=0,J=3+(7&(X>>>=ue)),X>>>=3,H-=3}else{for(G=ue+7;H<G;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}H-=ue,C=0,J=11+(127&(X>>>=ue)),X>>>=7,H-=7}if(S.have+J>S.nlen+S.ndist){B.msg="invalid bit length repeat",S.mode=30;break}for(;J--;)S.lens[S.have++]=C}}if(S.mode===30)break;if(S.lens[256]===0){B.msg="invalid code -- missing end-of-block",S.mode=30;break}if(S.lenbits=9,se={bits:S.lenbits},be=v(w,S.lens,0,S.nlen,S.lencode,0,S.work,se),S.lenbits=se.bits,be){B.msg="invalid literal/lengths set",S.mode=30;break}if(S.distbits=6,S.distcode=S.distdyn,se={bits:S.distbits},be=v(h,S.lens,S.nlen,S.ndist,S.distcode,0,S.work,se),S.distbits=se.bits,be){B.msg="invalid distances set",S.mode=30;break}if(S.mode=20,Z===6)break e;case 20:S.mode=21;case 21:if(6<=O&&258<=F){B.next_out=W,B.avail_out=F,B.next_in=V,B.avail_in=O,S.hold=X,S.bits=H,g(B,$),W=B.next_out,I=B.output,F=B.avail_out,V=B.next_in,D=B.input,O=B.avail_in,X=S.hold,H=S.bits,S.mode===12&&(S.back=-1);break}for(S.back=0;Ee=(Y=S.lencode[X&(1<<S.lenbits)-1])>>>16&255,Re=65535&Y,!((ue=Y>>>24)<=H);){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(Ee&&(240&Ee)==0){for(Me=ue,Ne=Ee,je=Re;Ee=(Y=S.lencode[je+((X&(1<<Me+Ne)-1)>>Me)])>>>16&255,Re=65535&Y,!(Me+(ue=Y>>>24)<=H);){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}X>>>=Me,H-=Me,S.back+=Me}if(X>>>=ue,H-=ue,S.back+=ue,S.length=Re,Ee===0){S.mode=26;break}if(32&Ee){S.back=-1,S.mode=12;break}if(64&Ee){B.msg="invalid literal/length code",S.mode=30;break}S.extra=15&Ee,S.mode=22;case 22:if(S.extra){for(G=S.extra;H<G;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}S.length+=X&(1<<S.extra)-1,X>>>=S.extra,H-=S.extra,S.back+=S.extra}S.was=S.length,S.mode=23;case 23:for(;Ee=(Y=S.distcode[X&(1<<S.distbits)-1])>>>16&255,Re=65535&Y,!((ue=Y>>>24)<=H);){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if((240&Ee)==0){for(Me=ue,Ne=Ee,je=Re;Ee=(Y=S.distcode[je+((X&(1<<Me+Ne)-1)>>Me)])>>>16&255,Re=65535&Y,!(Me+(ue=Y>>>24)<=H);){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}X>>>=Me,H-=Me,S.back+=Me}if(X>>>=ue,H-=ue,S.back+=ue,64&Ee){B.msg="invalid distance code",S.mode=30;break}S.offset=Re,S.extra=15&Ee,S.mode=24;case 24:if(S.extra){for(G=S.extra;H<G;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}S.offset+=X&(1<<S.extra)-1,X>>>=S.extra,H-=S.extra,S.back+=S.extra}if(S.offset>S.dmax){B.msg="invalid distance too far back",S.mode=30;break}S.mode=25;case 25:if(F===0)break e;if(J=$-F,S.offset>J){if((J=S.offset-J)>S.whave&&S.sane){B.msg="invalid distance too far back",S.mode=30;break}ce=J>S.wnext?(J-=S.wnext,S.wsize-J):S.wnext-J,J>S.length&&(J=S.length),Se=S.window}else Se=I,ce=W-S.offset,J=S.length;for(F<J&&(J=F),F-=J,S.length-=J;I[W++]=Se[ce++],--J;);S.length===0&&(S.mode=21);break;case 26:if(F===0)break e;I[W++]=S.length,F--,S.mode=21;break;case 27:if(S.wrap){for(;H<32;){if(O===0)break e;O--,X|=D[V++]<<H,H+=8}if($-=F,B.total_out+=$,S.total+=$,$&&(B.adler=S.check=S.flags?p(S.check,I,$,W-$):d(S.check,I,$,W-$)),$=F,(S.flags?X:y(X))!==S.check){B.msg="incorrect data check",S.mode=30;break}H=X=0}S.mode=28;case 28:if(S.wrap&&S.flags){for(;H<32;){if(O===0)break e;O--,X+=D[V++]<<H,H+=8}if(X!==(4294967295&S.total)){B.msg="incorrect length check",S.mode=30;break}H=X=0}S.mode=29;case 29:be=1;break e;case 30:be=-3;break e;case 31:return-4;case 32:default:return x}return B.next_out=W,B.avail_out=F,B.next_in=V,B.avail_in=O,S.hold=X,S.bits=H,(S.wsize||$!==B.avail_out&&S.mode<30&&(S.mode<27||Z!==4))&&oe(B,B.output,B.next_out,$-B.avail_out)?(S.mode=31,-4):(te-=B.avail_in,$-=B.avail_out,B.total_in+=te,B.total_out+=$,S.total+=$,S.wrap&&$&&(B.adler=S.check=S.flags?p(S.check,I,$,B.next_out-$):d(S.check,I,$,B.next_out-$)),B.data_type=S.bits+(S.last?64:0)+(S.mode===12?128:0)+(S.mode===20||S.mode===15?256:0),(te==0&&$===0||Z===4)&&be===_&&(be=-5),be)},c.inflateEnd=function(B){if(!B||!B.state)return x;var Z=B.state;return Z.window&&(Z.window=null),B.state=null,_},c.inflateGetHeader=function(B,Z){var S;return B&&B.state?(2&(S=B.state).wrap)==0?x:((S.head=Z).done=!1,_):x},c.inflateSetDictionary=function(B,Z){var S,D=Z.length;return B&&B.state?(S=B.state).wrap!==0&&S.mode!==11?x:S.mode===11&&d(1,Z,D,0)!==S.check?-3:oe(B,Z,D,D)?(S.mode=31,-4):(S.havedict=1,_):x},c.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(i,s,c){var l=i("../utils/common"),d=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],p=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],g=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],v=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];s.exports=function(w,h,_,x,k,b,E,y){var T,j,N,R,U,L,z,P,K,oe=y.bits,B=0,Z=0,S=0,D=0,I=0,V=0,W=0,O=0,F=0,X=0,H=null,te=0,$=new l.Buf16(16),J=new l.Buf16(16),ce=null,Se=0;for(B=0;B<=15;B++)$[B]=0;for(Z=0;Z<x;Z++)$[h[_+Z]]++;for(I=oe,D=15;1<=D&&$[D]===0;D--);if(D<I&&(I=D),D===0)return k[b++]=20971520,k[b++]=20971520,y.bits=1,0;for(S=1;S<D&&$[S]===0;S++);for(I<S&&(I=S),B=O=1;B<=15;B++)if(O<<=1,(O-=$[B])<0)return-1;if(0<O&&(w===0||D!==1))return-1;for(J[1]=0,B=1;B<15;B++)J[B+1]=J[B]+$[B];for(Z=0;Z<x;Z++)h[_+Z]!==0&&(E[J[h[_+Z]]++]=Z);if(L=w===0?(H=ce=E,19):w===1?(H=d,te-=257,ce=p,Se-=257,256):(H=g,ce=v,-1),B=S,U=b,W=Z=X=0,N=-1,R=(F=1<<(V=I))-1,w===1&&852<F||w===2&&592<F)return 1;for(;;){for(z=B-W,K=E[Z]<L?(P=0,E[Z]):E[Z]>L?(P=ce[Se+E[Z]],H[te+E[Z]]):(P=96,0),T=1<<B-W,S=j=1<<V;k[U+(X>>W)+(j-=T)]=z<<24|P<<16|K|0,j!==0;);for(T=1<<B-1;X&T;)T>>=1;if(T!==0?(X&=T-1,X+=T):X=0,Z++,--$[B]==0){if(B===D)break;B=h[_+E[Z]]}if(I<B&&(X&R)!==N){for(W===0&&(W=I),U+=S,O=1<<(V=B-W);V+W<D&&!((O-=$[V+W])<=0);)V++,O<<=1;if(F+=1<<V,w===1&&852<F||w===2&&592<F)return 1;k[N=X&R]=I<<24|V<<16|U-b|0}}return X!==0&&(k[U+X]=B-W<<24|64<<16|0),y.bits=I,0}},{"../utils/common":41}],51:[function(i,s,c){s.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(i,s,c){var l=i("../utils/common"),d=0,p=1;function g(Y){for(var Q=Y.length;0<=--Q;)Y[Q]=0}var v=0,w=29,h=256,_=h+1+w,x=30,k=19,b=2*_+1,E=15,y=16,T=7,j=256,N=16,R=17,U=18,L=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],z=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],P=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],K=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],oe=new Array(2*(_+2));g(oe);var B=new Array(2*x);g(B);var Z=new Array(512);g(Z);var S=new Array(256);g(S);var D=new Array(w);g(D);var I,V,W,O=new Array(x);function F(Y,Q,fe,pe,ae){this.static_tree=Y,this.extra_bits=Q,this.extra_base=fe,this.elems=pe,this.max_length=ae,this.has_stree=Y&&Y.length}function X(Y,Q){this.dyn_tree=Y,this.max_code=0,this.stat_desc=Q}function H(Y){return Y<256?Z[Y]:Z[256+(Y>>>7)]}function te(Y,Q){Y.pending_buf[Y.pending++]=255&Q,Y.pending_buf[Y.pending++]=Q>>>8&255}function $(Y,Q,fe){Y.bi_valid>y-fe?(Y.bi_buf|=Q<<Y.bi_valid&65535,te(Y,Y.bi_buf),Y.bi_buf=Q>>y-Y.bi_valid,Y.bi_valid+=fe-y):(Y.bi_buf|=Q<<Y.bi_valid&65535,Y.bi_valid+=fe)}function J(Y,Q,fe){$(Y,fe[2*Q],fe[2*Q+1])}function ce(Y,Q){for(var fe=0;fe|=1&Y,Y>>>=1,fe<<=1,0<--Q;);return fe>>>1}function Se(Y,Q,fe){var pe,ae,re=new Array(E+1),de=0;for(pe=1;pe<=E;pe++)re[pe]=de=de+fe[pe-1]<<1;for(ae=0;ae<=Q;ae++){var ne=Y[2*ae+1];ne!==0&&(Y[2*ae]=ce(re[ne]++,ne))}}function ue(Y){var Q;for(Q=0;Q<_;Q++)Y.dyn_ltree[2*Q]=0;for(Q=0;Q<x;Q++)Y.dyn_dtree[2*Q]=0;for(Q=0;Q<k;Q++)Y.bl_tree[2*Q]=0;Y.dyn_ltree[2*j]=1,Y.opt_len=Y.static_len=0,Y.last_lit=Y.matches=0}function Ee(Y){8<Y.bi_valid?te(Y,Y.bi_buf):0<Y.bi_valid&&(Y.pending_buf[Y.pending++]=Y.bi_buf),Y.bi_buf=0,Y.bi_valid=0}function Re(Y,Q,fe,pe){var ae=2*Q,re=2*fe;return Y[ae]<Y[re]||Y[ae]===Y[re]&&pe[Q]<=pe[fe]}function Me(Y,Q,fe){for(var pe=Y.heap[fe],ae=fe<<1;ae<=Y.heap_len&&(ae<Y.heap_len&&Re(Q,Y.heap[ae+1],Y.heap[ae],Y.depth)&&ae++,!Re(Q,pe,Y.heap[ae],Y.depth));)Y.heap[fe]=Y.heap[ae],fe=ae,ae<<=1;Y.heap[fe]=pe}function Ne(Y,Q,fe){var pe,ae,re,de,ne=0;if(Y.last_lit!==0)for(;pe=Y.pending_buf[Y.d_buf+2*ne]<<8|Y.pending_buf[Y.d_buf+2*ne+1],ae=Y.pending_buf[Y.l_buf+ne],ne++,pe===0?J(Y,ae,Q):(J(Y,(re=S[ae])+h+1,Q),(de=L[re])!==0&&$(Y,ae-=D[re],de),J(Y,re=H(--pe),fe),(de=z[re])!==0&&$(Y,pe-=O[re],de)),ne<Y.last_lit;);J(Y,j,Q)}function je(Y,Q){var fe,pe,ae,re=Q.dyn_tree,de=Q.stat_desc.static_tree,ne=Q.stat_desc.has_stree,ge=Q.stat_desc.elems,Ae=-1;for(Y.heap_len=0,Y.heap_max=b,fe=0;fe<ge;fe++)re[2*fe]!==0?(Y.heap[++Y.heap_len]=Ae=fe,Y.depth[fe]=0):re[2*fe+1]=0;for(;Y.heap_len<2;)re[2*(ae=Y.heap[++Y.heap_len]=Ae<2?++Ae:0)]=1,Y.depth[ae]=0,Y.opt_len--,ne&&(Y.static_len-=de[2*ae+1]);for(Q.max_code=Ae,fe=Y.heap_len>>1;1<=fe;fe--)Me(Y,re,fe);for(ae=ge;fe=Y.heap[1],Y.heap[1]=Y.heap[Y.heap_len--],Me(Y,re,1),pe=Y.heap[1],Y.heap[--Y.heap_max]=fe,Y.heap[--Y.heap_max]=pe,re[2*ae]=re[2*fe]+re[2*pe],Y.depth[ae]=(Y.depth[fe]>=Y.depth[pe]?Y.depth[fe]:Y.depth[pe])+1,re[2*fe+1]=re[2*pe+1]=ae,Y.heap[1]=ae++,Me(Y,re,1),2<=Y.heap_len;);Y.heap[--Y.heap_max]=Y.heap[1],(function(Ce,Be){var We,Je,mt,He,ye,_e,Oe=Be.dyn_tree,Ze=Be.max_code,St=Be.stat_desc.static_tree,ht=Be.stat_desc.has_stree,Fe=Be.stat_desc.extra_bits,Qe=Be.stat_desc.extra_base,vt=Be.stat_desc.max_length,tt=0;for(He=0;He<=E;He++)Ce.bl_count[He]=0;for(Oe[2*Ce.heap[Ce.heap_max]+1]=0,We=Ce.heap_max+1;We<b;We++)vt<(He=Oe[2*Oe[2*(Je=Ce.heap[We])+1]+1]+1)&&(He=vt,tt++),Oe[2*Je+1]=He,Ze<Je||(Ce.bl_count[He]++,ye=0,Qe<=Je&&(ye=Fe[Je-Qe]),_e=Oe[2*Je],Ce.opt_len+=_e*(He+ye),ht&&(Ce.static_len+=_e*(St[2*Je+1]+ye)));if(tt!==0){do{for(He=vt-1;Ce.bl_count[He]===0;)He--;Ce.bl_count[He]--,Ce.bl_count[He+1]+=2,Ce.bl_count[vt]--,tt-=2}while(0<tt);for(He=vt;He!==0;He--)for(Je=Ce.bl_count[He];Je!==0;)Ze<(mt=Ce.heap[--We])||(Oe[2*mt+1]!==He&&(Ce.opt_len+=(He-Oe[2*mt+1])*Oe[2*mt],Oe[2*mt+1]=He),Je--)}})(Y,Q),Se(re,Ae,Y.bl_count)}function C(Y,Q,fe){var pe,ae,re=-1,de=Q[1],ne=0,ge=7,Ae=4;for(de===0&&(ge=138,Ae=3),Q[2*(fe+1)+1]=65535,pe=0;pe<=fe;pe++)ae=de,de=Q[2*(pe+1)+1],++ne<ge&&ae===de||(ne<Ae?Y.bl_tree[2*ae]+=ne:ae!==0?(ae!==re&&Y.bl_tree[2*ae]++,Y.bl_tree[2*N]++):ne<=10?Y.bl_tree[2*R]++:Y.bl_tree[2*U]++,re=ae,Ae=(ne=0)===de?(ge=138,3):ae===de?(ge=6,3):(ge=7,4))}function be(Y,Q,fe){var pe,ae,re=-1,de=Q[1],ne=0,ge=7,Ae=4;for(de===0&&(ge=138,Ae=3),pe=0;pe<=fe;pe++)if(ae=de,de=Q[2*(pe+1)+1],!(++ne<ge&&ae===de)){if(ne<Ae)for(;J(Y,ae,Y.bl_tree),--ne!=0;);else ae!==0?(ae!==re&&(J(Y,ae,Y.bl_tree),ne--),J(Y,N,Y.bl_tree),$(Y,ne-3,2)):ne<=10?(J(Y,R,Y.bl_tree),$(Y,ne-3,3)):(J(Y,U,Y.bl_tree),$(Y,ne-11,7));re=ae,Ae=(ne=0)===de?(ge=138,3):ae===de?(ge=6,3):(ge=7,4)}}g(O);var se=!1;function G(Y,Q,fe,pe){$(Y,(v<<1)+(pe?1:0),3),(function(ae,re,de,ne){Ee(ae),te(ae,de),te(ae,~de),l.arraySet(ae.pending_buf,ae.window,re,de,ae.pending),ae.pending+=de})(Y,Q,fe)}c._tr_init=function(Y){se||((function(){var Q,fe,pe,ae,re,de=new Array(E+1);for(ae=pe=0;ae<w-1;ae++)for(D[ae]=pe,Q=0;Q<1<<L[ae];Q++)S[pe++]=ae;for(S[pe-1]=ae,ae=re=0;ae<16;ae++)for(O[ae]=re,Q=0;Q<1<<z[ae];Q++)Z[re++]=ae;for(re>>=7;ae<x;ae++)for(O[ae]=re<<7,Q=0;Q<1<<z[ae]-7;Q++)Z[256+re++]=ae;for(fe=0;fe<=E;fe++)de[fe]=0;for(Q=0;Q<=143;)oe[2*Q+1]=8,Q++,de[8]++;for(;Q<=255;)oe[2*Q+1]=9,Q++,de[9]++;for(;Q<=279;)oe[2*Q+1]=7,Q++,de[7]++;for(;Q<=287;)oe[2*Q+1]=8,Q++,de[8]++;for(Se(oe,_+1,de),Q=0;Q<x;Q++)B[2*Q+1]=5,B[2*Q]=ce(Q,5);I=new F(oe,L,h+1,_,E),V=new F(B,z,0,x,E),W=new F(new Array(0),P,0,k,T)})(),se=!0),Y.l_desc=new X(Y.dyn_ltree,I),Y.d_desc=new X(Y.dyn_dtree,V),Y.bl_desc=new X(Y.bl_tree,W),Y.bi_buf=0,Y.bi_valid=0,ue(Y)},c._tr_stored_block=G,c._tr_flush_block=function(Y,Q,fe,pe){var ae,re,de=0;0<Y.level?(Y.strm.data_type===2&&(Y.strm.data_type=(function(ne){var ge,Ae=4093624447;for(ge=0;ge<=31;ge++,Ae>>>=1)if(1&Ae&&ne.dyn_ltree[2*ge]!==0)return d;if(ne.dyn_ltree[18]!==0||ne.dyn_ltree[20]!==0||ne.dyn_ltree[26]!==0)return p;for(ge=32;ge<h;ge++)if(ne.dyn_ltree[2*ge]!==0)return p;return d})(Y)),je(Y,Y.l_desc),je(Y,Y.d_desc),de=(function(ne){var ge;for(C(ne,ne.dyn_ltree,ne.l_desc.max_code),C(ne,ne.dyn_dtree,ne.d_desc.max_code),je(ne,ne.bl_desc),ge=k-1;3<=ge&&ne.bl_tree[2*K[ge]+1]===0;ge--);return ne.opt_len+=3*(ge+1)+5+5+4,ge})(Y),ae=Y.opt_len+3+7>>>3,(re=Y.static_len+3+7>>>3)<=ae&&(ae=re)):ae=re=fe+5,fe+4<=ae&&Q!==-1?G(Y,Q,fe,pe):Y.strategy===4||re===ae?($(Y,2+(pe?1:0),3),Ne(Y,oe,B)):($(Y,4+(pe?1:0),3),(function(ne,ge,Ae,Ce){var Be;for($(ne,ge-257,5),$(ne,Ae-1,5),$(ne,Ce-4,4),Be=0;Be<Ce;Be++)$(ne,ne.bl_tree[2*K[Be]+1],3);be(ne,ne.dyn_ltree,ge-1),be(ne,ne.dyn_dtree,Ae-1)})(Y,Y.l_desc.max_code+1,Y.d_desc.max_code+1,de+1),Ne(Y,Y.dyn_ltree,Y.dyn_dtree)),ue(Y),pe&&Ee(Y)},c._tr_tally=function(Y,Q,fe){return Y.pending_buf[Y.d_buf+2*Y.last_lit]=Q>>>8&255,Y.pending_buf[Y.d_buf+2*Y.last_lit+1]=255&Q,Y.pending_buf[Y.l_buf+Y.last_lit]=255&fe,Y.last_lit++,Q===0?Y.dyn_ltree[2*fe]++:(Y.matches++,Q--,Y.dyn_ltree[2*(S[fe]+h+1)]++,Y.dyn_dtree[2*H(Q)]++),Y.last_lit===Y.lit_bufsize-1},c._tr_align=function(Y){$(Y,2,3),J(Y,j,oe),(function(Q){Q.bi_valid===16?(te(Q,Q.bi_buf),Q.bi_buf=0,Q.bi_valid=0):8<=Q.bi_valid&&(Q.pending_buf[Q.pending++]=255&Q.bi_buf,Q.bi_buf>>=8,Q.bi_valid-=8)})(Y)}},{"../utils/common":41}],53:[function(i,s,c){s.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(i,s,c){(function(l){(function(d,p){if(!d.setImmediate){var g,v,w,h,_=1,x={},k=!1,b=d.document,E=Object.getPrototypeOf&&Object.getPrototypeOf(d);E=E&&E.setTimeout?E:d,g={}.toString.call(d.process)==="[object process]"?function(N){process.nextTick(function(){T(N)})}:(function(){if(d.postMessage&&!d.importScripts){var N=!0,R=d.onmessage;return d.onmessage=function(){N=!1},d.postMessage("","*"),d.onmessage=R,N}})()?(h="setImmediate$"+Math.random()+"$",d.addEventListener?d.addEventListener("message",j,!1):d.attachEvent("onmessage",j),function(N){d.postMessage(h+N,"*")}):d.MessageChannel?((w=new MessageChannel).port1.onmessage=function(N){T(N.data)},function(N){w.port2.postMessage(N)}):b&&"onreadystatechange"in b.createElement("script")?(v=b.documentElement,function(N){var R=b.createElement("script");R.onreadystatechange=function(){T(N),R.onreadystatechange=null,v.removeChild(R),R=null},v.appendChild(R)}):function(N){setTimeout(T,0,N)},E.setImmediate=function(N){typeof N!="function"&&(N=new Function(""+N));for(var R=new Array(arguments.length-1),U=0;U<R.length;U++)R[U]=arguments[U+1];var L={callback:N,args:R};return x[_]=L,g(_),_++},E.clearImmediate=y}function y(N){delete x[N]}function T(N){if(k)setTimeout(T,0,N);else{var R=x[N];if(R){k=!0;try{(function(U){var L=U.callback,z=U.args;switch(z.length){case 0:L();break;case 1:L(z[0]);break;case 2:L(z[0],z[1]);break;case 3:L(z[0],z[1],z[2]);break;default:L.apply(p,z)}})(R)}finally{y(N),k=!1}}}}function j(N){N.source===d&&typeof N.data=="string"&&N.data.indexOf(h)===0&&T(+N.data.slice(h.length))}})(typeof self>"u"?l===void 0?this:l:self)}).call(this,typeof Wi<"u"?Wi:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(Nf)),Nf.exports}var tA=eA();const m0=hs(tA);function nA({onPlay:n,currentSong:r}){var V,W;const[i,s]=M.useState([]),[c,l]=M.useState(""),[d,p]=M.useState({}),[g,v]=M.useState(null),[w,h]=M.useState(null),_=M.useRef(null),{user:x}=ar(),[k,b]=M.useState(!1),[E,y]=M.useState(!1),[T,j]=M.useState(!1),[N,R]=M.useState(0),[U,L]=M.useState(""),z=async()=>{if(i.length===0){qe.error("Você não tem nenhuma música ou vídeo na biblioteca para exportar.");return}y(!0),R(0),L("Preparando exportação...");try{const O=new m0,F=await ls();O.file("metadata.json",JSON.stringify(F,null,2));const X=await Wb(),H=O.folder("files");if(H)for(let ce=0;ce<X.length;ce++){const Se=X[ce];L(`Buscando arquivo ${ce+1} de ${X.length}...`);try{const ue=await Nc(Se);ue&&H.file(Se,ue)}catch(ue){console.warn(`Erro ao buscar arquivo local ${Se}:`,ue)}R((ce+1)/X.length*50)}L("Gerando arquivo compactado (ZIP)...");const te=await O.generateAsync({type:"blob"},ce=>{ce.currentFile&&L(`Compactando: ${ce.currentFile.split("/").pop()}`),R(50+ce.percent/2)});L("Iniciando download...");const $=URL.createObjectURL(te),J=document.createElement("a");J.href=$,J.download=`backup_listenmusic_${new Date().toISOString().split("T")[0]}.zip`,document.body.appendChild(J),J.click(),document.body.removeChild(J),URL.revokeObjectURL($),qe.success("Backup exportado com sucesso!")}catch(O){console.error("Erro ao exportar backup:",O),qe.error(`Falha ao exportar backup: ${O.message||"Erro desconhecido"}`)}finally{y(!1),L(""),R(0)}},P=async O=>{var X;const F=(X=O.target.files)==null?void 0:X[0];if(F){j(!0),R(0),L("Lendo arquivo de backup...");try{const H=await m0.loadAsync(F),te=H.file("metadata.json");if(!te)throw new Error("Arquivo de backup inválido: metadata.json não encontrado.");const $=await te.async("string"),J=JSON.parse($);if(!Array.isArray(J))throw new Error("Formato de backup corrompido.");const ce=H.folder("files"),Se=ce?Object.entries(ce.files).filter(([Re,Me])=>!Me.dir):[],ue=J.length+Se.length;let Ee=0;for(let Re=0;Re<J.length;Re++){const Me=J[Re];L(`Importando metadados (${Re+1}/${J.length})...`),await ma(Me),Ee++,R(Ee/ue*100)}if(ce){let Re=0;for(const[Me,Ne]of Se){L(`Restaurando arquivos de áudio (${Re+1}/${Se.length})...`);const je=Ne.name.split("/").pop();if(je){const C=await Ne.async("blob");await er(je,C)}Re++,Ee++,R(Ee/ue*100)}}qe.success("Backup restaurado e biblioteca atualizada!"),K(),window.dispatchEvent(new CustomEvent("songs-updated"))}catch(H){console.error("Erro ao importar backup:",H),qe.error(`Falha ao restaurar: ${H.message||"Houve um erro"}`)}finally{j(!1),L(""),R(0),O.target&&(O.target.value="")}}},K=async()=>{var O;try{const[F,X]=await Promise.all([ls(),Wb()]),H=new Set(X),te=F.sort((J,ce)=>(ce.createdAt||0)-(J.createdAt||0)),$={};for(const J of te)if((O=J.audioUrl)!=null&&O.startsWith("local://")){const ce=J.audioUrl.replace("local://","");H.has(ce)||($[J.id]=!0)}s(te),p($),Ny(te).then(J=>{J&&ls().then(ce=>{s(ce.sort((Se,ue)=>(ue.createdAt||0)-(Se.createdAt||0)))}).catch(()=>{})}).catch(()=>{})}catch(F){console.error("Error loading library:",F)}},oe=i.filter(O=>{var F;return O.title.toLowerCase().includes(c.toLowerCase())||O.artist.toLowerCase().includes(c.toLowerCase())||((F=O.album)==null?void 0:F.toLowerCase().includes(c.toLowerCase()))}),B=oe.reduce((O,F)=>{const X=F.id.startsWith("local_")?F.album||"Arquivos Soltos":"Geral";return O[X]||(O[X]=[]),O[X].push(F),O},{}),Z=async O=>{try{qe.info(`Buscando capa para "${O.title}"...`);const F=O.title.replace(/\[.*?\]/g,"").replace(/\(.*?\)/g,"").replace(/official (video|audio|music|lyric)/gi,"").replace(/hd|hq|4k|high quality/gi,"").replace(/\d{4}/g,"").trim();let X=F;O.artist==="Arquivo Local"&&F.includes(" - ")?X=F:O.artist!=="Arquivo Local"&&(X=`${O.artist} ${F}`);const te=await(await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(X)}&limit=1&media=music`)).json();if(te.results&&te.results.length>0){const $=te.results[0],J=$.artworkUrl100.replace("100x100bb","800x800bb"),ce={...O,coverUrl:J,artist:O.artist==="Arquivo Local"?$.artistName:O.artist,album:!O.album||O.album==="Local"?$.collectionName:O.album};await ma(ce),qe.success("Capa e informações atualizadas!"),K()}else{if(F.includes(" - ")){const $=F.split(" - "),J=$[$.length-1].trim(),Se=await(await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(J)}&limit=1&media=music`)).json();if(Se.results&&Se.results.length>0){const Ee=Se.results[0].artworkUrl100.replace("100x100bb","800x800bb"),Re={...O,coverUrl:Ee};await ma(Re),qe.success("Capa encontrada via busca simplificada!"),K();return}}qe.error("Nenhuma capa encontrada. Tente usar a opção de carregar imagem personalizada.")}}catch(F){console.error("Search cover error:",F),qe.error("Erro ao buscar capa.")}},S=async O=>{var X;const F=(X=O.target.files)==null?void 0:X[0];if(!(!F||!w)){if(!F.type.startsWith("image/")){qe.error("Por favor, selecione um arquivo de imagem.");return}try{const H=i.find(J=>J.id===w);if(!H)return;const te=`cover_${Date.now()}_${Math.random().toString(36).substring(7)}`;await er(te,F);const $={...H,coverUrl:`local://${te}`};await ma($),qe.success("Capa personalizada salva!"),h(null),K()}catch(H){console.error("Upload cover error:",H),qe.error("Erro ao salvar capa.")}finally{O.target&&(O.target.value="")}}},D=async O=>{var F;if((F=O.audioUrl)!=null&&F.startsWith("local://"))try{qe.info(`Capturando imagem original de "${O.title}"...`);const X=O.audioUrl.replace("local://",""),H=await Rc(X);if(!H){qe.error("Arquivo de vídeo local não encontrado.");return}const te=await Ip(H);if(!te){qe.error("Não foi possível capturar o quadro deste formato de vídeo.");return}const $=`thumb_${X}_${Date.now()}`;await er($,te),await ma({...O,coverUrl:`local://${$}`}),qe.success("Imagem original do vídeo atualizada!"),K(),window.dispatchEvent(new CustomEvent("songs-updated"))}catch(X){console.error("Capture video cover error:",X),qe.error("Erro ao capturar imagem do vídeo.")}},I=async O=>{try{if(O.audioUrl&&O.audioUrl.startsWith("local://")){const F=O.audioUrl.replace("local://","");await hf(F)}if(O.coverUrl&&O.coverUrl.startsWith("local://")){const F=O.coverUrl.replace("local://","");await hf(F).catch(()=>{})}await hf(O.id),qe.success("Item removido com sucesso."),v(null),K(),window.dispatchEvent(new CustomEvent("songs-updated"))}catch(F){console.error("Erro ao deletar:",F),qe.error(`Erro ao excluir: ${F.message||"Erro desconhecido"}`),v(null)}};return M.useEffect(()=>(K(),window.addEventListener("songs-updated",K),()=>window.removeEventListener("songs-updated",K)),[x]),f.jsxs("div",{className:"relative p-0 md:p-0 min-h-full",children:[f.jsx("div",{className:"absolute inset-0 z-0 overflow-hidden pointer-events-none",children:f.jsxs("div",{className:"absolute inset-x-0 top-0 h-[600px] opacity-40",children:[f.jsx(cs,{src:(r==null?void 0:r.coverUrl)||((V=i[0])==null?void 0:V.coverUrl),className:"w-full h-full object-cover blur-[100px] scale-150",fallback:f.jsx("div",{className:"w-full h-full bg-blue-900/10"})}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]"})]})}),f.jsxs("div",{className:"relative z-10 p-4 md:p-10",children:[f.jsxs("header",{className:"flex flex-col md:flex-row items-center md:items-end space-y-6 md:space-y-0 md:space-x-8 mb-12",children:[f.jsxs(Sn.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"w-48 h-48 md:w-64 md:h-64 rounded-2xl md:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center relative group overflow-hidden border border-white/10 ring-1 ring-white/10",children:[f.jsx(cs,{src:(r==null?void 0:r.coverUrl)||((W=i[0])==null?void 0:W.coverUrl),className:"w-full h-full object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105",fallback:f.jsx("div",{className:"w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center",children:f.jsx(Dv,{className:"w-24 h-24 text-white/10"})})}),f.jsx("div",{className:"absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"})]}),f.jsxs("div",{className:"flex-1 pb-2 text-center md:text-left",children:[f.jsx("div",{className:"flex items-center justify-center md:justify-start space-x-2 mb-4",children:f.jsx("div",{className:"px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[10px] font-bold text-blue-400 uppercase tracking-widest",children:"Sua Biblioteca"})}),f.jsx("h1",{className:"text-5xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[0.9]",children:"Músicas"}),f.jsxs("div",{className:"flex items-center justify-center md:justify-start space-x-3 text-sm font-medium",children:[f.jsx("img",{src:(x==null?void 0:x.photoURL)||void 0,alt:"",className:"w-6 h-6 rounded-full border border-white/10 shadow-lg"}),f.jsx("span",{className:"text-white hover:underline cursor-pointer",children:x==null?void 0:x.displayName}),f.jsx("span",{className:"text-zinc-500",children:"•"}),f.jsxs("span",{className:"text-zinc-400",children:[i.length," músicas salvas"]})]})]})]}),f.jsxs("div",{className:"mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between",children:[f.jsxs("div",{className:"relative group max-w-md flex-1",children:[f.jsx("div",{className:"absolute inset-y-0 left-4 flex items-center pointer-events-none",children:f.jsx(Wl,{className:"w-5 h-5 text-zinc-500 group-focus-within:text-blue-400 transition-colors"})}),f.jsx("input",{type:"text",placeholder:"Buscar na sua biblioteca...",value:c,onChange:O=>l(O.target.value),className:"w-full bg-white/5 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/10 transition-all"}),c&&f.jsx("button",{onClick:()=>l(""),className:"absolute inset-y-0 right-4 flex items-center text-zinc-500 hover:text-white transition-colors",children:f.jsx(Ti,{className:"w-4 h-4"})})]}),f.jsx("div",{className:"flex items-center gap-3",children:f.jsxs("button",{onClick:()=>b(!k),className:"bg-white/5 hover:bg-white/10 text-white rounded-2xl px-5 py-3 border border-white/5 flex items-center justify-center gap-2 text-sm font-semibold transition-all active:scale-95 cursor-pointer",children:[f.jsx(ec,{className:"w-4 h-4 text-zinc-400"}),"Backup & Restaurar"]})})]}),f.jsx(gs,{children:k&&f.jsx(Sn.div,{initial:{opacity:0,height:0,marginBottom:0},animate:{opacity:1,height:"auto",marginBottom:24},exit:{opacity:0,height:0,marginBottom:0},className:"overflow-hidden",children:f.jsxs("div",{className:"bg-gradient-to-r from-blue-900/10 to-purple-900/10 border border-blue-500/10 rounded-2xl p-6 relative",children:[f.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-6",children:[f.jsxs("div",{className:"space-y-2",children:[f.jsxs("h3",{className:"text-lg font-bold text-white flex items-center gap-2",children:[f.jsx(ec,{className:"w-5 h-5 text-blue-500"}),"Backup & Restauração Local"]}),f.jsx("p",{className:"text-xs text-zinc-400 max-w-xl leading-relaxed",children:"Exporte sua biblioteca de músicas e artes de capa como um arquivo ZIP para salvar no computador e depois restaurar no seu celular ou em outro navegador."})]}),f.jsxs("div",{className:"flex flex-wrap items-center gap-3 w-full md:w-auto",children:[f.jsx("button",{disabled:E||T,onClick:z,className:"flex-1 md:flex-initial bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white rounded-xl font-bold px-5 py-3 text-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50 cursor-pointer",children:E?f.jsxs(f.Fragment,{children:[f.jsx(aa,{className:"w-4 h-4 animate-spin"}),"Exportando (",N.toFixed(0),"%)"]}):f.jsxs(f.Fragment,{children:[f.jsx(S2,{className:"w-4 h-4"}),"Exportar Músicas"]})}),f.jsxs("label",{className:`flex-1 md:flex-initial text-center bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold px-5 py-3 border border-white/10 text-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer ${T||E?"opacity-50 pointer-events-none":""}`,children:[T?f.jsxs(f.Fragment,{children:[f.jsx(aa,{className:"w-4 h-4 animate-spin"}),"Restaurando (",N.toFixed(0),"%)"]}):f.jsxs(f.Fragment,{children:[f.jsx(zf,{className:"w-4 h-4 text-emerald-400"}),"Importar Backup (.zip)"]}),f.jsx("input",{type:"file",accept:".zip",className:"hidden",onChange:P,disabled:E||T})]})]})]}),(E||T)&&f.jsxs("div",{className:"mt-4 p-3 bg-white/5 rounded-xl border border-white/5 space-y-2",children:[f.jsxs("div",{className:"flex justify-between text-[11px] font-bold text-zinc-400",children:[f.jsx("span",{children:U}),f.jsxs("span",{children:[N.toFixed(0),"%"]})]}),f.jsx("div",{className:"h-1 bg-white/5 rounded-full overflow-hidden",children:f.jsx("div",{className:"h-full bg-blue-500 shadow-[0_0_10px_#3b82f6] transition-all duration-300",style:{width:`${N}%`}})})]})]})})}),f.jsx("input",{type:"file",ref:_,className:"hidden",accept:"image/*",onChange:S}),f.jsxs("div",{className:"bg-white/5 backdrop-blur-md rounded-2xl md:rounded-3xl border border-white/5 overflow-hidden",children:[f.jsxs("div",{className:"hidden md:grid grid-cols-[48px_1fr_1fr_120px] gap-4 px-8 py-4 text-zinc-500 text-[10px] font-bold uppercase tracking-widest border-b border-white/5",children:[f.jsx("span",{className:"text-center",children:"#"}),f.jsx("span",{children:"Título"}),f.jsx("span",{children:"Álbum"}),f.jsx("div",{className:"flex items-center justify-end pr-4",children:f.jsx(P0,{className:"w-3 h-3"})})]}),f.jsx("div",{className:"py-2",children:oe.length>0?Object.entries(B).map(([O,F],X)=>f.jsxs("div",{className:X>0?"mt-8":"",children:[f.jsxs("div",{className:"px-8 py-3 bg-white/5 border-y border-white/5 flex items-center space-x-3",children:[f.jsx("div",{className:"w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center",children:O==="Arquivos Soltos"?f.jsx(Dv,{className:"w-4 h-4 text-zinc-500"}):f.jsx(Iv,{className:"w-4 h-4 text-blue-500"})}),f.jsxs("div",{className:"flex flex-col",children:[f.jsx("span",{className:"text-[10px] font-black text-blue-500 uppercase tracking-widest",children:O==="Arquivos Soltos"?"Individual":"Album / Pasta"}),f.jsx("h3",{className:"text-sm font-bold text-white",children:O})]}),f.jsxs("span",{className:"text-zinc-500 text-[10px] ml-auto",children:[F.length," itens"]})]}),F.map((H,te)=>f.jsxs(Sn.div,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},transition:{delay:Math.min(te*.03,.5)},className:"grid grid-cols-[40px_1fr_auto] md:grid-cols-[48px_1fr_1fr_160px] gap-2 md:gap-4 px-3 md:px-8 py-3 hover:bg-white/5 group transition-all items-center cursor-pointer",onClick:()=>n(H),children:[f.jsxs("div",{className:"flex items-center justify-center",children:[f.jsx("span",{className:"text-zinc-500 text-xs font-medium group-hover:hidden tabular-nums",children:te+1}),f.jsx(Ji,{className:"w-3 h-3 text-blue-500 fill-current hidden group-hover:block"})]}),f.jsxs("div",{className:"flex items-center space-x-3 md:space-x-4 min-w-0",children:[f.jsxs("div",{className:"relative group/cover flex-shrink-0",children:[f.jsx(cs,{src:H.coverUrl||void 0,className:"w-10 h-10 rounded-lg shadow-lg object-cover border border-white/5 flex-shrink-0",fallback:f.jsx("div",{className:"w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center",children:H.type==="video"?f.jsx(ki,{className:"w-4 h-4 text-blue-400/70"}):f.jsx(Mn,{className:"w-4 h-4 text-zinc-600"})})}),f.jsx("div",{className:"absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/cover:opacity-100 transition-opacity rounded-lg",children:H.type==="video"?f.jsx(ki,{className:"w-4 h-4 text-white"}):f.jsx(Mn,{className:"w-4 h-4 text-white"})})]}),f.jsxs("div",{className:"flex flex-col truncate",children:[f.jsxs("div",{className:"flex items-center space-x-2",children:[H.type==="video"?f.jsx(ki,{className:"w-3 h-3 text-blue-400 flex-shrink-0"}):f.jsx(Mn,{className:"w-3 h-3 text-zinc-500 flex-shrink-0"}),f.jsx("span",{className:"text-white text-sm font-bold truncate group-hover:text-blue-400 transition-colors",children:H.title}),d[H.id]&&f.jsx(k2,{className:"w-3 h-3 text-red-500"})]}),f.jsx("span",{className:"text-zinc-500 text-[11px] md:text-xs truncate",children:H.artist})]})]}),f.jsx("span",{className:"hidden md:block text-zinc-500 text-xs font-medium truncate",children:H.album||"Single"}),f.jsxs("div",{className:"flex items-center justify-end pr-1 md:pr-4 min-w-[48px]",onClick:$=>$.stopPropagation(),children:[f.jsx("div",{className:"hidden md:flex items-center space-x-1 mr-4",children:H.source==="youtube"?f.jsxs("div",{className:"flex items-center space-x-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full",children:[f.jsx(Zr,{className:"w-3 h-3 text-emerald-400"}),f.jsx("span",{className:"text-[10px] font-bold text-emerald-400",children:"Sem Anúncios"})]}):d[H.id]?f.jsx(f.Fragment,{children:f.jsx("span",{className:"text-red-500 text-[10px] font-bold uppercase tracking-tighter",children:"Não Encontrado"})}):f.jsxs(f.Fragment,{children:[f.jsx(Qr,{className:"w-3 h-3 text-green-500"}),f.jsx("span",{className:"text-zinc-500 text-xs font-medium tabular-nums",children:"Offline"})]})}),f.jsxs("div",{className:"flex items-center justify-center space-x-2",children:[!d[H.id]&&f.jsxs("div",{className:"flex items-center space-x-1",children:[H.type==="video"&&H.source!=="youtube"?f.jsx("button",{onClick:()=>D(H),className:"text-zinc-500 hover:text-blue-400 p-3 hover:bg-blue-500/10 rounded-full transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 active:scale-95",title:"Capturar imagem original do vídeo",children:f.jsx(T2,{className:"w-5 h-5 md:w-3.5 md:h-3.5"})}):H.type!=="video"?f.jsx("button",{onClick:()=>Z(H),className:"text-zinc-500 hover:text-blue-400 p-3 hover:bg-blue-500/10 rounded-full transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 active:scale-95",title:"Buscar capa original na internet",children:f.jsx(Wl,{className:"w-5 h-5 md:w-3.5 md:h-3.5"})}):null,f.jsx("button",{onClick:()=>{var $;h(H.id),($=_.current)==null||$.click()},className:"text-zinc-500 hover:text-green-400 p-3 hover:bg-green-500/10 rounded-full transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 active:scale-95",title:"Inserir imagem do seu computador",children:f.jsx(zf,{className:"w-5 h-5 md:w-3.5 md:h-3.5"})})]}),g===H.id?f.jsxs("div",{className:"flex items-center bg-red-500/20 border border-red-500/20 rounded-full px-3 py-1.5 space-x-3 animate-in fade-in slide-in-from-right-2 duration-200",children:[f.jsx("button",{onClick:()=>I(H),className:"text-[11px] font-bold text-red-500 hover:text-red-400 uppercase tracking-tighter",children:"Excluir"}),f.jsx("button",{onClick:()=>v(null),className:"text-[11px] font-bold text-zinc-400 hover:text-zinc-200 uppercase px-1 border-l border-white/10",children:"Sair"})]}):f.jsx("button",{onClick:()=>v(H.id),className:"text-zinc-500 hover:text-red-500 p-3 hover:bg-red-500/10 rounded-full transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 active:scale-95","aria-label":"Excluir música",children:f.jsx(_2,{className:"w-5 h-5 md:w-4 md:h-4"})})]})]})]},H.id))]},O)):i.length>0?f.jsxs("div",{className:"py-20 text-center space-y-4",children:[f.jsx(Wl,{className:"w-10 h-10 text-zinc-700 mx-auto"}),f.jsxs("div",{className:"space-y-1",children:[f.jsxs("p",{className:"text-zinc-400 font-medium",children:['Nenhum resultado para "',c,'"']}),f.jsx("p",{className:"text-xs text-zinc-600",children:"Tente buscar por outro título ou artista."})]})]}):null}),i.length===0&&f.jsxs("div",{className:"py-32 text-center space-y-6",children:[f.jsx("div",{className:"w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/5",children:f.jsx(Iv,{className:"w-10 h-10 text-zinc-700"})}),f.jsxs("div",{className:"space-y-2",children:[f.jsx("p",{className:"text-xl font-bold text-white",children:"Sua biblioteca está vazia"}),f.jsx("p",{className:"text-sm text-zinc-500 max-w-xs mx-auto",children:"Faça upload das suas músicas ou vídeos favoritos para começar a criar sua coleção pessoal."})]})]})]})]})]})}function aA(){const[n,r]=M.useState([]),[i,s]=M.useState(!0),[c,l]=M.useState({open:!1,side:"A"}),d=M.useRef(null),p=M.useRef(null),g=M.useRef(null),v=M.useRef(null),w=M.useRef([]),h=M.useRef({source:null,gain:null,eqLow:null,eqMid:null,eqHigh:null,buffer:null,startTime:0,pausedAt:0}),_=M.useRef({source:null,gain:null,eqLow:null,eqMid:null,eqHigh:null,buffer:null,startTime:0,pausedAt:0}),[x,k]=M.useState({song:null,isPlaying:!1,volume:1,pitch:1,currentTime:0,duration:0,eqLow:0,eqMid:0,eqHigh:0}),[b,E]=M.useState({song:null,isPlaying:!1,volume:1,pitch:1,currentTime:0,duration:0,eqLow:0,eqMid:0,eqHigh:0}),[y,T]=M.useState(.5),[j,N]=M.useState(!1),[R,U]=M.useState(!1);M.useEffect(()=>{L()},[]);const L=async()=>{s(!0);try{const I=(await ls()).filter(V=>V.source==="local");r(I)}catch(D){console.error("Error loading library for mixer:",D)}finally{s(!1)}},z=()=>{if(d.current)return;const D=window.AudioContext||window.webkitAudioContext,I=new D;d.current=I;const V=I.createGain(),W=I.createMediaStreamDestination();V.connect(I.destination),V.connect(W),p.current=V,g.current=W},P=async(D,I)=>{z();const V=d.current,W=I==="A"?h:_,O=I==="A"?k:E;try{qe.info(`Carregando ${D.title}...`);const F=D.audioUrl.replace("local://",""),X=await Rc(F);if(!X)throw new Error("Arquivo não encontrado");const H=await X.arrayBuffer(),te=await V.decodeAudioData(H);W.current.source&&(W.current.source.stop(),W.current.source=null),W.current.buffer=te,W.current.pausedAt=0,W.current.startTime=0;const $=V.createGain(),J=V.createBiquadFilter();J.type="lowshelf",J.frequency.value=320,J.gain.value=O===k?x.eqLow:b.eqLow;const ce=V.createBiquadFilter();ce.type="peaking",ce.frequency.value=1e3,ce.Q.value=1,ce.gain.value=O===k?x.eqMid:b.eqMid;const Se=V.createBiquadFilter();Se.type="highshelf",Se.frequency.value=3200,Se.gain.value=O===k?x.eqHigh:b.eqHigh,J.connect(ce),ce.connect(Se),Se.connect($),$.connect(p.current),W.current.gain=$,W.current.eqLow=J,W.current.eqMid=ce,W.current.eqHigh=Se,O(ue=>({...ue,song:D,isPlaying:!1,duration:te.duration,currentTime:0,eqLow:0,eqMid:0,eqHigh:0})),l({open:!1,side:"A"}),qe.success(`${D.title} carregada no Deck ${I}`)}catch(F){console.error("Error loading song to deck:",F),qe.error("Erro ao carregar música.")}},K=(D,I)=>{const V=d.current;if(!V)return;const W=D==="A"?h:_,O=D==="A"?x:b,F=D==="A"?k:E;if(!W.current.buffer)return;const X=Math.max(0,Math.min(I,W.current.buffer.duration));if(O.isPlaying){W.current.source&&(W.current.source.stop(),W.current.source=null);const H=V.createBufferSource();H.buffer=W.current.buffer,H.playbackRate.value=O.pitch,H.connect(W.current.eqLow),H.start(0,X),W.current.source=H,W.current.startTime=V.currentTime-X}else W.current.pausedAt=X;F(H=>({...H,currentTime:X}))},oe=D=>{const I=d.current;if(!I)return;const V=D==="A"?h:_,W=D==="A"?x:b,O=D==="A"?k:E;if(V.current.buffer)if(W.isPlaying)V.current.source&&(V.current.source.stop(),V.current.source=null),V.current.pausedAt=I.currentTime-V.current.startTime,O(F=>({...F,isPlaying:!1}));else{const F=I.createBufferSource();F.buffer=V.current.buffer,F.playbackRate.value=W.pitch,F.connect(V.current.eqLow);const X=V.current.pausedAt%V.current.buffer.duration;F.start(0,X),V.current.source=F,V.current.startTime=I.currentTime-X,O(H=>({...H,isPlaying:!0})),F.onended=()=>{}}};M.useEffect(()=>{if(!p.current)return;const D=Math.cos(y*.5*Math.PI)*x.volume,I=Math.sin(y*.5*Math.PI)*b.volume;h.current.gain&&(h.current.gain.gain.value=D),_.current.gain&&(_.current.gain.gain.value=I),h.current.eqLow&&(h.current.eqLow.gain.value=x.eqLow),h.current.eqMid&&(h.current.eqMid.gain.value=x.eqMid),h.current.eqHigh&&(h.current.eqHigh.gain.value=x.eqHigh),_.current.eqLow&&(_.current.eqLow.gain.value=b.eqLow),_.current.eqMid&&(_.current.eqMid.gain.value=b.eqMid),_.current.eqHigh&&(_.current.eqHigh.gain.value=b.eqHigh),h.current.source&&(h.current.source.playbackRate.value=x.pitch),_.current.source&&(_.current.source.playbackRate.value=b.pitch)},[y,x.volume,b.volume,x.pitch,b.pitch,x.eqLow,x.eqMid,x.eqHigh,b.eqLow,b.eqMid,b.eqHigh]),M.useEffect(()=>{const D=setInterval(()=>{x.isPlaying&&d.current&&k(I=>({...I,currentTime:d.current.currentTime-h.current.startTime})),b.isPlaying&&d.current&&E(I=>({...I,currentTime:d.current.currentTime-_.current.startTime}))},100);return()=>clearInterval(D)},[x.isPlaying,b.isPlaying]);const B=()=>{if(!g.current){qe.error("Inicie uma música primeiro!");return}const D=new MediaRecorder(g.current.stream);w.current=[],D.ondataavailable=I=>{I.data.size>0&&w.current.push(I.data)},D.onstop=async()=>{U(!0);const I=new Blob(w.current,{type:"audio/webm"}),V=`mix_${Date.now()}`;try{await er(V,I),await ma({id:V,title:`Mixagem ${new Date().toLocaleString()}`,artist:"ListenMusic Mixer",coverUrl:"https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop",audioUrl:`local://${V}`,source:"local",type:"audio",uploadedBy:"mixer",createdAt:Date.now()}),qe.success("Mixagem gravada e salva na biblioteca!")}catch(W){console.error("Save mix error:",W),qe.error("Erro ao salvar mixagem.")}finally{U(!1)}},D.start(),v.current=D,N(!0),qe.info("Gravação iniciada...")},Z=()=>{v.current&&j&&(v.current.stop(),N(!1))},S=D=>{const I=Math.floor(D/60),V=Math.floor(D%60);return`${I}:${V.toString().padStart(2,"0")}`};return f.jsxs("div",{className:"p-4 md:p-8 max-w-[1400px] mx-auto min-h-[calc(100vh-120px)] flex flex-col space-y-8",children:[f.jsxs("header",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4",children:[f.jsxs("div",{children:[f.jsxs("h1",{className:"text-3xl font-bold text-white tracking-tight flex items-center gap-3",children:[f.jsx(op,{className:"w-8 h-8 text-blue-500"}),"Studio de Mixagem"]}),f.jsx("p",{className:"text-zinc-500 font-medium",children:"Misture suas músicas favoritas e crie novos sets."})]}),f.jsx("div",{className:"flex gap-2",children:j?f.jsxs(Xe,{onClick:Z,className:"bg-red-600 hover:bg-red-700 text-white font-bold h-12 px-6 rounded-xl shadow-lg shadow-red-600/20 animate-pulse",children:[f.jsx("div",{className:"w-3 h-3 bg-white rounded-full mr-2"}),"Parar Gravação"]}):f.jsxs(Xe,{onClick:B,disabled:R,className:"bg-zinc-800 hover:bg-zinc-700 text-white font-bold h-12 px-6 rounded-xl border border-white/5",children:[f.jsx(A2,{className:"w-4 h-4 mr-2"}),R?"Salvando...":"Gravar Mixagem"]})})]}),f.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1",children:[f.jsxs("div",{className:Et("lg:col-span-5 bg-zinc-900/50 border rounded-[2rem] p-6 flex flex-col justify-between transition-all duration-500",x.isPlaying?"border-blue-500/30 shadow-[0_0_50px_-12px_rgba(59,130,246,0.2)]":"border-white/5"),children:[f.jsxs("div",{className:"space-y-6",children:[f.jsxs("div",{className:"flex justify-between items-start",children:[f.jsx("div",{className:"bg-blue-500/10 text-blue-500 font-black text-[10px] px-3 py-1 rounded-full border border-blue-500/20 tracking-widest uppercase",children:"Deck A"}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>l({open:!0,side:"A"}),className:"rounded-full bg-white/5 hover:bg-white/10",children:f.jsx(Bv,{className:"w-5 h-5 text-white"})})]}),x.song?f.jsxs("div",{className:"flex items-center gap-4",children:[f.jsx("div",{className:Et("w-24 h-24 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shrink-0 transition-transform duration-1000",x.isPlaying&&"animate-[spin_10s_linear_infinite]"),children:f.jsx("img",{src:x.song.coverUrl,alt:"",className:"w-full h-full object-cover"})}),f.jsxs("div",{className:"flex-1 min-w-0",children:[f.jsx("h3",{className:"text-xl font-bold text-white truncate",children:x.song.title}),f.jsx("p",{className:"text-zinc-500 truncate",children:x.song.artist}),f.jsxs("div",{className:"mt-2 font-mono text-xs text-blue-500 bg-blue-500/5 px-2 py-1 rounded inline-block",children:[S(x.currentTime)," / ",S(x.duration)]})]})]}):f.jsxs("div",{className:"py-12 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 opacity-50",children:[f.jsx(Lv,{className:"w-12 h-12 text-zinc-700"}),f.jsx("p",{className:"text-sm text-zinc-500",children:"Selecione uma música"})]}),f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex justify-between items-center",children:[f.jsx("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest",children:"Navegação"}),f.jsxs("span",{className:"text-[10px] font-mono text-blue-500/50",children:[S(x.currentTime)," / ",S(x.duration)]})]}),f.jsx(Wt,{value:[x.currentTime],min:0,max:x.duration||100,step:.1,onValueChange:([D])=>K("A",D),className:"cursor-pointer"})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[f.jsxs("div",{className:"space-y-3",children:[f.jsx("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest",children:"Velocidade (Pitch)"}),f.jsx(Wt,{value:[x.pitch],min:.5,max:1.5,step:.01,onValueChange:([D])=>k(I=>({...I,pitch:D}))})]}),f.jsxs("div",{className:"space-y-3",children:[f.jsx("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest",children:"Master Gain"}),f.jsx(Wt,{value:[x.volume],min:0,max:1.5,step:.01,onValueChange:([D])=>k(I=>({...I,volume:D}))})]})]}),f.jsxs("div",{className:"space-y-4 pt-2",children:[f.jsxs("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest flex items-center gap-2",children:[f.jsx(ac,{className:"w-3 h-3 text-blue-500"}),"Equalizador de Precisão (Deck A)"]}),f.jsxs("div",{className:"grid grid-cols-3 gap-6",children:[f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex justify-between items-center text-[8px] font-bold text-zinc-500",children:[f.jsxs("span",{children:[x.eqLow.toFixed(1),"dB"]}),f.jsx("span",{className:"text-blue-500",children:"LOW"})]}),f.jsx(Wt,{value:[x.eqLow],min:-40,max:12,step:.5,onValueChange:([D])=>k(I=>({...I,eqLow:D}))})]}),f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex justify-between items-center text-[8px] font-bold text-zinc-500",children:[f.jsxs("span",{children:[x.eqMid.toFixed(1),"dB"]}),f.jsx("span",{className:"text-blue-500",children:"MID"})]}),f.jsx(Wt,{value:[x.eqMid],min:-40,max:12,step:.5,onValueChange:([D])=>k(I=>({...I,eqMid:D}))})]}),f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex justify-between items-center text-[8px] font-bold text-zinc-500",children:[f.jsxs("span",{children:[x.eqHigh.toFixed(1),"dB"]}),f.jsx("span",{className:"text-blue-500",children:"HIGH"})]}),f.jsx(Wt,{value:[x.eqHigh],min:-40,max:12,step:.5,onValueChange:([D])=>k(I=>({...I,eqHigh:D}))})]})]})]})]}),f.jsxs("div",{className:"flex items-center gap-2 pt-8",children:[f.jsxs(Xe,{size:"lg",className:Et("flex-1 h-16 rounded-2xl font-black transition-all",x.isPlaying?"bg-zinc-800 text-white":"bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20"),onClick:()=>oe("A"),disabled:!x.song,children:[x.isPlaying?f.jsx(ss,{className:"w-6 h-6"}):f.jsx(Ji,{className:"w-6 h-6"}),f.jsx("span",{className:"ml-3 uppercase tracking-widest",children:x.isPlaying?"Pause":"Play"})]}),f.jsxs("div",{className:"w-16 h-16 shrink-0 flex flex-col items-center justify-center bg-zinc-900 rounded-2xl border border-white/5",children:[f.jsx("span",{className:"text-[10px] font-bold text-zinc-500 mb-1",children:"VOL"}),f.jsxs("span",{className:"text-xs font-bold text-blue-500",children:[Math.round(x.volume*100),"%"]})]})]})]}),f.jsxs("div",{className:"lg:col-span-2 flex flex-col items-center justify-center space-y-8 bg-zinc-900/30 rounded-[2rem] p-6 border border-white/5",children:[f.jsxs("div",{className:"flex-1 flex flex-row items-center justify-center gap-8 h-full",children:[f.jsxs("div",{className:"flex flex-col items-center gap-4 h-64",children:[f.jsx("span",{className:"text-[8px] font-bold text-blue-500 rotate-90 w-4 tracking-[0.2em]",children:"DECK A"}),f.jsx("div",{className:"h-full flex items-center",children:f.jsx(Wt,{orientation:"vertical",value:[x.volume],min:0,max:1,step:.01,onValueChange:([D])=>k(I=>({...I,volume:D})),className:"h-full"})})]}),f.jsxs("div",{className:"flex flex-col items-center gap-4 h-64",children:[f.jsx("span",{className:"text-[8px] font-bold text-purple-500 rotate-90 w-4 tracking-[0.2em]",children:"DECK B"}),f.jsx("div",{className:"h-full flex items-center",children:f.jsx(Wt,{orientation:"vertical",value:[b.volume],min:0,max:1,step:.01,onValueChange:([D])=>E(I=>({...I,volume:D})),className:"h-full"})})]})]}),f.jsxs("div",{className:"w-full space-y-3",children:[f.jsxs("div",{className:"flex justify-between text-[10px] font-black text-zinc-600 tracking-tighter",children:[f.jsx("span",{children:"LEFT"}),f.jsx("span",{children:"CROSSFADER"}),f.jsx("span",{children:"RIGHT"})]}),f.jsx(Wt,{value:[y],min:0,max:1,step:.01,onValueChange:([D])=>T(D)})]})]}),f.jsxs("div",{className:Et("lg:col-span-5 bg-zinc-900/50 border rounded-[2rem] p-6 flex flex-col justify-between transition-all duration-500",b.isPlaying?"border-purple-500/30 shadow-[0_0_50px_-12px_rgba(168,85,247,0.2)]":"border-white/5"),children:[f.jsxs("div",{className:"space-y-6",children:[f.jsxs("div",{className:"flex justify-between items-start",children:[f.jsx("div",{className:"bg-purple-500/10 text-purple-500 font-black text-[10px] px-3 py-1 rounded-full border border-purple-500/20 tracking-widest uppercase",children:"Deck B"}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>l({open:!0,side:"B"}),className:"rounded-full bg-white/5 hover:bg-white/10",children:f.jsx(Bv,{className:"w-5 h-5 text-white"})})]}),b.song?f.jsxs("div",{className:"flex items-center gap-4 flex-row-reverse text-right",children:[f.jsx("div",{className:Et("w-24 h-24 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shrink-0 transition-transform duration-1000",b.isPlaying&&"animate-[spin_10s_linear_infinite]"),children:f.jsx("img",{src:b.song.coverUrl,alt:"",className:"w-full h-full object-cover"})}),f.jsxs("div",{className:"flex-1 min-w-0",children:[f.jsx("h3",{className:"text-xl font-bold text-white truncate",children:b.song.title}),f.jsx("p",{className:"text-zinc-500 truncate",children:b.song.artist}),f.jsxs("div",{className:"mt-2 font-mono text-xs text-purple-500 bg-purple-500/5 px-2 py-1 rounded inline-block",children:[S(b.currentTime)," / ",S(b.duration)]})]})]}):f.jsxs("div",{className:"py-12 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 opacity-50",children:[f.jsx(Lv,{className:"w-12 h-12 text-zinc-700"}),f.jsx("p",{className:"text-sm text-zinc-500",children:"Selecione uma música"})]}),f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex justify-between items-center text-right",children:[f.jsxs("span",{className:"text-[10px] font-mono text-purple-500/50",children:[S(b.currentTime)," / ",S(b.duration)]}),f.jsx("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest",children:"Navegação"})]}),f.jsx(Wt,{value:[b.currentTime],min:0,max:b.duration||100,step:.1,onValueChange:([D])=>K("B",D),className:"cursor-pointer"})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[f.jsxs("div",{className:"space-y-3",children:[f.jsx("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest",children:"Velocidade (Pitch)"}),f.jsx(Wt,{value:[b.pitch],min:.5,max:1.5,step:.01,onValueChange:([D])=>E(I=>({...I,pitch:D}))})]}),f.jsxs("div",{className:"space-y-3 text-right",children:[f.jsx("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest",children:"Master Gain"}),f.jsx(Wt,{value:[b.volume],min:0,max:1.5,step:.01,onValueChange:([D])=>E(I=>({...I,volume:D}))})]})]}),f.jsxs("div",{className:"space-y-4 pt-2",children:[f.jsxs("label",{className:"text-[10px] font-bold text-zinc-600 uppercase tracking-widest flex flex-row-reverse items-center gap-2",children:[f.jsx(ac,{className:"w-3 h-3 text-purple-500"}),"Equalizador de Precisão (Deck B)"]}),f.jsxs("div",{className:"grid grid-cols-3 gap-6",children:[f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex justify-between items-center text-[8px] font-bold text-zinc-500",children:[f.jsx("span",{className:"text-purple-500",children:"LOW"}),f.jsxs("span",{children:[b.eqLow.toFixed(1),"dB"]})]}),f.jsx(Wt,{value:[b.eqLow],min:-40,max:12,step:.5,onValueChange:([D])=>E(I=>({...I,eqLow:D}))})]}),f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex justify-between items-center text-[8px] font-bold text-zinc-500",children:[f.jsx("span",{className:"text-purple-500",children:"MID"}),f.jsxs("span",{children:[b.eqMid.toFixed(1),"dB"]})]}),f.jsx(Wt,{value:[b.eqMid],min:-40,max:12,step:.5,onValueChange:([D])=>E(I=>({...I,eqMid:D}))})]}),f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex justify-between items-center text-[8px] font-bold text-zinc-500",children:[f.jsx("span",{className:"text-purple-500",children:"HIGH"}),f.jsxs("span",{children:[b.eqHigh.toFixed(1),"dB"]})]}),f.jsx(Wt,{value:[b.eqHigh],min:-40,max:12,step:.5,onValueChange:([D])=>E(I=>({...I,eqHigh:D}))})]})]})]})]}),f.jsxs("div",{className:"flex items-center gap-2 pt-8",children:[f.jsxs("div",{className:"w-16 h-16 shrink-0 flex flex-col items-center justify-center bg-zinc-900 rounded-2xl border border-white/5",children:[f.jsx("span",{className:"text-[10px] font-bold text-zinc-500 mb-1",children:"VOL"}),f.jsxs("span",{className:"text-xs font-bold text-purple-500",children:[Math.round(b.volume*100),"%"]})]}),f.jsxs(Xe,{size:"lg",className:Et("flex-1 h-16 rounded-2xl font-black transition-all",b.isPlaying?"bg-zinc-800 text-white":"bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/20"),onClick:()=>oe("B"),disabled:!b.song,children:[b.isPlaying?f.jsx(ss,{className:"w-6 h-6"}):f.jsx(Ji,{className:"w-6 h-6"}),f.jsx("span",{className:"ml-3 uppercase tracking-widest",children:b.isPlaying?"Pause":"Play"})]})]})]})]}),f.jsx(gs,{children:c.open&&f.jsx("div",{className:"fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4",children:f.jsxs(Sn.div,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.9,opacity:0},className:"bg-zinc-900 border border-white/10 rounded-[2rem] w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden shadow-2xl",children:[f.jsxs("div",{className:"p-6 border-b border-white/5 flex items-center justify-between",children:[f.jsxs("div",{children:[f.jsxs("h2",{className:"text-xl font-bold text-white",children:["Selecionar para Deck ",c.side]}),f.jsx("p",{className:"text-xs text-zinc-500",children:"Apenas arquivos locais suportados para mixagem"})]}),f.jsx(Xe,{variant:"ghost",size:"icon",onClick:()=>l({open:!1,side:"A"}),children:f.jsx(Ti,{className:"w-5 h-5"})})]}),f.jsx("div",{className:"overflow-y-auto p-4 flex-1 space-y-2",children:i?f.jsxs("div",{className:"flex flex-col items-center justify-center py-20 text-zinc-500",children:[f.jsx(aa,{className:"w-8 h-8 animate-spin mb-4"}),f.jsx("p",{children:"Buscando sua biblioteca..."})]}):n.length===0?f.jsxs("div",{className:"text-center py-20 text-zinc-500",children:[f.jsx(Mn,{className:"w-12 h-12 mx-auto mb-4 opacity-20"}),f.jsx("p",{children:"Nenhuma música local encontrada."}),f.jsx("p",{className:"text-xs mt-2",children:"Faça upload de arquivos MP3 primeiro."})]}):n.map(D=>f.jsxs("button",{onClick:()=>P(D,c.side),className:"w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors text-left group",children:[f.jsx("div",{className:"w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10",children:f.jsx("img",{src:D.coverUrl,className:"w-full h-full object-cover"})}),f.jsxs("div",{className:"flex-1 min-w-0",children:[f.jsx("h4",{className:"text-white font-bold truncate group-hover:text-blue-400 transition-colors",children:D.title}),f.jsx("p",{className:"text-xs text-zinc-500 truncate",children:D.artist})]}),f.jsx("div",{className:"opacity-0 group-hover:opacity-100 transition-opacity",children:f.jsx("div",{className:"bg-blue-500/20 text-blue-400 text-[10px] font-black px-2 py-1 rounded",children:"CARREGAR"})})]},D.id))})]})})})]})}var iA=Cy();const Mt=hs(iA);function or(n,r,i,s){function c(l){return l instanceof i?l:new i(function(d){d(l)})}return new(i||(i=Promise))(function(l,d){function p(w){try{v(s.next(w))}catch(h){d(h)}}function g(w){try{v(s.throw(w))}catch(h){d(h)}}function v(w){w.done?l(w.value):c(w.value).then(p,g)}v((s=s.apply(n,r||[])).next())})}const rA=new Map([["1km","application/vnd.1000minds.decision-model+xml"],["3dml","text/vnd.in3d.3dml"],["3ds","image/x-3ds"],["3g2","video/3gpp2"],["3gp","video/3gp"],["3gpp","video/3gpp"],["3mf","model/3mf"],["7z","application/x-7z-compressed"],["7zip","application/x-7z-compressed"],["123","application/vnd.lotus-1-2-3"],["aab","application/x-authorware-bin"],["aac","audio/x-acc"],["aam","application/x-authorware-map"],["aas","application/x-authorware-seg"],["abw","application/x-abiword"],["ac","application/vnd.nokia.n-gage.ac+xml"],["ac3","audio/ac3"],["acc","application/vnd.americandynamics.acc"],["ace","application/x-ace-compressed"],["acu","application/vnd.acucobol"],["acutc","application/vnd.acucorp"],["adp","audio/adpcm"],["aep","application/vnd.audiograph"],["afm","application/x-font-type1"],["afp","application/vnd.ibm.modcap"],["ahead","application/vnd.ahead.space"],["ai","application/pdf"],["aif","audio/x-aiff"],["aifc","audio/x-aiff"],["aiff","audio/x-aiff"],["air","application/vnd.adobe.air-application-installer-package+zip"],["ait","application/vnd.dvb.ait"],["ami","application/vnd.amiga.ami"],["amr","audio/amr"],["apk","application/vnd.android.package-archive"],["apng","image/apng"],["appcache","text/cache-manifest"],["application","application/x-ms-application"],["apr","application/vnd.lotus-approach"],["arc","application/x-freearc"],["arj","application/x-arj"],["asc","application/pgp-signature"],["asf","video/x-ms-asf"],["asm","text/x-asm"],["aso","application/vnd.accpac.simply.aso"],["asx","video/x-ms-asf"],["atc","application/vnd.acucorp"],["atom","application/atom+xml"],["atomcat","application/atomcat+xml"],["atomdeleted","application/atomdeleted+xml"],["atomsvc","application/atomsvc+xml"],["atx","application/vnd.antix.game-component"],["au","audio/x-au"],["avi","video/x-msvideo"],["avif","image/avif"],["aw","application/applixware"],["azf","application/vnd.airzip.filesecure.azf"],["azs","application/vnd.airzip.filesecure.azs"],["azv","image/vnd.airzip.accelerator.azv"],["azw","application/vnd.amazon.ebook"],["b16","image/vnd.pco.b16"],["bat","application/x-msdownload"],["bcpio","application/x-bcpio"],["bdf","application/x-font-bdf"],["bdm","application/vnd.syncml.dm+wbxml"],["bdoc","application/x-bdoc"],["bed","application/vnd.realvnc.bed"],["bh2","application/vnd.fujitsu.oasysprs"],["bin","application/octet-stream"],["blb","application/x-blorb"],["blorb","application/x-blorb"],["bmi","application/vnd.bmi"],["bmml","application/vnd.balsamiq.bmml+xml"],["bmp","image/bmp"],["book","application/vnd.framemaker"],["box","application/vnd.previewsystems.box"],["boz","application/x-bzip2"],["bpk","application/octet-stream"],["bpmn","application/octet-stream"],["bsp","model/vnd.valve.source.compiled-map"],["btif","image/prs.btif"],["buffer","application/octet-stream"],["bz","application/x-bzip"],["bz2","application/x-bzip2"],["c","text/x-c"],["c4d","application/vnd.clonk.c4group"],["c4f","application/vnd.clonk.c4group"],["c4g","application/vnd.clonk.c4group"],["c4p","application/vnd.clonk.c4group"],["c4u","application/vnd.clonk.c4group"],["c11amc","application/vnd.cluetrust.cartomobile-config"],["c11amz","application/vnd.cluetrust.cartomobile-config-pkg"],["cab","application/vnd.ms-cab-compressed"],["caf","audio/x-caf"],["cap","application/vnd.tcpdump.pcap"],["car","application/vnd.curl.car"],["cat","application/vnd.ms-pki.seccat"],["cb7","application/x-cbr"],["cba","application/x-cbr"],["cbr","application/x-cbr"],["cbt","application/x-cbr"],["cbz","application/x-cbr"],["cc","text/x-c"],["cco","application/x-cocoa"],["cct","application/x-director"],["ccxml","application/ccxml+xml"],["cdbcmsg","application/vnd.contact.cmsg"],["cda","application/x-cdf"],["cdf","application/x-netcdf"],["cdfx","application/cdfx+xml"],["cdkey","application/vnd.mediastation.cdkey"],["cdmia","application/cdmi-capability"],["cdmic","application/cdmi-container"],["cdmid","application/cdmi-domain"],["cdmio","application/cdmi-object"],["cdmiq","application/cdmi-queue"],["cdr","application/cdr"],["cdx","chemical/x-cdx"],["cdxml","application/vnd.chemdraw+xml"],["cdy","application/vnd.cinderella"],["cer","application/pkix-cert"],["cfs","application/x-cfs-compressed"],["cgm","image/cgm"],["chat","application/x-chat"],["chm","application/vnd.ms-htmlhelp"],["chrt","application/vnd.kde.kchart"],["cif","chemical/x-cif"],["cii","application/vnd.anser-web-certificate-issue-initiation"],["cil","application/vnd.ms-artgalry"],["cjs","application/node"],["cla","application/vnd.claymore"],["class","application/octet-stream"],["clkk","application/vnd.crick.clicker.keyboard"],["clkp","application/vnd.crick.clicker.palette"],["clkt","application/vnd.crick.clicker.template"],["clkw","application/vnd.crick.clicker.wordbank"],["clkx","application/vnd.crick.clicker"],["clp","application/x-msclip"],["cmc","application/vnd.cosmocaller"],["cmdf","chemical/x-cmdf"],["cml","chemical/x-cml"],["cmp","application/vnd.yellowriver-custom-menu"],["cmx","image/x-cmx"],["cod","application/vnd.rim.cod"],["coffee","text/coffeescript"],["com","application/x-msdownload"],["conf","text/plain"],["cpio","application/x-cpio"],["cpp","text/x-c"],["cpt","application/mac-compactpro"],["crd","application/x-mscardfile"],["crl","application/pkix-crl"],["crt","application/x-x509-ca-cert"],["crx","application/x-chrome-extension"],["cryptonote","application/vnd.rig.cryptonote"],["csh","application/x-csh"],["csl","application/vnd.citationstyles.style+xml"],["csml","chemical/x-csml"],["csp","application/vnd.commonspace"],["csr","application/octet-stream"],["css","text/css"],["cst","application/x-director"],["csv","text/csv"],["cu","application/cu-seeme"],["curl","text/vnd.curl"],["cww","application/prs.cww"],["cxt","application/x-director"],["cxx","text/x-c"],["dae","model/vnd.collada+xml"],["daf","application/vnd.mobius.daf"],["dart","application/vnd.dart"],["dataless","application/vnd.fdsn.seed"],["davmount","application/davmount+xml"],["dbf","application/vnd.dbf"],["dbk","application/docbook+xml"],["dcr","application/x-director"],["dcurl","text/vnd.curl.dcurl"],["dd2","application/vnd.oma.dd2+xml"],["ddd","application/vnd.fujixerox.ddd"],["ddf","application/vnd.syncml.dmddf+xml"],["dds","image/vnd.ms-dds"],["deb","application/x-debian-package"],["def","text/plain"],["deploy","application/octet-stream"],["der","application/x-x509-ca-cert"],["dfac","application/vnd.dreamfactory"],["dgc","application/x-dgc-compressed"],["dic","text/x-c"],["dir","application/x-director"],["dis","application/vnd.mobius.dis"],["disposition-notification","message/disposition-notification"],["dist","application/octet-stream"],["distz","application/octet-stream"],["djv","image/vnd.djvu"],["djvu","image/vnd.djvu"],["dll","application/octet-stream"],["dmg","application/x-apple-diskimage"],["dmn","application/octet-stream"],["dmp","application/vnd.tcpdump.pcap"],["dms","application/octet-stream"],["dna","application/vnd.dna"],["doc","application/msword"],["docm","application/vnd.ms-word.template.macroEnabled.12"],["docx","application/vnd.openxmlformats-officedocument.wordprocessingml.document"],["dot","application/msword"],["dotm","application/vnd.ms-word.template.macroEnabled.12"],["dotx","application/vnd.openxmlformats-officedocument.wordprocessingml.template"],["dp","application/vnd.osgi.dp"],["dpg","application/vnd.dpgraph"],["dra","audio/vnd.dra"],["drle","image/dicom-rle"],["dsc","text/prs.lines.tag"],["dssc","application/dssc+der"],["dtb","application/x-dtbook+xml"],["dtd","application/xml-dtd"],["dts","audio/vnd.dts"],["dtshd","audio/vnd.dts.hd"],["dump","application/octet-stream"],["dvb","video/vnd.dvb.file"],["dvi","application/x-dvi"],["dwd","application/atsc-dwd+xml"],["dwf","model/vnd.dwf"],["dwg","image/vnd.dwg"],["dxf","image/vnd.dxf"],["dxp","application/vnd.spotfire.dxp"],["dxr","application/x-director"],["ear","application/java-archive"],["ecelp4800","audio/vnd.nuera.ecelp4800"],["ecelp7470","audio/vnd.nuera.ecelp7470"],["ecelp9600","audio/vnd.nuera.ecelp9600"],["ecma","application/ecmascript"],["edm","application/vnd.novadigm.edm"],["edx","application/vnd.novadigm.edx"],["efif","application/vnd.picsel"],["ei6","application/vnd.pg.osasli"],["elc","application/octet-stream"],["emf","image/emf"],["eml","message/rfc822"],["emma","application/emma+xml"],["emotionml","application/emotionml+xml"],["emz","application/x-msmetafile"],["eol","audio/vnd.digital-winds"],["eot","application/vnd.ms-fontobject"],["eps","application/postscript"],["epub","application/epub+zip"],["es","application/ecmascript"],["es3","application/vnd.eszigno3+xml"],["esa","application/vnd.osgi.subsystem"],["esf","application/vnd.epson.esf"],["et3","application/vnd.eszigno3+xml"],["etx","text/x-setext"],["eva","application/x-eva"],["evy","application/x-envoy"],["exe","application/octet-stream"],["exi","application/exi"],["exp","application/express"],["exr","image/aces"],["ext","application/vnd.novadigm.ext"],["ez","application/andrew-inset"],["ez2","application/vnd.ezpix-album"],["ez3","application/vnd.ezpix-package"],["f","text/x-fortran"],["f4v","video/mp4"],["f77","text/x-fortran"],["f90","text/x-fortran"],["fbs","image/vnd.fastbidsheet"],["fcdt","application/vnd.adobe.formscentral.fcdt"],["fcs","application/vnd.isac.fcs"],["fdf","application/vnd.fdf"],["fdt","application/fdt+xml"],["fe_launch","application/vnd.denovo.fcselayout-link"],["fg5","application/vnd.fujitsu.oasysgp"],["fgd","application/x-director"],["fh","image/x-freehand"],["fh4","image/x-freehand"],["fh5","image/x-freehand"],["fh7","image/x-freehand"],["fhc","image/x-freehand"],["fig","application/x-xfig"],["fits","image/fits"],["flac","audio/x-flac"],["fli","video/x-fli"],["flo","application/vnd.micrografx.flo"],["flv","video/x-flv"],["flw","application/vnd.kde.kivio"],["flx","text/vnd.fmi.flexstor"],["fly","text/vnd.fly"],["fm","application/vnd.framemaker"],["fnc","application/vnd.frogans.fnc"],["fo","application/vnd.software602.filler.form+xml"],["for","text/x-fortran"],["fpx","image/vnd.fpx"],["frame","application/vnd.framemaker"],["fsc","application/vnd.fsc.weblaunch"],["fst","image/vnd.fst"],["ftc","application/vnd.fluxtime.clip"],["fti","application/vnd.anser-web-funds-transfer-initiation"],["fvt","video/vnd.fvt"],["fxp","application/vnd.adobe.fxp"],["fxpl","application/vnd.adobe.fxp"],["fzs","application/vnd.fuzzysheet"],["g2w","application/vnd.geoplan"],["g3","image/g3fax"],["g3w","application/vnd.geospace"],["gac","application/vnd.groove-account"],["gam","application/x-tads"],["gbr","application/rpki-ghostbusters"],["gca","application/x-gca-compressed"],["gdl","model/vnd.gdl"],["gdoc","application/vnd.google-apps.document"],["geo","application/vnd.dynageo"],["geojson","application/geo+json"],["gex","application/vnd.geometry-explorer"],["ggb","application/vnd.geogebra.file"],["ggt","application/vnd.geogebra.tool"],["ghf","application/vnd.groove-help"],["gif","image/gif"],["gim","application/vnd.groove-identity-message"],["glb","model/gltf-binary"],["gltf","model/gltf+json"],["gml","application/gml+xml"],["gmx","application/vnd.gmx"],["gnumeric","application/x-gnumeric"],["gpg","application/gpg-keys"],["gph","application/vnd.flographit"],["gpx","application/gpx+xml"],["gqf","application/vnd.grafeq"],["gqs","application/vnd.grafeq"],["gram","application/srgs"],["gramps","application/x-gramps-xml"],["gre","application/vnd.geometry-explorer"],["grv","application/vnd.groove-injector"],["grxml","application/srgs+xml"],["gsf","application/x-font-ghostscript"],["gsheet","application/vnd.google-apps.spreadsheet"],["gslides","application/vnd.google-apps.presentation"],["gtar","application/x-gtar"],["gtm","application/vnd.groove-tool-message"],["gtw","model/vnd.gtw"],["gv","text/vnd.graphviz"],["gxf","application/gxf"],["gxt","application/vnd.geonext"],["gz","application/gzip"],["gzip","application/gzip"],["h","text/x-c"],["h261","video/h261"],["h263","video/h263"],["h264","video/h264"],["hal","application/vnd.hal+xml"],["hbci","application/vnd.hbci"],["hbs","text/x-handlebars-template"],["hdd","application/x-virtualbox-hdd"],["hdf","application/x-hdf"],["heic","image/heic"],["heics","image/heic-sequence"],["heif","image/heif"],["heifs","image/heif-sequence"],["hej2","image/hej2k"],["held","application/atsc-held+xml"],["hh","text/x-c"],["hjson","application/hjson"],["hlp","application/winhlp"],["hpgl","application/vnd.hp-hpgl"],["hpid","application/vnd.hp-hpid"],["hps","application/vnd.hp-hps"],["hqx","application/mac-binhex40"],["hsj2","image/hsj2"],["htc","text/x-component"],["htke","application/vnd.kenameaapp"],["htm","text/html"],["html","text/html"],["hvd","application/vnd.yamaha.hv-dic"],["hvp","application/vnd.yamaha.hv-voice"],["hvs","application/vnd.yamaha.hv-script"],["i2g","application/vnd.intergeo"],["icc","application/vnd.iccprofile"],["ice","x-conference/x-cooltalk"],["icm","application/vnd.iccprofile"],["ico","image/x-icon"],["ics","text/calendar"],["ief","image/ief"],["ifb","text/calendar"],["ifm","application/vnd.shana.informed.formdata"],["iges","model/iges"],["igl","application/vnd.igloader"],["igm","application/vnd.insors.igm"],["igs","model/iges"],["igx","application/vnd.micrografx.igx"],["iif","application/vnd.shana.informed.interchange"],["img","application/octet-stream"],["imp","application/vnd.accpac.simply.imp"],["ims","application/vnd.ms-ims"],["in","text/plain"],["ini","text/plain"],["ink","application/inkml+xml"],["inkml","application/inkml+xml"],["install","application/x-install-instructions"],["iota","application/vnd.astraea-software.iota"],["ipfix","application/ipfix"],["ipk","application/vnd.shana.informed.package"],["irm","application/vnd.ibm.rights-management"],["irp","application/vnd.irepository.package+xml"],["iso","application/x-iso9660-image"],["itp","application/vnd.shana.informed.formtemplate"],["its","application/its+xml"],["ivp","application/vnd.immervision-ivp"],["ivu","application/vnd.immervision-ivu"],["jad","text/vnd.sun.j2me.app-descriptor"],["jade","text/jade"],["jam","application/vnd.jam"],["jar","application/java-archive"],["jardiff","application/x-java-archive-diff"],["java","text/x-java-source"],["jhc","image/jphc"],["jisp","application/vnd.jisp"],["jls","image/jls"],["jlt","application/vnd.hp-jlyt"],["jng","image/x-jng"],["jnlp","application/x-java-jnlp-file"],["joda","application/vnd.joost.joda-archive"],["jp2","image/jp2"],["jpe","image/jpeg"],["jpeg","image/jpeg"],["jpf","image/jpx"],["jpg","image/jpeg"],["jpg2","image/jp2"],["jpgm","video/jpm"],["jpgv","video/jpeg"],["jph","image/jph"],["jpm","video/jpm"],["jpx","image/jpx"],["js","application/javascript"],["json","application/json"],["json5","application/json5"],["jsonld","application/ld+json"],["jsonl","application/jsonl"],["jsonml","application/jsonml+json"],["jsx","text/jsx"],["jxr","image/jxr"],["jxra","image/jxra"],["jxrs","image/jxrs"],["jxs","image/jxs"],["jxsc","image/jxsc"],["jxsi","image/jxsi"],["jxss","image/jxss"],["kar","audio/midi"],["karbon","application/vnd.kde.karbon"],["kdb","application/octet-stream"],["kdbx","application/x-keepass2"],["key","application/x-iwork-keynote-sffkey"],["kfo","application/vnd.kde.kformula"],["kia","application/vnd.kidspiration"],["kml","application/vnd.google-earth.kml+xml"],["kmz","application/vnd.google-earth.kmz"],["kne","application/vnd.kinar"],["knp","application/vnd.kinar"],["kon","application/vnd.kde.kontour"],["kpr","application/vnd.kde.kpresenter"],["kpt","application/vnd.kde.kpresenter"],["kpxx","application/vnd.ds-keypoint"],["ksp","application/vnd.kde.kspread"],["ktr","application/vnd.kahootz"],["ktx","image/ktx"],["ktx2","image/ktx2"],["ktz","application/vnd.kahootz"],["kwd","application/vnd.kde.kword"],["kwt","application/vnd.kde.kword"],["lasxml","application/vnd.las.las+xml"],["latex","application/x-latex"],["lbd","application/vnd.llamagraphics.life-balance.desktop"],["lbe","application/vnd.llamagraphics.life-balance.exchange+xml"],["les","application/vnd.hhe.lesson-player"],["less","text/less"],["lgr","application/lgr+xml"],["lha","application/octet-stream"],["link66","application/vnd.route66.link66+xml"],["list","text/plain"],["list3820","application/vnd.ibm.modcap"],["listafp","application/vnd.ibm.modcap"],["litcoffee","text/coffeescript"],["lnk","application/x-ms-shortcut"],["log","text/plain"],["lostxml","application/lost+xml"],["lrf","application/octet-stream"],["lrm","application/vnd.ms-lrm"],["ltf","application/vnd.frogans.ltf"],["lua","text/x-lua"],["luac","application/x-lua-bytecode"],["lvp","audio/vnd.lucent.voice"],["lwp","application/vnd.lotus-wordpro"],["lzh","application/octet-stream"],["m1v","video/mpeg"],["m2a","audio/mpeg"],["m2v","video/mpeg"],["m3a","audio/mpeg"],["m3u","text/plain"],["m3u8","application/vnd.apple.mpegurl"],["m4a","audio/x-m4a"],["m4p","application/mp4"],["m4s","video/iso.segment"],["m4u","application/vnd.mpegurl"],["m4v","video/x-m4v"],["m13","application/x-msmediaview"],["m14","application/x-msmediaview"],["m21","application/mp21"],["ma","application/mathematica"],["mads","application/mads+xml"],["maei","application/mmt-aei+xml"],["mag","application/vnd.ecowin.chart"],["maker","application/vnd.framemaker"],["man","text/troff"],["manifest","text/cache-manifest"],["map","application/json"],["mar","application/octet-stream"],["markdown","text/markdown"],["mathml","application/mathml+xml"],["mb","application/mathematica"],["mbk","application/vnd.mobius.mbk"],["mbox","application/mbox"],["mc1","application/vnd.medcalcdata"],["mcd","application/vnd.mcd"],["mcurl","text/vnd.curl.mcurl"],["md","text/markdown"],["mdb","application/x-msaccess"],["mdi","image/vnd.ms-modi"],["mdx","text/mdx"],["me","text/troff"],["mesh","model/mesh"],["meta4","application/metalink4+xml"],["metalink","application/metalink+xml"],["mets","application/mets+xml"],["mfm","application/vnd.mfmp"],["mft","application/rpki-manifest"],["mgp","application/vnd.osgeo.mapguide.package"],["mgz","application/vnd.proteus.magazine"],["mid","audio/midi"],["midi","audio/midi"],["mie","application/x-mie"],["mif","application/vnd.mif"],["mime","message/rfc822"],["mj2","video/mj2"],["mjp2","video/mj2"],["mjs","application/javascript"],["mk3d","video/x-matroska"],["mka","audio/x-matroska"],["mkd","text/x-markdown"],["mks","video/x-matroska"],["mkv","video/x-matroska"],["mlp","application/vnd.dolby.mlp"],["mmd","application/vnd.chipnuts.karaoke-mmd"],["mmf","application/vnd.smaf"],["mml","text/mathml"],["mmr","image/vnd.fujixerox.edmics-mmr"],["mng","video/x-mng"],["mny","application/x-msmoney"],["mobi","application/x-mobipocket-ebook"],["mods","application/mods+xml"],["mov","video/quicktime"],["movie","video/x-sgi-movie"],["mp2","audio/mpeg"],["mp2a","audio/mpeg"],["mp3","audio/mpeg"],["mp4","video/mp4"],["mp4a","audio/mp4"],["mp4s","application/mp4"],["mp4v","video/mp4"],["mp21","application/mp21"],["mpc","application/vnd.mophun.certificate"],["mpd","application/dash+xml"],["mpe","video/mpeg"],["mpeg","video/mpeg"],["mpg","video/mpeg"],["mpg4","video/mp4"],["mpga","audio/mpeg"],["mpkg","application/vnd.apple.installer+xml"],["mpm","application/vnd.blueice.multipass"],["mpn","application/vnd.mophun.application"],["mpp","application/vnd.ms-project"],["mpt","application/vnd.ms-project"],["mpy","application/vnd.ibm.minipay"],["mqy","application/vnd.mobius.mqy"],["mrc","application/marc"],["mrcx","application/marcxml+xml"],["ms","text/troff"],["mscml","application/mediaservercontrol+xml"],["mseed","application/vnd.fdsn.mseed"],["mseq","application/vnd.mseq"],["msf","application/vnd.epson.msf"],["msg","application/vnd.ms-outlook"],["msh","model/mesh"],["msi","application/x-msdownload"],["msl","application/vnd.mobius.msl"],["msm","application/octet-stream"],["msp","application/octet-stream"],["msty","application/vnd.muvee.style"],["mtl","model/mtl"],["mts","model/vnd.mts"],["mus","application/vnd.musician"],["musd","application/mmt-usd+xml"],["musicxml","application/vnd.recordare.musicxml+xml"],["mvb","application/x-msmediaview"],["mvt","application/vnd.mapbox-vector-tile"],["mwf","application/vnd.mfer"],["mxf","application/mxf"],["mxl","application/vnd.recordare.musicxml"],["mxmf","audio/mobile-xmf"],["mxml","application/xv+xml"],["mxs","application/vnd.triscape.mxs"],["mxu","video/vnd.mpegurl"],["n-gage","application/vnd.nokia.n-gage.symbian.install"],["n3","text/n3"],["nb","application/mathematica"],["nbp","application/vnd.wolfram.player"],["nc","application/x-netcdf"],["ncx","application/x-dtbncx+xml"],["nfo","text/x-nfo"],["ngdat","application/vnd.nokia.n-gage.data"],["nitf","application/vnd.nitf"],["nlu","application/vnd.neurolanguage.nlu"],["nml","application/vnd.enliven"],["nnd","application/vnd.noblenet-directory"],["nns","application/vnd.noblenet-sealer"],["nnw","application/vnd.noblenet-web"],["npx","image/vnd.net-fpx"],["nq","application/n-quads"],["nsc","application/x-conference"],["nsf","application/vnd.lotus-notes"],["nt","application/n-triples"],["ntf","application/vnd.nitf"],["numbers","application/x-iwork-numbers-sffnumbers"],["nzb","application/x-nzb"],["oa2","application/vnd.fujitsu.oasys2"],["oa3","application/vnd.fujitsu.oasys3"],["oas","application/vnd.fujitsu.oasys"],["obd","application/x-msbinder"],["obgx","application/vnd.openblox.game+xml"],["obj","model/obj"],["oda","application/oda"],["odb","application/vnd.oasis.opendocument.database"],["odc","application/vnd.oasis.opendocument.chart"],["odf","application/vnd.oasis.opendocument.formula"],["odft","application/vnd.oasis.opendocument.formula-template"],["odg","application/vnd.oasis.opendocument.graphics"],["odi","application/vnd.oasis.opendocument.image"],["odm","application/vnd.oasis.opendocument.text-master"],["odp","application/vnd.oasis.opendocument.presentation"],["ods","application/vnd.oasis.opendocument.spreadsheet"],["odt","application/vnd.oasis.opendocument.text"],["oga","audio/ogg"],["ogex","model/vnd.opengex"],["ogg","audio/ogg"],["ogv","video/ogg"],["ogx","application/ogg"],["omdoc","application/omdoc+xml"],["onepkg","application/onenote"],["onetmp","application/onenote"],["onetoc","application/onenote"],["onetoc2","application/onenote"],["opf","application/oebps-package+xml"],["opml","text/x-opml"],["oprc","application/vnd.palm"],["opus","audio/ogg"],["org","text/x-org"],["osf","application/vnd.yamaha.openscoreformat"],["osfpvg","application/vnd.yamaha.openscoreformat.osfpvg+xml"],["osm","application/vnd.openstreetmap.data+xml"],["otc","application/vnd.oasis.opendocument.chart-template"],["otf","font/otf"],["otg","application/vnd.oasis.opendocument.graphics-template"],["oth","application/vnd.oasis.opendocument.text-web"],["oti","application/vnd.oasis.opendocument.image-template"],["otp","application/vnd.oasis.opendocument.presentation-template"],["ots","application/vnd.oasis.opendocument.spreadsheet-template"],["ott","application/vnd.oasis.opendocument.text-template"],["ova","application/x-virtualbox-ova"],["ovf","application/x-virtualbox-ovf"],["owl","application/rdf+xml"],["oxps","application/oxps"],["oxt","application/vnd.openofficeorg.extension"],["p","text/x-pascal"],["p7a","application/x-pkcs7-signature"],["p7b","application/x-pkcs7-certificates"],["p7c","application/pkcs7-mime"],["p7m","application/pkcs7-mime"],["p7r","application/x-pkcs7-certreqresp"],["p7s","application/pkcs7-signature"],["p8","application/pkcs8"],["p10","application/x-pkcs10"],["p12","application/x-pkcs12"],["pac","application/x-ns-proxy-autoconfig"],["pages","application/x-iwork-pages-sffpages"],["pas","text/x-pascal"],["paw","application/vnd.pawaafile"],["pbd","application/vnd.powerbuilder6"],["pbm","image/x-portable-bitmap"],["pcap","application/vnd.tcpdump.pcap"],["pcf","application/x-font-pcf"],["pcl","application/vnd.hp-pcl"],["pclxl","application/vnd.hp-pclxl"],["pct","image/x-pict"],["pcurl","application/vnd.curl.pcurl"],["pcx","image/x-pcx"],["pdb","application/x-pilot"],["pde","text/x-processing"],["pdf","application/pdf"],["pem","application/x-x509-user-cert"],["pfa","application/x-font-type1"],["pfb","application/x-font-type1"],["pfm","application/x-font-type1"],["pfr","application/font-tdpfr"],["pfx","application/x-pkcs12"],["pgm","image/x-portable-graymap"],["pgn","application/x-chess-pgn"],["pgp","application/pgp"],["php","application/x-httpd-php"],["php3","application/x-httpd-php"],["php4","application/x-httpd-php"],["phps","application/x-httpd-php-source"],["phtml","application/x-httpd-php"],["pic","image/x-pict"],["pkg","application/octet-stream"],["pki","application/pkixcmp"],["pkipath","application/pkix-pkipath"],["pkpass","application/vnd.apple.pkpass"],["pl","application/x-perl"],["plb","application/vnd.3gpp.pic-bw-large"],["plc","application/vnd.mobius.plc"],["plf","application/vnd.pocketlearn"],["pls","application/pls+xml"],["pm","application/x-perl"],["pml","application/vnd.ctc-posml"],["png","image/png"],["pnm","image/x-portable-anymap"],["portpkg","application/vnd.macports.portpkg"],["pot","application/vnd.ms-powerpoint"],["potm","application/vnd.ms-powerpoint.presentation.macroEnabled.12"],["potx","application/vnd.openxmlformats-officedocument.presentationml.template"],["ppa","application/vnd.ms-powerpoint"],["ppam","application/vnd.ms-powerpoint.addin.macroEnabled.12"],["ppd","application/vnd.cups-ppd"],["ppm","image/x-portable-pixmap"],["pps","application/vnd.ms-powerpoint"],["ppsm","application/vnd.ms-powerpoint.slideshow.macroEnabled.12"],["ppsx","application/vnd.openxmlformats-officedocument.presentationml.slideshow"],["ppt","application/powerpoint"],["pptm","application/vnd.ms-powerpoint.presentation.macroEnabled.12"],["pptx","application/vnd.openxmlformats-officedocument.presentationml.presentation"],["pqa","application/vnd.palm"],["prc","application/x-pilot"],["pre","application/vnd.lotus-freelance"],["prf","application/pics-rules"],["provx","application/provenance+xml"],["ps","application/postscript"],["psb","application/vnd.3gpp.pic-bw-small"],["psd","application/x-photoshop"],["psf","application/x-font-linux-psf"],["pskcxml","application/pskc+xml"],["pti","image/prs.pti"],["ptid","application/vnd.pvi.ptid1"],["pub","application/x-mspublisher"],["pvb","application/vnd.3gpp.pic-bw-var"],["pwn","application/vnd.3m.post-it-notes"],["pya","audio/vnd.ms-playready.media.pya"],["pyv","video/vnd.ms-playready.media.pyv"],["qam","application/vnd.epson.quickanime"],["qbo","application/vnd.intu.qbo"],["qfx","application/vnd.intu.qfx"],["qps","application/vnd.publishare-delta-tree"],["qt","video/quicktime"],["qwd","application/vnd.quark.quarkxpress"],["qwt","application/vnd.quark.quarkxpress"],["qxb","application/vnd.quark.quarkxpress"],["qxd","application/vnd.quark.quarkxpress"],["qxl","application/vnd.quark.quarkxpress"],["qxt","application/vnd.quark.quarkxpress"],["ra","audio/x-realaudio"],["ram","audio/x-pn-realaudio"],["raml","application/raml+yaml"],["rapd","application/route-apd+xml"],["rar","application/x-rar"],["ras","image/x-cmu-raster"],["rcprofile","application/vnd.ipunplugged.rcprofile"],["rdf","application/rdf+xml"],["rdz","application/vnd.data-vision.rdz"],["relo","application/p2p-overlay+xml"],["rep","application/vnd.businessobjects"],["res","application/x-dtbresource+xml"],["rgb","image/x-rgb"],["rif","application/reginfo+xml"],["rip","audio/vnd.rip"],["ris","application/x-research-info-systems"],["rl","application/resource-lists+xml"],["rlc","image/vnd.fujixerox.edmics-rlc"],["rld","application/resource-lists-diff+xml"],["rm","audio/x-pn-realaudio"],["rmi","audio/midi"],["rmp","audio/x-pn-realaudio-plugin"],["rms","application/vnd.jcp.javame.midlet-rms"],["rmvb","application/vnd.rn-realmedia-vbr"],["rnc","application/relax-ng-compact-syntax"],["rng","application/xml"],["roa","application/rpki-roa"],["roff","text/troff"],["rp9","application/vnd.cloanto.rp9"],["rpm","audio/x-pn-realaudio-plugin"],["rpss","application/vnd.nokia.radio-presets"],["rpst","application/vnd.nokia.radio-preset"],["rq","application/sparql-query"],["rs","application/rls-services+xml"],["rsa","application/x-pkcs7"],["rsat","application/atsc-rsat+xml"],["rsd","application/rsd+xml"],["rsheet","application/urc-ressheet+xml"],["rss","application/rss+xml"],["rtf","text/rtf"],["rtx","text/richtext"],["run","application/x-makeself"],["rusd","application/route-usd+xml"],["rv","video/vnd.rn-realvideo"],["s","text/x-asm"],["s3m","audio/s3m"],["saf","application/vnd.yamaha.smaf-audio"],["sass","text/x-sass"],["sbml","application/sbml+xml"],["sc","application/vnd.ibm.secure-container"],["scd","application/x-msschedule"],["scm","application/vnd.lotus-screencam"],["scq","application/scvp-cv-request"],["scs","application/scvp-cv-response"],["scss","text/x-scss"],["scurl","text/vnd.curl.scurl"],["sda","application/vnd.stardivision.draw"],["sdc","application/vnd.stardivision.calc"],["sdd","application/vnd.stardivision.impress"],["sdkd","application/vnd.solent.sdkm+xml"],["sdkm","application/vnd.solent.sdkm+xml"],["sdp","application/sdp"],["sdw","application/vnd.stardivision.writer"],["sea","application/octet-stream"],["see","application/vnd.seemail"],["seed","application/vnd.fdsn.seed"],["sema","application/vnd.sema"],["semd","application/vnd.semd"],["semf","application/vnd.semf"],["senmlx","application/senml+xml"],["sensmlx","application/sensml+xml"],["ser","application/java-serialized-object"],["setpay","application/set-payment-initiation"],["setreg","application/set-registration-initiation"],["sfd-hdstx","application/vnd.hydrostatix.sof-data"],["sfs","application/vnd.spotfire.sfs"],["sfv","text/x-sfv"],["sgi","image/sgi"],["sgl","application/vnd.stardivision.writer-global"],["sgm","text/sgml"],["sgml","text/sgml"],["sh","application/x-sh"],["shar","application/x-shar"],["shex","text/shex"],["shf","application/shf+xml"],["shtml","text/html"],["sid","image/x-mrsid-image"],["sieve","application/sieve"],["sig","application/pgp-signature"],["sil","audio/silk"],["silo","model/mesh"],["sis","application/vnd.symbian.install"],["sisx","application/vnd.symbian.install"],["sit","application/x-stuffit"],["sitx","application/x-stuffitx"],["siv","application/sieve"],["skd","application/vnd.koan"],["skm","application/vnd.koan"],["skp","application/vnd.koan"],["skt","application/vnd.koan"],["sldm","application/vnd.ms-powerpoint.slide.macroenabled.12"],["sldx","application/vnd.openxmlformats-officedocument.presentationml.slide"],["slim","text/slim"],["slm","text/slim"],["sls","application/route-s-tsid+xml"],["slt","application/vnd.epson.salt"],["sm","application/vnd.stepmania.stepchart"],["smf","application/vnd.stardivision.math"],["smi","application/smil"],["smil","application/smil"],["smv","video/x-smv"],["smzip","application/vnd.stepmania.package"],["snd","audio/basic"],["snf","application/x-font-snf"],["so","application/octet-stream"],["spc","application/x-pkcs7-certificates"],["spdx","text/spdx"],["spf","application/vnd.yamaha.smaf-phrase"],["spl","application/x-futuresplash"],["spot","text/vnd.in3d.spot"],["spp","application/scvp-vp-response"],["spq","application/scvp-vp-request"],["spx","audio/ogg"],["sql","application/x-sql"],["src","application/x-wais-source"],["srt","application/x-subrip"],["sru","application/sru+xml"],["srx","application/sparql-results+xml"],["ssdl","application/ssdl+xml"],["sse","application/vnd.kodak-descriptor"],["ssf","application/vnd.epson.ssf"],["ssml","application/ssml+xml"],["sst","application/octet-stream"],["st","application/vnd.sailingtracker.track"],["stc","application/vnd.sun.xml.calc.template"],["std","application/vnd.sun.xml.draw.template"],["stf","application/vnd.wt.stf"],["sti","application/vnd.sun.xml.impress.template"],["stk","application/hyperstudio"],["stl","model/stl"],["stpx","model/step+xml"],["stpxz","model/step-xml+zip"],["stpz","model/step+zip"],["str","application/vnd.pg.format"],["stw","application/vnd.sun.xml.writer.template"],["styl","text/stylus"],["stylus","text/stylus"],["sub","text/vnd.dvb.subtitle"],["sus","application/vnd.sus-calendar"],["susp","application/vnd.sus-calendar"],["sv4cpio","application/x-sv4cpio"],["sv4crc","application/x-sv4crc"],["svc","application/vnd.dvb.service"],["svd","application/vnd.svd"],["svg","image/svg+xml"],["svgz","image/svg+xml"],["swa","application/x-director"],["swf","application/x-shockwave-flash"],["swi","application/vnd.aristanetworks.swi"],["swidtag","application/swid+xml"],["sxc","application/vnd.sun.xml.calc"],["sxd","application/vnd.sun.xml.draw"],["sxg","application/vnd.sun.xml.writer.global"],["sxi","application/vnd.sun.xml.impress"],["sxm","application/vnd.sun.xml.math"],["sxw","application/vnd.sun.xml.writer"],["t","text/troff"],["t3","application/x-t3vm-image"],["t38","image/t38"],["taglet","application/vnd.mynfc"],["tao","application/vnd.tao.intent-module-archive"],["tap","image/vnd.tencent.tap"],["tar","application/x-tar"],["tcap","application/vnd.3gpp2.tcap"],["tcl","application/x-tcl"],["td","application/urc-targetdesc+xml"],["teacher","application/vnd.smart.teacher"],["tei","application/tei+xml"],["teicorpus","application/tei+xml"],["tex","application/x-tex"],["texi","application/x-texinfo"],["texinfo","application/x-texinfo"],["text","text/plain"],["tfi","application/thraud+xml"],["tfm","application/x-tex-tfm"],["tfx","image/tiff-fx"],["tga","image/x-tga"],["tgz","application/x-tar"],["thmx","application/vnd.ms-officetheme"],["tif","image/tiff"],["tiff","image/tiff"],["tk","application/x-tcl"],["tmo","application/vnd.tmobile-livetv"],["toml","application/toml"],["torrent","application/x-bittorrent"],["tpl","application/vnd.groove-tool-template"],["tpt","application/vnd.trid.tpt"],["tr","text/troff"],["tra","application/vnd.trueapp"],["trig","application/trig"],["trm","application/x-msterminal"],["ts","video/mp2t"],["tsd","application/timestamped-data"],["tsv","text/tab-separated-values"],["ttc","font/collection"],["ttf","font/ttf"],["ttl","text/turtle"],["ttml","application/ttml+xml"],["twd","application/vnd.simtech-mindmapper"],["twds","application/vnd.simtech-mindmapper"],["txd","application/vnd.genomatix.tuxedo"],["txf","application/vnd.mobius.txf"],["txt","text/plain"],["u8dsn","message/global-delivery-status"],["u8hdr","message/global-headers"],["u8mdn","message/global-disposition-notification"],["u8msg","message/global"],["u32","application/x-authorware-bin"],["ubj","application/ubjson"],["udeb","application/x-debian-package"],["ufd","application/vnd.ufdl"],["ufdl","application/vnd.ufdl"],["ulx","application/x-glulx"],["umj","application/vnd.umajin"],["unityweb","application/vnd.unity"],["uoml","application/vnd.uoml+xml"],["uri","text/uri-list"],["uris","text/uri-list"],["urls","text/uri-list"],["usdz","model/vnd.usdz+zip"],["ustar","application/x-ustar"],["utz","application/vnd.uiq.theme"],["uu","text/x-uuencode"],["uva","audio/vnd.dece.audio"],["uvd","application/vnd.dece.data"],["uvf","application/vnd.dece.data"],["uvg","image/vnd.dece.graphic"],["uvh","video/vnd.dece.hd"],["uvi","image/vnd.dece.graphic"],["uvm","video/vnd.dece.mobile"],["uvp","video/vnd.dece.pd"],["uvs","video/vnd.dece.sd"],["uvt","application/vnd.dece.ttml+xml"],["uvu","video/vnd.uvvu.mp4"],["uvv","video/vnd.dece.video"],["uvva","audio/vnd.dece.audio"],["uvvd","application/vnd.dece.data"],["uvvf","application/vnd.dece.data"],["uvvg","image/vnd.dece.graphic"],["uvvh","video/vnd.dece.hd"],["uvvi","image/vnd.dece.graphic"],["uvvm","video/vnd.dece.mobile"],["uvvp","video/vnd.dece.pd"],["uvvs","video/vnd.dece.sd"],["uvvt","application/vnd.dece.ttml+xml"],["uvvu","video/vnd.uvvu.mp4"],["uvvv","video/vnd.dece.video"],["uvvx","application/vnd.dece.unspecified"],["uvvz","application/vnd.dece.zip"],["uvx","application/vnd.dece.unspecified"],["uvz","application/vnd.dece.zip"],["vbox","application/x-virtualbox-vbox"],["vbox-extpack","application/x-virtualbox-vbox-extpack"],["vcard","text/vcard"],["vcd","application/x-cdlink"],["vcf","text/x-vcard"],["vcg","application/vnd.groove-vcard"],["vcs","text/x-vcalendar"],["vcx","application/vnd.vcx"],["vdi","application/x-virtualbox-vdi"],["vds","model/vnd.sap.vds"],["vhd","application/x-virtualbox-vhd"],["vis","application/vnd.visionary"],["viv","video/vnd.vivo"],["vlc","application/videolan"],["vmdk","application/x-virtualbox-vmdk"],["vob","video/x-ms-vob"],["vor","application/vnd.stardivision.writer"],["vox","application/x-authorware-bin"],["vrml","model/vrml"],["vsd","application/vnd.visio"],["vsf","application/vnd.vsf"],["vss","application/vnd.visio"],["vst","application/vnd.visio"],["vsw","application/vnd.visio"],["vtf","image/vnd.valve.source.texture"],["vtt","text/vtt"],["vtu","model/vnd.vtu"],["vxml","application/voicexml+xml"],["w3d","application/x-director"],["wad","application/x-doom"],["wadl","application/vnd.sun.wadl+xml"],["war","application/java-archive"],["wasm","application/wasm"],["wav","audio/x-wav"],["wax","audio/x-ms-wax"],["wbmp","image/vnd.wap.wbmp"],["wbs","application/vnd.criticaltools.wbs+xml"],["wbxml","application/wbxml"],["wcm","application/vnd.ms-works"],["wdb","application/vnd.ms-works"],["wdp","image/vnd.ms-photo"],["weba","audio/webm"],["webapp","application/x-web-app-manifest+json"],["webm","video/webm"],["webmanifest","application/manifest+json"],["webp","image/webp"],["wg","application/vnd.pmi.widget"],["wgt","application/widget"],["wks","application/vnd.ms-works"],["wm","video/x-ms-wm"],["wma","audio/x-ms-wma"],["wmd","application/x-ms-wmd"],["wmf","image/wmf"],["wml","text/vnd.wap.wml"],["wmlc","application/wmlc"],["wmls","text/vnd.wap.wmlscript"],["wmlsc","application/vnd.wap.wmlscriptc"],["wmv","video/x-ms-wmv"],["wmx","video/x-ms-wmx"],["wmz","application/x-msmetafile"],["woff","font/woff"],["woff2","font/woff2"],["word","application/msword"],["wpd","application/vnd.wordperfect"],["wpl","application/vnd.ms-wpl"],["wps","application/vnd.ms-works"],["wqd","application/vnd.wqd"],["wri","application/x-mswrite"],["wrl","model/vrml"],["wsc","message/vnd.wfa.wsc"],["wsdl","application/wsdl+xml"],["wspolicy","application/wspolicy+xml"],["wtb","application/vnd.webturbo"],["wvx","video/x-ms-wvx"],["x3d","model/x3d+xml"],["x3db","model/x3d+fastinfoset"],["x3dbz","model/x3d+binary"],["x3dv","model/x3d-vrml"],["x3dvz","model/x3d+vrml"],["x3dz","model/x3d+xml"],["x32","application/x-authorware-bin"],["x_b","model/vnd.parasolid.transmit.binary"],["x_t","model/vnd.parasolid.transmit.text"],["xaml","application/xaml+xml"],["xap","application/x-silverlight-app"],["xar","application/vnd.xara"],["xav","application/xcap-att+xml"],["xbap","application/x-ms-xbap"],["xbd","application/vnd.fujixerox.docuworks.binder"],["xbm","image/x-xbitmap"],["xca","application/xcap-caps+xml"],["xcs","application/calendar+xml"],["xdf","application/xcap-diff+xml"],["xdm","application/vnd.syncml.dm+xml"],["xdp","application/vnd.adobe.xdp+xml"],["xdssc","application/dssc+xml"],["xdw","application/vnd.fujixerox.docuworks"],["xel","application/xcap-el+xml"],["xenc","application/xenc+xml"],["xer","application/patch-ops-error+xml"],["xfdf","application/vnd.adobe.xfdf"],["xfdl","application/vnd.xfdl"],["xht","application/xhtml+xml"],["xhtml","application/xhtml+xml"],["xhvml","application/xv+xml"],["xif","image/vnd.xiff"],["xl","application/excel"],["xla","application/vnd.ms-excel"],["xlam","application/vnd.ms-excel.addin.macroEnabled.12"],["xlc","application/vnd.ms-excel"],["xlf","application/xliff+xml"],["xlm","application/vnd.ms-excel"],["xls","application/vnd.ms-excel"],["xlsb","application/vnd.ms-excel.sheet.binary.macroEnabled.12"],["xlsm","application/vnd.ms-excel.sheet.macroEnabled.12"],["xlsx","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],["xlt","application/vnd.ms-excel"],["xltm","application/vnd.ms-excel.template.macroEnabled.12"],["xltx","application/vnd.openxmlformats-officedocument.spreadsheetml.template"],["xlw","application/vnd.ms-excel"],["xm","audio/xm"],["xml","application/xml"],["xns","application/xcap-ns+xml"],["xo","application/vnd.olpc-sugar"],["xop","application/xop+xml"],["xpi","application/x-xpinstall"],["xpl","application/xproc+xml"],["xpm","image/x-xpixmap"],["xpr","application/vnd.is-xpr"],["xps","application/vnd.ms-xpsdocument"],["xpw","application/vnd.intercon.formnet"],["xpx","application/vnd.intercon.formnet"],["xsd","application/xml"],["xsl","application/xml"],["xslt","application/xslt+xml"],["xsm","application/vnd.syncml+xml"],["xspf","application/xspf+xml"],["xul","application/vnd.mozilla.xul+xml"],["xvm","application/xv+xml"],["xvml","application/xv+xml"],["xwd","image/x-xwindowdump"],["xyz","chemical/x-xyz"],["xz","application/x-xz"],["yaml","text/yaml"],["yang","application/yang"],["yin","application/yin+xml"],["yml","text/yaml"],["ymp","text/x-suse-ymp"],["z","application/x-compress"],["z1","application/x-zmachine"],["z2","application/x-zmachine"],["z3","application/x-zmachine"],["z4","application/x-zmachine"],["z5","application/x-zmachine"],["z6","application/x-zmachine"],["z7","application/x-zmachine"],["z8","application/x-zmachine"],["zaz","application/vnd.zzazz.deck+xml"],["zip","application/zip"],["zir","application/vnd.zul"],["zirz","application/vnd.zul"],["zmm","application/vnd.handheld-entertainment+xml"],["zsh","text/x-scriptzsh"]]);function io(n,r,i){const s=oA(n),{webkitRelativePath:c}=n,l=typeof r=="string"?r:typeof c=="string"&&c.length>0?c:`./${n.name}`;return typeof s.path!="string"&&h0(s,"path",l),h0(s,"relativePath",l),s}function oA(n){const{name:r}=n;if(r&&r.lastIndexOf(".")!==-1&&!n.type){const s=r.split(".").pop().toLowerCase(),c=rA.get(s);c&&Object.defineProperty(n,"type",{value:c,writable:!1,configurable:!1,enumerable:!0})}return n}function h0(n,r,i){Object.defineProperty(n,r,{value:i,writable:!1,configurable:!1,enumerable:!0})}const sA=[".DS_Store","Thumbs.db"];function lA(n){return or(this,void 0,void 0,function*(){return vc(n)&&cA(n.dataTransfer)?pA(n.dataTransfer,n.type):uA(n)?dA(n):Array.isArray(n)&&n.every(r=>"getFile"in r&&typeof r.getFile=="function")?fA(n):[]})}function cA(n){return vc(n)}function uA(n){return vc(n)&&vc(n.target)}function vc(n){return typeof n=="object"&&n!==null}function dA(n){return $f(n.target.files).map(r=>io(r))}function fA(n){return or(this,void 0,void 0,function*(){return(yield Promise.all(n.map(i=>i.getFile()))).map(i=>io(i))})}function pA(n,r){return or(this,void 0,void 0,function*(){if(n.items){const i=$f(n.items).filter(c=>c.kind==="file");if(r!=="drop")return i;const s=yield Promise.all(i.map(mA));return g0(Ry(s))}return g0($f(n.files).map(i=>io(i)))})}function g0(n){return n.filter(r=>sA.indexOf(r.name)===-1)}function $f(n){if(n===null)return[];const r=[];for(let i=0;i<n.length;i++){const s=n[i];r.push(s)}return r}function mA(n){if(typeof n.webkitGetAsEntry!="function")return v0(n);const r=n.webkitGetAsEntry();return r&&r.isDirectory?Oy(r):v0(n,r)}function Ry(n){return n.reduce((r,i)=>[...r,...Array.isArray(i)?Ry(i):[i]],[])}function v0(n,r){return or(this,void 0,void 0,function*(){var i;if(globalThis.isSecureContext&&typeof n.getAsFileSystemHandle=="function"){const l=yield n.getAsFileSystemHandle();if(l===null)throw new Error(`${n} is not a File`);if(l!==void 0){const d=yield l.getFile();return d.handle=l,io(d)}}const s=n.getAsFile();if(!s)throw new Error(`${n} is not a File`);return io(s,(i=r==null?void 0:r.fullPath)!==null&&i!==void 0?i:void 0)})}function hA(n){return or(this,void 0,void 0,function*(){return n.isDirectory?Oy(n):gA(n)})}function Oy(n){const r=n.createReader();return new Promise((i,s)=>{const c=[];function l(){r.readEntries(d=>or(this,void 0,void 0,function*(){if(d.length){const p=Promise.all(d.map(hA));c.push(p),l()}else try{const p=yield Promise.all(c);i(p)}catch(p){s(p)}}),d=>{s(d)})}l()})}function gA(n){return or(this,void 0,void 0,function*(){return new Promise((r,i)=>{n.file(s=>{const c=io(s,n.fullPath);r(c)},s=>{i(s)})})})}var Xl={},b0;function vA(){return b0||(b0=1,Xl.__esModule=!0,Xl.default=function(n,r){if(n&&r){var i=Array.isArray(r)?r:r.split(",");if(i.length===0)return!0;var s=n.name||"",c=(n.type||"").toLowerCase(),l=c.replace(/\/.*$/,"");return i.some(function(d){var p=d.trim().toLowerCase();return p.charAt(0)==="."?s.toLowerCase().endsWith(p):p.endsWith("/*")?l===p.replace(/\/.*$/,""):c===p})}return!0}),Xl}var bA=vA();const Rf=hs(bA);function x0(n){return wA(n)||yA(n)||My(n)||xA()}function xA(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function yA(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function wA(n){if(Array.isArray(n))return ep(n)}function y0(n,r){var i=Object.keys(n);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(n);r&&(s=s.filter(function(c){return Object.getOwnPropertyDescriptor(n,c).enumerable})),i.push.apply(i,s)}return i}function w0(n){for(var r=1;r<arguments.length;r++){var i=arguments[r]!=null?arguments[r]:{};r%2?y0(Object(i),!0).forEach(function(s){zy(n,s,i[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(i)):y0(Object(i)).forEach(function(s){Object.defineProperty(n,s,Object.getOwnPropertyDescriptor(i,s))})}return n}function zy(n,r,i){return r in n?Object.defineProperty(n,r,{value:i,enumerable:!0,configurable:!0,writable:!0}):n[r]=i,n}function ms(n,r){return kA(n)||SA(n,r)||My(n,r)||EA()}function EA(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function My(n,r){if(n){if(typeof n=="string")return ep(n,r);var i=Object.prototype.toString.call(n).slice(8,-1);if(i==="Object"&&n.constructor&&(i=n.constructor.name),i==="Map"||i==="Set")return Array.from(n);if(i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return ep(n,r)}}function ep(n,r){(r==null||r>n.length)&&(r=n.length);for(var i=0,s=new Array(r);i<r;i++)s[i]=n[i];return s}function SA(n,r){var i=n==null?null:typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(i!=null){var s=[],c=!0,l=!1,d,p;try{for(i=i.call(n);!(c=(d=i.next()).done)&&(s.push(d.value),!(r&&s.length===r));c=!0);}catch(g){l=!0,p=g}finally{try{!c&&i.return!=null&&i.return()}finally{if(l)throw p}}return s}}function kA(n){if(Array.isArray(n))return n}var TA=typeof Rf=="function"?Rf:Rf.default,_A="file-invalid-type",AA="file-too-large",CA="file-too-small",jA="too-many-files",NA=function(){var r=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",i=r.split(","),s=i.length>1?"one of ".concat(i.join(", ")):i[0];return{code:_A,message:"File type must be ".concat(s)}},E0=function(r){return{code:AA,message:"File is larger than ".concat(r," ").concat(r===1?"byte":"bytes")}},S0=function(r){return{code:CA,message:"File is smaller than ".concat(r," ").concat(r===1?"byte":"bytes")}},RA={code:jA,message:"Too many files"};function OA(n){return n.type===""&&typeof n.getAsFile=="function"}function Dy(n,r){var i=n.type==="application/x-moz-file"||TA(n,r)||OA(n);return[i,i?null:NA(r)]}function Iy(n,r,i){if(Ki(n.size))if(Ki(r)&&Ki(i)){if(n.size>i)return[!1,E0(i)];if(n.size<r)return[!1,S0(r)]}else{if(Ki(r)&&n.size<r)return[!1,S0(r)];if(Ki(i)&&n.size>i)return[!1,E0(i)]}return[!0,null]}function Ki(n){return n!=null}function zA(n){var r=n.files,i=n.accept,s=n.minSize,c=n.maxSize,l=n.multiple,d=n.maxFiles,p=n.validator;return!l&&r.length>1||l&&d>=1&&r.length>d?!1:r.every(function(g){var v=Dy(g,i),w=ms(v,1),h=w[0],_=Iy(g,s,c),x=ms(_,1),k=x[0],b=p?p(g):null;return h&&k&&!b})}function bc(n){return typeof n.isPropagationStopped=="function"?n.isPropagationStopped():typeof n.cancelBubble<"u"?n.cancelBubble:!1}function is(n){return n.dataTransfer?Array.prototype.some.call(n.dataTransfer.types,function(r){return r==="Files"||r==="application/x-moz-file"}):!!n.target&&!!n.target.files}function k0(n){n.preventDefault()}function MA(n){return n.indexOf("MSIE")!==-1||n.indexOf("Trident/")!==-1}function DA(n){return n.indexOf("Edge/")!==-1}function IA(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:window.navigator.userAgent;return MA(n)||DA(n)}function fa(){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return function(s){for(var c=arguments.length,l=new Array(c>1?c-1:0),d=1;d<c;d++)l[d-1]=arguments[d];return r.some(function(p){return!bc(s)&&p&&p.apply(void 0,[s].concat(l)),bc(s)})}}function BA(){return"showOpenFilePicker"in window}function LA(n){if(Ki(n)){var r=Object.entries(n).filter(function(i){var s=ms(i,2),c=s[0],l=s[1],d=!0;return By(c)||(console.warn('Skipped "'.concat(c,'" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')),d=!1),(!Array.isArray(l)||!l.every(Ly))&&(console.warn('Skipped "'.concat(c,'" because an invalid file extension was provided.')),d=!1),d}).reduce(function(i,s){var c=ms(s,2),l=c[0],d=c[1];return w0(w0({},i),{},zy({},l,d))},{});return[{description:"Files",accept:r}]}return n}function UA(n){if(Ki(n))return Object.entries(n).reduce(function(r,i){var s=ms(i,2),c=s[0],l=s[1];return[].concat(x0(r),[c],x0(l))},[]).filter(function(r){return By(r)||Ly(r)}).join(",")}function PA(n){return n instanceof DOMException&&(n.name==="AbortError"||n.code===n.ABORT_ERR)}function qA(n){return n instanceof DOMException&&(n.name==="SecurityError"||n.code===n.SECURITY_ERR)}function By(n){return n==="audio/*"||n==="video/*"||n==="image/*"||n==="text/*"||n==="application/*"||/\w+\/[-+.\w]+/g.test(n)}function Ly(n){return/^.*\.[\w]+$/.test(n)}var HA=["children"],FA=["open"],VA=["refKey","role","onKeyDown","onFocus","onBlur","onClick","onDragEnter","onDragOver","onDragLeave","onDrop"],YA=["refKey","onChange","onClick"];function T0(n){return ZA(n)||XA(n)||Uy(n)||GA()}function GA(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function XA(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function ZA(n){if(Array.isArray(n))return tp(n)}function Of(n,r){return QA(n)||WA(n,r)||Uy(n,r)||KA()}function KA(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Uy(n,r){if(n){if(typeof n=="string")return tp(n,r);var i=Object.prototype.toString.call(n).slice(8,-1);if(i==="Object"&&n.constructor&&(i=n.constructor.name),i==="Map"||i==="Set")return Array.from(n);if(i==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i))return tp(n,r)}}function tp(n,r){(r==null||r>n.length)&&(r=n.length);for(var i=0,s=new Array(r);i<r;i++)s[i]=n[i];return s}function WA(n,r){var i=n==null?null:typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(i!=null){var s=[],c=!0,l=!1,d,p;try{for(i=i.call(n);!(c=(d=i.next()).done)&&(s.push(d.value),!(r&&s.length===r));c=!0);}catch(g){l=!0,p=g}finally{try{!c&&i.return!=null&&i.return()}finally{if(l)throw p}}return s}}function QA(n){if(Array.isArray(n))return n}function _0(n,r){var i=Object.keys(n);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(n);r&&(s=s.filter(function(c){return Object.getOwnPropertyDescriptor(n,c).enumerable})),i.push.apply(i,s)}return i}function Lt(n){for(var r=1;r<arguments.length;r++){var i=arguments[r]!=null?arguments[r]:{};r%2?_0(Object(i),!0).forEach(function(s){np(n,s,i[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(i)):_0(Object(i)).forEach(function(s){Object.defineProperty(n,s,Object.getOwnPropertyDescriptor(i,s))})}return n}function np(n,r,i){return r in n?Object.defineProperty(n,r,{value:i,enumerable:!0,configurable:!0,writable:!0}):n[r]=i,n}function xc(n,r){if(n==null)return{};var i=JA(n,r),s,c;if(Object.getOwnPropertySymbols){var l=Object.getOwnPropertySymbols(n);for(c=0;c<l.length;c++)s=l[c],!(r.indexOf(s)>=0)&&Object.prototype.propertyIsEnumerable.call(n,s)&&(i[s]=n[s])}return i}function JA(n,r){if(n==null)return{};var i={},s=Object.keys(n),c,l;for(l=0;l<s.length;l++)c=s[l],!(r.indexOf(c)>=0)&&(i[c]=n[c]);return i}var Bp=M.forwardRef(function(n,r){var i=n.children,s=xc(n,HA),c=qy(s),l=c.open,d=xc(c,FA);return M.useImperativeHandle(r,function(){return{open:l}},[l]),ze.createElement(M.Fragment,null,i(Lt(Lt({},d),{},{open:l})))});Bp.displayName="Dropzone";var Py={disabled:!1,getFilesFromEvent:lA,maxSize:1/0,minSize:0,multiple:!0,maxFiles:0,preventDropOnDocument:!0,noClick:!1,noKeyboard:!1,noDrag:!1,noDragEventsBubbling:!1,validator:null,useFsAccessApi:!1,autoFocus:!1};Bp.defaultProps=Py;Bp.propTypes={children:Mt.func,accept:Mt.objectOf(Mt.arrayOf(Mt.string)),multiple:Mt.bool,preventDropOnDocument:Mt.bool,noClick:Mt.bool,noKeyboard:Mt.bool,noDrag:Mt.bool,noDragEventsBubbling:Mt.bool,minSize:Mt.number,maxSize:Mt.number,maxFiles:Mt.number,disabled:Mt.bool,getFilesFromEvent:Mt.func,onFileDialogCancel:Mt.func,onFileDialogOpen:Mt.func,useFsAccessApi:Mt.bool,autoFocus:Mt.bool,onDragEnter:Mt.func,onDragLeave:Mt.func,onDragOver:Mt.func,onDrop:Mt.func,onDropAccepted:Mt.func,onDropRejected:Mt.func,onError:Mt.func,validator:Mt.func};var ap={isFocused:!1,isFileDialogActive:!1,isDragActive:!1,isDragAccept:!1,isDragReject:!1,isDragGlobal:!1,acceptedFiles:[],fileRejections:[]};function qy(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=Lt(Lt({},Py),n),i=r.accept,s=r.disabled,c=r.getFilesFromEvent,l=r.maxSize,d=r.minSize,p=r.multiple,g=r.maxFiles,v=r.onDragEnter,w=r.onDragLeave,h=r.onDragOver,_=r.onDrop,x=r.onDropAccepted,k=r.onDropRejected,b=r.onFileDialogCancel,E=r.onFileDialogOpen,y=r.useFsAccessApi,T=r.autoFocus,j=r.preventDropOnDocument,N=r.noClick,R=r.noKeyboard,U=r.noDrag,L=r.noDragEventsBubbling,z=r.onError,P=r.validator,K=M.useMemo(function(){return UA(i)},[i]),oe=M.useMemo(function(){return LA(i)},[i]),B=M.useMemo(function(){return typeof E=="function"?E:A0},[E]),Z=M.useMemo(function(){return typeof b=="function"?b:A0},[b]),S=M.useRef(null),D=M.useRef(null),I=M.useReducer($A,ap),V=Of(I,2),W=V[0],O=V[1],F=W.isFocused,X=W.isFileDialogActive,H=M.useRef(typeof window<"u"&&window.isSecureContext&&y&&BA()),te=function(){!H.current&&X&&setTimeout(function(){if(D.current){var ge=D.current.files;ge.length||(O({type:"closeDialog"}),Z())}},300)};M.useEffect(function(){return window.addEventListener("focus",te,!1),function(){window.removeEventListener("focus",te,!1)}},[D,X,Z,H]);var $=M.useRef([]),J=M.useRef([]),ce=function(ge){S.current&&S.current.contains(ge.target)||(ge.preventDefault(),$.current=[])};M.useEffect(function(){return j&&(document.addEventListener("dragover",k0,!1),document.addEventListener("drop",ce,!1)),function(){j&&(document.removeEventListener("dragover",k0),document.removeEventListener("drop",ce))}},[S,j]),M.useEffect(function(){var ne=function(We){J.current=[].concat(T0(J.current),[We.target]),is(We)&&O({isDragGlobal:!0,type:"setDragGlobal"})},ge=function(We){J.current=J.current.filter(function(Je){return Je!==We.target&&Je!==null}),!(J.current.length>0)&&O({isDragGlobal:!1,type:"setDragGlobal"})},Ae=function(){J.current=[],O({isDragGlobal:!1,type:"setDragGlobal"})},Ce=function(){J.current=[],O({isDragGlobal:!1,type:"setDragGlobal"})};return document.addEventListener("dragenter",ne,!1),document.addEventListener("dragleave",ge,!1),document.addEventListener("dragend",Ae,!1),document.addEventListener("drop",Ce,!1),function(){document.removeEventListener("dragenter",ne),document.removeEventListener("dragleave",ge),document.removeEventListener("dragend",Ae),document.removeEventListener("drop",Ce)}},[S]),M.useEffect(function(){return!s&&T&&S.current&&S.current.focus(),function(){}},[S,T,s]);var Se=M.useCallback(function(ne){z?z(ne):console.error(ne)},[z]),ue=M.useCallback(function(ne){ne.preventDefault(),ne.persist(),pe(ne),$.current=[].concat(T0($.current),[ne.target]),is(ne)&&Promise.resolve(c(ne)).then(function(ge){if(!(bc(ne)&&!L)){var Ae=ge.length,Ce=Ae>0&&zA({files:ge,accept:K,minSize:d,maxSize:l,multiple:p,maxFiles:g,validator:P}),Be=Ae>0&&!Ce;O({isDragAccept:Ce,isDragReject:Be,isDragActive:!0,type:"setDraggedFiles"}),v&&v(ne)}}).catch(function(ge){return Se(ge)})},[c,v,Se,L,K,d,l,p,g,P]),Ee=M.useCallback(function(ne){ne.preventDefault(),ne.persist(),pe(ne);var ge=is(ne);if(ge&&ne.dataTransfer)try{ne.dataTransfer.dropEffect="copy"}catch{}return ge&&h&&h(ne),!1},[h,L]),Re=M.useCallback(function(ne){ne.preventDefault(),ne.persist(),pe(ne);var ge=$.current.filter(function(Ce){return S.current&&S.current.contains(Ce)}),Ae=ge.indexOf(ne.target);Ae!==-1&&ge.splice(Ae,1),$.current=ge,!(ge.length>0)&&(O({type:"setDraggedFiles",isDragActive:!1,isDragAccept:!1,isDragReject:!1}),is(ne)&&w&&w(ne))},[S,w,L]),Me=M.useCallback(function(ne,ge){var Ae=[],Ce=[];ne.forEach(function(Be){var We=Dy(Be,K),Je=Of(We,2),mt=Je[0],He=Je[1],ye=Iy(Be,d,l),_e=Of(ye,2),Oe=_e[0],Ze=_e[1],St=P?P(Be):null;if(mt&&Oe&&!St)Ae.push(Be);else{var ht=[He,Ze];St&&(ht=ht.concat(St)),Ce.push({file:Be,errors:ht.filter(function(Fe){return Fe})})}}),(!p&&Ae.length>1||p&&g>=1&&Ae.length>g)&&(Ae.forEach(function(Be){Ce.push({file:Be,errors:[RA]})}),Ae.splice(0)),O({acceptedFiles:Ae,fileRejections:Ce,type:"setFiles"}),_&&_(Ae,Ce,ge),Ce.length>0&&k&&k(Ce,ge),Ae.length>0&&x&&x(Ae,ge)},[O,p,K,d,l,g,_,x,k,P]),Ne=M.useCallback(function(ne){ne.preventDefault(),ne.persist(),pe(ne),$.current=[],is(ne)&&Promise.resolve(c(ne)).then(function(ge){bc(ne)&&!L||Me(ge,ne)}).catch(function(ge){return Se(ge)}),O({type:"reset"})},[c,Me,Se,L]),je=M.useCallback(function(){if(H.current){O({type:"openDialog"}),B();var ne={multiple:p,types:oe};window.showOpenFilePicker(ne).then(function(ge){return c(ge)}).then(function(ge){Me(ge,null),O({type:"closeDialog"})}).catch(function(ge){PA(ge)?(Z(ge),O({type:"closeDialog"})):qA(ge)?(H.current=!1,D.current?(D.current.value=null,D.current.click()):Se(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))):Se(ge)});return}D.current&&(O({type:"openDialog"}),B(),D.current.value=null,D.current.click())},[O,B,Z,y,Me,Se,oe,p]),C=M.useCallback(function(ne){!S.current||!S.current.isEqualNode(ne.target)||(ne.key===" "||ne.key==="Enter"||ne.keyCode===32||ne.keyCode===13)&&(ne.preventDefault(),je())},[S,je]),be=M.useCallback(function(){O({type:"focus"})},[]),se=M.useCallback(function(){O({type:"blur"})},[]),G=M.useCallback(function(){N||(IA()?setTimeout(je,0):je())},[N,je]),Y=function(ge){return s?null:ge},Q=function(ge){return R?null:Y(ge)},fe=function(ge){return U?null:Y(ge)},pe=function(ge){L&&ge.stopPropagation()},ae=M.useMemo(function(){return function(){var ne=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},ge=ne.refKey,Ae=ge===void 0?"ref":ge,Ce=ne.role,Be=ne.onKeyDown,We=ne.onFocus,Je=ne.onBlur,mt=ne.onClick,He=ne.onDragEnter,ye=ne.onDragOver,_e=ne.onDragLeave,Oe=ne.onDrop,Ze=xc(ne,VA);return Lt(Lt(np({onKeyDown:Q(fa(Be,C)),onFocus:Q(fa(We,be)),onBlur:Q(fa(Je,se)),onClick:Y(fa(mt,G)),onDragEnter:fe(fa(He,ue)),onDragOver:fe(fa(ye,Ee)),onDragLeave:fe(fa(_e,Re)),onDrop:fe(fa(Oe,Ne)),role:typeof Ce=="string"&&Ce!==""?Ce:"presentation"},Ae,S),!s&&!R?{tabIndex:0}:{}),Ze)}},[S,C,be,se,G,ue,Ee,Re,Ne,R,U,s]),re=M.useCallback(function(ne){ne.stopPropagation()},[]),de=M.useMemo(function(){return function(){var ne=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},ge=ne.refKey,Ae=ge===void 0?"ref":ge,Ce=ne.onChange,Be=ne.onClick,We=xc(ne,YA),Je=np({accept:K,multiple:p,type:"file",style:{border:0,clip:"rect(0, 0, 0, 0)",clipPath:"inset(50%)",height:"1px",margin:"0 -1px -1px 0",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap"},onChange:Y(fa(Ce,Ne)),onClick:Y(fa(Be,re)),tabIndex:-1},Ae,D);return Lt(Lt({},Je),We)}},[D,i,p,Ne,s]);return Lt(Lt({},W),{},{isFocused:F&&!s,getRootProps:ae,getInputProps:de,rootRef:S,inputRef:D,open:Y(je)})}function $A(n,r){switch(r.type){case"focus":return Lt(Lt({},n),{},{isFocused:!0});case"blur":return Lt(Lt({},n),{},{isFocused:!1});case"openDialog":return Lt(Lt({},ap),{},{isFileDialogActive:!0});case"closeDialog":return Lt(Lt({},n),{},{isFileDialogActive:!1});case"setDraggedFiles":return Lt(Lt({},n),{},{isDragActive:r.isDragActive,isDragAccept:r.isDragAccept,isDragReject:r.isDragReject});case"setFiles":return Lt(Lt({},n),{},{acceptedFiles:r.acceptedFiles,fileRejections:r.fileRejections,isDragReject:!1});case"setDragGlobal":return Lt(Lt({},n),{},{isDragGlobal:r.isDragGlobal});case"reset":return Lt({},ap);default:return n}}function A0(){}function e3(){const[n,r]=M.useState([]),[i,s]=M.useState(!1),[c,l]=M.useState(0),[d,p]=M.useState(0),[g,v]=M.useState(""),{user:w,isPremium:h}=ar(),[_,x]=M.useState(!1),k=M.useCallback(R=>{if(R.length===0)return;let U=R.filter(L=>L.size<=500*1024*1024);!h&&U.length>1&&(qe.info("Apenas o primeiro arquivo foi selecionado. Adquira o Acesso Total para importar vários arquivos de uma vez."),U=[U[0]]),r(L=>h?[...L,...U]:U)},[h]),{getRootProps:b,getInputProps:E,isDragActive:y,open:T}=qy({onDrop:k,noClick:!1,accept:{"audio/*":[".mp3",".wav",".ogg",".m4a",".aac",".flac",".wma"],"video/*":[".mp4",".mkv",".avi",".webm",".mov",".wmv"]},multiple:h}),j=async()=>{var U;if(n.length===0){qe.error("Selecione os arquivos do seu notebook primeiro.");return}s(!0);let R=0;for(let L=0;L<n.length;L++){const z=n[L],P=z.webkitRelativePath||z.path||"",K=P.split("/"),oe=K.length>1?K[0]:null;l(L),p(5);try{const B=`local_${Date.now()}_${Math.random().toString(36).substring(2,11)}`,Z=z.type.startsWith("video/")||["mp4","mkv","avi","webm","mov"].some(O=>z.name.toLowerCase().endsWith(O));v(`Salvando ${z.name}...`);try{const O=new Blob([z],{type:z.type||"application/octet-stream"});await C4(B,O)}catch(O){console.error("IndexedDB Error:",O);const F=((U=O==null?void 0:O.message)==null?void 0:U.includes("Quota"))||(O==null?void 0:O.name)==="QuotaExceededError";qe.error(F?"Espaço insuficiente no navegador!":`Erro ao salvar ${z.name}.`);continue}p(60),v("Processando metadados...");const S=z.name.replace(/\.[^/.]+$/,"");let D="",I="Arquivo Local",V=S,W=oe||"Single";if(Z)try{v("Extraindo miniatura do vídeo...");const O=await Ip(z);if(O){const F=`thumb_${B}`;await er(F,O),D=`local://${F}`}}catch(O){console.warn("Video thumbnail extraction skipped:",O)}else try{const O=S.replace(/\[.*?\]/g,"").replace(/\(.*?\)/g,"").replace(/official (video|audio|music|lyric)/gi,"").replace(/hd|hq|4k|high quality/gi,"").replace(/\d{4}/g,"").trim(),F=new AbortController,X=setTimeout(()=>F.abort(),3e3);let te=await(await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(O)}&limit=1&media=music`,{signal:F.signal})).json();if((!te.results||te.results.length===0)&&O.includes(" - ")){const $=O.split(" - "),J=$[$.length-1].trim(),Se=await(await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(J)}&limit=1&media=music`,{signal:F.signal})).json();Se.results&&Se.results.length>0&&(te=Se)}if(clearTimeout(X),te.results&&te.results.length>0){const $=te.results[0];D=$.artworkUrl100.replace("100x100bb","800x800bb"),I=$.artistName,V=$.trackName,oe||(W=$.collectionName),v("Capa encontrada!")}}catch(O){console.warn("iTunes Metadata failure (skipping):",O)}p(90);try{await ma({id:B,title:V,artist:I,album:W,audioUrl:`local://${B}`,source:"local",uploadedBy:(w==null?void 0:w.uid)||"local-user",createdAt:Date.now(),coverUrl:D,type:Z?"video":"audio",mimeType:z.type||"application/octet-stream",folderPath:P})}catch(O){console.error("Metadata Save Error:",O),qe.error(`Erro ao registrar informações de ${z.name}`);continue}p(100),R++,await new Promise(O=>setTimeout(O,100))}catch(B){console.error(`Geral Upload Error for ${z.name}:`,B),qe.error(`Falha crítica em ${z.name}`)}}R>0&&(qe.success(`${R} arquivo(s) prontos na biblioteca!`),window.dispatchEvent(new CustomEvent("songs-updated"))),r([]),s(!1),p(0),l(0),v("")},N=R=>{r(U=>U.filter((L,z)=>z!==R))};return f.jsxs("div",{className:"p-4 md:p-10 max-w-4xl mx-auto",children:[f.jsxs("header",{className:"mb-8 md:mb-12 text-center md:text-left relative",children:[f.jsx("h1",{className:"text-3xl md:text-4xl font-bold text-white tracking-tight mb-2",children:"Biblioteca Local"}),f.jsx("p",{className:"text-sm md:text-base text-zinc-500 font-medium leading-relaxed",children:"Os arquivos são salvos diretamente no seu navegador, sem necessidade de internet para tocar."}),!h&&f.jsxs(Sn.div,{initial:{opacity:0,y:-10},animate:{opacity:1,y:0},className:"mt-6 p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/20 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4",children:[f.jsxs("div",{className:"flex items-center space-x-3",children:[f.jsx(os,{className:"w-6 h-6 text-yellow-500"}),f.jsxs("div",{className:"text-left",children:[f.jsx("div",{className:"text-sm font-black text-white uppercase tracking-tight",children:"Obtenha Acesso Total"}),f.jsx("div",{className:"text-xs text-zinc-400",children:"Importe pastas inteiras e vários arquivos de uma só vez (R$ 10,00)"})]})]}),f.jsx(Xe,{size:"sm",onClick:()=>x(!0),className:"bg-yellow-500 hover:bg-yellow-600 text-black font-bold h-9 px-6 rounded-xl",children:"Liberar Agora"})]})]}),f.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10",children:[f.jsx("div",{className:"space-y-6",children:f.jsx(gs,{mode:"wait",children:n.length===0?f.jsx(Sn.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},exit:{opacity:0,scale:.95},className:"h-full",children:f.jsxs("div",{...b(),className:`border-2 border-dashed rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 min-h-[300px] md:min-h-[400px] h-full ${y?"border-blue-500 bg-blue-500/10 scale-[1.02]":"border-white/10 hover:border-white/20 bg-white/5"}`,children:[f.jsx("input",{...E()}),f.jsx("div",{className:"w-16 h-16 md:w-20 md:h-20 bg-blue-600/20 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20",children:f.jsx(zf,{className:"w-8 h-8 md:w-10 md:h-10 text-blue-500"})}),f.jsx("h3",{className:"text-lg md:text-xl font-bold text-white mb-2",children:"Arraste e solte"}),f.jsx("p",{className:"text-xs md:text-sm text-zinc-500 text-center max-w-[200px]",children:"Qualquer arquivo de Áudio ou Vídeo (MP3, MP4, WAV, MKV, etc)"}),f.jsxs("div",{className:"flex flex-col sm:flex-row gap-3 md:gap-4 mt-8 w-full sm:w-auto",children:[f.jsx(Xe,{onClick:R=>{R.stopPropagation(),T()},className:"bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold px-6 py-4 h-auto w-full sm:w-auto",children:"Selecionar Arquivos"}),f.jsx("div",{className:"w-full sm:w-auto",children:f.jsxs("label",{onClick:R=>R.stopPropagation(),className:"bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold px-6 py-4 h-auto cursor-pointer border border-white/10 flex items-center justify-center gap-2 w-full sm:w-auto",children:[f.jsx(ec,{className:"w-4 h-4"}),"Pasta",f.jsx("input",{type:"file",className:"hidden",webkitdirectory:"",directory:"",onChange:R=>{if(R.target.files){const L=Array.from(R.target.files).filter(z=>z.size<=500*1024*1024);L.length>0&&(!h&&L.length>1?(qe.info("Apenas o primeiro arquivo foi selecionado. Adquira o Acesso Total para importar pastas inteiras."),r([L[0]])):r(z=>h?[...z,...L]:L))}}})]})})]})]})},"dropzone"):f.jsxs(Sn.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},className:"bg-white/5 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10 min-h-[300px] md:min-h-[400px] flex flex-col",children:[f.jsxs("div",{className:"flex items-center justify-between mb-6",children:[f.jsxs("h3",{className:"text-base md:text-lg font-bold text-white flex items-center gap-2",children:[f.jsx(Mn,{className:"w-4 h-4 md:w-5 md:h-5 text-blue-500"}),"Arquivos Selecionados (",n.length,")"]}),f.jsx(Xe,{variant:"ghost",size:"sm",onClick:()=>r([]),disabled:i,className:"text-zinc-500 hover:text-white h-auto p-1",children:"Limpar"})]}),f.jsx("div",{className:"space-y-2 md:space-y-3 flex-1 overflow-y-auto max-h-[300px] md:max-h-[400px] pr-2 custom-scrollbar",children:n.map((R,U)=>f.jsxs(Sn.div,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},className:`flex items-center justify-between p-2 md:p-3 rounded-xl border ${i&&c===U?"bg-blue-500/10 border-blue-500/30":"bg-white/5 border-white/5"}`,children:[f.jsxs("div",{className:"flex items-center space-x-3 truncate",children:[f.jsx(C2,{className:`w-3 h-3 md:w-4 md:h-4 ${i&&c===U?"text-blue-500":"text-zinc-500"}`}),f.jsx("span",{className:"text-xs md:text-sm text-white truncate max-w-[150px] md:max-w-none",children:R.name})]}),!i&&f.jsx("button",{onClick:()=>N(U),className:"text-zinc-500 hover:text-red-500 p-1",children:f.jsx(Ti,{className:"w-3 h-3 md:w-4 md:h-4"})}),i&&c===U&&f.jsx(aa,{className:"w-3 h-3 md:w-4 md:h-4 text-blue-500 animate-spin"}),i&&U<c&&f.jsx(Qr,{className:"w-3 h-3 md:w-4 md:h-4 text-green-500"})]},U))}),f.jsxs("div",{className:"mt-6 md:mt-8 space-y-4",children:[i&&f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-1",children:[f.jsx("span",{children:g||`Música ${c+1} de ${n.length}`}),f.jsxs("span",{children:[d.toFixed(0),"%"]})]}),f.jsx("div",{className:"h-1 bg-white/5 rounded-full overflow-hidden",children:f.jsx(Sn.div,{className:"h-full bg-blue-500 shadow-[0_0_10px_#3b82f6]",initial:{width:0},animate:{width:`${d}%`}})})]}),f.jsx(Xe,{onClick:j,disabled:i,className:"w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-xl text-lg shadow-xl shadow-blue-600/20 h-auto",children:i?f.jsxs(f.Fragment,{children:[f.jsx(aa,{className:"w-5 h-5 mr-3 animate-spin"}),"Importando..."]}):f.jsxs(f.Fragment,{children:[f.jsx(Qr,{className:"w-5 h-5 mr-3"}),"Confirmar"]})})]})]},"file-list")})}),f.jsx("div",{className:"block",children:f.jsxs("div",{className:"bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl md:rounded-3xl p-6 md:p-10 border border-white/5 h-full flex flex-col justify-center space-y-6 md:space-y-8",children:[f.jsxs("div",{className:"space-y-4",children:[f.jsx("h3",{className:"text-xl md:text-2xl font-bold text-white tracking-tight",children:"Privacidade e Velocidade"}),f.jsx("ul",{className:"space-y-3 md:space-y-4",children:["Arquivos salvos no seu navegador.","Não consome dados após o upload.","Músicas ficam disponíveis offline.","Remoção ao limpar dados do navegador."].map((R,U)=>f.jsxs("li",{className:"flex items-start space-x-3 text-sm text-zinc-400",children:[f.jsx("div",{className:"w-5 h-5 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",children:f.jsx("div",{className:"w-1.5 h-1.5 bg-blue-500 rounded-full"})}),f.jsx("span",{children:R})]},U))})]}),f.jsx("div",{className:"p-6 bg-white/5 rounded-2xl border border-white/5",children:f.jsx("p",{className:"text-xs text-zinc-500 leading-relaxed italic",children:'"A música é a linguagem universal da humanidade."'})})]})})]}),f.jsx(bx,{isOpen:_,onClose:()=>x(!1)})]})}let C0=(function(n){return n.disabled="data-disabled",n.valid="data-valid",n.invalid="data-invalid",n.touched="data-touched",n.dirty="data-dirty",n.filled="data-filled",n.focused="data-focused",n})({});const t3={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},rs={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},n3={disabled:!1,...rs},a3={valid(n){return n===null?null:n?{[C0.valid]:""}:{[C0.invalid]:""}}},i3=M.createContext({invalid:void 0,name:void 0,validityData:{state:t3,errors:[],error:"",value:"",initialValue:null},setValidityData:pn,disabled:void 0,touched:rs.touched,setTouched:pn,dirty:rs.dirty,setDirty:pn,filled:rs.filled,setFilled:pn,focused:rs.focused,setFocused:pn,validate:()=>null,validationMode:"onSubmit",validationDebounceTime:0,shouldValidateOnChange:()=>!1,state:n3,markedDirtyRef:{current:!1},registerFieldControl:pn,validation:{getValidationProps:(n=mn)=>n,getInputValidationProps:(n=mn)=>n,inputRef:{current:null},commit:async()=>{}}});function Hy(n=!0){const r=M.useContext(i3);if(r.setValidityData===pn&&!n)throw new Error(wa(28));return r}const r3=M.createContext({controlId:void 0,registerControlId:pn,labelId:void 0,setLabelId:pn,messageIds:[],setMessageIds:pn,getDescriptionProps:n=>n});function Fy(){return M.useContext(r3)}function o3({controlled:n,default:r,name:i,state:s="value"}){const{current:c}=M.useRef(n!==void 0),[l,d]=M.useState(r),p=c?n:l,g=M.useCallback(v=>{c||d(v)},[]);return[p,g]}function s3(n,r){const{enabled:i=!0,getValue:s,id:c,value:l}=r,{registerFieldControl:d}=Hy(),p=M.useRef(null);p.current||(p.current=Symbol()),it(()=>{const g=p.current;if(!(!g||!i))return d(g,{controlRef:n,getValue:s,id:c,value:l}),()=>{d(g,void 0)}},[n,i,s,c,d,l])}function l3(n={}){const{id:r,implicit:i=!1,controlRef:s}=n,{controlId:c,registerControlId:l}=Fy(),d=Mp(r),p=i?c:void 0,g=Wn(()=>Symbol("labelable-control")),v=M.useRef(!1),w=M.useRef(r!=null),h=et(()=>{!v.current||l===pn||(v.current=!1,l(g.current,void 0))});return it(()=>{if(l===pn)return;let _;if(i){const x=s==null?void 0:s.current;gt(x)&&x.closest("label")!=null?_=r??null:_=p??d}else if(r!=null)w.current=!0,_=r;else if(w.current)_=d;else{h();return}if(_===void 0){h();return}v.current=!0,l(g.current,_)},[r,s,p,l,i,d,g,h]),M.useEffect(()=>h,[h]),c??d}const c3=M.forwardRef(function(r,i){const{render:s,className:c,id:l,name:d,value:p,disabled:g=!1,onValueChange:v,defaultValue:w,autoFocus:h=!1,style:_,...x}=r,{state:k,name:b,disabled:E,setTouched:y,setDirty:T,validityData:j,setFocused:N,setFilled:R,validationMode:U,validation:L}=Hy(),z=E||g,P=b??d,K={...k,disabled:z},{labelId:oe}=Fy(),B=l3({id:l});it(()=>{var F;const O=p!=null;(F=L.inputRef.current)!=null&&F.value||O&&p!==""?R(!0):O&&p===""&&R(!1)},[L.inputRef,R,p]);const Z=M.useRef(null);it(()=>{h&&Z.current===wi(Ot(Z.current))&&N(!0)},[h,N]);const[S]=o3({controlled:p,default:w,name:"FieldControl",state:"value"}),D=p!==void 0,I=D?S:void 0,V=et(()=>{var O;return(O=L.inputRef.current)==null?void 0:O.value});return s3(L.inputRef,{id:B,value:I,getValue:V}),ra("input",r,{ref:[i,Z],state:K,props:[{id:B,disabled:z,name:P,ref:L.inputRef,"aria-labelledby":oe,autoFocus:h,...D?{value:I}:{defaultValue:w},onChange(O){const F=O.currentTarget.value;v==null||v(F,Yt(nk,O.nativeEvent)),T(F!==j.initialValue),R(F!=="")},onFocus(){N(!0)},onBlur(O){y(!0),N(!1),U==="onBlur"&&L.commit(O.currentTarget.value)},onKeyDown(O){O.currentTarget.tagName==="INPUT"&&O.key==="Enter"&&(y(!0),L.commit(O.currentTarget.value))}},L.getInputValidationProps(),x],stateAttributesMapping:a3})}),u3=M.forwardRef(function(r,i){return f.jsx(c3,{ref:i,...r})});function d3({className:n,type:r,...i}){return f.jsx(u3,{type:r,"data-slot":"input",className:vs("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",n),...i})}function f3(){const[n,r]=M.useState(""),[i,s]=M.useState(!1),[c,l]=M.useState(null),[d,p]=M.useState(!1),{user:g}=ar(),v=async()=>{const h=_4(n);if(!h.isValid||!h.videoId){qe.error("URL do YouTube inválida ou não reconhecida.");return}const{videoId:_,cleanUrl:x,hadTracking:k}=h;p(k),k&&qe.success("Rastreadores e parâmetros de anúncios removidos da URL!"),s(!0);try{const b=`https://www.youtube.com/watch?v=${_}`;let E=null;const y=[`https://www.youtube.com/oembed?url=${encodeURIComponent(b)}&format=json`,`https://noembed.com/embed?url=${encodeURIComponent(b)}`];for(const T of y)try{const j=await fetch(T);if(!j.ok)continue;const N=await j.json();if(N&&N.title&&!N.error){E=N;break}}catch{}if(!E)throw new Error("Não foi possível obter informações do vídeo.");l({id:`yt_${_}`,title:E.title,artist:E.author_name||"YouTube",coverUrl:E.thumbnail_url||`https://img.youtube.com/vi/${_}/hqdefault.jpg`,audioUrl:x,source:"youtube",type:"video",videoId:_,noAds:!0})}catch(b){console.error("Metadata fetch error:",b),l({id:`yt_${_}`,title:"Vídeo do YouTube",artist:"YouTube",coverUrl:`https://img.youtube.com/vi/${_}/hqdefault.jpg`,audioUrl:x,source:"youtube",type:"video",videoId:_,noAds:!0}),qe.info("Não foi possível obter todos os dados, mas a URL limpa sem anúncios foi gerada.")}finally{s(!1)}},w=async()=>{if(c)try{const h=Ty(c.audioUrl||c.videoId);await ma({...c,audioUrl:h,noAds:!0,uploadedBy:(g==null?void 0:g.uid)||"local-user",createdAt:Date.now()}),qe.success("Vídeo sem anúncios adicionado à sua biblioteca!"),l(null),r(""),p(!1),window.dispatchEvent(new CustomEvent("songs-updated"))}catch(h){console.error("Save error:",h),qe.error("Erro ao salvar na biblioteca.")}};return f.jsxs("div",{className:"p-4 md:p-10 max-w-4xl mx-auto space-y-12",children:[f.jsxs("header",{className:"text-center md:text-left",children:[f.jsx("h1",{className:"text-3xl md:text-4xl font-bold text-white tracking-tight mb-2",children:"Importar do YouTube"}),f.jsx("p",{className:"text-zinc-500 font-medium",children:"Adicione vídeos do YouTube diretamente na sua coleção."})]}),f.jsxs("div",{className:"bg-white/5 border border-white/5 rounded-3xl p-6 md:p-10 backdrop-blur-xl",children:[f.jsxs("div",{className:"flex flex-col lg:flex-row gap-3 mb-8",children:[f.jsxs("div",{className:"relative flex-1",children:[f.jsx("div",{className:"absolute inset-y-0 left-4 flex items-center pointer-events-none",children:f.jsx(nc,{className:"w-5 h-5 text-red-500"})}),f.jsx(d3,{placeholder:"Cole aqui o link do vídeo (ex: https://youtube.com/watch?v=...)",value:n,onChange:h=>r(h.target.value),onKeyDown:h=>{h.key==="Enter"&&n&&!i&&v()},className:"bg-black/50 border-white/10 pl-12 h-14 rounded-2xl text-white placeholder:text-zinc-600 focus:ring-red-500/50"})]}),f.jsx("div",{className:"flex items-center gap-3",children:f.jsxs(Xe,{onClick:v,disabled:i||!n,className:"h-14 px-6 md:px-8 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold transition-all shadow-lg shadow-red-600/20 flex-1 lg:flex-initial",children:[i?f.jsx(aa,{className:"w-5 h-5 animate-spin"}):f.jsx(Wl,{className:"w-5 h-5 mr-2"}),"Buscar"]})})]}),f.jsx(gs,{children:c&&f.jsxs(Sn.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,scale:.95},className:"bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center md:items-start",children:[f.jsx("div",{className:"w-48 aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl shrink-0",children:f.jsx("img",{src:c.coverUrl,alt:"",className:"w-full h-full object-cover"})}),f.jsxs("div",{className:"flex-1 space-y-4 text-center md:text-left",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2",children:[f.jsxs("div",{className:"flex items-center space-x-1 px-2.5 py-1 bg-red-500/10 border border-red-500/20 rounded-full",children:[f.jsx(ki,{className:"w-3 h-3 text-red-500"}),f.jsx("span",{className:"text-[10px] font-bold text-red-400 uppercase tracking-wider",children:"YouTube"})]}),f.jsxs("div",{className:"flex items-center space-x-1 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full",children:[f.jsx(Zr,{className:"w-3 h-3 text-emerald-400"}),f.jsx("span",{className:"text-[10px] font-bold text-emerald-400 uppercase tracking-wider",children:"Sem Anúncios / No-Cookie"})]})]}),f.jsx("h3",{className:"text-xl font-bold text-white leading-tight",children:c.title}),f.jsx("p",{className:"text-zinc-500",children:c.artist}),d&&f.jsxs("p",{className:"text-xs text-emerald-400/90 font-medium flex items-center justify-center md:justify-start gap-1 pt-1",children:[f.jsx(Zr,{className:"w-3.5 h-3.5"}),"Rastreadores de anúncios e tokens de perfil foram removidos."]})]}),f.jsxs("div",{className:"flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2",children:[f.jsx(Xe,{onClick:w,className:"bg-blue-600 hover:bg-blue-700 text-white font-bold h-11 px-6 rounded-xl",children:"Salvar na Biblioteca"}),f.jsx(Xe,{variant:"ghost",onClick:()=>l(null),className:"text-zinc-500 hover:text-white h-11",children:"Cancelar"})]})]})]})}),!c&&!i&&f.jsxs("div",{className:"py-12 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 opacity-70",children:[f.jsx(nc,{className:"w-12 h-12 text-zinc-700"}),f.jsx("p",{className:"text-sm text-zinc-500 max-w-sm",children:"Insira um link do YouTube para adicionar à biblioteca."})]})]}),f.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[f.jsxs("div",{className:"p-6 md:p-8 bg-zinc-900/50 rounded-3xl border border-white/5 space-y-3",children:[f.jsx("div",{className:"w-10 h-10 bg-red-600/10 rounded-xl flex items-center justify-center",children:f.jsx(Zr,{className:"w-5 h-5 text-emerald-500"})}),f.jsx("h4",{className:"text-lg font-bold text-white",children:"URLs sem Anúncios"}),f.jsx("p",{className:"text-xs md:text-sm text-zinc-500 leading-relaxed",children:"As URLs importadas para o player têm rastreadores e cookies removidos automaticamente para máxima estabilidade e privacidade."})]}),f.jsxs("div",{className:"p-6 md:p-8 bg-zinc-900/50 rounded-3xl border border-white/5 space-y-3",children:[f.jsx("div",{className:"w-10 h-10 bg-blue-600/10 rounded-xl flex items-center justify-center",children:f.jsx(Qr,{className:"w-5 h-5 text-blue-500"})}),f.jsx("h4",{className:"text-lg font-bold text-white",children:"Coleção Unificada"}),f.jsx("p",{className:"text-xs md:text-sm text-zinc-500 leading-relaxed",children:"Vídeos do YouTube reproduzem integrados na mesma interface dos seus arquivos de áudio locais, com controles de reprodução completos."})]})]})]})}function p3({activeTab:n,setActiveTab:r,id:i}){const s=[{id:"home",icon:B0,label:"Início"},{id:"library",icon:L0,label:"Biblioteca"},{id:"mixer",icon:op,label:"Mixer"},{id:"youtube",icon:nc,label:"YouTube"},{id:"upload",icon:rp,label:"Upload"}];return f.jsx("nav",{id:i,className:"md:hidden fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-2xl border-t border-white/5 px-4 pb-8 pt-3 z-50 flex items-center justify-around",children:s.map(c=>f.jsxs("button",{onClick:()=>r(c.id),className:"flex flex-col items-center space-y-1",children:[f.jsx(c.icon,{className:Et("w-6 h-6 transition-colors",n===c.id?"text-blue-500":"text-zinc-500")}),f.jsx("span",{className:Et("text-[10px] font-medium transition-colors",n===c.id?"text-white":"text-zinc-500"),children:c.label})]},c.id))})}class j0 extends M.Component{constructor(r){super(r),this.state={hasError:!1,error:null}}static getDerivedStateFromError(r){return{hasError:!0,error:r}}componentDidCatch(r,i){console.error("Uncaught error:",r,i)}render(){var r,i;if(this.state.hasError){let s="Ocorreu um erro inesperado no aplicativo.",c=!1;try{if((r=this.state.error)!=null&&r.message){const l=JSON.parse(this.state.error.message);l.error&&l.error.includes("insufficient permissions")?(s=`Erro de permissão no Firestore (${l.operationType} em ${l.path}). Verifique as regras de segurança.`,c=!0):s=l.error||s}}catch{s=((i=this.state.error)==null?void 0:i.message)||s}return f.jsxs("div",{className:"flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-zinc-100 p-6 text-center relative overflow-hidden",children:[f.jsx("div",{className:"absolute inset-0 pointer-events-none overflow-hidden z-0",children:f.jsx("div",{className:"absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-600/10 blur-[120px] rounded-full"})}),f.jsxs("div",{className:"z-10 bg-white/5 backdrop-blur-2xl p-12 rounded-[40px] border border-white/10 shadow-2xl max-w-lg w-full",children:[f.jsx("div",{className:"w-20 h-20 bg-red-600/20 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-500/20",children:f.jsx(q0,{className:"w-10 h-10 text-red-500"})}),f.jsx("h1",{className:"text-3xl font-black mb-4 tracking-tight",children:"Ops! Algo deu errado."}),f.jsx("p",{className:"text-zinc-500 mb-10 font-medium leading-relaxed",children:s}),f.jsxs("div",{className:"flex flex-col space-y-4",children:[f.jsx(Xe,{onClick:()=>window.location.reload(),className:"bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-2xl text-lg shadow-xl shadow-blue-600/20 h-auto",children:"Recarregar Aplicativo"}),c&&f.jsx("p",{className:"text-[10px] text-zinc-600 font-bold uppercase tracking-widest",children:"Dica: Verifique se você está logado corretamente."})]})]})]})}return this.props.children}}var m3=(n,r,i,s,c,l,d,p)=>{let g=document.documentElement,v=["light","dark"];function w(x){(Array.isArray(n)?n:[n]).forEach(k=>{let b=k==="class",E=b&&l?c.map(y=>l[y]||y):c;b?(g.classList.remove(...E),g.classList.add(l&&l[x]?l[x]:x)):g.setAttribute(k,x)}),h(x)}function h(x){p&&v.includes(x)&&(g.style.colorScheme=x)}function _(){return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(s)w(s);else try{let x=localStorage.getItem(r)||i,k=d&&x==="system"?_():x;w(k)}catch{}},h3=M.createContext(void 0),g3={setTheme:n=>{},themes:[]},v3=()=>{var n;return(n=M.useContext(h3))!=null?n:g3};M.memo(({forcedTheme:n,storageKey:r,attribute:i,enableSystem:s,enableColorScheme:c,defaultTheme:l,value:d,themes:p,nonce:g,scriptProps:v})=>{let w=JSON.stringify([i,r,l,n,p,d,s,c]).slice(1,-1);return M.createElement("script",{...v,suppressHydrationWarning:!0,nonce:typeof window>"u"?g:"",dangerouslySetInnerHTML:{__html:`(${m3.toString()})(${w})`}})});const b3=({...n})=>{const{theme:r="system"}=v3();return f.jsx(PS,{theme:r,className:"toaster group",icons:{success:f.jsx(Qr,{className:"size-4"}),info:f.jsx(N2,{className:"size-4"}),warning:f.jsx(q0,{className:"size-4"}),error:f.jsx(j2,{className:"size-4"}),loading:f.jsx(aa,{className:"size-4 animate-spin"})},style:{"--normal-bg":"var(--popover)","--normal-text":"var(--popover-foreground)","--normal-border":"var(--border)","--border-radius":"var(--radius)"},toastOptions:{classNames:{toast:"cn-toast"}},...n})},Vy=M.createContext(void 0);function zc(){const n=M.useContext(Vy);if(n===void 0)throw new Error(wa(53));return n}let yc=(function(n){return n.scrollAreaCornerHeight="--scroll-area-corner-height",n.scrollAreaCornerWidth="--scroll-area-corner-width",n})({});const Zl=500,N0=16;function Zn(n,r,i){if(!n)return 0;const s=getComputedStyle(n),c=i==="x"?"Inline":"Block";return i==="x"&&r==="margin"?parseFloat(s[`${r}InlineStart`])*2:parseFloat(s[`${r}${c}Start`])+parseFloat(s[`${r}${c}End`])}let x3=(function(n){return n.orientation="data-orientation",n.hovering="data-hovering",n.scrolling="data-scrolling",n.hasOverflowX="data-has-overflow-x",n.hasOverflowY="data-has-overflow-y",n.overflowXStart="data-overflow-x-start",n.overflowXEnd="data-overflow-x-end",n.overflowYStart="data-overflow-y-start",n.overflowYEnd="data-overflow-y-end",n})({});const Kl="base-ui-disable-scrollbar",Yy={className:Kl,getElement(n){return f.jsx("style",{nonce:n,href:Kl,precedence:"base-ui:low",children:`.${Kl}{scrollbar-width:none}.${Kl}::-webkit-scrollbar{display:none}`})}};let Yr=(function(n){return n.scrolling="data-scrolling",n.hasOverflowX="data-has-overflow-x",n.hasOverflowY="data-has-overflow-y",n.overflowXStart="data-overflow-x-start",n.overflowXEnd="data-overflow-x-end",n.overflowYStart="data-overflow-y-start",n.overflowYEnd="data-overflow-y-end",n})({});const Lp={hasOverflowX:n=>n?{[Yr.hasOverflowX]:""}:null,hasOverflowY:n=>n?{[Yr.hasOverflowY]:""}:null,overflowXStart:n=>n?{[Yr.overflowXStart]:""}:null,overflowXEnd:n=>n?{[Yr.overflowXEnd]:""}:null,overflowYStart:n=>n?{[Yr.overflowYStart]:""}:null,overflowYEnd:n=>n?{[Yr.overflowYEnd]:""}:null,cornerHidden:()=>null},y3=M.createContext(void 0),w3={disableStyleElements:!1};function E3(){return M.useContext(y3)??w3}const S3={x:0,y:0},R0={width:0,height:0},k3={xStart:!1,xEnd:!1,yStart:!1,yEnd:!1},T3={x:!0,y:!0,corner:!0},_3=M.forwardRef(function(r,i){const{render:s,className:c,overflowEdgeThreshold:l,style:d,...p}=r,g=A3(l),v=Mp(),w=ba(),h=ba(),{nonce:_,disableStyleElements:x}=E3(),[k,b]=M.useState(!1),[E,y]=M.useState(!1),[T,j]=M.useState(!1),[N,R]=M.useState(!1),[U,L]=M.useState(!1),[z,P]=M.useState(R0),[K,oe]=M.useState(R0),[B,Z]=M.useState(k3),[S,D]=M.useState(T3),I=M.useRef(null),V=M.useRef(null),W=M.useRef(null),O=M.useRef(null),F=M.useRef(null),X=M.useRef(null),H=M.useRef(null),te=M.useRef(!1),$=M.useRef(0),J=M.useRef(0),ce=M.useRef(0),Se=M.useRef(0),ue=M.useRef("vertical"),Ee=M.useRef(S3),Re=et(fe=>{const pe=fe.x-Ee.current.x,ae=fe.y-Ee.current.y;Ee.current=fe,ae!==0&&(j(!0),w.start(Zl,()=>{j(!1)})),pe!==0&&(y(!0),h.start(Zl,()=>{y(!1)}))}),Me=et(fe=>{fe.button===0&&(te.current=!0,$.current=fe.clientY,J.current=fe.clientX,ue.current=fe.currentTarget.getAttribute(x3.orientation),V.current&&(ce.current=V.current.scrollTop,Se.current=V.current.scrollLeft),F.current&&ue.current==="vertical"&&F.current.setPointerCapture(fe.pointerId),X.current&&ue.current==="horizontal"&&X.current.setPointerCapture(fe.pointerId))}),Ne=et(fe=>{if(!te.current)return;const pe=fe.clientY-$.current,ae=fe.clientX-J.current;if(V.current){const re=V.current.scrollHeight,de=V.current.clientHeight,ne=V.current.scrollWidth,ge=V.current.clientWidth;if(F.current&&W.current&&ue.current==="vertical"){const Ae=Zn(W.current,"padding","y"),Ce=Zn(F.current,"margin","y"),Be=F.current.offsetHeight,We=W.current.offsetHeight-Be-Ae-Ce,Je=pe/We;V.current.scrollTop=ce.current+Je*(re-de),fe.preventDefault(),j(!0),w.start(Zl,()=>{j(!1)})}if(X.current&&O.current&&ue.current==="horizontal"){const Ae=Zn(O.current,"padding","x"),Ce=Zn(X.current,"margin","x"),Be=X.current.offsetWidth,We=O.current.offsetWidth-Be-Ae-Ce,Je=ae/We;V.current.scrollLeft=Se.current+Je*(ne-ge),fe.preventDefault(),y(!0),h.start(Zl,()=>{y(!1)})}}}),je=et(fe=>{te.current=!1,F.current&&ue.current==="vertical"&&F.current.releasePointerCapture(fe.pointerId),X.current&&ue.current==="horizontal"&&X.current.releasePointerCapture(fe.pointerId)});function C(fe){R(fe.pointerType==="touch")}function be(fe){if(C(fe),fe.pointerType!=="touch"){const pe=ot(I.current,fe.target);b(pe)}}const se=M.useMemo(()=>({scrolling:E||T,hasOverflowX:!S.x,hasOverflowY:!S.y,overflowXStart:B.xStart,overflowXEnd:B.xEnd,overflowYStart:B.yStart,overflowYEnd:B.yEnd,cornerHidden:S.corner}),[E,T,S.x,S.y,S.corner,B]),G={role:"presentation",onPointerEnter:be,onPointerMove:be,onPointerDown:C,onPointerLeave(){b(!1)},style:{position:"relative",[yc.scrollAreaCornerHeight]:`${z.height}px`,[yc.scrollAreaCornerWidth]:`${z.width}px`}},Y=ra("div",r,{state:se,ref:[i,I],props:[G,p],stateAttributesMapping:Lp}),Q=M.useMemo(()=>({handlePointerDown:Me,handlePointerMove:Ne,handlePointerUp:je,handleScroll:Re,cornerSize:z,setCornerSize:P,thumbSize:K,setThumbSize:oe,hasMeasuredScrollbar:U,setHasMeasuredScrollbar:L,touchModality:N,cornerRef:H,scrollingX:E,setScrollingX:y,scrollingY:T,setScrollingY:j,hovering:k,setHovering:b,viewportRef:V,rootRef:I,scrollbarYRef:W,scrollbarXRef:O,thumbYRef:F,thumbXRef:X,rootId:v,hiddenState:S,setHiddenState:D,overflowEdges:B,setOverflowEdges:Z,viewportState:se,overflowEdgeThreshold:g}),[Me,Ne,je,Re,z,K,U,N,E,y,T,j,k,b,v,S,B,se,g]);return f.jsxs(Vy.Provider,{value:Q,children:[!x&&Yy.getElement(_),Y]})});function A3(n){if(typeof n=="number"){const r=Math.max(0,n);return{xStart:r,xEnd:r,yStart:r,yEnd:r}}return{xStart:Math.max(0,(n==null?void 0:n.xStart)||0),xEnd:Math.max(0,(n==null?void 0:n.xEnd)||0),yStart:Math.max(0,(n==null?void 0:n.yStart)||0),yEnd:Math.max(0,(n==null?void 0:n.yEnd)||0)}}const C3=M.createContext(void 0);function Gr(n,r=Number.MIN_SAFE_INTEGER,i=Number.MAX_SAFE_INTEGER){return Math.max(r,Math.min(n,i))}let Si=(function(n){return n.scrollAreaOverflowXStart="--scroll-area-overflow-x-start",n.scrollAreaOverflowXEnd="--scroll-area-overflow-x-end",n.scrollAreaOverflowYStart="--scroll-area-overflow-y-start",n.scrollAreaOverflowYEnd="--scroll-area-overflow-y-end",n})({});const O0=1;function z0(n,r){if(r<=0)return 0;const i=Gr(n,0,r),s=i,c=r-i,l=s<=O0,d=c<=O0;return l&&d?s<=c?0:r:l?0:d?r:i}let M0=!1;function j3(){M0||xp||(typeof CSS<"u"&&"registerProperty"in CSS&&[Si.scrollAreaOverflowXStart,Si.scrollAreaOverflowXEnd,Si.scrollAreaOverflowYStart,Si.scrollAreaOverflowYEnd].forEach(n=>{try{CSS.registerProperty({name:n,syntax:"<length>",inherits:!1,initialValue:"0px"})}catch{}}),M0=!0)}const N3=M.forwardRef(function(r,i){const{render:s,className:c,style:l,...d}=r,{viewportRef:p,scrollbarYRef:g,scrollbarXRef:v,thumbYRef:w,thumbXRef:h,cornerRef:_,cornerSize:x,setCornerSize:k,setThumbSize:b,rootId:E,setHiddenState:y,hiddenState:T,setHasMeasuredScrollbar:j,handleScroll:N,setHovering:R,setOverflowEdges:U,overflowEdges:L,overflowEdgeThreshold:z,scrollingX:P,scrollingY:K}=zc(),oe=Dp(),B=M.useRef(!0),Z=M.useRef([NaN,NaN,NaN,NaN]),S=ba(),D=ba(),I=et(()=>{const H=p.current,te=g.current,$=v.current,J=w.current,ce=h.current,Se=_.current;if(!H)return;const ue=H.scrollHeight,Ee=H.scrollWidth,Re=H.clientHeight,Me=H.clientWidth,Ne=H.scrollTop,je=H.scrollLeft,C=Z.current,be=Number.isNaN(C[0]);if(C[0]=Re,C[1]=ue,C[2]=Me,C[3]=Ee,be&&j(!0),ue===0||Ee===0)return;const se=R3(H),G=se.y,Y=se.x,Q=Me/Ee,fe=Re/ue,pe=Math.max(0,Ee-Me),ae=Math.max(0,ue-Re);let re=0,de=0;if(!Y){let Ye=0;oe==="rtl"?Ye=Gr(-je,0,pe):Ye=Gr(je,0,pe),re=z0(Ye,pe),de=pe-re}const ne=G?0:Gr(Ne,0,ae),ge=G?0:z0(ne,ae),Ae=G?0:ae-ge,Ce=Y?0:Me,Be=G?0:Re;let We=0,Je=0;!Y&&!G&&(We=(te==null?void 0:te.offsetWidth)||0,Je=($==null?void 0:$.offsetHeight)||0);const mt=x.width===0&&x.height===0,He=mt?We:0,ye=mt?Je:0,_e=Zn($,"padding","x"),Oe=Zn(te,"padding","y"),Ze=Zn(ce,"margin","x"),St=Zn(J,"margin","y"),ht=Ce-_e-Ze,Fe=Be-Oe-St,Qe=$?Math.min($.offsetWidth-He,ht):ht,vt=te?Math.min(te.offsetHeight-ye,Fe):Fe,tt=Math.max(N0,Qe*Q),Le=Math.max(N0,vt*fe);if(b(Ye=>Ye.height===Le&&Ye.width===tt?Ye:{width:tt,height:Le}),te&&J){const Ye=te.offsetHeight-Le-Oe-St,Tt=ue-Re,at=Tt===0?0:Ne/Tt,Dt=Math.min(Ye,Math.max(0,at*Ye));J.style.transform=`translate3d(0,${Dt}px,0)`}if($&&ce){const Ye=$.offsetWidth-tt-_e-Ze,Tt=Ee-Me,at=Tt===0?0:je/Tt,Dt=oe==="rtl"?Gr(at*Ye,-Ye,0):Gr(at*Ye,0,Ye);ce.style.transform=`translate3d(${Dt}px,0,0)`}const Ke=[[Si.scrollAreaOverflowXStart,re],[Si.scrollAreaOverflowXEnd,de],[Si.scrollAreaOverflowYStart,ge],[Si.scrollAreaOverflowYEnd,Ae]];for(const[Ye,Tt]of Ke)H.style.setProperty(Ye,`${Tt}px`);Se&&(Y||G?k({width:0,height:0}):!Y&&!G&&k({width:We,height:Je})),y(Ye=>O3(Ye,se));const ct={xStart:!Y&&re>z.xStart,xEnd:!Y&&de>z.xEnd,yStart:!G&&ge>z.yStart,yEnd:!G&&Ae>z.yEnd};U(Ye=>Ye.xStart===ct.xStart&&Ye.xEnd===ct.xEnd&&Ye.yStart===ct.yStart&&Ye.yEnd===ct.yEnd?Ye:ct)});it(()=>{p.current&&j3()},[p]),it(()=>{queueMicrotask(I)},[I,T,oe]),it(()=>{var H;(H=p.current)!=null&&H.matches(":hover")&&R(!0)},[p,R]),M.useEffect(()=>{const H=p.current;if(typeof ResizeObserver>"u"||!H)return;let te=!1;const $=new ResizeObserver(()=>{if(!te){te=!0;const J=Z.current;if(J[0]===H.clientHeight&&J[1]===H.scrollHeight&&J[2]===H.clientWidth&&J[3]===H.scrollWidth)return}I()});return $.observe(H),D.start(0,()=>{const J=H.getAnimations({subtree:!0});J.length!==0&&Promise.allSettled(J.map(ce=>ce.finished)).then(I).catch(()=>{})}),()=>{$.disconnect(),D.clear()}},[I,p,D]);function V(){B.current=!1}const W={role:"presentation",...E&&{"data-id":`${E}-viewport`},tabIndex:T.x&&T.y?-1:0,className:Yy.className,style:{overflow:"scroll"},onScroll(){p.current&&(I(),B.current||N({x:p.current.scrollLeft,y:p.current.scrollTop}),S.start(100,()=>{B.current=!0}))},onWheel:V,onTouchMove:V,onPointerMove:V,onPointerEnter:V,onKeyDown:V},O=M.useMemo(()=>({scrolling:P||K,hasOverflowX:!T.x,hasOverflowY:!T.y,overflowXStart:L.xStart,overflowXEnd:L.xEnd,overflowYStart:L.yStart,overflowYEnd:L.yEnd,cornerHidden:T.corner}),[P,K,T.x,T.y,T.corner,L]),F=ra("div",r,{ref:[i,p],state:O,props:[W,d],stateAttributesMapping:Lp}),X=M.useMemo(()=>({computeThumbPosition:I}),[I]);return f.jsx(C3.Provider,{value:X,children:F})});function R3(n){const r=n.clientHeight>=n.scrollHeight,i=n.clientWidth>=n.scrollWidth;return{y:r,x:i,corner:r||i}}function O3(n,r){return n.y===r.y&&n.x===r.x&&n.corner===r.corner?n:r}const Gy=M.createContext(void 0);function z3(){const n=M.useContext(Gy);if(n===void 0)throw new Error(wa(54));return n}let wc=(function(n){return n.scrollAreaThumbHeight="--scroll-area-thumb-height",n.scrollAreaThumbWidth="--scroll-area-thumb-width",n})({});const M3=M.forwardRef(function(r,i){const{render:s,className:c,orientation:l="vertical",keepMounted:d=!1,style:p,...g}=r,{hovering:v,scrollingX:w,scrollingY:h,hiddenState:_,overflowEdges:x,scrollbarYRef:k,scrollbarXRef:b,viewportRef:E,thumbYRef:y,thumbXRef:T,handlePointerDown:j,handlePointerUp:N,rootId:R,thumbSize:U,hasMeasuredScrollbar:L}=zc(),z={hovering:v,scrolling:{horizontal:w,vertical:h}[l],orientation:l,hasOverflowX:!_.x,hasOverflowY:!_.y,overflowXStart:x.xStart,overflowXEnd:x.xEnd,overflowYStart:x.yStart,overflowYEnd:x.yEnd,cornerHidden:_.corner},P=Dp(),K=!L&&!d;M.useEffect(()=>{const I=E.current,V=l==="vertical"?k.current:b.current;if(!V)return;function W(O){if(!(!I||!V||O.ctrlKey)){if(O.preventDefault(),l==="vertical"){if(I.scrollTop===0&&O.deltaY<0)return}else if(I.scrollLeft===0&&O.deltaX<0)return;if(l==="vertical"){if(I.scrollTop===I.scrollHeight-I.clientHeight&&O.deltaY>0)return}else if(I.scrollLeft===I.scrollWidth-I.clientWidth&&O.deltaX>0)return;l==="vertical"?I.scrollTop+=O.deltaY:I.scrollLeft+=O.deltaX}}return pt(V,"wheel",W,{passive:!1})},[l,b,k,E]);const oe={...R&&{"data-id":`${R}-scrollbar`},onPointerDown(I){if(I.button!==0)return;const V=Kn(I.nativeEvent),W=l==="vertical"?y.current:T.current;if(!(W&&ot(W,V))&&E.current){if(y.current&&k.current&&l==="vertical"){const O=Zn(y.current,"margin","y"),F=Zn(k.current,"padding","y"),X=y.current.offsetHeight,H=k.current.getBoundingClientRect(),te=I.clientY-H.top-X/2-F+O/2,$=E.current.scrollHeight,J=E.current.clientHeight,ce=k.current.offsetHeight-X-F-O,ue=te/ce*($-J);E.current.scrollTop=ue}if(T.current&&b.current&&l==="horizontal"){const O=Zn(T.current,"margin","x"),F=Zn(b.current,"padding","x"),X=T.current.offsetWidth,H=b.current.getBoundingClientRect(),te=I.clientX-H.left-X/2-F+O/2,$=E.current.scrollWidth,J=E.current.clientWidth,ce=b.current.offsetWidth-X-F-O,Se=te/ce;let ue;P==="rtl"?(ue=(1-Se)*($-J),E.current.scrollLeft<=0&&(ue=-ue)):ue=Se*($-J),E.current.scrollLeft=ue}j(I)}},onPointerUp:N,style:{position:"absolute",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",visibility:K?"hidden":void 0,...l==="vertical"&&{top:0,bottom:`var(${yc.scrollAreaCornerHeight})`,insetInlineEnd:0,[wc.scrollAreaThumbHeight]:`${U.height}px`},...l==="horizontal"&&{insetInlineStart:0,insetInlineEnd:`var(${yc.scrollAreaCornerWidth})`,bottom:0,[wc.scrollAreaThumbWidth]:`${U.width}px`}}},B=ra("div",r,{ref:[i,l==="vertical"?k:b],state:z,props:[oe,g],stateAttributesMapping:Lp}),Z=M.useMemo(()=>({orientation:l}),[l]),S=l==="vertical"?_.y:_.x;return d||!S?f.jsx(Gy.Provider,{value:Z,children:B}):null}),D3=M.forwardRef(function(r,i){const{render:s,className:c,style:l,...d}=r,{thumbYRef:p,thumbXRef:g,handlePointerDown:v,handlePointerMove:w,handlePointerUp:h,setScrollingX:_,setScrollingY:x,hasMeasuredScrollbar:k}=zc(),{orientation:b}=z3();return ra("div",r,{ref:[i,b==="vertical"?p:g],state:{orientation:b},props:[{onPointerDown:v,onPointerMove:w,onPointerUp(T){b==="vertical"&&x(!1),b==="horizontal"&&_(!1),h(T)},style:{visibility:k?void 0:"hidden",...b==="vertical"&&{height:`var(${wc.scrollAreaThumbHeight})`},...b==="horizontal"&&{width:`var(${wc.scrollAreaThumbWidth})`}}},d]})}),I3=M.forwardRef(function(r,i){const{render:s,className:c,style:l,...d}=r,{cornerRef:p,cornerSize:g,hiddenState:v}=zc(),w=ra("div",r,{ref:[i,p],props:[{style:{position:"absolute",bottom:0,insetInlineEnd:0,width:g.width,height:g.height}},d]});return v.corner?null:w});function B3({className:n,children:r,...i}){return f.jsxs(_3,{"data-slot":"scroll-area",className:vs("relative",n),...i,children:[f.jsx(N3,{"data-slot":"scroll-area-viewport",className:"size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",children:r}),f.jsx(L3,{}),f.jsx(I3,{})]})}function L3({className:n,orientation:r="vertical",...i}){return f.jsx(M3,{"data-slot":"scroll-area-scrollbar","data-orientation":r,orientation:r,className:vs("flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent",n),...i,children:f.jsx(D3,{"data-slot":"scroll-area-thumb",className:"relative flex-1 rounded-full bg-border"})})}function U3(){const[n,r]=M.useState(typeof navigator<"u"?navigator.onLine:!0);return M.useEffect(()=>{const i=()=>r(!0),s=()=>r(!1);return window.addEventListener("online",i),window.addEventListener("offline",s),()=>{window.removeEventListener("online",i),window.removeEventListener("offline",s)}},[]),n}function P3(){const{user:n,loading:r}=ar(),i=U3(),[s,c]=M.useState("home"),[l,d]=M.useState(null),[p,g]=M.useState(!1),[v,w]=M.useState([]),h=async()=>{try{const y=(await ls()).sort((T,j)=>(j.createdAt||0)-(T.createdAt||0));w(y),d(T=>{if(!T)return T;const j=y.find(N=>N.id===T.id);return j&&j.coverUrl!==T.coverUrl?j:T}),Ny(y).then(T=>{T&&window.dispatchEvent(new CustomEvent("songs-updated"))}).catch(()=>{})}catch(E){console.error("Error loading local songs:",E)}};M.useEffect(()=>{h(),window.addEventListener("songs-updated",h);const E=T=>{T.detail&&_(T.detail)},y=T=>{T.detail&&b(T.detail)};return window.addEventListener("play-song",E),window.addEventListener("navigate-tab",y),()=>{window.removeEventListener("songs-updated",h),window.removeEventListener("play-song",E),window.removeEventListener("navigate-tab",y)}},[n]),M.useEffect(()=>{const E=()=>{window.location.hash==="#library"&&c("library")};return E(),window.addEventListener("hashchange",E),()=>window.removeEventListener("hashchange",E)},[]);const _=E=>{d(E),g(!0)},x=()=>{if(!l||v.length===0)return;const y=(v.findIndex(T=>T.id===l.id)+1)%v.length;d(v[y]),g(!0)},k=()=>{if(!l||v.length===0)return;const y=(v.findIndex(T=>T.id===l.id)-1+v.length)%v.length;d(v[y]),g(!0)},b=E=>{c(E),E==="mixer"&&p&&g(!1)};return r?f.jsx("div",{className:"flex items-center justify-center min-h-screen bg-[#0a0a0a] text-white",children:f.jsx(aa,{className:"w-10 h-10 animate-spin text-blue-500"})}):n?f.jsx(j0,{children:f.jsxs("div",{className:"flex flex-col h-screen bg-[#0a0a0a] text-zinc-100 overflow-hidden font-sans selection:bg-blue-500/30",children:[!i&&f.jsxs("div",{className:"fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-amber-500/90 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-black shadow-2xl border border-amber-300",children:[f.jsx("span",{className:"h-2 w-2 rounded-full bg-black animate-pulse"}),"Modo Offline Ativo — Reproduzindo Arquivos Locais"]}),f.jsxs("div",{className:"fixed inset-0 pointer-events-none overflow-hidden z-0",children:[f.jsx("div",{className:"absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"}),f.jsx("div",{className:"absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"})]}),f.jsxs("div",{id:"main-content-layout",className:"flex flex-1 overflow-hidden z-10 relative flex-col md:flex-row",children:[f.jsx(FS,{id:"main-sidebar",activeTab:s,setActiveTab:b,className:"hidden md:flex"}),f.jsx("main",{id:"main-content-area",className:"flex-1 overflow-hidden relative",children:f.jsx(B3,{id:"main-scroll-area",className:"h-full",children:f.jsxs("div",{id:"content-container",className:"max-w-[1600px] mx-auto pb-48 md:pb-32",children:[s==="home"&&f.jsx($4,{songs:v,onPlay:_}),s==="library"&&f.jsx(nA,{onPlay:_,currentSong:l}),s==="mixer"&&f.jsx(aA,{}),s==="youtube"&&f.jsx(f3,{}),s==="upload"&&f.jsx(e3,{}),s==="liked"&&f.jsxs("div",{className:"p-12 text-center",children:[f.jsx("div",{className:"w-20 h-20 bg-zinc-900/50 rounded-full flex items-center justify-center mx-auto mb-6 border border-zinc-800",children:f.jsx(aa,{className:"w-8 h-8 text-zinc-600"})}),f.jsx("h2",{className:"text-2xl font-semibold text-white mb-2",children:"Músicas Curtidas"}),f.jsx("p",{className:"text-zinc-500",children:"Esta funcionalidade estará disponível em breve."})]})]})})})]}),f.jsxs("div",{id:"player-controls-container",className:"z-20",children:[f.jsx(J4,{id:"audio-player",currentSong:l,isPlaying:p,setIsPlaying:g,onNext:x,onPrevious:k}),f.jsx(p3,{id:"mobile-navigation",activeTab:s,setActiveTab:b})]}),f.jsx(b3,{theme:"dark",position:"top-center"})]})}):f.jsx(j0,{children:f.jsx(qS,{})})}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>{console.log("[PWA] Service Worker registrado com sucesso:",n.scope)}).catch(n=>{console.warn("[PWA] Falha ao registrar Service Worker:",n)})});nE.createRoot(document.getElementById("root")).render(f.jsx(M.StrictMode,{children:f.jsx(qE,{children:f.jsx(P3,{})})}));
