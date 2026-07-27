var oM=Object.defineProperty;var lM=(r,t,n)=>t in r?oM(r,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[t]=n;var Et=(r,t,n)=>lM(r,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var Kh={exports:{}},ol={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function cM(){if(Uv)return ol;Uv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var f=null;if(c!==void 0&&(f=""+c),o.key!==void 0&&(f=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:r,type:a,key:f,ref:o!==void 0?o:null,props:c}}return ol.Fragment=t,ol.jsx=n,ol.jsxs=n,ol}var Nv;function uM(){return Nv||(Nv=1,Kh.exports=cM()),Kh.exports}var wt=uM(),Qh={exports:{}},ll={},Jh={exports:{}},$h={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ov;function fM(){return Ov||(Ov=1,(function(r){function t(U,X){var W=U.length;U.push(X);t:for(;0<W;){var yt=W-1>>>1,bt=U[yt];if(0<o(bt,X))U[yt]=X,U[W]=bt,W=yt;else break t}}function n(U){return U.length===0?null:U[0]}function a(U){if(U.length===0)return null;var X=U[0],W=U.pop();if(W!==X){U[0]=W;t:for(var yt=0,bt=U.length,P=bt>>>1;yt<P;){var it=2*(yt+1)-1,Mt=U[it],K=it+1,ot=U[K];if(0>o(Mt,W))K<bt&&0>o(ot,Mt)?(U[yt]=ot,U[K]=W,yt=K):(U[yt]=Mt,U[it]=W,yt=it);else if(K<bt&&0>o(ot,W))U[yt]=ot,U[K]=W,yt=K;else break t}}return X}function o(U,X){var W=U.sortIndex-X.sortIndex;return W!==0?W:U.id-X.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var f=Date,h=f.now();r.unstable_now=function(){return f.now()-h}}var p=[],m=[],g=1,v=null,x=3,M=!1,E=!1,T=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function b(U){for(var X=n(m);X!==null;){if(X.callback===null)a(m);else if(X.startTime<=U)a(m),X.sortIndex=X.expirationTime,t(p,X);else break;X=n(m)}}function Z(U){if(T=!1,b(U),!E)if(n(p)!==null)E=!0,F||(F=!0,rt());else{var X=n(m);X!==null&&J(Z,X.startTime-U)}}var F=!1,z=-1,V=5,L=-1;function R(){return y?!0:!(r.unstable_now()-L<V)}function H(){if(y=!1,F){var U=r.unstable_now();L=U;var X=!0;try{t:{E=!1,T&&(T=!1,O(z),z=-1),M=!0;var W=x;try{e:{for(b(U),v=n(p);v!==null&&!(v.expirationTime>U&&R());){var yt=v.callback;if(typeof yt=="function"){v.callback=null,x=v.priorityLevel;var bt=yt(v.expirationTime<=U);if(U=r.unstable_now(),typeof bt=="function"){v.callback=bt,b(U),X=!0;break e}v===n(p)&&a(p),b(U)}else a(p);v=n(p)}if(v!==null)X=!0;else{var P=n(m);P!==null&&J(Z,P.startTime-U),X=!1}}break t}finally{v=null,x=W,M=!1}X=void 0}}finally{X?rt():F=!1}}}var rt;if(typeof D=="function")rt=function(){D(H)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,tt=$.port2;$.port1.onmessage=H,rt=function(){tt.postMessage(null)}}else rt=function(){_(H,0)};function J(U,X){z=_(function(){U(r.unstable_now())},X)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(U){U.callback=null},r.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<U?Math.floor(1e3/U):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(U){switch(x){case 1:case 2:case 3:var X=3;break;default:X=x}var W=x;x=X;try{return U()}finally{x=W}},r.unstable_requestPaint=function(){y=!0},r.unstable_runWithPriority=function(U,X){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var W=x;x=U;try{return X()}finally{x=W}},r.unstable_scheduleCallback=function(U,X,W){var yt=r.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?yt+W:yt):W=yt,U){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=W+bt,U={id:g++,callback:X,priorityLevel:U,startTime:W,expirationTime:bt,sortIndex:-1},W>yt?(U.sortIndex=W,t(m,U),n(p)===null&&U===n(m)&&(T?(O(z),z=-1):T=!0,J(Z,W-yt))):(U.sortIndex=bt,t(p,U),E||M||(E=!0,F||(F=!0,rt()))),U},r.unstable_shouldYield=R,r.unstable_wrapCallback=function(U){var X=x;return function(){var W=x;x=X;try{return U.apply(this,arguments)}finally{x=W}}}})($h)),$h}var Pv;function hM(){return Pv||(Pv=1,Jh.exports=fM()),Jh.exports}var td={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function dM(){if(zv)return de;zv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.iterator;function M(P){return P===null||typeof P!="object"?null:(P=x&&P[x]||P["@@iterator"],typeof P=="function"?P:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,y={};function _(P,it,Mt){this.props=P,this.context=it,this.refs=y,this.updater=Mt||E}_.prototype.isReactComponent={},_.prototype.setState=function(P,it){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,it,"setState")},_.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function O(){}O.prototype=_.prototype;function D(P,it,Mt){this.props=P,this.context=it,this.refs=y,this.updater=Mt||E}var b=D.prototype=new O;b.constructor=D,T(b,_.prototype),b.isPureReactComponent=!0;var Z=Array.isArray;function F(){}var z={H:null,A:null,T:null,S:null},V=Object.prototype.hasOwnProperty;function L(P,it,Mt){var K=Mt.ref;return{$$typeof:r,type:P,key:it,ref:K!==void 0?K:null,props:Mt}}function R(P,it){return L(P.type,it,P.props)}function H(P){return typeof P=="object"&&P!==null&&P.$$typeof===r}function rt(P){var it={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(Mt){return it[Mt]})}var $=/\/+/g;function tt(P,it){return typeof P=="object"&&P!==null&&P.key!=null?rt(""+P.key):it.toString(36)}function J(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(F,F):(P.status="pending",P.then(function(it){P.status==="pending"&&(P.status="fulfilled",P.value=it)},function(it){P.status==="pending"&&(P.status="rejected",P.reason=it)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function U(P,it,Mt,K,ot){var mt=typeof P;(mt==="undefined"||mt==="boolean")&&(P=null);var pt=!1;if(P===null)pt=!0;else switch(mt){case"bigint":case"string":case"number":pt=!0;break;case"object":switch(P.$$typeof){case r:case t:pt=!0;break;case g:return pt=P._init,U(pt(P._payload),it,Mt,K,ot)}}if(pt)return ot=ot(P),pt=K===""?"."+tt(P,0):K,Z(ot)?(Mt="",pt!=null&&(Mt=pt.replace($,"$&/")+"/"),U(ot,it,Mt,"",function(se){return se})):ot!=null&&(H(ot)&&(ot=R(ot,Mt+(ot.key==null||P&&P.key===ot.key?"":(""+ot.key).replace($,"$&/")+"/")+pt)),it.push(ot)),1;pt=0;var Ot=K===""?".":K+":";if(Z(P))for(var Xt=0;Xt<P.length;Xt++)K=P[Xt],mt=Ot+tt(K,Xt),pt+=U(K,it,Mt,mt,ot);else if(Xt=M(P),typeof Xt=="function")for(P=Xt.call(P),Xt=0;!(K=P.next()).done;)K=K.value,mt=Ot+tt(K,Xt++),pt+=U(K,it,Mt,mt,ot);else if(mt==="object"){if(typeof P.then=="function")return U(J(P),it,Mt,K,ot);throw it=String(P),Error("Objects are not valid as a React child (found: "+(it==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":it)+"). If you meant to render a collection of children, use an array instead.")}return pt}function X(P,it,Mt){if(P==null)return P;var K=[],ot=0;return U(P,K,"","",function(mt){return it.call(Mt,mt,ot++)}),K}function W(P){if(P._status===-1){var it=P._result;it=it(),it.then(function(Mt){(P._status===0||P._status===-1)&&(P._status=1,P._result=Mt)},function(Mt){(P._status===0||P._status===-1)&&(P._status=2,P._result=Mt)}),P._status===-1&&(P._status=0,P._result=it)}if(P._status===1)return P._result.default;throw P._result}var yt=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var it=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(it))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},bt={map:X,forEach:function(P,it,Mt){X(P,function(){it.apply(this,arguments)},Mt)},count:function(P){var it=0;return X(P,function(){it++}),it},toArray:function(P){return X(P,function(it){return it})||[]},only:function(P){if(!H(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return de.Activity=v,de.Children=bt,de.Component=_,de.Fragment=n,de.Profiler=o,de.PureComponent=D,de.StrictMode=a,de.Suspense=p,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,de.__COMPILER_RUNTIME={__proto__:null,c:function(P){return z.H.useMemoCache(P)}},de.cache=function(P){return function(){return P.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(P,it,Mt){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var K=T({},P.props),ot=P.key;if(it!=null)for(mt in it.key!==void 0&&(ot=""+it.key),it)!V.call(it,mt)||mt==="key"||mt==="__self"||mt==="__source"||mt==="ref"&&it.ref===void 0||(K[mt]=it[mt]);var mt=arguments.length-2;if(mt===1)K.children=Mt;else if(1<mt){for(var pt=Array(mt),Ot=0;Ot<mt;Ot++)pt[Ot]=arguments[Ot+2];K.children=pt}return L(P.type,ot,K)},de.createContext=function(P){return P={$$typeof:f,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:c,_context:P},P},de.createElement=function(P,it,Mt){var K,ot={},mt=null;if(it!=null)for(K in it.key!==void 0&&(mt=""+it.key),it)V.call(it,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(ot[K]=it[K]);var pt=arguments.length-2;if(pt===1)ot.children=Mt;else if(1<pt){for(var Ot=Array(pt),Xt=0;Xt<pt;Xt++)Ot[Xt]=arguments[Xt+2];ot.children=Ot}if(P&&P.defaultProps)for(K in pt=P.defaultProps,pt)ot[K]===void 0&&(ot[K]=pt[K]);return L(P,mt,ot)},de.createRef=function(){return{current:null}},de.forwardRef=function(P){return{$$typeof:h,render:P}},de.isValidElement=H,de.lazy=function(P){return{$$typeof:g,_payload:{_status:-1,_result:P},_init:W}},de.memo=function(P,it){return{$$typeof:m,type:P,compare:it===void 0?null:it}},de.startTransition=function(P){var it=z.T,Mt={};z.T=Mt;try{var K=P(),ot=z.S;ot!==null&&ot(Mt,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(F,yt)}catch(mt){yt(mt)}finally{it!==null&&Mt.types!==null&&(it.types=Mt.types),z.T=it}},de.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},de.use=function(P){return z.H.use(P)},de.useActionState=function(P,it,Mt){return z.H.useActionState(P,it,Mt)},de.useCallback=function(P,it){return z.H.useCallback(P,it)},de.useContext=function(P){return z.H.useContext(P)},de.useDebugValue=function(){},de.useDeferredValue=function(P,it){return z.H.useDeferredValue(P,it)},de.useEffect=function(P,it){return z.H.useEffect(P,it)},de.useEffectEvent=function(P){return z.H.useEffectEvent(P)},de.useId=function(){return z.H.useId()},de.useImperativeHandle=function(P,it,Mt){return z.H.useImperativeHandle(P,it,Mt)},de.useInsertionEffect=function(P,it){return z.H.useInsertionEffect(P,it)},de.useLayoutEffect=function(P,it){return z.H.useLayoutEffect(P,it)},de.useMemo=function(P,it){return z.H.useMemo(P,it)},de.useOptimistic=function(P,it){return z.H.useOptimistic(P,it)},de.useReducer=function(P,it,Mt){return z.H.useReducer(P,it,Mt)},de.useRef=function(P){return z.H.useRef(P)},de.useState=function(P){return z.H.useState(P)},de.useSyncExternalStore=function(P,it,Mt){return z.H.useSyncExternalStore(P,it,Mt)},de.useTransition=function(){return z.H.useTransition()},de.version="19.2.8",de}var Bv;function Dp(){return Bv||(Bv=1,td.exports=dM()),td.exports}var ed={exports:{}},In={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function pM(){if(Iv)return In;Iv=1;var r=Dp();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var f=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,In.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},In.flushSync=function(p){var m=f.T,g=a.p;try{if(f.T=null,a.p=2,p)return p()}finally{f.T=m,a.p=g,a.d.f()}},In.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,a.d.C(p,m))},In.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},In.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,M=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?a.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:M}):g==="script"&&a.d.X(p,{crossOrigin:v,integrity:x,fetchPriority:M,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},In.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=h(m.as,m.crossOrigin);a.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&a.d.M(p)},In.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=h(g,m.crossOrigin);a.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},In.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=h(m.as,m.crossOrigin);a.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else a.d.m(p)},In.requestFormReset=function(p){a.d.r(p)},In.unstable_batchedUpdates=function(p,m){return p(m)},In.useFormState=function(p,m,g){return f.H.useFormState(p,m,g)},In.useFormStatus=function(){return f.H.useHostTransitionStatus()},In.version="19.2.8",In}var Fv;function mM(){if(Fv)return ed.exports;Fv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),ed.exports=pM(),ed.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hv;function gM(){if(Hv)return ll;Hv=1;var r=hM(),t=Dp(),n=mM();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,s=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(s=i.return),e=i.return;while(e)}return i.tag===3?s:null}function f(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(a(188))}function m(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var s=e,l=i;;){var u=s.return;if(u===null)break;var d=u.alternate;if(d===null){if(l=u.return,l!==null){s=l;continue}break}if(u.child===d.child){for(d=u.child;d;){if(d===s)return p(u),e;if(d===l)return p(u),i;d=d.sibling}throw Error(a(188))}if(s.return!==l.return)s=u,l=d;else{for(var S=!1,w=u.child;w;){if(w===s){S=!0,s=u,l=d;break}if(w===l){S=!0,l=u,s=d;break}w=w.sibling}if(!S){for(w=d.child;w;){if(w===s){S=!0,s=d,l=u;break}if(w===l){S=!0,l=d,s=u;break}w=w.sibling}if(!S)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var v=Object.assign,x=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),D=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),V=Symbol.for("react.lazy"),L=Symbol.for("react.activity"),R=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function rt(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var $=Symbol.for("react.client.reference");function tt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case _:return"Profiler";case y:return"StrictMode";case Z:return"Suspense";case F:return"SuspenseList";case L:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case D:return e.displayName||"Context";case O:return(e._context.displayName||"Context")+".Consumer";case b:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case z:return i=e.displayName||null,i!==null?i:tt(e.type)||"Memo";case V:i=e._payload,e=e._init;try{return tt(e(i))}catch{}}return null}var J=Array.isArray,U=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W={pending:!1,data:null,method:null,action:null},yt=[],bt=-1;function P(e){return{current:e}}function it(e){0>bt||(e.current=yt[bt],yt[bt]=null,bt--)}function Mt(e,i){bt++,yt[bt]=e.current,e.current=i}var K=P(null),ot=P(null),mt=P(null),pt=P(null);function Ot(e,i){switch(Mt(mt,i),Mt(ot,e),Mt(K,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?ev(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=ev(i),e=nv(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}it(K),Mt(K,e)}function Xt(){it(K),it(ot),it(mt)}function se(e){e.memoizedState!==null&&Mt(pt,e);var i=K.current,s=nv(i,e.type);i!==s&&(Mt(ot,e),Mt(K,s))}function Se(e){ot.current===e&&(it(K),it(ot)),pt.current===e&&(it(pt),il._currentValue=W)}var St,Lt;function B(e){if(St===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);St=i&&i[1]||"",Lt=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+e+Lt}var Qt=!1;function At(e,i){if(!e||Qt)return"";Qt=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(ut){var st=ut}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(ut){st=ut}e.call(_t.prototype)}}else{try{throw Error()}catch(ut){st=ut}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(ut){if(ut&&st&&typeof ut.stack=="string")return[ut.stack,st.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),S=d[0],w=d[1];if(S&&w){var G=S.split(`
`),nt=w.split(`
`);for(u=l=0;l<G.length&&!G[l].includes("DetermineComponentFrameRoot");)l++;for(;u<nt.length&&!nt[u].includes("DetermineComponentFrameRoot");)u++;if(l===G.length||u===nt.length)for(l=G.length-1,u=nt.length-1;1<=l&&0<=u&&G[l]!==nt[u];)u--;for(;1<=l&&0<=u;l--,u--)if(G[l]!==nt[u]){if(l!==1||u!==1)do if(l--,u--,0>u||G[l]!==nt[u]){var dt=`
`+G[l].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=l&&0<=u);break}}}finally{Qt=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?B(s):""}function qt(e,i){switch(e.tag){case 26:case 27:case 5:return B(e.type);case 16:return B("Lazy");case 13:return e.child!==i&&i!==null?B("Suspense Fallback"):B("Suspense");case 19:return B("SuspenseList");case 0:case 15:return At(e.type,!1);case 11:return At(e.type.render,!1);case 1:return At(e.type,!0);case 31:return B("Activity");default:return""}}function Ut(e){try{var i="",s=null;do i+=qt(e,s),s=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var re=Object.prototype.hasOwnProperty,kt=r.unstable_scheduleCallback,N=r.unstable_cancelCallback,A=r.unstable_shouldYield,at=r.unstable_requestPaint,ht=r.unstable_now,Tt=r.unstable_getCurrentPriorityLevel,vt=r.unstable_ImmediatePriority,Kt=r.unstable_UserBlockingPriority,Nt=r.unstable_NormalPriority,Wt=r.unstable_LowPriority,ye=r.unstable_IdlePriority,Rt=r.log,Yt=r.unstable_setDisableYieldValue,ae=null,ee=null;function Gt(e){if(typeof Rt=="function"&&Yt(e),ee&&typeof ee.setStrictMode=="function")try{ee.setStrictMode(ae,e)}catch{}}var ce=Math.clz32?Math.clz32:q,me=Math.log,Fe=Math.LN2;function q(e){return e>>>=0,e===0?32:31-(me(e)/Fe|0)|0}var Pt=256,ft=262144,xt=4194304;function zt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ft(e,i,s){var l=e.pendingLanes;if(l===0)return 0;var u=0,d=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var w=l&134217727;return w!==0?(l=w&~d,l!==0?u=zt(l):(S&=w,S!==0?u=zt(S):s||(s=w&~e,s!==0&&(u=zt(s))))):(w=l&~d,w!==0?u=zt(w):S!==0?u=zt(S):s||(s=l&~e,s!==0&&(u=zt(s)))),u===0?0:i!==0&&i!==u&&(i&d)===0&&(d=u&-u,s=i&-i,d>=s||d===32&&(s&4194048)!==0)?i:u}function ue(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Je(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mn(){var e=xt;return xt<<=1,(xt&62914560)===0&&(xt=4194304),e}function Ce(e){for(var i=[],s=0;31>s;s++)i.push(e);return i}function An(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ri(e,i,s,l,u,d){var S=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var w=e.entanglements,G=e.expirationTimes,nt=e.hiddenUpdates;for(s=S&~s;0<s;){var dt=31-ce(s),_t=1<<dt;w[dt]=0,G[dt]=-1;var st=nt[dt];if(st!==null)for(nt[dt]=null,dt=0;dt<st.length;dt++){var ut=st[dt];ut!==null&&(ut.lane&=-536870913)}s&=~_t}l!==0&&go(e,l,0),d!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=d&~(S&~i))}function go(e,i,s){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-ce(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|s&261930}function vo(e,i){var s=e.entangledLanes|=i;for(e=e.entanglements;s;){var l=31-ce(s),u=1<<l;u&i|e[l]&i&&(e[l]|=i),s&=~u}}function Gi(e,i){var s=i&-i;return s=(s&42)!==0?1:gs(s),(s&(e.suspendedLanes|i))!==0?0:s}function gs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function _o(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:bv(e.type))}function vs(e,i){var s=X.p;try{return X.p=e,i()}finally{X.p=s}}var Ci=Math.random().toString(36).slice(2),en="__reactFiber$"+Ci,wn="__reactProps$"+Ci,Ji="__reactContainer$"+Ci,xo="__reactEvents$"+Ci,ku="__reactListeners$"+Ci,Xu="__reactHandles$"+Ci,C="__reactResources$"+Ci,Y="__reactMarker$"+Ci;function ct(e){delete e[en],delete e[wn],delete e[xo],delete e[ku],delete e[Xu]}function lt(e){var i=e[en];if(i)return i;for(var s=e.parentNode;s;){if(i=s[Ji]||s[en]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(e=cv(e);e!==null;){if(s=e[en])return s;e=cv(e)}return i}e=s,s=e.parentNode}return null}function j(e){if(e=e[en]||e[Ji]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function Ct(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function Bt(e){var i=e[C];return i||(i=e[C]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function It(e){e[Y]=!0}var Jt=new Set,fe={};function le(e,i){jt(e,i),jt(e+"Capture",i)}function jt(e,i){for(fe[e]=i,e=0;e<i.length;e++)Jt.add(i[e])}var Re=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Pe={},He={};function zn(e){return re.call(He,e)?!0:re.call(Pe,e)?!1:Re.test(e)?He[e]=!0:(Pe[e]=!0,!1)}function Ae(e,i,s){if(zn(i))if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+s)}}function $t(e,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+s)}}function gn(e,i,s,l){if(l===null)e.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(i,s,""+l)}}function pe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Zn(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Da(e,i,s){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,d=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return u.call(this)},set:function(S){s=""+S,d.call(this,S)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(S){s=""+S},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function Rn(e){if(!e._valueTracker){var i=Zn(e)?"checked":"value";e._valueTracker=Da(e,i,""+e[i])}}function La(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return e&&(l=Zn(e)?e.checked?"true":"false":e.value),e=l,e!==s?(i.setValue(e),!0):!1}function Oe(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var mi=/[\n"\\]/g;function Sn(e){return e.replace(mi,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Bn(e,i,s,l,u,d,S,w){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),i!=null?S==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+pe(i)):e.value!==""+pe(i)&&(e.value=""+pe(i)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),i!=null?gi(e,S,pe(i)):s!=null?gi(e,S,pe(s)):l!=null&&e.removeAttribute("value"),u==null&&d!=null&&(e.defaultChecked=!!d),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+pe(w):e.removeAttribute("name")}function Di(e,i,s,l,u,d,S,w){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),i!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||i!=null)){Rn(e);return}s=s!=null?""+pe(s):"",i=i!=null?""+pe(i):s,w||i===e.value||(e.value=i),e.defaultValue=i}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=w?e.checked:!!l,e.defaultChecked=!!l,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),Rn(e)}function gi(e,i,s){i==="number"&&Oe(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function $i(e,i,s,l){if(e=e.options,i){i={};for(var u=0;u<s.length;u++)i["$"+s[u]]=!0;for(s=0;s<e.length;s++)u=i.hasOwnProperty("$"+e[s].value),e[s].selected!==u&&(e[s].selected=u),u&&l&&(e[s].defaultSelected=!0)}else{for(s=""+pe(s),i=null,u=0;u<e.length;u++){if(e[u].value===s){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}i!==null||e[u].disabled||(i=e[u])}i!==null&&(i.selected=!0)}}function Kp(e,i,s){if(i!=null&&(i=""+pe(i),i!==e.value&&(e.value=i),s==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=s!=null?""+pe(s):""}function Qp(e,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(J(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=pe(i),e.defaultValue=s,l=e.textContent,l===s&&l!==""&&l!==null&&(e.value=l),Rn(e)}function er(e,i){if(i){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=i;return}}e.textContent=i}var ny=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jp(e,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,s):typeof s!="number"||s===0||ny.has(i)?i==="float"?e.cssFloat=s:e[i]=(""+s).trim():e[i]=s+"px"}function $p(e,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var u in i)l=i[u],i.hasOwnProperty(u)&&s[u]!==l&&Jp(e,u,l)}else for(var d in i)i.hasOwnProperty(d)&&Jp(e,d,i[d])}function Wu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var iy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ay=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pl(e){return ay.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ta(){}var qu=null;function Yu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var nr=null,ir=null;function tm(e){var i=j(e);if(i&&(e=i.stateNode)){var s=e[wn]||null;t:switch(e=i.stateNode,i.type){case"input":if(Bn(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+Sn(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==e&&l.form===e.form){var u=l[wn]||null;if(!u)throw Error(a(90));Bn(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===e.form&&La(l)}break t;case"textarea":Kp(e,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&$i(e,!!s.multiple,i,!1)}}}var ju=!1;function em(e,i,s){if(ju)return e(i,s);ju=!0;try{var l=e(i);return l}finally{if(ju=!1,(nr!==null||ir!==null)&&(Mc(),nr&&(i=nr,e=ir,ir=nr=null,tm(i),e)))for(i=0;i<e.length;i++)tm(e[i])}}function yo(e,i){var s=e.stateNode;if(s===null)return null;var l=s[wn]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zu=!1;if(ea)try{var So={};Object.defineProperty(So,"passive",{get:function(){Zu=!0}}),window.addEventListener("test",So,So),window.removeEventListener("test",So,So)}catch{Zu=!1}var Ua=null,Ku=null,zl=null;function nm(){if(zl)return zl;var e,i=Ku,s=i.length,l,u="value"in Ua?Ua.value:Ua.textContent,d=u.length;for(e=0;e<s&&i[e]===u[e];e++);var S=s-e;for(l=1;l<=S&&i[s-l]===u[d-l];l++);return zl=u.slice(e,1<l?1-l:void 0)}function Bl(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Il(){return!0}function im(){return!1}function Kn(e){function i(s,l,u,d,S){this._reactName=s,this._targetInst=u,this.type=l,this.nativeEvent=d,this.target=S,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(s=e[w],this[w]=s?s(d):d[w]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Il:im,this.isPropagationStopped=im,this}return v(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Il)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Il)},persist:function(){},isPersistent:Il}),i}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=Kn(_s),Mo=v({},_s,{view:0,detail:0}),sy=Kn(Mo),Qu,Ju,Eo,Hl=v({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Eo&&(Eo&&e.type==="mousemove"?(Qu=e.screenX-Eo.screenX,Ju=e.screenY-Eo.screenY):Ju=Qu=0,Eo=e),Qu)},movementY:function(e){return"movementY"in e?e.movementY:Ju}}),am=Kn(Hl),ry=v({},Hl,{dataTransfer:0}),oy=Kn(ry),ly=v({},Mo,{relatedTarget:0}),$u=Kn(ly),cy=v({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),uy=Kn(cy),fy=v({},_s,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hy=Kn(fy),dy=v({},_s,{data:0}),sm=Kn(dy),py={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},my={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vy(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=gy[e])?!!i[e]:!1}function tf(){return vy}var _y=v({},Mo,{key:function(e){if(e.key){var i=py[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Bl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?my[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(e){return e.type==="keypress"?Bl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xy=Kn(_y),yy=v({},Hl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rm=Kn(yy),Sy=v({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),My=Kn(Sy),Ey=v({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ty=Kn(Ey),by=v({},Hl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ay=Kn(by),wy=v({},_s,{newState:0,oldState:0}),Ry=Kn(wy),Cy=[9,13,27,32],ef=ea&&"CompositionEvent"in window,To=null;ea&&"documentMode"in document&&(To=document.documentMode);var Dy=ea&&"TextEvent"in window&&!To,om=ea&&(!ef||To&&8<To&&11>=To),lm=" ",cm=!1;function um(e,i){switch(e){case"keyup":return Cy.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ar=!1;function Ly(e,i){switch(e){case"compositionend":return fm(i);case"keypress":return i.which!==32?null:(cm=!0,lm);case"textInput":return e=i.data,e===lm&&cm?null:e;default:return null}}function Uy(e,i){if(ar)return e==="compositionend"||!ef&&um(e,i)?(e=nm(),zl=Ku=Ua=null,ar=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return om&&i.locale!=="ko"?null:i.data;default:return null}}var Ny={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!Ny[e.type]:i==="textarea"}function dm(e,i,s,l){nr?ir?ir.push(l):ir=[l]:nr=l,i=Cc(i,"onChange"),0<i.length&&(s=new Fl("onChange","change",null,s,l),e.push({event:s,listeners:i}))}var bo=null,Ao=null;function Oy(e){Zg(e,0)}function Gl(e){var i=Ct(e);if(La(i))return e}function pm(e,i){if(e==="change")return i}var mm=!1;if(ea){var nf;if(ea){var af="oninput"in document;if(!af){var gm=document.createElement("div");gm.setAttribute("oninput","return;"),af=typeof gm.oninput=="function"}nf=af}else nf=!1;mm=nf&&(!document.documentMode||9<document.documentMode)}function vm(){bo&&(bo.detachEvent("onpropertychange",_m),Ao=bo=null)}function _m(e){if(e.propertyName==="value"&&Gl(Ao)){var i=[];dm(i,Ao,e,Yu(e)),em(Oy,i)}}function Py(e,i,s){e==="focusin"?(vm(),bo=i,Ao=s,bo.attachEvent("onpropertychange",_m)):e==="focusout"&&vm()}function zy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gl(Ao)}function By(e,i){if(e==="click")return Gl(i)}function Iy(e,i){if(e==="input"||e==="change")return Gl(i)}function Fy(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var ai=typeof Object.is=="function"?Object.is:Fy;function wo(e,i){if(ai(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var s=Object.keys(e),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var u=s[l];if(!re.call(i,u)||!ai(e[u],i[u]))return!1}return!0}function xm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ym(e,i){var s=xm(e);e=0;for(var l;s;){if(s.nodeType===3){if(l=e+s.textContent.length,e<=i&&l>=i)return{node:s,offset:i-e};e=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=xm(s)}}function Sm(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Sm(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Mm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=Oe(e.document);i instanceof e.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)e=i.contentWindow;else break;i=Oe(e.document)}return i}function sf(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var Hy=ea&&"documentMode"in document&&11>=document.documentMode,sr=null,rf=null,Ro=null,of=!1;function Em(e,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;of||sr==null||sr!==Oe(l)||(l=sr,"selectionStart"in l&&sf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ro&&wo(Ro,l)||(Ro=l,l=Cc(rf,"onSelect"),0<l.length&&(i=new Fl("onSelect","select",null,i,s),e.push({event:i,listeners:l}),i.target=sr)))}function xs(e,i){var s={};return s[e.toLowerCase()]=i.toLowerCase(),s["Webkit"+e]="webkit"+i,s["Moz"+e]="moz"+i,s}var rr={animationend:xs("Animation","AnimationEnd"),animationiteration:xs("Animation","AnimationIteration"),animationstart:xs("Animation","AnimationStart"),transitionrun:xs("Transition","TransitionRun"),transitionstart:xs("Transition","TransitionStart"),transitioncancel:xs("Transition","TransitionCancel"),transitionend:xs("Transition","TransitionEnd")},lf={},Tm={};ea&&(Tm=document.createElement("div").style,"AnimationEvent"in window||(delete rr.animationend.animation,delete rr.animationiteration.animation,delete rr.animationstart.animation),"TransitionEvent"in window||delete rr.transitionend.transition);function ys(e){if(lf[e])return lf[e];if(!rr[e])return e;var i=rr[e],s;for(s in i)if(i.hasOwnProperty(s)&&s in Tm)return lf[e]=i[s];return e}var bm=ys("animationend"),Am=ys("animationiteration"),wm=ys("animationstart"),Gy=ys("transitionrun"),Vy=ys("transitionstart"),ky=ys("transitioncancel"),Rm=ys("transitionend"),Cm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Li(e,i){Cm.set(e,i),le(i,[e])}var Vl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vi=[],or=0,uf=0;function kl(){for(var e=or,i=uf=or=0;i<e;){var s=vi[i];vi[i++]=null;var l=vi[i];vi[i++]=null;var u=vi[i];vi[i++]=null;var d=vi[i];if(vi[i++]=null,l!==null&&u!==null){var S=l.pending;S===null?u.next=u:(u.next=S.next,S.next=u),l.pending=u}d!==0&&Dm(s,u,d)}}function Xl(e,i,s,l){vi[or++]=e,vi[or++]=i,vi[or++]=s,vi[or++]=l,uf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ff(e,i,s,l){return Xl(e,i,s,l),Wl(e)}function Ss(e,i){return Xl(e,null,null,i),Wl(e)}function Dm(e,i,s){e.lanes|=s;var l=e.alternate;l!==null&&(l.lanes|=s);for(var u=!1,d=e.return;d!==null;)d.childLanes|=s,l=d.alternate,l!==null&&(l.childLanes|=s),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(u=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,u&&i!==null&&(u=31-ce(s),e=d.hiddenUpdates,l=e[u],l===null?e[u]=[i]:l.push(i),i.lane=s|536870912),d):null}function Wl(e){if(50<Ko)throw Ko=0,yh=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var lr={};function Xy(e,i,s,l){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,i,s,l){return new Xy(e,i,s,l)}function hf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function na(e,i){var s=e.alternate;return s===null?(s=si(e.tag,i,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=i,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,i=e.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Lm(e,i){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,i=s.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function ql(e,i,s,l,u,d){var S=0;if(l=e,typeof e=="function")hf(e)&&(S=1);else if(typeof e=="string")S=ZS(e,s,K.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case L:return e=si(31,s,i,u),e.elementType=L,e.lanes=d,e;case T:return Ms(s.children,u,d,i);case y:S=8,u|=24;break;case _:return e=si(12,s,i,u|2),e.elementType=_,e.lanes=d,e;case Z:return e=si(13,s,i,u),e.elementType=Z,e.lanes=d,e;case F:return e=si(19,s,i,u),e.elementType=F,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:S=10;break t;case O:S=9;break t;case b:S=11;break t;case z:S=14;break t;case V:S=16,l=null;break t}S=29,s=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=si(S,s,i,u),i.elementType=e,i.type=l,i.lanes=d,i}function Ms(e,i,s,l){return e=si(7,e,l,i),e.lanes=s,e}function df(e,i,s){return e=si(6,e,null,i),e.lanes=s,e}function Um(e){var i=si(18,null,null,0);return i.stateNode=e,i}function pf(e,i,s){return i=si(4,e.children!==null?e.children:[],e.key,i),i.lanes=s,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var Nm=new WeakMap;function _i(e,i){if(typeof e=="object"&&e!==null){var s=Nm.get(e);return s!==void 0?s:(i={value:e,source:i,stack:Ut(i)},Nm.set(e,i),i)}return{value:e,source:i,stack:Ut(i)}}var cr=[],ur=0,Yl=null,Co=0,xi=[],yi=0,Na=null,Vi=1,ki="";function ia(e,i){cr[ur++]=Co,cr[ur++]=Yl,Yl=e,Co=i}function Om(e,i,s){xi[yi++]=Vi,xi[yi++]=ki,xi[yi++]=Na,Na=e;var l=Vi;e=ki;var u=32-ce(l)-1;l&=~(1<<u),s+=1;var d=32-ce(i)+u;if(30<d){var S=u-u%5;d=(l&(1<<S)-1).toString(32),l>>=S,u-=S,Vi=1<<32-ce(i)+u|s<<u|l,ki=d+e}else Vi=1<<d|s<<u|l,ki=e}function mf(e){e.return!==null&&(ia(e,1),Om(e,1,0))}function gf(e){for(;e===Yl;)Yl=cr[--ur],cr[ur]=null,Co=cr[--ur],cr[ur]=null;for(;e===Na;)Na=xi[--yi],xi[yi]=null,ki=xi[--yi],xi[yi]=null,Vi=xi[--yi],xi[yi]=null}function Pm(e,i){xi[yi++]=Vi,xi[yi++]=ki,xi[yi++]=Na,Vi=i.id,ki=i.overflow,Na=e}var Cn=null,Ke=null,we=!1,Oa=null,Si=!1,vf=Error(a(519));function Pa(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Do(_i(i,e)),vf}function zm(e){var i=e.stateNode,s=e.type,l=e.memoizedProps;switch(i[en]=e,i[wn]=l,s){case"dialog":Ee("cancel",i),Ee("close",i);break;case"iframe":case"object":case"embed":Ee("load",i);break;case"video":case"audio":for(s=0;s<Jo.length;s++)Ee(Jo[s],i);break;case"source":Ee("error",i);break;case"img":case"image":case"link":Ee("error",i),Ee("load",i);break;case"details":Ee("toggle",i);break;case"input":Ee("invalid",i),Di(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ee("invalid",i);break;case"textarea":Ee("invalid",i),Qp(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||$g(i.textContent,s)?(l.popover!=null&&(Ee("beforetoggle",i),Ee("toggle",i)),l.onScroll!=null&&Ee("scroll",i),l.onScrollEnd!=null&&Ee("scrollend",i),l.onClick!=null&&(i.onclick=ta),i=!0):i=!1,i||Pa(e,!0)}function Bm(e){for(Cn=e.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:Cn=Cn.return}}function fr(e){if(e!==Cn)return!1;if(!we)return Bm(e),we=!0,!1;var i=e.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||Ph(e.type,e.memoizedProps)),s=!s),s&&Ke&&Pa(e),Bm(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ke=lv(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ke=lv(e)}else i===27?(i=Ke,Za(e.type)?(e=Hh,Hh=null,Ke=e):Ke=i):Ke=Cn?Ei(e.stateNode.nextSibling):null;return!0}function Es(){Ke=Cn=null,we=!1}function _f(){var e=Oa;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),Oa=null),e}function Do(e){Oa===null?Oa=[e]:Oa.push(e)}var xf=P(null),Ts=null,aa=null;function za(e,i,s){Mt(xf,i._currentValue),i._currentValue=s}function sa(e){e._currentValue=xf.current,it(xf)}function yf(e,i,s){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===s)break;e=e.return}}function Sf(e,i,s,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var d=u.dependencies;if(d!==null){var S=u.child;d=d.firstContext;t:for(;d!==null;){var w=d;d=u;for(var G=0;G<i.length;G++)if(w.context===i[G]){d.lanes|=s,w=d.alternate,w!==null&&(w.lanes|=s),yf(d.return,s,e),l||(S=null);break t}d=w.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(a(341));S.lanes|=s,d=S.alternate,d!==null&&(d.lanes|=s),yf(S,s,e),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function hr(e,i,s,l){e=null;for(var u=i,d=!1;u!==null;){if(!d){if((u.flags&524288)!==0)d=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(a(387));if(S=S.memoizedProps,S!==null){var w=u.type;ai(u.pendingProps.value,S.value)||(e!==null?e.push(w):e=[w])}}else if(u===pt.current){if(S=u.alternate,S===null)throw Error(a(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(il):e=[il])}u=u.return}e!==null&&Sf(i,e,s,l),i.flags|=262144}function jl(e){for(e=e.firstContext;e!==null;){if(!ai(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function bs(e){Ts=e,aa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Dn(e){return Im(Ts,e)}function Zl(e,i){return Ts===null&&bs(e),Im(e,i)}function Im(e,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},aa===null){if(e===null)throw Error(a(308));aa=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else aa=aa.next=i;return s}var Wy=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(s,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(s){return s()})}},qy=r.unstable_scheduleCallback,Yy=r.unstable_NormalPriority,cn={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mf(){return{controller:new Wy,data:new Map,refCount:0}}function Lo(e){e.refCount--,e.refCount===0&&qy(Yy,function(){e.controller.abort()})}var Uo=null,Ef=0,dr=0,pr=null;function jy(e,i){if(Uo===null){var s=Uo=[];Ef=0,dr=Ah(),pr={status:"pending",value:void 0,then:function(l){s.push(l)}}}return Ef++,i.then(Fm,Fm),i}function Fm(){if(--Ef===0&&Uo!==null){pr!==null&&(pr.status="fulfilled");var e=Uo;Uo=null,dr=0,pr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function Zy(e,i){var s=[],l={status:"pending",value:null,reason:null,then:function(u){s.push(u)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var u=0;u<s.length;u++)(0,s[u])(i)},function(u){for(l.status="rejected",l.reason=u,u=0;u<s.length;u++)(0,s[u])(void 0)}),l}var Hm=U.S;U.S=function(e,i){Eg=ht(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&jy(e,i),Hm!==null&&Hm(e,i)};var As=P(null);function Tf(){var e=As.current;return e!==null?e:qe.pooledCache}function Kl(e,i){i===null?Mt(As,As.current):Mt(As,i.pool)}function Gm(){var e=Tf();return e===null?null:{parent:cn._currentValue,pool:e}}var mr=Error(a(460)),bf=Error(a(474)),Ql=Error(a(542)),Jl={then:function(){}};function Vm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function km(e,i,s){switch(s=e[s],s===void 0?e.push(i):s!==i&&(i.then(ta,ta),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Wm(e),e;default:if(typeof i.status=="string")i.then(ta,ta);else{if(e=qe,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var u=i;u.status="fulfilled",u.value=l}},function(l){if(i.status==="pending"){var u=i;u.status="rejected",u.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Wm(e),e}throw Rs=i,mr}}function ws(e){try{var i=e._init;return i(e._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Rs=s,mr):s}}var Rs=null;function Xm(){if(Rs===null)throw Error(a(459));var e=Rs;return Rs=null,e}function Wm(e){if(e===mr||e===Ql)throw Error(a(483))}var gr=null,No=0;function $l(e){var i=No;return No+=1,gr===null&&(gr=[]),km(gr,e,i)}function Oo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function tc(e,i){throw i.$$typeof===x?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function qm(e){function i(Q,k){if(e){var et=Q.deletions;et===null?(Q.deletions=[k],Q.flags|=16):et.push(k)}}function s(Q,k){if(!e)return null;for(;k!==null;)i(Q,k),k=k.sibling;return null}function l(Q){for(var k=new Map;Q!==null;)Q.key!==null?k.set(Q.key,Q):k.set(Q.index,Q),Q=Q.sibling;return k}function u(Q,k){return Q=na(Q,k),Q.index=0,Q.sibling=null,Q}function d(Q,k,et){return Q.index=et,e?(et=Q.alternate,et!==null?(et=et.index,et<k?(Q.flags|=67108866,k):et):(Q.flags|=67108866,k)):(Q.flags|=1048576,k)}function S(Q){return e&&Q.alternate===null&&(Q.flags|=67108866),Q}function w(Q,k,et,gt){return k===null||k.tag!==6?(k=df(et,Q.mode,gt),k.return=Q,k):(k=u(k,et),k.return=Q,k)}function G(Q,k,et,gt){var ne=et.type;return ne===T?dt(Q,k,et.props.children,gt,et.key):k!==null&&(k.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===V&&ws(ne)===k.type)?(k=u(k,et.props),Oo(k,et),k.return=Q,k):(k=ql(et.type,et.key,et.props,null,Q.mode,gt),Oo(k,et),k.return=Q,k)}function nt(Q,k,et,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==et.containerInfo||k.stateNode.implementation!==et.implementation?(k=pf(et,Q.mode,gt),k.return=Q,k):(k=u(k,et.children||[]),k.return=Q,k)}function dt(Q,k,et,gt,ne){return k===null||k.tag!==7?(k=Ms(et,Q.mode,gt,ne),k.return=Q,k):(k=u(k,et),k.return=Q,k)}function _t(Q,k,et){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=df(""+k,Q.mode,et),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case M:return et=ql(k.type,k.key,k.props,null,Q.mode,et),Oo(et,k),et.return=Q,et;case E:return k=pf(k,Q.mode,et),k.return=Q,k;case V:return k=ws(k),_t(Q,k,et)}if(J(k)||rt(k))return k=Ms(k,Q.mode,et,null),k.return=Q,k;if(typeof k.then=="function")return _t(Q,$l(k),et);if(k.$$typeof===D)return _t(Q,Zl(Q,k),et);tc(Q,k)}return null}function st(Q,k,et,gt){var ne=k!==null?k.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return ne!==null?null:w(Q,k,""+et,gt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case M:return et.key===ne?G(Q,k,et,gt):null;case E:return et.key===ne?nt(Q,k,et,gt):null;case V:return et=ws(et),st(Q,k,et,gt)}if(J(et)||rt(et))return ne!==null?null:dt(Q,k,et,gt,null);if(typeof et.then=="function")return st(Q,k,$l(et),gt);if(et.$$typeof===D)return st(Q,k,Zl(Q,et),gt);tc(Q,et)}return null}function ut(Q,k,et,gt,ne){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Q=Q.get(et)||null,w(k,Q,""+gt,ne);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case M:return Q=Q.get(gt.key===null?et:gt.key)||null,G(k,Q,gt,ne);case E:return Q=Q.get(gt.key===null?et:gt.key)||null,nt(k,Q,gt,ne);case V:return gt=ws(gt),ut(Q,k,et,gt,ne)}if(J(gt)||rt(gt))return Q=Q.get(et)||null,dt(k,Q,gt,ne,null);if(typeof gt.then=="function")return ut(Q,k,et,$l(gt),ne);if(gt.$$typeof===D)return ut(Q,k,et,Zl(k,gt),ne);tc(k,gt)}return null}function Zt(Q,k,et,gt){for(var ne=null,Le=null,te=k,ve=k=0,be=null;te!==null&&ve<et.length;ve++){te.index>ve?(be=te,te=null):be=te.sibling;var Ue=st(Q,te,et[ve],gt);if(Ue===null){te===null&&(te=be);break}e&&te&&Ue.alternate===null&&i(Q,te),k=d(Ue,k,ve),Le===null?ne=Ue:Le.sibling=Ue,Le=Ue,te=be}if(ve===et.length)return s(Q,te),we&&ia(Q,ve),ne;if(te===null){for(;ve<et.length;ve++)te=_t(Q,et[ve],gt),te!==null&&(k=d(te,k,ve),Le===null?ne=te:Le.sibling=te,Le=te);return we&&ia(Q,ve),ne}for(te=l(te);ve<et.length;ve++)be=ut(te,Q,ve,et[ve],gt),be!==null&&(e&&be.alternate!==null&&te.delete(be.key===null?ve:be.key),k=d(be,k,ve),Le===null?ne=be:Le.sibling=be,Le=be);return e&&te.forEach(function(ts){return i(Q,ts)}),we&&ia(Q,ve),ne}function oe(Q,k,et,gt){if(et==null)throw Error(a(151));for(var ne=null,Le=null,te=k,ve=k=0,be=null,Ue=et.next();te!==null&&!Ue.done;ve++,Ue=et.next()){te.index>ve?(be=te,te=null):be=te.sibling;var ts=st(Q,te,Ue.value,gt);if(ts===null){te===null&&(te=be);break}e&&te&&ts.alternate===null&&i(Q,te),k=d(ts,k,ve),Le===null?ne=ts:Le.sibling=ts,Le=ts,te=be}if(Ue.done)return s(Q,te),we&&ia(Q,ve),ne;if(te===null){for(;!Ue.done;ve++,Ue=et.next())Ue=_t(Q,Ue.value,gt),Ue!==null&&(k=d(Ue,k,ve),Le===null?ne=Ue:Le.sibling=Ue,Le=Ue);return we&&ia(Q,ve),ne}for(te=l(te);!Ue.done;ve++,Ue=et.next())Ue=ut(te,Q,ve,Ue.value,gt),Ue!==null&&(e&&Ue.alternate!==null&&te.delete(Ue.key===null?ve:Ue.key),k=d(Ue,k,ve),Le===null?ne=Ue:Le.sibling=Ue,Le=Ue);return e&&te.forEach(function(rM){return i(Q,rM)}),we&&ia(Q,ve),ne}function ke(Q,k,et,gt){if(typeof et=="object"&&et!==null&&et.type===T&&et.key===null&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case M:t:{for(var ne=et.key;k!==null;){if(k.key===ne){if(ne=et.type,ne===T){if(k.tag===7){s(Q,k.sibling),gt=u(k,et.props.children),gt.return=Q,Q=gt;break t}}else if(k.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===V&&ws(ne)===k.type){s(Q,k.sibling),gt=u(k,et.props),Oo(gt,et),gt.return=Q,Q=gt;break t}s(Q,k);break}else i(Q,k);k=k.sibling}et.type===T?(gt=Ms(et.props.children,Q.mode,gt,et.key),gt.return=Q,Q=gt):(gt=ql(et.type,et.key,et.props,null,Q.mode,gt),Oo(gt,et),gt.return=Q,Q=gt)}return S(Q);case E:t:{for(ne=et.key;k!==null;){if(k.key===ne)if(k.tag===4&&k.stateNode.containerInfo===et.containerInfo&&k.stateNode.implementation===et.implementation){s(Q,k.sibling),gt=u(k,et.children||[]),gt.return=Q,Q=gt;break t}else{s(Q,k);break}else i(Q,k);k=k.sibling}gt=pf(et,Q.mode,gt),gt.return=Q,Q=gt}return S(Q);case V:return et=ws(et),ke(Q,k,et,gt)}if(J(et))return Zt(Q,k,et,gt);if(rt(et)){if(ne=rt(et),typeof ne!="function")throw Error(a(150));return et=ne.call(et),oe(Q,k,et,gt)}if(typeof et.then=="function")return ke(Q,k,$l(et),gt);if(et.$$typeof===D)return ke(Q,k,Zl(Q,et),gt);tc(Q,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,k!==null&&k.tag===6?(s(Q,k.sibling),gt=u(k,et),gt.return=Q,Q=gt):(s(Q,k),gt=df(et,Q.mode,gt),gt.return=Q,Q=gt),S(Q)):s(Q,k)}return function(Q,k,et,gt){try{No=0;var ne=ke(Q,k,et,gt);return gr=null,ne}catch(te){if(te===mr||te===Ql)throw te;var Le=si(29,te,null,Q.mode);return Le.lanes=gt,Le.return=Q,Le}finally{}}}var Cs=qm(!0),Ym=qm(!1),Ba=!1;function Af(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wf(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ia(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,i,s){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ne&2)!==0){var u=l.pending;return u===null?i.next=i:(i.next=u.next,u.next=i),l.pending=i,i=Wl(e),Dm(e,null,s),i}return Xl(e,l,i,s),Wl(e)}function Po(e,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,vo(e,s)}}function Rf(e,i){var s=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var u=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var S={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?u=d=S:d=d.next=S,s=s.next}while(s!==null);d===null?u=d=i:d=d.next=i}else u=d=i;s={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=i:e.next=i,s.lastBaseUpdate=i}var Cf=!1;function zo(){if(Cf){var e=pr;if(e!==null)throw e}}function Bo(e,i,s,l){Cf=!1;var u=e.updateQueue;Ba=!1;var d=u.firstBaseUpdate,S=u.lastBaseUpdate,w=u.shared.pending;if(w!==null){u.shared.pending=null;var G=w,nt=G.next;G.next=null,S===null?d=nt:S.next=nt,S=G;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,w=dt.lastBaseUpdate,w!==S&&(w===null?dt.firstBaseUpdate=nt:w.next=nt,dt.lastBaseUpdate=G))}if(d!==null){var _t=u.baseState;S=0,dt=nt=G=null,w=d;do{var st=w.lane&-536870913,ut=st!==w.lane;if(ut?(Te&st)===st:(l&st)===st){st!==0&&st===dr&&(Cf=!0),dt!==null&&(dt=dt.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var Zt=e,oe=w;st=i;var ke=s;switch(oe.tag){case 1:if(Zt=oe.payload,typeof Zt=="function"){_t=Zt.call(ke,_t,st);break t}_t=Zt;break t;case 3:Zt.flags=Zt.flags&-65537|128;case 0:if(Zt=oe.payload,st=typeof Zt=="function"?Zt.call(ke,_t,st):Zt,st==null)break t;_t=v({},_t,st);break t;case 2:Ba=!0}}st=w.callback,st!==null&&(e.flags|=64,ut&&(e.flags|=8192),ut=u.callbacks,ut===null?u.callbacks=[st]:ut.push(st))}else ut={lane:st,tag:w.tag,payload:w.payload,callback:w.callback,next:null},dt===null?(nt=dt=ut,G=_t):dt=dt.next=ut,S|=st;if(w=w.next,w===null){if(w=u.shared.pending,w===null)break;ut=w,w=ut.next,ut.next=null,u.lastBaseUpdate=ut,u.shared.pending=null}}while(!0);dt===null&&(G=_t),u.baseState=G,u.firstBaseUpdate=nt,u.lastBaseUpdate=dt,d===null&&(u.shared.lanes=0),Xa|=S,e.lanes=S,e.memoizedState=_t}}function jm(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function Zm(e,i){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)jm(s[e],i)}var vr=P(null),ec=P(0);function Km(e,i){e=pa,Mt(ec,e),Mt(vr,i),pa=e|i.baseLanes}function Df(){Mt(ec,pa),Mt(vr,vr.current)}function Lf(){pa=ec.current,it(vr),it(ec)}var ri=P(null),Mi=null;function Ha(e){var i=e.alternate;Mt(rn,rn.current&1),Mt(ri,e),Mi===null&&(i===null||vr.current!==null||i.memoizedState!==null)&&(Mi=e)}function Uf(e){Mt(rn,rn.current),Mt(ri,e),Mi===null&&(Mi=e)}function Qm(e){e.tag===22?(Mt(rn,rn.current),Mt(ri,e),Mi===null&&(Mi=e)):Ga()}function Ga(){Mt(rn,rn.current),Mt(ri,ri.current)}function oi(e){it(ri),Mi===e&&(Mi=null),it(rn)}var rn=P(0);function nc(e){for(var i=e;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Ih(s)||Fh(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ra=0,ge=null,Ge=null,un=null,ic=!1,_r=!1,Ds=!1,ac=0,Io=0,xr=null,Ky=0;function nn(){throw Error(a(321))}function Nf(e,i){if(i===null)return!1;for(var s=0;s<i.length&&s<e.length;s++)if(!ai(e[s],i[s]))return!1;return!0}function Of(e,i,s,l,u,d){return ra=d,ge=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,U.H=e===null||e.memoizedState===null?O0:Zf,Ds=!1,d=s(l,u),Ds=!1,_r&&(d=$m(i,s,l,u)),Jm(e),d}function Jm(e){U.H=Go;var i=Ge!==null&&Ge.next!==null;if(ra=0,un=Ge=ge=null,ic=!1,Io=0,xr=null,i)throw Error(a(300));e===null||fn||(e=e.dependencies,e!==null&&jl(e)&&(fn=!0))}function $m(e,i,s,l){ge=e;var u=0;do{if(_r&&(xr=null),Io=0,_r=!1,25<=u)throw Error(a(301));if(u+=1,un=Ge=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}U.H=P0,d=i(s,l)}while(_r);return d}function Qy(){var e=U.H,i=e.useState()[0];return i=typeof i.then=="function"?Fo(i):i,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(ge.flags|=1024),i}function Pf(){var e=ac!==0;return ac=0,e}function zf(e,i,s){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~s}function Bf(e){if(ic){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}ic=!1}ra=0,un=Ge=ge=null,_r=!1,Io=ac=0,xr=null}function kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?ge.memoizedState=un=e:un=un.next=e,un}function on(){if(Ge===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var i=un===null?ge.memoizedState:un.next;if(i!==null)un=i,Ge=e;else{if(e===null)throw ge.alternate===null?Error(a(467)):Error(a(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},un===null?ge.memoizedState=un=e:un=un.next=e}return un}function sc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var i=Io;return Io+=1,xr===null&&(xr=[]),e=km(xr,e,i),i=ge,(un===null?i.memoizedState:un.next)===null&&(i=i.alternate,U.H=i===null||i.memoizedState===null?O0:Zf),e}function rc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Fo(e);if(e.$$typeof===D)return Dn(e)}throw Error(a(438,String(e)))}function If(e){var i=null,s=ge.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=ge.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(u){return u.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=sc(),ge.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(e),l=0;l<e;l++)s[l]=R;return i.index++,s}function oa(e,i){return typeof i=="function"?i(e):i}function oc(e){var i=on();return Ff(i,Ge,e)}function Ff(e,i,s){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var u=e.baseQueue,d=l.pending;if(d!==null){if(u!==null){var S=u.next;u.next=d.next,d.next=S}i.baseQueue=u=d,l.pending=null}if(d=e.baseState,u===null)e.memoizedState=d;else{i=u.next;var w=S=null,G=null,nt=i,dt=!1;do{var _t=nt.lane&-536870913;if(_t!==nt.lane?(Te&_t)===_t:(ra&_t)===_t){var st=nt.revertLane;if(st===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null}),_t===dr&&(dt=!0);else if((ra&st)===st){nt=nt.next,st===dr&&(dt=!0);continue}else _t={lane:0,revertLane:nt.revertLane,gesture:null,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null},G===null?(w=G=_t,S=d):G=G.next=_t,ge.lanes|=st,Xa|=st;_t=nt.action,Ds&&s(d,_t),d=nt.hasEagerState?nt.eagerState:s(d,_t)}else st={lane:_t,revertLane:nt.revertLane,gesture:nt.gesture,action:nt.action,hasEagerState:nt.hasEagerState,eagerState:nt.eagerState,next:null},G===null?(w=G=st,S=d):G=G.next=st,ge.lanes|=_t,Xa|=_t;nt=nt.next}while(nt!==null&&nt!==i);if(G===null?S=d:G.next=w,!ai(d,e.memoizedState)&&(fn=!0,dt&&(s=pr,s!==null)))throw s;e.memoizedState=d,e.baseState=S,e.baseQueue=G,l.lastRenderedState=d}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Hf(e){var i=on(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var l=s.dispatch,u=s.pending,d=i.memoizedState;if(u!==null){s.pending=null;var S=u=u.next;do d=e(d,S.action),S=S.next;while(S!==u);ai(d,i.memoizedState)||(fn=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),s.lastRenderedState=d}return[d,l]}function t0(e,i,s){var l=ge,u=on(),d=we;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=i();var S=!ai((Ge||u).memoizedState,s);if(S&&(u.memoizedState=s,fn=!0),u=u.queue,kf(i0.bind(null,l,u,e),[e]),u.getSnapshot!==i||S||un!==null&&un.memoizedState.tag&1){if(l.flags|=2048,yr(9,{destroy:void 0},n0.bind(null,l,u,s,i),null),qe===null)throw Error(a(349));d||(ra&127)!==0||e0(l,i,s)}return s}function e0(e,i,s){e.flags|=16384,e={getSnapshot:i,value:s},i=ge.updateQueue,i===null?(i=sc(),ge.updateQueue=i,i.stores=[e]):(s=i.stores,s===null?i.stores=[e]:s.push(e))}function n0(e,i,s,l){i.value=s,i.getSnapshot=l,a0(i)&&s0(e)}function i0(e,i,s){return s(function(){a0(i)&&s0(e)})}function a0(e){var i=e.getSnapshot;e=e.value;try{var s=i();return!ai(e,s)}catch{return!0}}function s0(e){var i=Ss(e,2);i!==null&&ei(i,e,2)}function Gf(e){var i=kn();if(typeof e=="function"){var s=e;if(e=s(),Ds){Gt(!0);try{s()}finally{Gt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:e},i}function r0(e,i,s,l){return e.baseState=s,Ff(e,Ge,typeof l=="function"?l:oa)}function Jy(e,i,s,l,u){if(uc(e))throw Error(a(485));if(e=i.action,e!==null){var d={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){d.listeners.push(S)}};U.T!==null?s(!0):d.isTransition=!1,l(d),s=i.pending,s===null?(d.next=i.pending=d,o0(i,d)):(d.next=s.next,i.pending=s.next=d)}}function o0(e,i){var s=i.action,l=i.payload,u=e.state;if(i.isTransition){var d=U.T,S={};U.T=S;try{var w=s(u,l),G=U.S;G!==null&&G(S,w),l0(e,i,w)}catch(nt){Vf(e,i,nt)}finally{d!==null&&S.types!==null&&(d.types=S.types),U.T=d}}else try{d=s(u,l),l0(e,i,d)}catch(nt){Vf(e,i,nt)}}function l0(e,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){c0(e,i,l)},function(l){return Vf(e,i,l)}):c0(e,i,s)}function c0(e,i,s){i.status="fulfilled",i.value=s,u0(i),e.state=s,i=e.pending,i!==null&&(s=i.next,s===i?e.pending=null:(s=s.next,i.next=s,o0(e,s)))}function Vf(e,i,s){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,u0(i),i=i.next;while(i!==l)}e.action=null}function u0(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function f0(e,i){return i}function h0(e,i){if(we){var s=qe.formState;if(s!==null){t:{var l=ge;if(we){if(Ke){e:{for(var u=Ke,d=Si;u.nodeType!==8;){if(!d){u=null;break e}if(u=Ei(u.nextSibling),u===null){u=null;break e}}d=u.data,u=d==="F!"||d==="F"?u:null}if(u){Ke=Ei(u.nextSibling),l=u.data==="F!";break t}}Pa(l)}l=!1}l&&(i=s[0])}}return s=kn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:f0,lastRenderedState:i},s.queue=l,s=L0.bind(null,ge,l),l.dispatch=s,l=Gf(!1),d=jf.bind(null,ge,!1,l.queue),l=kn(),u={state:i,dispatch:null,action:e,pending:null},l.queue=u,s=Jy.bind(null,ge,u,d,s),u.dispatch=s,l.memoizedState=e,[i,s,!1]}function d0(e){var i=on();return p0(i,Ge,e)}function p0(e,i,s){if(i=Ff(e,i,f0)[0],e=oc(oa)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Fo(i)}catch(S){throw S===mr?Ql:S}else l=i;i=on();var u=i.queue,d=u.dispatch;return s!==i.memoizedState&&(ge.flags|=2048,yr(9,{destroy:void 0},$y.bind(null,u,s),null)),[l,d,e]}function $y(e,i){e.action=i}function m0(e){var i=on(),s=Ge;if(s!==null)return p0(i,s,e);on(),i=i.memoizedState,s=on();var l=s.queue.dispatch;return s.memoizedState=e,[i,l,!1]}function yr(e,i,s,l){return e={tag:e,create:s,deps:l,inst:i,next:null},i=ge.updateQueue,i===null&&(i=sc(),ge.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=e.next=e:(l=s.next,s.next=e,e.next=l,i.lastEffect=e),e}function g0(){return on().memoizedState}function lc(e,i,s,l){var u=kn();ge.flags|=e,u.memoizedState=yr(1|i,{destroy:void 0},s,l===void 0?null:l)}function cc(e,i,s,l){var u=on();l=l===void 0?null:l;var d=u.memoizedState.inst;Ge!==null&&l!==null&&Nf(l,Ge.memoizedState.deps)?u.memoizedState=yr(i,d,s,l):(ge.flags|=e,u.memoizedState=yr(1|i,d,s,l))}function v0(e,i){lc(8390656,8,e,i)}function kf(e,i){cc(2048,8,e,i)}function tS(e){ge.flags|=4;var i=ge.updateQueue;if(i===null)i=sc(),ge.updateQueue=i,i.events=[e];else{var s=i.events;s===null?i.events=[e]:s.push(e)}}function _0(e){var i=on().memoizedState;return tS({ref:i,nextImpl:e}),function(){if((Ne&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function x0(e,i){return cc(4,2,e,i)}function y0(e,i){return cc(4,4,e,i)}function S0(e,i){if(typeof i=="function"){e=e();var s=i(e);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function M0(e,i,s){s=s!=null?s.concat([e]):null,cc(4,4,S0.bind(null,i,e),s)}function Xf(){}function E0(e,i){var s=on();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&Nf(i,l[1])?l[0]:(s.memoizedState=[e,i],e)}function T0(e,i){var s=on();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&Nf(i,l[1]))return l[0];if(l=e(),Ds){Gt(!0);try{e()}finally{Gt(!1)}}return s.memoizedState=[l,i],l}function Wf(e,i,s){return s===void 0||(ra&1073741824)!==0&&(Te&261930)===0?e.memoizedState=i:(e.memoizedState=s,e=bg(),ge.lanes|=e,Xa|=e,s)}function b0(e,i,s,l){return ai(s,i)?s:vr.current!==null?(e=Wf(e,s,l),ai(e,i)||(fn=!0),e):(ra&42)===0||(ra&1073741824)!==0&&(Te&261930)===0?(fn=!0,e.memoizedState=s):(e=bg(),ge.lanes|=e,Xa|=e,i)}function A0(e,i,s,l,u){var d=X.p;X.p=d!==0&&8>d?d:8;var S=U.T,w={};U.T=w,jf(e,!1,i,s);try{var G=u(),nt=U.S;if(nt!==null&&nt(w,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var dt=Zy(G,l);Ho(e,i,dt,ui(e))}else Ho(e,i,l,ui(e))}catch(_t){Ho(e,i,{then:function(){},status:"rejected",reason:_t},ui())}finally{X.p=d,S!==null&&w.types!==null&&(S.types=w.types),U.T=S}}function eS(){}function qf(e,i,s,l){if(e.tag!==5)throw Error(a(476));var u=w0(e).queue;A0(e,u,i,W,s===null?eS:function(){return R0(e),s(l)})}function w0(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:W,baseState:W,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:W},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:s},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function R0(e){var i=w0(e);i.next===null&&(i=e.alternate.memoizedState),Ho(e,i.next.queue,{},ui())}function Yf(){return Dn(il)}function C0(){return on().memoizedState}function D0(){return on().memoizedState}function nS(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var s=ui();e=Ia(s);var l=Fa(i,e,s);l!==null&&(ei(l,i,s),Po(l,i,s)),i={cache:Mf()},e.payload=i;return}i=i.return}}function iS(e,i,s){var l=ui();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},uc(e)?U0(i,s):(s=ff(e,i,s,l),s!==null&&(ei(s,e,l),N0(s,i,l)))}function L0(e,i,s){var l=ui();Ho(e,i,s,l)}function Ho(e,i,s,l){var u={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(uc(e))U0(i,u);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var S=i.lastRenderedState,w=d(S,s);if(u.hasEagerState=!0,u.eagerState=w,ai(w,S))return Xl(e,i,u,0),qe===null&&kl(),!1}catch{}finally{}if(s=ff(e,i,u,l),s!==null)return ei(s,e,l),N0(s,i,l),!0}return!1}function jf(e,i,s,l){if(l={lane:2,revertLane:Ah(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},uc(e)){if(i)throw Error(a(479))}else i=ff(e,s,l,2),i!==null&&ei(i,e,2)}function uc(e){var i=e.alternate;return e===ge||i!==null&&i===ge}function U0(e,i){_r=ic=!0;var s=e.pending;s===null?i.next=i:(i.next=s.next,s.next=i),e.pending=i}function N0(e,i,s){if((s&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,vo(e,s)}}var Go={readContext:Dn,use:rc,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn};Go.useEffectEvent=nn;var O0={readContext:Dn,use:rc,useCallback:function(e,i){return kn().memoizedState=[e,i===void 0?null:i],e},useContext:Dn,useEffect:v0,useImperativeHandle:function(e,i,s){s=s!=null?s.concat([e]):null,lc(4194308,4,S0.bind(null,i,e),s)},useLayoutEffect:function(e,i){return lc(4194308,4,e,i)},useInsertionEffect:function(e,i){lc(4,2,e,i)},useMemo:function(e,i){var s=kn();i=i===void 0?null:i;var l=e();if(Ds){Gt(!0);try{e()}finally{Gt(!1)}}return s.memoizedState=[l,i],l},useReducer:function(e,i,s){var l=kn();if(s!==void 0){var u=s(i);if(Ds){Gt(!0);try{s(i)}finally{Gt(!1)}}}else u=i;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=iS.bind(null,ge,e),[l.memoizedState,e]},useRef:function(e){var i=kn();return e={current:e},i.memoizedState=e},useState:function(e){e=Gf(e);var i=e.queue,s=L0.bind(null,ge,i);return i.dispatch=s,[e.memoizedState,s]},useDebugValue:Xf,useDeferredValue:function(e,i){var s=kn();return Wf(s,e,i)},useTransition:function(){var e=Gf(!1);return e=A0.bind(null,ge,e.queue,!0,!1),kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,s){var l=ge,u=kn();if(we){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),qe===null)throw Error(a(349));(Te&127)!==0||e0(l,i,s)}u.memoizedState=s;var d={value:s,getSnapshot:i};return u.queue=d,v0(i0.bind(null,l,d,e),[e]),l.flags|=2048,yr(9,{destroy:void 0},n0.bind(null,l,d,s,i),null),s},useId:function(){var e=kn(),i=qe.identifierPrefix;if(we){var s=ki,l=Vi;s=(l&~(1<<32-ce(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=ac++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=Ky++,i="_"+i+"r_"+s.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:Yf,useFormState:h0,useActionState:h0,useOptimistic:function(e){var i=kn();i.memoizedState=i.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=jf.bind(null,ge,!0,s),s.dispatch=i,[e,i]},useMemoCache:If,useCacheRefresh:function(){return kn().memoizedState=nS.bind(null,ge)},useEffectEvent:function(e){var i=kn(),s={impl:e};return i.memoizedState=s,function(){if((Ne&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},Zf={readContext:Dn,use:rc,useCallback:E0,useContext:Dn,useEffect:kf,useImperativeHandle:M0,useInsertionEffect:x0,useLayoutEffect:y0,useMemo:T0,useReducer:oc,useRef:g0,useState:function(){return oc(oa)},useDebugValue:Xf,useDeferredValue:function(e,i){var s=on();return b0(s,Ge.memoizedState,e,i)},useTransition:function(){var e=oc(oa)[0],i=on().memoizedState;return[typeof e=="boolean"?e:Fo(e),i]},useSyncExternalStore:t0,useId:C0,useHostTransitionStatus:Yf,useFormState:d0,useActionState:d0,useOptimistic:function(e,i){var s=on();return r0(s,Ge,e,i)},useMemoCache:If,useCacheRefresh:D0};Zf.useEffectEvent=_0;var P0={readContext:Dn,use:rc,useCallback:E0,useContext:Dn,useEffect:kf,useImperativeHandle:M0,useInsertionEffect:x0,useLayoutEffect:y0,useMemo:T0,useReducer:Hf,useRef:g0,useState:function(){return Hf(oa)},useDebugValue:Xf,useDeferredValue:function(e,i){var s=on();return Ge===null?Wf(s,e,i):b0(s,Ge.memoizedState,e,i)},useTransition:function(){var e=Hf(oa)[0],i=on().memoizedState;return[typeof e=="boolean"?e:Fo(e),i]},useSyncExternalStore:t0,useId:C0,useHostTransitionStatus:Yf,useFormState:m0,useActionState:m0,useOptimistic:function(e,i){var s=on();return Ge!==null?r0(s,Ge,e,i):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:If,useCacheRefresh:D0};P0.useEffectEvent=_0;function Kf(e,i,s,l){i=e.memoizedState,s=s(l,i),s=s==null?i:v({},i,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var Qf={enqueueSetState:function(e,i,s){e=e._reactInternals;var l=ui(),u=Ia(l);u.payload=i,s!=null&&(u.callback=s),i=Fa(e,u,l),i!==null&&(ei(i,e,l),Po(i,e,l))},enqueueReplaceState:function(e,i,s){e=e._reactInternals;var l=ui(),u=Ia(l);u.tag=1,u.payload=i,s!=null&&(u.callback=s),i=Fa(e,u,l),i!==null&&(ei(i,e,l),Po(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var s=ui(),l=Ia(s);l.tag=2,i!=null&&(l.callback=i),i=Fa(e,l,s),i!==null&&(ei(i,e,s),Po(i,e,s))}};function z0(e,i,s,l,u,d,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,d,S):i.prototype&&i.prototype.isPureReactComponent?!wo(s,l)||!wo(u,d):!0}function B0(e,i,s,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==e&&Qf.enqueueReplaceState(i,i.state,null)}function Ls(e,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(e=e.defaultProps){s===i&&(s=v({},s));for(var u in e)s[u]===void 0&&(s[u]=e[u])}return s}function I0(e){Vl(e)}function F0(e){console.error(e)}function H0(e){Vl(e)}function fc(e,i){try{var s=e.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function G0(e,i,s){try{var l=e.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Jf(e,i,s){return s=Ia(s),s.tag=3,s.payload={element:null},s.callback=function(){fc(e,i)},s}function V0(e){return e=Ia(e),e.tag=3,e}function k0(e,i,s,l){var u=s.type.getDerivedStateFromError;if(typeof u=="function"){var d=l.value;e.payload=function(){return u(d)},e.callback=function(){G0(i,s,l)}}var S=s.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){G0(i,s,l),typeof u!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var w=l.stack;this.componentDidCatch(l.value,{componentStack:w!==null?w:""})})}function aS(e,i,s,l,u){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&hr(i,s,u,!0),s=ri.current,s!==null){switch(s.tag){case 31:case 13:return Mi===null?Ec():s.alternate===null&&an===0&&(an=3),s.flags&=-257,s.flags|=65536,s.lanes=u,l===Jl?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),Eh(e,l,u)),!1;case 22:return s.flags|=65536,l===Jl?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),Eh(e,l,u)),!1}throw Error(a(435,s.tag))}return Eh(e,l,u),Ec(),!1}if(we)return i=ri.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=u,l!==vf&&(e=Error(a(422),{cause:l}),Do(_i(e,s)))):(l!==vf&&(i=Error(a(423),{cause:l}),Do(_i(i,s))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=_i(l,s),u=Jf(e.stateNode,l,u),Rf(e,u),an!==4&&(an=2)),!1;var d=Error(a(520),{cause:l});if(d=_i(d,s),Zo===null?Zo=[d]:Zo.push(d),an!==4&&(an=2),i===null)return!0;l=_i(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,e=u&-u,s.lanes|=e,e=Jf(s.stateNode,l,e),Rf(s,e),!1;case 1:if(i=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Wa===null||!Wa.has(d))))return s.flags|=65536,u&=-u,s.lanes|=u,u=V0(u),k0(u,e,s,l),Rf(s,u),!1}s=s.return}while(s!==null);return!1}var $f=Error(a(461)),fn=!1;function Ln(e,i,s,l){i.child=e===null?Ym(i,null,s,l):Cs(i,e.child,s,l)}function X0(e,i,s,l,u){s=s.render;var d=i.ref;if("ref"in l){var S={};for(var w in l)w!=="ref"&&(S[w]=l[w])}else S=l;return bs(i),l=Of(e,i,s,S,d,u),w=Pf(),e!==null&&!fn?(zf(e,i,u),la(e,i,u)):(we&&w&&mf(i),i.flags|=1,Ln(e,i,l,u),i.child)}function W0(e,i,s,l,u){if(e===null){var d=s.type;return typeof d=="function"&&!hf(d)&&d.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=d,q0(e,i,d,l,u)):(e=ql(s.type,null,l,i,i.mode,u),e.ref=i.ref,e.return=i,i.child=e)}if(d=e.child,!oh(e,u)){var S=d.memoizedProps;if(s=s.compare,s=s!==null?s:wo,s(S,l)&&e.ref===i.ref)return la(e,i,u)}return i.flags|=1,e=na(d,l),e.ref=i.ref,e.return=i,i.child=e}function q0(e,i,s,l,u){if(e!==null){var d=e.memoizedProps;if(wo(d,l)&&e.ref===i.ref)if(fn=!1,i.pendingProps=l=d,oh(e,u))(e.flags&131072)!==0&&(fn=!0);else return i.lanes=e.lanes,la(e,i,u)}return th(e,i,s,l,u)}function Y0(e,i,s,l){var u=l.children,d=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(d=d!==null?d.baseLanes|s:s,e!==null){for(l=i.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~d}else l=0,i.child=null;return j0(e,i,d,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Kl(i,d!==null?d.cachePool:null),d!==null?Km(i,d):Df(),Qm(i);else return l=i.lanes=536870912,j0(e,i,d!==null?d.baseLanes|s:s,s,l)}else d!==null?(Kl(i,d.cachePool),Km(i,d),Ga(),i.memoizedState=null):(e!==null&&Kl(i,null),Df(),Ga());return Ln(e,i,u,s),i.child}function Vo(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function j0(e,i,s,l,u){var d=Tf();return d=d===null?null:{parent:cn._currentValue,pool:d},i.memoizedState={baseLanes:s,cachePool:d},e!==null&&Kl(i,null),Df(),Qm(i),e!==null&&hr(e,i,l,!0),i.childLanes=u,null}function hc(e,i){return i=pc({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function Z0(e,i,s){return Cs(i,e.child,null,s),e=hc(i,i.pendingProps),e.flags|=2,oi(i),i.memoizedState=null,e}function sS(e,i,s){var l=i.pendingProps,u=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(we){if(l.mode==="hidden")return e=hc(i,l),i.lanes=536870912,Vo(null,e);if(Uf(i),(e=Ke)?(e=ov(e,Si),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Vi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},s=Um(e),s.return=i,i.child=s,Cn=i,Ke=null)):e=null,e===null)throw Pa(i);return i.lanes=536870912,null}return hc(i,l)}var d=e.memoizedState;if(d!==null){var S=d.dehydrated;if(Uf(i),u)if(i.flags&256)i.flags&=-257,i=Z0(e,i,s);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(fn||hr(e,i,s,!1),u=(s&e.childLanes)!==0,fn||u){if(l=qe,l!==null&&(S=Gi(l,s),S!==0&&S!==d.retryLane))throw d.retryLane=S,Ss(e,S),ei(l,e,S),$f;Ec(),i=Z0(e,i,s)}else e=d.treeContext,Ke=Ei(S.nextSibling),Cn=i,we=!0,Oa=null,Si=!1,e!==null&&Pm(i,e),i=hc(i,l),i.flags|=4096;return i}return e=na(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function dc(e,i){var s=i.ref;if(s===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(i.flags|=4194816)}}function th(e,i,s,l,u){return bs(i),s=Of(e,i,s,l,void 0,u),l=Pf(),e!==null&&!fn?(zf(e,i,u),la(e,i,u)):(we&&l&&mf(i),i.flags|=1,Ln(e,i,s,u),i.child)}function K0(e,i,s,l,u,d){return bs(i),i.updateQueue=null,s=$m(i,l,s,u),Jm(e),l=Pf(),e!==null&&!fn?(zf(e,i,d),la(e,i,d)):(we&&l&&mf(i),i.flags|=1,Ln(e,i,s,d),i.child)}function Q0(e,i,s,l,u){if(bs(i),i.stateNode===null){var d=lr,S=s.contextType;typeof S=="object"&&S!==null&&(d=Dn(S)),d=new s(l,d),i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=Qf,i.stateNode=d,d._reactInternals=i,d=i.stateNode,d.props=l,d.state=i.memoizedState,d.refs={},Af(i),S=s.contextType,d.context=typeof S=="object"&&S!==null?Dn(S):lr,d.state=i.memoizedState,S=s.getDerivedStateFromProps,typeof S=="function"&&(Kf(i,s,S,l),d.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(S=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),S!==d.state&&Qf.enqueueReplaceState(d,d.state,null),Bo(i,l,d,u),zo(),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){d=i.stateNode;var w=i.memoizedProps,G=Ls(s,w);d.props=G;var nt=d.context,dt=s.contextType;S=lr,typeof dt=="object"&&dt!==null&&(S=Dn(dt));var _t=s.getDerivedStateFromProps;dt=typeof _t=="function"||typeof d.getSnapshotBeforeUpdate=="function",w=i.pendingProps!==w,dt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(w||nt!==S)&&B0(i,d,l,S),Ba=!1;var st=i.memoizedState;d.state=st,Bo(i,l,d,u),zo(),nt=i.memoizedState,w||st!==nt||Ba?(typeof _t=="function"&&(Kf(i,s,_t,l),nt=i.memoizedState),(G=Ba||z0(i,s,G,l,st,nt,S))?(dt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(i.flags|=4194308)):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=nt),d.props=l,d.state=nt,d.context=S,l=G):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{d=i.stateNode,wf(e,i),S=i.memoizedProps,dt=Ls(s,S),d.props=dt,_t=i.pendingProps,st=d.context,nt=s.contextType,G=lr,typeof nt=="object"&&nt!==null&&(G=Dn(nt)),w=s.getDerivedStateFromProps,(nt=typeof w=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(S!==_t||st!==G)&&B0(i,d,l,G),Ba=!1,st=i.memoizedState,d.state=st,Bo(i,l,d,u),zo();var ut=i.memoizedState;S!==_t||st!==ut||Ba||e!==null&&e.dependencies!==null&&jl(e.dependencies)?(typeof w=="function"&&(Kf(i,s,w,l),ut=i.memoizedState),(dt=Ba||z0(i,s,dt,l,st,ut,G)||e!==null&&e.dependencies!==null&&jl(e.dependencies))?(nt||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,ut,G),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,ut,G)),typeof d.componentDidUpdate=="function"&&(i.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof d.componentDidUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ut),d.props=l,d.state=ut,d.context=G,l=dt):(typeof d.componentDidUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&st===e.memoizedState||(i.flags|=1024),l=!1)}return d=l,dc(e,i),l=(i.flags&128)!==0,d||l?(d=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:d.render(),i.flags|=1,e!==null&&l?(i.child=Cs(i,e.child,null,u),i.child=Cs(i,null,s,u)):Ln(e,i,s,u),i.memoizedState=d.state,e=i.child):e=la(e,i,u),e}function J0(e,i,s,l){return Es(),i.flags|=256,Ln(e,i,s,l),i.child}var eh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nh(e){return{baseLanes:e,cachePool:Gm()}}function ih(e,i,s){return e=e!==null?e.childLanes&~s:0,i&&(e|=ci),e}function $0(e,i,s){var l=i.pendingProps,u=!1,d=(i.flags&128)!==0,S;if((S=d)||(S=e!==null&&e.memoizedState===null?!1:(rn.current&2)!==0),S&&(u=!0,i.flags&=-129),S=(i.flags&32)!==0,i.flags&=-33,e===null){if(we){if(u?Ha(i):Ga(),(e=Ke)?(e=ov(e,Si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Vi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},s=Um(e),s.return=i,i.child=s,Cn=i,Ke=null)):e=null,e===null)throw Pa(i);return Fh(e)?i.lanes=32:i.lanes=536870912,null}var w=l.children;return l=l.fallback,u?(Ga(),u=i.mode,w=pc({mode:"hidden",children:w},u),l=Ms(l,u,s,null),w.return=i,l.return=i,w.sibling=l,i.child=w,l=i.child,l.memoizedState=nh(s),l.childLanes=ih(e,S,s),i.memoizedState=eh,Vo(null,l)):(Ha(i),ah(i,w))}var G=e.memoizedState;if(G!==null&&(w=G.dehydrated,w!==null)){if(d)i.flags&256?(Ha(i),i.flags&=-257,i=sh(e,i,s)):i.memoizedState!==null?(Ga(),i.child=e.child,i.flags|=128,i=null):(Ga(),w=l.fallback,u=i.mode,l=pc({mode:"visible",children:l.children},u),w=Ms(w,u,s,null),w.flags|=2,l.return=i,w.return=i,l.sibling=w,i.child=l,Cs(i,e.child,null,s),l=i.child,l.memoizedState=nh(s),l.childLanes=ih(e,S,s),i.memoizedState=eh,i=Vo(null,l));else if(Ha(i),Fh(w)){if(S=w.nextSibling&&w.nextSibling.dataset,S)var nt=S.dgst;S=nt,l=Error(a(419)),l.stack="",l.digest=S,Do({value:l,source:null,stack:null}),i=sh(e,i,s)}else if(fn||hr(e,i,s,!1),S=(s&e.childLanes)!==0,fn||S){if(S=qe,S!==null&&(l=Gi(S,s),l!==0&&l!==G.retryLane))throw G.retryLane=l,Ss(e,l),ei(S,e,l),$f;Ih(w)||Ec(),i=sh(e,i,s)}else Ih(w)?(i.flags|=192,i.child=e.child,i=null):(e=G.treeContext,Ke=Ei(w.nextSibling),Cn=i,we=!0,Oa=null,Si=!1,e!==null&&Pm(i,e),i=ah(i,l.children),i.flags|=4096);return i}return u?(Ga(),w=l.fallback,u=i.mode,G=e.child,nt=G.sibling,l=na(G,{mode:"hidden",children:l.children}),l.subtreeFlags=G.subtreeFlags&65011712,nt!==null?w=na(nt,w):(w=Ms(w,u,s,null),w.flags|=2),w.return=i,l.return=i,l.sibling=w,i.child=l,Vo(null,l),l=i.child,w=e.child.memoizedState,w===null?w=nh(s):(u=w.cachePool,u!==null?(G=cn._currentValue,u=u.parent!==G?{parent:G,pool:G}:u):u=Gm(),w={baseLanes:w.baseLanes|s,cachePool:u}),l.memoizedState=w,l.childLanes=ih(e,S,s),i.memoizedState=eh,Vo(e.child,l)):(Ha(i),s=e.child,e=s.sibling,s=na(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,e!==null&&(S=i.deletions,S===null?(i.deletions=[e],i.flags|=16):S.push(e)),i.child=s,i.memoizedState=null,s)}function ah(e,i){return i=pc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function pc(e,i){return e=si(22,e,null,i),e.lanes=0,e}function sh(e,i,s){return Cs(i,e.child,null,s),e=ah(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function tg(e,i,s){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),yf(e.return,i,s)}function rh(e,i,s,l,u,d){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:u,treeForkCount:d}:(S.isBackwards=i,S.rendering=null,S.renderingStartTime=0,S.last=l,S.tail=s,S.tailMode=u,S.treeForkCount=d)}function eg(e,i,s){var l=i.pendingProps,u=l.revealOrder,d=l.tail;l=l.children;var S=rn.current,w=(S&2)!==0;if(w?(S=S&1|2,i.flags|=128):S&=1,Mt(rn,S),Ln(e,i,l,s),l=we?Co:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tg(e,s,i);else if(e.tag===19)tg(e,s,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(s=i.child,u=null;s!==null;)e=s.alternate,e!==null&&nc(e)===null&&(u=s),s=s.sibling;s=u,s===null?(u=i.child,i.child=null):(u=s.sibling,s.sibling=null),rh(i,!1,u,s,d,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,u=i.child,i.child=null;u!==null;){if(e=u.alternate,e!==null&&nc(e)===null){i.child=u;break}e=u.sibling,u.sibling=s,s=u,u=e}rh(i,!0,s,null,d,l);break;case"together":rh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function la(e,i,s){if(e!==null&&(i.dependencies=e.dependencies),Xa|=i.lanes,(s&i.childLanes)===0)if(e!==null){if(hr(e,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,s=na(e,e.pendingProps),i.child=s,s.return=i;e.sibling!==null;)e=e.sibling,s=s.sibling=na(e,e.pendingProps),s.return=i;s.sibling=null}return i.child}function oh(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&jl(e)))}function rS(e,i,s){switch(i.tag){case 3:Ot(i,i.stateNode.containerInfo),za(i,cn,e.memoizedState.cache),Es();break;case 27:case 5:se(i);break;case 4:Ot(i,i.stateNode.containerInfo);break;case 10:za(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Uf(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ha(i),i.flags|=128,null):(s&i.child.childLanes)!==0?$0(e,i,s):(Ha(i),e=la(e,i,s),e!==null?e.sibling:null);Ha(i);break;case 19:var u=(e.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(hr(e,i,s,!1),l=(s&i.childLanes)!==0),u){if(l)return eg(e,i,s);i.flags|=128}if(u=i.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Mt(rn,rn.current),l)break;return null;case 22:return i.lanes=0,Y0(e,i,s,i.pendingProps);case 24:za(i,cn,e.memoizedState.cache)}return la(e,i,s)}function ng(e,i,s){if(e!==null)if(e.memoizedProps!==i.pendingProps)fn=!0;else{if(!oh(e,s)&&(i.flags&128)===0)return fn=!1,rS(e,i,s);fn=(e.flags&131072)!==0}else fn=!1,we&&(i.flags&1048576)!==0&&Om(i,Co,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=ws(i.elementType),i.type=e,typeof e=="function")hf(e)?(l=Ls(e,l),i.tag=1,i=Q0(null,i,e,l,s)):(i.tag=0,i=th(null,i,e,l,s));else{if(e!=null){var u=e.$$typeof;if(u===b){i.tag=11,i=X0(null,i,e,l,s);break t}else if(u===z){i.tag=14,i=W0(null,i,e,l,s);break t}}throw i=tt(e)||e,Error(a(306,i,""))}}return i;case 0:return th(e,i,i.type,i.pendingProps,s);case 1:return l=i.type,u=Ls(l,i.pendingProps),Q0(e,i,l,u,s);case 3:t:{if(Ot(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var d=i.memoizedState;u=d.element,wf(e,i),Bo(i,l,null,s);var S=i.memoizedState;if(l=S.cache,za(i,cn,l),l!==d.cache&&Sf(i,[cn],s,!0),zo(),l=S.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:S.cache},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){i=J0(e,i,l,s);break t}else if(l!==u){u=_i(Error(a(424)),i),Do(u),i=J0(e,i,l,s);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ke=Ei(e.firstChild),Cn=i,we=!0,Oa=null,Si=!0,s=Ym(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(Es(),l===u){i=la(e,i,s);break t}Ln(e,i,l,s)}i=i.child}return i;case 26:return dc(e,i),e===null?(s=dv(i.type,null,i.pendingProps,null))?i.memoizedState=s:we||(s=i.type,e=i.pendingProps,l=Dc(mt.current).createElement(s),l[en]=i,l[wn]=e,Un(l,s,e),It(l),i.stateNode=l):i.memoizedState=dv(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return se(i),e===null&&we&&(l=i.stateNode=uv(i.type,i.pendingProps,mt.current),Cn=i,Si=!0,u=Ke,Za(i.type)?(Hh=u,Ke=Ei(l.firstChild)):Ke=u),Ln(e,i,i.pendingProps.children,s),dc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&we&&((u=l=Ke)&&(l=zS(l,i.type,i.pendingProps,Si),l!==null?(i.stateNode=l,Cn=i,Ke=Ei(l.firstChild),Si=!1,u=!0):u=!1),u||Pa(i)),se(i),u=i.type,d=i.pendingProps,S=e!==null?e.memoizedProps:null,l=d.children,Ph(u,d)?l=null:S!==null&&Ph(u,S)&&(i.flags|=32),i.memoizedState!==null&&(u=Of(e,i,Qy,null,null,s),il._currentValue=u),dc(e,i),Ln(e,i,l,s),i.child;case 6:return e===null&&we&&((e=s=Ke)&&(s=BS(s,i.pendingProps,Si),s!==null?(i.stateNode=s,Cn=i,Ke=null,e=!0):e=!1),e||Pa(i)),null;case 13:return $0(e,i,s);case 4:return Ot(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=Cs(i,null,l,s):Ln(e,i,l,s),i.child;case 11:return X0(e,i,i.type,i.pendingProps,s);case 7:return Ln(e,i,i.pendingProps,s),i.child;case 8:return Ln(e,i,i.pendingProps.children,s),i.child;case 12:return Ln(e,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,za(i,i.type,l.value),Ln(e,i,l.children,s),i.child;case 9:return u=i.type._context,l=i.pendingProps.children,bs(i),u=Dn(u),l=l(u),i.flags|=1,Ln(e,i,l,s),i.child;case 14:return W0(e,i,i.type,i.pendingProps,s);case 15:return q0(e,i,i.type,i.pendingProps,s);case 19:return eg(e,i,s);case 31:return sS(e,i,s);case 22:return Y0(e,i,s,i.pendingProps);case 24:return bs(i),l=Dn(cn),e===null?(u=Tf(),u===null&&(u=qe,d=Mf(),u.pooledCache=d,d.refCount++,d!==null&&(u.pooledCacheLanes|=s),u=d),i.memoizedState={parent:l,cache:u},Af(i),za(i,cn,u)):((e.lanes&s)!==0&&(wf(e,i),Bo(i,null,null,s),zo()),u=e.memoizedState,d=i.memoizedState,u.parent!==l?(u={parent:l,cache:l},i.memoizedState=u,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=u),za(i,cn,l)):(l=d.cache,za(i,cn,l),l!==u.cache&&Sf(i,[cn],s,!0))),Ln(e,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ca(e){e.flags|=4}function lh(e,i,s,l,u){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Cg())e.flags|=8192;else throw Rs=Jl,bf}else e.flags&=-16777217}function ig(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!_v(i))if(Cg())e.flags|=8192;else throw Rs=Jl,bf}function mc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?mn():536870912,e.lanes|=i,Tr|=i)}function ko(e,i){if(!we)switch(e.tailMode){case"hidden":i=e.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Qe(e){var i=e.alternate!==null&&e.alternate.child===e.child,s=0,l=0;if(i)for(var u=e.child;u!==null;)s|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)s|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=s,i}function oS(e,i,s){var l=i.pendingProps;switch(gf(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(i),null;case 1:return Qe(i),null;case 3:return s=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),sa(cn),Xt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(fr(i)?ca(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,_f())),Qe(i),null;case 26:var u=i.type,d=i.memoizedState;return e===null?(ca(i),d!==null?(Qe(i),ig(i,d)):(Qe(i),lh(i,u,null,l,s))):d?d!==e.memoizedState?(ca(i),Qe(i),ig(i,d)):(Qe(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&ca(i),Qe(i),lh(i,u,e,l,s)),null;case 27:if(Se(i),s=mt.current,u=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ca(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Qe(i),null}e=K.current,fr(i)?zm(i):(e=uv(u,l,s),i.stateNode=e,ca(i))}return Qe(i),null;case 5:if(Se(i),u=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ca(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Qe(i),null}if(d=K.current,fr(i))zm(i);else{var S=Dc(mt.current);switch(d){case 1:d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":d=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":d=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":d=S.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof l.is=="string"?S.createElement("select",{is:l.is}):S.createElement("select"),l.multiple?d.multiple=!0:l.size&&(d.size=l.size);break;default:d=typeof l.is=="string"?S.createElement(u,{is:l.is}):S.createElement(u)}}d[en]=i,d[wn]=l;t:for(S=i.child;S!==null;){if(S.tag===5||S.tag===6)d.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===i)break t;for(;S.sibling===null;){if(S.return===null||S.return===i)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}i.stateNode=d;t:switch(Un(d,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ca(i)}}return Qe(i),lh(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,s),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ca(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=mt.current,fr(i)){if(e=i.stateNode,s=i.memoizedProps,l=null,u=Cn,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[en]=i,e=!!(e.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||$g(e.nodeValue,s)),e||Pa(i,!0)}else e=Dc(e).createTextNode(l),e[en]=i,i.stateNode=e}return Qe(i),null;case 31:if(s=i.memoizedState,e===null||e.memoizedState!==null){if(l=fr(i),s!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[en]=i}else Es(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Qe(i),e=!1}else s=_f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),e=!0;if(!e)return i.flags&256?(oi(i),i):(oi(i),null);if((i.flags&128)!==0)throw Error(a(558))}return Qe(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=fr(i),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=i.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[en]=i}else Es(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Qe(i),u=!1}else u=_f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return i.flags&256?(oi(i),i):(oi(i),null)}return oi(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,e=e!==null&&e.memoizedState!==null,s&&(l=i.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),d=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==u&&(l.flags|=2048)),s!==e&&s&&(i.child.flags|=8192),mc(i,i.updateQueue),Qe(i),null);case 4:return Xt(),e===null&&Dh(i.stateNode.containerInfo),Qe(i),null;case 10:return sa(i.type),Qe(i),null;case 19:if(it(rn),l=i.memoizedState,l===null)return Qe(i),null;if(u=(i.flags&128)!==0,d=l.rendering,d===null)if(u)ko(l,!1);else{if(an!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(d=nc(e),d!==null){for(i.flags|=128,ko(l,!1),e=d.updateQueue,i.updateQueue=e,mc(i,e),i.subtreeFlags=0,e=s,s=i.child;s!==null;)Lm(s,e),s=s.sibling;return Mt(rn,rn.current&1|2),we&&ia(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&ht()>yc&&(i.flags|=128,u=!0,ko(l,!1),i.lanes=4194304)}else{if(!u)if(e=nc(d),e!==null){if(i.flags|=128,u=!0,e=e.updateQueue,i.updateQueue=e,mc(i,e),ko(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!we)return Qe(i),null}else 2*ht()-l.renderingStartTime>yc&&s!==536870912&&(i.flags|=128,u=!0,ko(l,!1),i.lanes=4194304);l.isBackwards?(d.sibling=i.child,i.child=d):(e=l.last,e!==null?e.sibling=d:i.child=d,l.last=d)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ht(),e.sibling=null,s=rn.current,Mt(rn,u?s&1|2:s&1),we&&ia(i,l.treeForkCount),e):(Qe(i),null);case 22:case 23:return oi(i),Lf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(Qe(i),i.subtreeFlags&6&&(i.flags|=8192)):Qe(i),s=i.updateQueue,s!==null&&mc(i,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),e!==null&&it(As),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),sa(cn),Qe(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function lS(e,i){switch(gf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return sa(cn),Xt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Se(i),null;case 31:if(i.memoizedState!==null){if(oi(i),i.alternate===null)throw Error(a(340));Es()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(oi(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Es()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return it(rn),null;case 4:return Xt(),null;case 10:return sa(i.type),null;case 22:case 23:return oi(i),Lf(),e!==null&&it(As),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return sa(cn),null;case 25:return null;default:return null}}function ag(e,i){switch(gf(i),i.tag){case 3:sa(cn),Xt();break;case 26:case 27:case 5:Se(i);break;case 4:Xt();break;case 31:i.memoizedState!==null&&oi(i);break;case 13:oi(i);break;case 19:it(rn);break;case 10:sa(i.type);break;case 22:case 23:oi(i),Lf(),e!==null&&it(As);break;case 24:sa(cn)}}function Xo(e,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&e)===e){l=void 0;var d=s.create,S=s.inst;l=d(),S.destroy=l}s=s.next}while(s!==u)}}catch(w){Be(i,i.return,w)}}function Va(e,i,s){try{var l=i.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var d=u.next;l=d;do{if((l.tag&e)===e){var S=l.inst,w=S.destroy;if(w!==void 0){S.destroy=void 0,u=i;var G=s,nt=w;try{nt()}catch(dt){Be(u,G,dt)}}}l=l.next}while(l!==d)}}catch(dt){Be(i,i.return,dt)}}function sg(e){var i=e.updateQueue;if(i!==null){var s=e.stateNode;try{Zm(i,s)}catch(l){Be(e,e.return,l)}}}function rg(e,i,s){s.props=Ls(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(l){Be(e,i,l)}}function Wo(e,i){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof s=="function"?e.refCleanup=s(l):s.current=l}}catch(u){Be(e,i,u)}}function Xi(e,i){var s=e.ref,l=e.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(u){Be(e,i,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(u){Be(e,i,u)}else s.current=null}function og(e){var i=e.type,s=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(u){Be(e,e.return,u)}}function ch(e,i,s){try{var l=e.stateNode;DS(l,e.type,s,i),l[wn]=i}catch(u){Be(e,e.return,u)}}function lg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Za(e.type)||e.tag===4}function uh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||lg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Za(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fh(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(e),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=ta));else if(l!==4&&(l===27&&Za(e.type)&&(s=e.stateNode,i=null),e=e.child,e!==null))for(fh(e,i,s),e=e.sibling;e!==null;)fh(e,i,s),e=e.sibling}function gc(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?s.insertBefore(e,i):s.appendChild(e);else if(l!==4&&(l===27&&Za(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(gc(e,i,s),e=e.sibling;e!==null;)gc(e,i,s),e=e.sibling}function cg(e){var i=e.stateNode,s=e.memoizedProps;try{for(var l=e.type,u=i.attributes;u.length;)i.removeAttributeNode(u[0]);Un(i,l,s),i[en]=e,i[wn]=s}catch(d){Be(e,e.return,d)}}var ua=!1,hn=!1,hh=!1,ug=typeof WeakSet=="function"?WeakSet:Set,Mn=null;function cS(e,i){if(e=e.containerInfo,Nh=Bc,e=Mm(e),sf(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break t}var S=0,w=-1,G=-1,nt=0,dt=0,_t=e,st=null;e:for(;;){for(var ut;_t!==s||u!==0&&_t.nodeType!==3||(w=S+u),_t!==d||l!==0&&_t.nodeType!==3||(G=S+l),_t.nodeType===3&&(S+=_t.nodeValue.length),(ut=_t.firstChild)!==null;)st=_t,_t=ut;for(;;){if(_t===e)break e;if(st===s&&++nt===u&&(w=S),st===d&&++dt===l&&(G=S),(ut=_t.nextSibling)!==null)break;_t=st,st=_t.parentNode}_t=ut}s=w===-1||G===-1?null:{start:w,end:G}}else s=null}s=s||{start:0,end:0}}else s=null;for(Oh={focusedElem:e,selectionRange:s},Bc=!1,Mn=i;Mn!==null;)if(i=Mn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,Mn=e;else for(;Mn!==null;){switch(i=Mn,d=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(s=0;s<e.length;s++)u=e[s],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,s=i,u=d.memoizedProps,d=d.memoizedState,l=s.stateNode;try{var Zt=Ls(s.type,u);e=l.getSnapshotBeforeUpdate(Zt,d),l.__reactInternalSnapshotBeforeUpdate=e}catch(oe){Be(s,s.return,oe)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,s=e.nodeType,s===9)Bh(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Bh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Mn=e;break}Mn=i.return}}function fg(e,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:ha(e,s),l&4&&Xo(5,s);break;case 1:if(ha(e,s),l&4)if(e=s.stateNode,i===null)try{e.componentDidMount()}catch(S){Be(s,s.return,S)}else{var u=Ls(s.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(u,i,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Be(s,s.return,S)}}l&64&&sg(s),l&512&&Wo(s,s.return);break;case 3:if(ha(e,s),l&64&&(e=s.updateQueue,e!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Zm(e,i)}catch(S){Be(s,s.return,S)}}break;case 27:i===null&&l&4&&cg(s);case 26:case 5:ha(e,s),i===null&&l&4&&og(s),l&512&&Wo(s,s.return);break;case 12:ha(e,s);break;case 31:ha(e,s),l&4&&pg(e,s);break;case 13:ha(e,s),l&4&&mg(e,s),l&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=_S.bind(null,s),IS(e,s))));break;case 22:if(l=s.memoizedState!==null||ua,!l){i=i!==null&&i.memoizedState!==null||hn,u=ua;var d=hn;ua=l,(hn=i)&&!d?da(e,s,(s.subtreeFlags&8772)!==0):ha(e,s),ua=u,hn=d}break;case 30:break;default:ha(e,s)}}function hg(e){var i=e.alternate;i!==null&&(e.alternate=null,hg(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&ct(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,Qn=!1;function fa(e,i,s){for(s=s.child;s!==null;)dg(e,i,s),s=s.sibling}function dg(e,i,s){if(ee&&typeof ee.onCommitFiberUnmount=="function")try{ee.onCommitFiberUnmount(ae,s)}catch{}switch(s.tag){case 26:hn||Xi(s,i),fa(e,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:hn||Xi(s,i);var l=$e,u=Qn;Za(s.type)&&($e=s.stateNode,Qn=!1),fa(e,i,s),tl(s.stateNode),$e=l,Qn=u;break;case 5:hn||Xi(s,i);case 6:if(l=$e,u=Qn,$e=null,fa(e,i,s),$e=l,Qn=u,$e!==null)if(Qn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(s.stateNode)}catch(d){Be(s,i,d)}else try{$e.removeChild(s.stateNode)}catch(d){Be(s,i,d)}break;case 18:$e!==null&&(Qn?(e=$e,sv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),Ur(e)):sv($e,s.stateNode));break;case 4:l=$e,u=Qn,$e=s.stateNode.containerInfo,Qn=!0,fa(e,i,s),$e=l,Qn=u;break;case 0:case 11:case 14:case 15:Va(2,s,i),hn||Va(4,s,i),fa(e,i,s);break;case 1:hn||(Xi(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&rg(s,i,l)),fa(e,i,s);break;case 21:fa(e,i,s);break;case 22:hn=(l=hn)||s.memoizedState!==null,fa(e,i,s),hn=l;break;default:fa(e,i,s)}}function pg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ur(e)}catch(s){Be(i,i.return,s)}}}function mg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ur(e)}catch(s){Be(i,i.return,s)}}function uS(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new ug),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new ug),i;default:throw Error(a(435,e.tag))}}function vc(e,i){var s=uS(e);i.forEach(function(l){if(!s.has(l)){s.add(l);var u=xS.bind(null,e,l);l.then(u,u)}})}function Jn(e,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],d=e,S=i,w=S;t:for(;w!==null;){switch(w.tag){case 27:if(Za(w.type)){$e=w.stateNode,Qn=!1;break t}break;case 5:$e=w.stateNode,Qn=!1;break t;case 3:case 4:$e=w.stateNode.containerInfo,Qn=!0;break t}w=w.return}if($e===null)throw Error(a(160));dg(d,S,u),$e=null,Qn=!1,d=u.alternate,d!==null&&(d.return=null),u.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)gg(i,e),i=i.sibling}var Ui=null;function gg(e,i){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Jn(i,e),$n(e),l&4&&(Va(3,e,e.return),Xo(3,e),Va(5,e,e.return));break;case 1:Jn(i,e),$n(e),l&512&&(hn||s===null||Xi(s,s.return)),l&64&&ua&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var u=Ui;if(Jn(i,e),$n(e),l&512&&(hn||s===null||Xi(s,s.return)),l&4){var d=s!==null?s.memoizedState:null;if(l=e.memoizedState,s===null)if(l===null)if(e.stateNode===null){t:{l=e.type,s=e.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":d=u.getElementsByTagName("title")[0],(!d||d[Y]||d[en]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=u.createElement(l),u.head.insertBefore(d,u.querySelector("head > title"))),Un(d,l,s),d[en]=e,It(d),l=d;break t;case"link":var S=gv("link","href",u).get(l+(s.href||""));if(S){for(var w=0;w<S.length;w++)if(d=S[w],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){S.splice(w,1);break e}}d=u.createElement(l),Un(d,l,s),u.head.appendChild(d);break;case"meta":if(S=gv("meta","content",u).get(l+(s.content||""))){for(w=0;w<S.length;w++)if(d=S[w],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){S.splice(w,1);break e}}d=u.createElement(l),Un(d,l,s),u.head.appendChild(d);break;default:throw Error(a(468,l))}d[en]=e,It(d),l=d}e.stateNode=l}else vv(u,e.type,e.stateNode);else e.stateNode=mv(u,l,e.memoizedProps);else d!==l?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,l===null?vv(u,e.type,e.stateNode):mv(u,l,e.memoizedProps)):l===null&&e.stateNode!==null&&ch(e,e.memoizedProps,s.memoizedProps)}break;case 27:Jn(i,e),$n(e),l&512&&(hn||s===null||Xi(s,s.return)),s!==null&&l&4&&ch(e,e.memoizedProps,s.memoizedProps);break;case 5:if(Jn(i,e),$n(e),l&512&&(hn||s===null||Xi(s,s.return)),e.flags&32){u=e.stateNode;try{er(u,"")}catch(Zt){Be(e,e.return,Zt)}}l&4&&e.stateNode!=null&&(u=e.memoizedProps,ch(e,u,s!==null?s.memoizedProps:u)),l&1024&&(hh=!0);break;case 6:if(Jn(i,e),$n(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,s=e.stateNode;try{s.nodeValue=l}catch(Zt){Be(e,e.return,Zt)}}break;case 3:if(Nc=null,u=Ui,Ui=Lc(i.containerInfo),Jn(i,e),Ui=u,$n(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Ur(i.containerInfo)}catch(Zt){Be(e,e.return,Zt)}hh&&(hh=!1,vg(e));break;case 4:l=Ui,Ui=Lc(e.stateNode.containerInfo),Jn(i,e),$n(e),Ui=l;break;case 12:Jn(i,e),$n(e);break;case 31:Jn(i,e),$n(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,vc(e,l)));break;case 13:Jn(i,e),$n(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(xc=ht()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,vc(e,l)));break;case 22:u=e.memoizedState!==null;var G=s!==null&&s.memoizedState!==null,nt=ua,dt=hn;if(ua=nt||u,hn=dt||G,Jn(i,e),hn=dt,ua=nt,$n(e),l&8192)t:for(i=e.stateNode,i._visibility=u?i._visibility&-2:i._visibility|1,u&&(s===null||G||ua||hn||Us(e)),s=null,i=e;;){if(i.tag===5||i.tag===26){if(s===null){G=s=i;try{if(d=G.stateNode,u)S=d.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{w=G.stateNode;var _t=G.memoizedProps.style,st=_t!=null&&_t.hasOwnProperty("display")?_t.display:null;w.style.display=st==null||typeof st=="boolean"?"":(""+st).trim()}}catch(Zt){Be(G,G.return,Zt)}}}else if(i.tag===6){if(s===null){G=i;try{G.stateNode.nodeValue=u?"":G.memoizedProps}catch(Zt){Be(G,G.return,Zt)}}}else if(i.tag===18){if(s===null){G=i;try{var ut=G.stateNode;u?rv(ut,!0):rv(G.stateNode,!1)}catch(Zt){Be(G,G.return,Zt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,vc(e,s))));break;case 19:Jn(i,e),$n(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,vc(e,l)));break;case 30:break;case 21:break;default:Jn(i,e),$n(e)}}function $n(e){var i=e.flags;if(i&2){try{for(var s,l=e.return;l!==null;){if(lg(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var u=s.stateNode,d=uh(e);gc(e,d,u);break;case 5:var S=s.stateNode;s.flags&32&&(er(S,""),s.flags&=-33);var w=uh(e);gc(e,w,S);break;case 3:case 4:var G=s.stateNode.containerInfo,nt=uh(e);fh(e,nt,G);break;default:throw Error(a(161))}}catch(dt){Be(e,e.return,dt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function vg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;vg(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function ha(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)fg(e,i.alternate,i),i=i.sibling}function Us(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Va(4,i,i.return),Us(i);break;case 1:Xi(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&rg(i,i.return,s),Us(i);break;case 27:tl(i.stateNode);case 26:case 5:Xi(i,i.return),Us(i);break;case 22:i.memoizedState===null&&Us(i);break;case 30:Us(i);break;default:Us(i)}e=e.sibling}}function da(e,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,u=e,d=i,S=d.flags;switch(d.tag){case 0:case 11:case 15:da(u,d,s),Xo(4,d);break;case 1:if(da(u,d,s),l=d,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(nt){Be(l,l.return,nt)}if(l=d,u=l.updateQueue,u!==null){var w=l.stateNode;try{var G=u.shared.hiddenCallbacks;if(G!==null)for(u.shared.hiddenCallbacks=null,u=0;u<G.length;u++)jm(G[u],w)}catch(nt){Be(l,l.return,nt)}}s&&S&64&&sg(d),Wo(d,d.return);break;case 27:cg(d);case 26:case 5:da(u,d,s),s&&l===null&&S&4&&og(d),Wo(d,d.return);break;case 12:da(u,d,s);break;case 31:da(u,d,s),s&&S&4&&pg(u,d);break;case 13:da(u,d,s),s&&S&4&&mg(u,d);break;case 22:d.memoizedState===null&&da(u,d,s),Wo(d,d.return);break;case 30:break;default:da(u,d,s)}i=i.sibling}}function dh(e,i){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&Lo(s))}function ph(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Lo(e))}function Ni(e,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)_g(e,i,s,l),i=i.sibling}function _g(e,i,s,l){var u=i.flags;switch(i.tag){case 0:case 11:case 15:Ni(e,i,s,l),u&2048&&Xo(9,i);break;case 1:Ni(e,i,s,l);break;case 3:Ni(e,i,s,l),u&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Lo(e)));break;case 12:if(u&2048){Ni(e,i,s,l),e=i.stateNode;try{var d=i.memoizedProps,S=d.id,w=d.onPostCommit;typeof w=="function"&&w(S,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(G){Be(i,i.return,G)}}else Ni(e,i,s,l);break;case 31:Ni(e,i,s,l);break;case 13:Ni(e,i,s,l);break;case 23:break;case 22:d=i.stateNode,S=i.alternate,i.memoizedState!==null?d._visibility&2?Ni(e,i,s,l):qo(e,i):d._visibility&2?Ni(e,i,s,l):(d._visibility|=2,Sr(e,i,s,l,(i.subtreeFlags&10256)!==0||!1)),u&2048&&dh(S,i);break;case 24:Ni(e,i,s,l),u&2048&&ph(i.alternate,i);break;default:Ni(e,i,s,l)}}function Sr(e,i,s,l,u){for(u=u&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var d=e,S=i,w=s,G=l,nt=S.flags;switch(S.tag){case 0:case 11:case 15:Sr(d,S,w,G,u),Xo(8,S);break;case 23:break;case 22:var dt=S.stateNode;S.memoizedState!==null?dt._visibility&2?Sr(d,S,w,G,u):qo(d,S):(dt._visibility|=2,Sr(d,S,w,G,u)),u&&nt&2048&&dh(S.alternate,S);break;case 24:Sr(d,S,w,G,u),u&&nt&2048&&ph(S.alternate,S);break;default:Sr(d,S,w,G,u)}i=i.sibling}}function qo(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=e,l=i,u=l.flags;switch(l.tag){case 22:qo(s,l),u&2048&&dh(l.alternate,l);break;case 24:qo(s,l),u&2048&&ph(l.alternate,l);break;default:qo(s,l)}i=i.sibling}}var Yo=8192;function Mr(e,i,s){if(e.subtreeFlags&Yo)for(e=e.child;e!==null;)xg(e,i,s),e=e.sibling}function xg(e,i,s){switch(e.tag){case 26:Mr(e,i,s),e.flags&Yo&&e.memoizedState!==null&&KS(s,Ui,e.memoizedState,e.memoizedProps);break;case 5:Mr(e,i,s);break;case 3:case 4:var l=Ui;Ui=Lc(e.stateNode.containerInfo),Mr(e,i,s),Ui=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Yo,Yo=16777216,Mr(e,i,s),Yo=l):Mr(e,i,s));break;default:Mr(e,i,s)}}function yg(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function jo(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Mn=l,Mg(l,e)}yg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Sg(e),e=e.sibling}function Sg(e){switch(e.tag){case 0:case 11:case 15:jo(e),e.flags&2048&&Va(9,e,e.return);break;case 3:jo(e);break;case 12:jo(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,_c(e)):jo(e);break;default:jo(e)}}function _c(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Mn=l,Mg(l,e)}yg(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Va(8,i,i.return),_c(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,_c(i));break;default:_c(i)}e=e.sibling}}function Mg(e,i){for(;Mn!==null;){var s=Mn;switch(s.tag){case 0:case 11:case 15:Va(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Lo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Mn=l;else t:for(s=e;Mn!==null;){l=Mn;var u=l.sibling,d=l.return;if(hg(l),l===s){Mn=null;break t}if(u!==null){u.return=d,Mn=u;break t}Mn=d}}}var fS={getCacheForType:function(e){var i=Dn(cn),s=i.data.get(e);return s===void 0&&(s=e(),i.data.set(e,s)),s},cacheSignal:function(){return Dn(cn).controller.signal}},hS=typeof WeakMap=="function"?WeakMap:Map,Ne=0,qe=null,Me=null,Te=0,ze=0,li=null,ka=!1,Er=!1,mh=!1,pa=0,an=0,Xa=0,Ns=0,gh=0,ci=0,Tr=0,Zo=null,ti=null,vh=!1,xc=0,Eg=0,yc=1/0,Sc=null,Wa=null,vn=0,qa=null,br=null,ma=0,_h=0,xh=null,Tg=null,Ko=0,yh=null;function ui(){return(Ne&2)!==0&&Te!==0?Te&-Te:U.T!==null?Ah():_o()}function bg(){if(ci===0)if((Te&536870912)===0||we){var e=ft;ft<<=1,(ft&3932160)===0&&(ft=262144),ci=e}else ci=536870912;return e=ri.current,e!==null&&(e.flags|=32),ci}function ei(e,i,s){(e===qe&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&(Ar(e,0),Ya(e,Te,ci,!1)),An(e,s),((Ne&2)===0||e!==qe)&&(e===qe&&((Ne&2)===0&&(Ns|=s),an===4&&Ya(e,Te,ci,!1)),Wi(e))}function Ag(e,i,s){if((Ne&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&e.expiredLanes)===0||ue(e,i),u=l?mS(e,i):Mh(e,i,!0),d=l;do{if(u===0){Er&&!l&&Ya(e,i,0,!1);break}else{if(s=e.current.alternate,d&&!dS(s)){u=Mh(e,i,!1),d=!1;continue}if(u===2){if(d=i,e.errorRecoveryDisabledLanes&d)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){i=S;t:{var w=e;u=Zo;var G=w.current.memoizedState.isDehydrated;if(G&&(Ar(w,S).flags|=256),S=Mh(w,S,!1),S!==2){if(mh&&!G){w.errorRecoveryDisabledLanes|=d,Ns|=d,u=4;break t}d=ti,ti=u,d!==null&&(ti===null?ti=d:ti.push.apply(ti,d))}u=S}if(d=!1,u!==2)continue}}if(u===1){Ar(e,0),Ya(e,i,0,!0);break}t:{switch(l=e,d=u,d){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Ya(l,i,ci,!ka);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(u=xc+300-ht(),10<u)){if(Ya(l,i,ci,!ka),Ft(l,0,!0)!==0)break t;ma=i,l.timeoutHandle=iv(wg.bind(null,l,s,ti,Sc,vh,i,ci,Ns,Tr,ka,d,"Throttled",-0,0),u);break t}wg(l,s,ti,Sc,vh,i,ci,Ns,Tr,ka,d,null,-0,0)}}break}while(!0);Wi(e)}function wg(e,i,s,l,u,d,S,w,G,nt,dt,_t,st,ut){if(e.timeoutHandle=-1,_t=i.subtreeFlags,_t&8192||(_t&16785408)===16785408){_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},xg(i,d,_t);var Zt=(d&62914560)===d?xc-ht():(d&4194048)===d?Eg-ht():0;if(Zt=QS(_t,Zt),Zt!==null){ma=d,e.cancelPendingCommit=Zt(Pg.bind(null,e,i,d,s,l,u,S,w,G,dt,_t,null,st,ut)),Ya(e,d,S,!nt);return}}Pg(e,i,d,s,l,u,S,w,G)}function dS(e){for(var i=e;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var u=s[l],d=u.getSnapshot;u=u.value;try{if(!ai(d(),u))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ya(e,i,s,l){i&=~gh,i&=~Ns,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var u=i;0<u;){var d=31-ce(u),S=1<<d;l[d]=-1,u&=~S}s!==0&&go(e,s,i)}function Mc(){return(Ne&6)===0?(Qo(0),!1):!0}function Sh(){if(Me!==null){if(ze===0)var e=Me.return;else e=Me,aa=Ts=null,Bf(e),gr=null,No=0,e=Me;for(;e!==null;)ag(e.alternate,e),e=e.return;Me=null}}function Ar(e,i){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,NS(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),ma=0,Sh(),qe=e,Me=s=na(e.current,null),Te=i,ze=0,li=null,ka=!1,Er=ue(e,i),mh=!1,Tr=ci=gh=Ns=Xa=an=0,ti=Zo=null,vh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var u=31-ce(l),d=1<<u;i|=e[u],l&=~d}return pa=i,kl(),s}function Rg(e,i){ge=null,U.H=Go,i===mr||i===Ql?(i=Xm(),ze=3):i===bf?(i=Xm(),ze=4):ze=i===$f?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,li=i,Me===null&&(an=1,fc(e,_i(i,e.current)))}function Cg(){var e=ri.current;return e===null?!0:(Te&4194048)===Te?Mi===null:(Te&62914560)===Te||(Te&536870912)!==0?e===Mi:!1}function Dg(){var e=U.H;return U.H=Go,e===null?Go:e}function Lg(){var e=U.A;return U.A=fS,e}function Ec(){an=4,ka||(Te&4194048)!==Te&&ri.current!==null||(Er=!0),(Xa&134217727)===0&&(Ns&134217727)===0||qe===null||Ya(qe,Te,ci,!1)}function Mh(e,i,s){var l=Ne;Ne|=2;var u=Dg(),d=Lg();(qe!==e||Te!==i)&&(Sc=null,Ar(e,i)),i=!1;var S=an;t:do try{if(ze!==0&&Me!==null){var w=Me,G=li;switch(ze){case 8:Sh(),S=6;break t;case 3:case 2:case 9:case 6:ri.current===null&&(i=!0);var nt=ze;if(ze=0,li=null,wr(e,w,G,nt),s&&Er){S=0;break t}break;default:nt=ze,ze=0,li=null,wr(e,w,G,nt)}}pS(),S=an;break}catch(dt){Rg(e,dt)}while(!0);return i&&e.shellSuspendCounter++,aa=Ts=null,Ne=l,U.H=u,U.A=d,Me===null&&(qe=null,Te=0,kl()),S}function pS(){for(;Me!==null;)Ug(Me)}function mS(e,i){var s=Ne;Ne|=2;var l=Dg(),u=Lg();qe!==e||Te!==i?(Sc=null,yc=ht()+500,Ar(e,i)):Er=ue(e,i);t:do try{if(ze!==0&&Me!==null){i=Me;var d=li;e:switch(ze){case 1:ze=0,li=null,wr(e,i,d,1);break;case 2:case 9:if(Vm(d)){ze=0,li=null,Ng(i);break}i=function(){ze!==2&&ze!==9||qe!==e||(ze=7),Wi(e)},d.then(i,i);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Vm(d)?(ze=0,li=null,Ng(i)):(ze=0,li=null,wr(e,i,d,7));break;case 5:var S=null;switch(Me.tag){case 26:S=Me.memoizedState;case 5:case 27:var w=Me;if(S?_v(S):w.stateNode.complete){ze=0,li=null;var G=w.sibling;if(G!==null)Me=G;else{var nt=w.return;nt!==null?(Me=nt,Tc(nt)):Me=null}break e}}ze=0,li=null,wr(e,i,d,5);break;case 6:ze=0,li=null,wr(e,i,d,6);break;case 8:Sh(),an=6;break t;default:throw Error(a(462))}}gS();break}catch(dt){Rg(e,dt)}while(!0);return aa=Ts=null,U.H=l,U.A=u,Ne=s,Me!==null?0:(qe=null,Te=0,kl(),an)}function gS(){for(;Me!==null&&!A();)Ug(Me)}function Ug(e){var i=ng(e.alternate,e,pa);e.memoizedProps=e.pendingProps,i===null?Tc(e):Me=i}function Ng(e){var i=e,s=i.alternate;switch(i.tag){case 15:case 0:i=K0(s,i,i.pendingProps,i.type,void 0,Te);break;case 11:i=K0(s,i,i.pendingProps,i.type.render,i.ref,Te);break;case 5:Bf(i);default:ag(s,i),i=Me=Lm(i,pa),i=ng(s,i,pa)}e.memoizedProps=e.pendingProps,i===null?Tc(e):Me=i}function wr(e,i,s,l){aa=Ts=null,Bf(i),gr=null,No=0;var u=i.return;try{if(aS(e,u,i,s,Te)){an=1,fc(e,_i(s,e.current)),Me=null;return}}catch(d){if(u!==null)throw Me=u,d;an=1,fc(e,_i(s,e.current)),Me=null;return}i.flags&32768?(we||l===1?e=!0:Er||(Te&536870912)!==0?e=!1:(ka=e=!0,(l===2||l===9||l===3||l===6)&&(l=ri.current,l!==null&&l.tag===13&&(l.flags|=16384))),Og(i,e)):Tc(i)}function Tc(e){var i=e;do{if((i.flags&32768)!==0){Og(i,ka);return}e=i.return;var s=oS(i.alternate,i,pa);if(s!==null){Me=s;return}if(i=i.sibling,i!==null){Me=i;return}Me=i=e}while(i!==null);an===0&&(an=5)}function Og(e,i){do{var s=lS(e.alternate,e);if(s!==null){s.flags&=32767,Me=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(e=e.sibling,e!==null)){Me=e;return}Me=e=s}while(e!==null);an=6,Me=null}function Pg(e,i,s,l,u,d,S,w,G){e.cancelPendingCommit=null;do bc();while(vn!==0);if((Ne&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(d=i.lanes|i.childLanes,d|=uf,Ri(e,s,d,S,w,G),e===qe&&(Me=qe=null,Te=0),br=i,qa=e,ma=s,_h=d,xh=u,Tg=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,yS(Nt,function(){return Hg(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=U.T,U.T=null,u=X.p,X.p=2,S=Ne,Ne|=4;try{cS(e,i,s)}finally{Ne=S,X.p=u,U.T=l}}vn=1,zg(),Bg(),Ig()}}function zg(){if(vn===1){vn=0;var e=qa,i=br,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=U.T,U.T=null;var l=X.p;X.p=2;var u=Ne;Ne|=4;try{gg(i,e);var d=Oh,S=Mm(e.containerInfo),w=d.focusedElem,G=d.selectionRange;if(S!==w&&w&&w.ownerDocument&&Sm(w.ownerDocument.documentElement,w)){if(G!==null&&sf(w)){var nt=G.start,dt=G.end;if(dt===void 0&&(dt=nt),"selectionStart"in w)w.selectionStart=nt,w.selectionEnd=Math.min(dt,w.value.length);else{var _t=w.ownerDocument||document,st=_t&&_t.defaultView||window;if(st.getSelection){var ut=st.getSelection(),Zt=w.textContent.length,oe=Math.min(G.start,Zt),ke=G.end===void 0?oe:Math.min(G.end,Zt);!ut.extend&&oe>ke&&(S=ke,ke=oe,oe=S);var Q=ym(w,oe),k=ym(w,ke);if(Q&&k&&(ut.rangeCount!==1||ut.anchorNode!==Q.node||ut.anchorOffset!==Q.offset||ut.focusNode!==k.node||ut.focusOffset!==k.offset)){var et=_t.createRange();et.setStart(Q.node,Q.offset),ut.removeAllRanges(),oe>ke?(ut.addRange(et),ut.extend(k.node,k.offset)):(et.setEnd(k.node,k.offset),ut.addRange(et))}}}}for(_t=[],ut=w;ut=ut.parentNode;)ut.nodeType===1&&_t.push({element:ut,left:ut.scrollLeft,top:ut.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<_t.length;w++){var gt=_t[w];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Bc=!!Nh,Oh=Nh=null}finally{Ne=u,X.p=l,U.T=s}}e.current=i,vn=2}}function Bg(){if(vn===2){vn=0;var e=qa,i=br,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=U.T,U.T=null;var l=X.p;X.p=2;var u=Ne;Ne|=4;try{fg(e,i.alternate,i)}finally{Ne=u,X.p=l,U.T=s}}vn=3}}function Ig(){if(vn===4||vn===3){vn=0,at();var e=qa,i=br,s=ma,l=Tg;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?vn=5:(vn=0,br=qa=null,Fg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Wa=null),tr(s),i=i.stateNode,ee&&typeof ee.onCommitFiberRoot=="function")try{ee.onCommitFiberRoot(ae,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=U.T,u=X.p,X.p=2,U.T=null;try{for(var d=e.onRecoverableError,S=0;S<l.length;S++){var w=l[S];d(w.value,{componentStack:w.stack})}}finally{U.T=i,X.p=u}}(ma&3)!==0&&bc(),Wi(e),u=e.pendingLanes,(s&261930)!==0&&(u&42)!==0?e===yh?Ko++:(Ko=0,yh=e):Ko=0,Qo(0)}}function Fg(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,Lo(i)))}function bc(){return zg(),Bg(),Ig(),Hg()}function Hg(){if(vn!==5)return!1;var e=qa,i=_h;_h=0;var s=tr(ma),l=U.T,u=X.p;try{X.p=32>s?32:s,U.T=null,s=xh,xh=null;var d=qa,S=ma;if(vn=0,br=qa=null,ma=0,(Ne&6)!==0)throw Error(a(331));var w=Ne;if(Ne|=4,Sg(d.current),_g(d,d.current,S,s),Ne=w,Qo(0,!1),ee&&typeof ee.onPostCommitFiberRoot=="function")try{ee.onPostCommitFiberRoot(ae,d)}catch{}return!0}finally{X.p=u,U.T=l,Fg(e,i)}}function Gg(e,i,s){i=_i(s,i),i=Jf(e.stateNode,i,2),e=Fa(e,i,2),e!==null&&(An(e,2),Wi(e))}function Be(e,i,s){if(e.tag===3)Gg(e,e,s);else for(;i!==null;){if(i.tag===3){Gg(i,e,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Wa===null||!Wa.has(l))){e=_i(s,e),s=V0(2),l=Fa(i,s,2),l!==null&&(k0(s,l,i,e),An(l,2),Wi(l));break}}i=i.return}}function Eh(e,i,s){var l=e.pingCache;if(l===null){l=e.pingCache=new hS;var u=new Set;l.set(i,u)}else u=l.get(i),u===void 0&&(u=new Set,l.set(i,u));u.has(s)||(mh=!0,u.add(s),e=vS.bind(null,e,i,s),i.then(e,e))}function vS(e,i,s){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,qe===e&&(Te&s)===s&&(an===4||an===3&&(Te&62914560)===Te&&300>ht()-xc?(Ne&2)===0&&Ar(e,0):gh|=s,Tr===Te&&(Tr=0)),Wi(e)}function Vg(e,i){i===0&&(i=mn()),e=Ss(e,i),e!==null&&(An(e,i),Wi(e))}function _S(e){var i=e.memoizedState,s=0;i!==null&&(s=i.retryLane),Vg(e,s)}function xS(e,i){var s=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(s=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),Vg(e,s)}function yS(e,i){return kt(e,i)}var Ac=null,Rr=null,Th=!1,wc=!1,bh=!1,ja=0;function Wi(e){e!==Rr&&e.next===null&&(Rr===null?Ac=Rr=e:Rr=Rr.next=e),wc=!0,Th||(Th=!0,MS())}function Qo(e,i){if(!bh&&wc){bh=!0;do for(var s=!1,l=Ac;l!==null;){if(e!==0){var u=l.pendingLanes;if(u===0)var d=0;else{var S=l.suspendedLanes,w=l.pingedLanes;d=(1<<31-ce(42|e)+1)-1,d&=u&~(S&~w),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,qg(l,d))}else d=Te,d=Ft(l,l===qe?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||ue(l,d)||(s=!0,qg(l,d));l=l.next}while(s);bh=!1}}function SS(){kg()}function kg(){wc=Th=!1;var e=0;ja!==0&&US()&&(e=ja);for(var i=ht(),s=null,l=Ac;l!==null;){var u=l.next,d=Xg(l,i);d===0?(l.next=null,s===null?Ac=u:s.next=u,u===null&&(Rr=s)):(s=l,(e!==0||(d&3)!==0)&&(wc=!0)),l=u}vn!==0&&vn!==5||Qo(e),ja!==0&&(ja=0)}function Xg(e,i){for(var s=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var S=31-ce(d),w=1<<S,G=u[S];G===-1?((w&s)===0||(w&l)!==0)&&(u[S]=Je(w,i)):G<=i&&(e.expiredLanes|=w),d&=~w}if(i=qe,s=Te,s=Ft(e,e===i?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,s===0||e===i&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&N(l),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||ue(e,s)){if(i=s&-s,i===e.callbackPriority)return i;switch(l!==null&&N(l),tr(s)){case 2:case 8:s=Kt;break;case 32:s=Nt;break;case 268435456:s=ye;break;default:s=Nt}return l=Wg.bind(null,e),s=kt(s,l),e.callbackPriority=i,e.callbackNode=s,i}return l!==null&&l!==null&&N(l),e.callbackPriority=2,e.callbackNode=null,2}function Wg(e,i){if(vn!==0&&vn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(bc()&&e.callbackNode!==s)return null;var l=Te;return l=Ft(e,e===qe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Ag(e,l,i),Xg(e,ht()),e.callbackNode!=null&&e.callbackNode===s?Wg.bind(null,e):null)}function qg(e,i){if(bc())return null;Ag(e,i,!0)}function MS(){OS(function(){(Ne&6)!==0?kt(vt,SS):kg()})}function Ah(){if(ja===0){var e=dr;e===0&&(e=Pt,Pt<<=1,(Pt&261888)===0&&(Pt=256)),ja=e}return ja}function Yg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Pl(""+e)}function jg(e,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,e.id&&s.setAttribute("form",e.id),i.parentNode.insertBefore(s,i),e=new FormData(e),s.parentNode.removeChild(s),e}function ES(e,i,s,l,u){if(i==="submit"&&s&&s.stateNode===u){var d=Yg((u[wn]||null).action),S=l.submitter;S&&(i=(i=S[wn]||null)?Yg(i.formAction):S.getAttribute("formAction"),i!==null&&(d=i,S=null));var w=new Fl("action","action",null,l,u);e.push({event:w,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ja!==0){var G=S?jg(u,S):new FormData(u);qf(s,{pending:!0,data:G,method:u.method,action:d},null,G)}}else typeof d=="function"&&(w.preventDefault(),G=S?jg(u,S):new FormData(u),qf(s,{pending:!0,data:G,method:u.method,action:d},d,G))},currentTarget:u}]})}}for(var wh=0;wh<cf.length;wh++){var Rh=cf[wh],TS=Rh.toLowerCase(),bS=Rh[0].toUpperCase()+Rh.slice(1);Li(TS,"on"+bS)}Li(bm,"onAnimationEnd"),Li(Am,"onAnimationIteration"),Li(wm,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(Gy,"onTransitionRun"),Li(Vy,"onTransitionStart"),Li(ky,"onTransitionCancel"),Li(Rm,"onTransitionEnd"),jt("onMouseEnter",["mouseout","mouseover"]),jt("onMouseLeave",["mouseout","mouseover"]),jt("onPointerEnter",["pointerout","pointerover"]),jt("onPointerLeave",["pointerout","pointerover"]),le("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),le("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),le("onBeforeInput",["compositionend","keypress","textInput","paste"]),le("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),le("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),le("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),AS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Jo));function Zg(e,i){i=(i&4)!==0;for(var s=0;s<e.length;s++){var l=e[s],u=l.event;l=l.listeners;t:{var d=void 0;if(i)for(var S=l.length-1;0<=S;S--){var w=l[S],G=w.instance,nt=w.currentTarget;if(w=w.listener,G!==d&&u.isPropagationStopped())break t;d=w,u.currentTarget=nt;try{d(u)}catch(dt){Vl(dt)}u.currentTarget=null,d=G}else for(S=0;S<l.length;S++){if(w=l[S],G=w.instance,nt=w.currentTarget,w=w.listener,G!==d&&u.isPropagationStopped())break t;d=w,u.currentTarget=nt;try{d(u)}catch(dt){Vl(dt)}u.currentTarget=null,d=G}}}}function Ee(e,i){var s=i[xo];s===void 0&&(s=i[xo]=new Set);var l=e+"__bubble";s.has(l)||(Kg(i,e,2,!1),s.add(l))}function Ch(e,i,s){var l=0;i&&(l|=4),Kg(s,e,l,i)}var Rc="_reactListening"+Math.random().toString(36).slice(2);function Dh(e){if(!e[Rc]){e[Rc]=!0,Jt.forEach(function(s){s!=="selectionchange"&&(AS.has(s)||Ch(s,!1,e),Ch(s,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[Rc]||(i[Rc]=!0,Ch("selectionchange",!1,i))}}function Kg(e,i,s,l){switch(bv(i)){case 2:var u=tM;break;case 8:u=eM;break;default:u=Wh}s=u.bind(null,i,s,e),u=void 0,!Zu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(i,s,{capture:!0,passive:u}):e.addEventListener(i,s,!0):u!==void 0?e.addEventListener(i,s,{passive:u}):e.addEventListener(i,s,!1)}function Lh(e,i,s,l,u){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var S=l.tag;if(S===3||S===4){var w=l.stateNode.containerInfo;if(w===u)break;if(S===4)for(S=l.return;S!==null;){var G=S.tag;if((G===3||G===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;w!==null;){if(S=lt(w),S===null)return;if(G=S.tag,G===5||G===6||G===26||G===27){l=d=S;continue t}w=w.parentNode}}l=l.return}em(function(){var nt=d,dt=Yu(s),_t=[];t:{var st=Cm.get(e);if(st!==void 0){var ut=Fl,Zt=e;switch(e){case"keypress":if(Bl(s)===0)break t;case"keydown":case"keyup":ut=xy;break;case"focusin":Zt="focus",ut=$u;break;case"focusout":Zt="blur",ut=$u;break;case"beforeblur":case"afterblur":ut=$u;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ut=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ut=oy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ut=My;break;case bm:case Am:case wm:ut=uy;break;case Rm:ut=Ty;break;case"scroll":case"scrollend":ut=sy;break;case"wheel":ut=Ay;break;case"copy":case"cut":case"paste":ut=hy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ut=rm;break;case"toggle":case"beforetoggle":ut=Ry}var oe=(i&4)!==0,ke=!oe&&(e==="scroll"||e==="scrollend"),Q=oe?st!==null?st+"Capture":null:st;oe=[];for(var k=nt,et;k!==null;){var gt=k;if(et=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||et===null||Q===null||(gt=yo(k,Q),gt!=null&&oe.push($o(k,gt,et))),ke)break;k=k.return}0<oe.length&&(st=new ut(st,Zt,null,s,dt),_t.push({event:st,listeners:oe}))}}if((i&7)===0){t:{if(st=e==="mouseover"||e==="pointerover",ut=e==="mouseout"||e==="pointerout",st&&s!==qu&&(Zt=s.relatedTarget||s.fromElement)&&(lt(Zt)||Zt[Ji]))break t;if((ut||st)&&(st=dt.window===dt?dt:(st=dt.ownerDocument)?st.defaultView||st.parentWindow:window,ut?(Zt=s.relatedTarget||s.toElement,ut=nt,Zt=Zt?lt(Zt):null,Zt!==null&&(ke=c(Zt),oe=Zt.tag,Zt!==ke||oe!==5&&oe!==27&&oe!==6)&&(Zt=null)):(ut=null,Zt=nt),ut!==Zt)){if(oe=am,gt="onMouseLeave",Q="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(oe=rm,gt="onPointerLeave",Q="onPointerEnter",k="pointer"),ke=ut==null?st:Ct(ut),et=Zt==null?st:Ct(Zt),st=new oe(gt,k+"leave",ut,s,dt),st.target=ke,st.relatedTarget=et,gt=null,lt(dt)===nt&&(oe=new oe(Q,k+"enter",Zt,s,dt),oe.target=et,oe.relatedTarget=ke,gt=oe),ke=gt,ut&&Zt)e:{for(oe=wS,Q=ut,k=Zt,et=0,gt=Q;gt;gt=oe(gt))et++;gt=0;for(var ne=k;ne;ne=oe(ne))gt++;for(;0<et-gt;)Q=oe(Q),et--;for(;0<gt-et;)k=oe(k),gt--;for(;et--;){if(Q===k||k!==null&&Q===k.alternate){oe=Q;break e}Q=oe(Q),k=oe(k)}oe=null}else oe=null;ut!==null&&Qg(_t,st,ut,oe,!1),Zt!==null&&ke!==null&&Qg(_t,ke,Zt,oe,!0)}}t:{if(st=nt?Ct(nt):window,ut=st.nodeName&&st.nodeName.toLowerCase(),ut==="select"||ut==="input"&&st.type==="file")var Le=pm;else if(hm(st))if(mm)Le=Iy;else{Le=zy;var te=Py}else ut=st.nodeName,!ut||ut.toLowerCase()!=="input"||st.type!=="checkbox"&&st.type!=="radio"?nt&&Wu(nt.elementType)&&(Le=pm):Le=By;if(Le&&(Le=Le(e,nt))){dm(_t,Le,s,dt);break t}te&&te(e,st,nt),e==="focusout"&&nt&&st.type==="number"&&nt.memoizedProps.value!=null&&gi(st,"number",st.value)}switch(te=nt?Ct(nt):window,e){case"focusin":(hm(te)||te.contentEditable==="true")&&(sr=te,rf=nt,Ro=null);break;case"focusout":Ro=rf=sr=null;break;case"mousedown":of=!0;break;case"contextmenu":case"mouseup":case"dragend":of=!1,Em(_t,s,dt);break;case"selectionchange":if(Hy)break;case"keydown":case"keyup":Em(_t,s,dt)}var ve;if(ef)t:{switch(e){case"compositionstart":var be="onCompositionStart";break t;case"compositionend":be="onCompositionEnd";break t;case"compositionupdate":be="onCompositionUpdate";break t}be=void 0}else ar?um(e,s)&&(be="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(be="onCompositionStart");be&&(om&&s.locale!=="ko"&&(ar||be!=="onCompositionStart"?be==="onCompositionEnd"&&ar&&(ve=nm()):(Ua=dt,Ku="value"in Ua?Ua.value:Ua.textContent,ar=!0)),te=Cc(nt,be),0<te.length&&(be=new sm(be,e,null,s,dt),_t.push({event:be,listeners:te}),ve?be.data=ve:(ve=fm(s),ve!==null&&(be.data=ve)))),(ve=Dy?Ly(e,s):Uy(e,s))&&(be=Cc(nt,"onBeforeInput"),0<be.length&&(te=new sm("onBeforeInput","beforeinput",null,s,dt),_t.push({event:te,listeners:be}),te.data=ve)),ES(_t,e,nt,s,dt)}Zg(_t,i)})}function $o(e,i,s){return{instance:e,listener:i,currentTarget:s}}function Cc(e,i){for(var s=i+"Capture",l=[];e!==null;){var u=e,d=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||d===null||(u=yo(e,s),u!=null&&l.unshift($o(e,u,d)),u=yo(e,i),u!=null&&l.push($o(e,u,d))),e.tag===3)return l;e=e.return}return[]}function wS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Qg(e,i,s,l,u){for(var d=i._reactName,S=[];s!==null&&s!==l;){var w=s,G=w.alternate,nt=w.stateNode;if(w=w.tag,G!==null&&G===l)break;w!==5&&w!==26&&w!==27||nt===null||(G=nt,u?(nt=yo(s,d),nt!=null&&S.unshift($o(s,nt,G))):u||(nt=yo(s,d),nt!=null&&S.push($o(s,nt,G)))),s=s.return}S.length!==0&&e.push({event:i,listeners:S})}var RS=/\r\n?/g,CS=/\u0000|\uFFFD/g;function Jg(e){return(typeof e=="string"?e:""+e).replace(RS,`
`).replace(CS,"")}function $g(e,i){return i=Jg(i),Jg(e)===i}function Ve(e,i,s,l,u,d){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||er(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&er(e,""+l);break;case"className":$t(e,"class",l);break;case"tabIndex":$t(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":$t(e,s,l);break;case"style":$p(e,l,d);break;case"data":if(i!=="object"){$t(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){e.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Pl(""+l),e.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(i!=="input"&&Ve(e,i,"name",u.name,u,null),Ve(e,i,"formEncType",u.formEncType,u,null),Ve(e,i,"formMethod",u.formMethod,u,null),Ve(e,i,"formTarget",u.formTarget,u,null)):(Ve(e,i,"encType",u.encType,u,null),Ve(e,i,"method",u.method,u,null),Ve(e,i,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Pl(""+l),e.setAttribute(s,l);break;case"onClick":l!=null&&(e.onclick=ta);break;case"onScroll":l!=null&&Ee("scroll",e);break;case"onScrollEnd":l!=null&&Ee("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(u.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}s=Pl(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""+l):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":l===!0?e.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,l):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(s,l):e.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(s):e.setAttribute(s,l);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),Ae(e,"popover",l);break;case"xlinkActuate":gn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":gn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":gn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":gn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":gn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":gn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":gn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":gn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":gn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ae(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=iy.get(s)||s,Ae(e,s,l))}}function Uh(e,i,s,l,u,d){switch(s){case"style":$p(e,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(u.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof l=="string"?er(e,l):(typeof l=="number"||typeof l=="bigint")&&er(e,""+l);break;case"onScroll":l!=null&&Ee("scroll",e);break;case"onScrollEnd":l!=null&&Ee("scrollend",e);break;case"onClick":l!=null&&(e.onclick=ta);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!fe.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(u=s.endsWith("Capture"),i=s.slice(2,u?s.length-7:void 0),d=e[wn]||null,d=d!=null?d[s]:null,typeof d=="function"&&e.removeEventListener(i,d,u),typeof l=="function")){typeof d!="function"&&d!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(i,l,u);break t}s in e?e[s]=l:l===!0?e.setAttribute(s,""):Ae(e,s,l)}}}function Un(e,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var l=!1,u=!1,d;for(d in s)if(s.hasOwnProperty(d)){var S=s[d];if(S!=null)switch(d){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ve(e,i,d,S,s,null)}}u&&Ve(e,i,"srcSet",s.srcSet,s,null),l&&Ve(e,i,"src",s.src,s,null);return;case"input":Ee("invalid",e);var w=d=S=u=null,G=null,nt=null;for(l in s)if(s.hasOwnProperty(l)){var dt=s[l];if(dt!=null)switch(l){case"name":u=dt;break;case"type":S=dt;break;case"checked":G=dt;break;case"defaultChecked":nt=dt;break;case"value":d=dt;break;case"defaultValue":w=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(a(137,i));break;default:Ve(e,i,l,dt,s,null)}}Di(e,d,w,G,nt,S,u,!1);return;case"select":Ee("invalid",e),l=S=d=null;for(u in s)if(s.hasOwnProperty(u)&&(w=s[u],w!=null))switch(u){case"value":d=w;break;case"defaultValue":S=w;break;case"multiple":l=w;default:Ve(e,i,u,w,s,null)}i=d,s=S,e.multiple=!!l,i!=null?$i(e,!!l,i,!1):s!=null&&$i(e,!!l,s,!0);return;case"textarea":Ee("invalid",e),d=u=l=null;for(S in s)if(s.hasOwnProperty(S)&&(w=s[S],w!=null))switch(S){case"value":l=w;break;case"defaultValue":u=w;break;case"children":d=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(a(91));break;default:Ve(e,i,S,w,s,null)}Qp(e,l,u,d);return;case"option":for(G in s)if(s.hasOwnProperty(G)&&(l=s[G],l!=null))switch(G){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ve(e,i,G,l,s,null)}return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(l=0;l<Jo.length;l++)Ee(Jo[l],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(nt in s)if(s.hasOwnProperty(nt)&&(l=s[nt],l!=null))switch(nt){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ve(e,i,nt,l,s,null)}return;default:if(Wu(i)){for(dt in s)s.hasOwnProperty(dt)&&(l=s[dt],l!==void 0&&Uh(e,i,dt,l,s,void 0));return}}for(w in s)s.hasOwnProperty(w)&&(l=s[w],l!=null&&Ve(e,i,w,l,s,null))}function DS(e,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,d=null,S=null,w=null,G=null,nt=null,dt=null;for(ut in s){var _t=s[ut];if(s.hasOwnProperty(ut)&&_t!=null)switch(ut){case"checked":break;case"value":break;case"defaultValue":G=_t;default:l.hasOwnProperty(ut)||Ve(e,i,ut,null,l,_t)}}for(var st in l){var ut=l[st];if(_t=s[st],l.hasOwnProperty(st)&&(ut!=null||_t!=null))switch(st){case"type":d=ut;break;case"name":u=ut;break;case"checked":nt=ut;break;case"defaultChecked":dt=ut;break;case"value":S=ut;break;case"defaultValue":w=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(a(137,i));break;default:ut!==_t&&Ve(e,i,st,ut,l,_t)}}Bn(e,S,w,G,nt,dt,d,u);return;case"select":ut=S=w=st=null;for(d in s)if(G=s[d],s.hasOwnProperty(d)&&G!=null)switch(d){case"value":break;case"multiple":ut=G;default:l.hasOwnProperty(d)||Ve(e,i,d,null,l,G)}for(u in l)if(d=l[u],G=s[u],l.hasOwnProperty(u)&&(d!=null||G!=null))switch(u){case"value":st=d;break;case"defaultValue":w=d;break;case"multiple":S=d;default:d!==G&&Ve(e,i,u,d,l,G)}i=w,s=S,l=ut,st!=null?$i(e,!!s,st,!1):!!l!=!!s&&(i!=null?$i(e,!!s,i,!0):$i(e,!!s,s?[]:"",!1));return;case"textarea":ut=st=null;for(w in s)if(u=s[w],s.hasOwnProperty(w)&&u!=null&&!l.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Ve(e,i,w,null,l,u)}for(S in l)if(u=l[S],d=s[S],l.hasOwnProperty(S)&&(u!=null||d!=null))switch(S){case"value":st=u;break;case"defaultValue":ut=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==d&&Ve(e,i,S,u,l,d)}Kp(e,st,ut);return;case"option":for(var Zt in s)if(st=s[Zt],s.hasOwnProperty(Zt)&&st!=null&&!l.hasOwnProperty(Zt))switch(Zt){case"selected":e.selected=!1;break;default:Ve(e,i,Zt,null,l,st)}for(G in l)if(st=l[G],ut=s[G],l.hasOwnProperty(G)&&st!==ut&&(st!=null||ut!=null))switch(G){case"selected":e.selected=st&&typeof st!="function"&&typeof st!="symbol";break;default:Ve(e,i,G,st,l,ut)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var oe in s)st=s[oe],s.hasOwnProperty(oe)&&st!=null&&!l.hasOwnProperty(oe)&&Ve(e,i,oe,null,l,st);for(nt in l)if(st=l[nt],ut=s[nt],l.hasOwnProperty(nt)&&st!==ut&&(st!=null||ut!=null))switch(nt){case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(a(137,i));break;default:Ve(e,i,nt,st,l,ut)}return;default:if(Wu(i)){for(var ke in s)st=s[ke],s.hasOwnProperty(ke)&&st!==void 0&&!l.hasOwnProperty(ke)&&Uh(e,i,ke,void 0,l,st);for(dt in l)st=l[dt],ut=s[dt],!l.hasOwnProperty(dt)||st===ut||st===void 0&&ut===void 0||Uh(e,i,dt,st,l,ut);return}}for(var Q in s)st=s[Q],s.hasOwnProperty(Q)&&st!=null&&!l.hasOwnProperty(Q)&&Ve(e,i,Q,null,l,st);for(_t in l)st=l[_t],ut=s[_t],!l.hasOwnProperty(_t)||st===ut||st==null&&ut==null||Ve(e,i,_t,st,l,ut)}function tv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function LS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var u=s[l],d=u.transferSize,S=u.initiatorType,w=u.duration;if(d&&w&&tv(S)){for(S=0,w=u.responseEnd,l+=1;l<s.length;l++){var G=s[l],nt=G.startTime;if(nt>w)break;var dt=G.transferSize,_t=G.initiatorType;dt&&tv(_t)&&(G=G.responseEnd,S+=dt*(G<w?1:(w-nt)/(G-nt)))}if(--l,i+=8*(d+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Nh=null,Oh=null;function Dc(e){return e.nodeType===9?e:e.ownerDocument}function ev(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nv(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Ph(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var zh=null;function US(){var e=window.event;return e&&e.type==="popstate"?e===zh?!1:(zh=e,!0):(zh=null,!1)}var iv=typeof setTimeout=="function"?setTimeout:void 0,NS=typeof clearTimeout=="function"?clearTimeout:void 0,av=typeof Promise=="function"?Promise:void 0,OS=typeof queueMicrotask=="function"?queueMicrotask:typeof av<"u"?function(e){return av.resolve(null).then(e).catch(PS)}:iv;function PS(e){setTimeout(function(){throw e})}function Za(e){return e==="head"}function sv(e,i){var s=i,l=0;do{var u=s.nextSibling;if(e.removeChild(s),u&&u.nodeType===8)if(s=u.data,s==="/$"||s==="/&"){if(l===0){e.removeChild(u),Ur(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")tl(e.ownerDocument.documentElement);else if(s==="head"){s=e.ownerDocument.head,tl(s);for(var d=s.firstChild;d;){var S=d.nextSibling,w=d.nodeName;d[Y]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&d.rel.toLowerCase()==="stylesheet"||s.removeChild(d),d=S}}else s==="body"&&tl(e.ownerDocument.body);s=u}while(s);Ur(i)}function rv(e,i){var s=e;e=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(e===0)break;e--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||e++;s=l}while(s)}function Bh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Bh(s),ct(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function zS(e,i,s,l){for(;e.nodeType===1;){var u=s;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Y])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var d=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=Ei(e.nextSibling),e===null)break}return null}function BS(e,i,s){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=Ei(e.nextSibling),e===null))return null;return e}function ov(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Ei(e.nextSibling),e===null))return null;return e}function Ih(e){return e.data==="$?"||e.data==="$~"}function Fh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function IS(e,i){var s=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ei(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var Hh=null;function lv(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"||s==="/&"){if(i===0)return Ei(e.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}e=e.nextSibling}return null}function cv(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return e;i--}else s!=="/$"&&s!=="/&"||i++}e=e.previousSibling}return null}function uv(e,i,s){switch(i=Dc(s),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function tl(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);ct(e)}var Ti=new Map,fv=new Set;function Lc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ga=X.d;X.d={f:FS,r:HS,D:GS,C:VS,L:kS,m:XS,X:qS,S:WS,M:YS};function FS(){var e=ga.f(),i=Mc();return e||i}function HS(e){var i=j(e);i!==null&&i.tag===5&&i.type==="form"?R0(i):ga.r(e)}var Cr=typeof document>"u"?null:document;function hv(e,i,s){var l=Cr;if(l&&typeof i=="string"&&i){var u=Sn(i);u='link[rel="'+e+'"][href="'+u+'"]',typeof s=="string"&&(u+='[crossorigin="'+s+'"]'),fv.has(u)||(fv.add(u),e={rel:e,crossOrigin:s,href:i},l.querySelector(u)===null&&(i=l.createElement("link"),Un(i,"link",e),It(i),l.head.appendChild(i)))}}function GS(e){ga.D(e),hv("dns-prefetch",e,null)}function VS(e,i){ga.C(e,i),hv("preconnect",e,i)}function kS(e,i,s){ga.L(e,i,s);var l=Cr;if(l&&e&&i){var u='link[rel="preload"][as="'+Sn(i)+'"]';i==="image"&&s&&s.imageSrcSet?(u+='[imagesrcset="'+Sn(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(u+='[imagesizes="'+Sn(s.imageSizes)+'"]')):u+='[href="'+Sn(e)+'"]';var d=u;switch(i){case"style":d=Dr(e);break;case"script":d=Lr(e)}Ti.has(d)||(e=v({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:e,as:i},s),Ti.set(d,e),l.querySelector(u)!==null||i==="style"&&l.querySelector(el(d))||i==="script"&&l.querySelector(nl(d))||(i=l.createElement("link"),Un(i,"link",e),It(i),l.head.appendChild(i)))}}function XS(e,i){ga.m(e,i);var s=Cr;if(s&&e){var l=i&&typeof i.as=="string"?i.as:"script",u='link[rel="modulepreload"][as="'+Sn(l)+'"][href="'+Sn(e)+'"]',d=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Lr(e)}if(!Ti.has(d)&&(e=v({rel:"modulepreload",href:e},i),Ti.set(d,e),s.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(nl(d)))return}l=s.createElement("link"),Un(l,"link",e),It(l),s.head.appendChild(l)}}}function WS(e,i,s){ga.S(e,i,s);var l=Cr;if(l&&e){var u=Bt(l).hoistableStyles,d=Dr(e);i=i||"default";var S=u.get(d);if(!S){var w={loading:0,preload:null};if(S=l.querySelector(el(d)))w.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":i},s),(s=Ti.get(d))&&Gh(e,s);var G=S=l.createElement("link");It(G),Un(G,"link",e),G._p=new Promise(function(nt,dt){G.onload=nt,G.onerror=dt}),G.addEventListener("load",function(){w.loading|=1}),G.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Uc(S,i,l)}S={type:"stylesheet",instance:S,count:1,state:w},u.set(d,S)}}}function qS(e,i){ga.X(e,i);var s=Cr;if(s&&e){var l=Bt(s).hoistableScripts,u=Lr(e),d=l.get(u);d||(d=s.querySelector(nl(u)),d||(e=v({src:e,async:!0},i),(i=Ti.get(u))&&Vh(e,i),d=s.createElement("script"),It(d),Un(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function YS(e,i){ga.M(e,i);var s=Cr;if(s&&e){var l=Bt(s).hoistableScripts,u=Lr(e),d=l.get(u);d||(d=s.querySelector(nl(u)),d||(e=v({src:e,async:!0,type:"module"},i),(i=Ti.get(u))&&Vh(e,i),d=s.createElement("script"),It(d),Un(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(u,d))}}function dv(e,i,s,l){var u=(u=mt.current)?Lc(u):null;if(!u)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Dr(s.href),s=Bt(u).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=Dr(s.href);var d=Bt(u).hoistableStyles,S=d.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,S),(d=u.querySelector(el(e)))&&!d._p&&(S.instance=d,S.state.loading=5),Ti.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Ti.set(e,s),d||jS(u,e,s,S.state))),i&&l===null)throw Error(a(528,""));return S}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Lr(s),s=Bt(u).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Dr(e){return'href="'+Sn(e)+'"'}function el(e){return'link[rel="stylesheet"]['+e+"]"}function pv(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function jS(e,i,s,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),Un(i,"link",s),It(i),e.head.appendChild(i))}function Lr(e){return'[src="'+Sn(e)+'"]'}function nl(e){return"script[async]"+e}function mv(e,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+Sn(s.href)+'"]');if(l)return i.instance=l,It(l),l;var u=v({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),It(l),Un(l,"style",u),Uc(l,s.precedence,e),i.instance=l;case"stylesheet":u=Dr(s.href);var d=e.querySelector(el(u));if(d)return i.state.loading|=4,i.instance=d,It(d),d;l=pv(s),(u=Ti.get(u))&&Gh(l,u),d=(e.ownerDocument||e).createElement("link"),It(d);var S=d;return S._p=new Promise(function(w,G){S.onload=w,S.onerror=G}),Un(d,"link",l),i.state.loading|=4,Uc(d,s.precedence,e),i.instance=d;case"script":return d=Lr(s.src),(u=e.querySelector(nl(d)))?(i.instance=u,It(u),u):(l=s,(u=Ti.get(d))&&(l=v({},s),Vh(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),It(u),Un(u,"link",l),e.head.appendChild(u),i.instance=u);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Uc(l,s.precedence,e));return i.instance}function Uc(e,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,d=u,S=0;S<l.length;S++){var w=l[S];if(w.dataset.precedence===i)d=w;else if(d!==u)break}d?d.parentNode.insertBefore(e,d.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(e,i.firstChild))}function Gh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function Vh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var Nc=null;function gv(e,i,s){if(Nc===null){var l=new Map,u=Nc=new Map;u.set(s,l)}else u=Nc,l=u.get(s),l||(l=new Map,u.set(s,l));if(l.has(e))return l;for(l.set(e,null),s=s.getElementsByTagName(e),u=0;u<s.length;u++){var d=s[u];if(!(d[Y]||d[en]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var S=d.getAttribute(i)||"";S=e+S;var w=l.get(S);w?w.push(d):l.set(S,[d])}}return l}function vv(e,i,s){e=e.ownerDocument||e,e.head.insertBefore(s,i==="title"?e.querySelector("head > title"):null)}function ZS(e,i,s){if(s===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function _v(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function KS(e,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var u=Dr(l.href),d=i.querySelector(el(u));if(d){i=d._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Oc.bind(e),i.then(e,e)),s.state.loading|=4,s.instance=d,It(d);return}d=i.ownerDocument||i,l=pv(l),(u=Ti.get(u))&&Gh(l,u),d=d.createElement("link"),It(d);var S=d;S._p=new Promise(function(w,G){S.onload=w,S.onerror=G}),Un(d,"link",l),s.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(e.count++,s=Oc.bind(e),i.addEventListener("load",s),i.addEventListener("error",s))}}var kh=0;function QS(e,i){return e.stylesheets&&e.count===0&&zc(e,e.stylesheets),0<e.count||0<e.imgCount?function(s){var l=setTimeout(function(){if(e.stylesheets&&zc(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+i);0<e.imgBytes&&kh===0&&(kh=62500*LS());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&zc(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>kh?50:800)+i);return e.unsuspend=s,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function Oc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)zc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Pc=null;function zc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Pc=new Map,i.forEach(JS,e),Pc=null,Oc.call(e))}function JS(e,i){if(!(i.state.loading&4)){var s=Pc.get(e);if(s)var l=s.get(null);else{s=new Map,Pc.set(e,s);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<u.length;d++){var S=u[d];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(s.set(S.dataset.precedence,S),l=S)}l&&s.set(null,l)}u=i.instance,S=u.getAttribute("data-precedence"),d=s.get(S)||l,d===l&&s.set(null,u),s.set(S,u),this.count++,l=Oc.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),d?d.parentNode.insertBefore(u,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),i.state.loading|=4}}var il={$$typeof:D,Provider:null,Consumer:null,_currentValue:W,_currentValue2:W,_threadCount:0};function $S(e,i,s,l,u,d,S,w,G){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ce(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ce(0),this.hiddenUpdates=Ce(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=d,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function xv(e,i,s,l,u,d,S,w,G,nt,dt,_t){return e=new $S(e,i,s,S,G,nt,dt,_t,w),i=1,d===!0&&(i|=24),d=si(3,null,null,i),e.current=d,d.stateNode=e,i=Mf(),i.refCount++,e.pooledCache=i,i.refCount++,d.memoizedState={element:l,isDehydrated:s,cache:i},Af(d),e}function yv(e){return e?(e=lr,e):lr}function Sv(e,i,s,l,u,d){u=yv(u),l.context===null?l.context=u:l.pendingContext=u,l=Ia(i),l.payload={element:s},d=d===void 0?null:d,d!==null&&(l.callback=d),s=Fa(e,l,i),s!==null&&(ei(s,e,i),Po(s,e,i))}function Mv(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<i?s:i}}function Xh(e,i){Mv(e,i),(e=e.alternate)&&Mv(e,i)}function Ev(e){if(e.tag===13||e.tag===31){var i=Ss(e,67108864);i!==null&&ei(i,e,67108864),Xh(e,67108864)}}function Tv(e){if(e.tag===13||e.tag===31){var i=ui();i=gs(i);var s=Ss(e,i);s!==null&&ei(s,e,i),Xh(e,i)}}var Bc=!0;function tM(e,i,s,l){var u=U.T;U.T=null;var d=X.p;try{X.p=2,Wh(e,i,s,l)}finally{X.p=d,U.T=u}}function eM(e,i,s,l){var u=U.T;U.T=null;var d=X.p;try{X.p=8,Wh(e,i,s,l)}finally{X.p=d,U.T=u}}function Wh(e,i,s,l){if(Bc){var u=qh(l);if(u===null)Lh(e,i,l,Ic,s),Av(e,l);else if(iM(u,e,i,s,l))l.stopPropagation();else if(Av(e,l),i&4&&-1<nM.indexOf(e)){for(;u!==null;){var d=j(u);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var S=zt(d.pendingLanes);if(S!==0){var w=d;for(w.pendingLanes|=2,w.entangledLanes|=2;S;){var G=1<<31-ce(S);w.entanglements[1]|=G,S&=~G}Wi(d),(Ne&6)===0&&(yc=ht()+500,Qo(0))}}break;case 31:case 13:w=Ss(d,2),w!==null&&ei(w,d,2),Mc(),Xh(d,2)}if(d=qh(l),d===null&&Lh(e,i,l,Ic,s),d===u)break;u=d}u!==null&&l.stopPropagation()}else Lh(e,i,l,null,s)}}function qh(e){return e=Yu(e),Yh(e)}var Ic=null;function Yh(e){if(Ic=null,e=lt(e),e!==null){var i=c(e);if(i===null)e=null;else{var s=i.tag;if(s===13){if(e=f(i),e!==null)return e;e=null}else if(s===31){if(e=h(i),e!==null)return e;e=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Ic=e,null}function bv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Tt()){case vt:return 2;case Kt:return 8;case Nt:case Wt:return 32;case ye:return 268435456;default:return 32}default:return 32}}var jh=!1,Ka=null,Qa=null,Ja=null,al=new Map,sl=new Map,$a=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Av(e,i){switch(e){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":al.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(i.pointerId)}}function rl(e,i,s,l,u,d){return e===null||e.nativeEvent!==d?(e={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:d,targetContainers:[u]},i!==null&&(i=j(i),i!==null&&Ev(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,u!==null&&i.indexOf(u)===-1&&i.push(u),e)}function iM(e,i,s,l,u){switch(i){case"focusin":return Ka=rl(Ka,e,i,s,l,u),!0;case"dragenter":return Qa=rl(Qa,e,i,s,l,u),!0;case"mouseover":return Ja=rl(Ja,e,i,s,l,u),!0;case"pointerover":var d=u.pointerId;return al.set(d,rl(al.get(d)||null,e,i,s,l,u)),!0;case"gotpointercapture":return d=u.pointerId,sl.set(d,rl(sl.get(d)||null,e,i,s,l,u)),!0}return!1}function wv(e){var i=lt(e.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=f(s),i!==null){e.blockedOn=i,vs(e.priority,function(){Tv(s)});return}}else if(i===31){if(i=h(s),i!==null){e.blockedOn=i,vs(e.priority,function(){Tv(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var s=qh(e.nativeEvent);if(s===null){s=e.nativeEvent;var l=new s.constructor(s.type,s);qu=l,s.target.dispatchEvent(l),qu=null}else return i=j(s),i!==null&&Ev(i),e.blockedOn=s,!1;i.shift()}return!0}function Rv(e,i,s){Fc(e)&&s.delete(i)}function aM(){jh=!1,Ka!==null&&Fc(Ka)&&(Ka=null),Qa!==null&&Fc(Qa)&&(Qa=null),Ja!==null&&Fc(Ja)&&(Ja=null),al.forEach(Rv),sl.forEach(Rv)}function Hc(e,i){e.blockedOn===i&&(e.blockedOn=null,jh||(jh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,aM)))}var Gc=null;function Cv(e){Gc!==e&&(Gc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Gc===e&&(Gc=null);for(var i=0;i<e.length;i+=3){var s=e[i],l=e[i+1],u=e[i+2];if(typeof l!="function"){if(Yh(l||s)===null)continue;break}var d=j(s);d!==null&&(e.splice(i,3),i-=3,qf(d,{pending:!0,data:u,method:s.method,action:l},l,u))}}))}function Ur(e){function i(G){return Hc(G,e)}Ka!==null&&Hc(Ka,e),Qa!==null&&Hc(Qa,e),Ja!==null&&Hc(Ja,e),al.forEach(i),sl.forEach(i);for(var s=0;s<$a.length;s++){var l=$a[s];l.blockedOn===e&&(l.blockedOn=null)}for(;0<$a.length&&(s=$a[0],s.blockedOn===null);)wv(s),s.blockedOn===null&&$a.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var u=s[l],d=s[l+1],S=u[wn]||null;if(typeof d=="function")S||Cv(s);else if(S){var w=null;if(d&&d.hasAttribute("formAction")){if(u=d,S=d[wn]||null)w=S.formAction;else if(Yh(u)!==null)continue}else w=S.action;typeof w=="function"?s[l+1]=w:(s.splice(l,3),l-=3),Cv(s)}}}function Dv(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function i(){u!==null&&(u(),u=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),u!==null&&(u(),u=null)}}}function Zh(e){this._internalRoot=e}Vc.prototype.render=Zh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=ui();Sv(s,l,e,i,null,null)},Vc.prototype.unmount=Zh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Sv(e.current,2,null,e,null,null),Mc(),i[Ji]=null}};function Vc(e){this._internalRoot=e}Vc.prototype.unstable_scheduleHydration=function(e){if(e){var i=_o();e={blockedOn:null,target:e,priority:i};for(var s=0;s<$a.length&&i!==0&&i<$a[s].priority;s++);$a.splice(s,0,e),s===0&&wv(e)}};var Lv=t.version;if(Lv!=="19.2.8")throw Error(a(527,Lv,"19.2.8"));X.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var sM={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kc.isDisabled&&kc.supportsFiber)try{ae=kc.inject(sM),ee=kc}catch{}}return ll.createRoot=function(e,i){if(!o(e))throw Error(a(299));var s=!1,l="",u=I0,d=F0,S=H0;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(d=i.onCaughtError),i.onRecoverableError!==void 0&&(S=i.onRecoverableError)),i=xv(e,1,!1,null,null,s,l,null,u,d,S,Dv),e[Ji]=i.current,Dh(e),new Zh(i)},ll.hydrateRoot=function(e,i,s){if(!o(e))throw Error(a(299));var l=!1,u="",d=I0,S=F0,w=H0,G=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(S=s.onCaughtError),s.onRecoverableError!==void 0&&(w=s.onRecoverableError),s.formState!==void 0&&(G=s.formState)),i=xv(e,1,!0,i,s??null,l,u,G,d,S,w,Dv),i.context=yv(null),s=i.current,l=ui(),l=gs(l),u=Ia(l),u.callback=null,Fa(s,u,l),s=l,i.current.lanes=s,An(i,s),Wi(i),e[Ji]=i.current,Dh(e),new Vc(i)},ll.version="19.2.8",ll}var Gv;function vM(){if(Gv)return Qh.exports;Gv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Qh.exports=gM(),Qh.exports}var _M=vM(),Ta=Dp();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lp="170",no={ROTATE:0,DOLLY:1,PAN:2},$r={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xM=0,Vv=1,yM=2,lx=1,SM=2,Ma=3,ps=0,Gn=1,qn=2,hs=0,js=1,ro=2,kv=3,Xv=4,MM=5,Vs=100,EM=101,TM=102,bM=103,AM=104,wM=200,RM=201,CM=202,DM=203,Id=204,Fd=205,LM=206,UM=207,NM=208,OM=209,PM=210,zM=211,BM=212,IM=213,FM=214,Hd=0,Gd=1,Vd=2,oo=3,kd=4,Xd=5,Wd=6,qd=7,cx=0,HM=1,GM=2,ds=0,VM=1,kM=2,XM=3,WM=4,qM=5,YM=6,jM=7,ux=300,lo=301,co=302,Yd=303,jd=304,Bu=306,Lu=1e3,Ws=1001,Zd=1002,Hi=1003,ZM=1004,Xc=1005,Yi=1006,nd=1007,qs=1008,Ra=1009,fx=1010,hx=1011,Al=1012,Up=1013,Zs=1014,ba=1015,Ll=1016,Np=1017,Op=1018,uo=1020,dx=35902,px=1021,mx=1022,Fi=1023,gx=1024,vx=1025,io=1026,fo=1027,_x=1028,Pp=1029,xx=1030,zp=1031,Bp=1033,bu=33776,Au=33777,wu=33778,Ru=33779,Kd=35840,Qd=35841,Jd=35842,$d=35843,tp=36196,ep=37492,np=37496,ip=37808,ap=37809,sp=37810,rp=37811,op=37812,lp=37813,cp=37814,up=37815,fp=37816,hp=37817,dp=37818,pp=37819,mp=37820,gp=37821,Cu=36492,vp=36494,_p=36495,yx=36283,xp=36284,yp=36285,Sp=36286,KM=3200,QM=3201,Sx=0,JM=1,fs="",ii="srgb",po="srgb-linear",Iu="linear",Xe="srgb",Nr=7680,Wv=519,$M=512,t1=513,e1=514,Mx=515,n1=516,i1=517,a1=518,s1=519,Mp=35044,r1=35048,qv="300 es",Aa=2e3,Uu=2001;class Js{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const a=this._listeners;return a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const a=this._listeners[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,f=o.length;c<f;c++)o[c].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yv=1234567;const Sl=Math.PI/180,wl=180/Math.PI;function ji(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[a&255]+Fn[a>>8&255]+Fn[a>>16&255]+Fn[a>>24&255]).toLowerCase()}function Tn(r,t,n){return Math.max(t,Math.min(n,r))}function Ip(r,t){return(r%t+t)%t}function o1(r,t,n,a,o){return a+(r-t)*(o-a)/(n-t)}function l1(r,t,n){return r!==t?(n-r)/(t-r):0}function Ml(r,t,n){return(1-n)*r+n*t}function c1(r,t,n,a){return Ml(r,t,1-Math.exp(-n*a))}function u1(r,t=1){return t-Math.abs(Ip(r,t*2)-t)}function f1(r,t,n){return r<=t?0:r>=n?1:(r=(r-t)/(n-t),r*r*(3-2*r))}function h1(r,t,n){return r<=t?0:r>=n?1:(r=(r-t)/(n-t),r*r*r*(r*(r*6-15)+10))}function d1(r,t){return r+Math.floor(Math.random()*(t-r+1))}function p1(r,t){return r+Math.random()*(t-r)}function m1(r){return r*(.5-Math.random())}function g1(r){r!==void 0&&(Yv=r);let t=Yv+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function v1(r){return r*Sl}function _1(r){return r*wl}function x1(r){return(r&r-1)===0&&r!==0}function y1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function S1(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function M1(r,t,n,a,o){const c=Math.cos,f=Math.sin,h=c(n/2),p=f(n/2),m=c((t+a)/2),g=f((t+a)/2),v=c((t-a)/2),x=f((t-a)/2),M=c((a-t)/2),E=f((a-t)/2);switch(o){case"XYX":r.set(h*g,p*v,p*x,h*m);break;case"YZY":r.set(p*x,h*g,p*v,h*m);break;case"ZXZ":r.set(p*v,p*x,h*g,h*m);break;case"XZX":r.set(h*g,p*E,p*M,h*m);break;case"YXY":r.set(p*M,h*g,p*E,h*m);break;case"ZYZ":r.set(p*E,p*M,h*g,h*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Ii(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ie(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Nn={DEG2RAD:Sl,RAD2DEG:wl,generateUUID:ji,clamp:Tn,euclideanModulo:Ip,mapLinear:o1,inverseLerp:l1,lerp:Ml,damp:c1,pingpong:u1,smoothstep:f1,smootherstep:h1,randInt:d1,randFloat:p1,randFloatSpread:m1,seededRandom:g1,degToRad:v1,radToDeg:_1,isPowerOfTwo:x1,ceilPowerOfTwo:y1,floorPowerOfTwo:S1,setQuaternionFromProperEuler:M1,normalize:Ie,denormalize:Ii};class Dt{constructor(t=0,n=0){Dt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Tn(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,f=this.y-t.y;return this.x=c*a-f*o+t.x,this.y=c*o+f*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,n,a,o,c,f,h,p,m){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,f,h,p,m)}set(t,n,a,o,c,f,h,p,m){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=a,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,f=a[0],h=a[3],p=a[6],m=a[1],g=a[4],v=a[7],x=a[2],M=a[5],E=a[8],T=o[0],y=o[3],_=o[6],O=o[1],D=o[4],b=o[7],Z=o[2],F=o[5],z=o[8];return c[0]=f*T+h*O+p*Z,c[3]=f*y+h*D+p*F,c[6]=f*_+h*b+p*z,c[1]=m*T+g*O+v*Z,c[4]=m*y+g*D+v*F,c[7]=m*_+g*b+v*z,c[2]=x*T+M*O+E*Z,c[5]=x*y+M*D+E*F,c[8]=x*_+M*b+E*z,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8];return n*f*g-n*h*m-a*c*g+a*h*p+o*c*m-o*f*p}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=g*f-h*m,x=h*p-g*c,M=m*c-f*p,E=n*v+a*x+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=v*T,t[1]=(o*m-g*a)*T,t[2]=(h*a-o*f)*T,t[3]=x*T,t[4]=(g*n-o*p)*T,t[5]=(o*c-h*n)*T,t[6]=M*T,t[7]=(a*p-m*n)*T,t[8]=(f*n-a*c)*T,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,f,h){const p=Math.cos(c),m=Math.sin(c);return this.set(a*p,a*m,-a*(p*f+m*h)+f+t,-o*m,o*p,-o*(-m*f+p*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(id.makeScale(t,n)),this}rotate(t){return this.premultiply(id.makeRotation(-t)),this}translate(t,n){return this.premultiply(id.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const id=new _e;function Ex(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Nu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function E1(){const r=Nu("canvas");return r.style.display="block",r}const jv={};function xl(r){r in jv||(jv[r]=!0,console.warn(r))}function T1(r,t,n){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}function b1(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function A1(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const De={enabled:!0,workingColorSpace:po,spaces:{},convert:function(r,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Xe&&(r.r=wa(r.r),r.g=wa(r.g),r.b=wa(r.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Xe&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fs?Iu:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,n){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ao(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Zv=[.64,.33,.3,.6,.15,.06],Kv=[.2126,.7152,.0722],Qv=[.3127,.329],Jv=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$v=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[po]:{primaries:Zv,whitePoint:Qv,transfer:Iu,toXYZ:Jv,fromXYZ:$v,luminanceCoefficients:Kv,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:Zv,whitePoint:Qv,transfer:Xe,toXYZ:Jv,fromXYZ:$v,luminanceCoefficients:Kv,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}});let Or;class w1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=Nu("canvas")),Or.width=t.width,Or.height=t.height;const a=Or.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),n=Or}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Nu("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let f=0;f<c.length;f++)c[f]=wa(c[f]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(wa(n[a]/255)*255):n[a]=wa(n[a]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let R1=0;class Tx{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let f=0,h=o.length;f<h;f++)o[f].isDataTexture?c.push(ad(o[f].image)):c.push(ad(o[f]))}else c=ad(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function ad(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?w1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C1=0;class jn extends Js{constructor(t=jn.DEFAULT_IMAGE,n=jn.DEFAULT_MAPPING,a=Ws,o=Ws,c=Yi,f=qs,h=Fi,p=Ra,m=jn.DEFAULT_ANISOTROPY,g=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=ji(),this.name="",this.source=new Tx(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ux)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lu:t.x=t.x-Math.floor(t.x);break;case Ws:t.x=t.x<0?0:1;break;case Zd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lu:t.y=t.y-Math.floor(t.y);break;case Ws:t.y=t.y<0?0:1;break;case Zd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=ux;jn.DEFAULT_ANISOTROPY=1;class sn{constructor(t=0,n=0,a=0,o=1){sn.prototype.isVector4=!0,this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,f=t.elements;return this.x=f[0]*n+f[4]*a+f[8]*o+f[12]*c,this.y=f[1]*n+f[5]*a+f[9]*o+f[13]*c,this.z=f[2]*n+f[6]*a+f[10]*o+f[14]*c,this.w=f[3]*n+f[7]*a+f[11]*o+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const p=t.elements,m=p[0],g=p[4],v=p[8],x=p[1],M=p[5],E=p[9],T=p[2],y=p[6],_=p[10];if(Math.abs(g-x)<.01&&Math.abs(v-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+T)<.1&&Math.abs(E+y)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(m+1)/2,b=(M+1)/2,Z=(_+1)/2,F=(g+x)/4,z=(v+T)/4,V=(E+y)/4;return D>b&&D>Z?D<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(D),o=F/a,c=z/a):b>Z?b<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(b),a=F/o,c=V/o):Z<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(Z),a=z/c,o=V/c),this.set(a,o,c,n),this}let O=Math.sqrt((y-E)*(y-E)+(v-T)*(v-T)+(x-g)*(x-g));return Math.abs(O)<.001&&(O=1),this.x=(y-E)/O,this.y=(v-T)/O,this.z=(x-g)/O,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class D1 extends Js{constructor(t=1,n=1,a={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new sn(0,0,t,n),this.scissorTest=!1,this.viewport=new sn(0,0,t,n);const o={width:t,height:n,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const c=new jn(o,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);c.flipY=!1,c.generateMipmaps=a.generateMipmaps,c.internalFormat=a.internalFormat,this.textures=[];const f=a.count;for(let h=0;h<f;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let a=0,o=t.textures.length;a<o;a++)this.textures[a]=t.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new Tx(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ks extends D1{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class bx extends jn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L1 extends jn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,f,h){let p=a[o+0],m=a[o+1],g=a[o+2],v=a[o+3];const x=c[f+0],M=c[f+1],E=c[f+2],T=c[f+3];if(h===0){t[n+0]=p,t[n+1]=m,t[n+2]=g,t[n+3]=v;return}if(h===1){t[n+0]=x,t[n+1]=M,t[n+2]=E,t[n+3]=T;return}if(v!==T||p!==x||m!==M||g!==E){let y=1-h;const _=p*x+m*M+g*E+v*T,O=_>=0?1:-1,D=1-_*_;if(D>Number.EPSILON){const Z=Math.sqrt(D),F=Math.atan2(Z,_*O);y=Math.sin(y*F)/Z,h=Math.sin(h*F)/Z}const b=h*O;if(p=p*y+x*b,m=m*y+M*b,g=g*y+E*b,v=v*y+T*b,y===1-h){const Z=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=Z,m*=Z,g*=Z,v*=Z}}t[n]=p,t[n+1]=m,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,a,o,c,f){const h=a[o],p=a[o+1],m=a[o+2],g=a[o+3],v=c[f],x=c[f+1],M=c[f+2],E=c[f+3];return t[n]=h*E+g*v+p*M-m*x,t[n+1]=p*E+g*x+m*v-h*M,t[n+2]=m*E+g*M+h*x-p*v,t[n+3]=g*E-h*v-p*x-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,f=t._order,h=Math.cos,p=Math.sin,m=h(a/2),g=h(o/2),v=h(c/2),x=p(a/2),M=p(o/2),E=p(c/2);switch(f){case"XYZ":this._x=x*g*v+m*M*E,this._y=m*M*v-x*g*E,this._z=m*g*E+x*M*v,this._w=m*g*v-x*M*E;break;case"YXZ":this._x=x*g*v+m*M*E,this._y=m*M*v-x*g*E,this._z=m*g*E-x*M*v,this._w=m*g*v+x*M*E;break;case"ZXY":this._x=x*g*v-m*M*E,this._y=m*M*v+x*g*E,this._z=m*g*E+x*M*v,this._w=m*g*v-x*M*E;break;case"ZYX":this._x=x*g*v-m*M*E,this._y=m*M*v+x*g*E,this._z=m*g*E-x*M*v,this._w=m*g*v+x*M*E;break;case"YZX":this._x=x*g*v+m*M*E,this._y=m*M*v+x*g*E,this._z=m*g*E-x*M*v,this._w=m*g*v-x*M*E;break;case"XZY":this._x=x*g*v-m*M*E,this._y=m*M*v-x*g*E,this._z=m*g*E+x*M*v,this._w=m*g*v+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],f=n[1],h=n[5],p=n[9],m=n[2],g=n[6],v=n[10],x=a+h+v;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(g-p)*M,this._y=(c-m)*M,this._z=(f-o)*M}else if(a>h&&a>v){const M=2*Math.sqrt(1+a-h-v);this._w=(g-p)/M,this._x=.25*M,this._y=(o+f)/M,this._z=(c+m)/M}else if(h>v){const M=2*Math.sqrt(1+h-a-v);this._w=(c-m)/M,this._x=(o+f)/M,this._y=.25*M,this._z=(p+g)/M}else{const M=2*Math.sqrt(1+v-a-h);this._w=(f-o)/M,this._x=(c+m)/M,this._y=(p+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<Number.EPSILON?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,f=t._w,h=n._x,p=n._y,m=n._z,g=n._w;return this._x=a*g+f*h+o*m-c*p,this._y=o*g+f*p+c*h-a*m,this._z=c*g+f*m+a*p-o*h,this._w=f*g-a*h-o*p-c*m,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const a=this._x,o=this._y,c=this._z,f=this._w;let h=f*t._w+a*t._x+o*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=f,this._x=a,this._y=o,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-n;return this._w=M*f+n*this._w,this._x=M*a+n*this._x,this._y=M*o+n*this._y,this._z=M*c+n*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,h),v=Math.sin((1-n)*g)/m,x=Math.sin(n*g)/m;return this._w=f*v+this._w*x,this._x=a*v+this._x*x,this._y=o*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,n=0,a=0){I.prototype.isVector3=!0,this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(t_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(t_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,f=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*f,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*f,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*f,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,f=t.y,h=t.z,p=t.w,m=2*(f*o-h*a),g=2*(h*n-c*o),v=2*(c*a-f*n);return this.x=n+p*m+f*v-h*g,this.y=a+p*g+h*m-c*v,this.z=o+p*v+c*g-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(n,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,f=n.x,h=n.y,p=n.z;return this.x=o*p-c*h,this.y=c*f-a*p,this.z=a*h-o*f,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return sd.copy(this).projectOnVector(t),this.sub(sd)}reflect(t){return this.sub(sd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Tn(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sd=new I,t_=new Zi;class Ul{constructor(t=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(Oi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(Oi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=Oi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,h=c.count;f<h;f++)t.isMesh===!0?t.getVertexPosition(f,Oi):Oi.fromBufferAttribute(c,f),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Wc.copy(a.boundingBox)),Wc.applyMatrix4(t.matrixWorld),this.union(Wc)}const o=t.children;for(let c=0,f=o.length;c<f;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cl),qc.subVectors(this.max,cl),Pr.subVectors(t.a,cl),zr.subVectors(t.b,cl),Br.subVectors(t.c,cl),es.subVectors(zr,Pr),ns.subVectors(Br,zr),Os.subVectors(Pr,Br);let n=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Os.z,Os.y,es.z,0,-es.x,ns.z,0,-ns.x,Os.z,0,-Os.x,-es.y,es.x,0,-ns.y,ns.x,0,-Os.y,Os.x,0];return!rd(n,Pr,zr,Br,qc)||(n=[1,0,0,0,1,0,0,0,1],!rd(n,Pr,zr,Br,qc))?!1:(Yc.crossVectors(es,ns),n=[Yc.x,Yc.y,Yc.z],rd(n,Pr,zr,Br,qc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(va),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const va=[new I,new I,new I,new I,new I,new I,new I,new I],Oi=new I,Wc=new Ul,Pr=new I,zr=new I,Br=new I,es=new I,ns=new I,Os=new I,cl=new I,qc=new I,Yc=new I,Ps=new I;function rd(r,t,n,a,o){for(let c=0,f=r.length-3;c<=f;c+=3){Ps.fromArray(r,c);const h=o.x*Math.abs(Ps.x)+o.y*Math.abs(Ps.y)+o.z*Math.abs(Ps.z),p=t.dot(Ps),m=n.dot(Ps),g=a.dot(Ps);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>h)return!1}return!0}const U1=new Ul,ul=new I,od=new I;class Nl{constructor(t=new I,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):U1.setFromPoints(t).getCenter(a);let o=0;for(let c=0,f=t.length;c<f;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ul.subVectors(t,this.center);const n=ul.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(ul,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(od.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ul.copy(t.center).add(od)),this.expandByPoint(ul.copy(t.center).sub(od))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new I,ld=new I,jc=new I,is=new I,cd=new I,Zc=new I,ud=new I;class Fu{constructor(t=new I,n=new I(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_a)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=_a.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(_a.copy(this.origin).addScaledVector(this.direction,n),_a.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){ld.copy(t).add(n).multiplyScalar(.5),jc.copy(n).sub(t).normalize(),is.copy(this.origin).sub(ld);const c=t.distanceTo(n)*.5,f=-this.direction.dot(jc),h=is.dot(this.direction),p=-is.dot(jc),m=is.lengthSq(),g=Math.abs(1-f*f);let v,x,M,E;if(g>0)if(v=f*p-h,x=f*h-p,E=c*g,v>=0)if(x>=-E)if(x<=E){const T=1/g;v*=T,x*=T,M=v*(v+f*x+2*h)+x*(f*v+x+2*p)+m}else x=c,v=Math.max(0,-(f*x+h)),M=-v*v+x*(x+2*p)+m;else x=-c,v=Math.max(0,-(f*x+h)),M=-v*v+x*(x+2*p)+m;else x<=-E?(v=Math.max(0,-(-f*c+h)),x=v>0?-c:Math.min(Math.max(-c,-p),c),M=-v*v+x*(x+2*p)+m):x<=E?(v=0,x=Math.min(Math.max(-c,-p),c),M=x*(x+2*p)+m):(v=Math.max(0,-(f*c+h)),x=v>0?c:Math.min(Math.max(-c,-p),c),M=-v*v+x*(x+2*p)+m);else x=f>0?-c:c,v=Math.max(0,-(f*x+h)),M=-v*v+x*(x+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(ld).addScaledVector(jc,x),M}intersectSphere(t,n){_a.subVectors(t.center,this.origin);const a=_a.dot(this.direction),o=_a.dot(_a)-a*a,c=t.radius*t.radius;if(o>c)return null;const f=Math.sqrt(c-o),h=a-f,p=a+f;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,f,h,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(a=(t.min.x-x.x)*m,o=(t.max.x-x.x)*m):(a=(t.max.x-x.x)*m,o=(t.min.x-x.x)*m),g>=0?(c=(t.min.y-x.y)*g,f=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,f=(t.min.y-x.y)*g),a>f||c>o||((c>a||isNaN(a))&&(a=c),(f<o||isNaN(o))&&(o=f),v>=0?(h=(t.min.z-x.z)*v,p=(t.max.z-x.z)*v):(h=(t.max.z-x.z)*v,p=(t.min.z-x.z)*v),a>p||h>o)||((h>a||a!==a)&&(a=h),(p<o||o!==o)&&(o=p),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,_a)!==null}intersectTriangle(t,n,a,o,c){cd.subVectors(n,t),Zc.subVectors(a,t),ud.crossVectors(cd,Zc);let f=this.direction.dot(ud),h;if(f>0){if(o)return null;h=1}else if(f<0)h=-1,f=-f;else return null;is.subVectors(this.origin,t);const p=h*this.direction.dot(Zc.crossVectors(is,Zc));if(p<0)return null;const m=h*this.direction.dot(cd.cross(is));if(m<0||p+m>f)return null;const g=-h*is.dot(ud);return g<0?null:this.at(g/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(t,n,a,o,c,f,h,p,m,g,v,x,M,E,T,y){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,f,h,p,m,g,v,x,M,E,T,y)}set(t,n,a,o,c,f,h,p,m,g,v,x,M,E,T,y){const _=this.elements;return _[0]=t,_[4]=n,_[8]=a,_[12]=o,_[1]=c,_[5]=f,_[9]=h,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=x,_[3]=M,_[7]=E,_[11]=T,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,a=t.elements,o=1/Ir.setFromMatrixColumn(t,0).length(),c=1/Ir.setFromMatrixColumn(t,1).length(),f=1/Ir.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*f,n[9]=a[9]*f,n[10]=a[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,f=Math.cos(a),h=Math.sin(a),p=Math.cos(o),m=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const x=f*g,M=f*v,E=h*g,T=h*v;n[0]=p*g,n[4]=-p*v,n[8]=m,n[1]=M+E*m,n[5]=x-T*m,n[9]=-h*p,n[2]=T-x*m,n[6]=E+M*m,n[10]=f*p}else if(t.order==="YXZ"){const x=p*g,M=p*v,E=m*g,T=m*v;n[0]=x+T*h,n[4]=E*h-M,n[8]=f*m,n[1]=f*v,n[5]=f*g,n[9]=-h,n[2]=M*h-E,n[6]=T+x*h,n[10]=f*p}else if(t.order==="ZXY"){const x=p*g,M=p*v,E=m*g,T=m*v;n[0]=x-T*h,n[4]=-f*v,n[8]=E+M*h,n[1]=M+E*h,n[5]=f*g,n[9]=T-x*h,n[2]=-f*m,n[6]=h,n[10]=f*p}else if(t.order==="ZYX"){const x=f*g,M=f*v,E=h*g,T=h*v;n[0]=p*g,n[4]=E*m-M,n[8]=x*m+T,n[1]=p*v,n[5]=T*m+x,n[9]=M*m-E,n[2]=-m,n[6]=h*p,n[10]=f*p}else if(t.order==="YZX"){const x=f*p,M=f*m,E=h*p,T=h*m;n[0]=p*g,n[4]=T-x*v,n[8]=E*v+M,n[1]=v,n[5]=f*g,n[9]=-h*g,n[2]=-m*g,n[6]=M*v+E,n[10]=x-T*v}else if(t.order==="XZY"){const x=f*p,M=f*m,E=h*p,T=h*m;n[0]=p*g,n[4]=-v,n[8]=m*g,n[1]=x*v+T,n[5]=f*g,n[9]=M*v-E,n[2]=E*v-M,n[6]=h*g,n[10]=T*v+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N1,t,O1)}lookAt(t,n,a){const o=this.elements;return fi.subVectors(t,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),as.crossVectors(a,fi),as.lengthSq()===0&&(Math.abs(a.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),as.crossVectors(a,fi)),as.normalize(),Kc.crossVectors(fi,as),o[0]=as.x,o[4]=Kc.x,o[8]=fi.x,o[1]=as.y,o[5]=Kc.y,o[9]=fi.y,o[2]=as.z,o[6]=Kc.z,o[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,f=a[0],h=a[4],p=a[8],m=a[12],g=a[1],v=a[5],x=a[9],M=a[13],E=a[2],T=a[6],y=a[10],_=a[14],O=a[3],D=a[7],b=a[11],Z=a[15],F=o[0],z=o[4],V=o[8],L=o[12],R=o[1],H=o[5],rt=o[9],$=o[13],tt=o[2],J=o[6],U=o[10],X=o[14],W=o[3],yt=o[7],bt=o[11],P=o[15];return c[0]=f*F+h*R+p*tt+m*W,c[4]=f*z+h*H+p*J+m*yt,c[8]=f*V+h*rt+p*U+m*bt,c[12]=f*L+h*$+p*X+m*P,c[1]=g*F+v*R+x*tt+M*W,c[5]=g*z+v*H+x*J+M*yt,c[9]=g*V+v*rt+x*U+M*bt,c[13]=g*L+v*$+x*X+M*P,c[2]=E*F+T*R+y*tt+_*W,c[6]=E*z+T*H+y*J+_*yt,c[10]=E*V+T*rt+y*U+_*bt,c[14]=E*L+T*$+y*X+_*P,c[3]=O*F+D*R+b*tt+Z*W,c[7]=O*z+D*H+b*J+Z*yt,c[11]=O*V+D*rt+b*U+Z*bt,c[15]=O*L+D*$+b*X+Z*P,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],f=t[1],h=t[5],p=t[9],m=t[13],g=t[2],v=t[6],x=t[10],M=t[14],E=t[3],T=t[7],y=t[11],_=t[15];return E*(+c*p*v-o*m*v-c*h*x+a*m*x+o*h*M-a*p*M)+T*(+n*p*M-n*m*x+c*f*x-o*f*M+o*m*g-c*p*g)+y*(+n*m*v-n*h*M-c*f*v+a*f*M+c*h*g-a*m*g)+_*(-o*h*g-n*p*v+n*h*x+o*f*v-a*f*x+a*p*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],f=t[4],h=t[5],p=t[6],m=t[7],g=t[8],v=t[9],x=t[10],M=t[11],E=t[12],T=t[13],y=t[14],_=t[15],O=v*y*m-T*x*m+T*p*M-h*y*M-v*p*_+h*x*_,D=E*x*m-g*y*m-E*p*M+f*y*M+g*p*_-f*x*_,b=g*T*m-E*v*m+E*h*M-f*T*M-g*h*_+f*v*_,Z=E*v*p-g*T*p-E*h*x+f*T*x+g*h*y-f*v*y,F=n*O+a*D+o*b+c*Z;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return t[0]=O*z,t[1]=(T*x*c-v*y*c-T*o*M+a*y*M+v*o*_-a*x*_)*z,t[2]=(h*y*c-T*p*c+T*o*m-a*y*m-h*o*_+a*p*_)*z,t[3]=(v*p*c-h*x*c-v*o*m+a*x*m+h*o*M-a*p*M)*z,t[4]=D*z,t[5]=(g*y*c-E*x*c+E*o*M-n*y*M-g*o*_+n*x*_)*z,t[6]=(E*p*c-f*y*c-E*o*m+n*y*m+f*o*_-n*p*_)*z,t[7]=(f*x*c-g*p*c+g*o*m-n*x*m-f*o*M+n*p*M)*z,t[8]=b*z,t[9]=(E*v*c-g*T*c-E*a*M+n*T*M+g*a*_-n*v*_)*z,t[10]=(f*T*c-E*h*c+E*a*m-n*T*m-f*a*_+n*h*_)*z,t[11]=(g*h*c-f*v*c-g*a*m+n*v*m+f*a*M-n*h*M)*z,t[12]=Z*z,t[13]=(g*T*o-E*v*o+E*a*x-n*T*x-g*a*y+n*v*y)*z,t[14]=(E*h*o-f*T*o-E*a*p+n*T*p+f*a*y-n*h*y)*z,t[15]=(f*v*o-g*h*o+g*a*p-n*v*p-f*a*x+n*h*x)*z,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,f=t.x,h=t.y,p=t.z,m=c*f,g=c*h;return this.set(m*f+a,m*h-o*p,m*p+o*h,0,m*h+o*p,g*h+a,g*p-o*f,0,m*p-o*h,g*p+o*f,c*p*p+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,f){return this.set(1,a,c,0,t,1,f,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,f=n._y,h=n._z,p=n._w,m=c+c,g=f+f,v=h+h,x=c*m,M=c*g,E=c*v,T=f*g,y=f*v,_=h*v,O=p*m,D=p*g,b=p*v,Z=a.x,F=a.y,z=a.z;return o[0]=(1-(T+_))*Z,o[1]=(M+b)*Z,o[2]=(E-D)*Z,o[3]=0,o[4]=(M-b)*F,o[5]=(1-(x+_))*F,o[6]=(y+O)*F,o[7]=0,o[8]=(E+D)*z,o[9]=(y-O)*z,o[10]=(1-(x+T))*z,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;let c=Ir.set(o[0],o[1],o[2]).length();const f=Ir.set(o[4],o[5],o[6]).length(),h=Ir.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),t.x=o[12],t.y=o[13],t.z=o[14],Pi.copy(this);const m=1/c,g=1/f,v=1/h;return Pi.elements[0]*=m,Pi.elements[1]*=m,Pi.elements[2]*=m,Pi.elements[4]*=g,Pi.elements[5]*=g,Pi.elements[6]*=g,Pi.elements[8]*=v,Pi.elements[9]*=v,Pi.elements[10]*=v,n.setFromRotationMatrix(Pi),a.x=c,a.y=f,a.z=h,this}makePerspective(t,n,a,o,c,f,h=Aa){const p=this.elements,m=2*c/(n-t),g=2*c/(a-o),v=(n+t)/(n-t),x=(a+o)/(a-o);let M,E;if(h===Aa)M=-(f+c)/(f-c),E=-2*f*c/(f-c);else if(h===Uu)M=-f/(f-c),E=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,f,h=Aa){const p=this.elements,m=1/(n-t),g=1/(a-o),v=1/(f-c),x=(n+t)*m,M=(a+o)*g;let E,T;if(h===Aa)E=(f+c)*v,T=-2*v;else if(h===Uu)E=c*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const Ir=new I,Pi=new Ze,N1=new I(0,0,0),O1=new I(1,1,1),as=new I,Kc=new I,fi=new I,e_=new Ze,n_=new Zi;class Ki{constructor(t=0,n=0,a=0,o=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],f=o[4],h=o[8],p=o[1],m=o[5],g=o[9],v=o[2],x=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(Tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Tn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(Tn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Tn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return e_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(e_,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return n_.setFromEuler(this),this.setFromQuaternion(n_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class Ax{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let P1=0;const i_=new I,Fr=new Zi,xa=new Ze,Qc=new I,fl=new I,z1=new I,B1=new Zi,a_=new I(1,0,0),s_=new I(0,1,0),r_=new I(0,0,1),o_={type:"added"},I1={type:"removed"},Hr={type:"childadded",child:null},fd={type:"childremoved",child:null};class pn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new I,n=new Ki,a=new Zi,o=new I(1,1,1);function c(){a.setFromEuler(n,!1)}function f(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ze},normalMatrix:{value:new _e}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Fr.setFromAxisAngle(t,n),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,n){return Fr.setFromAxisAngle(t,n),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(a_,t)}rotateY(t){return this.rotateOnAxis(s_,t)}rotateZ(t){return this.rotateOnAxis(r_,t)}translateOnAxis(t,n){return i_.copy(t).applyQuaternion(this.quaternion),this.position.add(i_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(a_,t)}translateY(t){return this.translateOnAxis(s_,t)}translateZ(t){return this.translateOnAxis(r_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Qc.copy(t):Qc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(fl,Qc,this.up):xa.lookAt(Qc,fl,this.up),this.quaternion.setFromRotationMatrix(xa),o&&(xa.extractRotation(o.matrixWorld),Fr.setFromRotationMatrix(xa),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(o_),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(I1),fd.child=t,this.dispatchEvent(fd),fd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xa.multiply(t.parent.matrixWorld)),t.applyMatrix4(xa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(o_),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const f=this.children[a].getObjectByProperty(t,n);if(f!==void 0)return f}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,f=o.length;c<f;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,t,z1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,B1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,f=o.length;c<f;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(c(t.materials,this.material[p]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];o.animations.push(c(t.animations,p))}}if(n){const h=f(t.geometries),p=f(t.materials),m=f(t.textures),g=f(t.images),v=f(t.shapes),x=f(t.skeletons),M=f(t.animations),E=f(t.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),x.length>0&&(a.skeletons=x),M.length>0&&(a.animations=M),E.length>0&&(a.nodes=E)}return a.object=o,a;function f(h){const p=[];for(const m in h){const g=h[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}pn.DEFAULT_UP=new I(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new I,ya=new I,hd=new I,Sa=new I,Gr=new I,Vr=new I,l_=new I,dd=new I,pd=new I,md=new I,gd=new sn,vd=new sn,_d=new sn;class Ai{constructor(t=new I,n=new I,a=new I){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),zi.subVectors(t,n),o.cross(zi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){zi.subVectors(o,n),ya.subVectors(a,n),hd.subVectors(t,n);const f=zi.dot(zi),h=zi.dot(ya),p=zi.dot(hd),m=ya.dot(ya),g=ya.dot(hd),v=f*m-h*h;if(v===0)return c.set(0,0,0),null;const x=1/v,M=(m*p-h*g)*x,E=(f*g-h*p)*x;return c.set(1-M-E,E,M)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(t,n,a,o,c,f,h,p){return this.getBarycoord(t,n,a,o,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Sa.x),p.addScaledVector(f,Sa.y),p.addScaledVector(h,Sa.z),p)}static getInterpolatedAttribute(t,n,a,o,c,f){return gd.setScalar(0),vd.setScalar(0),_d.setScalar(0),gd.fromBufferAttribute(t,n),vd.fromBufferAttribute(t,a),_d.fromBufferAttribute(t,o),f.setScalar(0),f.addScaledVector(gd,c.x),f.addScaledVector(vd,c.y),f.addScaledVector(_d,c.z),f}static isFrontFacing(t,n,a,o){return zi.subVectors(a,n),ya.subVectors(t,n),zi.cross(ya).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),zi.cross(ya).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Ai.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return Ai.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return Ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let f,h;Gr.subVectors(o,a),Vr.subVectors(c,a),dd.subVectors(t,a);const p=Gr.dot(dd),m=Vr.dot(dd);if(p<=0&&m<=0)return n.copy(a);pd.subVectors(t,o);const g=Gr.dot(pd),v=Vr.dot(pd);if(g>=0&&v<=g)return n.copy(o);const x=p*v-g*m;if(x<=0&&p>=0&&g<=0)return f=p/(p-g),n.copy(a).addScaledVector(Gr,f);md.subVectors(t,c);const M=Gr.dot(md),E=Vr.dot(md);if(E>=0&&M<=E)return n.copy(c);const T=M*m-p*E;if(T<=0&&m>=0&&E<=0)return h=m/(m-E),n.copy(a).addScaledVector(Vr,h);const y=g*E-M*v;if(y<=0&&v-g>=0&&M-E>=0)return l_.subVectors(c,o),h=(v-g)/(v-g+(M-E)),n.copy(o).addScaledVector(l_,h);const _=1/(y+T+x);return f=T*_,h=x*_,n.copy(a).addScaledVector(Gr,f).addScaledVector(Vr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Jc={h:0,s:0,l:0};function xd(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}class he{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,n),this}setRGB(t,n,a,o=De.workingColorSpace){return this.r=t,this.g=n,this.b=a,De.toWorkingColorSpace(this,o),this}setHSL(t,n,a,o=De.workingColorSpace){if(t=Ip(t,1),n=Tn(n,0,1),a=Tn(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,f=2*a-c;this.r=xd(f,c,t+1/3),this.g=xd(f,c,t),this.b=xd(f,c,t-1/3)}return De.toWorkingColorSpace(this,o),this}setStyle(t,n=ii){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=o[1],h=o[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ii){const a=wx[t.toLowerCase()];return a!==void 0?this.setHex(a,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return De.fromWorkingColorSpace(Hn.copy(this),t),Math.round(Tn(Hn.r*255,0,255))*65536+Math.round(Tn(Hn.g*255,0,255))*256+Math.round(Tn(Hn.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=De.workingColorSpace){De.fromWorkingColorSpace(Hn.copy(this),n);const a=Hn.r,o=Hn.g,c=Hn.b,f=Math.max(a,o,c),h=Math.min(a,o,c);let p,m;const g=(h+f)/2;if(h===f)p=0,m=0;else{const v=f-h;switch(m=g<=.5?v/(f+h):v/(2-f-h),f){case a:p=(o-c)/v+(o<c?6:0);break;case o:p=(c-a)/v+2;break;case c:p=(a-o)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,n=De.workingColorSpace){return De.fromWorkingColorSpace(Hn.copy(this),n),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ii){De.fromWorkingColorSpace(Hn.copy(this),t);const n=Hn.r,a=Hn.g,o=Hn.b;return t!==ii?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+n,ss.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(ss),t.getHSL(Jc);const a=Ml(ss.h,Jc.h,n),o=Ml(ss.s,Jc.s,n),c=Ml(ss.l,Jc.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new he;he.NAMES=wx;let F1=0;class ms extends Js{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=ji(),this.name="",this.blending=js,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Fd,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(a.blending=this.blending),this.side!==ps&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Id&&(a.blendSrc=this.blendSrc),this.blendDst!==Fd&&(a.blendDst=this.blendDst),this.blendEquation!==Vs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wv&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const f=[];for(const h in c){const p=c[h];delete p.metadata,f.push(p)}return f}if(n){const c=o(t.textures),f=o(t.images);c.length>0&&(a.textures=c),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fp extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dn=new I,$c=new Dt;class bn{constructor(t,n,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=Mp,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)$c.fromBufferAttribute(this,n),$c.applyMatrix3(t),this.setXY(n,$c.x,$c.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix3(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(t),this.setXYZ(n,dn.x,dn.y,dn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=Ii(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Ie(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ii(n,this.array)),n}setX(t,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ii(n,this.array)),n}setY(t,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ii(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ii(n,this.array)),n}setW(t,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=Ie(n,this.array),a=Ie(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=Ie(n,this.array),a=Ie(a,this.array),o=Ie(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=Ie(n,this.array),a=Ie(a,this.array),o=Ie(o,this.array),c=Ie(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mp&&(t.usage=this.usage),t}}class Rx extends bn{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class Cx extends bn{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class Vn extends bn{constructor(t,n,a){super(new Float32Array(t),n,a)}}let H1=0;const bi=new Ze,yd=new pn,kr=new I,hi=new Ul,hl=new Ul,En=new I;class Pn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ex(t)?Cx:Rx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new _e().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,n,a){return bi.makeTranslation(t,n,a),this.applyMatrix4(bi),this}scale(t,n,a){return bi.makeScale(t,n,a),this.applyMatrix4(bi),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const f=t[o];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Vn(a,3))}else{for(let a=0,o=n.count;a<o;a++){const c=t[a];n.setXYZ(a,c.x,c.y,c.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];hi.setFromBufferAttribute(c),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const a=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let c=0,f=n.length;c<f;c++){const h=n[c];hl.setFromBufferAttribute(h),this.morphTargetsRelative?(En.addVectors(hi.min,hl.min),hi.expandByPoint(En),En.addVectors(hi.max,hl.max),hi.expandByPoint(En)):(hi.expandByPoint(hl.min),hi.expandByPoint(hl.max))}hi.getCenter(a);let o=0;for(let c=0,f=t.count;c<f;c++)En.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(En));if(n)for(let c=0,f=n.length;c<f;c++){const h=n[c],p=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)En.fromBufferAttribute(h,m),p&&(kr.fromBufferAttribute(t,m),En.add(kr)),o=Math.max(o,a.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),h=[],p=[];for(let V=0;V<a.count;V++)h[V]=new I,p[V]=new I;const m=new I,g=new I,v=new I,x=new Dt,M=new Dt,E=new Dt,T=new I,y=new I;function _(V,L,R){m.fromBufferAttribute(a,V),g.fromBufferAttribute(a,L),v.fromBufferAttribute(a,R),x.fromBufferAttribute(c,V),M.fromBufferAttribute(c,L),E.fromBufferAttribute(c,R),g.sub(m),v.sub(m),M.sub(x),E.sub(x);const H=1/(M.x*E.y-E.x*M.y);isFinite(H)&&(T.copy(g).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(H),y.copy(v).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(H),h[V].add(T),h[L].add(T),h[R].add(T),p[V].add(y),p[L].add(y),p[R].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let V=0,L=O.length;V<L;++V){const R=O[V],H=R.start,rt=R.count;for(let $=H,tt=H+rt;$<tt;$+=3)_(t.getX($+0),t.getX($+1),t.getX($+2))}const D=new I,b=new I,Z=new I,F=new I;function z(V){Z.fromBufferAttribute(o,V),F.copy(Z);const L=h[V];D.copy(L),D.sub(Z.multiplyScalar(Z.dot(L))).normalize(),b.crossVectors(F,L);const H=b.dot(p[V])<0?-1:1;f.setXYZW(V,D.x,D.y,D.z,H)}for(let V=0,L=O.length;V<L;++V){const R=O[V],H=R.start,rt=R.count;for(let $=H,tt=H+rt;$<tt;$+=3)z(t.getX($+0)),z(t.getX($+1)),z(t.getX($+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new bn(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let x=0,M=a.count;x<M;x++)a.setXYZ(x,0,0,0);const o=new I,c=new I,f=new I,h=new I,p=new I,m=new I,g=new I,v=new I;if(t)for(let x=0,M=t.count;x<M;x+=3){const E=t.getX(x+0),T=t.getX(x+1),y=t.getX(x+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,T),f.fromBufferAttribute(n,y),g.subVectors(f,c),v.subVectors(o,c),g.cross(v),h.fromBufferAttribute(a,E),p.fromBufferAttribute(a,T),m.fromBufferAttribute(a,y),h.add(g),p.add(g),m.add(g),a.setXYZ(E,h.x,h.y,h.z),a.setXYZ(T,p.x,p.y,p.z),a.setXYZ(y,m.x,m.y,m.z)}else for(let x=0,M=n.count;x<M;x+=3)o.fromBufferAttribute(n,x+0),c.fromBufferAttribute(n,x+1),f.fromBufferAttribute(n,x+2),g.subVectors(f,c),v.subVectors(o,c),g.cross(v),a.setXYZ(x+0,g.x,g.y,g.z),a.setXYZ(x+1,g.x,g.y,g.z),a.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)En.fromBufferAttribute(t,n),En.normalize(),t.setXYZ(n,En.x,En.y,En.z)}toNonIndexed(){function t(h,p){const m=h.array,g=h.itemSize,v=h.normalized,x=new m.constructor(p.length*g);let M=0,E=0;for(let T=0,y=p.length;T<y;T++){h.isInterleavedBufferAttribute?M=p[T]*h.data.stride+h.offset:M=p[T]*g;for(let _=0;_<g;_++)x[E++]=m[M++]}return new bn(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Pn,a=this.index.array,o=this.attributes;for(const h in o){const p=o[h],m=t(p,a);n.setAttribute(h,m)}const c=this.morphAttributes;for(const h in c){const p=[],m=c[h];for(let g=0,v=m.length;g<v;g++){const x=m[g],M=t(x,a);p.push(M)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let h=0,p=f.length;h<p;h++){const m=f[h];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const o={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,x=m.length;v<x;v++){const M=m[v];g.push(M.toJSON(t.data))}g.length>0&&(o[p]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone(n));const o=t.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(n))}const c=t.morphAttributes;for(const m in c){const g=[],v=c[m];for(let x=0,M=v.length;x<M;x++)g.push(v[x].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,g=f.length;m<g;m++){const v=f[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const c_=new Ze,zs=new Fu,tu=new Nl,u_=new I,eu=new I,nu=new I,iu=new I,Sd=new I,au=new I,f_=new I,su=new I;class ie extends pn{constructor(t=new Pn,n=new Fp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=o.length;c<f;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,f=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){au.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=h[p],v=c[p];g!==0&&(Sd.fromBufferAttribute(v,t),f?au.addScaledVector(Sd,g):au.addScaledVector(Sd.sub(n),g))}n.add(au)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),tu.copy(a.boundingSphere),tu.applyMatrix4(c),zs.copy(t.ray).recast(t.near),!(tu.containsPoint(zs.origin)===!1&&(zs.intersectSphere(tu,u_)===null||zs.origin.distanceToSquared(u_)>(t.far-t.near)**2))&&(c_.copy(c).invert(),zs.copy(t.ray).applyMatrix4(c_),!(a.boundingBox!==null&&zs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,zs)))}_computeIntersections(t,n,a){let o;const c=this.geometry,f=this.material,h=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(f))for(let E=0,T=x.length;E<T;E++){const y=x[E],_=f[y.materialIndex],O=Math.max(y.start,M.start),D=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let b=O,Z=D;b<Z;b+=3){const F=h.getX(b),z=h.getX(b+1),V=h.getX(b+2);o=ru(this,_,t,a,m,g,v,F,z,V),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,n.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let y=E,_=T;y<_;y+=3){const O=h.getX(y),D=h.getX(y+1),b=h.getX(y+2);o=ru(this,f,t,a,m,g,v,O,D,b),o&&(o.faceIndex=Math.floor(y/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(f))for(let E=0,T=x.length;E<T;E++){const y=x[E],_=f[y.materialIndex],O=Math.max(y.start,M.start),D=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let b=O,Z=D;b<Z;b+=3){const F=b,z=b+1,V=b+2;o=ru(this,_,t,a,m,g,v,F,z,V),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=y.materialIndex,n.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let y=E,_=T;y<_;y+=3){const O=y,D=y+1,b=y+2;o=ru(this,f,t,a,m,g,v,O,D,b),o&&(o.faceIndex=Math.floor(y/3),n.push(o))}}}}function G1(r,t,n,a,o,c,f,h){let p;if(t.side===Gn?p=a.intersectTriangle(f,c,o,!0,h):p=a.intersectTriangle(o,c,f,t.side===ps,h),p===null)return null;su.copy(h),su.applyMatrix4(r.matrixWorld);const m=n.ray.origin.distanceTo(su);return m<n.near||m>n.far?null:{distance:m,point:su.clone(),object:r}}function ru(r,t,n,a,o,c,f,h,p,m){r.getVertexPosition(h,eu),r.getVertexPosition(p,nu),r.getVertexPosition(m,iu);const g=G1(r,t,n,a,eu,nu,iu,f_);if(g){const v=new I;Ai.getBarycoord(f_,eu,nu,iu,v),o&&(g.uv=Ai.getInterpolatedAttribute(o,h,p,m,v,new Dt)),c&&(g.uv1=Ai.getInterpolatedAttribute(c,h,p,m,v,new Dt)),f&&(g.normal=Ai.getInterpolatedAttribute(f,h,p,m,v,new I),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new I,materialIndex:0};Ai.getNormal(eu,nu,iu,x.normal),g.face=x,g.barycoord=v}return g}class je extends Pn{constructor(t=1,n=1,a=1,o=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:f};const h=this;o=Math.floor(o),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],g=[],v=[];let x=0,M=0;E("z","y","x",-1,-1,a,n,t,f,c,0),E("z","y","x",1,-1,a,n,-t,f,c,1),E("x","z","y",1,1,t,a,n,o,f,2),E("x","z","y",1,-1,t,a,-n,o,f,3),E("x","y","z",1,-1,t,n,a,o,c,4),E("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(p),this.setAttribute("position",new Vn(m,3)),this.setAttribute("normal",new Vn(g,3)),this.setAttribute("uv",new Vn(v,2));function E(T,y,_,O,D,b,Z,F,z,V,L){const R=b/z,H=Z/V,rt=b/2,$=Z/2,tt=F/2,J=z+1,U=V+1;let X=0,W=0;const yt=new I;for(let bt=0;bt<U;bt++){const P=bt*H-$;for(let it=0;it<J;it++){const Mt=it*R-rt;yt[T]=Mt*O,yt[y]=P*D,yt[_]=tt,m.push(yt.x,yt.y,yt.z),yt[T]=0,yt[y]=0,yt[_]=F>0?1:-1,g.push(yt.x,yt.y,yt.z),v.push(it/z),v.push(1-bt/V),X+=1}}for(let bt=0;bt<V;bt++)for(let P=0;P<z;P++){const it=x+P+J*bt,Mt=x+P+J*(bt+1),K=x+(P+1)+J*(bt+1),ot=x+(P+1)+J*bt;p.push(it,Mt,ot),p.push(Mt,K,ot),W+=6}h.addGroup(M,W,L),M+=W,x+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ho(r){const t={};for(const n in r){t[n]={};for(const a in r[n]){const o=r[n][a];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone():Array.isArray(o)?t[n][a]=o.slice():t[n][a]=o}}return t}function Wn(r){const t={};for(let n=0;n<r.length;n++){const a=ho(r[n]);for(const o in a)t[o]=a[o]}return t}function V1(r){const t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function Dx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}const k1={clone:ho,merge:Wn};var X1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X1,this.fragmentShader=W1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=V1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const f=this.uniforms[o].value;f&&f.isTexture?n.uniforms[o]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?n.uniforms[o]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[o]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[o]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[o]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[o]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[o]={type:"m4",value:f.toArray()}:n.uniforms[o]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class Lx extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Aa}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new I,h_=new Dt,d_=new Dt;class pi extends Lx{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,n){return this.getViewBounds(t,h_,d_),n.subVectors(d_,h_)}setViewOffset(t,n,a,o,c,f){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Sl*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*o/p,n-=f.offsetY*a/m,o*=f.width/p,a*=f.height/m}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Xr=-90,Wr=1;class q1 extends pn{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new pi(Xr,Wr,t,n);o.layers=this.layers,this.add(o);const c=new pi(Xr,Wr,t,n);c.layers=this.layers,this.add(c);const f=new pi(Xr,Wr,t,n);f.layers=this.layers,this.add(f);const h=new pi(Xr,Wr,t,n);h.layers=this.layers,this.add(h);const p=new pi(Xr,Wr,t,n);p.layers=this.layers,this.add(p);const m=new pi(Xr,Wr,t,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,f,h,p]=n;for(const m of n)this.remove(m);if(t===Aa)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Uu)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of n)this.add(m),m.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,h,p,m,g]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,o),t.render(n,c),t.setRenderTarget(a,1,o),t.render(n,f),t.setRenderTarget(a,2,o),t.render(n,h),t.setRenderTarget(a,3,o),t.render(n,p),t.setRenderTarget(a,4,o),t.render(n,m),a.texture.generateMipmaps=T,t.setRenderTarget(a,5,o),t.render(n,g),t.setRenderTarget(v,x,M),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class Ux extends jn{constructor(t,n,a,o,c,f,h,p,m,g){t=t!==void 0?t:[],n=n!==void 0?n:lo,super(t,n,a,o,c,f,h,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Y1 extends Ks{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new Ux(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Yi}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new je(5,5,5),c=new wi({name:"CubemapFromEquirect",uniforms:ho(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Gn,blending:hs});c.uniforms.tEquirect.value=n;const f=new ie(o,c),h=n.minFilter;return n.minFilter===qs&&(n.minFilter=Yi),new q1(1,10,this).update(t,f),n.minFilter=h,f.geometry.dispose(),f.material.dispose(),this}clear(t,n,a,o){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(n,a,o);t.setRenderTarget(c)}}const Md=new I,j1=new I,Z1=new _e;class cs{constructor(t=new I(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Md.subVectors(a,n).cross(j1.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const a=t.delta(Md),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||Z1.getNormalMatrix(t),o=this.coplanarPoint(Md).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bs=new Nl,ou=new I;class Hp{constructor(t=new cs,n=new cs,a=new cs,o=new cs,c=new cs,f=new cs){this.planes=[t,n,a,o,c,f]}set(t,n,a,o,c,f){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(a),h[3].copy(o),h[4].copy(c),h[5].copy(f),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=Aa){const a=this.planes,o=t.elements,c=o[0],f=o[1],h=o[2],p=o[3],m=o[4],g=o[5],v=o[6],x=o[7],M=o[8],E=o[9],T=o[10],y=o[11],_=o[12],O=o[13],D=o[14],b=o[15];if(a[0].setComponents(p-c,x-m,y-M,b-_).normalize(),a[1].setComponents(p+c,x+m,y+M,b+_).normalize(),a[2].setComponents(p+f,x+g,y+E,b+O).normalize(),a[3].setComponents(p-f,x-g,y-E,b-O).normalize(),a[4].setComponents(p-h,x-v,y-T,b-D).normalize(),n===Aa)a[5].setComponents(p+h,x+v,y+T,b+D).normalize();else if(n===Uu)a[5].setComponents(h,v,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){return Bs.center.set(0,0,0),Bs.radius=.7071067811865476,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(ou.x=o.normal.x>0?t.max.x:t.min.x,ou.y=o.normal.y>0?t.max.y:t.min.y,ou.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ou)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nx(){let r=null,t=!1,n=null,a=null;function o(c,f){n(c,f),a=r.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function K1(r){const t=new WeakMap;function n(h,p){const m=h.array,g=h.usage,v=m.byteLength,x=r.createBuffer();r.bindBuffer(p,x),r.bufferData(p,m,g),h.onUploadCallback();let M;if(m instanceof Float32Array)M=r.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=r.SHORT;else if(m instanceof Uint32Array)M=r.UNSIGNED_INT;else if(m instanceof Int32Array)M=r.INT;else if(m instanceof Int8Array)M=r.BYTE;else if(m instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function a(h,p,m){const g=p.array,v=p.updateRanges;if(r.bindBuffer(m,h),v.length===0)r.bufferSubData(m,0,g);else{v.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<v.length;M++){const E=v[x],T=v[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,v[x]=T)}v.length=x+1;for(let M=0,E=v.length;M<E;M++){const T=v[M];r.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(r.deleteBuffer(p.buffer),t.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,n(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,h,p),m.version=h.version}}return{get:o,remove:c,update:f}}class Hu extends Pn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,f=n/2,h=Math.floor(a),p=Math.floor(o),m=h+1,g=p+1,v=t/h,x=n/p,M=[],E=[],T=[],y=[];for(let _=0;_<g;_++){const O=_*x-f;for(let D=0;D<m;D++){const b=D*v-c;E.push(b,-O,0),T.push(0,0,1),y.push(D/h),y.push(1-_/p)}}for(let _=0;_<p;_++)for(let O=0;O<h;O++){const D=O+m*_,b=O+m*(_+1),Z=O+1+m*(_+1),F=O+1+m*_;M.push(D,b,F),M.push(b,Z,F)}this.setIndex(M),this.setAttribute("position",new Vn(E,3)),this.setAttribute("normal",new Vn(T,3)),this.setAttribute("uv",new Vn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.width,t.height,t.widthSegments,t.heightSegments)}}var Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,uE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_E=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,yE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,SE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ME=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,EE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wE="gl_FragColor = linearToOutputTexel( gl_FragColor );",RE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,DE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,UE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,OE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,PE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,FE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,kE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,XE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ZE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,KE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,JE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$E=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_T=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ST=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ET=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,AT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,NT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,OT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,PT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,IT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,HT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,XT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,WT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ZT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$T=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ib=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ub=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,db=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_b=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Rb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:Q1,alphahash_pars_fragment:J1,alphamap_fragment:$1,alphamap_pars_fragment:tE,alphatest_fragment:eE,alphatest_pars_fragment:nE,aomap_fragment:iE,aomap_pars_fragment:aE,batching_pars_vertex:sE,batching_vertex:rE,begin_vertex:oE,beginnormal_vertex:lE,bsdfs:cE,iridescence_fragment:uE,bumpmap_pars_fragment:fE,clipping_planes_fragment:hE,clipping_planes_pars_fragment:dE,clipping_planes_pars_vertex:pE,clipping_planes_vertex:mE,color_fragment:gE,color_pars_fragment:vE,color_pars_vertex:_E,color_vertex:xE,common:yE,cube_uv_reflection_fragment:SE,defaultnormal_vertex:ME,displacementmap_pars_vertex:EE,displacementmap_vertex:TE,emissivemap_fragment:bE,emissivemap_pars_fragment:AE,colorspace_fragment:wE,colorspace_pars_fragment:RE,envmap_fragment:CE,envmap_common_pars_fragment:DE,envmap_pars_fragment:LE,envmap_pars_vertex:UE,envmap_physical_pars_fragment:kE,envmap_vertex:NE,fog_vertex:OE,fog_pars_vertex:PE,fog_fragment:zE,fog_pars_fragment:BE,gradientmap_pars_fragment:IE,lightmap_pars_fragment:FE,lights_lambert_fragment:HE,lights_lambert_pars_fragment:GE,lights_pars_begin:VE,lights_toon_fragment:XE,lights_toon_pars_fragment:WE,lights_phong_fragment:qE,lights_phong_pars_fragment:YE,lights_physical_fragment:jE,lights_physical_pars_fragment:ZE,lights_fragment_begin:KE,lights_fragment_maps:QE,lights_fragment_end:JE,logdepthbuf_fragment:$E,logdepthbuf_pars_fragment:tT,logdepthbuf_pars_vertex:eT,logdepthbuf_vertex:nT,map_fragment:iT,map_pars_fragment:aT,map_particle_fragment:sT,map_particle_pars_fragment:rT,metalnessmap_fragment:oT,metalnessmap_pars_fragment:lT,morphinstance_vertex:cT,morphcolor_vertex:uT,morphnormal_vertex:fT,morphtarget_pars_vertex:hT,morphtarget_vertex:dT,normal_fragment_begin:pT,normal_fragment_maps:mT,normal_pars_fragment:gT,normal_pars_vertex:vT,normal_vertex:_T,normalmap_pars_fragment:xT,clearcoat_normal_fragment_begin:yT,clearcoat_normal_fragment_maps:ST,clearcoat_pars_fragment:MT,iridescence_pars_fragment:ET,opaque_fragment:TT,packing:bT,premultiplied_alpha_fragment:AT,project_vertex:wT,dithering_fragment:RT,dithering_pars_fragment:CT,roughnessmap_fragment:DT,roughnessmap_pars_fragment:LT,shadowmap_pars_fragment:UT,shadowmap_pars_vertex:NT,shadowmap_vertex:OT,shadowmask_pars_fragment:PT,skinbase_vertex:zT,skinning_pars_vertex:BT,skinning_vertex:IT,skinnormal_vertex:FT,specularmap_fragment:HT,specularmap_pars_fragment:GT,tonemapping_fragment:VT,tonemapping_pars_fragment:kT,transmission_fragment:XT,transmission_pars_fragment:WT,uv_pars_fragment:qT,uv_pars_vertex:YT,uv_vertex:jT,worldpos_vertex:ZT,background_vert:KT,background_frag:QT,backgroundCube_vert:JT,backgroundCube_frag:$T,cube_vert:tb,cube_frag:eb,depth_vert:nb,depth_frag:ib,distanceRGBA_vert:ab,distanceRGBA_frag:sb,equirect_vert:rb,equirect_frag:ob,linedashed_vert:lb,linedashed_frag:cb,meshbasic_vert:ub,meshbasic_frag:fb,meshlambert_vert:hb,meshlambert_frag:db,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:vb,meshphong_vert:_b,meshphong_frag:xb,meshphysical_vert:yb,meshphysical_frag:Sb,meshtoon_vert:Mb,meshtoon_frag:Eb,points_vert:Tb,points_frag:bb,shadow_vert:Ab,shadow_frag:wb,sprite_vert:Rb,sprite_frag:Cb},Ht={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},qi={basic:{uniforms:Wn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Wn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Wn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Wn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Wn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Wn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Wn([Ht.points,Ht.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Wn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Wn([Ht.common,Ht.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Wn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Wn([Ht.sprite,Ht.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Wn([Ht.common,Ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Wn([Ht.lights,Ht.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};qi.physical={uniforms:Wn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const lu={r:0,b:0,g:0},Is=new Ki,Db=new Ze;function Lb(r,t,n,a,o,c,f){const h=new he(0);let p=c===!0?0:1,m,g,v=null,x=0,M=null;function E(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?n:t).get(D)),D}function T(O){let D=!1;const b=E(O);b===null?_(h,p):b&&b.isColor&&(_(b,1),D=!0);const Z=r.xr.getEnvironmentBlendMode();Z==="additive"?a.buffers.color.setClear(0,0,0,1,f):Z==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(r.autoClear||D)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(O,D){const b=E(D);b&&(b.isCubeTexture||b.mapping===Bu)?(g===void 0&&(g=new ie(new je(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:ho(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(Z,F,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Is.copy(D.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),g.material.uniforms.envMap.value=b,g.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Db.makeRotationFromEuler(Is)),g.material.toneMapped=De.getTransfer(b.colorSpace)!==Xe,(v!==b||x!==b.version||M!==r.toneMapping)&&(g.material.needsUpdate=!0,v=b,x=b.version,M=r.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null)):b&&b.isTexture&&(m===void 0&&(m=new ie(new Hu(2,2),new wi({name:"BackgroundMaterial",uniforms:ho(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=b,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=De.getTransfer(b.colorSpace)!==Xe,b.matrixAutoUpdate===!0&&b.updateMatrix(),m.material.uniforms.uvTransform.value.copy(b.matrix),(v!==b||x!==b.version||M!==r.toneMapping)&&(m.material.needsUpdate=!0,v=b,x=b.version,M=r.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function _(O,D){O.getRGB(lu,Dx(r)),a.buffers.color.setClear(lu.r,lu.g,lu.b,D,f)}return{getClearColor:function(){return h},setClearColor:function(O,D=1){h.set(O),p=D,_(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,_(h,p)},render:T,addToRenderList:y}}function Ub(r,t){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=x(null);let c=o,f=!1;function h(R,H,rt,$,tt){let J=!1;const U=v($,rt,H);c!==U&&(c=U,m(c.object)),J=M(R,$,rt,tt),J&&E(R,$,rt,tt),tt!==null&&t.update(tt,r.ELEMENT_ARRAY_BUFFER),(J||f)&&(f=!1,b(R,H,rt,$),tt!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function p(){return r.createVertexArray()}function m(R){return r.bindVertexArray(R)}function g(R){return r.deleteVertexArray(R)}function v(R,H,rt){const $=rt.wireframe===!0;let tt=a[R.id];tt===void 0&&(tt={},a[R.id]=tt);let J=tt[H.id];J===void 0&&(J={},tt[H.id]=J);let U=J[$];return U===void 0&&(U=x(p()),J[$]=U),U}function x(R){const H=[],rt=[],$=[];for(let tt=0;tt<n;tt++)H[tt]=0,rt[tt]=0,$[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:rt,attributeDivisors:$,object:R,attributes:{},index:null}}function M(R,H,rt,$){const tt=c.attributes,J=H.attributes;let U=0;const X=rt.getAttributes();for(const W in X)if(X[W].location>=0){const bt=tt[W];let P=J[W];if(P===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(P=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(P=R.instanceColor)),bt===void 0||bt.attribute!==P||P&&bt.data!==P.data)return!0;U++}return c.attributesNum!==U||c.index!==$}function E(R,H,rt,$){const tt={},J=H.attributes;let U=0;const X=rt.getAttributes();for(const W in X)if(X[W].location>=0){let bt=J[W];bt===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(bt=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(bt=R.instanceColor));const P={};P.attribute=bt,bt&&bt.data&&(P.data=bt.data),tt[W]=P,U++}c.attributes=tt,c.attributesNum=U,c.index=$}function T(){const R=c.newAttributes;for(let H=0,rt=R.length;H<rt;H++)R[H]=0}function y(R){_(R,0)}function _(R,H){const rt=c.newAttributes,$=c.enabledAttributes,tt=c.attributeDivisors;rt[R]=1,$[R]===0&&(r.enableVertexAttribArray(R),$[R]=1),tt[R]!==H&&(r.vertexAttribDivisor(R,H),tt[R]=H)}function O(){const R=c.newAttributes,H=c.enabledAttributes;for(let rt=0,$=H.length;rt<$;rt++)H[rt]!==R[rt]&&(r.disableVertexAttribArray(rt),H[rt]=0)}function D(R,H,rt,$,tt,J,U){U===!0?r.vertexAttribIPointer(R,H,rt,tt,J):r.vertexAttribPointer(R,H,rt,$,tt,J)}function b(R,H,rt,$){T();const tt=$.attributes,J=rt.getAttributes(),U=H.defaultAttributeValues;for(const X in J){const W=J[X];if(W.location>=0){let yt=tt[X];if(yt===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),yt!==void 0){const bt=yt.normalized,P=yt.itemSize,it=t.get(yt);if(it===void 0)continue;const Mt=it.buffer,K=it.type,ot=it.bytesPerElement,mt=K===r.INT||K===r.UNSIGNED_INT||yt.gpuType===Up;if(yt.isInterleavedBufferAttribute){const pt=yt.data,Ot=pt.stride,Xt=yt.offset;if(pt.isInstancedInterleavedBuffer){for(let se=0;se<W.locationSize;se++)_(W.location+se,pt.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let se=0;se<W.locationSize;se++)y(W.location+se);r.bindBuffer(r.ARRAY_BUFFER,Mt);for(let se=0;se<W.locationSize;se++)D(W.location+se,P/W.locationSize,K,bt,Ot*ot,(Xt+P/W.locationSize*se)*ot,mt)}else{if(yt.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)_(W.location+pt,yt.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let pt=0;pt<W.locationSize;pt++)y(W.location+pt);r.bindBuffer(r.ARRAY_BUFFER,Mt);for(let pt=0;pt<W.locationSize;pt++)D(W.location+pt,P/W.locationSize,K,bt,P*ot,P/W.locationSize*pt*ot,mt)}}else if(U!==void 0){const bt=U[X];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(W.location,bt);break;case 3:r.vertexAttrib3fv(W.location,bt);break;case 4:r.vertexAttrib4fv(W.location,bt);break;default:r.vertexAttrib1fv(W.location,bt)}}}}O()}function Z(){V();for(const R in a){const H=a[R];for(const rt in H){const $=H[rt];for(const tt in $)g($[tt].object),delete $[tt];delete H[rt]}delete a[R]}}function F(R){if(a[R.id]===void 0)return;const H=a[R.id];for(const rt in H){const $=H[rt];for(const tt in $)g($[tt].object),delete $[tt];delete H[rt]}delete a[R.id]}function z(R){for(const H in a){const rt=a[H];if(rt[R.id]===void 0)continue;const $=rt[R.id];for(const tt in $)g($[tt].object),delete $[tt];delete rt[R.id]}}function V(){L(),f=!0,c!==o&&(c=o,m(c.object))}function L(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:V,resetDefaultState:L,dispose:Z,releaseStatesOfGeometry:F,releaseStatesOfProgram:z,initAttributes:T,enableAttribute:y,disableUnusedAttributes:O}}function Nb(r,t,n){let a;function o(m){a=m}function c(m,g){r.drawArrays(a,m,g),n.update(g,a,1)}function f(m,g,v){v!==0&&(r.drawArraysInstanced(a,m,g,v),n.update(g,a,v))}function h(m,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,g,0,v);let M=0;for(let E=0;E<v;E++)M+=g[E];n.update(M,a,1)}function p(m,g,v,x){if(v===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)f(m[E],g[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(a,m,0,g,0,x,0,v);let E=0;for(let T=0;T<v;T++)E+=g[T]*x[T];n.update(E,a,1)}}this.setMode=o,this.render=c,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Ob(r,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function f(z){return!(z!==Fi&&a.convert(z)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const V=z===Ll&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==Ra&&a.convert(z)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ba&&!V)}function p(z){if(z==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=n.logarithmicDepthBuffer===!0,x=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),O=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),D=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),Z=E>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:O,maxVaryings:D,maxFragmentUniforms:b,vertexTextures:Z,maxSamples:F}}function Pb(r){const t=this;let n=null,a=0,o=!1,c=!1;const f=new cs,h=new _e,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const M=v.length!==0||x||a!==0||o;return o=x,a=v.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){n=g(v,x,0)},this.setState=function(v,x,M){const E=v.clippingPlanes,T=v.clipIntersection,y=v.clipShadows,_=r.get(v);if(!o||E===null||E.length===0||c&&!y)c?g(null):m();else{const O=c?0:a,D=O*4;let b=_.clippingState||null;p.value=b,b=g(E,x,D,M);for(let Z=0;Z!==D;++Z)b[Z]=n[Z];_.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=O}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(v,x,M,E){const T=v!==null?v.length:0;let y=null;if(T!==0){if(y=p.value,E!==!0||y===null){const _=M+T*4,O=x.matrixWorldInverse;h.getNormalMatrix(O),(y===null||y.length<_)&&(y=new Float32Array(_));for(let D=0,b=M;D!==T;++D,b+=4)f.copy(v[D]).applyMatrix4(O,h),f.normal.toArray(y,b),y[b+3]=f.constant}p.value=y,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}function zb(r){let t=new WeakMap;function n(f,h){return h===Yd?f.mapping=lo:h===jd&&(f.mapping=co),f}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===Yd||h===jd)if(t.has(f)){const p=t.get(f).texture;return n(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new Y1(p.height);return m.fromEquirectangularTexture(r,f),t.set(f,m),f.addEventListener("dispose",o),n(m.texture,f.mapping)}else return null}}return f}function o(f){const h=f.target;h.removeEventListener("dispose",o);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}class Ox extends Lx{constructor(t=-1,n=1,a=1,o=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,f=a+t,h=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const to=4,p_=[.125,.215,.35,.446,.526,.582],ks=20,Ed=new Ox,m_=new he;let Td=null,bd=0,Ad=0,wd=!1;const Hs=(1+Math.sqrt(5))/2,qr=1/Hs,g_=[new I(-Hs,qr,0),new I(Hs,qr,0),new I(-qr,0,Hs),new I(qr,0,Hs),new I(0,Hs,-qr),new I(0,Hs,qr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class v_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,a=.1,o=100){Td=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,a,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Td,bd,Ad),this._renderer.xr.enabled=wd,t.scissorTest=!1,cu(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===lo||t.mapping===co?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Td=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:Ll,format:Fi,colorSpace:po,depthBuffer:!1},o=__(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=__(t,n,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bb(c)),this._blurMaterial=Ib(c,t,n)}return o}_compileMaterial(t){const n=new ie(this._lodPlanes[0],t);this._renderer.compile(n,Ed)}_sceneToCubeUV(t,n,a,o){const h=new pi(90,1,n,a),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(m_),g.toneMapping=ds,g.autoClear=!1;const M=new Fp({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),E=new ie(new je,M);let T=!1;const y=t.background;y?y.isColor&&(M.color.copy(y),t.background=null,T=!0):(M.color.copy(m_),T=!0);for(let _=0;_<6;_++){const O=_%3;O===0?(h.up.set(0,p[_],0),h.lookAt(m[_],0,0)):O===1?(h.up.set(0,0,p[_]),h.lookAt(0,m[_],0)):(h.up.set(0,p[_],0),h.lookAt(0,0,m[_]));const D=this._cubeSize;cu(o,O*D,_>2?D:0,D,D),g.setRenderTarget(o),T&&g.render(E,h),g.render(t,h)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=x,g.autoClear=v,t.background=y}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===lo||t.mapping===co;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=y_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x_());const c=o?this._cubemapMaterial:this._equirectMaterial,f=new ie(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;cu(n,0,0,3*p,2*p),a.setRenderTarget(n),a.render(f,Ed)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=g_[(o-c-1)%g_.length];this._blur(t,c-1,c,f,h)}n.autoClear=a}_blur(t,n,a,o,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,n,a,o,"latitudinal",c),this._halfBlur(f,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,f,h){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new ie(this._lodPlanes[o],m),x=m.uniforms,M=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*ks-1),T=c/E,y=isFinite(c)?1+Math.floor(g*T):ks;y>ks&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ks}`);const _=[];let O=0;for(let z=0;z<ks;++z){const V=z/T,L=Math.exp(-V*V/2);_.push(L),z===0?O+=L:z<y&&(O+=2*L)}for(let z=0;z<_.length;z++)_[z]=_[z]/O;x.envMap.value=t.texture,x.samples.value=y,x.weights.value=_,x.latitudinal.value=f==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:D}=this;x.dTheta.value=E,x.mipInt.value=D-a;const b=this._sizeLods[o],Z=3*b*(o>D-to?o-D+to:0),F=4*(this._cubeSize-b);cu(n,Z,F,3*b,2*b),p.setRenderTarget(n),p.render(v,Ed)}}function Bb(r){const t=[],n=[],a=[];let o=r;const c=r-to+1+p_.length;for(let f=0;f<c;f++){const h=Math.pow(2,o);n.push(h);let p=1/h;f>r-to?p=p_[f-r+to-1]:f===0&&(p=0),a.push(p);const m=1/(h-2),g=-m,v=1+m,x=[g,g,v,g,v,v,g,g,v,v,g,v],M=6,E=6,T=3,y=2,_=1,O=new Float32Array(T*E*M),D=new Float32Array(y*E*M),b=new Float32Array(_*E*M);for(let F=0;F<M;F++){const z=F%3*2/3-1,V=F>2?0:-1,L=[z,V,0,z+2/3,V,0,z+2/3,V+1,0,z,V,0,z+2/3,V+1,0,z,V+1,0];O.set(L,T*E*F),D.set(x,y*E*F);const R=[F,F,F,F,F,F];b.set(R,_*E*F)}const Z=new Pn;Z.setAttribute("position",new bn(O,T)),Z.setAttribute("uv",new bn(D,y)),Z.setAttribute("faceIndex",new bn(b,_)),t.push(Z),o>to&&o--}return{lodPlanes:t,sizeLods:n,sigmas:a}}function __(r,t,n){const a=new Ks(r,t,n);return a.texture.mapping=Bu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function cu(r,t,n,a,o){r.viewport.set(t,n,a,o),r.scissor.set(t,n,a,o)}function Ib(r,t,n){const a=new Float32Array(ks),o=new I(0,1,0);return new wi({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Gp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function x_(){return new wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function y_(){return new wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Gp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fb(r){let t=new WeakMap,n=null;function a(h){if(h&&h.isTexture){const p=h.mapping,m=p===Yd||p===jd,g=p===lo||p===co;if(m||g){let v=t.get(h);const x=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new v_(r)),v=m?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const M=h.image;return m&&M&&M.height>0||g&&M&&o(M)?(n===null&&(n=new v_(r)),v=m?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function o(h){let p=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:f}}function Hb(r){const t={};function n(a){if(t[a]!==void 0)return t[a];let o;switch(a){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(a)}return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&xl("THREE.WebGLRenderer: "+a+" extension not supported."),o}}}function Gb(r,t,n,a){const o={},c=new WeakMap;function f(v){const x=v.target;x.index!==null&&t.remove(x.index);for(const E in x.attributes)t.remove(x.attributes[E]);for(const E in x.morphAttributes){const T=x.morphAttributes[E];for(let y=0,_=T.length;y<_;y++)t.remove(T[y])}x.removeEventListener("dispose",f),delete o[x.id];const M=c.get(x);M&&(t.remove(M),c.delete(x)),a.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function h(v,x){return o[x.id]===!0||(x.addEventListener("dispose",f),o[x.id]=!0,n.memory.geometries++),x}function p(v){const x=v.attributes;for(const E in x)t.update(x[E],r.ARRAY_BUFFER);const M=v.morphAttributes;for(const E in M){const T=M[E];for(let y=0,_=T.length;y<_;y++)t.update(T[y],r.ARRAY_BUFFER)}}function m(v){const x=[],M=v.index,E=v.attributes.position;let T=0;if(M!==null){const O=M.array;T=M.version;for(let D=0,b=O.length;D<b;D+=3){const Z=O[D+0],F=O[D+1],z=O[D+2];x.push(Z,F,F,z,z,Z)}}else if(E!==void 0){const O=E.array;T=E.version;for(let D=0,b=O.length/3-1;D<b;D+=3){const Z=D+0,F=D+1,z=D+2;x.push(Z,F,F,z,z,Z)}}else return;const y=new(Ex(x)?Cx:Rx)(x,1);y.version=T;const _=c.get(v);_&&t.remove(_),c.set(v,y)}function g(v){const x=c.get(v);if(x){const M=v.index;M!==null&&x.version<M.version&&m(v)}else m(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function Vb(r,t,n){let a;function o(x){a=x}let c,f;function h(x){c=x.type,f=x.bytesPerElement}function p(x,M){r.drawElements(a,M,c,x*f),n.update(M,a,1)}function m(x,M,E){E!==0&&(r.drawElementsInstanced(a,M,c,x*f,E),n.update(M,a,E))}function g(x,M,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,M,0,c,x,0,E);let y=0;for(let _=0;_<E;_++)y+=M[_];n.update(y,a,1)}function v(x,M,E,T){if(E===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<x.length;_++)m(x[_]/f,M[_],T[_]);else{y.multiDrawElementsInstancedWEBGL(a,M,0,c,x,0,T,0,E);let _=0;for(let O=0;O<E;O++)_+=M[O]*T[O];n.update(_,a,1)}}this.setMode=o,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function kb(r){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,f,h){switch(n.calls++,f){case r.TRIANGLES:n.triangles+=h*(c/3);break;case r.LINES:n.lines+=h*(c/2);break;case r.LINE_STRIP:n.lines+=h*(c-1);break;case r.LINE_LOOP:n.lines+=h*c;break;case r.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function Xb(r,t,n){const a=new WeakMap,o=new sn;function c(f,h,p){const m=f.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let x=a.get(h);if(x===void 0||x.count!==v){let R=function(){V.dispose(),a.delete(h),h.removeEventListener("dispose",R)};var M=R;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],O=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let b=0;E===!0&&(b=1),T===!0&&(b=2),y===!0&&(b=3);let Z=h.attributes.position.count*b,F=1;Z>t.maxTextureSize&&(F=Math.ceil(Z/t.maxTextureSize),Z=t.maxTextureSize);const z=new Float32Array(Z*F*4*v),V=new bx(z,Z,F,v);V.type=ba,V.needsUpdate=!0;const L=b*4;for(let H=0;H<v;H++){const rt=_[H],$=O[H],tt=D[H],J=Z*F*4*H;for(let U=0;U<rt.count;U++){const X=U*L;E===!0&&(o.fromBufferAttribute(rt,U),z[J+X+0]=o.x,z[J+X+1]=o.y,z[J+X+2]=o.z,z[J+X+3]=0),T===!0&&(o.fromBufferAttribute($,U),z[J+X+4]=o.x,z[J+X+5]=o.y,z[J+X+6]=o.z,z[J+X+7]=0),y===!0&&(o.fromBufferAttribute(tt,U),z[J+X+8]=o.x,z[J+X+9]=o.y,z[J+X+10]=o.z,z[J+X+11]=tt.itemSize===4?o.w:1)}}x={count:v,texture:V,size:new Dt(Z,F)},a.set(h,x),h.addEventListener("dispose",R)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",f.morphTexture,n);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const T=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(r,"morphTargetBaseInfluence",T),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",x.texture,n),p.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:c}}function Wb(r,t,n,a){let o=new WeakMap;function c(p){const m=a.render.frame,g=p.geometry,v=t.get(p,g);if(o.get(v)!==m&&(t.update(v),o.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),o.get(p)!==m&&(n.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,r.ARRAY_BUFFER),o.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;o.get(x)!==m&&(x.update(),o.set(x,m))}return v}function f(){o=new WeakMap}function h(p){const m=p.target;m.removeEventListener("dispose",h),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:c,dispose:f}}class Px extends jn{constructor(t,n,a,o,c,f,h,p,m,g=io){if(g!==io&&g!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&g===io&&(a=Zs),a===void 0&&g===fo&&(a=uo),super(null,o,c,f,h,p,g,a,m),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=h!==void 0?h:Hi,this.minFilter=p!==void 0?p:Hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const zx=new jn,S_=new Px(1,1),Bx=new bx,Ix=new L1,Fx=new Ux,M_=[],E_=[],T_=new Float32Array(16),b_=new Float32Array(9),A_=new Float32Array(4);function mo(r,t,n){const a=r[0];if(a<=0||a>0)return r;const o=t*n;let c=M_[o];if(c===void 0&&(c=new Float32Array(o),M_[o]=c),t!==0){a.toArray(c,0);for(let f=1,h=0;f!==t;++f)h+=n,r[f].toArray(c,h)}return c}function xn(r,t){if(r.length!==t.length)return!1;for(let n=0,a=r.length;n<a;n++)if(r[n]!==t[n])return!1;return!0}function yn(r,t){for(let n=0,a=t.length;n<a;n++)r[n]=t[n]}function Gu(r,t){let n=E_[t];n===void 0&&(n=new Int32Array(t),E_[t]=n);for(let a=0;a!==t;++a)n[a]=r.allocateTextureUnit();return n}function qb(r,t){const n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function Yb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;r.uniform2fv(this.addr,t),yn(n,t)}}function jb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xn(n,t))return;r.uniform3fv(this.addr,t),yn(n,t)}}function Zb(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;r.uniform4fv(this.addr,t),yn(n,t)}}function Kb(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(xn(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),yn(n,t)}else{if(xn(n,a))return;A_.set(a),r.uniformMatrix2fv(this.addr,!1,A_),yn(n,a)}}function Qb(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(xn(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),yn(n,t)}else{if(xn(n,a))return;b_.set(a),r.uniformMatrix3fv(this.addr,!1,b_),yn(n,a)}}function Jb(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(xn(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),yn(n,t)}else{if(xn(n,a))return;T_.set(a),r.uniformMatrix4fv(this.addr,!1,T_),yn(n,a)}}function $b(r,t){const n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function tA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;r.uniform2iv(this.addr,t),yn(n,t)}}function eA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xn(n,t))return;r.uniform3iv(this.addr,t),yn(n,t)}}function nA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;r.uniform4iv(this.addr,t),yn(n,t)}}function iA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function aA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;r.uniform2uiv(this.addr,t),yn(n,t)}}function sA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xn(n,t))return;r.uniform3uiv(this.addr,t),yn(n,t)}}function rA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;r.uniform4uiv(this.addr,t),yn(n,t)}}function oA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?(S_.compareFunction=Mx,c=S_):c=zx,n.setTexture2D(t||c,o)}function lA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||Ix,o)}function cA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||Fx,o)}function uA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||Bx,o)}function fA(r){switch(r){case 5126:return qb;case 35664:return Yb;case 35665:return jb;case 35666:return Zb;case 35674:return Kb;case 35675:return Qb;case 35676:return Jb;case 5124:case 35670:return $b;case 35667:case 35671:return tA;case 35668:case 35672:return eA;case 35669:case 35673:return nA;case 5125:return iA;case 36294:return aA;case 36295:return sA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return oA;case 35679:case 36299:case 36307:return lA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return uA}}function hA(r,t){r.uniform1fv(this.addr,t)}function dA(r,t){const n=mo(t,this.size,2);r.uniform2fv(this.addr,n)}function pA(r,t){const n=mo(t,this.size,3);r.uniform3fv(this.addr,n)}function mA(r,t){const n=mo(t,this.size,4);r.uniform4fv(this.addr,n)}function gA(r,t){const n=mo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function vA(r,t){const n=mo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function _A(r,t){const n=mo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function xA(r,t){r.uniform1iv(this.addr,t)}function yA(r,t){r.uniform2iv(this.addr,t)}function SA(r,t){r.uniform3iv(this.addr,t)}function MA(r,t){r.uniform4iv(this.addr,t)}function EA(r,t){r.uniform1uiv(this.addr,t)}function TA(r,t){r.uniform2uiv(this.addr,t)}function bA(r,t){r.uniform3uiv(this.addr,t)}function AA(r,t){r.uniform4uiv(this.addr,t)}function wA(r,t,n){const a=this.cache,o=t.length,c=Gu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let f=0;f!==o;++f)n.setTexture2D(t[f]||zx,c[f])}function RA(r,t,n){const a=this.cache,o=t.length,c=Gu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let f=0;f!==o;++f)n.setTexture3D(t[f]||Ix,c[f])}function CA(r,t,n){const a=this.cache,o=t.length,c=Gu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let f=0;f!==o;++f)n.setTextureCube(t[f]||Fx,c[f])}function DA(r,t,n){const a=this.cache,o=t.length,c=Gu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let f=0;f!==o;++f)n.setTexture2DArray(t[f]||Bx,c[f])}function LA(r){switch(r){case 5126:return hA;case 35664:return dA;case 35665:return pA;case 35666:return mA;case 35674:return gA;case 35675:return vA;case 35676:return _A;case 5124:case 35670:return xA;case 35667:case 35671:return yA;case 35668:case 35672:return SA;case 35669:case 35673:return MA;case 5125:return EA;case 36294:return TA;case 36295:return bA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return wA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return DA}}class UA{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=fA(n.type)}}class NA{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=LA(n.type)}}class OA{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,f=o.length;c!==f;++c){const h=o[c];h.setValue(t,n[h.id],a)}}}const Rd=/(\w+)(\])?(\[|\.)?/g;function w_(r,t){r.seq.push(t),r.map[t.id]=t}function PA(r,t,n){const a=r.name,o=a.length;for(Rd.lastIndex=0;;){const c=Rd.exec(a),f=Rd.lastIndex;let h=c[1];const p=c[2]==="]",m=c[3];if(p&&(h=h|0),m===void 0||m==="["&&f+2===o){w_(n,m===void 0?new UA(h,r,t):new NA(h,r,t));break}else{let v=n.map[h];v===void 0&&(v=new OA(h),w_(n,v)),n=v}}}class Du{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<a;++o){const c=t.getActiveUniform(n,o),f=t.getUniformLocation(n,c.name);PA(c,f,this)}}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,f=n.length;c!==f;++c){const h=n[c],p=a[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const f=t[o];f.id in n&&a.push(f)}return a}}function R_(r,t,n){const a=r.createShader(t);return r.shaderSource(a,n),r.compileShader(a),a}const zA=37297;let BA=0;function IA(r,t){const n=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let f=o;f<c;f++){const h=f+1;a.push(`${h===t?">":" "} ${h}: ${n[f]}`)}return a.join(`
`)}const C_=new _e;function FA(r){De._getMatrix(C_,De.workingColorSpace,r);const t=`mat3( ${C_.elements.map(n=>n.toFixed(4))} )`;switch(De.getTransfer(r)){case Iu:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function D_(r,t,n){const a=r.getShaderParameter(t,r.COMPILE_STATUS),o=r.getShaderInfoLog(t).trim();if(a&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const f=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+IA(r.getShaderSource(t),f)}else return o}function HA(r,t){const n=FA(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function GA(r,t){let n;switch(t){case VM:n="Linear";break;case kM:n="Reinhard";break;case XM:n="Cineon";break;case WM:n="ACESFilmic";break;case YM:n="AgX";break;case jM:n="Neutral";break;case qM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const uu=new I;function VA(){De.getLuminanceCoefficients(uu);const r=uu.x.toFixed(4),t=uu.y.toFixed(4),n=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function XA(r){const t=[];for(const n in r){const a=r[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function WA(r,t){const n={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),f=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),n[f]={type:c.type,location:r.getAttribLocation(t,f),locationSize:h}}return n}function yl(r){return r!==""}function L_(r,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function U_(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ep(r){return r.replace(qA,jA)}const YA=new Map;function jA(r,t){let n=xe[t];if(n===void 0){const a=YA.get(t);if(a!==void 0)n=xe[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return Ep(n)}const ZA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N_(r){return r.replace(ZA,KA)}function KA(r,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function O_(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function QA(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===lx?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===SM?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ma&&(t="SHADOWMAP_TYPE_VSM"),t}function JA(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case lo:case co:t="ENVMAP_TYPE_CUBE";break;case Bu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $A(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case co:t="ENVMAP_MODE_REFRACTION";break}return t}function t2(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case cx:t="ENVMAP_BLENDING_MULTIPLY";break;case HM:t="ENVMAP_BLENDING_MIX";break;case GM:t="ENVMAP_BLENDING_ADD";break}return t}function e2(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function n2(r,t,n,a){const o=r.getContext(),c=n.defines;let f=n.vertexShader,h=n.fragmentShader;const p=QA(n),m=JA(n),g=$A(n),v=t2(n),x=e2(n),M=kA(n),E=XA(c),T=o.createProgram();let y,_,O=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(yl).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(yl).join(`
`),_.length>0&&(_+=`
`)):(y=[O_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),_=[O_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ds?"#define TONE_MAPPING":"",n.toneMapping!==ds?xe.tonemapping_pars_fragment:"",n.toneMapping!==ds?GA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,HA("linearToOutputTexel",n.outputColorSpace),VA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yl).join(`
`)),f=Ep(f),f=L_(f,n),f=U_(f,n),h=Ep(h),h=L_(h,n),h=U_(h,n),f=N_(f),h=N_(h),n.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",n.glslVersion===qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const D=O+y+f,b=O+_+h,Z=R_(o,o.VERTEX_SHADER,D),F=R_(o,o.FRAGMENT_SHADER,b);o.attachShader(T,Z),o.attachShader(T,F),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function z(H){if(r.debug.checkShaderErrors){const rt=o.getProgramInfoLog(T).trim(),$=o.getShaderInfoLog(Z).trim(),tt=o.getShaderInfoLog(F).trim();let J=!0,U=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,Z,F);else{const X=D_(o,Z,"vertex"),W=D_(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+rt+`
`+X+`
`+W)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):($===""||tt==="")&&(U=!1);U&&(H.diagnostics={runnable:J,programLog:rt,vertexShader:{log:$,prefix:y},fragmentShader:{log:tt,prefix:_}})}o.deleteShader(Z),o.deleteShader(F),V=new Du(o,T),L=WA(o,T)}let V;this.getUniforms=function(){return V===void 0&&z(this),V};let L;this.getAttributes=function(){return L===void 0&&z(this),L};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(T,zA)),R},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BA++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=Z,this.fragmentShader=F,this}let i2=0;class a2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(a),f=this._getShaderCacheForMaterial(t);return f.has(o)===!1&&(f.add(o),o.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new s2(t),n.set(t,a)),a}}class s2{constructor(t){this.id=i2++,this.code=t,this.usedTimes=0}}function r2(r,t,n,a,o,c,f){const h=new Ax,p=new a2,m=new Set,g=[],v=o.logarithmicDepthBuffer,x=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(L){return m.add(L),L===0?"uv":`uv${L}`}function y(L,R,H,rt,$){const tt=rt.fog,J=$.geometry,U=L.isMeshStandardMaterial?rt.environment:null,X=(L.isMeshStandardMaterial?n:t).get(L.envMap||U),W=X&&X.mapping===Bu?X.image.height:null,yt=E[L.type];L.precision!==null&&(M=o.getMaxPrecision(L.precision),M!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",M,"instead."));const bt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,P=bt!==void 0?bt.length:0;let it=0;J.morphAttributes.position!==void 0&&(it=1),J.morphAttributes.normal!==void 0&&(it=2),J.morphAttributes.color!==void 0&&(it=3);let Mt,K,ot,mt;if(yt){const Ce=qi[yt];Mt=Ce.vertexShader,K=Ce.fragmentShader}else Mt=L.vertexShader,K=L.fragmentShader,p.update(L),ot=p.getVertexShaderID(L),mt=p.getFragmentShaderID(L);const pt=r.getRenderTarget(),Ot=r.state.buffers.depth.getReversed(),Xt=$.isInstancedMesh===!0,se=$.isBatchedMesh===!0,Se=!!L.map,St=!!L.matcap,Lt=!!X,B=!!L.aoMap,Qt=!!L.lightMap,At=!!L.bumpMap,qt=!!L.normalMap,Ut=!!L.displacementMap,re=!!L.emissiveMap,kt=!!L.metalnessMap,N=!!L.roughnessMap,A=L.anisotropy>0,at=L.clearcoat>0,ht=L.dispersion>0,Tt=L.iridescence>0,vt=L.sheen>0,Kt=L.transmission>0,Nt=A&&!!L.anisotropyMap,Wt=at&&!!L.clearcoatMap,ye=at&&!!L.clearcoatNormalMap,Rt=at&&!!L.clearcoatRoughnessMap,Yt=Tt&&!!L.iridescenceMap,ae=Tt&&!!L.iridescenceThicknessMap,ee=vt&&!!L.sheenColorMap,Gt=vt&&!!L.sheenRoughnessMap,ce=!!L.specularMap,me=!!L.specularColorMap,Fe=!!L.specularIntensityMap,q=Kt&&!!L.transmissionMap,Pt=Kt&&!!L.thicknessMap,ft=!!L.gradientMap,xt=!!L.alphaMap,zt=L.alphaTest>0,Ft=!!L.alphaHash,ue=!!L.extensions;let Je=ds;L.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Je=r.toneMapping);const mn={shaderID:yt,shaderType:L.type,shaderName:L.name,vertexShader:Mt,fragmentShader:K,defines:L.defines,customVertexShaderID:ot,customFragmentShaderID:mt,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:M,batching:se,batchingColor:se&&$._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&$.instanceColor!==null,instancingMorph:Xt&&$.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:pt===null?r.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:po,alphaToCoverage:!!L.alphaToCoverage,map:Se,matcap:St,envMap:Lt,envMapMode:Lt&&X.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:Qt,bumpMap:At,normalMap:qt,displacementMap:x&&Ut,emissiveMap:re,normalMapObjectSpace:qt&&L.normalMapType===JM,normalMapTangentSpace:qt&&L.normalMapType===Sx,metalnessMap:kt,roughnessMap:N,anisotropy:A,anisotropyMap:Nt,clearcoat:at,clearcoatMap:Wt,clearcoatNormalMap:ye,clearcoatRoughnessMap:Rt,dispersion:ht,iridescence:Tt,iridescenceMap:Yt,iridescenceThicknessMap:ae,sheen:vt,sheenColorMap:ee,sheenRoughnessMap:Gt,specularMap:ce,specularColorMap:me,specularIntensityMap:Fe,transmission:Kt,transmissionMap:q,thicknessMap:Pt,gradientMap:ft,opaque:L.transparent===!1&&L.blending===js&&L.alphaToCoverage===!1,alphaMap:xt,alphaTest:zt,alphaHash:Ft,combine:L.combine,mapUv:Se&&T(L.map.channel),aoMapUv:B&&T(L.aoMap.channel),lightMapUv:Qt&&T(L.lightMap.channel),bumpMapUv:At&&T(L.bumpMap.channel),normalMapUv:qt&&T(L.normalMap.channel),displacementMapUv:Ut&&T(L.displacementMap.channel),emissiveMapUv:re&&T(L.emissiveMap.channel),metalnessMapUv:kt&&T(L.metalnessMap.channel),roughnessMapUv:N&&T(L.roughnessMap.channel),anisotropyMapUv:Nt&&T(L.anisotropyMap.channel),clearcoatMapUv:Wt&&T(L.clearcoatMap.channel),clearcoatNormalMapUv:ye&&T(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&T(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&T(L.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&T(L.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&T(L.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&T(L.sheenRoughnessMap.channel),specularMapUv:ce&&T(L.specularMap.channel),specularColorMapUv:me&&T(L.specularColorMap.channel),specularIntensityMapUv:Fe&&T(L.specularIntensityMap.channel),transmissionMapUv:q&&T(L.transmissionMap.channel),thicknessMapUv:Pt&&T(L.thicknessMap.channel),alphaMapUv:xt&&T(L.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(qt||A),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!J.attributes.uv&&(Se||xt),fog:!!tt,useFog:L.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ot,skinning:$.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:it,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:L.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:Je,decodeVideoTexture:Se&&L.map.isVideoTexture===!0&&De.getTransfer(L.map.colorSpace)===Xe,decodeVideoTextureEmissive:re&&L.emissiveMap.isVideoTexture===!0&&De.getTransfer(L.emissiveMap.colorSpace)===Xe,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===qn,flipSided:L.side===Gn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ue&&L.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&L.extensions.multiDraw===!0||se)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return mn.vertexUv1s=m.has(1),mn.vertexUv2s=m.has(2),mn.vertexUv3s=m.has(3),m.clear(),mn}function _(L){const R=[];if(L.shaderID?R.push(L.shaderID):(R.push(L.customVertexShaderID),R.push(L.customFragmentShaderID)),L.defines!==void 0)for(const H in L.defines)R.push(H),R.push(L.defines[H]);return L.isRawShaderMaterial===!1&&(O(R,L),D(R,L),R.push(r.outputColorSpace)),R.push(L.customProgramCacheKey),R.join()}function O(L,R){L.push(R.precision),L.push(R.outputColorSpace),L.push(R.envMapMode),L.push(R.envMapCubeUVHeight),L.push(R.mapUv),L.push(R.alphaMapUv),L.push(R.lightMapUv),L.push(R.aoMapUv),L.push(R.bumpMapUv),L.push(R.normalMapUv),L.push(R.displacementMapUv),L.push(R.emissiveMapUv),L.push(R.metalnessMapUv),L.push(R.roughnessMapUv),L.push(R.anisotropyMapUv),L.push(R.clearcoatMapUv),L.push(R.clearcoatNormalMapUv),L.push(R.clearcoatRoughnessMapUv),L.push(R.iridescenceMapUv),L.push(R.iridescenceThicknessMapUv),L.push(R.sheenColorMapUv),L.push(R.sheenRoughnessMapUv),L.push(R.specularMapUv),L.push(R.specularColorMapUv),L.push(R.specularIntensityMapUv),L.push(R.transmissionMapUv),L.push(R.thicknessMapUv),L.push(R.combine),L.push(R.fogExp2),L.push(R.sizeAttenuation),L.push(R.morphTargetsCount),L.push(R.morphAttributeCount),L.push(R.numDirLights),L.push(R.numPointLights),L.push(R.numSpotLights),L.push(R.numSpotLightMaps),L.push(R.numHemiLights),L.push(R.numRectAreaLights),L.push(R.numDirLightShadows),L.push(R.numPointLightShadows),L.push(R.numSpotLightShadows),L.push(R.numSpotLightShadowsWithMaps),L.push(R.numLightProbes),L.push(R.shadowMapType),L.push(R.toneMapping),L.push(R.numClippingPlanes),L.push(R.numClipIntersection),L.push(R.depthPacking)}function D(L,R){h.disableAll(),R.supportsVertexTextures&&h.enable(0),R.instancing&&h.enable(1),R.instancingColor&&h.enable(2),R.instancingMorph&&h.enable(3),R.matcap&&h.enable(4),R.envMap&&h.enable(5),R.normalMapObjectSpace&&h.enable(6),R.normalMapTangentSpace&&h.enable(7),R.clearcoat&&h.enable(8),R.iridescence&&h.enable(9),R.alphaTest&&h.enable(10),R.vertexColors&&h.enable(11),R.vertexAlphas&&h.enable(12),R.vertexUv1s&&h.enable(13),R.vertexUv2s&&h.enable(14),R.vertexUv3s&&h.enable(15),R.vertexTangents&&h.enable(16),R.anisotropy&&h.enable(17),R.alphaHash&&h.enable(18),R.batching&&h.enable(19),R.dispersion&&h.enable(20),R.batchingColor&&h.enable(21),L.push(h.mask),h.disableAll(),R.fog&&h.enable(0),R.useFog&&h.enable(1),R.flatShading&&h.enable(2),R.logarithmicDepthBuffer&&h.enable(3),R.reverseDepthBuffer&&h.enable(4),R.skinning&&h.enable(5),R.morphTargets&&h.enable(6),R.morphNormals&&h.enable(7),R.morphColors&&h.enable(8),R.premultipliedAlpha&&h.enable(9),R.shadowMapEnabled&&h.enable(10),R.doubleSided&&h.enable(11),R.flipSided&&h.enable(12),R.useDepthPacking&&h.enable(13),R.dithering&&h.enable(14),R.transmission&&h.enable(15),R.sheen&&h.enable(16),R.opaque&&h.enable(17),R.pointsUvs&&h.enable(18),R.decodeVideoTexture&&h.enable(19),R.decodeVideoTextureEmissive&&h.enable(20),R.alphaToCoverage&&h.enable(21),L.push(h.mask)}function b(L){const R=E[L.type];let H;if(R){const rt=qi[R];H=k1.clone(rt.uniforms)}else H=L.uniforms;return H}function Z(L,R){let H;for(let rt=0,$=g.length;rt<$;rt++){const tt=g[rt];if(tt.cacheKey===R){H=tt,++H.usedTimes;break}}return H===void 0&&(H=new n2(r,R,L,c),g.push(H)),H}function F(L){if(--L.usedTimes===0){const R=g.indexOf(L);g[R]=g[g.length-1],g.pop(),L.destroy()}}function z(L){p.remove(L)}function V(){p.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:b,acquireProgram:Z,releaseProgram:F,releaseShaderCache:z,programs:g,dispose:V}}function o2(){let r=new WeakMap;function t(f){return r.has(f)}function n(f){let h=r.get(f);return h===void 0&&(h={},r.set(f,h)),h}function a(f){r.delete(f)}function o(f,h,p){r.get(f)[h]=p}function c(){r=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function l2(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function P_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function z_(){const r=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function f(v,x,M,E,T,y){let _=r[t];return _===void 0?(_={id:v.id,object:v,geometry:x,material:M,groupOrder:E,renderOrder:v.renderOrder,z:T,group:y},r[t]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=M,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=T,_.group=y),t++,_}function h(v,x,M,E,T,y){const _=f(v,x,M,E,T,y);M.transmission>0?a.push(_):M.transparent===!0?o.push(_):n.push(_)}function p(v,x,M,E,T,y){const _=f(v,x,M,E,T,y);M.transmission>0?a.unshift(_):M.transparent===!0?o.unshift(_):n.unshift(_)}function m(v,x){n.length>1&&n.sort(v||l2),a.length>1&&a.sort(x||P_),o.length>1&&o.sort(x||P_)}function g(){for(let v=t,x=r.length;v<x;v++){const M=r[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:h,unshift:p,finish:g,sort:m}}function c2(){let r=new WeakMap;function t(a,o){const c=r.get(a);let f;return c===void 0?(f=new z_,r.set(a,[f])):o>=c.length?(f=new z_,c.push(f)):f=c[o],f}function n(){r=new WeakMap}return{get:t,dispose:n}}function u2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new I,color:new he};break;case"SpotLight":n={position:new I,direction:new I,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new he,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new he,groundColor:new he};break;case"RectAreaLight":n={color:new he,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=n,n}}}function f2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}let h2=0;function d2(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function p2(r){const t=new u2,n=f2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new I);const o=new I,c=new Ze,f=new Ze;function h(m){let g=0,v=0,x=0;for(let L=0;L<9;L++)a.probe[L].set(0,0,0);let M=0,E=0,T=0,y=0,_=0,O=0,D=0,b=0,Z=0,F=0,z=0;m.sort(d2);for(let L=0,R=m.length;L<R;L++){const H=m[L],rt=H.color,$=H.intensity,tt=H.distance,J=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=rt.r*$,v+=rt.g*$,x+=rt.b*$;else if(H.isLightProbe){for(let U=0;U<9;U++)a.probe[U].addScaledVector(H.sh.coefficients[U],$);z++}else if(H.isDirectionalLight){const U=t.get(H);if(U.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const X=H.shadow,W=n.get(H);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,a.directionalShadow[M]=W,a.directionalShadowMap[M]=J,a.directionalShadowMatrix[M]=H.shadow.matrix,O++}a.directional[M]=U,M++}else if(H.isSpotLight){const U=t.get(H);U.position.setFromMatrixPosition(H.matrixWorld),U.color.copy(rt).multiplyScalar($),U.distance=tt,U.coneCos=Math.cos(H.angle),U.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),U.decay=H.decay,a.spot[T]=U;const X=H.shadow;if(H.map&&(a.spotLightMap[Z]=H.map,Z++,X.updateMatrices(H),H.castShadow&&F++),a.spotLightMatrix[T]=X.matrix,H.castShadow){const W=n.get(H);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,a.spotShadow[T]=W,a.spotShadowMap[T]=J,b++}T++}else if(H.isRectAreaLight){const U=t.get(H);U.color.copy(rt).multiplyScalar($),U.halfWidth.set(H.width*.5,0,0),U.halfHeight.set(0,H.height*.5,0),a.rectArea[y]=U,y++}else if(H.isPointLight){const U=t.get(H);if(U.color.copy(H.color).multiplyScalar(H.intensity),U.distance=H.distance,U.decay=H.decay,H.castShadow){const X=H.shadow,W=n.get(H);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,a.pointShadow[E]=W,a.pointShadowMap[E]=J,a.pointShadowMatrix[E]=H.shadow.matrix,D++}a.point[E]=U,E++}else if(H.isHemisphereLight){const U=t.get(H);U.skyColor.copy(H.color).multiplyScalar($),U.groundColor.copy(H.groundColor).multiplyScalar($),a.hemi[_]=U,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Ht.LTC_FLOAT_1,a.rectAreaLTC2=Ht.LTC_FLOAT_2):(a.rectAreaLTC1=Ht.LTC_HALF_1,a.rectAreaLTC2=Ht.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=x;const V=a.hash;(V.directionalLength!==M||V.pointLength!==E||V.spotLength!==T||V.rectAreaLength!==y||V.hemiLength!==_||V.numDirectionalShadows!==O||V.numPointShadows!==D||V.numSpotShadows!==b||V.numSpotMaps!==Z||V.numLightProbes!==z)&&(a.directional.length=M,a.spot.length=T,a.rectArea.length=y,a.point.length=E,a.hemi.length=_,a.directionalShadow.length=O,a.directionalShadowMap.length=O,a.pointShadow.length=D,a.pointShadowMap.length=D,a.spotShadow.length=b,a.spotShadowMap.length=b,a.directionalShadowMatrix.length=O,a.pointShadowMatrix.length=D,a.spotLightMatrix.length=b+Z-F,a.spotLightMap.length=Z,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=z,V.directionalLength=M,V.pointLength=E,V.spotLength=T,V.rectAreaLength=y,V.hemiLength=_,V.numDirectionalShadows=O,V.numPointShadows=D,V.numSpotShadows=b,V.numSpotMaps=Z,V.numLightProbes=z,a.version=h2++)}function p(m,g){let v=0,x=0,M=0,E=0,T=0;const y=g.matrixWorldInverse;for(let _=0,O=m.length;_<O;_++){const D=m[_];if(D.isDirectionalLight){const b=a.directional[v];b.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(y),v++}else if(D.isSpotLight){const b=a.spot[M];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(y),M++}else if(D.isRectAreaLight){const b=a.rectArea[E];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),f.identity(),c.copy(D.matrixWorld),c.premultiply(y),f.extractRotation(c),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),b.halfWidth.applyMatrix4(f),b.halfHeight.applyMatrix4(f),E++}else if(D.isPointLight){const b=a.point[x];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(y),x++}else if(D.isHemisphereLight){const b=a.hemi[T];b.direction.setFromMatrixPosition(D.matrixWorld),b.direction.transformDirection(y),T++}}}return{setup:h,setupView:p,state:a}}function B_(r){const t=new p2(r),n=[],a=[];function o(g){m.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function f(g){a.push(g)}function h(){t.setup(n)}function p(g){t.setupView(n,g)}const m={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:m,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:f}}function m2(r){let t=new WeakMap;function n(o,c=0){const f=t.get(o);let h;return f===void 0?(h=new B_(r),t.set(o,[h])):c>=f.length?(h=new B_(r),f.push(h)):h=f[c],h}function a(){t=new WeakMap}return{get:n,dispose:a}}class g2 extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=KM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class v2 extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y2(r,t,n){let a=new Hp;const o=new Dt,c=new Dt,f=new sn,h=new g2({depthPacking:QM}),p=new v2,m={},g=n.maxTextureSize,v={[ps]:Gn,[Gn]:ps,[qn]:qn},x=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:_2,fragmentShader:x2}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new Pn;E.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ie(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lx;let _=this.type;this.render=function(F,z,V){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const L=r.getRenderTarget(),R=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),rt=r.state;rt.setBlending(hs),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const $=_!==Ma&&this.type===Ma,tt=_===Ma&&this.type!==Ma;for(let J=0,U=F.length;J<U;J++){const X=F[J],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const yt=W.getFrameExtents();if(o.multiply(yt),c.copy(W.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/yt.x),o.x=c.x*yt.x,W.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/yt.y),o.y=c.y*yt.y,W.mapSize.y=c.y)),W.map===null||$===!0||tt===!0){const P=this.type!==Ma?{minFilter:Hi,magFilter:Hi}:{};W.map!==null&&W.map.dispose(),W.map=new Ks(o.x,o.y,P),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const bt=W.getViewportCount();for(let P=0;P<bt;P++){const it=W.getViewport(P);f.set(c.x*it.x,c.y*it.y,c.x*it.z,c.y*it.w),rt.viewport(f),W.updateMatrices(X,P),a=W.getFrustum(),b(z,V,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===Ma&&O(W,V),W.needsUpdate=!1}_=this.type,y.needsUpdate=!1,r.setRenderTarget(L,R,H)};function O(F,z){const V=t.update(T);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ks(o.x,o.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(z,null,V,x,T,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(z,null,V,M,T,null)}function D(F,z,V,L){let R=null;const H=V.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)R=H;else if(R=V.isPointLight===!0?p:h,r.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const rt=R.uuid,$=z.uuid;let tt=m[rt];tt===void 0&&(tt={},m[rt]=tt);let J=tt[$];J===void 0&&(J=R.clone(),tt[$]=J,z.addEventListener("dispose",Z)),R=J}if(R.visible=z.visible,R.wireframe=z.wireframe,L===Ma?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:v[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,V.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const rt=r.properties.get(R);rt.light=V}return R}function b(F,z,V,L,R){if(F.visible===!1)return;if(F.layers.test(z.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&R===Ma)&&(!F.frustumCulled||a.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,F.matrixWorld);const $=t.update(F),tt=F.material;if(Array.isArray(tt)){const J=$.groups;for(let U=0,X=J.length;U<X;U++){const W=J[U],yt=tt[W.materialIndex];if(yt&&yt.visible){const bt=D(F,yt,L,R);F.onBeforeShadow(r,F,z,V,$,bt,W),r.renderBufferDirect(V,null,$,bt,F,W),F.onAfterShadow(r,F,z,V,$,bt,W)}}}else if(tt.visible){const J=D(F,tt,L,R);F.onBeforeShadow(r,F,z,V,$,J,null),r.renderBufferDirect(V,null,$,J,F,null),F.onAfterShadow(r,F,z,V,$,J,null)}}const rt=F.children;for(let $=0,tt=rt.length;$<tt;$++)b(rt[$],z,V,L,R)}function Z(F){F.target.removeEventListener("dispose",Z);for(const V in m){const L=m[V],R=F.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}const S2={[Hd]:Gd,[Vd]:Wd,[kd]:qd,[oo]:Xd,[Gd]:Hd,[Wd]:Vd,[qd]:kd,[Xd]:oo};function M2(r,t){function n(){let q=!1;const Pt=new sn;let ft=null;const xt=new sn(0,0,0,0);return{setMask:function(zt){ft!==zt&&!q&&(r.colorMask(zt,zt,zt,zt),ft=zt)},setLocked:function(zt){q=zt},setClear:function(zt,Ft,ue,Je,mn){mn===!0&&(zt*=Je,Ft*=Je,ue*=Je),Pt.set(zt,Ft,ue,Je),xt.equals(Pt)===!1&&(r.clearColor(zt,Ft,ue,Je),xt.copy(Pt))},reset:function(){q=!1,ft=null,xt.set(-1,0,0,0)}}}function a(){let q=!1,Pt=!1,ft=null,xt=null,zt=null;return{setReversed:function(Ft){if(Pt!==Ft){const ue=t.get("EXT_clip_control");Pt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Je=zt;zt=null,this.setClear(Je)}Pt=Ft},getReversed:function(){return Pt},setTest:function(Ft){Ft?pt(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(Ft){ft!==Ft&&!q&&(r.depthMask(Ft),ft=Ft)},setFunc:function(Ft){if(Pt&&(Ft=S2[Ft]),xt!==Ft){switch(Ft){case Hd:r.depthFunc(r.NEVER);break;case Gd:r.depthFunc(r.ALWAYS);break;case Vd:r.depthFunc(r.LESS);break;case oo:r.depthFunc(r.LEQUAL);break;case kd:r.depthFunc(r.EQUAL);break;case Xd:r.depthFunc(r.GEQUAL);break;case Wd:r.depthFunc(r.GREATER);break;case qd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xt=Ft}},setLocked:function(Ft){q=Ft},setClear:function(Ft){zt!==Ft&&(Pt&&(Ft=1-Ft),r.clearDepth(Ft),zt=Ft)},reset:function(){q=!1,ft=null,xt=null,zt=null,Pt=!1}}}function o(){let q=!1,Pt=null,ft=null,xt=null,zt=null,Ft=null,ue=null,Je=null,mn=null;return{setTest:function(Ce){q||(Ce?pt(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(Ce){Pt!==Ce&&!q&&(r.stencilMask(Ce),Pt=Ce)},setFunc:function(Ce,An,Ri){(ft!==Ce||xt!==An||zt!==Ri)&&(r.stencilFunc(Ce,An,Ri),ft=Ce,xt=An,zt=Ri)},setOp:function(Ce,An,Ri){(Ft!==Ce||ue!==An||Je!==Ri)&&(r.stencilOp(Ce,An,Ri),Ft=Ce,ue=An,Je=Ri)},setLocked:function(Ce){q=Ce},setClear:function(Ce){mn!==Ce&&(r.clearStencil(Ce),mn=Ce)},reset:function(){q=!1,Pt=null,ft=null,xt=null,zt=null,Ft=null,ue=null,Je=null,mn=null}}}const c=new n,f=new a,h=new o,p=new WeakMap,m=new WeakMap;let g={},v={},x=new WeakMap,M=[],E=null,T=!1,y=null,_=null,O=null,D=null,b=null,Z=null,F=null,z=new he(0,0,0),V=0,L=!1,R=null,H=null,rt=null,$=null,tt=null;const J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,X=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=X>=2);let yt=null,bt={};const P=r.getParameter(r.SCISSOR_BOX),it=r.getParameter(r.VIEWPORT),Mt=new sn().fromArray(P),K=new sn().fromArray(it);function ot(q,Pt,ft,xt){const zt=new Uint8Array(4),Ft=r.createTexture();r.bindTexture(q,Ft),r.texParameteri(q,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(q,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<ft;ue++)q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?r.texImage3D(Pt,0,r.RGBA,1,1,xt,0,r.RGBA,r.UNSIGNED_BYTE,zt):r.texImage2D(Pt+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,zt);return Ft}const mt={};mt[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),mt[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),mt[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),h.setClear(0),pt(r.DEPTH_TEST),f.setFunc(oo),At(!1),qt(Vv),pt(r.CULL_FACE),B(hs);function pt(q){g[q]!==!0&&(r.enable(q),g[q]=!0)}function Ot(q){g[q]!==!1&&(r.disable(q),g[q]=!1)}function Xt(q,Pt){return v[q]!==Pt?(r.bindFramebuffer(q,Pt),v[q]=Pt,q===r.DRAW_FRAMEBUFFER&&(v[r.FRAMEBUFFER]=Pt),q===r.FRAMEBUFFER&&(v[r.DRAW_FRAMEBUFFER]=Pt),!0):!1}function se(q,Pt){let ft=M,xt=!1;if(q){ft=x.get(Pt),ft===void 0&&(ft=[],x.set(Pt,ft));const zt=q.textures;if(ft.length!==zt.length||ft[0]!==r.COLOR_ATTACHMENT0){for(let Ft=0,ue=zt.length;Ft<ue;Ft++)ft[Ft]=r.COLOR_ATTACHMENT0+Ft;ft.length=zt.length,xt=!0}}else ft[0]!==r.BACK&&(ft[0]=r.BACK,xt=!0);xt&&r.drawBuffers(ft)}function Se(q){return E!==q?(r.useProgram(q),E=q,!0):!1}const St={[Vs]:r.FUNC_ADD,[EM]:r.FUNC_SUBTRACT,[TM]:r.FUNC_REVERSE_SUBTRACT};St[bM]=r.MIN,St[AM]=r.MAX;const Lt={[wM]:r.ZERO,[RM]:r.ONE,[CM]:r.SRC_COLOR,[Id]:r.SRC_ALPHA,[PM]:r.SRC_ALPHA_SATURATE,[NM]:r.DST_COLOR,[LM]:r.DST_ALPHA,[DM]:r.ONE_MINUS_SRC_COLOR,[Fd]:r.ONE_MINUS_SRC_ALPHA,[OM]:r.ONE_MINUS_DST_COLOR,[UM]:r.ONE_MINUS_DST_ALPHA,[zM]:r.CONSTANT_COLOR,[BM]:r.ONE_MINUS_CONSTANT_COLOR,[IM]:r.CONSTANT_ALPHA,[FM]:r.ONE_MINUS_CONSTANT_ALPHA};function B(q,Pt,ft,xt,zt,Ft,ue,Je,mn,Ce){if(q===hs){T===!0&&(Ot(r.BLEND),T=!1);return}if(T===!1&&(pt(r.BLEND),T=!0),q!==MM){if(q!==y||Ce!==L){if((_!==Vs||b!==Vs)&&(r.blendEquation(r.FUNC_ADD),_=Vs,b=Vs),Ce)switch(q){case js:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ro:r.blendFunc(r.ONE,r.ONE);break;case kv:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xv:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case js:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ro:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case kv:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xv:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}O=null,D=null,Z=null,F=null,z.set(0,0,0),V=0,y=q,L=Ce}return}zt=zt||Pt,Ft=Ft||ft,ue=ue||xt,(Pt!==_||zt!==b)&&(r.blendEquationSeparate(St[Pt],St[zt]),_=Pt,b=zt),(ft!==O||xt!==D||Ft!==Z||ue!==F)&&(r.blendFuncSeparate(Lt[ft],Lt[xt],Lt[Ft],Lt[ue]),O=ft,D=xt,Z=Ft,F=ue),(Je.equals(z)===!1||mn!==V)&&(r.blendColor(Je.r,Je.g,Je.b,mn),z.copy(Je),V=mn),y=q,L=!1}function Qt(q,Pt){q.side===qn?Ot(r.CULL_FACE):pt(r.CULL_FACE);let ft=q.side===Gn;Pt&&(ft=!ft),At(ft),q.blending===js&&q.transparent===!1?B(hs):B(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),f.setFunc(q.depthFunc),f.setTest(q.depthTest),f.setMask(q.depthWrite),c.setMask(q.colorWrite);const xt=q.stencilWrite;h.setTest(xt),xt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),re(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?pt(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function At(q){R!==q&&(q?r.frontFace(r.CW):r.frontFace(r.CCW),R=q)}function qt(q){q!==xM?(pt(r.CULL_FACE),q!==H&&(q===Vv?r.cullFace(r.BACK):q===yM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),H=q}function Ut(q){q!==rt&&(U&&r.lineWidth(q),rt=q)}function re(q,Pt,ft){q?(pt(r.POLYGON_OFFSET_FILL),($!==Pt||tt!==ft)&&(r.polygonOffset(Pt,ft),$=Pt,tt=ft)):Ot(r.POLYGON_OFFSET_FILL)}function kt(q){q?pt(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function N(q){q===void 0&&(q=r.TEXTURE0+J-1),yt!==q&&(r.activeTexture(q),yt=q)}function A(q,Pt,ft){ft===void 0&&(yt===null?ft=r.TEXTURE0+J-1:ft=yt);let xt=bt[ft];xt===void 0&&(xt={type:void 0,texture:void 0},bt[ft]=xt),(xt.type!==q||xt.texture!==Pt)&&(yt!==ft&&(r.activeTexture(ft),yt=ft),r.bindTexture(q,Pt||mt[q]),xt.type=q,xt.texture=Pt)}function at(){const q=bt[yt];q!==void 0&&q.type!==void 0&&(r.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ht(){try{r.compressedTexImage2D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{r.texSubImage2D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Kt(){try{r.texSubImage3D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Wt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{r.texStorage2D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Rt(){try{r.texStorage3D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Yt(){try{r.texImage2D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(){try{r.texImage3D.apply(r,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(q){Mt.equals(q)===!1&&(r.scissor(q.x,q.y,q.z,q.w),Mt.copy(q))}function Gt(q){K.equals(q)===!1&&(r.viewport(q.x,q.y,q.z,q.w),K.copy(q))}function ce(q,Pt){let ft=m.get(Pt);ft===void 0&&(ft=new WeakMap,m.set(Pt,ft));let xt=ft.get(q);xt===void 0&&(xt=r.getUniformBlockIndex(Pt,q.name),ft.set(q,xt))}function me(q,Pt){const xt=m.get(Pt).get(q);p.get(Pt)!==xt&&(r.uniformBlockBinding(Pt,xt,q.__bindingPointIndex),p.set(Pt,xt))}function Fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),f.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},yt=null,bt={},v={},x=new WeakMap,M=[],E=null,T=!1,y=null,_=null,O=null,D=null,b=null,Z=null,F=null,z=new he(0,0,0),V=0,L=!1,R=null,H=null,rt=null,$=null,tt=null,Mt.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),c.reset(),f.reset(),h.reset()}return{buffers:{color:c,depth:f,stencil:h},enable:pt,disable:Ot,bindFramebuffer:Xt,drawBuffers:se,useProgram:Se,setBlending:B,setMaterial:Qt,setFlipSided:At,setCullFace:qt,setLineWidth:Ut,setPolygonOffset:re,setScissorTest:kt,activeTexture:N,bindTexture:A,unbindTexture:at,compressedTexImage2D:ht,compressedTexImage3D:Tt,texImage2D:Yt,texImage3D:ae,updateUBOMapping:ce,uniformBlockBinding:me,texStorage2D:ye,texStorage3D:Rt,texSubImage2D:vt,texSubImage3D:Kt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Wt,scissor:ee,viewport:Gt,reset:Fe}}function I_(r,t,n,a){const o=E2(a);switch(n){case px:return r*t;case gx:return r*t;case vx:return r*t*2;case _x:return r*t/o.components*o.byteLength;case Pp:return r*t/o.components*o.byteLength;case xx:return r*t*2/o.components*o.byteLength;case zp:return r*t*2/o.components*o.byteLength;case mx:return r*t*3/o.components*o.byteLength;case Fi:return r*t*4/o.components*o.byteLength;case Bp:return r*t*4/o.components*o.byteLength;case bu:case Au:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wu:case Ru:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qd:case $d:return Math.max(r,16)*Math.max(t,8)/4;case Kd:case Jd:return Math.max(r,8)*Math.max(t,8)/2;case tp:case ep:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case np:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ip:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ap:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case sp:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case rp:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case op:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case lp:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case cp:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case up:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case fp:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case hp:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case dp:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case pp:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case mp:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case gp:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Cu:case vp:case _p:return Math.ceil(r/4)*Math.ceil(t/4)*16;case yx:case xp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case yp:case Sp:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function E2(r){switch(r){case Ra:case fx:return{byteLength:1,components:1};case Al:case hx:case Ll:return{byteLength:2,components:1};case Np:case Op:return{byteLength:2,components:4};case Zs:case Up:case ba:return{byteLength:4,components:1};case dx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function T2(r,t,n,a,o,c,f){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Dt,g=new WeakMap;let v;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,A){return M?new OffscreenCanvas(N,A):Nu("canvas")}function T(N,A,at){let ht=1;const Tt=kt(N);if((Tt.width>at||Tt.height>at)&&(ht=at/Math.max(Tt.width,Tt.height)),ht<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const vt=Math.floor(ht*Tt.width),Kt=Math.floor(ht*Tt.height);v===void 0&&(v=E(vt,Kt));const Nt=A?E(vt,Kt):v;return Nt.width=vt,Nt.height=Kt,Nt.getContext("2d").drawImage(N,0,0,vt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+vt+"x"+Kt+")."),Nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),N;return N}function y(N){return N.generateMipmaps}function _(N){r.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function D(N,A,at,ht,Tt=!1){if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let vt=A;if(A===r.RED&&(at===r.FLOAT&&(vt=r.R32F),at===r.HALF_FLOAT&&(vt=r.R16F),at===r.UNSIGNED_BYTE&&(vt=r.R8)),A===r.RED_INTEGER&&(at===r.UNSIGNED_BYTE&&(vt=r.R8UI),at===r.UNSIGNED_SHORT&&(vt=r.R16UI),at===r.UNSIGNED_INT&&(vt=r.R32UI),at===r.BYTE&&(vt=r.R8I),at===r.SHORT&&(vt=r.R16I),at===r.INT&&(vt=r.R32I)),A===r.RG&&(at===r.FLOAT&&(vt=r.RG32F),at===r.HALF_FLOAT&&(vt=r.RG16F),at===r.UNSIGNED_BYTE&&(vt=r.RG8)),A===r.RG_INTEGER&&(at===r.UNSIGNED_BYTE&&(vt=r.RG8UI),at===r.UNSIGNED_SHORT&&(vt=r.RG16UI),at===r.UNSIGNED_INT&&(vt=r.RG32UI),at===r.BYTE&&(vt=r.RG8I),at===r.SHORT&&(vt=r.RG16I),at===r.INT&&(vt=r.RG32I)),A===r.RGB_INTEGER&&(at===r.UNSIGNED_BYTE&&(vt=r.RGB8UI),at===r.UNSIGNED_SHORT&&(vt=r.RGB16UI),at===r.UNSIGNED_INT&&(vt=r.RGB32UI),at===r.BYTE&&(vt=r.RGB8I),at===r.SHORT&&(vt=r.RGB16I),at===r.INT&&(vt=r.RGB32I)),A===r.RGBA_INTEGER&&(at===r.UNSIGNED_BYTE&&(vt=r.RGBA8UI),at===r.UNSIGNED_SHORT&&(vt=r.RGBA16UI),at===r.UNSIGNED_INT&&(vt=r.RGBA32UI),at===r.BYTE&&(vt=r.RGBA8I),at===r.SHORT&&(vt=r.RGBA16I),at===r.INT&&(vt=r.RGBA32I)),A===r.RGB&&at===r.UNSIGNED_INT_5_9_9_9_REV&&(vt=r.RGB9_E5),A===r.RGBA){const Kt=Tt?Iu:De.getTransfer(ht);at===r.FLOAT&&(vt=r.RGBA32F),at===r.HALF_FLOAT&&(vt=r.RGBA16F),at===r.UNSIGNED_BYTE&&(vt=Kt===Xe?r.SRGB8_ALPHA8:r.RGBA8),at===r.UNSIGNED_SHORT_4_4_4_4&&(vt=r.RGBA4),at===r.UNSIGNED_SHORT_5_5_5_1&&(vt=r.RGB5_A1)}return(vt===r.R16F||vt===r.R32F||vt===r.RG16F||vt===r.RG32F||vt===r.RGBA16F||vt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function b(N,A){let at;return N?A===null||A===Zs||A===uo?at=r.DEPTH24_STENCIL8:A===ba?at=r.DEPTH32F_STENCIL8:A===Al&&(at=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zs||A===uo?at=r.DEPTH_COMPONENT24:A===ba?at=r.DEPTH_COMPONENT32F:A===Al&&(at=r.DEPTH_COMPONENT16),at}function Z(N,A){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hi&&N.minFilter!==Yi?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function F(N){const A=N.target;A.removeEventListener("dispose",F),V(A),A.isVideoTexture&&g.delete(A)}function z(N){const A=N.target;A.removeEventListener("dispose",z),R(A)}function V(N){const A=a.get(N);if(A.__webglInit===void 0)return;const at=N.source,ht=x.get(at);if(ht){const Tt=ht[A.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&L(N),Object.keys(ht).length===0&&x.delete(at)}a.remove(N)}function L(N){const A=a.get(N);r.deleteTexture(A.__webglTexture);const at=N.source,ht=x.get(at);delete ht[A.__cacheKey],f.memory.textures--}function R(N){const A=a.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),a.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let Tt=0;Tt<A.__webglFramebuffer[ht].length;Tt++)r.deleteFramebuffer(A.__webglFramebuffer[ht][Tt]);else r.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)r.deleteFramebuffer(A.__webglFramebuffer[ht]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=N.textures;for(let ht=0,Tt=at.length;ht<Tt;ht++){const vt=a.get(at[ht]);vt.__webglTexture&&(r.deleteTexture(vt.__webglTexture),f.memory.textures--),a.remove(at[ht])}a.remove(N)}let H=0;function rt(){H=0}function $(){const N=H;return N>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),H+=1,N}function tt(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function J(N,A){const at=a.get(N);if(N.isVideoTexture&&Ut(N),N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){const ht=N.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(at,N,A);return}}n.bindTexture(r.TEXTURE_2D,at.__webglTexture,r.TEXTURE0+A)}function U(N,A){const at=a.get(N);if(N.version>0&&at.__version!==N.version){K(at,N,A);return}n.bindTexture(r.TEXTURE_2D_ARRAY,at.__webglTexture,r.TEXTURE0+A)}function X(N,A){const at=a.get(N);if(N.version>0&&at.__version!==N.version){K(at,N,A);return}n.bindTexture(r.TEXTURE_3D,at.__webglTexture,r.TEXTURE0+A)}function W(N,A){const at=a.get(N);if(N.version>0&&at.__version!==N.version){ot(at,N,A);return}n.bindTexture(r.TEXTURE_CUBE_MAP,at.__webglTexture,r.TEXTURE0+A)}const yt={[Lu]:r.REPEAT,[Ws]:r.CLAMP_TO_EDGE,[Zd]:r.MIRRORED_REPEAT},bt={[Hi]:r.NEAREST,[ZM]:r.NEAREST_MIPMAP_NEAREST,[Xc]:r.NEAREST_MIPMAP_LINEAR,[Yi]:r.LINEAR,[nd]:r.LINEAR_MIPMAP_NEAREST,[qs]:r.LINEAR_MIPMAP_LINEAR},P={[$M]:r.NEVER,[s1]:r.ALWAYS,[t1]:r.LESS,[Mx]:r.LEQUAL,[e1]:r.EQUAL,[a1]:r.GEQUAL,[n1]:r.GREATER,[i1]:r.NOTEQUAL};function it(N,A){if(A.type===ba&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Yi||A.magFilter===nd||A.magFilter===Xc||A.magFilter===qs||A.minFilter===Yi||A.minFilter===nd||A.minFilter===Xc||A.minFilter===qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,yt[A.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,yt[A.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,yt[A.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,bt[A.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,bt[A.minFilter]),A.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,P[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Hi||A.minFilter!==Xc&&A.minFilter!==qs||A.type===ba&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||a.get(A).__currentAnisotropy){const at=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),a.get(A).__currentAnisotropy=A.anisotropy}}}function Mt(N,A){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",F));const ht=A.source;let Tt=x.get(ht);Tt===void 0&&(Tt={},x.set(ht,Tt));const vt=tt(A);if(vt!==N.__cacheKey){Tt[vt]===void 0&&(Tt[vt]={texture:r.createTexture(),usedTimes:0},f.memory.textures++,at=!0),Tt[vt].usedTimes++;const Kt=Tt[N.__cacheKey];Kt!==void 0&&(Tt[N.__cacheKey].usedTimes--,Kt.usedTimes===0&&L(A)),N.__cacheKey=vt,N.__webglTexture=Tt[vt].texture}return at}function K(N,A,at){let ht=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=r.TEXTURE_3D);const Tt=Mt(N,A),vt=A.source;n.bindTexture(ht,N.__webglTexture,r.TEXTURE0+at);const Kt=a.get(vt);if(vt.version!==Kt.__version||Tt===!0){n.activeTexture(r.TEXTURE0+at);const Nt=De.getPrimaries(De.workingColorSpace),Wt=A.colorSpace===fs?null:De.getPrimaries(A.colorSpace),ye=A.colorSpace===fs||Nt===Wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Rt=T(A.image,!1,o.maxTextureSize);Rt=re(A,Rt);const Yt=c.convert(A.format,A.colorSpace),ae=c.convert(A.type);let ee=D(A.internalFormat,Yt,ae,A.colorSpace,A.isVideoTexture);it(ht,A);let Gt;const ce=A.mipmaps,me=A.isVideoTexture!==!0,Fe=Kt.__version===void 0||Tt===!0,q=vt.dataReady,Pt=Z(A,Rt);if(A.isDepthTexture)ee=b(A.format===fo,A.type),Fe&&(me?n.texStorage2D(r.TEXTURE_2D,1,ee,Rt.width,Rt.height):n.texImage2D(r.TEXTURE_2D,0,ee,Rt.width,Rt.height,0,Yt,ae,null));else if(A.isDataTexture)if(ce.length>0){me&&Fe&&n.texStorage2D(r.TEXTURE_2D,Pt,ee,ce[0].width,ce[0].height);for(let ft=0,xt=ce.length;ft<xt;ft++)Gt=ce[ft],me?q&&n.texSubImage2D(r.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Yt,ae,Gt.data):n.texImage2D(r.TEXTURE_2D,ft,ee,Gt.width,Gt.height,0,Yt,ae,Gt.data);A.generateMipmaps=!1}else me?(Fe&&n.texStorage2D(r.TEXTURE_2D,Pt,ee,Rt.width,Rt.height),q&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Yt,ae,Rt.data)):n.texImage2D(r.TEXTURE_2D,0,ee,Rt.width,Rt.height,0,Yt,ae,Rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){me&&Fe&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Pt,ee,ce[0].width,ce[0].height,Rt.depth);for(let ft=0,xt=ce.length;ft<xt;ft++)if(Gt=ce[ft],A.format!==Fi)if(Yt!==null)if(me){if(q)if(A.layerUpdates.size>0){const zt=I_(Gt.width,Gt.height,A.format,A.type);for(const Ft of A.layerUpdates){const ue=Gt.data.subarray(Ft*zt/Gt.data.BYTES_PER_ELEMENT,(Ft+1)*zt/Gt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,Ft,Gt.width,Gt.height,1,Yt,ue)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Rt.depth,Yt,Gt.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ft,ee,Gt.width,Gt.height,Rt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?q&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Rt.depth,Yt,ae,Gt.data):n.texImage3D(r.TEXTURE_2D_ARRAY,ft,ee,Gt.width,Gt.height,Rt.depth,0,Yt,ae,Gt.data)}else{me&&Fe&&n.texStorage2D(r.TEXTURE_2D,Pt,ee,ce[0].width,ce[0].height);for(let ft=0,xt=ce.length;ft<xt;ft++)Gt=ce[ft],A.format!==Fi?Yt!==null?me?q&&n.compressedTexSubImage2D(r.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Yt,Gt.data):n.compressedTexImage2D(r.TEXTURE_2D,ft,ee,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?q&&n.texSubImage2D(r.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Yt,ae,Gt.data):n.texImage2D(r.TEXTURE_2D,ft,ee,Gt.width,Gt.height,0,Yt,ae,Gt.data)}else if(A.isDataArrayTexture)if(me){if(Fe&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Pt,ee,Rt.width,Rt.height,Rt.depth),q)if(A.layerUpdates.size>0){const ft=I_(Rt.width,Rt.height,A.format,A.type);for(const xt of A.layerUpdates){const zt=Rt.data.subarray(xt*ft/Rt.data.BYTES_PER_ELEMENT,(xt+1)*ft/Rt.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,xt,Rt.width,Rt.height,1,Yt,ae,zt)}A.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,Yt,ae,Rt.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,Rt.width,Rt.height,Rt.depth,0,Yt,ae,Rt.data);else if(A.isData3DTexture)me?(Fe&&n.texStorage3D(r.TEXTURE_3D,Pt,ee,Rt.width,Rt.height,Rt.depth),q&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,Yt,ae,Rt.data)):n.texImage3D(r.TEXTURE_3D,0,ee,Rt.width,Rt.height,Rt.depth,0,Yt,ae,Rt.data);else if(A.isFramebufferTexture){if(Fe)if(me)n.texStorage2D(r.TEXTURE_2D,Pt,ee,Rt.width,Rt.height);else{let ft=Rt.width,xt=Rt.height;for(let zt=0;zt<Pt;zt++)n.texImage2D(r.TEXTURE_2D,zt,ee,ft,xt,0,Yt,ae,null),ft>>=1,xt>>=1}}else if(ce.length>0){if(me&&Fe){const ft=kt(ce[0]);n.texStorage2D(r.TEXTURE_2D,Pt,ee,ft.width,ft.height)}for(let ft=0,xt=ce.length;ft<xt;ft++)Gt=ce[ft],me?q&&n.texSubImage2D(r.TEXTURE_2D,ft,0,0,Yt,ae,Gt):n.texImage2D(r.TEXTURE_2D,ft,ee,Yt,ae,Gt);A.generateMipmaps=!1}else if(me){if(Fe){const ft=kt(Rt);n.texStorage2D(r.TEXTURE_2D,Pt,ee,ft.width,ft.height)}q&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,Yt,ae,Rt)}else n.texImage2D(r.TEXTURE_2D,0,ee,Yt,ae,Rt);y(A)&&_(ht),Kt.__version=vt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ot(N,A,at){if(A.image.length!==6)return;const ht=Mt(N,A),Tt=A.source;n.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+at);const vt=a.get(Tt);if(Tt.version!==vt.__version||ht===!0){n.activeTexture(r.TEXTURE0+at);const Kt=De.getPrimaries(De.workingColorSpace),Nt=A.colorSpace===fs?null:De.getPrimaries(A.colorSpace),Wt=A.colorSpace===fs||Kt===Nt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Rt=A.image[0]&&A.image[0].isDataTexture,Yt=[];for(let xt=0;xt<6;xt++)!ye&&!Rt?Yt[xt]=T(A.image[xt],!0,o.maxCubemapSize):Yt[xt]=Rt?A.image[xt].image:A.image[xt],Yt[xt]=re(A,Yt[xt]);const ae=Yt[0],ee=c.convert(A.format,A.colorSpace),Gt=c.convert(A.type),ce=D(A.internalFormat,ee,Gt,A.colorSpace),me=A.isVideoTexture!==!0,Fe=vt.__version===void 0||ht===!0,q=Tt.dataReady;let Pt=Z(A,ae);it(r.TEXTURE_CUBE_MAP,A);let ft;if(ye){me&&Fe&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Pt,ce,ae.width,ae.height);for(let xt=0;xt<6;xt++){ft=Yt[xt].mipmaps;for(let zt=0;zt<ft.length;zt++){const Ft=ft[zt];A.format!==Fi?ee!==null?me?q&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Ft.width,Ft.height,ee,Ft.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ce,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?q&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Ft.width,Ft.height,ee,Gt,Ft.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,ce,Ft.width,Ft.height,0,ee,Gt,Ft.data)}}}else{if(ft=A.mipmaps,me&&Fe){ft.length>0&&Pt++;const xt=kt(Yt[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Pt,ce,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Rt){me?q&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Yt[xt].width,Yt[xt].height,ee,Gt,Yt[xt].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ce,Yt[xt].width,Yt[xt].height,0,ee,Gt,Yt[xt].data);for(let zt=0;zt<ft.length;zt++){const ue=ft[zt].image[xt].image;me?q&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,ue.width,ue.height,ee,Gt,ue.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ce,ue.width,ue.height,0,ee,Gt,ue.data)}}else{me?q&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ee,Gt,Yt[xt]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ce,ee,Gt,Yt[xt]);for(let zt=0;zt<ft.length;zt++){const Ft=ft[zt];me?q&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,ee,Gt,Ft.image[xt]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,ce,ee,Gt,Ft.image[xt])}}}y(A)&&_(r.TEXTURE_CUBE_MAP),vt.__version=Tt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function mt(N,A,at,ht,Tt,vt){const Kt=c.convert(at.format,at.colorSpace),Nt=c.convert(at.type),Wt=D(at.internalFormat,Kt,Nt,at.colorSpace),ye=a.get(A),Rt=a.get(at);if(Rt.__renderTarget=A,!ye.__hasExternalTextures){const Yt=Math.max(1,A.width>>vt),ae=Math.max(1,A.height>>vt);Tt===r.TEXTURE_3D||Tt===r.TEXTURE_2D_ARRAY?n.texImage3D(Tt,vt,Wt,Yt,ae,A.depth,0,Kt,Nt,null):n.texImage2D(Tt,vt,Wt,Yt,ae,0,Kt,Nt,null)}n.bindFramebuffer(r.FRAMEBUFFER,N),qt(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,Tt,Rt.__webglTexture,0,At(A)):(Tt===r.TEXTURE_2D||Tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,Tt,Rt.__webglTexture,vt),n.bindFramebuffer(r.FRAMEBUFFER,null)}function pt(N,A,at){if(r.bindRenderbuffer(r.RENDERBUFFER,N),A.depthBuffer){const ht=A.depthTexture,Tt=ht&&ht.isDepthTexture?ht.type:null,vt=b(A.stencilBuffer,Tt),Kt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Nt=At(A);qt(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Nt,vt,A.width,A.height):at?r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,vt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,vt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Kt,r.RENDERBUFFER,N)}else{const ht=A.textures;for(let Tt=0;Tt<ht.length;Tt++){const vt=ht[Tt],Kt=c.convert(vt.format,vt.colorSpace),Nt=c.convert(vt.type),Wt=D(vt.internalFormat,Kt,Nt,vt.colorSpace),ye=At(A);at&&qt(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ye,Wt,A.width,A.height):qt(A)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ye,Wt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Wt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ot(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=a.get(A.depthTexture);ht.__renderTarget=A,(!ht.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),J(A.depthTexture,0);const Tt=ht.__webglTexture,vt=At(A);if(A.depthTexture.format===io)qt(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Tt,0,vt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Tt,0);else if(A.depthTexture.format===fo)qt(A)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Tt,0,vt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function Xt(N){const A=a.get(N),at=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const ht=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){const Tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",Tt)};ht.addEventListener("dispose",Tt),A.__depthDisposeCallback=Tt}A.__boundDepthTexture=ht}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Ot(A.__webglFramebuffer,N)}else if(at){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(n.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=r.createRenderbuffer(),pt(A.__webglDepthbuffer[ht],N,!1);else{const Tt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,vt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,vt)}}else if(n.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),pt(A.__webglDepthbuffer,N,!1);else{const ht=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,Tt)}n.bindFramebuffer(r.FRAMEBUFFER,null)}function se(N,A,at){const ht=a.get(N);A!==void 0&&mt(ht.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),at!==void 0&&Xt(N)}function Se(N){const A=N.texture,at=a.get(N),ht=a.get(A);N.addEventListener("dispose",z);const Tt=N.textures,vt=N.isWebGLCubeRenderTarget===!0,Kt=Tt.length>1;if(Kt||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=A.version,f.memory.textures++),vt){at.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Nt]=[];for(let Wt=0;Wt<A.mipmaps.length;Wt++)at.__webglFramebuffer[Nt][Wt]=r.createFramebuffer()}else at.__webglFramebuffer[Nt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)at.__webglFramebuffer[Nt]=r.createFramebuffer()}else at.__webglFramebuffer=r.createFramebuffer();if(Kt)for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++){const ye=a.get(Tt[Nt]);ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture(),f.memory.textures++)}if(N.samples>0&&qt(N)===!1){at.__webglMultisampledFramebuffer=r.createFramebuffer(),at.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Nt=0;Nt<Tt.length;Nt++){const Wt=Tt[Nt];at.__webglColorRenderbuffer[Nt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,at.__webglColorRenderbuffer[Nt]);const ye=c.convert(Wt.format,Wt.colorSpace),Rt=c.convert(Wt.type),Yt=D(Wt.internalFormat,ye,Rt,Wt.colorSpace,N.isXRRenderTarget===!0),ae=At(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,Yt,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,at.__webglColorRenderbuffer[Nt])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=r.createRenderbuffer(),pt(at.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(vt){n.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),it(r.TEXTURE_CUBE_MAP,A);for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)mt(at.__webglFramebuffer[Nt][Wt],N,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Wt);else mt(at.__webglFramebuffer[Nt],N,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(A)&&_(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Kt){for(let Nt=0,Wt=Tt.length;Nt<Wt;Nt++){const ye=Tt[Nt],Rt=a.get(ye);n.bindTexture(r.TEXTURE_2D,Rt.__webglTexture),it(r.TEXTURE_2D,ye),mt(at.__webglFramebuffer,N,ye,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,0),y(ye)&&_(r.TEXTURE_2D)}n.unbindTexture()}else{let Nt=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Nt=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Nt,ht.__webglTexture),it(Nt,A),A.mipmaps&&A.mipmaps.length>0)for(let Wt=0;Wt<A.mipmaps.length;Wt++)mt(at.__webglFramebuffer[Wt],N,A,r.COLOR_ATTACHMENT0,Nt,Wt);else mt(at.__webglFramebuffer,N,A,r.COLOR_ATTACHMENT0,Nt,0);y(A)&&_(Nt),n.unbindTexture()}N.depthBuffer&&Xt(N)}function St(N){const A=N.textures;for(let at=0,ht=A.length;at<ht;at++){const Tt=A[at];if(y(Tt)){const vt=O(N),Kt=a.get(Tt).__webglTexture;n.bindTexture(vt,Kt),_(vt),n.unbindTexture()}}}const Lt=[],B=[];function Qt(N){if(N.samples>0){if(qt(N)===!1){const A=N.textures,at=N.width,ht=N.height;let Tt=r.COLOR_BUFFER_BIT;const vt=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Kt=a.get(N),Nt=A.length>1;if(Nt)for(let Wt=0;Wt<A.length;Wt++)n.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Wt,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Wt,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Wt=0;Wt<A.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Tt|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Tt|=r.STENCIL_BUFFER_BIT)),Nt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Kt.__webglColorRenderbuffer[Wt]);const ye=a.get(A[Wt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ye,0)}r.blitFramebuffer(0,0,at,ht,0,0,at,ht,Tt,r.NEAREST),p===!0&&(Lt.length=0,B.length=0,Lt.push(r.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Lt.push(vt),B.push(vt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,B)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Lt))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Nt)for(let Wt=0;Wt<A.length;Wt++){n.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Wt,r.RENDERBUFFER,Kt.__webglColorRenderbuffer[Wt]);const ye=a.get(A[Wt]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Wt,r.TEXTURE_2D,ye,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const A=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function At(N){return Math.min(o.maxSamples,N.samples)}function qt(N){const A=a.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(N){const A=f.render.frame;g.get(N)!==A&&(g.set(N,A),N.update())}function re(N,A){const at=N.colorSpace,ht=N.format,Tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==po&&at!==fs&&(De.getTransfer(at)===Xe?(ht!==Fi||Tt!==Ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=$,this.resetTextureUnits=rt,this.setTexture2D=J,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=se,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=qt}function b2(r,t){function n(a,o=fs){let c;const f=De.getTransfer(o);if(a===Ra)return r.UNSIGNED_BYTE;if(a===Np)return r.UNSIGNED_SHORT_4_4_4_4;if(a===Op)return r.UNSIGNED_SHORT_5_5_5_1;if(a===dx)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===fx)return r.BYTE;if(a===hx)return r.SHORT;if(a===Al)return r.UNSIGNED_SHORT;if(a===Up)return r.INT;if(a===Zs)return r.UNSIGNED_INT;if(a===ba)return r.FLOAT;if(a===Ll)return r.HALF_FLOAT;if(a===px)return r.ALPHA;if(a===mx)return r.RGB;if(a===Fi)return r.RGBA;if(a===gx)return r.LUMINANCE;if(a===vx)return r.LUMINANCE_ALPHA;if(a===io)return r.DEPTH_COMPONENT;if(a===fo)return r.DEPTH_STENCIL;if(a===_x)return r.RED;if(a===Pp)return r.RED_INTEGER;if(a===xx)return r.RG;if(a===zp)return r.RG_INTEGER;if(a===Bp)return r.RGBA_INTEGER;if(a===bu||a===Au||a===wu||a===Ru)if(f===Xe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===bu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Au)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===wu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Ru)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===bu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Au)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===wu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Ru)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Kd||a===Qd||a===Jd||a===$d)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Kd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Qd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Jd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===$d)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===tp||a===ep||a===np)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===tp||a===ep)return f===Xe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===np)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===ip||a===ap||a===sp||a===rp||a===op||a===lp||a===cp||a===up||a===fp||a===hp||a===dp||a===pp||a===mp||a===gp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===ip)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===ap)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===sp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===rp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===op)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===lp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===cp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===up)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===fp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===hp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===dp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===pp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===mp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===gp)return f===Xe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Cu||a===vp||a===_p)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===Cu)return f===Xe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===vp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===_p)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===yx||a===xp||a===yp||a===Sp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===Cu)return c.COMPRESSED_RED_RGTC1_EXT;if(a===xp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===yp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Sp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===uo?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:n}}class A2 extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ln extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w2={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,f=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const T of t.hand.values()){const y=n.getJointPose(T,a),_=this._getHandJoint(m,T);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=g.position.distanceTo(v.position),M=.02,E=.005;m.inputState.pinching&&x>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(w2)))}return h!==null&&(h.visible=o!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new ln;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class D2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,a){if(this.texture===null){const o=new jn,c=t.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!=a.depthNear||n.depthFar!=a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new wi({vertexShader:R2,fragmentShader:C2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ie(new Hu(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L2 extends Js{constructor(t,n){super();const a=this;let o=null,c=1,f=null,h="local-floor",p=1,m=null,g=null,v=null,x=null,M=null,E=null;const T=new D2,y=n.getContextAttributes();let _=null,O=null;const D=[],b=[],Z=new Dt;let F=null;const z=new pi;z.viewport=new sn;const V=new pi;V.viewport=new sn;const L=[z,V],R=new A2;let H=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=D[K];return ot===void 0&&(ot=new Cd,D[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=D[K];return ot===void 0&&(ot=new Cd,D[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=D[K];return ot===void 0&&(ot=new Cd,D[K]=ot),ot.getHandSpace()};function $(K){const ot=b.indexOf(K.inputSource);if(ot===-1)return;const mt=D[ot];mt!==void 0&&(mt.update(K.inputSource,K.frame,m||f),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function tt(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",tt),o.removeEventListener("inputsourceschange",J);for(let K=0;K<D.length;K++){const ot=b[K];ot!==null&&(b[K]=null,D[K].disconnect(ot))}H=null,rt=null,T.reset(),t.setRenderTarget(_),M=null,x=null,v=null,o=null,O=null,Mt.stop(),a.isPresenting=!1,t.setPixelRatio(F),t.setSize(Z.width,Z.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(_=t.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",tt),o.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await n.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(Z),o.renderState.layers===void 0){const ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,n,ot),o.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Ks(M.framebufferWidth,M.framebufferHeight,{format:Fi,type:Ra,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let ot=null,mt=null,pt=null;y.depth&&(pt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ot=y.stencil?fo:io,mt=y.stencil?uo:Zs);const Ot={colorFormat:n.RGBA8,depthFormat:pt,scaleFactor:c};v=new XRWebGLBinding(o,n),x=v.createProjectionLayer(Ot),o.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),O=new Ks(x.textureWidth,x.textureHeight,{format:Fi,type:Ra,depthTexture:new Px(x.textureWidth,x.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await o.requestReferenceSpace(h),Mt.setContext(o),Mt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function J(K){for(let ot=0;ot<K.removed.length;ot++){const mt=K.removed[ot],pt=b.indexOf(mt);pt>=0&&(b[pt]=null,D[pt].disconnect(mt))}for(let ot=0;ot<K.added.length;ot++){const mt=K.added[ot];let pt=b.indexOf(mt);if(pt===-1){for(let Xt=0;Xt<D.length;Xt++)if(Xt>=b.length){b.push(mt),pt=Xt;break}else if(b[Xt]===null){b[Xt]=mt,pt=Xt;break}if(pt===-1)break}const Ot=D[pt];Ot&&Ot.connect(mt)}}const U=new I,X=new I;function W(K,ot,mt){U.setFromMatrixPosition(ot.matrixWorld),X.setFromMatrixPosition(mt.matrixWorld);const pt=U.distanceTo(X),Ot=ot.projectionMatrix.elements,Xt=mt.projectionMatrix.elements,se=Ot[14]/(Ot[10]-1),Se=Ot[14]/(Ot[10]+1),St=(Ot[9]+1)/Ot[5],Lt=(Ot[9]-1)/Ot[5],B=(Ot[8]-1)/Ot[0],Qt=(Xt[8]+1)/Xt[0],At=se*B,qt=se*Qt,Ut=pt/(-B+Qt),re=Ut*-B;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(re),K.translateZ(Ut),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ot[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const kt=se+Ut,N=Se+Ut,A=At-re,at=qt+(pt-re),ht=St*Se/N*kt,Tt=Lt*Se/N*kt;K.projectionMatrix.makePerspective(A,at,ht,Tt,kt,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function yt(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let ot=K.near,mt=K.far;T.texture!==null&&(T.depthNear>0&&(ot=T.depthNear),T.depthFar>0&&(mt=T.depthFar)),R.near=V.near=z.near=ot,R.far=V.far=z.far=mt,(H!==R.near||rt!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,rt=R.far),z.layers.mask=K.layers.mask|2,V.layers.mask=K.layers.mask|4,R.layers.mask=z.layers.mask|V.layers.mask;const pt=K.parent,Ot=R.cameras;yt(R,pt);for(let Xt=0;Xt<Ot.length;Xt++)yt(Ot[Xt],pt);Ot.length===2?W(R,z,V):R.projectionMatrix.copy(z.projectionMatrix),bt(K,R,pt)};function bt(K,ot,mt){mt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=wl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(K){p=K,x!==null&&(x.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(R)};let P=null;function it(K,ot){if(g=ot.getViewerPose(m||f),E=ot,g!==null){const mt=g.views;M!==null&&(t.setRenderTargetFramebuffer(O,M.framebuffer),t.setRenderTarget(O));let pt=!1;mt.length!==R.cameras.length&&(R.cameras.length=0,pt=!0);for(let Xt=0;Xt<mt.length;Xt++){const se=mt[Xt];let Se=null;if(M!==null)Se=M.getViewport(se);else{const Lt=v.getViewSubImage(x,se);Se=Lt.viewport,Xt===0&&(t.setRenderTargetTextures(O,Lt.colorTexture,x.ignoreDepthValues?void 0:Lt.depthStencilTexture),t.setRenderTarget(O))}let St=L[Xt];St===void 0&&(St=new pi,St.layers.enable(Xt),St.viewport=new sn,L[Xt]=St),St.matrix.fromArray(se.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(se.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Se.x,Se.y,Se.width,Se.height),Xt===0&&(R.matrix.copy(St.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pt===!0&&R.cameras.push(St)}const Ot=o.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Xt=v.getDepthInformation(mt[0]);Xt&&Xt.isValid&&Xt.texture&&T.init(t,Xt,o.renderState)}}for(let mt=0;mt<D.length;mt++){const pt=b[mt],Ot=D[mt];pt!==null&&Ot!==void 0&&Ot.update(pt,ot,m||f)}P&&P(K,ot),ot.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ot}),E=null}const Mt=new Nx;Mt.setAnimationLoop(it),this.setAnimationLoop=function(K){P=K},this.dispose=function(){}}}const Fs=new Ki,U2=new Ze;function N2(r,t){function n(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function a(y,_){_.color.getRGB(y.fogColor.value,Dx(r)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function o(y,_,O,D,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(y,_):_.isMeshToonMaterial?(c(y,_),v(y,_)):_.isMeshPhongMaterial?(c(y,_),g(y,_)):_.isMeshStandardMaterial?(c(y,_),x(y,_),_.isMeshPhysicalMaterial&&M(y,_,b)):_.isMeshMatcapMaterial?(c(y,_),E(y,_)):_.isMeshDepthMaterial?c(y,_):_.isMeshDistanceMaterial?(c(y,_),T(y,_)):_.isMeshNormalMaterial?c(y,_):_.isLineBasicMaterial?(f(y,_),_.isLineDashedMaterial&&h(y,_)):_.isPointsMaterial?p(y,_,O,D):_.isSpriteMaterial?m(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,n(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,n(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Gn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,n(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Gn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,n(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,n(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const O=t.get(_),D=O.envMap,b=O.envMapRotation;D&&(y.envMap.value=D,Fs.copy(b),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),y.envMapRotation.value.setFromMatrix4(U2.makeRotationFromEuler(Fs)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,y.aoMapTransform))}function f(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,n(_.map,y.mapTransform))}function h(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function p(y,_,O,D){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*O,y.scale.value=D*.5,_.map&&(y.map.value=_.map,n(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,n(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function M(y,_,O){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Gn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,_){_.matcap&&(y.matcap.value=_.matcap)}function T(y,_){const O=t.get(_).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function O2(r,t,n,a){let o={},c={},f=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,D){const b=D.program;a.uniformBlockBinding(O,b)}function m(O,D){let b=o[O.id];b===void 0&&(E(O),b=g(O),o[O.id]=b,O.addEventListener("dispose",y));const Z=D.program;a.updateUBOMapping(O,Z);const F=t.render.frame;c[O.id]!==F&&(x(O),c[O.id]=F)}function g(O){const D=v();O.__bindingPointIndex=D;const b=r.createBuffer(),Z=O.__size,F=O.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,Z,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,D,b),b}function v(){for(let O=0;O<h;O++)if(f.indexOf(O)===-1)return f.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const D=o[O.id],b=O.uniforms,Z=O.__cache;r.bindBuffer(r.UNIFORM_BUFFER,D);for(let F=0,z=b.length;F<z;F++){const V=Array.isArray(b[F])?b[F]:[b[F]];for(let L=0,R=V.length;L<R;L++){const H=V[L];if(M(H,F,L,Z)===!0){const rt=H.__offset,$=Array.isArray(H.value)?H.value:[H.value];let tt=0;for(let J=0;J<$.length;J++){const U=$[J],X=T(U);typeof U=="number"||typeof U=="boolean"?(H.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,rt+tt,H.__data)):U.isMatrix3?(H.__data[0]=U.elements[0],H.__data[1]=U.elements[1],H.__data[2]=U.elements[2],H.__data[3]=0,H.__data[4]=U.elements[3],H.__data[5]=U.elements[4],H.__data[6]=U.elements[5],H.__data[7]=0,H.__data[8]=U.elements[6],H.__data[9]=U.elements[7],H.__data[10]=U.elements[8],H.__data[11]=0):(U.toArray(H.__data,tt),tt+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,rt,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(O,D,b,Z){const F=O.value,z=D+"_"+b;if(Z[z]===void 0)return typeof F=="number"||typeof F=="boolean"?Z[z]=F:Z[z]=F.clone(),!0;{const V=Z[z];if(typeof F=="number"||typeof F=="boolean"){if(V!==F)return Z[z]=F,!0}else if(V.equals(F)===!1)return V.copy(F),!0}return!1}function E(O){const D=O.uniforms;let b=0;const Z=16;for(let z=0,V=D.length;z<V;z++){const L=Array.isArray(D[z])?D[z]:[D[z]];for(let R=0,H=L.length;R<H;R++){const rt=L[R],$=Array.isArray(rt.value)?rt.value:[rt.value];for(let tt=0,J=$.length;tt<J;tt++){const U=$[tt],X=T(U),W=b%Z,yt=W%X.boundary,bt=W+yt;b+=yt,bt!==0&&Z-bt<X.storage&&(b+=Z-bt),rt.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=b,b+=X.storage}}}const F=b%Z;return F>0&&(b+=Z-F),O.__size=b,O.__cache={},this}function T(O){const D={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(D.boundary=4,D.storage=4):O.isVector2?(D.boundary=8,D.storage=8):O.isVector3||O.isColor?(D.boundary=16,D.storage=12):O.isVector4?(D.boundary=16,D.storage=16):O.isMatrix3?(D.boundary=48,D.storage=48):O.isMatrix4?(D.boundary=64,D.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),D}function y(O){const D=O.target;D.removeEventListener("dispose",y);const b=f.indexOf(D.__bindingPointIndex);f.splice(b,1),r.deleteBuffer(o[D.id]),delete o[D.id],delete c[D.id]}function _(){for(const O in o)r.deleteBuffer(o[O]);f=[],o={},c={}}return{bind:p,update:m,dispose:_}}class P2{constructor(t={}){const{canvas:n=E1(),context:a=null,depth:o=!0,stencil:c=!1,alpha:f=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let M;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=a.getContextAttributes().alpha}else M=f;const E=new Uint32Array(4),T=new Int32Array(4);let y=null,_=null;const O=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ii,this.toneMapping=ds,this.toneMappingExposure=1;const b=this;let Z=!1,F=0,z=0,V=null,L=-1,R=null;const H=new sn,rt=new sn;let $=null;const tt=new he(0);let J=0,U=n.width,X=n.height,W=1,yt=null,bt=null;const P=new sn(0,0,U,X),it=new sn(0,0,U,X);let Mt=!1;const K=new Hp;let ot=!1,mt=!1;const pt=new Ze,Ot=new Ze,Xt=new I,se=new sn,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Lt(){return V===null?W:1}let B=a;function Qt(C,Y){return n.getContext(C,Y)}try{const C={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Lp}`),n.addEventListener("webglcontextlost",xt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",Ft,!1),B===null){const Y="webgl2";if(B=Qt(Y,C),B===null)throw Qt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let At,qt,Ut,re,kt,N,A,at,ht,Tt,vt,Kt,Nt,Wt,ye,Rt,Yt,ae,ee,Gt,ce,me,Fe,q;function Pt(){At=new Hb(B),At.init(),me=new b2(B,At),qt=new Ob(B,At,t,me),Ut=new M2(B,At),qt.reverseDepthBuffer&&x&&Ut.buffers.depth.setReversed(!0),re=new kb(B),kt=new o2,N=new T2(B,At,Ut,kt,qt,me,re),A=new zb(b),at=new Fb(b),ht=new K1(B),Fe=new Ub(B,ht),Tt=new Gb(B,ht,re,Fe),vt=new Wb(B,Tt,ht,re),ee=new Xb(B,qt,N),Rt=new Pb(kt),Kt=new r2(b,A,at,At,qt,Fe,Rt),Nt=new N2(b,kt),Wt=new c2,ye=new m2(At),ae=new Lb(b,A,at,Ut,vt,M,p),Yt=new y2(b,vt,qt),q=new O2(B,re,qt,Ut),Gt=new Nb(B,At,re),ce=new Vb(B,At,re),re.programs=Kt.programs,b.capabilities=qt,b.extensions=At,b.properties=kt,b.renderLists=Wt,b.shadowMap=Yt,b.state=Ut,b.info=re}Pt();const ft=new L2(b,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=At.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=At.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(U,X,!1))},this.getSize=function(C){return C.set(U,X)},this.setSize=function(C,Y,ct=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,X=Y,n.width=Math.floor(C*W),n.height=Math.floor(Y*W),ct===!0&&(n.style.width=C+"px",n.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(U*W,X*W).floor()},this.setDrawingBufferSize=function(C,Y,ct){U=C,X=Y,W=ct,n.width=Math.floor(C*ct),n.height=Math.floor(Y*ct),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(P)},this.setViewport=function(C,Y,ct,lt){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,Y,ct,lt),Ut.viewport(H.copy(P).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(it)},this.setScissor=function(C,Y,ct,lt){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,Y,ct,lt),Ut.scissor(rt.copy(it).multiplyScalar(W).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(C){Ut.setScissorTest(Mt=C)},this.setOpaqueSort=function(C){yt=C},this.setTransparentSort=function(C){bt=C},this.getClearColor=function(C){return C.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(C=!0,Y=!0,ct=!0){let lt=0;if(C){let j=!1;if(V!==null){const Ct=V.texture.format;j=Ct===Bp||Ct===zp||Ct===Pp}if(j){const Ct=V.texture.type,Bt=Ct===Ra||Ct===Zs||Ct===Al||Ct===uo||Ct===Np||Ct===Op,It=ae.getClearColor(),Jt=ae.getClearAlpha(),fe=It.r,le=It.g,jt=It.b;Bt?(E[0]=fe,E[1]=le,E[2]=jt,E[3]=Jt,B.clearBufferuiv(B.COLOR,0,E)):(T[0]=fe,T[1]=le,T[2]=jt,T[3]=Jt,B.clearBufferiv(B.COLOR,0,T))}else lt|=B.COLOR_BUFFER_BIT}Y&&(lt|=B.DEPTH_BUFFER_BIT),ct&&(lt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",xt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",Ft,!1),Wt.dispose(),ye.dispose(),kt.dispose(),A.dispose(),at.dispose(),vt.dispose(),Fe.dispose(),q.dispose(),Kt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",go),ft.removeEventListener("sessionend",vo),Gi.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Z=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),Z=!1;const C=re.autoReset,Y=Yt.enabled,ct=Yt.autoUpdate,lt=Yt.needsUpdate,j=Yt.type;Pt(),re.autoReset=C,Yt.enabled=Y,Yt.autoUpdate=ct,Yt.needsUpdate=lt,Yt.type=j}function Ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const Y=C.target;Y.removeEventListener("dispose",ue),Je(Y)}function Je(C){mn(C),kt.remove(C)}function mn(C){const Y=kt.get(C).programs;Y!==void 0&&(Y.forEach(function(ct){Kt.releaseProgram(ct)}),C.isShaderMaterial&&Kt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,ct,lt,j,Ct){Y===null&&(Y=Se);const Bt=j.isMesh&&j.matrixWorld.determinant()<0,It=xo(C,Y,ct,lt,j);Ut.setMaterial(lt,Bt);let Jt=ct.index,fe=1;if(lt.wireframe===!0){if(Jt=Tt.getWireframeAttribute(ct),Jt===void 0)return;fe=2}const le=ct.drawRange,jt=ct.attributes.position;let Re=le.start*fe,Pe=(le.start+le.count)*fe;Ct!==null&&(Re=Math.max(Re,Ct.start*fe),Pe=Math.min(Pe,(Ct.start+Ct.count)*fe)),Jt!==null?(Re=Math.max(Re,0),Pe=Math.min(Pe,Jt.count)):jt!=null&&(Re=Math.max(Re,0),Pe=Math.min(Pe,jt.count));const He=Pe-Re;if(He<0||He===1/0)return;Fe.setup(j,lt,It,ct,Jt);let zn,Ae=Gt;if(Jt!==null&&(zn=ht.get(Jt),Ae=ce,Ae.setIndex(zn)),j.isMesh)lt.wireframe===!0?(Ut.setLineWidth(lt.wireframeLinewidth*Lt()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(j.isLine){let $t=lt.linewidth;$t===void 0&&($t=1),Ut.setLineWidth($t*Lt()),j.isLineSegments?Ae.setMode(B.LINES):j.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else j.isPoints?Ae.setMode(B.POINTS):j.isSprite&&Ae.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ae.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Ae.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const $t=j._multiDrawStarts,gn=j._multiDrawCounts,pe=j._multiDrawCount,Zn=Jt?ht.get(Jt).bytesPerElement:1,Da=kt.get(lt).currentProgram.getUniforms();for(let Rn=0;Rn<pe;Rn++)Da.setValue(B,"_gl_DrawID",Rn),Ae.render($t[Rn]/Zn,gn[Rn])}else if(j.isInstancedMesh)Ae.renderInstances(Re,He,j.count);else if(ct.isInstancedBufferGeometry){const $t=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,gn=Math.min(ct.instanceCount,$t);Ae.renderInstances(Re,He,gn)}else Ae.render(Re,He)};function Ce(C,Y,ct){C.transparent===!0&&C.side===qn&&C.forceSinglePass===!1?(C.side=Gn,C.needsUpdate=!0,en(C,Y,ct),C.side=ps,C.needsUpdate=!0,en(C,Y,ct),C.side=qn):en(C,Y,ct)}this.compile=function(C,Y,ct=null){ct===null&&(ct=C),_=ye.get(ct),_.init(Y),D.push(_),ct.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),C!==ct&&C.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),_.setupLights();const lt=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ct=j.material;if(Ct)if(Array.isArray(Ct))for(let Bt=0;Bt<Ct.length;Bt++){const It=Ct[Bt];Ce(It,ct,j),lt.add(It)}else Ce(Ct,ct,j),lt.add(Ct)}),D.pop(),_=null,lt},this.compileAsync=function(C,Y,ct=null){const lt=this.compile(C,Y,ct);return new Promise(j=>{function Ct(){if(lt.forEach(function(Bt){kt.get(Bt).currentProgram.isReady()&&lt.delete(Bt)}),lt.size===0){j(C);return}setTimeout(Ct,10)}At.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let An=null;function Ri(C){An&&An(C)}function go(){Gi.stop()}function vo(){Gi.start()}const Gi=new Nx;Gi.setAnimationLoop(Ri),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(C){An=C,ft.setAnimationLoop(C),C===null?Gi.stop():Gi.start()},ft.addEventListener("sessionstart",go),ft.addEventListener("sessionend",vo),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Y),Y=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Y,V),_=ye.get(C,D.length),_.init(Y),D.push(_),Ot.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),K.setFromProjectionMatrix(Ot),mt=this.localClippingEnabled,ot=Rt.init(this.clippingPlanes,mt),y=Wt.get(C,O.length),y.init(),O.push(y),ft.enabled===!0&&ft.isPresenting===!0){const Ct=b.xr.getDepthSensingMesh();Ct!==null&&gs(Ct,Y,-1/0,b.sortObjects)}gs(C,Y,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(yt,bt),St=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,St&&ae.addToRenderList(y,C),this.info.render.frame++,ot===!0&&Rt.beginShadows();const ct=_.state.shadowsArray;Yt.render(ct,C,Y),ot===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=y.opaque,j=y.transmissive;if(_.setupLights(),Y.isArrayCamera){const Ct=Y.cameras;if(j.length>0)for(let Bt=0,It=Ct.length;Bt<It;Bt++){const Jt=Ct[Bt];_o(lt,j,C,Jt)}St&&ae.render(C);for(let Bt=0,It=Ct.length;Bt<It;Bt++){const Jt=Ct[Bt];tr(y,C,Jt,Jt.viewport)}}else j.length>0&&_o(lt,j,C,Y),St&&ae.render(C),tr(y,C,Y);V!==null&&(N.updateMultisampleRenderTarget(V),N.updateRenderTargetMipmap(V)),C.isScene===!0&&C.onAfterRender(b,C,Y),Fe.resetDefaultState(),L=-1,R=null,D.pop(),D.length>0?(_=D[D.length-1],ot===!0&&Rt.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,O.pop(),O.length>0?y=O[O.length-1]:y=null};function gs(C,Y,ct,lt){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||K.intersectsSprite(C)){lt&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ot);const Bt=vt.update(C),It=C.material;It.visible&&y.push(C,Bt,It,ct,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||K.intersectsObject(C))){const Bt=vt.update(C),It=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),se.copy(Bt.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(Ot)),Array.isArray(It)){const Jt=Bt.groups;for(let fe=0,le=Jt.length;fe<le;fe++){const jt=Jt[fe],Re=It[jt.materialIndex];Re&&Re.visible&&y.push(C,Bt,Re,ct,se.z,jt)}}else It.visible&&y.push(C,Bt,It,ct,se.z,null)}}const Ct=C.children;for(let Bt=0,It=Ct.length;Bt<It;Bt++)gs(Ct[Bt],Y,ct,lt)}function tr(C,Y,ct,lt){const j=C.opaque,Ct=C.transmissive,Bt=C.transparent;_.setupLightsView(ct),ot===!0&&Rt.setGlobalState(b.clippingPlanes,ct),lt&&Ut.viewport(H.copy(lt)),j.length>0&&vs(j,Y,ct),Ct.length>0&&vs(Ct,Y,ct),Bt.length>0&&vs(Bt,Y,ct),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function _o(C,Y,ct,lt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[lt.id]===void 0&&(_.state.transmissionRenderTarget[lt.id]=new Ks(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Ll:Ra,minFilter:qs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Ct=_.state.transmissionRenderTarget[lt.id],Bt=lt.viewport||H;Ct.setSize(Bt.z,Bt.w);const It=b.getRenderTarget();b.setRenderTarget(Ct),b.getClearColor(tt),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),St&&ae.render(ct);const Jt=b.toneMapping;b.toneMapping=ds;const fe=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),_.setupLightsView(lt),ot===!0&&Rt.setGlobalState(b.clippingPlanes,lt),vs(C,ct,lt),N.updateMultisampleRenderTarget(Ct),N.updateRenderTargetMipmap(Ct),At.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let jt=0,Re=Y.length;jt<Re;jt++){const Pe=Y[jt],He=Pe.object,zn=Pe.geometry,Ae=Pe.material,$t=Pe.group;if(Ae.side===qn&&He.layers.test(lt.layers)){const gn=Ae.side;Ae.side=Gn,Ae.needsUpdate=!0,Ci(He,ct,lt,zn,Ae,$t),Ae.side=gn,Ae.needsUpdate=!0,le=!0}}le===!0&&(N.updateMultisampleRenderTarget(Ct),N.updateRenderTargetMipmap(Ct))}b.setRenderTarget(It),b.setClearColor(tt,J),fe!==void 0&&(lt.viewport=fe),b.toneMapping=Jt}function vs(C,Y,ct){const lt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Ct=C.length;j<Ct;j++){const Bt=C[j],It=Bt.object,Jt=Bt.geometry,fe=lt===null?Bt.material:lt,le=Bt.group;It.layers.test(ct.layers)&&Ci(It,Y,ct,Jt,fe,le)}}function Ci(C,Y,ct,lt,j,Ct){C.onBeforeRender(b,Y,ct,lt,j,Ct),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(b,Y,ct,lt,C,Ct),j.transparent===!0&&j.side===qn&&j.forceSinglePass===!1?(j.side=Gn,j.needsUpdate=!0,b.renderBufferDirect(ct,Y,lt,j,C,Ct),j.side=ps,j.needsUpdate=!0,b.renderBufferDirect(ct,Y,lt,j,C,Ct),j.side=qn):b.renderBufferDirect(ct,Y,lt,j,C,Ct),C.onAfterRender(b,Y,ct,lt,j,Ct)}function en(C,Y,ct){Y.isScene!==!0&&(Y=Se);const lt=kt.get(C),j=_.state.lights,Ct=_.state.shadowsArray,Bt=j.state.version,It=Kt.getParameters(C,j.state,Ct,Y,ct),Jt=Kt.getProgramCacheKey(It);let fe=lt.programs;lt.environment=C.isMeshStandardMaterial?Y.environment:null,lt.fog=Y.fog,lt.envMap=(C.isMeshStandardMaterial?at:A).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,fe===void 0&&(C.addEventListener("dispose",ue),fe=new Map,lt.programs=fe);let le=fe.get(Jt);if(le!==void 0){if(lt.currentProgram===le&&lt.lightsStateVersion===Bt)return Ji(C,It),le}else It.uniforms=Kt.getUniforms(C),C.onBeforeCompile(It,b),le=Kt.acquireProgram(It,Jt),fe.set(Jt,le),lt.uniforms=It.uniforms;const jt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(jt.clippingPlanes=Rt.uniform),Ji(C,It),lt.needsLights=Xu(C),lt.lightsStateVersion=Bt,lt.needsLights&&(jt.ambientLightColor.value=j.state.ambient,jt.lightProbe.value=j.state.probe,jt.directionalLights.value=j.state.directional,jt.directionalLightShadows.value=j.state.directionalShadow,jt.spotLights.value=j.state.spot,jt.spotLightShadows.value=j.state.spotShadow,jt.rectAreaLights.value=j.state.rectArea,jt.ltc_1.value=j.state.rectAreaLTC1,jt.ltc_2.value=j.state.rectAreaLTC2,jt.pointLights.value=j.state.point,jt.pointLightShadows.value=j.state.pointShadow,jt.hemisphereLights.value=j.state.hemi,jt.directionalShadowMap.value=j.state.directionalShadowMap,jt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,jt.spotShadowMap.value=j.state.spotShadowMap,jt.spotLightMatrix.value=j.state.spotLightMatrix,jt.spotLightMap.value=j.state.spotLightMap,jt.pointShadowMap.value=j.state.pointShadowMap,jt.pointShadowMatrix.value=j.state.pointShadowMatrix),lt.currentProgram=le,lt.uniformsList=null,le}function wn(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Du.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ji(C,Y){const ct=kt.get(C);ct.outputColorSpace=Y.outputColorSpace,ct.batching=Y.batching,ct.batchingColor=Y.batchingColor,ct.instancing=Y.instancing,ct.instancingColor=Y.instancingColor,ct.instancingMorph=Y.instancingMorph,ct.skinning=Y.skinning,ct.morphTargets=Y.morphTargets,ct.morphNormals=Y.morphNormals,ct.morphColors=Y.morphColors,ct.morphTargetsCount=Y.morphTargetsCount,ct.numClippingPlanes=Y.numClippingPlanes,ct.numIntersection=Y.numClipIntersection,ct.vertexAlphas=Y.vertexAlphas,ct.vertexTangents=Y.vertexTangents,ct.toneMapping=Y.toneMapping}function xo(C,Y,ct,lt,j){Y.isScene!==!0&&(Y=Se),N.resetTextureUnits();const Ct=Y.fog,Bt=lt.isMeshStandardMaterial?Y.environment:null,It=V===null?b.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:po,Jt=(lt.isMeshStandardMaterial?at:A).get(lt.envMap||Bt),fe=lt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,le=!!ct.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),jt=!!ct.morphAttributes.position,Re=!!ct.morphAttributes.normal,Pe=!!ct.morphAttributes.color;let He=ds;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(He=b.toneMapping);const zn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ae=zn!==void 0?zn.length:0,$t=kt.get(lt),gn=_.state.lights;if(ot===!0&&(mt===!0||C!==R)){const Bn=C===R&&lt.id===L;Rt.setState(lt,C,Bn)}let pe=!1;lt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==gn.state.version||$t.outputColorSpace!==It||j.isBatchedMesh&&$t.batching===!1||!j.isBatchedMesh&&$t.batching===!0||j.isBatchedMesh&&$t.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&$t.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&$t.instancing===!1||!j.isInstancedMesh&&$t.instancing===!0||j.isSkinnedMesh&&$t.skinning===!1||!j.isSkinnedMesh&&$t.skinning===!0||j.isInstancedMesh&&$t.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$t.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$t.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$t.instancingMorph===!1&&j.morphTexture!==null||$t.envMap!==Jt||lt.fog===!0&&$t.fog!==Ct||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Rt.numPlanes||$t.numIntersection!==Rt.numIntersection)||$t.vertexAlphas!==fe||$t.vertexTangents!==le||$t.morphTargets!==jt||$t.morphNormals!==Re||$t.morphColors!==Pe||$t.toneMapping!==He||$t.morphTargetsCount!==Ae)&&(pe=!0):(pe=!0,$t.__version=lt.version);let Zn=$t.currentProgram;pe===!0&&(Zn=en(lt,Y,j));let Da=!1,Rn=!1,La=!1;const Oe=Zn.getUniforms(),mi=$t.uniforms;if(Ut.useProgram(Zn.program)&&(Da=!0,Rn=!0,La=!0),lt.id!==L&&(L=lt.id,Rn=!0),Da||R!==C){Ut.buffers.depth.getReversed()?(pt.copy(C.projectionMatrix),b1(pt),A1(pt),Oe.setValue(B,"projectionMatrix",pt)):Oe.setValue(B,"projectionMatrix",C.projectionMatrix),Oe.setValue(B,"viewMatrix",C.matrixWorldInverse);const Di=Oe.map.cameraPosition;Di!==void 0&&Di.setValue(B,Xt.setFromMatrixPosition(C.matrixWorld)),qt.logarithmicDepthBuffer&&Oe.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Oe.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,Rn=!0,La=!0)}if(j.isSkinnedMesh){Oe.setOptional(B,j,"bindMatrix"),Oe.setOptional(B,j,"bindMatrixInverse");const Bn=j.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Oe.setValue(B,"boneTexture",Bn.boneTexture,N))}j.isBatchedMesh&&(Oe.setOptional(B,j,"batchingTexture"),Oe.setValue(B,"batchingTexture",j._matricesTexture,N),Oe.setOptional(B,j,"batchingIdTexture"),Oe.setValue(B,"batchingIdTexture",j._indirectTexture,N),Oe.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&Oe.setValue(B,"batchingColorTexture",j._colorsTexture,N));const Sn=ct.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ee.update(j,ct,Zn),(Rn||$t.receiveShadow!==j.receiveShadow)&&($t.receiveShadow=j.receiveShadow,Oe.setValue(B,"receiveShadow",j.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(mi.envMap.value=Jt,mi.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Y.environment!==null&&(mi.envMapIntensity.value=Y.environmentIntensity),Rn&&(Oe.setValue(B,"toneMappingExposure",b.toneMappingExposure),$t.needsLights&&ku(mi,La),Ct&&lt.fog===!0&&Nt.refreshFogUniforms(mi,Ct),Nt.refreshMaterialUniforms(mi,lt,W,X,_.state.transmissionRenderTarget[C.id]),Du.upload(B,wn($t),mi,N)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Du.upload(B,wn($t),mi,N),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Oe.setValue(B,"center",j.center),Oe.setValue(B,"modelViewMatrix",j.modelViewMatrix),Oe.setValue(B,"normalMatrix",j.normalMatrix),Oe.setValue(B,"modelMatrix",j.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Bn=lt.uniformsGroups;for(let Di=0,gi=Bn.length;Di<gi;Di++){const $i=Bn[Di];q.update($i,Zn),q.bind($i,Zn)}}return Zn}function ku(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Xu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,Y,ct){kt.get(C.texture).__webglTexture=Y,kt.get(C.depthTexture).__webglTexture=ct;const lt=kt.get(C);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ct===void 0,lt.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){const ct=kt.get(C);ct.__webglFramebuffer=Y,ct.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,ct=0){V=C,F=Y,z=ct;let lt=!0,j=null,Ct=!1,Bt=!1;if(C){const Jt=kt.get(C);if(Jt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(B.FRAMEBUFFER,null),lt=!1;else if(Jt.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Jt.__hasExternalTextures)N.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const jt=C.depthTexture;if(Jt.__boundDepthTexture!==jt){if(jt!==null&&kt.has(jt)&&(C.width!==jt.image.width||C.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const fe=C.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(Bt=!0);const le=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[Y])?j=le[Y][ct]:j=le[Y],Ct=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?j=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?j=le[ct]:j=le,H.copy(C.viewport),rt.copy(C.scissor),$=C.scissorTest}else H.copy(P).multiplyScalar(W).floor(),rt.copy(it).multiplyScalar(W).floor(),$=Mt;if(Ut.bindFramebuffer(B.FRAMEBUFFER,j)&&lt&&Ut.drawBuffers(C,j),Ut.viewport(H),Ut.scissor(rt),Ut.setScissorTest($),Ct){const Jt=kt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Jt.__webglTexture,ct)}else if(Bt){const Jt=kt.get(C.texture),fe=Y||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.__webglTexture,ct||0,fe)}L=-1},this.readRenderTargetPixels=function(C,Y,ct,lt,j,Ct,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),It){Ut.bindFramebuffer(B.FRAMEBUFFER,It);try{const Jt=C.texture,fe=Jt.format,le=Jt.type;if(!qt.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-lt&&ct>=0&&ct<=C.height-j&&B.readPixels(Y,ct,lt,j,me.convert(fe),me.convert(le),Ct)}finally{const Jt=V!==null?kt.get(V).__webglFramebuffer:null;Ut.bindFramebuffer(B.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(C,Y,ct,lt,j,Ct,Bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),It){const Jt=C.texture,fe=Jt.format,le=Jt.type;if(!qt.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-lt&&ct>=0&&ct<=C.height-j){Ut.bindFramebuffer(B.FRAMEBUFFER,It);const jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(Y,ct,lt,j,me.convert(fe),me.convert(le),0);const Re=V!==null?kt.get(V).__webglFramebuffer:null;Ut.bindFramebuffer(B.FRAMEBUFFER,Re);const Pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await T1(B,Pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.deleteBuffer(jt),B.deleteSync(Pe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,ct=0){C.isTexture!==!0&&(xl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);const lt=Math.pow(2,-ct),j=Math.floor(C.image.width*lt),Ct=Math.floor(C.image.height*lt),Bt=Y!==null?Y.x:0,It=Y!==null?Y.y:0;N.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,ct,0,0,Bt,It,j,Ct),Ut.unbindTexture()},this.copyTextureToTexture=function(C,Y,ct=null,lt=null,j=0){C.isTexture!==!0&&(xl("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,C=arguments[1],Y=arguments[2],j=arguments[3]||0,ct=null);let Ct,Bt,It,Jt,fe,le,jt,Re,Pe;const He=C.isCompressedTexture?C.mipmaps[j]:C.image;ct!==null?(Ct=ct.max.x-ct.min.x,Bt=ct.max.y-ct.min.y,It=ct.isBox3?ct.max.z-ct.min.z:1,Jt=ct.min.x,fe=ct.min.y,le=ct.isBox3?ct.min.z:0):(Ct=He.width,Bt=He.height,It=He.depth||1,Jt=0,fe=0,le=0),lt!==null?(jt=lt.x,Re=lt.y,Pe=lt.z):(jt=0,Re=0,Pe=0);const zn=me.convert(Y.format),Ae=me.convert(Y.type);let $t;Y.isData3DTexture?(N.setTexture3D(Y,0),$t=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(N.setTexture2DArray(Y,0),$t=B.TEXTURE_2D_ARRAY):(N.setTexture2D(Y,0),$t=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);const gn=B.getParameter(B.UNPACK_ROW_LENGTH),pe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Zn=B.getParameter(B.UNPACK_SKIP_PIXELS),Da=B.getParameter(B.UNPACK_SKIP_ROWS),Rn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,He.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,He.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,le);const La=C.isDataArrayTexture||C.isData3DTexture,Oe=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const mi=kt.get(C),Sn=kt.get(Y),Bn=kt.get(mi.__renderTarget),Di=kt.get(Sn.__renderTarget);Ut.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let gi=0;gi<It;gi++)La&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,j,le+gi),C.isDepthTexture?(Oe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(Y).__webglTexture,j,Pe+gi),B.blitFramebuffer(Jt,fe,Ct,Bt,jt,Re,Ct,Bt,B.DEPTH_BUFFER_BIT,B.NEAREST)):Oe?B.copyTexSubImage3D($t,j,jt,Re,Pe+gi,Jt,fe,Ct,Bt):B.copyTexSubImage2D($t,j,jt,Re,Pe+gi,Jt,fe,Ct,Bt);Ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Oe?C.isDataTexture||C.isData3DTexture?B.texSubImage3D($t,j,jt,Re,Pe,Ct,Bt,It,zn,Ae,He.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D($t,j,jt,Re,Pe,Ct,Bt,It,zn,He.data):B.texSubImage3D($t,j,jt,Re,Pe,Ct,Bt,It,zn,Ae,He):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,j,jt,Re,Ct,Bt,zn,Ae,He.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,j,jt,Re,He.width,He.height,zn,He.data):B.texSubImage2D(B.TEXTURE_2D,j,jt,Re,Ct,Bt,zn,Ae,He);B.pixelStorei(B.UNPACK_ROW_LENGTH,gn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Zn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Da),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Rn),j===0&&Y.generateMipmaps&&B.generateMipmap($t),Ut.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,ct=null,lt=null,j=0){return C.isTexture!==!0&&(xl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,lt=arguments[1]||null,C=arguments[2],Y=arguments[3],j=arguments[4]||0),xl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,ct,lt,j)},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){F=0,z=0,V=null,Ut.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=De._getDrawingBufferColorSpace(t),n.unpackColorSpace=De._getUnpackColorSpace()}}class z2 extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class B2{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Mp,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,a){t*=this.stride,a*=n.stride;for(let o=0,c=this.stride;o<c;o++)this.array[t+o]=n.array[a+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xn=new I;class Ou{constructor(t,n,a,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=a,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,a=this.data.count;n<a;n++)Xn.fromBufferAttribute(this,n),Xn.applyMatrix4(t),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)Xn.fromBufferAttribute(this,n),Xn.applyNormalMatrix(t),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)Xn.fromBufferAttribute(this,n),Xn.transformDirection(t),this.setXYZ(n,Xn.x,Xn.y,Xn.z);return this}getComponent(t,n){let a=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(a=Ii(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Ie(a,this.array)),this.data.array[t*this.data.stride+this.offset+n]=a,this}setX(t,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ii(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ii(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ii(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ii(n,this.array)),n}setXY(t,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ie(n,this.array),a=Ie(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this}setXYZ(t,n,a,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ie(n,this.array),a=Ie(a,this.array),o=Ie(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ie(n,this.array),a=Ie(a,this.array),o=Ie(o,this.array),c=Ie(c,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[o+c])}return new bn(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ou(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[o+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hx extends ms{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yr;const dl=new I,jr=new I,Zr=new I,Kr=new Dt,pl=new Dt,Gx=new Ze,fu=new I,ml=new I,hu=new I,F_=new Dt,Dd=new Dt,H_=new Dt;class I2 extends pn{constructor(t=new Hx){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Pn;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new B2(n,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new Ou(a,3,0,!1)),Yr.setAttribute("uv",new Ou(a,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new Dt(.5,.5)}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),Gx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Zr.z);const a=this.material.rotation;let o,c;a!==0&&(c=Math.cos(a),o=Math.sin(a));const f=this.center;du(fu.set(-.5,-.5,0),Zr,f,jr,o,c),du(ml.set(.5,-.5,0),Zr,f,jr,o,c),du(hu.set(.5,.5,0),Zr,f,jr,o,c),F_.set(0,0),Dd.set(1,0),H_.set(1,1);let h=t.ray.intersectTriangle(fu,ml,hu,!1,dl);if(h===null&&(du(ml.set(-.5,.5,0),Zr,f,jr,o,c),Dd.set(0,1),h=t.ray.intersectTriangle(fu,hu,ml,!1,dl),h===null))return;const p=t.ray.origin.distanceTo(dl);p<t.near||p>t.far||n.push({distance:p,point:dl.clone(),uv:Ai.getInterpolation(dl,fu,ml,hu,F_,Dd,H_,new Dt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function du(r,t,n,a,o,c){Kr.subVectors(r,n).addScalar(.5).multiply(a),o!==void 0?(pl.x=c*Kr.x-o*Kr.y,pl.y=o*Kr.x+c*Kr.y):pl.copy(Kr),r.copy(t),r.x+=pl.x,r.y+=pl.y,r.applyMatrix4(Gx)}class Vp extends ms{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Pu=new I,zu=new I,G_=new Ze,gl=new Fu,pu=new Nl,Ld=new I,V_=new I;class Vx extends pn{constructor(t=new Pn,n=new Vp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)Pu.fromBufferAttribute(n,o-1),zu.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=Pu.distanceTo(zu);t.setAttribute("lineDistance",new Vn(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),pu.copy(a.boundingSphere),pu.applyMatrix4(o),pu.radius+=c,t.ray.intersectsSphere(pu)===!1)return;G_.copy(o).invert(),gl.copy(t.ray).applyMatrix4(G_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,g=a.index,x=a.attributes.position;if(g!==null){const M=Math.max(0,f.start),E=Math.min(g.count,f.start+f.count);for(let T=M,y=E-1;T<y;T+=m){const _=g.getX(T),O=g.getX(T+1),D=mu(this,t,gl,p,_,O);D&&n.push(D)}if(this.isLineLoop){const T=g.getX(E-1),y=g.getX(M),_=mu(this,t,gl,p,T,y);_&&n.push(_)}}else{const M=Math.max(0,f.start),E=Math.min(x.count,f.start+f.count);for(let T=M,y=E-1;T<y;T+=m){const _=mu(this,t,gl,p,T,T+1);_&&n.push(_)}if(this.isLineLoop){const T=mu(this,t,gl,p,E-1,M);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=o.length;c<f;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function mu(r,t,n,a,o,c){const f=r.geometry.attributes.position;if(Pu.fromBufferAttribute(f,o),zu.fromBufferAttribute(f,c),n.distanceSqToSegment(Pu,zu,Ld,V_)>a)return;Ld.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Ld);if(!(p<t.near||p>t.far))return{distance:p,point:V_.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}class kx extends ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const k_=new Ze,Tp=new Fu,gu=new Nl,vu=new I;class Xx extends pn{constructor(t=new Pn,n=new kx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Points.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),gu.copy(a.boundingSphere),gu.applyMatrix4(o),gu.radius+=c,t.ray.intersectsSphere(gu)===!1)return;k_.copy(o).invert(),Tp.copy(t.ray).applyMatrix4(k_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=a.index,v=a.attributes.position;if(m!==null){const x=Math.max(0,f.start),M=Math.min(m.count,f.start+f.count);for(let E=x,T=M;E<T;E++){const y=m.getX(E);vu.fromBufferAttribute(v,y),X_(vu,y,p,o,t,n,this)}}else{const x=Math.max(0,f.start),M=Math.min(v.count,f.start+f.count);for(let E=x,T=M;E<T;E++)vu.fromBufferAttribute(v,E),X_(vu,E,p,o,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=o.length;c<f;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function X_(r,t,n,a,o,c,f){const h=Tp.distanceSqToPoint(r);if(h<n){const p=new I;Tp.closestPointToPoint(r,p),p.applyMatrix4(a);const m=o.ray.origin.distanceTo(p);if(m<o.near||m>o.far)return;c.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class kp extends jn{constructor(t,n,a,o,c,f,h,p,m){super(t,n,a,o,c,f,h,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let f=1;f<=t;f++)a=this.getPoint(f/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){const a=this.getLengths();let o=0;const c=a.length;let f;n?f=n:f=t*a[c-1];let h=0,p=c-1,m;for(;h<=p;)if(o=Math.floor(h+(p-h)/2),m=a[o]-f,m<0)h=o+1;else if(m>0)p=o-1;else{p=o;break}if(o=p,a[o]===f)return o/(c-1);const g=a[o],x=a[o+1]-g,M=(f-g)/x;return(o+M)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const f=this.getPoint(o),h=this.getPoint(c),p=n||(f.isVector2?new Dt:new I);return p.copy(h).sub(f).normalize(),p}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n){const a=new I,o=[],c=[],f=[],h=new I,p=new Ze;for(let M=0;M<=t;M++){const E=M/t;o[M]=this.getTangentAt(E,new I)}c[0]=new I,f[0]=new I;let m=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),x=Math.abs(o[0].z);g<=m&&(m=g,a.set(1,0,0)),v<=m&&(m=v,a.set(0,1,0)),x<=m&&a.set(0,0,1),h.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],h),f[0].crossVectors(o[0],c[0]);for(let M=1;M<=t;M++){if(c[M]=c[M-1].clone(),f[M]=f[M-1].clone(),h.crossVectors(o[M-1],o[M]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(Tn(o[M-1].dot(o[M]),-1,1));c[M].applyMatrix4(p.makeRotationAxis(h,E))}f[M].crossVectors(o[M],c[M])}if(n===!0){let M=Math.acos(Tn(c[0].dot(c[t]),-1,1));M/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(M=-M);for(let E=1;E<=t;E++)c[E].applyMatrix4(p.makeRotationAxis(o[E],M*E)),f[E].crossVectors(o[E],c[E])}return{tangents:o,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xp extends Qi{constructor(t=0,n=0,a=1,o=1,c=0,f=Math.PI*2,h=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=f,this.aClockwise=h,this.aRotation=p}getPoint(t,n=new Dt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const f=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(f?c=0:c=o),this.aClockwise===!0&&!f&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(h),m=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=p-this.aX,M=m-this.aY;p=x*g-M*v+this.aX,m=x*v+M*g+this.aY}return a.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class F2 extends Xp{constructor(t,n,a,o,c,f){super(t,n,a,a,o,c,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Wp(){let r=0,t=0,n=0,a=0;function o(c,f,h,p){r=c,t=h,n=-3*c+3*f-2*h-p,a=2*c-2*f+h+p}return{initCatmullRom:function(c,f,h,p,m){o(f,h,m*(h-c),m*(p-f))},initNonuniformCatmullRom:function(c,f,h,p,m,g,v){let x=(f-c)/m-(h-c)/(m+g)+(h-f)/g,M=(h-f)/g-(p-f)/(g+v)+(p-h)/v;x*=g,M*=g,o(f,h,x,M)},calc:function(c){const f=c*c,h=f*c;return r+t*c+n*f+a*h}}}const _u=new I,Ud=new Wp,Nd=new Wp,Od=new Wp;class H2 extends Qi{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new I){const a=n,o=this.points,c=o.length,f=(c-(this.closed?0:1))*t;let h=Math.floor(f),p=f-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:p===0&&h===c-1&&(h=c-2,p=1);let m,g;this.closed||h>0?m=o[(h-1)%c]:(_u.subVectors(o[0],o[1]).add(o[0]),m=_u);const v=o[h%c],x=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(_u.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=_u),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(v),M),T=Math.pow(v.distanceToSquared(x),M),y=Math.pow(x.distanceToSquared(g),M);T<1e-4&&(T=1),E<1e-4&&(E=T),y<1e-4&&(y=T),Ud.initNonuniformCatmullRom(m.x,v.x,x.x,g.x,E,T,y),Nd.initNonuniformCatmullRom(m.y,v.y,x.y,g.y,E,T,y),Od.initNonuniformCatmullRom(m.z,v.z,x.z,g.z,E,T,y)}else this.curveType==="catmullrom"&&(Ud.initCatmullRom(m.x,v.x,x.x,g.x,this.tension),Nd.initCatmullRom(m.y,v.y,x.y,g.y,this.tension),Od.initCatmullRom(m.z,v.z,x.z,g.z,this.tension));return a.set(Ud.calc(p),Nd.calc(p),Od.calc(p)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new I().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function W_(r,t,n,a,o){const c=(a-t)*.5,f=(o-n)*.5,h=r*r,p=r*h;return(2*n-2*a+c+f)*p+(-3*n+3*a-2*c-f)*h+c*r+n}function G2(r,t){const n=1-r;return n*n*t}function V2(r,t){return 2*(1-r)*r*t}function k2(r,t){return r*r*t}function El(r,t,n,a){return G2(r,t)+V2(r,n)+k2(r,a)}function X2(r,t){const n=1-r;return n*n*n*t}function W2(r,t){const n=1-r;return 3*n*n*r*t}function q2(r,t){return 3*(1-r)*r*r*t}function Y2(r,t){return r*r*r*t}function Tl(r,t,n,a,o){return X2(r,t)+W2(r,n)+q2(r,a)+Y2(r,o)}class Wx extends Qi{constructor(t=new Dt,n=new Dt,a=new Dt,o=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Dt){const a=n,o=this.v0,c=this.v1,f=this.v2,h=this.v3;return a.set(Tl(t,o.x,c.x,f.x,h.x),Tl(t,o.y,c.y,f.y,h.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class j2 extends Qi{constructor(t=new I,n=new I,a=new I,o=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new I){const a=n,o=this.v0,c=this.v1,f=this.v2,h=this.v3;return a.set(Tl(t,o.x,c.x,f.x,h.x),Tl(t,o.y,c.y,f.y,h.y),Tl(t,o.z,c.z,f.z,h.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qx extends Qi{constructor(t=new Dt,n=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Dt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Dt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Z2 extends Qi{constructor(t=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new I){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yx extends Qi{constructor(t=new Dt,n=new Dt,a=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Dt){const a=n,o=this.v0,c=this.v1,f=this.v2;return a.set(El(t,o.x,c.x,f.x),El(t,o.y,c.y,f.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class K2 extends Qi{constructor(t=new I,n=new I,a=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new I){const a=n,o=this.v0,c=this.v1,f=this.v2;return a.set(El(t,o.x,c.x,f.x),El(t,o.y,c.y,f.y),El(t,o.z,c.z,f.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jx extends Qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Dt){const a=n,o=this.points,c=(o.length-1)*t,f=Math.floor(c),h=c-f,p=o[f===0?f:f-1],m=o[f],g=o[f>o.length-2?o.length-1:f+1],v=o[f>o.length-3?o.length-1:f+2];return a.set(W_(h,p.x,m.x,g.x,v.x),W_(h,p.y,m.y,g.y,v.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Dt().fromArray(o))}return this}}var bp=Object.freeze({__proto__:null,ArcCurve:F2,CatmullRomCurve3:H2,CubicBezierCurve:Wx,CubicBezierCurve3:j2,EllipseCurve:Xp,LineCurve:qx,LineCurve3:Z2,QuadraticBezierCurve:Yx,QuadraticBezierCurve3:K2,SplineCurve:jx});class Q2 extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bp[a](n,t))}return this}getPoint(t,n){const a=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=a){const f=o[c]-a,h=this.curves[c],p=h.getLength(),m=p===0?0:1-f/p;return h.getPointAt(m,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let a=0,o=this.curves.length;a<o;a++)n+=this.curves[a].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let a;for(let o=0,c=this.curves;o<c.length;o++){const f=c[o],h=f.isEllipseCurve?t*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?t*f.points.length:t,p=f.getPoints(h);for(let m=0;m<p.length;m++){const g=p[m];a&&a.equals(g)||(n.push(g),a=g)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,a=this.curves.length;n<a;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(new bp[o.type]().fromJSON(o))}return this}}class q_ extends Q2{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,a=t.length;n<a;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const a=new qx(this.currentPoint.clone(),new Dt(t,n));return this.curves.push(a),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,a,o){const c=new Yx(this.currentPoint.clone(),new Dt(t,n),new Dt(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}bezierCurveTo(t,n,a,o,c,f){const h=new Wx(this.currentPoint.clone(),new Dt(t,n),new Dt(a,o),new Dt(c,f));return this.curves.push(h),this.currentPoint.set(c,f),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),a=new jx(n);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,a,o,c,f){const h=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+h,n+p,a,o,c,f),this}absarc(t,n,a,o,c,f){return this.absellipse(t,n,a,a,o,c,f),this}ellipse(t,n,a,o,c,f,h,p){const m=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+m,n+g,a,o,c,f,h,p),this}absellipse(t,n,a,o,c,f,h,p){const m=new Xp(t,n,a,o,c,f,h,p);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const g=m.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class On extends Pn{constructor(t=1,n=1,a=1,o=32,c=1,f=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:p};const m=this;o=Math.floor(o),c=Math.floor(c);const g=[],v=[],x=[],M=[];let E=0;const T=[],y=a/2;let _=0;O(),f===!1&&(t>0&&D(!0),n>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new Vn(v,3)),this.setAttribute("normal",new Vn(x,3)),this.setAttribute("uv",new Vn(M,2));function O(){const b=new I,Z=new I;let F=0;const z=(n-t)/a;for(let V=0;V<=c;V++){const L=[],R=V/c,H=R*(n-t)+t;for(let rt=0;rt<=o;rt++){const $=rt/o,tt=$*p+h,J=Math.sin(tt),U=Math.cos(tt);Z.x=H*J,Z.y=-R*a+y,Z.z=H*U,v.push(Z.x,Z.y,Z.z),b.set(J,z,U).normalize(),x.push(b.x,b.y,b.z),M.push($,1-R),L.push(E++)}T.push(L)}for(let V=0;V<o;V++)for(let L=0;L<c;L++){const R=T[L][V],H=T[L+1][V],rt=T[L+1][V+1],$=T[L][V+1];(t>0||L!==0)&&(g.push(R,H,$),F+=3),(n>0||L!==c-1)&&(g.push(H,rt,$),F+=3)}m.addGroup(_,F,0),_+=F}function D(b){const Z=E,F=new Dt,z=new I;let V=0;const L=b===!0?t:n,R=b===!0?1:-1;for(let rt=1;rt<=o;rt++)v.push(0,y*R,0),x.push(0,R,0),M.push(.5,.5),E++;const H=E;for(let rt=0;rt<=o;rt++){const tt=rt/o*p+h,J=Math.cos(tt),U=Math.sin(tt);z.x=L*U,z.y=y*R,z.z=L*J,v.push(z.x,z.y,z.z),x.push(0,R,0),F.x=J*.5+.5,F.y=U*.5*R+.5,M.push(F.x,F.y),E++}for(let rt=0;rt<o;rt++){const $=Z+rt,tt=H+rt;b===!0?g.push(tt,tt+1,$):g.push(tt+1,tt,$),V+=3}m.addGroup(_,V,b===!0?1:2),_+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends On{constructor(t=1,n=1,a=32,o=1,c=!1,f=0,h=Math.PI*2){super(0,t,n,a,o,c,f,h),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:a,heightSegments:o,openEnded:c,thetaStart:f,thetaLength:h}}static fromJSON(t){return new Ol(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zx extends q_{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let a=0,o=this.holes.length;a<o;a++)n[a]=this.holes[a].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,a=this.holes.length;n<a;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(new q_().fromJSON(o))}return this}}const J2={triangulate:function(r,t,n=2){const a=t&&t.length,o=a?t[0]*n:r.length;let c=Kx(r,0,o,n,!0);const f=[];if(!c||c.next===c.prev)return f;let h,p,m,g,v,x,M;if(a&&(c=iw(r,t,c,n)),r.length>80*n){h=m=r[0],p=g=r[1];for(let E=n;E<o;E+=n)v=r[E],x=r[E+1],v<h&&(h=v),x<p&&(p=x),v>m&&(m=v),x>g&&(g=x);M=Math.max(m-h,g-p),M=M!==0?32767/M:0}return Rl(c,f,n,h,p,M,0),f}};function Kx(r,t,n,a,o){let c,f;if(o===pw(r,t,n,a)>0)for(c=t;c<n;c+=a)f=Y_(c,r[c],r[c+1],f);else for(c=n-a;c>=t;c-=a)f=Y_(c,r[c],r[c+1],f);return f&&Vu(f,f.next)&&(Dl(f),f=f.next),f}function Qs(r,t){if(!r)return r;t||(t=r);let n=r,a;do if(a=!1,!n.steiner&&(Vu(n,n.next)||tn(n.prev,n,n.next)===0)){if(Dl(n),n=t=n.prev,n===n.next)break;a=!0}else n=n.next;while(a||n!==t);return t}function Rl(r,t,n,a,o,c,f){if(!r)return;!f&&c&&lw(r,a,o,c);let h=r,p,m;for(;r.prev!==r.next;){if(p=r.prev,m=r.next,c?tw(r,a,o,c):$2(r)){t.push(p.i/n|0),t.push(r.i/n|0),t.push(m.i/n|0),Dl(r),r=m.next,h=m.next;continue}if(r=m,r===h){f?f===1?(r=ew(Qs(r),t,n),Rl(r,t,n,a,o,c,2)):f===2&&nw(r,t,n,a,o,c):Rl(Qs(r),t,n,a,o,c,1);break}}}function $2(r){const t=r.prev,n=r,a=r.next;if(tn(t,n,a)>=0)return!1;const o=t.x,c=n.x,f=a.x,h=t.y,p=n.y,m=a.y,g=o<c?o<f?o:f:c<f?c:f,v=h<p?h<m?h:m:p<m?p:m,x=o>c?o>f?o:f:c>f?c:f,M=h>p?h>m?h:m:p>m?p:m;let E=a.next;for(;E!==t;){if(E.x>=g&&E.x<=x&&E.y>=v&&E.y<=M&&eo(o,h,c,p,f,m,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function tw(r,t,n,a){const o=r.prev,c=r,f=r.next;if(tn(o,c,f)>=0)return!1;const h=o.x,p=c.x,m=f.x,g=o.y,v=c.y,x=f.y,M=h<p?h<m?h:m:p<m?p:m,E=g<v?g<x?g:x:v<x?v:x,T=h>p?h>m?h:m:p>m?p:m,y=g>v?g>x?g:x:v>x?v:x,_=Ap(M,E,t,n,a),O=Ap(T,y,t,n,a);let D=r.prevZ,b=r.nextZ;for(;D&&D.z>=_&&b&&b.z<=O;){if(D.x>=M&&D.x<=T&&D.y>=E&&D.y<=y&&D!==o&&D!==f&&eo(h,g,p,v,m,x,D.x,D.y)&&tn(D.prev,D,D.next)>=0||(D=D.prevZ,b.x>=M&&b.x<=T&&b.y>=E&&b.y<=y&&b!==o&&b!==f&&eo(h,g,p,v,m,x,b.x,b.y)&&tn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;D&&D.z>=_;){if(D.x>=M&&D.x<=T&&D.y>=E&&D.y<=y&&D!==o&&D!==f&&eo(h,g,p,v,m,x,D.x,D.y)&&tn(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;b&&b.z<=O;){if(b.x>=M&&b.x<=T&&b.y>=E&&b.y<=y&&b!==o&&b!==f&&eo(h,g,p,v,m,x,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ew(r,t,n){let a=r;do{const o=a.prev,c=a.next.next;!Vu(o,c)&&Qx(o,a,a.next,c)&&Cl(o,c)&&Cl(c,o)&&(t.push(o.i/n|0),t.push(a.i/n|0),t.push(c.i/n|0),Dl(a),Dl(a.next),a=r=c),a=a.next}while(a!==r);return Qs(a)}function nw(r,t,n,a,o,c){let f=r;do{let h=f.next.next;for(;h!==f.prev;){if(f.i!==h.i&&fw(f,h)){let p=Jx(f,h);f=Qs(f,f.next),p=Qs(p,p.next),Rl(f,t,n,a,o,c,0),Rl(p,t,n,a,o,c,0);return}h=h.next}f=f.next}while(f!==r)}function iw(r,t,n,a){const o=[];let c,f,h,p,m;for(c=0,f=t.length;c<f;c++)h=t[c]*a,p=c<f-1?t[c+1]*a:r.length,m=Kx(r,h,p,a,!1),m===m.next&&(m.steiner=!0),o.push(uw(m));for(o.sort(aw),c=0;c<o.length;c++)n=sw(o[c],n);return n}function aw(r,t){return r.x-t.x}function sw(r,t){const n=rw(r,t);if(!n)return t;const a=Jx(n,r);return Qs(a,a.next),Qs(n,n.next)}function rw(r,t){let n=t,a=-1/0,o;const c=r.x,f=r.y;do{if(f<=n.y&&f>=n.next.y&&n.next.y!==n.y){const x=n.x+(f-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(x<=c&&x>a&&(a=x,o=n.x<n.next.x?n:n.next,x===c))return o}n=n.next}while(n!==t);if(!o)return null;const h=o,p=o.x,m=o.y;let g=1/0,v;n=o;do c>=n.x&&n.x>=p&&c!==n.x&&eo(f<m?c:a,f,p,m,f<m?a:c,f,n.x,n.y)&&(v=Math.abs(f-n.y)/(c-n.x),Cl(n,r)&&(v<g||v===g&&(n.x>o.x||n.x===o.x&&ow(o,n)))&&(o=n,g=v)),n=n.next;while(n!==h);return o}function ow(r,t){return tn(r.prev,r,t.prev)<0&&tn(t.next,r,r.next)<0}function lw(r,t,n,a){let o=r;do o.z===0&&(o.z=Ap(o.x,o.y,t,n,a)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,cw(o)}function cw(r){let t,n,a,o,c,f,h,p,m=1;do{for(n=r,r=null,c=null,f=0;n;){for(f++,a=n,h=0,t=0;t<m&&(h++,a=a.nextZ,!!a);t++);for(p=m;h>0||p>0&&a;)h!==0&&(p===0||!a||n.z<=a.z)?(o=n,n=n.nextZ,h--):(o=a,a=a.nextZ,p--),c?c.nextZ=o:r=o,o.prevZ=c,c=o;n=a}c.nextZ=null,m*=2}while(f>1);return r}function Ap(r,t,n,a,o){return r=(r-n)*o|0,t=(t-a)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function uw(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function eo(r,t,n,a,o,c,f,h){return(o-f)*(t-h)>=(r-f)*(c-h)&&(r-f)*(a-h)>=(n-f)*(t-h)&&(n-f)*(c-h)>=(o-f)*(a-h)}function fw(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!hw(r,t)&&(Cl(r,t)&&Cl(t,r)&&dw(r,t)&&(tn(r.prev,r,t.prev)||tn(r,t.prev,t))||Vu(r,t)&&tn(r.prev,r,r.next)>0&&tn(t.prev,t,t.next)>0)}function tn(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function Vu(r,t){return r.x===t.x&&r.y===t.y}function Qx(r,t,n,a){const o=yu(tn(r,t,n)),c=yu(tn(r,t,a)),f=yu(tn(n,a,r)),h=yu(tn(n,a,t));return!!(o!==c&&f!==h||o===0&&xu(r,n,t)||c===0&&xu(r,a,t)||f===0&&xu(n,r,a)||h===0&&xu(n,t,a))}function xu(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function yu(r){return r>0?1:r<0?-1:0}function hw(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&Qx(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function Cl(r,t){return tn(r.prev,r,r.next)<0?tn(r,t,r.next)>=0&&tn(r,r.prev,t)>=0:tn(r,t,r.prev)<0||tn(r,r.next,t)<0}function dw(r,t){let n=r,a=!1;const o=(r.x+t.x)/2,c=(r.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==r);return a}function Jx(r,t){const n=new wp(r.i,r.x,r.y),a=new wp(t.i,t.x,t.y),o=r.next,c=t.prev;return r.next=t,t.prev=r,n.next=o,o.prev=n,a.next=n,n.prev=a,c.next=a,a.prev=c,a}function Y_(r,t,n,a){const o=new wp(r,t,n);return a?(o.next=a.next,o.prev=a,a.next.prev=o,a.next=o):(o.prev=o,o.next=o),o}function Dl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wp(r,t,n){this.i=r,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pw(r,t,n,a){let o=0;for(let c=t,f=n-a;c<n;c+=a)o+=(r[f]-r[c])*(r[c+1]+r[f+1]),f=c;return o}class bl{static area(t){const n=t.length;let a=0;for(let o=n-1,c=0;c<n;o=c++)a+=t[o].x*t[c].y-t[c].x*t[o].y;return a*.5}static isClockWise(t){return bl.area(t)<0}static triangulateShape(t,n){const a=[],o=[],c=[];j_(t),Z_(a,t);let f=t.length;n.forEach(j_);for(let p=0;p<n.length;p++)o.push(f),f+=n[p].length,Z_(a,n[p]);const h=J2.triangulate(a,o);for(let p=0;p<h.length;p+=3)c.push(h.slice(p,p+3));return c}}function j_(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Z_(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}class qp extends Pn{constructor(t=new Zx([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const a=this,o=[],c=[];for(let h=0,p=t.length;h<p;h++){const m=t[h];f(m)}this.setAttribute("position",new Vn(o,3)),this.setAttribute("uv",new Vn(c,2)),this.computeVertexNormals();function f(h){const p=[],m=n.curveSegments!==void 0?n.curveSegments:12,g=n.steps!==void 0?n.steps:1,v=n.depth!==void 0?n.depth:1;let x=n.bevelEnabled!==void 0?n.bevelEnabled:!0,M=n.bevelThickness!==void 0?n.bevelThickness:.2,E=n.bevelSize!==void 0?n.bevelSize:M-.1,T=n.bevelOffset!==void 0?n.bevelOffset:0,y=n.bevelSegments!==void 0?n.bevelSegments:3;const _=n.extrudePath,O=n.UVGenerator!==void 0?n.UVGenerator:mw;let D,b=!1,Z,F,z,V;_&&(D=_.getSpacedPoints(g),b=!0,x=!1,Z=_.computeFrenetFrames(g,!1),F=new I,z=new I,V=new I),x||(y=0,M=0,E=0,T=0);const L=h.extractPoints(m);let R=L.shape;const H=L.holes;if(!bl.isClockWise(R)){R=R.reverse();for(let St=0,Lt=H.length;St<Lt;St++){const B=H[St];bl.isClockWise(B)&&(H[St]=B.reverse())}}const $=bl.triangulateShape(R,H),tt=R;for(let St=0,Lt=H.length;St<Lt;St++){const B=H[St];R=R.concat(B)}function J(St,Lt,B){return Lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),St.clone().addScaledVector(Lt,B)}const U=R.length,X=$.length;function W(St,Lt,B){let Qt,At,qt;const Ut=St.x-Lt.x,re=St.y-Lt.y,kt=B.x-St.x,N=B.y-St.y,A=Ut*Ut+re*re,at=Ut*N-re*kt;if(Math.abs(at)>Number.EPSILON){const ht=Math.sqrt(A),Tt=Math.sqrt(kt*kt+N*N),vt=Lt.x-re/ht,Kt=Lt.y+Ut/ht,Nt=B.x-N/Tt,Wt=B.y+kt/Tt,ye=((Nt-vt)*N-(Wt-Kt)*kt)/(Ut*N-re*kt);Qt=vt+Ut*ye-St.x,At=Kt+re*ye-St.y;const Rt=Qt*Qt+At*At;if(Rt<=2)return new Dt(Qt,At);qt=Math.sqrt(Rt/2)}else{let ht=!1;Ut>Number.EPSILON?kt>Number.EPSILON&&(ht=!0):Ut<-Number.EPSILON?kt<-Number.EPSILON&&(ht=!0):Math.sign(re)===Math.sign(N)&&(ht=!0),ht?(Qt=-re,At=Ut,qt=Math.sqrt(A)):(Qt=Ut,At=re,qt=Math.sqrt(A/2))}return new Dt(Qt/qt,At/qt)}const yt=[];for(let St=0,Lt=tt.length,B=Lt-1,Qt=St+1;St<Lt;St++,B++,Qt++)B===Lt&&(B=0),Qt===Lt&&(Qt=0),yt[St]=W(tt[St],tt[B],tt[Qt]);const bt=[];let P,it=yt.concat();for(let St=0,Lt=H.length;St<Lt;St++){const B=H[St];P=[];for(let Qt=0,At=B.length,qt=At-1,Ut=Qt+1;Qt<At;Qt++,qt++,Ut++)qt===At&&(qt=0),Ut===At&&(Ut=0),P[Qt]=W(B[Qt],B[qt],B[Ut]);bt.push(P),it=it.concat(P)}for(let St=0;St<y;St++){const Lt=St/y,B=M*Math.cos(Lt*Math.PI/2),Qt=E*Math.sin(Lt*Math.PI/2)+T;for(let At=0,qt=tt.length;At<qt;At++){const Ut=J(tt[At],yt[At],Qt);pt(Ut.x,Ut.y,-B)}for(let At=0,qt=H.length;At<qt;At++){const Ut=H[At];P=bt[At];for(let re=0,kt=Ut.length;re<kt;re++){const N=J(Ut[re],P[re],Qt);pt(N.x,N.y,-B)}}}const Mt=E+T;for(let St=0;St<U;St++){const Lt=x?J(R[St],it[St],Mt):R[St];b?(z.copy(Z.normals[0]).multiplyScalar(Lt.x),F.copy(Z.binormals[0]).multiplyScalar(Lt.y),V.copy(D[0]).add(z).add(F),pt(V.x,V.y,V.z)):pt(Lt.x,Lt.y,0)}for(let St=1;St<=g;St++)for(let Lt=0;Lt<U;Lt++){const B=x?J(R[Lt],it[Lt],Mt):R[Lt];b?(z.copy(Z.normals[St]).multiplyScalar(B.x),F.copy(Z.binormals[St]).multiplyScalar(B.y),V.copy(D[St]).add(z).add(F),pt(V.x,V.y,V.z)):pt(B.x,B.y,v/g*St)}for(let St=y-1;St>=0;St--){const Lt=St/y,B=M*Math.cos(Lt*Math.PI/2),Qt=E*Math.sin(Lt*Math.PI/2)+T;for(let At=0,qt=tt.length;At<qt;At++){const Ut=J(tt[At],yt[At],Qt);pt(Ut.x,Ut.y,v+B)}for(let At=0,qt=H.length;At<qt;At++){const Ut=H[At];P=bt[At];for(let re=0,kt=Ut.length;re<kt;re++){const N=J(Ut[re],P[re],Qt);b?pt(N.x,N.y+D[g-1].y,D[g-1].x+B):pt(N.x,N.y,v+B)}}}K(),ot();function K(){const St=o.length/3;if(x){let Lt=0,B=U*Lt;for(let Qt=0;Qt<X;Qt++){const At=$[Qt];Ot(At[2]+B,At[1]+B,At[0]+B)}Lt=g+y*2,B=U*Lt;for(let Qt=0;Qt<X;Qt++){const At=$[Qt];Ot(At[0]+B,At[1]+B,At[2]+B)}}else{for(let Lt=0;Lt<X;Lt++){const B=$[Lt];Ot(B[2],B[1],B[0])}for(let Lt=0;Lt<X;Lt++){const B=$[Lt];Ot(B[0]+U*g,B[1]+U*g,B[2]+U*g)}}a.addGroup(St,o.length/3-St,0)}function ot(){const St=o.length/3;let Lt=0;mt(tt,Lt),Lt+=tt.length;for(let B=0,Qt=H.length;B<Qt;B++){const At=H[B];mt(At,Lt),Lt+=At.length}a.addGroup(St,o.length/3-St,1)}function mt(St,Lt){let B=St.length;for(;--B>=0;){const Qt=B;let At=B-1;At<0&&(At=St.length-1);for(let qt=0,Ut=g+y*2;qt<Ut;qt++){const re=U*qt,kt=U*(qt+1),N=Lt+Qt+re,A=Lt+At+re,at=Lt+At+kt,ht=Lt+Qt+kt;Xt(N,A,at,ht)}}}function pt(St,Lt,B){p.push(St),p.push(Lt),p.push(B)}function Ot(St,Lt,B){se(St),se(Lt),se(B);const Qt=o.length/3,At=O.generateTopUV(a,o,Qt-3,Qt-2,Qt-1);Se(At[0]),Se(At[1]),Se(At[2])}function Xt(St,Lt,B,Qt){se(St),se(Lt),se(Qt),se(Lt),se(B),se(Qt);const At=o.length/3,qt=O.generateSideWallUV(a,o,At-6,At-3,At-2,At-1);Se(qt[0]),Se(qt[1]),Se(qt[3]),Se(qt[1]),Se(qt[2]),Se(qt[3])}function se(St){o.push(p[St*3+0]),o.push(p[St*3+1]),o.push(p[St*3+2])}function Se(St){c.push(St.x),c.push(St.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,a=this.parameters.options;return gw(n,a,t)}static fromJSON(t,n){const a=[];for(let c=0,f=t.shapes.length;c<f;c++){const h=n[t.shapes[c]];a.push(h)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new bp[o.type]().fromJSON(o)),new qp(a,t.options)}}const mw={generateTopUV:function(r,t,n,a,o){const c=t[n*3],f=t[n*3+1],h=t[a*3],p=t[a*3+1],m=t[o*3],g=t[o*3+1];return[new Dt(c,f),new Dt(h,p),new Dt(m,g)]},generateSideWallUV:function(r,t,n,a,o,c){const f=t[n*3],h=t[n*3+1],p=t[n*3+2],m=t[a*3],g=t[a*3+1],v=t[a*3+2],x=t[o*3],M=t[o*3+1],E=t[o*3+2],T=t[c*3],y=t[c*3+1],_=t[c*3+2];return Math.abs(h-g)<Math.abs(f-m)?[new Dt(f,1-p),new Dt(m,1-v),new Dt(x,1-E),new Dt(T,1-_)]:[new Dt(h,1-p),new Dt(g,1-v),new Dt(M,1-E),new Dt(y,1-_)]}};function gw(r,t,n){if(n.shapes=[],Array.isArray(r))for(let a=0,o=r.length;a<o;a++){const c=r[a];n.shapes.push(c.uuid)}else n.shapes.push(r.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class Ea extends Pn{constructor(t=1,n=32,a=16,o=0,c=Math.PI*2,f=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:c,thetaStart:f,thetaLength:h},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const p=Math.min(f+h,Math.PI);let m=0;const g=[],v=new I,x=new I,M=[],E=[],T=[],y=[];for(let _=0;_<=a;_++){const O=[],D=_/a;let b=0;_===0&&f===0?b=.5/n:_===a&&p===Math.PI&&(b=-.5/n);for(let Z=0;Z<=n;Z++){const F=Z/n;v.x=-t*Math.cos(o+F*c)*Math.sin(f+D*h),v.y=t*Math.cos(f+D*h),v.z=t*Math.sin(o+F*c)*Math.sin(f+D*h),E.push(v.x,v.y,v.z),x.copy(v).normalize(),T.push(x.x,x.y,x.z),y.push(F+b,1-D),O.push(m++)}g.push(O)}for(let _=0;_<a;_++)for(let O=0;O<n;O++){const D=g[_][O+1],b=g[_][O],Z=g[_+1][O],F=g[_+1][O+1];(_!==0||f>0)&&M.push(D,b,F),(_!==a-1||p<Math.PI)&&M.push(b,Z,F)}this.setIndex(M),this.setAttribute("position",new Vn(E,3)),this.setAttribute("normal",new Vn(T,3)),this.setAttribute("uv",new Vn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ye extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sx,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yp extends pn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class vw extends Yp{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const Pd=new Ze,K_=new I,Q_=new I;class _w{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hp,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;K_.setFromMatrixPosition(t.matrixWorld),n.position.copy(K_),Q_.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Q_),n.updateMatrixWorld(),Pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Pd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xw extends _w{constructor(){super(new Ox(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yw extends Yp{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new xw}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sw extends Yp{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class J_{constructor(t=1,n=0,a=0){return this.radius=t,this.phi=n,this.theta=a,this}set(t,n,a){return this.radius=t,this.phi=n,this.theta=a,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,a){return this.radius=Math.sqrt(t*t+n*n+a*a),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,a),this.phi=Math.acos(Tn(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Mw extends Js{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lp);const $_={type:"change"},jp={type:"start"},$x={type:"end"},Su=new Fu,tx=new cs,Ew=Math.cos(70*Nn.DEG2RAD),_n=new I,ni=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zd=1e-6;class Tw extends Mw{constructor(t,n=null){super(t,n),this.state=We.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:no.ROTATE,MIDDLE:no.DOLLY,RIGHT:no.PAN},this.touches={ONE:$r.ROTATE,TWO:$r.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Zi,this._lastTargetPosition=new I,this._quat=new Zi().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new J_,this._sphericalDelta=new J_,this._scale=1,this._panOffset=new I,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new I,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Aw.bind(this),this._onPointerDown=bw.bind(this),this._onPointerUp=ww.bind(this),this._onContextMenu=Ow.bind(this),this._onMouseWheel=Dw.bind(this),this._onKeyDown=Lw.bind(this),this._onTouchStart=Uw.bind(this),this._onTouchMove=Nw.bind(this),this._onMouseDown=Rw.bind(this),this._onMouseMove=Cw.bind(this),this._interceptControlDown=Pw.bind(this),this._interceptControlUp=zw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($_),this.update(),this.state=We.NONE}update(t=null){const n=this.object.position;_n.copy(n).sub(this.target),_n.applyQuaternion(this._quat),this._spherical.setFromVector3(_n),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(a)&&isFinite(o)&&(a<-Math.PI?a+=ni:a>Math.PI&&(a-=ni),o<-Math.PI?o+=ni:o>Math.PI&&(o-=ni),a<=o?this._spherical.theta=Math.max(a,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+o)/2?Math.max(a,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=f!=this._spherical.radius}if(_n.setFromSpherical(this._spherical),_n.applyQuaternion(this._quatInverse),n.copy(this.target).add(_n),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const h=_n.length();f=this._clampDistance(h*this._scale);const p=h-f;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const h=new I(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new I(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(h),this.object.updateMatrixWorld(),f=_n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(Su.origin.copy(this.object.position),Su.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Su.direction))<Ew?this.object.lookAt(this.target):(tx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Su.intersectPlane(tx,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zd||this._lastTargetPosition.distanceToSquared(this.target)>zd?(this.dispatchEvent($_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ni/60*this.autoRotateSpeed*t:ni/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){_n.setFromMatrixColumn(n,0),_n.multiplyScalar(-t),this._panOffset.add(_n)}_panUp(t,n){this.screenSpacePanning===!0?_n.setFromMatrixColumn(n,1):(_n.setFromMatrixColumn(n,0),_n.crossVectors(this.object.up,_n)),_n.multiplyScalar(t),this._panOffset.add(_n)}_pan(t,n){const a=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;_n.copy(o).sub(this.target);let c=_n.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/a.clientHeight,this.object.matrix),this._panUp(2*n*c/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),o=t-a.left,c=n-a.top,f=a.width,h=a.height;this._mouse.x=o/f*2-1,this._mouse.y=-(c/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/n.clientHeight),this._rotateUp(ni*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateStart.set(a,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panStart.set(a,o)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,o=t.pageY-n.y,c=Math.sqrt(a*a+o*o);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const a=this._getSecondPointerPosition(t),o=.5*(t.pageX+a.x),c=.5*(t.pageY+a.y);this._rotateEnd.set(o,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/n.clientHeight),this._rotateUp(ni*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._panEnd.set(a,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),a=t.pageX-n.x,o=t.pageY-n.y,c=Math.sqrt(a*a+o*o);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(t.pageX+n.x)*.5,h=(t.pageY+n.y)*.5;this._updateZoomParameters(f,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Dt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,a={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function bw(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function Aw(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function ww(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($x),this.state=We.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Rw(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case no.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=We.DOLLY;break;case no.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=We.ROTATE}break;case no.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(jp)}function Cw(r){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function Dw(r){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(r.preventDefault(),this.dispatchEvent(jp),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent($x))}function Lw(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function Uw(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case $r.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=We.TOUCH_ROTATE;break;case $r.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case $r.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=We.TOUCH_DOLLY_PAN;break;case $r.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(jp)}function Nw(r){switch(this._trackPointer(r),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=We.NONE}}function Ow(r){this.enabled!==!1&&r.preventDefault()}function Pw(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zw(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ys=3986e11,Yn=6371e3,Bi=9.80665,so={name:"文昌航天发射场",lat:19.6,lon:110.9,groundAlt:4,padTopAlt:9.5},Gs=so.padTopAlt-so.groundAlt,Vt={dia:4.37,fairingDia:5.2,fairingLen:16,s1Len:41,interLen:3,s2Len:12,totalLen:72,s1Dry:28e3,s1Prop:245e3,s1Reserve:4e4,s2Dry:6500,s2Prop:118e3,fairingMass:2500,satMass:5e3,n1:9,eng1SL:6e5,eng1Vac:665e3,isp1SL:300,isp1Vac:335,n2:4,eng2Vac:32e4,isp2Vac:348,minThr:.4,targetApo:2e5,targetPeri:192e3,stagingV:1600,qLimit:3e4,gLimit:4.3},us={x0:5e4,deckAlt:9.5,len:92,wid:52};function Bw(){return Vt.s1Dry+Vt.s1Prop+Vt.s2Dry+Vt.s2Prop+Vt.fairingMass+Vt.satMass}const Mu=[[0,101325,288,8440],[11e3,22632,217,6360],[25e3,2549,222,6510],[47e3,120.4,271,7920],[71e3,3.96,217,6350],[1e5,.032,200,5900],[15e4,45e-7,634,25e3]];function Jr(r){if(r<0&&(r=0),r>4e5)return{rho:0,p:0,T:800,a:700};let t=Mu[0];for(let f=Mu.length-1;f>=0;f--)if(r>=Mu[f][0]){t=Mu[f];break}const n=t[1]*Math.exp(-(r-t[0])/t[3]),a=t[2],o=n/(287.05*a),c=Math.sqrt(1.4*287.05*a);return{rho:o,p:n,T:a,a:c}}const Rp=101325;function Iw(r,t=.32){return r<.8?t:r<1.25?t+(.78-t)*(r-.8)/.45:r<5?.78-(.78-t*.85)*(r-1.25)/3.75:t*.85}function Eu(r,t,n){const a=r.clone().sub(n),o=a.length(),f=t.lengthSq()/2-Ys/o,h=a.clone().cross(t),p=t.clone().cross(h).divideScalar(Ys).sub(a.clone().divideScalar(o)),m=p.length(),g={a:0,e:0,rApo:o,rPeri:o,apoAlt:o-Yn,periAlt:o-Yn,tToApo:0,period:0,hVec:h,eVec:p,valid:!1};if(f>=-1e-8)return{...g,rApo:1/0,apoAlt:1/0};const v=-Ys/(2*f),x=v*(1+m),M=v*(1-m),E=Math.sqrt(Ys/(v*v*v)),T=2*Math.PI/E;let y=Math.acos(Math.min(1,Math.max(-1,p.dot(a)/(m*o+1e-12))));a.dot(t)<0&&(y=2*Math.PI-y);const _=Math.atan2(Math.sqrt(Math.max(0,1-m*m))*Math.sin(y),m+Math.cos(y));let O=_-m*Math.sin(_);O<0&&(O+=2*Math.PI);let D=(Math.PI-O)/E;return D<0&&(D+=T),{a:v,e:m,rApo:x,rPeri:M,apoAlt:x-Yn,periAlt:M-Yn,tToApo:D,period:T,hVec:h,eVec:p,valid:!0}}class Bd{constructor(){Et(this,"pos",new I);Et(this,"vel",new I);Et(this,"quat",new Zi);Et(this,"phase","");Et(this,"throttle",0);Et(this,"thrustN",0);Et(this,"alt",0);Et(this,"vmag",0);Et(this,"vv",0);Et(this,"q",0);Et(this,"mach",0);Et(this,"accG",0)}}const Fw=new I,ex=new Zi,nx=new I(0,1,0);class Hw{constructor(){Et(this,"t",-8);Et(this,"running",!1);Et(this,"EC",new I(0,-6371004,0));Et(this,"core",new Bd);Et(this,"s1",null);Et(this,"sat",null);Et(this,"s1Prop",Vt.s1Prop);Et(this,"s2Prop",Vt.s2Prop);Et(this,"s1Attached",!0);Et(this,"fairingOn",!0);Et(this,"satAttached",!0);Et(this,"events",[]);Et(this,"banner",null);Et(this,"sepTimer",-1);Et(this,"s2IgTimer",-1);Et(this,"deployTimer",-1);Et(this,"flipTimer",-1);Et(this,"maxQPeak",0);Et(this,"maxQDone",!1);Et(this,"finsOut",!1);Et(this,"legsOut",!1);Et(this,"fairingSepped",!1);Et(this,"panelStart",-1);Et(this,"entryDv",0);Et(this,"entryDone",!1);Et(this,"singleEng",!1);Et(this,"landedOk",null);Et(this,"landRel",new I);Et(this,"s2Elems",null);Et(this,"orbitFinal",null);Et(this,"boostbackDir",new I(-1,.12,0).normalize());Et(this,"predCache",{x:0,z:0,t:-99});Et(this,"missionDone",!1);Et(this,"ship",{x:us.x0,z:0});Et(this,"hist",{t:[],alt:[],vel:[]});Et(this,"histNext",0);this.core.pos.set(0,Gs,0),this.core.phase="PAD",this.updateDerived(this.core,21.2)}upAt(t){return t.clone().sub(this.EC).normalize()}altAt(t){return t.distanceTo(this.EC)-Yn}eastAt(t){const n=this.upAt(t);return new I(1,0,0).addScaledVector(n,-n.x).normalize()}coreMass(){let t=Vt.s2Dry+this.s2Prop;return this.s1Attached&&(t+=Vt.s1Dry+this.s1Prop),this.fairingOn&&(t+=Vt.fairingMass),this.satAttached&&(t+=Vt.satMass),t}s1Mass(){return Vt.s1Dry+this.s1Prop}ev(t,n=!1,a=!0){const o={t:this.t,text:t,major:n,good:a};this.events.push(o),n&&(this.banner=o)}eng1(t){return Vt.eng1Vac-(Vt.eng1Vac-Vt.eng1SL)*t/Rp}isp1(t){return Vt.isp1Vac-(Vt.isp1Vac-Vt.isp1SL)*t/Rp}steer(t,n,a,o){ex.setFromUnitVectors(nx,n.clone().normalize()),t.quat.rotateTowards(ex,Nn.degToRad(a)*o)}axisOf(t){return Fw.copy(nx).applyQuaternion(t.quat).clone()}updateDerived(t,n){t.alt=this.altAt(t.pos),t.vmag=t.vel.length();const a=this.upAt(t.pos);t.vv=t.vel.dot(a);const{rho:o,a:c}=Jr(t.alt);t.q=.5*o*t.vmag*t.vmag,t.mach=t.vmag/c}integrate(t,n,a,o,c,f,h){const p=t.pos.clone().sub(this.EC),m=p.length(),g=p.multiplyScalar(-Ys/(m*m*m));g.addScaledVector(o,1/a);const{rho:v}=Jr(t.alt);if(v>1e-10&&t.vmag>.1){const x=.5*v*t.vmag*c*f/a;g.addScaledVector(t.vel,-x)}h&&g.add(h),t.accG=g.clone().add(t.pos.clone().sub(this.EC).normalize().multiplyScalar(Ys/(m*m))).length()/Bi,t.vel.addScaledVector(g,n),t.pos.addScaledVector(t.vel,n)}predictImpact(t,n){if(this.t-this.predCache.t<.4)return this.predCache;const a=t.pos.clone(),o=t.vel.clone();for(let c=0;c<900;c++){const f=a.clone().sub(this.EC),h=f.length(),p=h-Yn;if(p<=us.deckAlt)break;const m=p>25e3?4:p>5e3?2:1,g=f.multiplyScalar(-Ys/(h*h*h)),{rho:v}=Jr(p),x=o.length();v>1e-10&&x>1&&g.addScaledVector(o,-.5*v*x*1.15*15/n),o.addScaledVector(g,m),a.addScaledVector(o,m)}return this.predCache={x:a.x,z:a.z,t:this.t},this.predCache}step(t){this.running&&(this.t+=t,this.stepCore(t),this.s1&&this.stepS1(t),this.sat&&this.stepSat(t),this.stepShip(t),this.t>=this.histNext&&this.t>=0&&(this.histNext=this.t+1,this.hist.t.push(this.t),this.hist.alt.push(this.core.alt),this.hist.vel.push(this.core.vmag),this.hist.t.length>4e3&&(this.hist.t.shift(),this.hist.alt.shift(),this.hist.vel.shift())),this.panelStart<0&&this.sat&&this.t>this.deployTimer+3&&(this.panelStart=this.t),!this.missionDone&&this.sat&&this.s1&&(this.s1.phase==="LANDED"||this.s1.phase==="FAILED")&&(this.missionDone=!0,this.landedOk&&this.ev("任务圆满成功：卫星入轨 + 一级海上回收成功",!0)))}stepCore(t){const n=this.core,a=this.upAt(n.pos),o=this.coreMass(),c=this.fairingOn?Math.PI*(Vt.fairingDia/2)**2:Math.PI*(Vt.dia/2)**2,{p:f}=Jr(n.alt);let h=a.clone(),p=0,m=5,g=this.s1Attached?1:2;switch(n.phase){case"PAD":{this.t>=-3&&(p=Math.min(1,(this.t+3)/2.6)),this.t>=-3&&this.t<-2.9&&!this.events.some(E=>E.text.includes("点火"))&&this.ev("一级 9 机点火",!0),this.t>=0&&(n.phase="ASCENT",this.ev("起飞！CZ-12B 离架",!0)),n.vel.set(0,0,0),n.throttle=p,n.thrustN=p*Vt.n1*this.eng1(f),this.updateDerived(n,c);return}case"ASCENT":{p=1,n.q>Vt.qLimit&&(p=Math.min(p,Math.max(.55,1-(n.q-Vt.qLimit)/18e3)));const E=Vt.n1*this.eng1(f);E/(o*Bi)*1>Vt.gLimit&&(p=Math.min(p,Vt.gLimit*o*Bi/E));const T=this.eastAt(n.pos);if(n.alt<250||n.vmag<45)h=a.clone();else if(Math.acos(Math.min(1,Math.max(-1,n.vel.clone().normalize().dot(a))))<Nn.degToRad(20)){const _=Nn.degToRad(Math.min(20,(n.vmag-45)/12));h=a.clone().multiplyScalar(Math.cos(_)).addScaledVector(T,Math.sin(_)),m=4}else h=n.vel.clone().normalize(),m=5;n.q>this.maxQPeak&&(this.maxQPeak=n.q),!this.maxQDone&&this.maxQPeak>15e3&&n.q<this.maxQPeak-800&&(this.maxQDone=!0,this.ev(`Max-Q 最大动压 ${(this.maxQPeak/1e3).toFixed(1)} kPa`,!0)),(n.vmag>=Vt.stagingV||this.s1Prop<=Vt.s1Reserve)&&(n.phase="MECO",this.sepTimer=this.t+3,this.ev(`MECO 一级主发动机关机（v=${n.vmag.toFixed(0)} m/s, h=${(n.alt/1e3).toFixed(1)} km）`,!0),p=0);break}case"MECO":{h=n.vel.clone().normalize(),p=0,this.t>=this.sepTimer&&this.separate();break}case"S2_WAIT":{h=n.vel.clone().normalize(),p=0,g=2,this.t>=this.s2IgTimer&&(n.phase="S2_BURN1",this.ev("二级 4 机点火（一段）",!0));break}case"S2_BURN1":{g=2,p=1,m=8;const E=Eu(n.pos,n.vel,this.EC);this.s2Elems=E;const T=this.eastAt(n.pos),y=n.vel.clone().addScaledVector(a,-n.vv),_=y.lengthSq()>1?y.normalize():T,O=E.valid?E.tToApo:0;let D=Nn.clamp((70-O)*.5,-2,32);n.vv<60&&(D=Math.max(D,Nn.clamp((60-n.vv)*.3,0,42)));const b=Nn.degToRad(D);h=_.multiplyScalar(Math.cos(b)).addScaledVector(a,Math.sin(b)).normalize(),this.fairingOn&&n.alt>11e4&&(this.fairingOn=!1,this.fairingSepped=!0,this.ev("整流罩分离",!0)),E.valid&&E.apoAlt>=Vt.targetApo&&(n.phase="COAST1",p=0,this.ev(`SECO-1 二级一次关机（远地点 ${(E.apoAlt/1e3).toFixed(0)} km）`,!0)),this.s2Prop<=300&&(n.phase="COAST1",p=0,this.ev("SECO-1（推进剂耗尽保护）",!0,!1));break}case"COAST1":{g=2,p=0,m=6,h=n.vel.clone().normalize();const E=Eu(n.pos,n.vel,this.EC);this.s2Elems=E,E.valid&&E.apoAlt>15e4&&E.tToApo<26&&(n.phase="S2_BURN2",this.ev("二级二次点火（圆化）",!0));break}case"S2_BURN2":{g=2,p=1,m=8,h=n.vel.clone().normalize();const E=Eu(n.pos,n.vel,this.EC);this.s2Elems=E,(E.valid&&E.periAlt>=Vt.targetPeri||this.s2Prop<=120)&&(n.phase="ORBIT",p=0,this.orbitFinal=E,this.deployTimer=this.t+12,this.ev(`SECO-2 入轨成功：${(E.periAlt/1e3).toFixed(0)} × ${(E.apoAlt/1e3).toFixed(0)} km`,!0));break}case"ORBIT":{g=2,p=0,h=n.vel.clone().normalize(),this.s2Elems=Eu(n.pos,n.vel,this.EC),this.satAttached&&this.t>=this.deployTimer&&(this.satAttached=!1,this.sat=new Bd,this.sat.pos.copy(n.pos).addScaledVector(this.axisOf(n),Vt.s2Len+2),this.sat.vel.copy(n.vel).addScaledVector(this.axisOf(n),.6),this.sat.quat.copy(n.quat),this.sat.phase="ORBIT",n.vel.addScaledVector(this.axisOf(n),-.25),this.ev("星箭分离：卫星入轨",!0));break}}this.steer(n,h,m,t);const v=this.axisOf(n);let x=0;if(p>.01)if(g===1&&this.s1Prop>0){p=Math.max(p,Vt.minThr),x=p*Vt.n1*this.eng1(f);const E=x/(this.isp1(f)*Bi);this.s1Prop=Math.max(0,this.s1Prop-E*t)}else if(g===2&&this.s2Prop>0){x=p*Vt.n2*Vt.eng2Vac;const E=x/(Vt.isp2Vac*Bi);this.s2Prop=Math.max(0,this.s2Prop-E*t)}else p=0;n.throttle=p,n.thrustN=x;const M=Iw(n.mach);this.integrate(n,t,this.coreMass(),v.multiplyScalar(x),M,c),this.updateDerived(n,c)}separate(){const t=this.core,n=this.axisOf(t),a=new Bd;a.pos.copy(t.pos),a.vel.copy(t.vel).addScaledVector(n,-1.2),a.quat.copy(t.quat),a.phase="FLIP",this.s1=a,this.flipTimer=this.t+1.5,this.s1Attached=!1,t.pos.addScaledVector(n,Vt.s1Len+Vt.interLen),t.vel.addScaledVector(n,.8),t.phase="S2_WAIT",this.s2IgTimer=this.t+2.5,this.ev("一二级分离",!0),this.updateDerived(a,15)}stepS1(t){const n=this.s1,a=this.upAt(n.pos),o=this.s1Mass(),{p:c}=Jr(n.alt),f=Math.PI*(Vt.dia/2)**2;let h=n.vel.lengthSq()>1?n.vel.clone().normalize():a.clone(),p=0,m=3,g=18;const v=new I;switch(n.phase){case"FLIP":{if(this.t<this.flipTimer)h=this.axisOf(n);else{const T=this.predictImpact(n,o),y=new I(this.ship.x-T.x,0,this.ship.z-T.z),_=y.clone().addScaledVector(a,-y.dot(a));this.boostbackDir=_.normalize().addScaledVector(a,.1).normalize(),h=this.boostbackDir,this.axisOf(n).angleTo(h)<Nn.degToRad(18)&&(n.phase="BOOSTBACK",this.ev("一级返场点火 Boostback（3 机）",!0))}break}case"BOOSTBACK":{const T=this.predictImpact(n,o),y=new I(this.ship.x-T.x,0,this.ship.z-T.z),_=y.clone().addScaledVector(a,-y.dot(a)),O=_.length();h=O>1?_.clone().normalize().addScaledVector(a,.1).normalize():this.boostbackDir,p=1,m=3,g=14,(T.x<=this.ship.x+900&&Math.abs(T.z)<4e3||this.s1Prop<=21e3)&&(n.phase="COAST",this.finsOut||(this.finsOut=!0,this.ev("栅格舵展开")),this.ev(`Boostback 关机（预测落点偏差 ${(O/1e3).toFixed(1)} km）`,!0));break}case"COAST":{h=n.vel.clone().normalize().negate(),g=10,n.alt<5e4&&n.vv<0&&(n.phase="DESCENT",this.ev("再入大气，栅格舵气动控制",!0));break}case"ENTRY":{h=n.vel.clone().normalize().negate(),p=.62,m=3,g=12;const T=p*3*this.eng1(c);this.entryDv+=T/o*t,(this.entryDv>=520||n.vmag<480||this.s1Prop<=12e3)&&(this.entryDone=!0,n.phase="DESCENT",this.ev("再入点火结束，气动减速段",!0));break}case"DESCENT":{if(h=n.vel.clone().normalize().negate(),g=10,!this.entryDone&&n.alt<3e4&&n.vmag>600&&n.vv<0){n.phase="ENTRY",this.entryDv=0,this.ev("再入减速点火 Entry Burn（3 机低节流）",!0);break}const T=this.predictImpact(n,o),y=new I(this.ship.x-T.x,0,this.ship.z-T.z),_=y.clone().addScaledVector(a,-y.dot(a)),O=Math.min(1,n.q/6e3);_.length()>5&&v.copy(_.normalize()).multiplyScalar(Math.min(3,_.length()*.004)*O);const D=n.alt-us.deckAlt,b=3*this.eng1(c)/o-Bi,Z=(n.vv*n.vv-1600)/(2*Math.max(D-300,1));D<8e3&&n.vv<-60&&Z>.8*b&&(n.phase="LANDING",this.ev("着陆点火 Landing Burn（3 机 hoverslam）",!0));break}case"LANDING":{const T=Math.max(n.alt-us.deckAlt,0),y=this.shipWorldPos();!this.singleEng&&(n.vv>-45||T<260)&&(this.singleEng=!0,this.ev("切换单台中心发动机精确着陆")),m=this.singleEng?1:3,g=15;const _=this.eng1(c),O=Math.max(2,m*_/o-Bi);let D,b;if(this.singleEng){const R=Math.max(2.2,Math.min(.72*O,5.5));D=T>22?-Math.sqrt(2*R*Math.max(T-16,0))-2:-2,b=T>22?R:0}else{const R=.85*O;D=-Math.sqrt(1600+2*R*Math.max(T-300,0)),b=R}const Z=T<60?2.5:1.4,F=Nn.clamp(Bi+b+(D-n.vv)*Z,-2,Bi+O);p=Nn.clamp(F*o/(m*_),Vt.minThr,1);const z=y.clone().sub(n.pos);z.addScaledVector(a,-z.dot(a));const V=n.vel.clone().addScaledVector(a,-n.vv),L=z.multiplyScalar(.004).addScaledVector(V,-.05);if(L.length()>.28&&L.setLength(.28),h=a.clone().add(L).normalize(),!this.legsOut&&T<280&&(this.legsOut=!0,this.ev("着陆腿展开")),T<=.8){const R=Math.abs(n.vv)<10,H=V.length()<8;this.landedOk=R&&H,n.phase=this.landedOk?"LANDED":"FAILED",n.vel.set(0,0,0),n.throttle=0,n.thrustN=0,this.landRel.copy(n.pos).sub(y),this.ev(this.landedOk?`一级触地成功！垂速 ${Math.abs(n.vv).toFixed(1)} m/s（<10 m/s）`:`一级硬着陆（垂速 ${Math.abs(n.vv).toFixed(1)} m/s）`,!0,this.landedOk);return}break}case"LANDED":case"FAILED":{const T=this.shipWorldPos();n.pos.copy(T).add(this.landRel),this.steer(n,this.upAt(n.pos),5,t),this.updateDerived(n,f);return}}this.steer(n,h,g,t);const x=this.axisOf(n);let M=0;if(p>.01&&this.s1Prop>0){M=p*m*this.eng1(c);const T=M/(this.isp1(c)*Bi);this.s1Prop=Math.max(0,this.s1Prop-T*t)}else p=0;n.throttle=p,n.thrustN=M;let E=1.05+(this.finsOut?.25:0);(n.phase==="FLIP"||n.phase==="BOOSTBACK")&&(E=.6),this.integrate(n,t,this.s1Mass(),x.multiplyScalar(M),E,f,v),this.updateDerived(n,f)}stepSat(t){const n=this.sat;this.integrate(n,t,Vt.satMass,new I,.5,8),this.steer(n,n.vel.clone().normalize(),2,t),this.updateDerived(n,8)}shipWorldPos(){new I(this.ship.x,Yn+us.deckAlt-so.groundAlt,this.ship.z);const t=new I(this.ship.x,Yn,this.ship.z).normalize();return this.EC.clone().addScaledVector(t,Yn+us.deckAlt)}stepShip(t){const n=this.s1;if(n&&(n.phase==="DESCENT"||n.phase==="LANDING")&&n.alt<22e3){const o=n.pos.x-this.ship.x,c=n.pos.z-this.ship.z,f=Math.hypot(o,c);if(f>1){const h=Math.min(32*t,f);this.ship.x+=o/f*h,this.ship.z+=c/f*h}}}autoWarp(){var o;const t=this.core;let n=1;if(t.phase==="COAST1"){const c=((o=this.s2Elems)==null?void 0:o.tToApo)??0;n=c>260?16:c>70?4:1}else t.phase==="ORBIT"?n=this.satAttached?1:this.panelStart>0&&this.t>this.panelStart+14?16:1:n=1;let a=99;if(this.s1){const c=this.s1.phase;c==="COAST"?a=this.s1.alt>62e3&&this.s1.vv>-200?4:this.s1.alt>6e4?2:1:c==="DESCENT"?a=this.s1.alt>35e3?2:1:c==="LANDED"||c==="FAILED"?a=99:a=1}else t.phase!=="PAD"&&t.phase!=="ASCENT"&&(a=99);return Math.min(n,a===99&&n===1?1:a,16)||1}needFineDt(){return!!(this.s1&&this.s1.phase==="LANDING")}start(){this.running=!0}}function Ca(r,t){const n=document.createElement("canvas");return n.width=r,n.height=t,{c:n,g:n.getContext("2d")}}function $s(r,t=1,n=1){const a=new kp(r);return a.wrapS=a.wrapT=Lu,a.repeat.set(t,n),a.anisotropy=4,a.colorSpace=ii,a}function Zp(r,t,n,a){const o=a*2/3;r.fillStyle="#de2910",r.fillRect(t,n,a,o);const c=(h,p,m,g=0)=>{r.fillStyle="#ffde00",r.beginPath();for(let v=0;v<5;v++){const x=-Math.PI/2+g+v*2*Math.PI/5,M=x+Math.PI/5;r.lineTo(h+m*Math.cos(x),p+m*Math.sin(x)),r.lineTo(h+m*.42*Math.cos(M),p+m*.42*Math.sin(M))}r.closePath(),r.fill()},f=a/30;c(t+5*f,n+5*f,3*f),c(t+10*f,n+2*f,f,.5),c(t+12*f,n+4*f,f,.9),c(t+12*f,n+7*f,f,.3),c(t+10*f,n+9*f,f,.6)}function Gw(){const{c:r,g:t}=Ca(2048,2048);t.fillStyle="#f4f6f8",t.fillRect(0,0,2048,2048),t.fillStyle="#3a3f46",t.fillRect(0,1900,2048,148),t.fillStyle="#22262b",t.fillRect(0,2020,2048,28),t.fillStyle="#1d4ba0",t.fillRect(0,120,2048,60),t.fillStyle="#1d4ba0",t.fillRect(0,1830,2048,46),t.strokeStyle="rgba(0,0,0,0.05)",t.lineWidth=3;for(let n=0;n<8;n++)t.beginPath(),t.moveTo(n*256,0),t.lineTo(n*256,2048),t.stroke();t.fillStyle="#c8102e",t.font='bold 150px "Microsoft YaHei", sans-serif',t.textAlign="center";for(const n of[512,1536])t.fillText("中国航天",n,760),t.fillStyle="#12295e",t.font="bold 130px Arial",t.fillText("CZ-12B",n,950),Zp(t,n-110,1080,220),t.fillStyle="#c8102e",t.font='bold 150px "Microsoft YaHei", sans-serif';return $s(r)}function Vw(){const{c:r,g:t}=Ca(1024,1024);t.fillStyle="#f4f6f8",t.fillRect(0,0,1024,1024),t.fillStyle="#1d4ba0",t.fillRect(0,60,1024,42),t.fillStyle="#c8102e",t.font='bold 120px "Microsoft YaHei", sans-serif',t.textAlign="center";for(const n of[256,768])t.fillText("中国航天",n,480),Zp(t,n-80,560,160);return t.fillStyle="#3a3f46",t.fillRect(0,940,1024,84),$s(r)}function kw(){const{c:r,g:t}=Ca(512,256);t.fillStyle="#2f3338",t.fillRect(0,0,512,256),t.fillStyle="#22262b";for(let n=0;n<16;n++)t.fillRect(n*32,0,4,256);return $s(r)}function Xw(){const{c:r,g:t}=Ca(1024,1024);return t.fillStyle="#f7f9fb",t.fillRect(0,0,1024,1024),t.fillStyle="#1d4ba0",t.fillRect(0,880,1024,40),t.font="bold 92px Arial",t.fillStyle="#12295e",t.textAlign="center",t.fillText("CZ-12B",512,560),Zp(t,442,610,140),$s(r)}function Ww(){const{c:r,g:t}=Ca(256,256);t.fillStyle="#6a6f75",t.fillRect(0,0,256,256),t.strokeStyle="#3b3f44",t.lineWidth=8;for(let n=0;n<=8;n++)t.beginPath(),t.moveTo(n*32,0),t.lineTo(n*32,256),t.stroke(),t.beginPath(),t.moveTo(0,n*32),t.lineTo(256,n*32),t.stroke();return $s(r)}function os(r,t){const n=new Float32Array(r*r);let a=t;const o=()=>(a=a*16807%2147483647,(a&65535)/65535);for(let c=0;c<r*r;c++)n[c]=o();return(c,f)=>{c=(c%1+1)%1*r,f=Math.min(Math.max(f*r,0),r-1.001);const h=Math.floor(c),p=Math.floor(f),m=c-h,g=f-p,v=M=>M*M*(3-2*M),x=(M,E)=>n[E%r*r+M%r];return x(h,p)*(1-v(m))*(1-v(g))+x(h+1,p)*v(m)*(1-v(g))+x(h,p+1)*(1-v(m))*v(g)+x(h+1,p+1)*v(m)*v(g)}}function ix(r,t,n){let a=0,o=.5;for(const c of r)a+=c(t,n)*o,o*=.55;return a}function qw(){const{c:n,g:a}=Ca(1024,512),o=a.createImageData(1024,512),c=[os(8,12345),os(16,54321),os(32,77777),os(64,24680),os(128,13579)],f=[os(12,999),os(24,888),os(48,777)];for(let p=0;p<512;p++){const m=(.5-p/512)*Math.PI;for(let g=0;g<1024;g++){const v=g/1024,x=p/512,M=ix(c,v*2,x*2),E=Math.abs(m)>1.15;let T,y,_;if(M>.52){const b=(M-.52)/.2;T=60+b*90,y=92+b*70,_=42+b*30,Math.abs(m)>.85&&(T=T*.7+60,y=y*.7+60,_=_*.7+60)}else{const b=(.52-M)/.52;T=12+18*(1-b),y=48+45*(1-b),_=105+65*(1-b)}E&&(T=225,y=235,_=245);const O=ix(f,v*3+7,x*3);if(O>.56){const b=Math.min(1,(O-.56)*5);T=T*(1-b)+250*b,y=y*(1-b)+250*b,_=_*(1-b)+252*b}const D=(p*1024+g)*4;o.data[D]=T,o.data[D+1]=y,o.data[D+2]=_,o.data[D+3]=255}}a.putImageData(o,0,0);const h=new kp(n);return h.colorSpace=ii,h}function Yw(){const{c:r,g:t}=Ca(1024,1024);t.fillStyle="#5b6168",t.fillRect(0,0,1024,1024),t.strokeStyle="#4a4f55",t.lineWidth=4;for(let n=0;n<16;n++)t.beginPath(),t.moveTo(0,n*64),t.lineTo(1024,n*64),t.stroke();return t.strokeStyle="#f0c020",t.lineWidth=18,t.strokeRect(40,40,944,944),t.strokeStyle="#ffffff",t.lineWidth=26,t.beginPath(),t.arc(512,512,330,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(512,512,90,0,Math.PI*2),t.stroke(),t.lineWidth=20,t.beginPath(),t.moveTo(262,512),t.lineTo(382,512),t.stroke(),t.beginPath(),t.moveTo(642,512),t.lineTo(762,512),t.stroke(),t.beginPath(),t.moveTo(512,262),t.lineTo(512,382),t.stroke(),t.beginPath(),t.moveTo(512,642),t.lineTo(512,762),t.stroke(),t.fillStyle="#ffffff",t.font='bold 190px "Microsoft YaHei", sans-serif',t.textAlign="center",t.fillText("长",512,460),t.fillText("征",512,680),$s(r)}function jw(){const{c:r,g:t}=Ca(512,256);t.fillStyle="#d8dde2",t.fillRect(0,0,512,256),t.fillStyle="#1a2733";for(let n=0;n<6;n++)t.fillRect(30+n*80,50,56,70);return t.fillStyle="#9aa2aa",t.fillRect(0,200,512,56),$s(r)}function ty(){const{c:r,g:t}=Ca(128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new kp(r)}const di=Vt.dia/2,Tu=Vt.fairingDia/2;function vl(r,t=.55){return new Ye({color:r,roughness:t,metalness:.35})}function Zw(){const r=new ln,t=new ln,n=Gw(),a=new ie(new On(di,di,Vt.s1Len,40,1,!1),new Ye({map:n,roughness:.5,metalness:.15}));a.position.y=Vt.s1Len/2,t.add(a);const o=[],c=new On(.32,.62,1.35,14,1,!0),f=new Ye({color:2764081,roughness:.4,metalness:.8,side:qn}),h=(tt,J)=>{const U=new ie(c,f);U.position.set(tt,-.55,J),t.add(U),o.push(new I(tt,-1.2,J))};h(0,0);for(let tt=0;tt<8;tt++){const J=tt*Math.PI/4;h(Math.cos(J)*1.45,Math.sin(J)*1.45)}const p=vl(15264494,.6);for(let tt=0;tt<4;tt++){const J=tt*Math.PI/2+Math.PI/4,U=new ie(new je(.28,9,1),p);U.position.set(Math.cos(J)*(di+.35),6.5,Math.sin(J)*(di+.35)),U.rotation.y=-J,t.add(U)}const m=[],g=vl(2237995,.5);for(let tt=0;tt<4;tt++){const J=tt*Math.PI/2,U=new ln;U.position.set(Math.cos(J)*di,7.5,Math.sin(J)*di),U.rotation.y=-J;const X=new ie(new je(.55,9.5,.22),g);X.position.y=-4.75,U.add(X);const W=new ie(new On(.5,.6,.2,10),g);W.position.y=-9.4,U.add(W),U.rotation.z=.04,U.userData.axisA=J,t.add(U),m.push(U)}const v=new ie(new On(di,di,Vt.interLen,40,1,!0),new Ye({map:kw(),roughness:.7,metalness:.3,side:qn}));v.position.y=Vt.s1Len+Vt.interLen/2,t.add(v);const x=[],M=Ww();for(let tt=0;tt<4;tt++){const J=tt*Math.PI/2+Math.PI/4,U=new ln;U.position.set(Math.cos(J)*di,Vt.s1Len+Vt.interLen-.6,Math.sin(J)*di),U.rotation.y=-J;const X=new ie(new je(1.7,.12,2.4),new Ye({map:M,roughness:.6,metalness:.5}));X.position.x=.95,U.add(X),U.rotation.z=Math.PI/2,t.add(U),x.push(U)}r.add(t);const E=new ln;E.position.y=Vt.s1Len+Vt.interLen;const T=new ie(new On(di,di,Vt.s2Len,40),new Ye({map:Vw(),roughness:.5,metalness:.15}));T.position.y=Vt.s2Len/2,E.add(T);const y=[],_=new On(.22,.5,1.1,12,1,!0);for(let tt=0;tt<4;tt++){const J=tt*Math.PI/2+Math.PI/4,U=new ie(_,f);U.position.set(Math.cos(J)*.95,-.45,Math.sin(J)*.95),E.add(U),y.push(new I(Math.cos(J)*.95,-1,Math.sin(J)*.95))}const O=new ie(new On(Tu,di,1.6,40),vl(15790837,.5));O.position.y=Vt.s2Len+.8,E.add(O);const D=Xw(),b=new Ye({map:D,roughness:.45,metalness:.1,side:qn}),Z=Vt.fairingLen-6.5,F=tt=>{const J=new ln,U=new ie(new On(Tu,Tu,Z,24,1,!0,tt,Math.PI),b);U.position.y=Z/2,J.add(U);const X=new ie(new Ol(Tu,6.5,24,1,!0,tt,Math.PI),b);return X.position.y=Z+3.25,J.add(X),J.position.y=Vt.s2Len+1.6,J},z=F(0),V=F(Math.PI);E.add(z,V);const L=new ln;L.position.y=Vt.s2Len+2.2;const R=new ie(new je(2.2,2.8,2.2),new Ye({color:13214247,roughness:.35,metalness:.6}));R.position.y=1.4,L.add(R);const H=new ie(new Ea(.7,16,12,0,Math.PI*2,0,1.2),vl(14540253,.3));H.position.set(0,3,0),L.add(H);const rt=[],$=new Ye({color:1123407,roughness:.25,metalness:.7,side:qn,emissive:662074,emissiveIntensity:.4});for(const tt of[-1,1]){const J=new ln;J.position.set(tt*1.15,1.4,0);const U=new ie(new je(6.5,1.9,.06),$);U.position.x=tt*3.4,J.add(U);const X=new ie(new je(.9,.12,.12),vl(8947848));X.position.x=tt*.4,J.add(X),J.scale.setScalar(.001),L.add(J),rt.push(J)}return E.add(L),r.add(E),{coreRoot:r,s1Group:t,s2Assembly:E,satGroup:L,fairingA:z,fairingB:V,legs:m,fins:x,panels:rt,engines1:o,engines2:y}}function ls(r,t=.6){return new Ye({color:r,roughness:t,metalness:.3})}function Kw(r){const t=new ln,n=new ie(new Ea(Yn,96,64),new Ye({map:qw(),roughness:.9,metalness:0}));n.position.copy(r),t.add(n);const a=new wi({transparent:!0,side:Gn,depthWrite:!1,blending:ro,uniforms:{},vertexShader:`varying vec3 vN; varying vec3 vP;
      void main(){ vN = normalize(normalMatrix*normal); vP = (modelViewMatrix*vec4(position,1.)).xyz;
      gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vN; varying vec3 vP;
      void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(-vP))), 3.0);
      gl_FragColor = vec4(0.35, 0.6, 1.0, f*0.9); }`}),o=new ie(new Ea(Yn+85e3,64,48),a);o.position.copy(r),t.add(o);const c=new ie(new Ea(Yn+30,128,48,0,Math.PI*2,0,.055),new Ye({color:735838,roughness:.35,metalness:.25}));c.position.copy(r),t.add(c);const f=new wi({side:Gn,depthWrite:!1,depthTest:!1,transparent:!0,uniforms:{uFade:{value:1},uSun:{value:new I(.4,.7,.35).normalize()}},vertexShader:`varying vec3 vDir; void main(){ vDir = position;
      vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = (projectionMatrix*mv).xyww; }`,fragmentShader:`varying vec3 vDir; uniform float uFade; uniform vec3 uSun;
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y*0.5+0.5, 0.0, 1.0);
        vec3 zen = vec3(0.10,0.32,0.72); vec3 hor = vec3(0.62,0.78,0.92);
        vec3 col = mix(hor, zen, pow(h,0.7));
        float s = pow(max(dot(d, uSun),0.0), 260.0);
        col += vec3(1.0,0.95,0.8)*s*2.0;
        gl_FragColor = vec4(col*uFade, uFade);
      }`}),h=new ie(new Ea(25e5,32,24),f);h.renderOrder=-10,t.add(h);const p=new Pn,m=3e3,g=new Float32Array(m*3);for(let ot=0;ot<m;ot++){const mt=new I().randomDirection().multiplyScalar(22e5);g.set([mt.x,mt.y,mt.z],ot*3)}p.setAttribute("position",new bn(g,3));const v=new Xx(p,new kx({color:16777215,size:3e3,sizeAttenuation:!0,transparent:!0,opacity:0}));v.renderOrder=-9,t.add(v);const x=new ln,M=new ie(new On(2600,3e3,8,48),new Ye({color:4151861,roughness:1}));M.position.y=-4,x.add(M);const E=new ie(new On(3e3,3400,4,48),new Ye({color:12102010,roughness:1}));E.position.y=-3.6,x.add(E);const T=new ie(new je(300,.6,300),new Ye({color:10133670,roughness:.95}));T.position.y=.3,x.add(T);const y=new ie(new je(22,Gs,22),ls(7765381,.8));y.position.y=Gs/2,x.add(y);const _=new ie(new je(10,Gs-.5,60),new Ye({color:4869973,roughness:1}));_.position.set(0,(Gs-.5)/2-.2,0),_.scale.set(1,.98,1);const O=new Ye({color:2830132,roughness:1});for(const ot of[-1,1]){const mt=new ie(new je(10,.8,26),O);mt.position.set(0,1.4,ot*28),mt.rotation.x=ot*.12,x.add(mt)}x.add(_);const D=ls(12107462,.55),b=new ln,Z=82,F=new ie(new je(9,Z,9),D);F.position.y=Z/2+Gs,b.add(F);const z=new ie(new je(9.4,Z,9.4),new Ye({color:9278620,roughness:.8,wireframe:!0}));z.position.copy(F.position),b.add(z),b.position.set(-16,0,0),x.add(b);const V=[],L=16-Vt.dia/2-.6;for(const ot of[24,44,62]){const mt=new ln;mt.position.set(-16+4.5,ot+Gs,0);const pt=new ie(new je(L-4.5,1.4,2.2),D);pt.position.x=(L-4.5)/2,mt.add(pt);const Ot=new ie(new je(.8,2.2,3.2),ls(5988714));Ot.position.x=L-4.5+.4,mt.add(Ot),x.add(mt),V.push(mt)}for(let ot=0;ot<4;ot++){const mt=ot*Math.PI/2+Math.PI/4,pt=new ln,Ot=new ie(new On(1.5,2.6,120,8),ls(13620442,.6));Ot.position.y=60,pt.add(Ot);const Xt=new ie(new Ol(.6,8,6),ls(16733491));Xt.position.y=124,pt.add(Xt),pt.position.set(Math.cos(mt)*95,0,Math.sin(mt)*95),x.add(pt)}const R=new ln;for(let ot=0;ot<4;ot++){const mt=new ie(new Ea(7,20,14),new Ye({color:15791352,roughness:.3,metalness:.4}));mt.position.set(ot*18,7,0),R.add(mt)}R.position.set(-120,0,90),x.add(R);const H=new ie(new je(60,90,55),new Ye({color:3895221,roughness:.8}));H.position.set(-380,45,-260),x.add(H);const rt=new ie(new je(2,78,34),new Ye({color:14541801,roughness:.7}));rt.position.set(-349,40,-260),x.add(rt),t.add(x);const $=new ln,tt=new Ye({color:3028032,roughness:.6,metalness:.3}),J=us.len,U=us.wid,X=new ie(new je(J*.78,9,U),tt);X.position.set(-J*.08,4.5,0),$.add(X);const W=new Zx;W.moveTo(0,-U/2),W.lineTo(J*.3,0),W.lineTo(0,U/2),W.closePath();const yt=new ie(new qp(W,{depth:9,bevelEnabled:!1}),tt);yt.rotation.x=Math.PI/2,yt.position.set(J*.31,9,0),$.add(yt);const bt=new ie(new je(J*.8,1.6,U+.4),new Ye({color:15229982,roughness:.5}));bt.position.set(-J*.08,2.2,0),$.add(bt);const P=new ie(new je(J*.72,.7,U*.95),new Ye({map:Yw(),roughness:.8}));P.position.set(-J*.1,9.35,0),$.add(P);const it=new ie(new je(10,8,16),new Ye({map:jw(),roughness:.6}));it.position.set(-J*.42,13.5,0),$.add(it);const Mt=new ie(new On(.5,.8,10,8),ls(13686234));Mt.position.set(-J*.42,22,0),$.add(Mt);const K=new ie(new je(4.5,.5,1.2),ls(16777215));K.position.set(-J*.42,27,0),K.name="radar",$.add(K);for(const ot of[-1,1])for(const mt of[-1,1]){const pt=new ie(new On(.3,.3,6,6),ls(6710886));pt.position.set(ot*J*.3-J*.1,12.5,mt*U*.42),$.add(pt);const Ot=new ie(new Ea(.9,10,8),new Ye({color:16763972,emissive:16755234,emissiveIntensity:2.5}));Ot.position.set(ot*J*.3-J*.1,15.6,mt*U*.42),$.add(Ot)}return t.add($),{group:t,ship:$,skyMat:f,skyDome:h,stars:v,umbArms:V}}class _l{constructor(t,n){Et(this,"points");Et(this,"cap");Et(this,"idx",0);Et(this,"aPos");Et(this,"aVel");Et(this,"aT0");Et(this,"aLife");Et(this,"aSize");Et(this,"mat");this.cap=t;const a=new Pn;this.aPos=new bn(new Float32Array(t*3),3),this.aVel=new bn(new Float32Array(t*3),3),this.aT0=new bn(new Float32Array(t).fill(-1e9),1),this.aLife=new bn(new Float32Array(t).fill(1),1),this.aSize=new bn(new Float32Array(t),1),a.setAttribute("position",this.aPos),a.setAttribute("aVel",this.aVel),a.setAttribute("aT0",this.aT0),a.setAttribute("aLife",this.aLife),a.setAttribute("aSize",this.aSize);for(const o of[this.aPos,this.aVel,this.aT0,this.aLife,this.aSize])o.setUsage(r1);this.mat=new wi({transparent:!0,depthWrite:!1,blending:n.additive?ro:js,uniforms:{uTime:{value:0},uTex:{value:ty()},uColA:{value:n.colorA},uColB:{value:n.colorB},uGrav:{value:n.gravity??0},uGrow:{value:n.grow??1.5},uOpa:{value:n.opacity??1}},vertexShader:`
        attribute vec3 aVel; attribute float aT0; attribute float aLife; attribute float aSize;
        uniform float uTime; uniform float uGrav; uniform float uGrow;
        varying float vT;
        void main(){
          float t = uTime - aT0;
          vT = clamp(t / aLife, 0.0, 1.0);
          vec3 p = position + aVel * t + vec3(0.0, uGrav, 0.0) * t * t * 0.5;
          if (t < 0.0 || t > aLife) p = vec3(0.0, -1e8, 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          float s = aSize * (1.0 + vT * uGrow);
          gl_PointSize = s * 900.0 / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uTex; uniform vec3 uColA; uniform vec3 uColB; uniform float uOpa;
        varying float vT;
        void main(){
          vec4 tx = texture2D(uTex, gl_PointCoord);
          vec3 col = mix(uColA, uColB, vT);
          float a = tx.a * (1.0 - vT) * uOpa;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, a);
        }`}),this.points=new Xx(a,this.mat),this.points.frustumCulled=!1}emit(t,n,a,o,c,f=0,h=0){const p=this.idx;this.idx=(this.idx+1)%this.cap,this.aPos.setXYZ(p,n.x+(Math.random()-.5)*f,n.y+(Math.random()-.5)*f,n.z+(Math.random()-.5)*f),this.aVel.setXYZ(p,a.x+(Math.random()-.5)*h,a.y+(Math.random()-.5)*h,a.z+(Math.random()-.5)*h),this.aT0.setX(p,t),this.aLife.setX(p,o*(.7+Math.random()*.6)),this.aSize.setX(p,c*(.7+Math.random()*.6));for(const m of[this.aPos,this.aVel,this.aT0,this.aLife,this.aSize])m.needsUpdate=!0}tick(t){this.mat.uniforms.uTime.value=t}}function ax(r){const t=new On(r*.55,r*2.2,1,16,8,!0);t.translate(0,-.5,0);const n=new wi({transparent:!0,depthWrite:!1,blending:ro,side:qn,uniforms:{uThr:{value:0},uTime:{value:0},uExpand:{value:1}},vertexShader:`
      varying vec2 vUv; uniform float uExpand; uniform float uTime;
      void main(){
        vUv = uv;
        vec3 p = position;
        float d = 1.0 - uv.y;                 // 0 喷口 → 1 尾端
        p.x *= mix(1.0, uExpand, d);
        p.z *= mix(1.0, uExpand, d);
        p.x += sin(uTime*40.0 + d*20.0) * 0.03 * d;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv; uniform float uThr; uniform float uTime; uniform float uExpand;
      void main(){
        float d = 1.0 - vUv.y;                 // 沿羽流
        float core = pow(1.0 - d, 2.0);
        vec3 col = mix(vec3(1.0, 0.5, 0.12), vec3(1.0, 0.98, 0.9), core);
        // 马赫环：低空明显
        float rings = sin(d * 46.0 - uTime * 26.0) * 0.5 + 0.5;
        float ringAmp = exp(-d * 5.0) * (1.6 - min(uExpand, 1.6)) * 0.9;
        col += vec3(0.9, 0.85, 1.0) * rings * max(ringAmp, 0.0);
        float alpha = uThr * (1.0 - d * d) * 0.95;
        alpha *= smoothstep(0.0, 0.06, vUv.y);
        gl_FragColor = vec4(col * (0.7 + uThr), alpha);
      }`}),a=new ie(t,n);return a.frustumCulled=!1,{mesh:a,mat:n}}class sx{constructor(t,n=6e3){Et(this,"line");Et(this,"posAttr");Et(this,"n",0);Et(this,"cap");Et(this,"last",new I(1e18,0,0));this.cap=n;const a=new Pn;this.posAttr=new bn(new Float32Array(n*3),3),a.setAttribute("position",this.posAttr),a.setDrawRange(0,0),this.line=new Vx(a,new Vp({color:t,transparent:!0,opacity:.85})),this.line.frustumCulled=!1}push(t,n=30){this.n>=this.cap||t.distanceTo(this.last)<n||(this.posAttr.setXYZ(this.n,t.x,t.y,t.z),this.n++,this.posAttr.needsUpdate=!0,this.line.geometry.setDrawRange(0,this.n),this.last.copy(t))}}function Qw(r){const t=new Hx({map:ty(),color:r,transparent:!0,opacity:0,blending:ro,depthWrite:!1}),n=new I2(t);return n.scale.setScalar(40),n}function Jw(){const r=new Ol(7,16,24,1,!0);r.translate(0,-8,0);const t=new Fp({color:16777215,transparent:!0,opacity:0,side:qn,depthWrite:!1}),n=new ie(r,t);return n.frustumCulled=!1,n}const $w={running:!1,t:-8,warp:1,warpAuto:!0,camMode:"auto",muted:!1,phaseCore:"PAD",phaseS1:"",banner:null,events:[],telem:{alt:0,vel:0,vv:0,q:0,mach:0,thrustKN:0,throttle:0,twr:0,s1PropPct:100,s2PropPct:100},s1t:null,orbit:null,hist:{t:[],alt:[],vel:[]},pip:!1,landedOk:null,missionDone:!1};let ey=$w;const Cp=new Set;function tR(r){ey=r,Cp.forEach(t=>t())}function eR(){return Ta.useSyncExternalStore(r=>(Cp.add(r),()=>Cp.delete(r)),()=>ey)}class nR{constructor(){Et(this,"ctx",null);Et(this,"gain",null);Et(this,"filter",null);Et(this,"muted",!1)}init(){if(!this.ctx)try{this.ctx=new AudioContext;const t=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),a=n.getChannelData(0);let o=0;for(let f=0;f<t;f++){const h=Math.random()*2-1;o=(o+.03*h)/1.03,a[f]=o*4.5}const c=this.ctx.createBufferSource();c.buffer=n,c.loop=!0,this.filter=this.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=220,this.gain=this.ctx.createGain(),this.gain.gain.value=0,c.connect(this.filter).connect(this.gain).connect(this.ctx.destination),c.start()}catch{}}setRumble(t){if(!this.gain||!this.ctx)return;const n=this.muted?0:Math.min(.6,t);this.gain.gain.setTargetAtTime(n,this.ctx.currentTime,.15),this.filter&&this.filter.frequency.setTargetAtTime(160+t*500,this.ctx.currentTime,.2)}blip(t=880){if(!this.ctx||this.muted)return;const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type="sine",n.frequency.value=t,a.gain.setValueAtTime(.12,this.ctx.currentTime),a.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.25),n.connect(a).connect(this.ctx.destination),n.start(),n.stop(this.ctx.currentTime+.3)}}const Qr=new nR;class iR{constructor(){Et(this,"sim",new Hw);Et(this,"renderer");Et(this,"scene",new z2);Et(this,"cam",new pi(50,1,.5,4e7));Et(this,"pipCam",new pi(42,16/9,.5,4e7));Et(this,"controls");Et(this,"canvas");Et(this,"rk");Et(this,"env");Et(this,"s1Root",new ln);Et(this,"satRoot",new ln);Et(this,"plumes1",[]);Et(this,"plumes2",[]);Et(this,"padFire");Et(this,"padSmoke");Et(this,"steam");Et(this,"trailSmoke");Et(this,"dust");Et(this,"trailS1",new sx(16746547));Et(this,"trailS2",new sx(4500223));Et(this,"orbitLineDone",!1);Et(this,"reGlow",Qw(16742195));Et(this,"shock",Jw());Et(this,"fairingKin",[]);Et(this,"camMode","auto");Et(this,"warpManual",1);Et(this,"warpAuto",!0);Et(this,"skipTarget",-1);Et(this,"wheelScale",1);Et(this,"prevSide",new I(0,0,1));Et(this,"prevSidePip",new I(0,0,-1));Et(this,"camPosSm",new I);Et(this,"camInit",!1);Et(this,"shakeAmp",0);Et(this,"evSeen",0);Et(this,"lastT",0);Et(this,"pubNext",0);Et(this,"raf",0);Et(this,"loop",()=>{this.raf=requestAnimationFrame(this.loop);const t=performance.now();let n=Math.min((t-this.lastT)/1e3,.05);this.lastT=t;let a=this.warpAuto?this.sim.autoWarp():this.warpManual;this.skipTarget>=0&&(this.sim.events.length>this.skipTarget?this.skipTarget=-1:a=32);let o=0;if(this.sim.running){let c=n*a;const f=this.sim.needFineDt()?.005:.02;let h=Math.min(Math.ceil(c/f),600);const p=c/Math.max(h,1);for(let m=0;m<h;m++)this.sim.step(p);o=c}this.handleEvents(),this.syncVisuals(o,n),this.updateCamera(n,a),this.render(),this.publishSnap(t,a)});Et(this,"_pipOn",!1)}init(t){this.canvas=t,this.renderer=new P2({canvas:t,antialias:!0,logarithmicDepthBuffer:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.scene.background=new he(5);const n=new yw(16774368,2.4);n.position.set(3e5,5e5,24e4),this.scene.add(n),this.scene.add(new vw(12572927,3095882,.75)),this.scene.add(new Sw(16777215,.22)),this.env=Kw(this.sim.EC),this.scene.add(this.env.group),this.rk=Zw(),this.rk.coreRoot.position.copy(this.sim.core.pos),this.scene.add(this.rk.coreRoot),this.scene.add(this.s1Root,this.satRoot);for(const a of this.rk.engines1){const o=ax(.62);o.mesh.position.copy(a),this.rk.s1Group.add(o.mesh),this.plumes1.push(o)}for(const a of this.rk.engines2){const o=ax(.5);o.mesh.position.copy(a),this.rk.s2Assembly.add(o.mesh),this.plumes2.push(o)}this.padFire=new _l(3e3,{colorA:new he(1,.85,.4),colorB:new he(1,.25,.05),additive:!0,gravity:6,grow:2.5}),this.padSmoke=new _l(4e3,{colorA:new he(.85,.82,.8),colorB:new he(.55,.55,.58),gravity:2.5,grow:4,opacity:.5}),this.steam=new _l(2e3,{colorA:new he(1,1,1),colorB:new he(.9,.93,.97),gravity:1.5,grow:3.5,opacity:.45}),this.trailSmoke=new _l(5e3,{colorA:new he(.95,.95,.98),colorB:new he(.75,.78,.85),gravity:.4,grow:6,opacity:.4}),this.dust=new _l(1500,{colorA:new he(.9,.88,.8),colorB:new he(.6,.6,.6),gravity:-2,grow:3,opacity:.5}),this.scene.add(this.padFire.points,this.padSmoke.points,this.steam.points,this.trailSmoke.points,this.dust.points),this.scene.add(this.trailS1.line,this.trailS2.line),this.scene.add(this.reGlow,this.shock),this.controls=new Tw(this.cam,t),this.controls.enabled=!1,this.controls.maxDistance=2e6,t.addEventListener("wheel",a=>{this.camMode!=="free"&&(this.wheelScale=Nn.clamp(this.wheelScale*(a.deltaY>0?1.12:.9),.25,10))},{passive:!0}),this.cam.position.set(120,60,120),this.cam.lookAt(0,36,0),this.lastT=performance.now(),this.loop()}start(){Qr.init(),this.sim.start()}setCamMode(t){if(this.camMode=t,this.controls.enabled=t==="free",t==="free"){const n=this.mainBodyPos();this.controls.target.copy(n)}}setWarp(t){this.warpManual=t,this.warpAuto=!1}setAuto(){this.warpAuto=!0}skip(){this.skipTarget=this.sim.events.length}toggleMute(){Qr.muted=!Qr.muted}mainBodyKey(){const t=this.sim;if(this.camMode==="s1"&&t.s1)return"s1";if(this.camMode==="s2")return"core";if(this.camMode==="auto"||this.camMode==="pad"||this.camMode==="free"){if(t.s1){const n=t.s1.phase;if(n==="BOOSTBACK"||n==="ENTRY"||n==="LANDING"||n==="DESCENT"&&t.s1.alt<18e3||(n==="LANDED"||n==="FAILED")&&!t.sat)return"s1"}return t.sat&&t.missionDone?"sat":"core"}return"core"}bodyOf(t){return t==="s1"?this.sim.s1:t==="sat"?this.sim.sat:this.sim.core}centerOffset(t){return t==="s1"?21:t==="sat"?2:this.sim.s1Attached?35:this.sim.fairingOn?15:8}baseDist(t){return t==="s1"?95:t==="sat"?26:this.sim.s1Attached?150:80}mainBodyPos(){const t=this.mainBodyKey(),n=this.bodyOf(t),a=new I(0,1,0).applyQuaternion(n.quat);return n.pos.clone().addScaledVector(a,this.centerOffset(t))}handleEvents(){const t=this.sim.events;for(;this.evSeen<t.length;){const n=t[this.evSeen++];if(Qr.blip(n.good===!1?300:880),n.text.includes("点火")&&(this.shakeAmp=Math.max(this.shakeAmp,1.1)),n.text.includes("起飞")&&(this.shakeAmp=Math.max(this.shakeAmp,1.6)),n.text.includes("触地")||n.text.includes("硬着陆")){this.shakeAmp=Math.max(this.shakeAmp,2.6);const a=this.sim.s1;if(a)for(let o=0;o<60;o++){const c=Math.random()*Math.PI*2;this.dust.emit(this.sim.t,a.pos,new I(Math.cos(c)*14,2,Math.sin(c)*14),2.5,6,3,6)}}}}syncVisuals(t,n){const a=this.sim,o=a.core;if(this.rk.coreRoot.position.copy(o.pos),this.rk.coreRoot.quaternion.copy(o.quat),a.s1&&this.rk.s1Group.parent===this.rk.coreRoot&&(this.rk.coreRoot.remove(this.rk.s1Group),this.s1Root.add(this.rk.s1Group),this.rk.s2Assembly.position.y=0),a.s1&&(this.s1Root.position.copy(a.s1.pos),this.s1Root.quaternion.copy(a.s1.quat)),a.fairingSepped&&this.rk.fairingA.parent===this.rk.s2Assembly)for(const[T,y]of[[this.rk.fairingA,1],[this.rk.fairingB,-1]]){const _=new I,O=new Zi;T.getWorldPosition(_),T.getWorldQuaternion(O),this.rk.s2Assembly.remove(T),this.scene.add(T),T.position.copy(_),T.quaternion.copy(O);const D=new I(y,0,0).applyQuaternion(O);this.fairingKin.push({g:T,vel:o.vel.clone().addScaledVector(D,5),rotAxis:new I(0,0,y).applyQuaternion(O),born:a.t})}for(let T=this.fairingKin.length-1;T>=0;T--){const y=this.fairingKin[T],_=y.g.position.clone().sub(a.EC).normalize();y.vel.addScaledVector(_,-9.2*t),y.g.position.addScaledVector(y.vel,t),y.g.rotateOnWorldAxis(y.rotAxis,.35*t),a.t-y.born>60&&(this.scene.remove(y.g),this.fairingKin.splice(T,1))}if(a.sat&&this.rk.satGroup.parent===this.rk.s2Assembly&&(this.rk.s2Assembly.remove(this.rk.satGroup),this.satRoot.add(this.rk.satGroup),this.rk.satGroup.position.set(0,0,0)),a.sat&&(this.satRoot.position.copy(a.sat.pos),this.satRoot.quaternion.copy(a.sat.quat)),a.panelStart>0){const T=Nn.clamp((a.t-a.panelStart)/7,.001,1);for(const y of this.rk.panels)y.scale.setScalar(T)}for(const T of this.rk.legs){const y=a.legsOut?-1.05:.04;T.rotation.z+=(y-T.rotation.z)*Math.min(1,n*2.2)}for(const T of this.rk.fins){const y=a.finsOut?0:Math.PI/2;T.rotation.z+=(y-T.rotation.z)*Math.min(1,n*2)}if(a.t>-.2)for(const T of this.env.umbArms)T.rotation.y+=(-1.25-T.rotation.y)*Math.min(1,n*1.4);const c=new I(a.ship.x,Yn,a.ship.z).normalize(),f=a.EC.clone().addScaledVector(c,Yn);this.env.ship.position.copy(f),this.env.ship.quaternion.setFromUnitVectors(new I(0,1,0),c);const h=this.env.ship.getObjectByName("radar");h&&(h.rotation.y+=n*1.5);const p=(T,y,_,O,D)=>{const{p:b}=Jr(_),Z=Nn.clamp(1+2.6*(1-b/Rp),1,3.4);for(let F=0;F<T.length;F++){const z=O(F)&&y>.02;T[F].mesh.visible=z,z&&(T[F].mat.uniforms.uThr.value=y,T[F].mat.uniforms.uTime.value=performance.now()/1e3,T[F].mat.uniforms.uExpand.value=Z,T[F].mesh.scale.set(1,D*y*(.7+Z*.45),1))}};if(a.s1Attached)p(this.plumes1,o.throttle,o.alt,()=>!0,9);else if(a.s1){const T=a.s1,y=new Set([0,1,5]);p(this.plumes1,T.throttle,T.alt,_=>y.has(_),8)}p(this.plumes2,a.s1Attached?0:o.throttle,o.alt,()=>!0,7);const m=a.t;if(a.running){if(m>-6&&m<4)for(let T=0;T<6;T++)this.steam.emit(m,new I((Math.random()-.5)*16,6,(Math.random()-.5)*16),new I((Math.random()-.5)*10,3,(Math.random()-.5)*10),5,8,4,3);if(m>-3&&o.alt<220&&o.throttle>.05){const T=o.throttle;for(let y=0;y<10*T;y++){const _=Math.random()>.5?1:-1,O=22+Math.random()*26;this.padFire.emit(m,new I((Math.random()-.5)*6,1.5,_*(14+Math.random()*10)),new I((Math.random()-.5)*8,4+Math.random()*7,_*O),1.3,7,2,4),this.padSmoke.emit(m,new I((Math.random()-.5)*8,2,_*(20+Math.random()*16)),new I((Math.random()-.5)*12,6+Math.random()*9,_*O*1.15),7,12,4,8)}}if(o.throttle>.05&&a.s1Attached&&o.alt>120&&o.alt<32e3){const T=o.pos.clone();for(let y=0;y<3;y++)this.trailSmoke.emit(m,T,new I((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6),14,10,6,2)}}if(this.padFire.tick(m),this.padSmoke.tick(m),this.steam.tick(m),this.trailSmoke.tick(m),this.dust.tick(m),a.s1&&a.s1.q>4e3&&a.s1.vmag>700&&(a.s1.phase==="DESCENT"||a.s1.phase==="ENTRY")){const T=a.s1;this.reGlow.visible=!0,this.reGlow.position.copy(T.pos);const y=Nn.clamp(T.q*(T.vmag-600)/32e6,0,.85);this.reGlow.material.opacity=y,this.reGlow.scale.setScalar(30+y*60)}else this.reGlow.visible=!1;if(o.mach>.94&&o.mach<1.14&&o.q>6e3&&a.s1Attached){this.shock.visible=!0;const T=new I(0,1,0).applyQuaternion(o.quat);this.shock.position.copy(o.pos).addScaledVector(T,Vt.totalLen+2),this.shock.quaternion.setFromUnitVectors(new I(0,1,0),o.vel.clone().normalize());const y=1-Math.abs(o.mach-1.04)/.1;this.shock.material.opacity=Math.max(0,y)*.3}else this.shock.visible=!1;if(a.running&&a.t>0&&(a.s1?(this.trailS1.push(a.s1.pos.clone(),60),this.trailS2.push(o.pos.clone(),120)):this.trailS1.push(o.pos.clone(),40)),a.orbitFinal&&!this.orbitLineDone){this.orbitLineDone=!0;const T=a.orbitFinal,y=T.eVec.clone().normalize(),O=T.hVec.clone().normalize().clone().cross(y),D=[],b=T.a*(1-T.e*T.e);for(let F=0;F<=256;F++){const z=F/256*Math.PI*2,V=b/(1+T.e*Math.cos(z));D.push(a.EC.clone().addScaledVector(y,V*Math.cos(z)).addScaledVector(O,V*Math.sin(z)))}const Z=new Vx(new Pn().setFromPoints(D),new Vp({color:3407820,transparent:!0,opacity:.7}));Z.frustumCulled=!1,this.scene.add(Z)}const v=Math.max(0,this.cam.position.distanceTo(a.EC)-Yn),x=Math.exp(-v/15e3);this.env.skyMat.uniforms.uFade.value=x,this.env.skyDome.position.copy(this.cam.position),this.env.stars.material.opacity=1-x,this.env.stars.position.copy(this.cam.position);let M=0;o.throttle>0&&(M+=o.throttle*.5),a.s1&&a.s1.throttle>0&&(M+=a.s1.throttle*.35);const E=this.cam.position.distanceTo(this.mainBodyPos());Qr.setRumble(M*Nn.clamp(300/Math.max(E,50),.15,1))}trackCam(t,n,a,o,c,f){const h=this.bodyOf(n);if(!h)return;const p=new I(0,1,0).applyQuaternion(h.quat),m=h.pos.clone().addScaledVector(p,this.centerOffset(n)),g=h.pos.clone().sub(this.sim.EC).normalize();let v=p.clone().cross(g);v.lengthSq()<.03?v=a.clone():v.normalize(),v.dot(a)<0&&v.negate(),a.copy(v);const x=m.clone().addScaledVector(v,o).addScaledVector(g,o*.16);c&&this.camInit?(this.camPosSm.lerp(x,1-Math.exp(-f*6)),t.position.copy(this.camPosSm)):(t.position.copy(x),c&&(this.camPosSm.copy(x),this.camInit=!0)),t.up.copy(g),t.lookAt(m)}updateCamera(t,n){const a=this.canvas.getBoundingClientRect(),o=Math.max(a.width,1),c=Math.max(a.height,1),f=Math.round(o*Math.min(devicePixelRatio,2)),h=Math.round(c*Math.min(devicePixelRatio,2));(this.canvas.width!==f||this.canvas.height!==h)&&this.renderer.setSize(o,c,!1);const p=o/c;this.cam.aspect=p,this.cam.fov=p<1.2?Nn.clamp(50/p*.85,46,100):50,this.cam.updateProjectionMatrix();const m=this.mainBodyKey();if(this.camMode==="free"?(this.controls.target.lerp(this.mainBodyPos(),.06),this.controls.update()):this.camMode==="pad"?(this.cam.up.set(0,1,0),this.cam.position.set(175,22,120),this.cam.lookAt(this.mainBodyPos())):this.trackCam(this.cam,m,this.prevSide,this.baseDist(m)*this.wheelScale,!0,t),this.shakeAmp>.01){this.shakeAmp*=Math.exp(-t*2.2);const v=this.shakeAmp;this.cam.position.add(new I((Math.random()-.5)*v,(Math.random()-.5)*v,(Math.random()-.5)*v))}const g=this.sim.core;if(g.throttle>.3&&this.cam.position.distanceTo(g.pos)<500){const v=g.throttle*.12;this.cam.position.add(new I((Math.random()-.5)*v,(Math.random()-.5)*v,(Math.random()-.5)*v))}}pipBodyKey(){var a;const t=this.mainBodyKey(),n=this.sim;return n.s1?n.s1.phase==="LANDED"||n.s1.phase==="FAILED"?t!=="s1"&&n.t-(((a=n.events.find(o=>o.text.includes("触地")||o.text.includes("硬着陆")))==null?void 0:a.t)??0)<30?"s1":t==="s1"?"core":null:t==="s1"?"core":"s1":null}render(){const t=this.renderer,n=new Dt;t.getSize(n),t.getPixelRatio(),t.setScissorTest(!1),t.setViewport(0,0,n.x,n.y),t.render(this.scene,this.cam);const a=this.pipBodyKey();if(a&&this.camMode!=="free"){const o=Nn.clamp(n.x*.24,180,360),c=o*.5625,f=12,h=292;this.pipCam.aspect=16/9,this.pipCam.fov=42,this.pipCam.updateProjectionMatrix(),this.trackCam(this.pipCam,a,this.prevSidePip,this.baseDist(a)*1.1,!1,0),t.setScissorTest(!0),t.setScissor(f,h,o,c),t.setViewport(f,h,o,c),t.render(this.scene,this.pipCam),t.setScissorTest(!1),this._pipOn=!0}else this._pipOn=!1}publishSnap(t,n){var p;if(t<this.pubNext)return;this.pubNext=t+100;const a=this.sim,o=a.core,c=a.coreMass(),f=a.s2Elems,h={running:a.running,t:a.t,warp:n,warpAuto:this.warpAuto,camMode:this.camMode,muted:Qr.muted,phaseCore:o.phase,phaseS1:((p=a.s1)==null?void 0:p.phase)??"",banner:a.banner,events:a.events.slice(),telem:{alt:o.alt,vel:o.vmag,vv:o.vv,q:o.q,mach:o.mach,thrustKN:o.thrustN/1e3,throttle:o.throttle,twr:o.thrustN/(c*Bi),s1PropPct:a.s1Prop/Vt.s1Prop*100,s2PropPct:a.s2Prop/Vt.s2Prop*100},s1t:a.s1?{alt:a.s1.alt,vel:a.s1.vmag,phase:a.s1.phase}:null,orbit:f&&f.valid?{apo:f.apoAlt,peri:f.periAlt,tApo:f.tToApo,vel:o.vmag}:null,hist:a.hist,pip:this._pipOn,landedOk:a.landedOk,missionDone:a.missionDone};tR(h)}}const Xs=new iR,aR=[["全箭长度",`${Vt.totalLen} m`],["芯级直径",`${Vt.dia} m`],["整流罩",`Φ${Vt.fairingDia} m × ${Vt.fairingLen} m`],["起飞质量",`${(Bw()/1e3).toFixed(0)} t`],["一级动力","9 × 液氧煤油（1 中心 + 8 环形）"],["一级海平面推力",`${(Vt.n1*Vt.eng1SL/1e3).toFixed(0)} kN`],["二级动力",`4 × ${(Vt.eng2Vac/1e3).toFixed(0)} kN（真空）`],["目标轨道",`${Vt.targetApo/1e3} km 近圆轨道`],["发射场",`${so.name}（${so.lat}°N ${so.lon}°E）`],["回收方式","一级海上回收船着陆（东 50 km）"]],sR=["球形引力场 μ=3.986e14","分段指数大气","变质量火箭方程","推力/比冲高度补偿","重力转弯制导","动压/过载闭环节流","Boostback 落点闭环","Hoverslam 恒减速着陆","GPU 粒子特效","轨道根数解算"];function rR({onIgnite:r}){return wt.jsx("div",{className:"absolute inset-0 z-20 flex items-center justify-center",style:{background:"radial-gradient(ellipse at 50% 120%, rgba(20,40,90,.85), rgba(2,4,10,.94))"},children:wt.jsxs("div",{className:"max-w-3xl w-[92%] text-center",children:[wt.jsx("div",{className:"text-[13px] tracking-[0.5em] text-sky-400/80 mb-2",children:"CHINA AEROSPACE · FULL MISSION SIMULATION"}),wt.jsxs("h1",{className:"text-4xl md:text-5xl font-bold text-white mb-1",children:["长征十二号乙 ",wt.jsx("span",{className:"text-sky-400",children:"CZ-12B"})]}),wt.jsx("div",{className:"text-slate-300 mb-6",children:"可回收运载火箭 · 全任务物理仿真"}),wt.jsx("div",{className:"hud-panel p-4 mb-4 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-left text-[13px]",children:aR.map(([t,n])=>wt.jsxs("div",{className:"flex justify-between border-b border-sky-900/40 py-1",children:[wt.jsx("span",{className:"text-slate-400",children:t}),wt.jsx("span",{className:"text-sky-200 mono ml-2",children:n})]},t))}),wt.jsx("div",{className:"flex flex-wrap justify-center gap-2 mb-8",children:sR.map(t=>wt.jsx("span",{className:"px-2.5 py-1 rounded-full text-[11px] bg-sky-500/10 border border-sky-500/30 text-sky-300",children:t},t))}),wt.jsx("button",{onClick:r,className:`ignite-btn px-14 py-4 rounded-xl text-xl font-bold text-white tracking-widest cursor-pointer
                     bg-gradient-to-b from-red-500 to-red-700 hover:from-red-400 hover:to-red-600 active:scale-95 transition`,children:"点火发射 IGNITION"}),wt.jsx("div",{className:"text-slate-500 text-xs mt-4",children:"T-8s 程序启动 · 滚轮缩放 · 底部控制条切换相机/倍率"})]})})}function rx(r){const t=r<0?"-":"+",n=Math.abs(r),a=Math.floor(n/60),o=Math.floor(n%60);return`T${t}${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")}`}const ox={PAD:"发射前程序",ASCENT:"一级上升",MECO:"MECO / 待分离",S2_WAIT:"级间滑行",S2_BURN1:"二级一段燃烧",COAST1:"滑行至远地点",S2_BURN2:"二级圆化燃烧",ORBIT:"在轨",FLIP:"一级调姿",BOOSTBACK:"返场点火",COAST:"惯性滑行",ENTRY:"再入减速",DESCENT:"气动下降",LANDING:"着陆点火",LANDED:"回收成功",FAILED:"硬着陆"};function oR({hist:r}){const t=Ta.useRef(null);return Ta.useEffect(()=>{const n=t.current;if(!n)return;const a=n.getContext("2d"),o=n.width,c=n.height;a.clearRect(0,0,o,c);const f=r.t.length;if(f<2)return;const h=Math.max(...r.alt,1),p=Math.max(...r.vel,1),m=(g,v,x)=>{a.strokeStyle=x,a.lineWidth=1.5,a.beginPath();for(let M=0;M<f;M++){const E=M/(f-1)*o,T=c-g[M]/v*(c-6)-3;M?a.lineTo(E,T):a.moveTo(E,T)}a.stroke()};m(r.alt,h,"#38bdf8"),m(r.vel,p,"#fb923c")}),wt.jsx("canvas",{ref:t,width:230,height:64,className:"w-full"})}function lR(){const r=eR(),t=r.telem,n=Ta.useRef(null);Ta.useEffect(()=>{var h;(h=n.current)==null||h.scrollTo(0,1e6)},[r.events.length]);const a=(h,p)=>wt.jsx("div",{className:"h-1.5 bg-slate-800 rounded overflow-hidden flex-1",children:wt.jsx("div",{className:"h-full rounded",style:{width:`${Math.max(0,Math.min(100,h))}%`,background:p}})}),o="px-2 py-1 rounded text-[11px] cursor-pointer border transition select-none ",c="bg-sky-500/30 border-sky-400/60 text-sky-100 ",f="bg-slate-800/50 border-slate-600/40 text-slate-300 hover:bg-slate-700/50 ";return wt.jsxs("div",{className:"absolute inset-0 z-10 pointer-events-none text-[12px]",children:[wt.jsxs("div",{className:"absolute top-3 left-3 hud-panel px-3 py-2",children:[wt.jsx("div",{className:"font-bold text-white text-sm",children:"CZ-12B 全任务仿真"}),wt.jsxs("div",{className:"text-sky-300",children:["核心级：",ox[r.phaseCore]??r.phaseCore]}),r.phaseS1&&wt.jsxs("div",{className:"text-orange-300",children:["一 级：",ox[r.phaseS1]??r.phaseS1]})]}),wt.jsxs("div",{className:"absolute top-3 left-1/2 -translate-x-1/2 hud-panel px-5 py-1.5 text-center",children:[wt.jsx("span",{className:"mono text-xl text-white font-bold",children:rx(r.t)}),wt.jsxs("span",{className:"ml-3 text-amber-300 mono",children:[r.warp,"×",r.warpAuto?" A":""]})]}),wt.jsxs("div",{className:"absolute top-3 right-3 hud-panel px-3 py-2 w-[290px]",children:[wt.jsx("div",{className:"text-slate-400 mb-1",children:"事件日志"}),wt.jsx("div",{ref:n,className:"log-scroll max-h-40 overflow-y-auto space-y-0.5",children:r.events.map((h,p)=>wt.jsxs("div",{className:h.good===!1?"text-red-300":"text-sky-100",children:[wt.jsx("span",{className:"mono text-slate-500 mr-1.5",children:rx(h.t)}),h.text]},p))})]}),wt.jsxs("div",{className:"absolute bottom-14 left-3 hud-panel px-3 py-2 w-[250px] space-y-1",children:[wt.jsx("div",{className:"text-slate-400",children:"遥测 · 核心级"}),wt.jsxs("div",{className:"grid grid-cols-2 gap-x-3 mono text-sky-100",children:[wt.jsxs("div",{children:["高度 ",wt.jsx("b",{className:"text-white",children:t.alt<1e5?(t.alt/1e3).toFixed(2):(t.alt/1e3).toFixed(1)})," km"]}),wt.jsxs("div",{children:["速度 ",wt.jsx("b",{className:"text-white",children:t.vel.toFixed(0)})," m/s"]}),wt.jsxs("div",{children:["动压 ",wt.jsx("b",{className:"text-white",children:(t.q/1e3).toFixed(1)})," kPa"]}),wt.jsxs("div",{children:["马赫 ",wt.jsx("b",{className:"text-white",children:t.mach.toFixed(2)})]}),wt.jsxs("div",{children:["推力 ",wt.jsx("b",{className:"text-white",children:t.thrustKN.toFixed(0)})," kN"]}),wt.jsxs("div",{children:["节流 ",wt.jsx("b",{className:"text-white",children:(t.throttle*100).toFixed(0)}),"%"]}),wt.jsxs("div",{children:["推重比 ",wt.jsx("b",{className:"text-white",children:t.twr.toFixed(2)})]}),wt.jsxs("div",{children:["垂速 ",wt.jsx("b",{className:"text-white",children:t.vv.toFixed(0)})," m/s"]})]}),wt.jsxs("div",{className:"flex items-center gap-2 pt-1",children:[wt.jsx("span",{className:"w-14 text-slate-400",children:"一级燃料"}),a(t.s1PropPct,"#fb923c"),wt.jsxs("span",{className:"mono w-9 text-right",children:[t.s1PropPct.toFixed(0),"%"]})]}),wt.jsxs("div",{className:"flex items-center gap-2",children:[wt.jsx("span",{className:"w-14 text-slate-400",children:"二级燃料"}),a(t.s2PropPct,"#38bdf8"),wt.jsxs("span",{className:"mono w-9 text-right",children:[t.s2PropPct.toFixed(0),"%"]})]}),r.s1t&&wt.jsxs("div",{className:"text-orange-300 mono pt-1 border-t border-slate-700/60",children:["一级 h=",(r.s1t.alt/1e3).toFixed(1),"km v=",r.s1t.vel.toFixed(0),"m/s"]})]}),wt.jsxs("div",{className:"absolute bottom-14 right-3 hud-panel px-3 py-2 w-[250px]",children:[wt.jsx("div",{className:"text-slate-400 mb-1",children:"轨道根数"}),r.orbit?wt.jsxs("div",{className:"grid grid-cols-2 gap-x-3 mono text-sky-100",children:[wt.jsxs("div",{children:["远地点 ",wt.jsx("b",{className:"text-white",children:(r.orbit.apo/1e3).toFixed(0)})," km"]}),wt.jsxs("div",{children:["近地点 ",wt.jsx("b",{className:"text-white",children:r.orbit.peri>-6e6?(r.orbit.peri/1e3).toFixed(0):"—"})," km"]}),wt.jsxs("div",{children:["倾角 ",wt.jsx("b",{className:"text-white",children:"19.6°"})]}),wt.jsxs("div",{children:["到远点 ",wt.jsx("b",{className:"text-white",children:r.orbit.tApo.toFixed(0)})," s"]})]}):wt.jsx("div",{className:"text-slate-500",children:"亚轨道段…"}),wt.jsxs("div",{className:"mt-1 border-t border-slate-700/60 pt-1",children:[wt.jsxs("div",{className:"flex justify-between text-[10px] text-slate-400",children:[wt.jsx("span",{className:"text-sky-400",children:"高度"}),wt.jsx("span",{className:"text-orange-400",children:"速度"})]}),wt.jsx(oR,{hist:r.hist})]})]}),r.pip&&wt.jsx("div",{className:"absolute pointer-events-none border border-sky-400/50 rounded-sm",style:{left:12,bottom:292,width:"clamp(180px, 24vw, 360px)",aspectRatio:"16/9"},children:wt.jsx("div",{className:"absolute -top-5 left-0 text-[10px] text-sky-300 bg-slate-900/70 px-1.5 rounded",children:"另一级视角 PiP"})}),r.banner&&wt.jsx("div",{className:"banner-anim absolute left-1/2 top-[22%] -translate-x-1/2 text-center pointer-events-none",children:wt.jsx("div",{className:`text-2xl md:text-3xl font-bold px-8 py-3 rounded-xl border backdrop-blur
            ${r.banner.good===!1?"text-red-300 border-red-500/50 bg-red-950/40":"text-white border-sky-400/40 bg-sky-950/40"}`,children:r.banner.text})},r.banner.t+r.banner.text),wt.jsxs("div",{className:"absolute bottom-3 left-1/2 -translate-x-1/2 hud-panel px-3 py-2 flex items-center gap-2 pointer-events-auto",children:[wt.jsx("span",{className:"text-slate-400",children:"倍率"}),[1,2,4,8,16].map(h=>wt.jsxs("button",{className:o+(!r.warpAuto&&r.warp===h?c:f),onClick:()=>Xs.setWarp(h),children:[h,"×"]},h)),wt.jsx("button",{className:o+(r.warpAuto?c:f),onClick:()=>Xs.setAuto(),children:"AUTO"}),wt.jsx("span",{className:"w-px h-4 bg-slate-600 mx-1"}),wt.jsx("span",{className:"text-slate-400",children:"相机"}),["auto","s1","s2","pad","free"].map(h=>wt.jsx("button",{className:o+(r.camMode===h?c:f),onClick:()=>Xs.setCamMode(h),children:h.toUpperCase()},h)),wt.jsx("span",{className:"w-px h-4 bg-slate-600 mx-1"}),wt.jsx("button",{className:o+f,onClick:()=>Xs.skip(),children:"跳至下一事件 ≫"}),wt.jsx("button",{className:o+(r.muted?c:f),onClick:()=>Xs.toggleMute(),children:r.muted?"🔇":"🔊"}),wt.jsx("button",{className:o+f,onClick:()=>location.reload(),children:"重启 ↺"})]})]})}function cR(){const r=Ta.useRef(null),[t,n]=Ta.useState(!1),a=Ta.useRef(!1);return Ta.useEffect(()=>{r.current&&!a.current&&(a.current=!0,Xs.init(r.current))},[]),wt.jsxs("div",{className:"w-full h-full relative",children:[wt.jsx("canvas",{ref:r,className:"w-full h-full block"}),t?wt.jsx(lR,{}):wt.jsx(rR,{onIgnite:()=>{Xs.start(),n(!0)}})]})}_M.createRoot(document.getElementById("root")).render(wt.jsx(cR,{}));
