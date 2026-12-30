import{d as Qt,c as Tt,k as Pt,t as Bt}from"./vision_bundle-DEXTPewN.js";/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=(...t)=>{const e=new Set;for(const n of t)if(typeof n=="string")for(const a of n.split(/\s+/))a&&e.add(a);return[...e].join(" ")};/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=t=>{if(t==null||typeof t!="object")return!1;for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&t[e]!=null)return!0;return!1};/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=t=>{let e="",n=!1;for(const a of t){if(a==="-"||a==="_"||a<=" "){n=e.length>0;continue}e.length===0?e+=a.toLowerCase():e+=n?a.toUpperCase():a,n=!1}return e};/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nt=t=>{const e=Dt(t);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=t=>Array.from(t.attributes).reduce((e,n)=>(e[n.name]=n.value,e),{}),bt=t=>typeof t=="string"?t.split(" ").filter(Boolean):!t||!t.class?[]:t.class&&typeof t.class=="string"?t.class.split(" ").filter(Boolean):t.class&&Array.isArray(t.class)?t.class.filter(Boolean):[],vt=(t,{nameAttr:e,icons:n,attrs:a})=>{var m;const o=t.getAttribute(e);if(o==null)return;const c=Nt(o),l=n[c];if(!l)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const i=Rt(t),f=Mt(i)||Mt(a)?{}:{"aria-hidden":"true"},r={...Qt,"data-lucide":o,...f,...a,...i},u=bt(i),s=bt(a),p=It("lucide",`lucide-${o}`,...u,...s);p&&Object.assign(r,{class:p});const h=Tt(l,r);return(m=t.parentNode)==null?void 0:m.replaceChild(h,t)};/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=[["path",{d:"m11 10 3 3"}],["path",{d:"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"}],["path",{d:"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ft=[["path",{d:"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"}],["path",{d:"m5.082 11.09 8.828 8.828"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=[["path",{d:"M11 7 6 2"}],["path",{d:"M18.992 12H2.041"}],["path",{d:"M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595"}],["path",{d:"m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wt=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xt=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jt=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yt=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.97.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xt=({icons:t={},nameAttr:e="data-lucide",attrs:n={},root:a=document,inTemplates:o}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof a>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(a.querySelectorAll(`[${e}]`)).forEach(l=>vt(l,{nameAttr:e,icons:t,attrs:n})),o&&Array.from(a.querySelectorAll("template")).forEach(i=>xt({icons:t,nameAttr:e,attrs:n,root:i.content,inTemplates:o})),e==="data-lucide"){const l=a.querySelectorAll("[icon-name]");l.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(l).forEach(i=>vt(i,{nameAttr:"icon-name",icons:t,attrs:n})))}};function Gt(t,e,n){t.save(),t.translate(e/2,n/2);const a=Math.min(e/900,n/540);t.scale(a,a),t.translate(-400,-250),t.lineCap=t.lineJoin="round";const o="#283560",c="#5389f8",l="#88cbff",i="#23b799",f="#ffb737";function r(u,s=o,p=6,h){let m=new Path2D(u);h&&(t.fillStyle=h,t.fill(m)),t.strokeStyle=s,t.lineWidth=p,t.stroke(m)}r("M466 149a52 51 0 1 1 1 0",f,7,f);for(let u=0;u<12;u++)t.save(),t.translate(466,98),t.rotate(u*Math.PI/6),r("M0 72l1 16",f,7),t.restore();for(let[u,s,p]of[[95,123,1],[565,156,.72],[240,72,.5]])t.save(),t.translate(u,s),t.scale(p,p),r("M0 0Q-5 -23 25 -22C29 -64 90 -61 91 -27Q124 -33 127 -3Q72 2 0 0Z",l,6),t.restore();r("M97 305L282 104Q291 94 300 106L420 241L483 178Q490 171 496 177L635 313Z",o,7,"#96ceff"),r("M291 102L469 303L348 301Z",c,3,c),r("M485 180L620 303H536Z",c,3,c),r("M211 181L282 104Q291 94 300 106L371 186L323 169L306 198L275 163L244 189L238 172Z",o,6,"white"),r("M436 224L483 178Q490 171 496 177L543 226L508 213L489 236L472 211Z",o,6,"white"),r("M60 311Q184 223 373 302Q550 221 737 309Q396 322 60 311",i,6,"#76e0b0"),r("M49 313Q388 309 752 314"),r("M140 336Q360 330 655 337M220 359L338 358M500 358L605 358M298 402L455 401M480 386L563 384M187 380L230 379M363 430L415 430",l,8),r("M374 357l87 1M396 378l46 1M408 395l17 0",f,8);for(let[u,s,p]of[[120,320,.82],[172,329,1.25],[224,315,.65],[612,321,.8],[668,322,1.2],[712,323,.57]])t.save(),t.translate(u,s),t.scale(p,p),r("M0 0V-49",o,8),r("M-34 -21L-13 -54H-26L-8 -82H-18L1 -119L21 -82H11L29 -54H16L36 -21Z",o,6,i),t.restore();r("M541 66q13 -2 23 10q5 -13 21 -17M595 91q12 -1 18 8q5 -12 18 -13M341 67q11 0 18 10q4 -12 17 -13",o,5),t.restore()}const Lt=t=>Math.max(0,Math.min(1,t));function $t(t,e,n){function a(l,i,f,r,u){const s=(t[f].x-t[i].x)*e,p=(t[f].y-t[i].y)*n,h=s*s+p*p;if(h<4)return null;const m=(t[l].x-t[i].x)*e,S=(t[l].y-t[i].y)*n,g=((t[u].y-t[r].y)*n*s-(t[u].x-t[r].x)*e*p)/h;return[(m*s+S*p)/h,(S*s-m*p)/h,g]}const o=a(473,362,263,386,374),c=a(468,33,133,159,145);return!o||!c?null:[(o[0]+c[0])/2,(o[1]+c[1])/2,o[2],c[2],...o.slice(0,2),...c.slice(0,2)]}function te(t){return t[0].map((e,n)=>{const a=t.map(o=>o[n]).sort((o,c)=>o-c);return(a[Math.floor(a.length/2)]+a[Math.floor((a.length-1)/2)])/2})}function ee(t,e=[[.5,.5],[.06,.5],[.94,.5],[.5,.06],[.5,.94]]){const[n,a,o,c,l]=t,i=o[0]-a[0],f=l[1]-c[1],r=l[0]-c[0],u=o[1]-a[1],s=i*f-r*u;if(Math.abs(s)<.001)return null;function p(m){const S=m[0]-n[0],g=m[1]-n[1];return[(S*f-g*r)/s,(g*i-S*u)/s]}const h=t.map(p);return m=>{const[S,g]=p(m);let x=0,D=0,N=0,C=0,w=0,Q=0;const W=h.map(([O,A])=>{const L=O-S,M=A-g,b=1/(.025+L*L+M*M)**2;return x+=b*L*L,D+=b*L*M,N+=b*M*M,C+=b*L,w+=b*M,Q+=b,[L,M,b]}),k=x*N-D*D,X=D*w-N*C,T=D*C-x*w;return[0,1].map(O=>Lt(W.reduce((A,[L,M,b],R)=>A+e[R][O]*b*(k+X*L+T*M),0)/(Q*k+C*X+w*T)))}}function ne(t,e,n){if(!t)return e;const a=Math.hypot(e[0]-t[0],e[1]-t[1]),o=100-45*Lt(a/180),c=1-Math.exp(-n/o);return t.map((l,i)=>l+(e[i]-l)*c)}function ae(t){const e=[[.5,.5],[.06,.5],[.94,.5],[.5,.06],[.5,.94],[.06,.06],[.94,.06],[.94,.94],[.06,.94]];if(t)for(const n of[...document.querySelectorAll("#tools button")].slice(0,4)){const a=n.getBoundingClientRect();e.push([(a.left+a.width/2)/innerWidth,(a.top+a.height/2)/innerHeight])}return e}function oe(t){const e=t("#eyes");e.innerHTML=["Левый","Правый"].map((a,o)=>`<div>
 <svg viewBox="0 0 100 60"><defs><clipPath id="eye${o}"><path d="M3 30 Q50 -21 97 30 Q50 81 3 30Z"/></clipPath></defs>
 <path fill="white" d="M3 30 Q50 -21 97 30 Q50 81 3 30Z"/>
 <rect width="100" height="60" fill="none"/>
 <g clip-path="url(#eye${o})"><g class="pupil" transform="translate(50 30)"><circle r="19" class="iris"/><circle r="11" fill="#141322"/><circle cx="5" cy="-6" r="4" fill="white"/></g></g></svg>${a}</div>`).join("");const n=[...e.querySelectorAll("svg")];return(a,o,c)=>{t("#signal").textContent=c,e.classList.toggle("idle",!a),n.forEach((l,i)=>{l.classList.toggle("closed",!!(o!=null&&o[i]));const f=a?50-(a[4+i*2]-.5)*140:50,r=a?30+a[5+i*2]*140:30;l.querySelector(".pupil").setAttribute("transform",`translate(${f} ${r})`)})}}function ie({$:t,history:e,finish:n,move:a,drawing:o,click:c}){const l=t("dialog"),i=t("video"),f=t("#cursor"),r=t("#state"),u=t("#cal"),s=t("#error");let p,h,m,S,g,x,D,N,C,w,Q,W,k,X,T=0,O=0,A;const L=oe(t);L(null,null,"Камера выключена");const M=()=>!u.hidden;function b(d){n(),t("#guide").hidden=d,t("#prefs").hidden=!d,t("h2").textContent=d?"Калибровка взгляда":"Как рисовать глазами",t("#stop").hidden=!h,i.hidden=!h,l.showModal(),R()}function R(){f.hidden=!0,g==null||g.classList.remove("focus"),g=null,x=null,k=null}function U(){T++,cancelAnimationFrame(N),h==null||h.getTracks().forEach(d=>d.stop()),h=null,i.srcObject=null,L(null,null,"Камера выключена"),m=null,u.hidden=!0,n(),R(),r.textContent="Режим мыши",t("#cam span").textContent="Включить камеру",t("#start").disabled=!1}t("#cam").onclick=()=>h?U():b(!0),t("#settings").onclick=()=>b(!0),t("#help").onclick=()=>b(!1),t("#close").onclick=()=>l.close(),l.onclose=()=>{!M()&&!m&&U()},t("#stop").onclick=()=>{U(),l.close()},t("#delay").value=localStorage.blinkDelay||250;const ht=()=>{t("#ms").textContent=t("#delay").value+" мс",localStorage.blinkDelay=t("#delay").value};t("#delay").oninput=t("#delay").onchange=ht,ht();function pt(){w=0,Q=[],t("#target").style.cssText="left:"+A[C][0]*100+"%;top:"+A[C][1]*100+"%",t("#hint").textContent="Смотрите на точку · "+(C+1)+" из "+A.length}t("#start").onclick=async()=>{const d=++T;s.textContent="Подключение камеры…",t("#start").disabled=!0;try{if(!h){const j=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:!1});if(d!==T){j.getTracks().forEach($=>$.stop());return}h=j,i.srcObject=j,await i.play(),p??(p=await Pt.createFromOptions(await Bt.forVisionTasks(new URL("./wasm",document.baseURI).href),{baseOptions:{modelAssetPath:"./face.task"},runningMode:"VIDEO",numFaces:1,outputFaceBlendshapes:!0}))}if(d!==T)return;s.textContent="",u.hidden=!1,l.close(),A=ae(t("#extra").checked),C=0,W=[],pt(),R(),cancelAnimationFrame(N),N=requestAnimationFrame(mt)}catch(j){d===T&&(U(),s.textContent="Не удалось запустить камеру. Проверьте подключение и доступ в браузере. "+j.message)}finally{d===T&&(t("#start").disabled=!1)}},t("#cancel").onclick=()=>{u.hidden=!0,m?R():U()},window.addEventListener("keydown",d=>{d.key==="Escape"&&M()&&t("#cancel").click()}),document.addEventListener("visibilitychange",()=>{n(),R()});function mt(d){var yt;if(N=requestAnimationFrame(mt),i.readyState<2||i.currentTime===D){(h==null?void 0:h.getVideoTracks()[0].readyState)==="ended"&&U();return}D=i.currentTime;const j=p.detectForVideo(i,performance.now()),$=j.faceLandmarks[0],Y=$&&$t($,i.videoWidth,i.videoHeight);if(!Y){L(null,null,"Лицо не видно"),X??(X=d),x=null,M()&&(w=0,Q=[],t("#hint").textContent="Лицо не видно. Посмотрите в камеру"),d-X>250&&(n(),R(),r.textContent="Лицо не видно");return}X=null;const At=j.faceBlendshapes[0].categories,tt=["Left","Right"].map((P,V)=>At.find(st=>st.categoryName==="eyeBlink"+P).score>.52||Y[V+2]<(M()?.08:S[V+2]*.46));if(L(Y,tt,"Сигнал есть"),M()){if(w||(w=d,t("#hint").textContent="Смотрите на точку · "+(C+1)+" из "+A.length),d-w>5e3&&Q.length<8){U(),b(!0),s.textContent="Не удаётся увидеть открытые глаза. Проверьте освещение и повторите.";return}if(d-w>850&&!tt.some(Boolean)&&Q.push(Y),d-w>1900&&Q.length>=8)if(W.push(te(Q)),++C<A.length)pt();else{u.hidden=!0;const P=ee(W,A);if(!P){U(),b(!0),s.textContent="Не удалось различить направления взгляда. Повторите при хорошем освещении.";return}m=P,S=W[0],t("#cam span").textContent="Отключить камеру"}return}if(!m)return;if(tt.some(Boolean)){O=d,x??(x={start:d,times:[0,0],last:d}),tt.forEach((P,V)=>{P&&(x.times[V]+=d-x.last)}),x.last=d;return}if(x){const[P,V]=x.times.map(st=>st>=+t("#delay").value-35);k&&d-x.start<1700&&(P&&V?c(...k,g):(P||V)&&!l.open&&e(V)),x=null;return}const[Et,St]=m(Y),qt=Et*(innerWidth-1),Ht=St*(innerHeight-1);k=ne(k,[qt,Ht],d-O),O=d;const gt=l.open?l:document.body;f.parentNode!==gt&&gt.append(f),f.hidden=!1,f.style.left=k[0]+"px",f.style.top=k[1]+"px",f.classList.toggle("on",o()),g==null||g.classList.remove("focus"),g=(yt=document.elementFromPoint(...k))==null?void 0:yt.closest("button,input,canvas"),g&&g.tagName!=="CANVAS"&&g.classList.add("focus"),r.textContent=o()?"Рисование":"Управление взглядом",a(...k)}}const E=t=>document.querySelector(t),q=E("canvas"),y=q.getContext("2d",{willReadFrequently:!0}),rt=["#212332","#ffffff","#ff5269","#ff9039","#ffcf40","#72d567","#23b799","#53c8fc","#5389f8","#8962ff","#ed6bb8"];let H=0,B=8,I=8,K=!1,_,lt,J;const Z=[],nt=[],se=["Кисть","Ластик","Квадрат","Заливка","Отмена","Повтор","Очистить"];E("#tools").innerHTML=se.map((t,e)=>(e===4||e===6?"<b></b>":"")+'<button><i data-lucide="'+["brush","eraser","square","paint-bucket","undo-2","redo-2","trash-2"][e]+'"></i>'+t+"</button>").join("");xt({icons:{Brush:Ut,Eraser:Ft,Square:Xt,PaintBucket:Zt,Undo2:Kt,Redo2:zt,Trash2:Jt,Settings:Wt,Video:Yt,Download:Vt,CircleHelp:jt,MousePointer2:Ot,X:_t}});const et=[...document.querySelectorAll("aside button")],le=rt.map((t,e)=>{const n=document.createElement("button");return n.style.background=t,n.title=["Чёрный","Белый","Красный","Оранжевый","Жёлтый","Зелёный","Бирюзовый","Голубой","Синий","Фиолетовый","Розовый"][e],n.onclick=()=>ut(H,e,I),E("#palette").append(n),n});function ct(){et.forEach((t,e)=>t.classList.toggle("active",H===e)),le.forEach((t,e)=>t.classList.toggle("active",B===e)),et[4].disabled=!Z.length,et[5].disabled=!nt.length,E("#size").value=I,E("output").value=I+" px"}const at=()=>q.getBoundingClientRect(),v=q.width=Math.round(at().width*1.5),F=q.height=Math.round(at().height*1.5);E("#dims").textContent=v+" × "+F+" px";function wt(){y.fillStyle="#fff",y.fillRect(0,0,v,F)}wt();Gt(y,v,F);ct();const ot=(t=!0)=>({tool:H,color:B,width:I,image:t?y.getImageData(0,0,v,F):null});function it(t){for(Z.push(t),nt.length=0;Z.length>100||Z.filter(e=>e.image).length>Math.max(3,Math.floor(128e6/(4*v*F)));)Z.shift();ct()}function ut(t,e,n){if(z(),t===H&&e===B&&n===I)return;const a=ot(!1);H=t,B=e,I=n,it(a)}function dt(t=!1){z();const e=(t?nt:Z).pop();e&&((t?Z:nt).push(ot(!!e.image)),e.image&&y.putImageData(e.image,0,0),{tool:H,color:B,width:I}=e,ct())}et.forEach((t,e)=>t.onclick=()=>{e<4?ut(e,B,I):e<6?dt(e===5):(z(),it(ot()),wt())});E("#size").oninput=t=>E("output").value=t.target.value+" px";E("#size").onchange=t=>ut(H,B,+t.target.value);E("#save").onclick=()=>{const t=document.createElement("a");t.download="draw-by-eyes.png",t.href=q.toDataURL(),t.click()};function re(t,e){let n=y.getImageData(0,0,v,F),a=new Uint32Array(n.data.buffer),o=e*v+t,c=a[o],l=rt[B].slice(1).match(/../g).map(s=>parseInt(s,16)),i=new Uint32Array(new Uint8Array([...l,255]).buffer)[0];if(c===i)return;let f=new Uint32Array(a.length),r=0;function u(s){a[s]===c&&(a[s]=i,f[r++]=s)}for(u(o);r;){let s=f[--r];s%v&&u(s-1),s%v<v-1&&u(s+1),u(s-v),u(s+v)}y.putImageData(n,0,0)}function kt(t,e){let n=at();return[Math.max(0,Math.min(v-1,(t-n.left)*v/n.width)),Math.max(0,Math.min(F-1,(e-n.top)*F/n.height))]}function Ct(t,e){if(_=lt=kt(t,e),J=ot(),H===3){re(..._.map(Math.floor)),it(J),J=null;return}K=!0,y.lineCap=y.lineJoin="round",y.lineWidth=I*v/at().width,y.strokeStyle=H===1?"white":rt[B],ft(t,e)}function ft(t,e){if(!K)return;const n=kt(t,e);if(H===2){y.putImageData(J.image,0,0);const a=n[0]-_[0],o=n[1]-_[1],c=Math.min(Math.abs(a),Math.abs(o));y.strokeRect(..._,Math.sign(a)*c,Math.sign(o)*c)}else y.beginPath(),y.moveTo(...lt),y.lineTo(...n),y.stroke();lt=n}function z(){K&&(K=!1,it(J),J=null)}let G=!1;q.onpointerdown=t=>{t.button||(z(),G=!0,q.setPointerCapture(t.pointerId),Ct(t.clientX,t.clientY))};q.onpointermove=t=>{G&&ft(t.clientX,t.clientY)};q.onlostpointercapture=()=>{G=!1,z()};window.addEventListener("keydown",t=>{t.ctrlKey&&["z","y"].includes(t.key)&&(t.preventDefault(),dt(t.key==="y"||t.shiftKey))});ie({$:E,history:dt,finish:z,move:(t,e)=>{G||ft(t,e)},drawing:()=>K,click:(t,e,n)=>{if(!G)if(K)z();else if(n===q)Ct(t,e);else if((n==null?void 0:n.type)==="range"){let a=n.getBoundingClientRect();n.value=+n.min+(n.max-n.min)*(t-a.left)/a.width,n.dispatchEvent(new Event("change"))}else n==null||n.click()}});
