import{t as e}from"./rapier-BR_-CEU_.js";import{$ as t,A as n,B as r,C as i,D as a,E as o,F as s,G as c,H as l,I as u,J as d,K as f,L as p,M as m,N as h,O as g,P as _,Q as v,R as y,S as b,T as x,U as S,V as C,W as w,X as ee,Y as T,Z as E,_ as D,_t as O,a as k,at as A,b as j,c as M,ct as N,d as P,dt as F,et as I,f as L,ft as te,g as R,gt as z,h as ne,ht as B,i as V,it as H,j as U,k as W,l as re,lt as G,m as K,mt as q,n as ie,nt as ae,o as J,ot as Y,p as oe,pt as se,q as ce,r as le,rt as ue,s as de,st as fe,t as pe,tt as me,u as X,ut as he,v as ge,vt as _e,w as ve,x as ye,y as be,yt as xe,z as Se}from"./three-C80LVbWE.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Ce={position:[4.05,2.56,7.22],target:[0,1.98,-1.95]},we=[{id:`cinema-haze`,index:`01`,shortLabel:`Cinema Haze`,title:`Cinema Haze`,summary:`Dense Tyndall shafts, illuminated dust motes, and colored bounce GI.`,shortcut:`1`,cameraPosition:[4.6,2.45,7.9],cameraTarget:[0,1.9,-2.6],projectorPosition:[0,1.34,1.1],projectorRotation:[0,0,0],reel:`caustics`,stage:`cinema-haze`,optics:{power:!0,fov:32,intensity:11.2,focusDistance:7.5,dispersion:.24,halation:.42,hazeDensity:1.35,bounceIntensity:1.25,beam:!0,cinematic:!0}},{id:`prism-mirror-lab`,index:`02`,shortLabel:`Prism & Mirror`,title:`Prism & Mirror Lab`,summary:`Secondary planar mirror reflection and Cauchy prism dispersion fan.`,shortcut:`2`,cameraPosition:[-3.9,2.75,6.9],cameraTarget:[1.35,1.85,-3.3],projectorPosition:[0,1.34,1.1],projectorRotation:[0,.12,0],reel:`kinetic`,stage:`mirror-lab`,optics:{power:!0,fov:30,intensity:12,focusDistance:6.8,dispersion:.68,halation:.36,hazeDensity:1.28,bounceIntensity:1.15,beam:!0,cinematic:!0}},{id:`slide-carousel`,index:`03`,shortLabel:`35mm Carousel`,title:`35mm Slide Carousel`,summary:`Archival Kodachrome plates with mechanical shutter advance ([ / ]).`,shortcut:`3`,cameraPosition:[3.25,2.15,6.45],cameraTarget:[0,2.1,-4.2],projectorPosition:[0,1.34,1.1],projectorRotation:[.02,0,0],reel:`carousel`,stage:`carousel`,optics:{power:!0,fov:28,intensity:10.2,focusDistance:7.5,dispersion:.18,halation:.55,hazeDensity:.92,bounceIntensity:1.05,beam:!0,cinematic:!0}},{id:`shadow-trials`,index:`04`,shortLabel:`Shadow Trials`,title:`Shadow & Optical Trials`,summary:`Activate wall-mounted Bureau lux & silhouette targets.`,shortcut:`4`,cameraPosition:[4.8,3.1,7.8],cameraTarget:[-.55,2,-3.6],projectorPosition:[0,1.34,1.1],projectorRotation:[.02,.28,0],reel:`theatre`,stage:`shadow-trials`,openTrials:!0,optics:{power:!0,fov:34,intensity:11,focusDistance:7.6,dispersion:.22,halation:.28,hazeDensity:1.05,bounceIntensity:.95,beam:!0,cinematic:!0}},{id:`calibration-studio`,index:`05`,shortLabel:`Calibration`,title:`Calibration Studio`,summary:`45° corner keystone geometry and shallow 3.8m optical focus falloff.`,shortcut:`5`,cameraPosition:[3.4,3.6,5.6],cameraTarget:[-3.8,2.4,-4.8],projectorPosition:[0,1.34,1.1],projectorRotation:[.03,.62,0],reel:`chart`,stage:`calibration`,optics:{power:!0,fov:34,intensity:10,focusDistance:3.8,dispersion:.35,halation:.15,hazeDensity:.78,bounceIntensity:.85,beam:!0,cinematic:!0}}];function Te(e){return we.find(t=>t.id===e)}function Ee(e){let t=Math.max(10,Math.min(90,e))*.5*Math.PI/180;return Math.round(12/Math.tan(t)*2)}function De(e){let t=1-Math.max(0,Math.min(1,e));return 1-t*t*t}var Oe=class{cameraPos;orbitTarget;syncControls;active=!1;duration=.72;elapsed=0;fromPos=[0,0,0];toPos=[0,0,0];fromTarget=[0,0,0];toTarget=[0,0,0];constructor(e,t,n){this.cameraPos=e,this.orbitTarget=t,this.syncControls=n}transitionTo(e,t,n=!1){n||this.duration<=0?(this.cameraPos.set(e[0],e[1],e[2]),this.orbitTarget.set(t[0],t[1],t[2]),this.active=!1,this.elapsed=0,this.syncControls?.()):(this.fromPos=[this.cameraPos.x,this.cameraPos.y,this.cameraPos.z],this.toPos=[e[0],e[1],e[2]],this.fromTarget=[this.orbitTarget.x,this.orbitTarget.y,this.orbitTarget.z],this.toTarget=[t[0],t[1],t[2]],this.elapsed=0,this.active=!0)}resetToHero(e=!1){this.transitionTo(Ce.position,Ce.target,e)}cancel(){this.active=!1}update(e){if(!this.active)return!1;let t=Number.isFinite(e)&&e>0?Math.min(e,.1):0;this.elapsed+=t;let n=this.duration>0?Math.min(1,this.elapsed/this.duration):1,r=De(n);return this.cameraPos.set(this.fromPos[0]+(this.toPos[0]-this.fromPos[0])*r,this.fromPos[1]+(this.toPos[1]-this.fromPos[1])*r,this.fromPos[2]+(this.toPos[2]-this.fromPos[2])*r),this.orbitTarget.set(this.fromTarget[0]+(this.toTarget[0]-this.fromTarget[0])*r,this.fromTarget[1]+(this.toTarget[1]-this.fromTarget[1])*r,this.fromTarget[2]+(this.toTarget[2]-this.fromTarget[2])*r),this.syncControls?.(),n>=1&&(this.active=!1),!0}},ke=class extends EventTarget{enabled=!0;ctx;master;noiseBuffer;fanGain;fanFilter;humGain;tkGain;tkOscA;tkOscB;chargeGain;chargeOsc;lastImpactTime=0;disposed=!1;disposers=[];constructor(){super();try{(typeof localStorage<`u`?localStorage.getItem(`sp-room-sfx`):null)===`0`&&(this.enabled=!1)}catch{}if(typeof window<`u`&&typeof document<`u`){let e=()=>{this.enabled&&!this.disposed&&this.ensureContext()},t=()=>{if(!this.ctx||!this.master)return;let e=this.ctx.currentTime,t=document.hidden||!this.enabled?1e-4:.48;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t,e,.06)};window.addEventListener(`pointerdown`,e,{passive:!0}),window.addEventListener(`keydown`,e,{passive:!0}),document.addEventListener(`visibilitychange`,t),this.disposers.push(()=>window.removeEventListener(`pointerdown`,e),()=>window.removeEventListener(`keydown`,e),()=>document.removeEventListener(`visibilitychange`,t))}}setEnabled(e){this.enabled=e;try{typeof localStorage<`u`&&localStorage.setItem(`sp-room-sfx`,e?`1`:`0`)}catch{}if(e&&this.ensureContext(),this.ctx&&this.master){let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?.48:1e-4,t,.04)}this.dispatchEvent(new Event(`change`))}toggle(){return this.setEnabled(!this.enabled),this.enabled}ensureContext(){if(this.disposed||!this.enabled||typeof window>`u`)return;if(this.ctx)return this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.ctx.state===`running`?this.ctx:void 0;let e=window.AudioContext||window.webkitAudioContext;if(e)try{let t=new e;this.ctx=t;let n=t.createGain();n.gain.value=this.enabled?.48:1e-4,n.connect(t.destination),this.master=n;let r=t.sampleRate*2,i=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0),o=0,s=0,c=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;o=.99765*o+t*.099046,s=.963*s+t*.2965164,c=.57*c+t*1.0526913,a[e]=(o+s+c+t*.1848)*.18}this.noiseBuffer=i;let l=t.createBufferSource();l.buffer=i,l.loop=!0;let u=t.createBiquadFilter();u.type=`bandpass`,u.frequency.value=290,u.Q.value=1.35;let d=t.createBiquadFilter();d.type=`lowpass`,d.frequency.value=920;let f=t.createGain();f.gain.value=1e-4,l.connect(u),u.connect(d),d.connect(f),f.connect(n),l.start(),this.fanFilter=u,this.fanGain=f;let p=t.createOscillator();p.type=`sine`,p.frequency.value=60;let m=t.createOscillator();m.type=`triangle`,m.frequency.value=120;let h=t.createGain();h.gain.value=1e-4,p.connect(h),m.connect(h),h.connect(n),p.start(),m.start(),this.humGain=h;let g=t.createOscillator();g.type=`sine`,g.frequency.value=110;let _=t.createOscillator();_.type=`triangle`,_.frequency.value=165.4;let v=t.createBiquadFilter();v.type=`lowpass`,v.frequency.value=420;let y=t.createGain();y.gain.value=1e-4,g.connect(v),_.connect(v),v.connect(y),y.connect(n),g.start(),_.start(),this.tkOscA=g,this.tkOscB=_,this.tkGain=y;let b=t.createOscillator();b.type=`sine`,b.frequency.value=330;let x=t.createGain();return x.gain.value=1e-4,b.connect(x),x.connect(n),b.start(),this.chargeOsc=b,this.chargeGain=x,t.state===`suspended`&&t.resume().catch(()=>{}),t.state===`running`?t:void 0}catch{return}}update(e,t){if(!this.enabled||!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx.currentTime,r=1/(1+.16*t.listenerPos.distanceToSquared(t.projectorPos));if(this.fanGain&&this.fanFilter&&this.humGain){let e=t.lampOn?.085*r:1e-4,i=t.lampOn?.016*r:1e-4;this.fanGain.gain.setTargetAtTime(e,n,t.lampOn?.25:.45),this.humGain.gain.setTargetAtTime(i,n,t.lampOn?.2:.4),this.fanFilter.frequency.setTargetAtTime(t.lampOn?310:145,n,.35)}if(this.tkGain&&this.tkOscA&&this.tkOscB){let e=Math.min(12,t.heldSpeed??0),r=t.telekinesisHeld?.022+e*.0025:1e-4;this.tkGain.gain.setTargetAtTime(r,n,.08),this.tkOscA.frequency.setTargetAtTime(108+e*2.5,n,.08),this.tkOscB.frequency.setTargetAtTime(162.5+e*3.8,n,.08)}if(this.chargeGain&&this.chargeOsc){let e=t.sensorCharge??0,r=e>.02?.032:1e-4;this.chargeGain.gain.setTargetAtTime(r,n,.06),e>.02&&this.chargeOsc.frequency.setTargetAtTime(330+e*330,n,.05)}}playLampSwitch(e){let t=this.ensureContext();if(!t||!this.master||!this.noiseBuffer)return;let n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;let i=t.createBiquadFilter();i.type=`highpass`,i.frequency.setValueAtTime(1600,n);let a=t.createGain();a.gain.setValueAtTime(.18,n),a.gain.exponentialRampToValueAtTime(.001,n+.028),r.connect(i),i.connect(a),a.connect(this.master),r.start(n),r.stop(n+.032);let o=t.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(e?95:150,n),o.frequency.exponentialRampToValueAtTime(e?165:52,n+.07);let s=t.createGain();s.gain.setValueAtTime(.11,n),s.gain.exponentialRampToValueAtTime(.001,n+.075),o.connect(s),s.connect(this.master),o.start(n),o.stop(n+.08)}playSlideChange(){let e=this.ensureContext();if(!e||!this.master||!this.noiseBuffer)return;let t=e.currentTime,n=e.createOscillator();n.type=`sawtooth`,n.frequency.setValueAtTime(165,t),n.frequency.exponentialRampToValueAtTime(38,t+.07);let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(420,t),r.Q.setValueAtTime(2.8,t);let i=e.createGain();i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.075),n.connect(r),r.connect(i),i.connect(this.master),n.start(t),n.stop(t+.08);let a=t+.095,o=e.createBufferSource();o.buffer=this.noiseBuffer;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.setValueAtTime(2200,a),s.Q.setValueAtTime(1.8,a);let c=e.createGain();c.gain.setValueAtTime(.2,a),c.gain.exponentialRampToValueAtTime(.001,a+.045),o.connect(s),s.connect(c),c.connect(this.master),o.start(a),o.stop(a+.05);let l=e.createOscillator();l.type=`triangle`,l.frequency.setValueAtTime(125,a),l.frequency.exponentialRampToValueAtTime(55,a+.05);let u=e.createGain();u.gain.setValueAtTime(.14,a),u.gain.exponentialRampToValueAtTime(.001,a+.055),l.connect(u),u.connect(this.master),l.start(a),l.stop(a+.06)}playGrab(e=2){let t=this.ensureContext();if(!t||!this.master)return;let n=t.currentTime,r=t.createOscillator();r.type=`sine`;let i=Math.max(75,160-e*14);r.frequency.setValueAtTime(i,n),r.frequency.exponentialRampToValueAtTime(i*1.35,n+.055);let a=t.createGain();a.gain.setValueAtTime(.09,n),a.gain.exponentialRampToValueAtTime(.001,n+.065),r.connect(a),a.connect(this.master),r.start(n),r.stop(n+.07)}playRelease(){let e=this.ensureContext();if(!e||!this.master)return;let t=e.currentTime,n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(130,t),n.frequency.exponentialRampToValueAtTime(68,t+.05);let r=e.createGain();r.gain.setValueAtTime(.06,t),r.gain.exponentialRampToValueAtTime(.001,t+.055),n.connect(r),r.connect(this.master),n.start(t),n.stop(t+.06)}playImpact(e,t=`metal`){let n=this.ensureContext();if(!n||!this.master)return;let r=n.currentTime;if(r-this.lastImpactTime<.06)return;this.lastImpactTime=r;let i=Math.min(.32,Math.max(.03,e/28));(t===`crate`||t===`wood`?[175,320]:t===`carton`||t===`cardboard`?[115,210]:t===`ceramic`||t===`glass`?[980,1680]:[440,890]).forEach((e,t)=>{let a=n.createOscillator();a.type=t===0?`triangle`:`sine`,a.frequency.setValueAtTime(e,r),a.frequency.exponentialRampToValueAtTime(e*.65,r+.09);let o=n.createGain();o.gain.setValueAtTime(i/(t+1),r),o.gain.exponentialRampToValueAtTime(8e-4,r+.095),a.connect(o),o.connect(this.master),a.start(r),a.stop(r+.1)})}playShatter(e){let t=this.ensureContext();if(!t||!this.master||!this.noiseBuffer)return;let n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;let i=t.createBiquadFilter();i.type=e===`glass`||e===`planter`?`highpass`:`bandpass`,i.frequency.setValueAtTime(e===`glass`?3200:e===`planter`?2100:850,n);let a=t.createGain();a.gain.setValueAtTime(.28,n),a.gain.exponentialRampToValueAtTime(.001,n+.18),r.connect(i),i.connect(a),a.connect(this.master),r.start(n),r.stop(n+.19),(e===`glass`?[2450,3280,4420,5850,7200]:e===`planter`?[1250,1820,2640,3400]:[190,310,480]).forEach((r,i)=>{let a=i*.011,o=e===`glass`?.28:.16,s=t.createOscillator();s.type=`sine`,s.frequency.setValueAtTime(r+(i%2?45:-35),n+a);let c=t.createGain();c.gain.setValueAtTime(.14/(i*.6+1),n+a),c.gain.exponentialRampToValueAtTime(5e-4,n+a+o),s.connect(c),c.connect(this.master),s.start(n+a),s.stop(n+a+o+.01)})}playThrow(){let e=this.ensureContext();if(!e||!this.master||!this.noiseBuffer)return;let t=e.currentTime,n=e.createOscillator();n.type=`sine`,n.frequency.setValueAtTime(210,t),n.frequency.exponentialRampToValueAtTime(44,t+.19);let r=e.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.2),n.connect(r),r.connect(this.master),n.start(t),n.stop(t+.21);let i=e.createBufferSource();i.buffer=this.noiseBuffer;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.setValueAtTime(650,t),a.frequency.exponentialRampToValueAtTime(1800,t+.14);let o=e.createGain();o.gain.setValueAtTime(.16,t),o.gain.exponentialRampToValueAtTime(.001,t+.15),i.connect(a),a.connect(o),o.connect(this.master),i.start(t),i.stop(t+.16)}playDash(){let e=this.ensureContext();if(!e||!this.master||!this.noiseBuffer)return;let t=e.currentTime,n=e.createBufferSource();n.buffer=this.noiseBuffer;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(900,t),r.frequency.exponentialRampToValueAtTime(320,t+.14);let i=e.createGain();i.gain.setValueAtTime(.15,t),i.gain.exponentialRampToValueAtTime(.001,t+.15),n.connect(r),r.connect(i),i.connect(this.master),n.start(t),n.stop(t+.16)}playFootstep(e=!1){let t=this.ensureContext();if(!t||!this.master)return;let n=t.currentTime,r=t.createOscillator();r.type=`sine`,r.frequency.setValueAtTime(e?115:88,n),r.frequency.exponentialRampToValueAtTime(38,n+.045);let i=t.createGain();i.gain.setValueAtTime(e?.075:.045,n),i.gain.exponentialRampToValueAtTime(.001,n+.05),r.connect(i),i.connect(this.master),r.start(n),r.stop(n+.055)}playAutoFocusLock(){let e=this.ensureContext();if(!e||!this.master)return;let t=e.currentTime;[880,1320].forEach((n,r)=>{let i=t+r*.055,a=e.createOscillator();a.type=`sine`,a.frequency.setValueAtTime(n,i);let o=e.createGain();o.gain.setValueAtTime(.07,i),o.gain.exponentialRampToValueAtTime(8e-4,i+.06),a.connect(o),o.connect(this.master),a.start(i),a.stop(i+.065)})}playTrialComplete(e=!1){let t=this.ensureContext();if(!t||!this.master)return;let n=t.currentTime;(e?[293.66,440,554.37,659.25,880]:[293.66,440,659.25]).forEach((r,i)=>{let a=n+i*.075,o=e?.85:.52,s=t.createOscillator();s.type=i===0?`triangle`:`sine`,s.frequency.setValueAtTime(r,a);let c=t.createGain();c.gain.setValueAtTime(.11/(1+i*.2),a),c.gain.exponentialRampToValueAtTime(5e-4,a+o),s.connect(c),c.connect(this.master),s.start(a),s.stop(a+o+.02)})}dispose(){this.disposed=!0,this.disposers.forEach(e=>e()),this.ctx&&=(this.ctx.close().catch(()=>{}),void 0)}};function Ae(e){let t;try{t=new URL(e.trim())}catch{throw Error(`Enter a complete video URL, beginning with https://.`)}if(t.protocol!==`https:`&&!(t.protocol===`http:`&&[`localhost`,`127.0.0.1`].includes(t.hostname)))throw Error(`Use an HTTPS video link. You can also open a local video file.`);let n=t.hostname.toLowerCase().replace(/^www\./,``);if([`youtube.com`,`m.youtube.com`,`youtube-nocookie.com`,`youtu.be`].includes(n)){let e=t.pathname.split(`/`).filter(Boolean),r=n===`youtu.be`?e[0]:t.searchParams.get(`v`)||([`embed`,`shorts`,`live`].includes(e[0])?e[1]:``);if(!r||!/^[A-Za-z0-9_-]{11}$/.test(r))throw Error(`That YouTube link does not contain a valid video ID.`);return{kind:`youtube`,id:r}}return{kind:`direct`,url:t.href,hls:/\.m3u8$/i.test(t.pathname)}}function je(e,t){return t>=e?[1,e/t]:[t/e,1]}function Me(e){return Number.isFinite(e)?`${Math.floor(Math.max(0,e)/60).toString().padStart(2,`0`)}:${Math.floor(Math.max(0,e)%60).toString().padStart(2,`0`)}`:`LIVE`}var Ne=new z,Pe=new z,Fe=new z,Ie=new z,Le=new z,Re=new z,ze=new z,Be=new z,Ve=new z;function He(e,t,n,r){Le.copy(n).normalize(),e.extractBasis(Ne,Pe,Fe),Ie.setFromMatrixPosition(e);let i=Le.dot(ze.subVectors(Ie,t));return i<=.03?!1:(Re.copy(Ie).addScaledVector(Le,-2*i),ze.copy(Ne).addScaledVector(Le,-2*Ne.dot(Le)),Be.copy(Pe).addScaledVector(Le,-2*Pe.dot(Le)),Ve.copy(Fe).addScaledVector(Le,-2*Fe.dot(Le)),ze.negate().normalize(),Be.normalize(),Ve.normalize(),r.makeBasis(ze,Be,Ve),r.setPosition(Re),!0)}var Ue=new d,We=new O,Ge=new O;function Ke(e,t,n,r,i=.002){Le.copy(r).normalize(),Ue.setFromNormalAndCoplanarPoint(Le,n),Ue.applyMatrix4(t),We.set(Ue.normal.x,Ue.normal.y,Ue.normal.z,Ue.constant);let a=e.elements;Ge.x=(Math.sign(We.x)+a[8])/a[0],Ge.y=(Math.sign(We.y)+a[9])/a[5],Ge.z=-1,Ge.w=(1+a[10])/a[14];let o=We.dot(Ge);return Math.abs(o)<1e-7||(We.multiplyScalar(2/o),a[2]=We.x,a[6]=We.y,a[10]=We.z+1-i,a[14]=We.w),e}new O,new O;var qe=new z,Je=new O,Ye=new Se,Xe=new z,Ze=new z,Qe=class{primary;light;host=new g;active=!1;reflectance=.88;constructor(e,t=`bounce01`){this.primary=e,this.host.name=`${t}-virtual-host`,this.light=new vt(t,e.media,this.host,e),this.light.power=!1,this.light.bounceIntensity=0,this.light.setResolution(512)}intersectsPrimaryFrustum(e){for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)if(qe.copy(e.center).addScaledVector(e.right,t*.92*e.halfWidth).addScaledVector(e.up,n*.92*e.halfHeight),Je.set(qe.x,qe.y,qe.z,1).applyMatrix4(this.primary.clipFromWorld),Je.w>.025){let e=Je.x/Je.w,t=Je.y/Je.w,n=Je.z/Je.w;if(Math.abs(e)<=1.06&&Math.abs(t)<=1.06&&n>=-1.02&&n<=1.02)return!0}Ze.set(0,0,-1).applyQuaternion(this.primary.camera.quaternion).normalize();let t=e.normal.dot(Ze);if(t<-1e-4){let n=e.normal.dot(qe.subVectors(e.center,this.primary.position))/t;if(n>.02&&n<this.primary.camera.far){qe.copy(this.primary.position).addScaledVector(Ze,n);let t=qe.sub(e.center),r=Math.abs(t.dot(e.right))/Math.max(e.halfWidth,1e-4),i=Math.abs(t.dot(e.up))/Math.max(e.halfHeight,1e-4);if(r<=1.08&&i<=1.08)return!0}}return!1}update(e,t){if(!e||!this.primary.isEmitting||(this.primary.syncTransform(),!He(this.primary.camera.matrixWorld,e.center,e.normal,Ye))||!this.intersectsPrimaryFrustum(e))return this.deactivate(),!1;this.active=!0,this.light.power=!0,this.light.intensity=this.primary.intensity*this.reflectance,this.light.focusDistance=this.primary.focusDistance,this.light.aperture=this.primary.aperture,this.light.dispersion=this.primary.dispersion,this.light.halation=this.primary.halation;let n=this.light.camera;return n.fov=this.primary.camera.fov,n.aspect=this.primary.camera.aspect,n.near=this.primary.camera.near,n.far=this.primary.camera.far,n.position.setFromMatrixPosition(Ye),n.quaternion.setFromRotationMatrix(Ye),n.matrixWorld.copy(Ye),n.matrixWorldInverse.copy(Ye).invert(),n.updateProjectionMatrix(),Xe.copy(e.center).addScaledVector(e.normal,.016),Ke(n.projectionMatrix,n.matrixWorldInverse,Xe,e.normal,.002),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),this.light.applyExternalCameraPose(e),!0}deactivate(){this.active=!1,this.light.power=!1,this.light.deactivateExternalPose()}dispose(){this.deactivate(),this.light.dispose()}},$e=class{mips;passScene=new A;passCamera=new oe;quad;thresholdDownMaterial;downsampleMaterial;upsampleMaterial;compositeMaterial;constructor(e,t){let n=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`)?W:se,i=e=>{let t=new xe(1,1,{type:n,format:I,minFilter:s,magFilter:s,depthBuffer:!1,stencilBuffer:!1});return t.texture.name=e,t};this.mips=[i(`OpticalBloomMip0`),i(`OpticalBloomMip1`),i(`OpticalBloomMip2`)];let a=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;this.thresholdDownMaterial=new Y({depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:null},uVolumetric:{value:null},uBeamStrength:{value:0},uTexel:{value:new B(1/960,1/540)},uThreshold:{value:.92},uKnee:{value:.48}},vertexShader:a,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uScene;
        uniform sampler2D uVolumetric;
        uniform float uBeamStrength;
        uniform vec2 uTexel;
        uniform float uThreshold;
        uniform float uKnee;

        vec3 softThreshold(vec3 c) {
          float br = max(c.r, max(c.g, c.b));
          float rq = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
          rq = (rq * rq) / (4.0 * uKnee + 1e-5);
          float weight = max(rq, br - uThreshold) / max(br, 1e-4);
          // Karis firefly suppression for subpixel specular glints
          float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
          return c * weight / (1.0 + luma * 0.08);
        }

        vec3 sampleHdr(vec2 uv) {
          vec3 s = texture2D(uScene, uv).rgb;
          if (uBeamStrength > 0.001) {
            s += texture2D(uVolumetric, uv).rgb * (uBeamStrength * 0.75);
          }
          return softThreshold(max(s, vec3(0.0)));
        }

        void main() {
          vec2 h = uTexel * 0.5;
          vec3 sum = sampleHdr(vUv) * 4.0;
          sum += sampleHdr(vUv - h);
          sum += sampleHdr(vUv + h);
          sum += sampleHdr(vUv + vec2(h.x, -h.y));
          sum += sampleHdr(vUv + vec2(-h.x, h.y));
          gl_FragColor = vec4(sum * 0.125, 1.0);
        }
      `}),this.downsampleMaterial=new Y({depthTest:!1,depthWrite:!1,uniforms:{uInput:{value:null},uTexel:{value:new B(1/480,1/270)}},vertexShader:a,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uInput;
        uniform vec2 uTexel;
        void main() {
          vec2 h = uTexel;
          vec3 sum = texture2D(uInput, vUv).rgb * 4.0;
          sum += texture2D(uInput, vUv - h).rgb;
          sum += texture2D(uInput, vUv + h).rgb;
          sum += texture2D(uInput, vUv + vec2(h.x, -h.y)).rgb;
          sum += texture2D(uInput, vUv + vec2(-h.x, h.y)).rgb;
          gl_FragColor = vec4(sum * 0.125, 1.0);
        }
      `}),this.upsampleMaterial=new Y({depthTest:!1,depthWrite:!1,transparent:!0,blending:2,uniforms:{uInput:{value:null},uTexel:{value:new B(1/240,1/135)},uWeight:{value:.72}},vertexShader:a,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uInput;
        uniform vec2 uTexel;
        uniform float uWeight;
        void main() {
          vec2 h = uTexel;
          vec3 sum = vec3(0.0);
          sum += texture2D(uInput, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
          sum += texture2D(uInput, vUv + vec2(-h.x, h.y)).rgb * 2.0;
          sum += texture2D(uInput, vUv + vec2(0.0, h.y * 2.0)).rgb;
          sum += texture2D(uInput, vUv + vec2(h.x, h.y)).rgb * 2.0;
          sum += texture2D(uInput, vUv + vec2(h.x * 2.0, 0.0)).rgb;
          sum += texture2D(uInput, vUv + vec2(h.x, -h.y)).rgb * 2.0;
          sum += texture2D(uInput, vUv + vec2(0.0, -h.y * 2.0)).rgb;
          sum += texture2D(uInput, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
          gl_FragColor = vec4(sum * (uWeight / 12.0), 1.0);
        }
      `}),this.compositeMaterial=new Y({depthTest:!1,depthWrite:!1,uniforms:{sceneColor:{value:null},sceneDepth:{value:null},uVolumetric:{value:null},uVolTexel:{value:new B(1/480,1/270)},uBloom:{value:this.mips[0].texture},cameraWorld:{value:t.matrixWorld},inverseProjection:{value:t.projectionMatrixInverse},eye:{value:t.position},beamStrength:{value:1},bloomStrength:{value:.38},cinematic:{value:1},uGrainStrength:{value:.0045},useContacts:{value:!0},uTime:{value:0}},vertexShader:a,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D sceneColor;
        uniform sampler2D sceneDepth;
        uniform sampler2D uVolumetric;
        uniform vec2 uVolTexel;
        uniform sampler2D uBloom;
        uniform mat4 cameraWorld;
        uniform mat4 inverseProjection;
        uniform vec3 eye;
        uniform float beamStrength;
        uniform float bloomStrength;
        uniform float cinematic;
        uniform float uGrainStrength;
        uniform bool useContacts;
        uniform float uTime;

        vec3 sampleBilateralBeam(vec2 uv) {
          float rawDepth = texture2D(sceneDepth, uv).r;
          vec4 viewPt = inverseProjection * vec4(uv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
          vec3 worldEnd = (cameraWorld * vec4(viewPt.xyz / viewPt.w, 1.0)).xyz;
          float centerNorm = clamp(min(length(worldEnd - eye), 28.0) / 32.0, 0.0, 1.0);

          vec2 o = uVolTexel * 0.5;
          vec4 s0 = texture2D(uVolumetric, uv + vec2(-o.x, -o.y));
          vec4 s1 = texture2D(uVolumetric, uv + vec2( o.x, -o.y));
          vec4 s2 = texture2D(uVolumetric, uv + vec2(-o.x,  o.y));
          vec4 s3 = texture2D(uVolumetric, uv + vec2( o.x,  o.y));

          float w0 = exp(-abs(s0.a - centerNorm) * 52.0) + 0.001;
          float w1 = exp(-abs(s1.a - centerNorm) * 52.0) + 0.001;
          float w2 = exp(-abs(s2.a - centerNorm) * 52.0) + 0.001;
          float w3 = exp(-abs(s3.a - centerNorm) * 52.0) + 0.001;

          return (s0.rgb * w0 + s1.rgb * w1 + s2.rgb * w2 + s3.rgb * w3) / (w0 + w1 + w2 + w3);
        }

        vec3 viewPoint(vec2 uv){
          float depth=texture2D(sceneDepth,uv).r;
          vec4 h=inverseProjection*vec4(uv*2.-1.,depth*2.-1.,1.);
          return h.xyz/h.w;
        }
        // View-space obscurance, using the shorter depth derivative on each
        // axis to avoid treating silhouette discontinuities as surface normals.
        float contactShade(){
          vec3 p=viewPoint(vUv);
          if(p.z < -26.) return 1.;
          vec2 px=uVolTexel*.5;
          vec3 left=p-viewPoint(vUv-vec2(px.x,0));
          vec3 right=viewPoint(vUv+vec2(px.x,0))-p;
          vec3 up=viewPoint(vUv+vec2(0,px.y))-p;
          vec3 down=p-viewPoint(vUv-vec2(0,px.y));
          vec3 n=normalize(cross(abs(left.z)<abs(right.z)?left:right,abs(up.z)<abs(down.z)?up:down));
          float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;
          vec2 dir=vec2(cos(a),sin(a));
          vec2 radius=vec2(.185)/vec2(inverseProjection[0][0],inverseProjection[1][1])/max(-p.z,.9);
          float ao=0.;
          for(int i=0;i<14;i++){
            float t=(float(i)+.6)/14.;
            vec2 uv=vUv+dir*(radius*t*t+px*1.4);
            vec3 delta=viewPoint(uv)-p;
            float d2=dot(delta,delta);
            float cosa=(dot(n,delta)-.0018)*inversesqrt(max(d2,.00001));
            ao+=max(0.,cosa-.08)*max(0.,1.-d2*5.6);
            dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
          }
          return max(.36,1.-ao*.145);
        }
        void main() {
          vec3 color = texture2D(sceneColor, vUv).rgb;
          if(useContacts)color*=contactShade();

          if (beamStrength > 0.001) {
            color += sampleBilateralBeam(vUv) * beamStrength;
          }

          if (cinematic > 0.5) {
            if (bloomStrength > 0.001) {
              vec3 bloom = texture2D(uBloom, vUv).rgb;
              // Warm multi-coated optical glass glow + subtle vermilion highlight warmth
              color += bloom * bloomStrength * vec3(1.04, 0.98, 0.93);
            }

            // Institutional darkroom grade: cool slate undertone in deep shadows, neutral highlights
            float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
            vec3 shadowTint = color * vec3(0.96, 1.0, 1.03);
            vec3 highlightTint = color * vec3(1.015, 0.995, 0.98);
            color = mix(shadowTint, highlightTint, smoothstep(0.04, 0.45, luma));

            float vignette = smoothstep(0.88, 0.22, length((vUv - 0.5) * vec2(0.85, 1.0)));
            color *= mix(0.78, 1.0, vignette);
          }

          gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>

          // Fine post-tonemap silver-halide dither/grain prevents 8-bit banding in dark gradients
          if (cinematic > 0.5 && uGrainStrength > 0.0001) {
            vec2 seed = gl_FragCoord.xy + fract(uTime * 7.13) * vec2(113.1, 71.7);
            float n = fract(52.9829189 * fract(dot(seed, vec2(0.06711056, 0.00583715)))) - 0.5;
            gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(n * uGrainStrength), 0.0, 1.0);
          }
        }
      `}),this.quad=new r(new T(2,2),this.compositeMaterial),this.quad.frustumCulled=!1,this.passScene.add(this.quad)}setSize(e,t){let n=Math.max(1,Math.round(e*.5)),r=Math.max(1,Math.round(t*.5)),i=Math.max(1,Math.round(n*.5)),a=Math.max(1,Math.round(r*.5)),o=Math.max(1,Math.round(i*.5)),s=Math.max(1,Math.round(a*.5));this.mips[0].setSize(n,r),this.mips[1].setSize(i,a),this.mips[2].setSize(o,s),this.thresholdDownMaterial.uniforms.uTexel.value.set(1/Math.max(1,e),1/Math.max(1,t)),this.compositeMaterial.uniforms.uVolTexel.value.set(1/n,1/r)}render(e,t){let n=t.cinematic&&!t.lowQuality&&t.bloomStrength>.001,r=e.autoClear;n&&(e.autoClear=!0,this.quad.material=this.thresholdDownMaterial,this.thresholdDownMaterial.uniforms.uScene.value=t.sceneColor,this.thresholdDownMaterial.uniforms.uVolumetric.value=t.volumetricTexture,this.thresholdDownMaterial.uniforms.uBeamStrength.value=t.beamStrength,e.setRenderTarget(this.mips[0]),e.clear(!0,!1,!1),e.render(this.passScene,this.passCamera),this.quad.material=this.downsampleMaterial,this.downsampleMaterial.uniforms.uInput.value=this.mips[0].texture,this.downsampleMaterial.uniforms.uTexel.value.set(1/this.mips[0].width,1/this.mips[0].height),e.setRenderTarget(this.mips[1]),e.clear(!0,!1,!1),e.render(this.passScene,this.passCamera),this.downsampleMaterial.uniforms.uInput.value=this.mips[1].texture,this.downsampleMaterial.uniforms.uTexel.value.set(1/this.mips[1].width,1/this.mips[1].height),e.setRenderTarget(this.mips[2]),e.clear(!0,!1,!1),e.render(this.passScene,this.passCamera),e.autoClear=!1,this.quad.material=this.upsampleMaterial,this.upsampleMaterial.uniforms.uInput.value=this.mips[2].texture,this.upsampleMaterial.uniforms.uTexel.value.set(1/this.mips[2].width,1/this.mips[2].height),this.upsampleMaterial.uniforms.uWeight.value=.85,e.setRenderTarget(this.mips[1]),e.render(this.passScene,this.passCamera),this.upsampleMaterial.uniforms.uInput.value=this.mips[1].texture,this.upsampleMaterial.uniforms.uTexel.value.set(1/this.mips[1].width,1/this.mips[1].height),this.upsampleMaterial.uniforms.uWeight.value=.72,e.setRenderTarget(this.mips[0]),e.render(this.passScene,this.passCamera)),e.autoClear=r,this.quad.material=this.compositeMaterial;let i=this.compositeMaterial.uniforms;i.sceneColor.value=t.sceneColor,i.sceneDepth.value=t.sceneDepth,i.uVolumetric.value=t.volumetricTexture,i.uBloom.value=this.mips[0].texture,i.beamStrength.value=t.beamStrength,i.bloomStrength.value=n?t.bloomStrength:0,i.useContacts.value=!t.lowQuality,i.cinematic.value=+!!t.cinematic,i.uGrainStrength.value=t.reducedMotion?0:.0045,i.uTime.value=t.time,e.setRenderTarget(null),e.render(this.passScene,this.passCamera)}dispose(){for(let e of this.mips)e.dispose();this.thresholdDownMaterial.dispose(),this.downsampleMaterial.dispose(),this.upsampleMaterial.dispose(),this.compositeMaterial.dispose(),this.quad.geometry.dispose()}},et=`
vec3 slideLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
`,tt=class{size;target;scene=new A;camera=new oe;quad;material;configured=!1;constructor(e=512){this.size=e,this.target=new xe(e,e,{type:W,format:I,minFilter:u,magFilter:s,wrapS:D,wrapT:D,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}),this.target.texture.name=`OpticalSlideLinearMip`,this.material=new Y({depthTest:!1,depthWrite:!1,uniforms:{uSource:{value:null},uFrame:{value:new O(0,0,1,1)},uWarmup:{value:1},uShutter:{value:0},uCinematic:{value:1},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uSource;
        uniform vec4 uFrame;
        uniform float uWarmup;
        uniform float uShutter;
        uniform float uCinematic;
        uniform float uTime;

        ${et}

        float roundedGateMask(vec2 uv, float radius, float feather) {
          vec2 q = abs(uv - 0.5) - vec2(0.5 - radius);
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
          return 1.0 - smoothstep(-feather, 0.0, d);
        }

        vec3 planckianWarmupTint(float w) {
          float t = clamp(w, 0.0, 1.0);
          vec3 ember = vec3(1.0, 0.28, 0.05);
          vec3 tungsten = vec3(1.0, 0.78, 0.52);
          vec3 stage1 = mix(ember, tungsten, smoothstep(0.0, 0.55, t));
          return mix(stage1, vec3(1.0), smoothstep(0.45, 1.0, t));
        }

        void main() {
          vec2 sampleUv = clamp(uFrame.xy + vUv * uFrame.zw, vec2(0.0), vec2(1.0));
          vec3 raw = texture2D(uSource, sampleUv).rgb;
          vec3 linear = slideLinear(max(raw, vec3(0.0)));

          // 35mm rounded aperture gate & natural cos^4 lens falloff (active in showcase mode)
          float gate = mix(1.0, roundedGateMask(vUv, 0.018, 0.008), uCinematic);
          vec2 centered = vUv - 0.5;
          float r2 = dot(centered, centered);
          float cos4Vignette = mix(1.0, 1.0 / pow(1.0 + r2 * 0.26, 2.0), uCinematic);

          // Mechanical dual-wing darkroom shutter wipe (0 = open, 1 = closed)
          float shutterMask = 1.0;
          if (uShutter > 0.001) {
            float openHalf = (1.0 - clamp(uShutter, 0.0, 1.0)) * 0.56;
            float dist = abs(vUv.x - 0.5 + (vUv.y - 0.5) * 0.06);
            shutterMask = 1.0 - smoothstep(openHalf - 0.045, openHalf + 0.015, dist);
          }

          // Halogen filament thermal ramp + subtle micro-arc shimmer
          float w = clamp(uWarmup, 0.0, 1.0);
          vec3 lampColor = (w >= 0.999) ? vec3(1.0) : planckianWarmupTint(w);
          float lampGain = (w >= 0.999) ? 1.0 : pow(w, 1.35);
          float shimmer = 1.0 + uCinematic * 0.0035 * sin(uTime * 67.3) * cos(uTime * 19.7);

          vec3 outRgb = linear * lampColor * (gate * cos4Vignette * shutterMask * lampGain * shimmer);
          gl_FragColor = vec4(max(outRgb, vec3(0.0)), 1.0);
        }
      `}),this.quad=new r(new T(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}configureCapabilities(e){this.configured||(this.configured=!0,!(e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`))&&this.target.texture.type!==1009&&(this.target.texture.type=se))}render(e,t){this.configureCapabilities(e);let n=this.material.uniforms;n.uSource.value=t.source,n.uFrame.value.copy(t.frame),n.uWarmup.value=t.warmup,n.uShutter.value=t.shutter,n.uCinematic.value=+!!t.cinematic,n.uTime.value=t.time;let r=e.getRenderTarget(),i=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.target),e.render(this.scene,this.camera),e.setRenderTarget(r),e.autoClear=i}dispose(){this.target.dispose(),this.material.dispose(),this.quad.geometry.dispose()}},nt={grid:[28,12,32],min:[-6.65,.15,-6.65],max:[6.65,5.7,8.3],sun:[-1,.48,.51],opening:[2.64,5.25,-2.65,5.45]},rt=`
uniform highp sampler3D roomField;
uniform vec3 gridMin, gridScale, gridSize;
vec3 lobe(vec3 q, float side) {
  vec3 encoded = texture(roomField, vec3(q.x,(q.y+side)/6.,q.z)).rgb;
  return 2.0 * encoded * encoded;
}
vec3 diffuseField(vec3 p, vec3 n){
  vec3 t=clamp((p+.125*n-gridMin)*gridScale,0.,1.);
  vec3 q=(.5+t*(gridSize-1.))/gridSize;
  vec3 w=n*n;
  return lobe(q,step(0.,n.x))*w.x + lobe(q,2.+step(0.,n.y))*w.y + lobe(q,4.+step(0.,n.z))*w.z;
}
`,it=`
uniform sampler2D roomReflection;
uniform sampler2D underside;
uniform mat4 mirrorVP;
uniform float mirrorEnabled;
`,at=`
vec3 roomNormal=inverseTransformDirection(normal,viewMatrix);
vec3 roomPoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
reflectedLight.indirectDiffuse += diffuseField(roomPoint,roomNormal) * diffuseColor.rgb * (1.-metalnessFactor) * .66;
`,ot=`
if (mirrorEnabled>.5 && roomNormal.y>.75) {
  vec4 hit=mirrorVP*vec4(roomPoint,1.);
  vec2 coord=hit.xy/max(hit.w,.001)*.5+.5;
  vec2 edge=min(coord,1.-coord);
  float weight=smoothstep(.0,.035,min(edge.x,edge.y));
  float facing=saturate(dot(roomNormal,normalize(cameraPosition-roomPoint)));
  float polish=1.-smoothstep(.12,.54,roughnessFactor);
  float fresnel=.05+.95*pow(1.-facing,5.);
  float roughLOD=1.1+roughnessFactor*7.5+min(.65,hit.w*.045);
  vec2 offset=roomNormal.xz*vec2(-.07,.07);
  vec3 mirror=textureLod(roomReflection,coord+offset,roughLOD).rgb;
  float coat=weight*fresnel*(.23+.77*polish);
  reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,mirror*coat,weight);
  // The downward footprint is sampled over three increasing world-space
  // radii. Close objects create a dense core, lifted ones leave a soft penumbra.
  vec2 foot=vec2(roomPoint.x/14.,(roomPoint.z-.75)/15.5)+.5;
  float core=textureLod(underside,foot,1.3).r;
  float nearBlur=textureLod(underside,foot,2.7).r;
  float spread=textureLod(underside,foot,4.3).r;
  float occlusion=clamp(.37*core*core+.38*nearBlur+.32*spread,0.,.85);
  reflectedLight.indirectDiffuse*=(1.-coat)*(1.-occlusion);
  reflectedLight.indirectSpecular*=1.-occlusion*.44;
}
`,st=`
uniform mat4 returnClip;
uniform mat4 skyClip;
uniform sampler2D returnDepth;
uniform vec3 returnRay;
uniform vec3 paneNormal;
uniform float solarGain;
uniform vec3 paneCentre;
uniform vec3 gelNormal,gelAxis,gelCentre;
uniform vec3 gelParams;
vec3 filterSun(vec3 world,vec3 toSun){
  float facing=dot(gelNormal,toSun);
  if(gelParams.x<.01||abs(facing)<.02)return vec3(1.);
  float distanceToFilter=dot(gelNormal,gelCentre-world)/facing;
  if(distanceToFilter<=.005)return vec3(1.);
  vec3 hit=world+toSun*distanceToFilter-gelCentre;
  float width=.006+distanceToFilter*.004;
  float glass=1.-smoothstep(.20-width,.20+width,length(hit));
  float across=dot(hit,gelAxis);
  vec3 transmitted=mix(vec3(1.,.41,.075),vec3(.048,.67,.96),smoothstep(-width,width,across));
  return mix(vec3(1.),transmitted,glass);
}
`,ct=`
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && defined( SHADOWMAP_TYPE_PCF )
if(solarGain>.001 && dot(returnRay,roomNormal)<0.){
  vec3 q=(returnClip*vec4(roomPoint,1.)).xyz*.5+.5;
  if(all(greaterThan(q,vec3(.0)))&&all(lessThan(q,vec3(1.)))){
    float travel=dot(roomPoint-paneCentre,paneNormal)/max(.01,dot(returnRay,paneNormal));
    vec3 bounce=roomPoint-returnRay*travel;
    vec3 paneCoord=(skyClip*vec4(bounce+paneNormal*.012,1.)).xyz;
    float through=texture(directionalShadowMap[0],paneCoord-vec3(0,0,.00042));
    float edge=min(min(q.x,q.y),min(1.-q.x,1.-q.y));
    float lobe=through*smoothstep(0.,.012+.009*travel,edge);
    if(lobe>0.){
      float blocker=0.;
      for(int k=0;k<8;k++){
        float a=float(k)*2.39996;
        vec2 offset=vec2(cos(a),sin(a))*sqrt(float(k))*(.0015+.0016*travel);
        blocker+=step(q.z-.0008,textureLod(returnDepth,q.xy+offset,0.).r);
      }
      IncidentLight bounceLight;
      bounceLight.visible=true;
      bounceLight.direction=transformDirection(-returnRay,viewMatrix);
      bounceLight.color=vec3(.90,.79,.63)*solarGain*lobe*blocker*.125;
      RE_Direct_Physical(bounceLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
    }
  }
}
#endif
`,lt=class{scene;renderer;hdr;beamCamera=new f(-.43,.43,.57,-.57,.012,24);beamDepth=new xe(256,336,{depthTexture:new i(256,336,q)});contactCamera=new f(-7,7,7.75,-7.75,.012,1.12);contactMap=new xe(512,512,{generateMipmaps:!0,minFilter:u});black=new ge(0);solar={returnClip:{value:new Se},returnRay:{value:new z},paneCentre:{value:new z},paneNormal:{value:new z},solarGain:{value:0},returnDepth:{value:this.beamDepth.depthTexture}};grid;glass;glassTarget;glassCamera=new ce;glassEnabled={value:0};localEye=new z;frustum=new a;reflected=new ce;viewProjection=new Se;mirror;enabled={value:0};direction=new z;floor;probe;low=!1;surfaces=new Set;sun;controller=new AbortController;constructor(e,t,n,i){this.scene=e,this.renderer=t,this.hdr=n;let[a,o,c]=nt.grid,l=new Uint8Array(4*a*o*c*6);l.fill(36),this.grid=new ye(l,a,o*6,c),this.grid.minFilter=this.grid.magFilter=s,this.grid.needsUpdate=!0,fetch(`/slide-projector/materials/irradiance.bin`,{signal:this.controller.signal}).then(async e=>{if(!e.ok)throw Error(`Missing room irradiance`);let t=await e.arrayBuffer();if(t.byteLength!==l.length)throw Error(`Incorrect probe volume size`);l.set(new Uint8Array(t)),this.grid.needsUpdate=!0}).catch(e=>{this.controller.signal.aborted||console.warn(`Using ambient fallback`,e)}),this.glass=e.getObjectByName(`Optical mirror`),this.glassTarget=new xe(384,512,{type:n?W:se,generateMipmaps:!0,minFilter:u}),this.sun=e.getObjectByName(`Clerestory`),this.contactCamera.layers.set(1),this.contactCamera.position.set(0,0,.75),this.contactCamera.up.set(0,0,1),this.contactCamera.lookAt(0,1,.75),this.beamCamera.layers.set(1),this.mirror=new xe(1,1,{type:n?W:se,generateMipmaps:!0,minFilter:u}),this.mirror.texture.name=`Slab reflection`;let d=new z().fromArray(nt.min),f={...this.solar,skyClip:{value:this.sun?.shadow.matrix??new Se},gelNormal:i.uniforms[i.id+`PrismNormal`],gelAxis:i.uniforms[i.id+`PrismAxis`],gelCentre:i.uniforms[i.id+`PrismCenter`],gelParams:i.uniforms[i.id+`PrismParams`],roomField:{value:this.grid},gridMin:{value:d},gridSize:{value:new z().fromArray(nt.grid)},gridScale:{value:new z(1,1,1).divide(new z().fromArray(nt.max).sub(d))}},p={roomReflection:{value:this.mirror.texture},underside:{value:this.contactMap.texture},mirrorVP:{value:this.viewProjection},mirrorEnabled:this.enabled},m=this.surfaces,h,g=`getDirectionalLightInfo( directionalLight, directLight );`,_=J.lights_fragment_begin.replace(g,g+`
 directLight.color*=filterSun(cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz,inverseTransformDirection(directLight.direction,viewMatrix));`);e.traverse(e=>{if(e instanceof r)for(let t of Array.isArray(e.material)?e.material:[e.material]){if(!(t instanceof S)||m.has(t))continue;m.add(t);let n=t.name===`Sealed slab`;n&&(h=e);let r=e===this.glass,i=t.customProgramCacheKey(),a=t.onBeforeCompile;t.customProgramCacheKey=()=>i+`-room-`+n+`-`+r+`-`+this.low,t.onBeforeCompile=(e,i)=>{if(a.call(t,e,i),Object.assign(e.uniforms,f),this.low){let t=`#include <aomap_fragment>`;e.fragmentShader=rt+e.fragmentShader.replace(t,at+t);return}n&&Object.assign(e.uniforms,p),r&&(e.uniforms.paneImage={value:this.glassTarget.texture},e.uniforms.paneEnabled=this.glassEnabled,e.vertexShader=`varying vec2 paneUv;
`+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
paneUv=uv;`),e.fragmentShader=`varying vec2 paneUv; uniform sampler2D paneImage; uniform float paneEnabled;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
              if(paneEnabled>.5){
                vec3 silver=texture2D(paneImage,vec2(1.-paneUv.x,paneUv.y)).rgb;
                outgoingLight=silver*vec3(.86,.91,.90)+outgoingLight*.075;
              }
              #include <opaque_fragment>`));let o=`#include <aomap_fragment>`;e.fragmentShader=rt+st+(n?it:``)+e.fragmentShader.replace(`#include <lights_fragment_begin>`,_).replace(o,at+ct+(n?ot:``)+o)}}}),this.floor=h}resize(e,t,n){if(n!==this.low){this.low=n;for(let e of this.surfaces)e.needsUpdate=!0}!n&&this.hdr&&!this.probe&&(this.probe=ut(this.renderer)),this.scene.environment=n?null:this.probe?.texture??null,this.scene.environmentIntensity=.51;let r=n?0:Math.min(.5,896/e);this.mirror.setSize(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(t*r)))}contacts(e){let t=this.scene.background;this.scene.background=this.black;try{e.setRenderTarget(this.contactMap),e.render(this.scene,this.contactCamera)}finally{this.scene.background=t}}traceSun(e,t){let n=this.glass,r=this.sun,i=this.solar;if(i.solarGain.value=0,t||!n||!n.parent?.visible||!r?.visible||r.intensity<.001)return;let a=this.beamCamera;n.getWorldPosition(a.position),n.getWorldQuaternion(a.quaternion),i.paneCentre.value.copy(a.position);let o=i.paneNormal.value.set(0,0,1).applyQuaternion(a.quaternion),s=i.returnRay.value.subVectors(r.target.position,r.position).normalize();if(-s.dot(o)<.05)return;s.reflect(o),i.solarGain.value=r.intensity*.84,a.rotateY(Math.PI),a.updateMatrixWorld(),a.updateProjectionMatrix();let c=this.direction.copy(s).transformDirection(a.matrixWorldInverse),l=a.projectionMatrix.elements;l[8]=-l[0]*c.x/c.z,l[9]=-l[5]*c.y/c.z,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),i.returnClip.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),e.setRenderTarget(this.beamDepth),e.clear(),e.render(this.scene,a)}renderGlass(e,t){let n=this.glass;if(this.glassEnabled.value=0,!n?.parent?.visible||!n.visible)return!1;n.updateWorldMatrix(!0,!1);let r=n.worldToLocal(this.localEye.copy(t.position)),{x:i,y:a,z:o}=r;if(o<.015||o>24||(this.frustum.setFromProjectionMatrix(this.viewProjection.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),!this.frustum.intersectsObject(n)))return!1;let s=this.glassCamera;r.z=-o,s.position.copy(n.localToWorld(r)),n.getWorldQuaternion(s.quaternion),s.rotateY(Math.PI),s.near=o,s.far=o+30,s.projectionMatrix.makePerspective(i-.43,i+.43,.57-a,-.57-a,s.near,s.far),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.updateMatrixWorld();let c=e.getRenderTarget();n.visible=!1;try{e.setRenderTarget(this.glassTarget),e.render(this.scene,s),this.glassEnabled.value=1}finally{e.setRenderTarget(c),n.visible=!0}return!0}reflect(e,t,n){if(this.enabled.value=0,this.glassEnabled.value=0,n)return!1;t.updateMatrixWorld();let r=this.renderGlass(e,t),i=this.floor;if(!i||!i.visible||t.position.y<.025)return r;e.shadowMap.autoUpdate=!r;let a=this.reflected;a.position.copy(t.position),a.position.y*=-1,a.up.set(0,1,0).applyQuaternion(t.quaternion),a.up.y*=-1,t.getWorldDirection(this.direction),this.direction.y*=-1,a.lookAt(this.direction.add(a.position)),a.projectionMatrix.copy(t.projectionMatrix),a.projectionMatrixInverse.copy(t.projectionMatrixInverse),a.updateMatrixWorld(),this.viewProjection.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let o=e.getRenderTarget();i.visible=!1;try{e.setRenderTarget(this.mirror),e.render(this.scene,a),this.enabled.value=1}finally{i.visible=!0,e.setRenderTarget(o)}return!0}dispose(){this.contactMap.dispose(),this.beamDepth.depthTexture?.dispose(),this.beamDepth.dispose(),this.glassTarget.dispose(),this.controller.abort(),this.grid.dispose(),this.mirror.dispose(),this.scene.environment=null,this.probe?.dispose()}};function ut(e){let t=new A;t.background=new ge(.105,.124,.145);let n=new X;function i(e,i,a,o,s,c,l,u,d){let f=new r(n,new C({color:new ge(l,u,d)}));f.position.set(e,i-1.6,a-1.1),f.scale.set(o,s,c),t.add(f)}for(let e=0;e<6;e++)i(-6.8,3.76,-1.975+e*1.35,.08,2.85,1.22,4.2,5,5.4);for(let e of[-3.2,3.2])for(let t of[-4.8,.25,2.75])i(e,5.55,t,2.4,.08,.26,3.2,4.1,4.6);i(6.2,2.8,-6.7,1.18,.42,.15,7,.14,.025),i(5.74,1.24,.12,.34,.14,.28,4,2.3,1.2),i(0,0,-2,7,.06,4.2,.44,.36,.28),i(0,2.3,-6.8,6,3,.05,.32,.41,.35);let a=new k(e),o=a.fromScene(t,0,.05,30,{size:128});a.dispose(),n.dispose();for(let e of t.children)e.material.dispose();return o}var dt=class{lights;points;material;count;reducedMotion=!1;constructor(e,t=3200){this.lights=e,this.count=t;let n=new Float32Array(t*3),r=new Float32Array(t*4),i=2463534242,a=()=>(i^=i<<13,i^=i>>>17,i^=i<<5,(i>>>0)/4294967296);for(let e=0;e<t;e++){let i=e<t*.72,o=i?(a()-.5)*9:(a()-.5)*12.8,s=i?.25+a()*3.9:.15+a()*4.9,c=i?-6.6+a()*9.4:-6.6+a()*13.4;n[e*3]=o,n[e*3+1]=s,n[e*3+2]=c,r[e*4]=a()*Math.PI*2,r[e*4+1]=a()*Math.PI*2,r[e*4+2]=.55+a()*1.15,r[e*4+3]=1.2+a()*3.4}let o=new L;o.setAttribute(`position`,new P(n,3)),o.setAttribute(`aSeed`,new P(r,4));let s=new Set(e.map(e=>e.id)),c={uTime:{value:0},uIntensity:{value:1},uPixelRatio:{value:1},uEyePos:{value:new z},uMotionScale:{value:1},sunDepth:{value:null},sunVP:{value:new Se},sunAmount:{value:0}};for(let t of e)Object.assign(c,t.uniforms);this.material=new Y({uniforms:c,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexShader:`
        attribute vec4 aSeed;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uPixelRatio;
        uniform vec3 uEyePos;
        uniform float uMotionScale;
        uniform highp sampler2DShadow sunDepth;
        uniform mat4 sunVP;
        uniform float sunAmount;

        varying vec3 vColor;
        varying float vBokeh;
        varying float vAlpha;

        ${e.map(e=>xt(e,s)).join(`
`)}

        void main() {
          float t = uTime * uMotionScale;
          vec3 p = position;

          // Gentle upward convection + 3D curl-like drift wrapped inside studio bounds
          p.x += sin(t * 0.23 + aSeed.x) * 0.34 + cos(t * 0.11 + aSeed.y) * 0.18;
          p.z += cos(t * 0.19 + aSeed.y) * 0.34 + sin(t * 0.13 + aSeed.x) * 0.18;
          float ySpan = 5.05;
          p.y = 0.12 + mod(p.y - 0.12 + t * (0.045 + 0.025 * aSeed.z) + sin(t * 0.31 + aSeed.x) * 0.12, ySpan);

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float camDist = max(-mvPosition.z, 0.25);
          vec3 viewDir = normalize(p - uEyePos);

          vec3 litColor = vec3(0.0);
          float maxVis = 0.0;
          float defocus = 0.0;

          ${e.map(e=>{let t=e.id;return`{
                if (${t}Power > 0.001) {
                  float vis;
                  vec3 film = ${t}VolSample(p, vis);
                  if (vis > 0.001) {
                    vec3 toLight = ${t}Position - p;
                    float distSq = dot(toLight, toLight);
                    float dist = sqrt(max(distSq, 0.04));
                    vec3 lDir = toLight / dist;
                    float forwardMie = 0.55 + 2.4 * pow(max(0.0, dot(viewDir, lDir)), 3.0);
                    float falloff = 3.8 / max(distSq, 0.45);
                    float twinkle = 0.65 + 0.35 * sin(t * aSeed.w + aSeed.x * 3.7);
                    vec3 tint = film * 1.25 + vec3(0.07, 0.08, 0.06) * vis;
                    litColor += tint * (${t}Power * falloff * forwardMie * twinkle * 0.048);
                    maxVis = max(maxVis, vis);
                    float coc = abs(dist - ${t}Optics.x) / max(${t}Optics.x, 1.0);
                    defocus = max(defocus, clamp(coc * 0.65, 0.0, 1.0));
                  }
                }
              }`}).join(`
`)}

          if (sunAmount>0.0){
            float visible=texture(sunDepth,(sunVP*vec4(p,1.)).xyz);
            float glint=.5+.5*sin(aSeed.x*31.+t*(.6+aSeed.w));
            litColor+=vec3(1.,.9,.71)*visible*sunAmount*(.065+.36*pow(glint,8.));
            maxVis=max(maxVis,visible*.77);
          }
          float nearCamBokeh = clamp((1.35 - camDist) * 0.75, 0.0, 1.0);
          vBokeh = clamp(max(defocus * 0.7, nearCamBokeh), 0.0, 1.0);

          if (maxVis > 0.005) {
            vColor = litColor * uIntensity;
            vAlpha = clamp(maxVis * uIntensity, 0.0, 1.0);
            float basePx = (2.2 + aSeed.z * 2.1 + vBokeh * 6.5) * uPixelRatio * (3.6 / camDist);
            gl_PointSize = clamp(basePx, 1.4, 22.0);
          } else {
            // Practically invisible outside unoccluded projector beams
            vColor = vec3(0.0);
            vAlpha = 0.0;
            gl_PointSize = 0.0;
          }
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vBokeh;
        varying float vAlpha;

        void main() {
          if (vAlpha <= 0.002) discard;
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(uv, uv);
          if (r2 > 1.0) discard;
          float r = sqrt(r2);

          // Crisp Airy gaussian core when focused; soft optical bokeh ring when defocused
          float core = exp(-r2 * 4.2);
          float disc = 1.0 - smoothstep(0.68, 1.0, r);
          float ring = disc * (0.52 + 0.48 * smoothstep(0.25, 0.78, r));
          float shape = mix(core, ring, vBokeh);

          gl_FragColor = vec4(vColor * shape, vAlpha * shape);
        }
      `}),this.points=new E(o,this.material),this.points.name=`ProjectorDustMotes`,this.points.layers.set(0),this.points.frustumCulled=!1}update(e,t,n,r){let i=this.material.uniforms;i.uTime.value=e,i.uIntensity.value=t,i.uPixelRatio.value=n,i.uEyePos.value.copy(r),i.uMotionScale.value=+!this.reducedMotion,this.points.visible=t>.005}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.material.dispose()}},ft=class{lights;target;scene=new A;camera=new oe;quad;material;constructor(e,t,n){this.lights=n;let i=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);this.target=new xe(1,1,{type:i?W:se,format:I,minFilter:s,magFilter:s,depthBuffer:!1,stencilBuffer:!1}),this.target.texture.name=`VolumetricBeamHalfRes`;let a=new Set(n.map(e=>e.id)),o={uSceneDepth:{value:null},uSunMap:{value:null},uSunVP:{value:new Se},uSunDir:{value:new z},uSunPower:{value:0},uCameraWorld:{value:t.matrixWorld},uInverseProjection:{value:t.projectionMatrixInverse},uEye:{value:t.position},uHazeDensity:{value:1},uTime:{value:0},uHazerOrigin:{value:new z},uHazerActive:{value:0}};for(let e of n)Object.assign(o,e.uniforms);this.material=new Y({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uSceneDepth;
        uniform highp sampler2DShadow uSunMap;
        uniform mat4 uSunVP;
        uniform vec3 uSunDir;
        uniform float uSunPower;
        uniform float solarGain;
        uniform mat4 returnClip;
        uniform sampler2D returnDepth;
        uniform vec3 returnRay;
        uniform vec3 paneNormal;
        uniform vec3 paneCentre;
        uniform mat4 uCameraWorld;
        uniform mat4 uInverseProjection;
        uniform vec3 uEye;
        uniform float uHazeDensity;
        uniform float uTime;
        uniform vec3 uHazerOrigin;
        uniform float uHazerActive;

        float ignNoise(vec2 pixel) {
          return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
        }

        float hgPhase(float cosTheta, float g) {
          float g2 = g * g;
          float denom = max(1.0 + g2 - 2.0 * g * cosTheta, 0.04);
          return (1.0 - g2) / (4.0 * 3.14159265 * denom * sqrt(denom));
        }

        float hash31(vec3 p) {
          p = fract(p * 0.1031);
          p += dot(p, p.zyx + 31.32);
          return fract((p.x + p.y) * p.z);
        }

        float valueNoise3D(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          float n000 = hash31(i);
          float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
          vec4 nz0 = vec4(n000, n100, n010, n110);
          vec4 nz1 = vec4(n001, n101, n011, n111);
          vec4 nz = mix(nz0, nz1, f.z);
          vec2 ny = mix(nz.xy, nz.zw, f.y);
          return mix(ny.x, ny.y, f.x);
        }

        float atmosphericDensity(vec3 worldPos) {
          vec3 flow = vec3(0.045, -0.15, 0.035) * uTime;
          float n1 = valueNoise3D(worldPos * 0.58 + flow);
          float n2 = valueNoise3D(worldPos * 1.35 + flow * 1.7 + vec3(7.3, 2.1, 4.9));
          float wisps = 0.68 + 0.64 * (n1 * 0.65 + n2 * 0.35);
          if (uHazerActive > 0.5) {
            vec3 dh = worldPos - (uHazerOrigin + vec3(0.0, 0.45, 0.0));
            wisps *= 1.0 + 0.95 * exp(-dot(dh, dh) * 0.18);
          }
          return wisps;
        }

        vec2 clipFrustumRay(vec3 ro, vec3 rd, float maxT, mat4 clipMat) {
          vec4 a = clipMat * vec4(ro, 1.0);
          vec4 b = clipMat * vec4(rd, 0.0);
          float t0 = 0.02;
          float t1 = maxT;
          float p;
          float q;
          float tHit;
          #define SLAB_CLIP(P_EXPR, Q_EXPR) \
            p = (P_EXPR); q = (Q_EXPR); \
            if (abs(q) < 1e-7) { if (p < 0.0) return vec2(-1.0); } \
            else { \
              tHit = -p / q; \
              if (q > 0.0) t0 = max(t0, tHit); else t1 = min(t1, tHit); \
              if (t0 >= t1) return vec2(-1.0); \
            }
          SLAB_CLIP(a.w + a.x, b.w + b.x)
          SLAB_CLIP(a.w - a.x, b.w - b.x)
          SLAB_CLIP(a.w + a.y, b.w + b.y)
          SLAB_CLIP(a.w - a.y, b.w - b.y)
          SLAB_CLIP(a.w + a.z, b.w + b.z)
          SLAB_CLIP(a.w - a.z, b.w - b.z)
          #undef SLAB_CLIP
          return vec2(t0, t1);
        }

        ${n.map(e=>xt(e,a)).join(`
`)}

        void main() {
          float rawDepth = texture2D(uSceneDepth, vUv).r;
          vec4 viewPt = uInverseProjection * vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
          vec3 worldEnd = (uCameraWorld * vec4(viewPt.xyz / viewPt.w, 1.0)).xyz;
          vec3 rayVec = worldEnd - uEye;
          float sceneDist = length(rayVec);
          vec3 rayDir = rayVec / max(sceneDist, 0.0001);
          float maxRay = min(sceneDist, 28.0);
          float normDepth = clamp(maxRay / 32.0, 0.0, 1.0);

          if (uHazeDensity <= 0.001) {
            gl_FragColor = vec4(0.0, 0.0, 0.0, normDepth);
            return;
          }

          float jitter = ignNoise(gl_FragCoord.xy);
          vec3 totalScatter = vec3(0.0);
          // March the very same PCF depth map used by the room's key light.
          // Clip the ray to the glazing in the plane perpendicular to the sun.
          if(uSunPower>.001 && uSunDir.x<-.05) {
            vec2 slope=uSunDir.yz/-uSunDir.x;
            vec3 o=vec3(uEye.x,uEye.yz+slope*(uEye.x+6.825));
            vec3 d=vec3(rayDir.x,rayDir.yz+slope*rayDir.x);
            vec3 t0=(vec3(-6.825,2.64,-2.65)-o)/(d+1.e-7);
            vec3 t1=(vec3(6.825,5.25,5.45)-o)/(d+1.e-7);
            vec3 lo=min(t0,t1), hi=max(t0,t1);
            float start=max(0.,max(lo.x,max(lo.y,lo.z)));
            float end=min(maxRay,min(hi.x,min(hi.y,hi.z)));
            if(end>start){
              float dt=(end-start)/22.;
              vec3 origin=(uSunVP*vec4(uEye,1.)).xyz;
              vec3 stepDir=(uSunVP*vec4(rayDir,0.)).xyz;
              float energy=0.;
              for(int k=0;k<22;k++){
                float t=start+(float(k)+jitter)*dt;
                float visible=texture(uSunMap,origin+stepDir*t);
                float travel=uEye.x+rayDir.x*t+6.825;
                energy+=visible*max(.12,1.-.076*travel);
              }
              vec3 mid=uEye+rayDir*(start+end)*.5;
              float dust=.72+.48*valueNoise3D(mid*.57+vec3(0.,-.07,.03)*uTime);
              float phase=.75+1.8*hgPhase(dot(rayDir,uSunDir),.53);
              totalScatter+=vec3(.88,.93,1.0)*energy*dt*(.00385*uSunPower*phase*dust*uHazeDensity);
            }
          }
          if(solarGain>.001){
            vec2 interval=clipFrustumRay(uEye,rayDir,maxRay,returnClip);
            if(interval.x<interval.y){
              float dt=(interval.y-interval.x)/16.;
              float energy=0.;
              for(int k=0;k<16;k++){
                vec3 p=uEye+rayDir*(interval.x+(float(k)+jitter)*dt);
                vec3 q=(returnClip*vec4(p,1.)).xyz*.5+.5;
                float t=dot(p-paneCentre,paneNormal)/max(.01,dot(returnRay,paneNormal));
                vec3 bounce=p-returnRay*t+.012*paneNormal;
                vec3 coord=(uSunVP*vec4(bounce,1.)).xyz;
                energy+=texture(uSunMap,coord-vec3(0,0,.00042))*step(q.z,textureLod(returnDepth,q.xy,0.).r);
              }
              totalScatter+=vec3(1.,.92,.76)*dt*energy*(.0035*solarGain*uHazeDensity);
            }
          }
          const int STEPS = 32;

          ${n.map(e=>{let t=e.id;return`{
                if (${t}Power > 0.001) {
                  vec2 bounds = clipFrustumRay(uEye, rayDir, maxRay, ${t}Clip);
                  if (bounds.x < bounds.y) {
                    float slabLen = bounds.y - bounds.x;
                    float dt = slabLen / float(STEPS);
                    vec3 lightScatter = vec3(0.0);
                    float transmittance = 1.0;
                    for (int i = 0; i < STEPS; i++) {
                      float t = bounds.x + (float(i) + jitter) * dt;
                      vec3 samplePos = uEye + rayDir * t;
                      float vis;
                      vec3 film = ${t}VolSample(samplePos, vis);
                      if (vis > 0.001) {
                        vec3 toLight = ${t}Position - samplePos;
                        float distSq = dot(toLight, toLight);
                        vec3 lDir = toLight * inversesqrt(max(distSq, 0.0001));
                        float cosTheta = dot(rayDir, lDir);
                        float phase = 0.52 + 1.85 * hgPhase(cosTheta, 0.62) + 0.45 * hgPhase(cosTheta, -0.26);
                        float falloff = 5.2 / max(distSq, 0.55);
                        float localDensity = atmosphericDensity(samplePos) * uHazeDensity;
                        // Base air particulate veil + vivid live RGB slide Tyndall shaft
                        vec3 mediumColor = film * 0.92 + vec3(0.055, 0.068, 0.052) * vis;
                        vec3 inScatter = mediumColor * (${t}Power * falloff * phase * localDensity * dt * 0.025);
                        lightScatter += inScatter * transmittance;
                        transmittance *= exp(-dt * localDensity * 0.028);
                      }
                    }
                    totalScatter += lightScatter;
                  }
                }
              }`}).join(`
`)}

          gl_FragColor = vec4(max(totalScatter, vec3(0.0)), normDepth);
        }
      `}),this.quad=new r(new T(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(e,t){let n=Math.max(1,Math.round(e*.5)),r=Math.max(1,Math.round(t*.5));this.target.setSize(n,r)}render(e,t,n,r,i,a){let o=this.material.uniforms;o.uSceneDepth.value=t,o.uSunMap.value=a?.shadow.map?.depthTexture??null,o.uSunPower.value=a?.visible&&o.uSunMap.value?a.intensity:0,a&&(o.uSunVP.value.copy(a.shadow.matrix),o.uSunDir.value.copy(a.position).sub(a.target.position).normalize()),o.uHazeDensity.value=n,o.uTime.value=r,i?(o.uHazerOrigin.value.copy(i),o.uHazerActive.value=1):o.uHazerActive.value=0;let s=e.getRenderTarget(),c=e.autoClear;e.autoClear=!0,e.setRenderTarget(this.target),e.clear(!0,!1,!1),e.render(this.scene,this.camera),e.setRenderTarget(s),e.autoClear=c}dispose(){this.target.dispose(),this.material.dispose(),this.quad.geometry.dispose()}},pt=new z,mt=new z,ht=new z,gt=new z;function _t(e,t,n,r){let i=n;r.set(0,0,1);let a=(n,a,o,s,c,l)=>{if(Math.abs(a)<1e-6)return;let u=(o-n)/a;if(u>.05&&u<i){let n=e.x+t.x*u,a=e.y+t.y*u,o=e.z+t.z*u;n>=-6.875&&n<=6.875&&a>=-.05&&a<=5.8&&o>=-6.875&&o<=8.375&&(i=u,r.set(s,c,l))}};return t.x<0?a(e.x,t.x,-6.825,1,0,0):a(e.x,t.x,6.825,-1,0,0),t.y<0?a(e.y,t.y,0,0,1,0):a(e.y,t.y,5.75,0,-1,0),t.z<0?a(e.z,t.z,-6.825,0,0,1):a(e.z,t.z,8.325,0,0,-1),i}var vt=class{id;media;body;parentLight;camera=new ce(30,16/9,.025,26);depthTarget;slidePass;clipFromWorld=new Se;position=new z;forward=new z(0,0,-1);fit=new B(1,1);socket=new c;_power=!0;_warmup=1;_animatingPower=!1;_shutterTimer=-1;_shutterDuration=.22;_externalPose=!1;_bounceInitialized=!1;_time=0;intensity=9;focusDistance=7.5;aperture=.085;dispersion=.25;halation=.32;bounceIntensity=1;shutterProgress=0;physics;uniforms;bouncePos;bounceNorm;bounceRad=new Float32Array([1.2,1.2,1.2,1.2]);rapierRay=new e.Ray({x:0,y:0,z:0},{x:0,y:0,z:-1});constructor(e,t,n,r){this.id=e,this.media=t,this.body=n,this.parentLight=r,this.socket.position.set(0,.045,-.465),this.socket.rotation.x=.1,n.add(this.socket),this.camera.layers.set(1),this.depthTarget=new xe(1024,1024,{minFilter:w,magFilter:w}),this.depthTarget.depthTexture=new i(1024,1024,q),r||(this.slidePass=new tt(512)),this.bouncePos=[new z(-1.2,1.6,-6.8),new z(1.2,1.6,-6.8),new z(-1.2,3.2,-6.8),new z(1.2,3.2,-6.8)],this.bounceNorm=[new z(0,0,1),new z(0,0,1),new z(0,0,1),new z(0,0,1)],this.uniforms={[`${e}Clip`]:{value:this.clipFromWorld},[`${e}Position`]:{value:this.position},[`${e}Depth`]:{value:this.depthTarget.depthTexture},[`${e}Slide`]:{value:this.slideTexture},[`${e}Fit`]:{value:this.fit},[`${e}Frame`]:{value:new O(0,0,1,1)},[`${e}Power`]:{value:this.intensity},[`${e}Texel`]:{value:new B(1/1024,1/1024)},[`${e}Optics`]:{value:new O(this.focusDistance,this.aperture,this.dispersion,this.halation)},[`${e}LowQuality`]:{value:0},[`${e}MirrorActive`]:{value:0},[`${e}MirrorCenter`]:{value:new z},[`${e}MirrorNormal`]:{value:new z(0,0,1)},[`${e}MirrorRight`]:{value:new z(1,0,0)},[`${e}MirrorUp`]:{value:new z(0,1,0)},[`${e}PrismCenter`]:{value:new z},[`${e}PrismNormal`]:{value:new z(0,0,1)},[`${e}PrismAxis`]:{value:new z(1,0,0)},[`${e}PrismParams`]:{value:new z(0,1,0)},[`${e}BouncePos`]:{value:this.bouncePos},[`${e}BounceNorm`]:{value:this.bounceNorm},[`${e}BounceRad`]:{value:this.bounceRad},[`${e}BounceGain`]:{value:0}}}get power(){return this._power}set power(e){this._power=e,this._animatingPower=!1,this._warmup=+!!e}get warmup(){return this._warmup}get slideTexture(){return this.parentLight?this.parentLight.slideTexture:this.slidePass.target.texture}get isEmitting(){return(this._power||this._warmup>.002)&&this.media.kind!==`youtube`}get effectivePower(){return this.media.kind===`youtube`?0:this._animatingPower?this._warmup>.001?this.intensity*this._warmup:0:this._power?this.intensity:0}triggerPowerToggle(e){this._power=e,this._animatingPower=!0,e&&this._warmup<.08&&(this._warmup=.08),!e&&this._warmup>.45&&(this._warmup=.45)}triggerShutter(e=.22){this._shutterDuration=Math.max(.08,e),this._shutterTimer=0,this.shutterProgress=0}syncTransform(){this._externalPose||(this.socket.updateWorldMatrix(!0,!1),this.socket.getWorldPosition(this.position),this.socket.getWorldQuaternion(this.camera.quaternion),this.camera.position.copy(this.position),this.camera.updateMatrixWorld(!0),this.forward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.clipFromWorld.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse))}applyExternalCameraPose(e){this._externalPose=!0,this.position.copy(this.camera.position),this.forward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.clipFromWorld.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.uniforms[`${this.id}MirrorActive`].value=1,this.uniforms[`${this.id}MirrorCenter`].value.copy(e.center),this.uniforms[`${this.id}MirrorNormal`].value.copy(e.normal).normalize(),this.uniforms[`${this.id}MirrorRight`].value.copy(e.right).divideScalar(Math.max(e.halfWidth,1e-4)),this.uniforms[`${this.id}MirrorUp`].value.copy(e.up).divideScalar(Math.max(e.halfHeight,1e-4))}deactivateExternalPose(){this._externalPose=!1,this.uniforms[`${this.id}MirrorActive`].value=0,this.uniforms[`${this.id}Power`].value=0}setPrismVolume(e){!(e&&e.active!==!1&&e.radius>0)||!e?this.uniforms[`${this.id}PrismParams`].value.set(0,0,0):(this.uniforms[`${this.id}PrismCenter`].value.copy(e.center),this.uniforms[`${this.id}PrismNormal`].value.copy(e.normal).normalize(),this.uniforms[`${this.id}PrismAxis`].value.copy(e.axis).normalize(),this.uniforms[`${this.id}PrismParams`].value.set(e.radius,e.strength,1))}autoFocus(t){this.syncTransform();let n=t??this.physics,r=7.5;if(n){let t=n.objects.find(e=>e.mesh===this.body);this.rapierRay.origin=this.position,this.rapierRay.dir=this.forward;let i=n.world.castRay(this.rapierRay,this.camera.far,!0,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,t?.body);r=i?i.timeOfImpact:_t(this.position,this.forward,this.camera.far,gt)}else r=_t(this.position,this.forward,this.camera.far,gt);return this.focusDistance=y.clamp(r,.8,18),this.uniforms[`${this.id}Optics`].value.x=this.focusDistance,this.focusDistance}updateBounceGI(t,n,r=!0){let i=this.effectivePower;if(this.parentLight||this.bounceIntensity<=.001||i<=.001||!r){this.uniforms[`${this.id}BounceGain`].value=0;return}let a=n??this.physics,o=a?.objects.find(e=>e.mesh===this.body)?.body,s=Math.tan(y.degToRad(this.camera.fov*.5)),c=s*this.camera.aspect,l=Math.max(.015,c*s*this.fit.x*this.fit.y),u=this._bounceInitialized?1-Math.exp(-16*Math.max(t,1/240)):1;this._bounceInitialized=!0;let d=[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]];for(let t=0;t<4;t++){mt.set(d[t][0]*this.fit.x,d[t][1]*this.fit.y,.5),mt.unproject(this.camera),pt.subVectors(mt,this.position).normalize();let n=8;if(gt.set(0,0,1),a){this.rapierRay.origin=this.position,this.rapierRay.dir=pt;let t=a.world.castRayAndGetNormal(this.rapierRay,25,!0,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,o);t?(n=t.timeOfImpact,gt.set(t.normal.x,t.normal.y,t.normal.z).normalize()):n=_t(this.position,pt,25,gt)}else n=_t(this.position,pt,25,gt);ht.copy(this.position).addScaledVector(pt,n).addScaledVector(gt,.06),this.bouncePos[t].lerp(ht,u),this.bounceNorm[t].lerp(gt,u).normalize();let r=y.clamp(n*s*.65,.45,3.2);this.bounceRad[t]+=(r-this.bounceRad[t])*u}this.uniforms[`${this.id}BounceGain`].value=i*this.bounceIntensity*l*7.4}update(e=0,t,n=!0,r=!1){if(this.parentLight||this.media.update(),this._time+=Math.max(0,e),this._animatingPower&&e>0&&(this._power?(this._warmup=Math.min(1,this._warmup+e/.38),this._warmup>=1&&(this._animatingPower=!1)):(this._warmup=Math.max(0,this._warmup-e/.12),this._warmup<=0&&(this._animatingPower=!1))),this._shutterTimer>=0&&e>0){this._shutterTimer+=e;let t=this._shutterTimer/this._shutterDuration;if(t>=1)this._shutterTimer=-1,this.shutterProgress=0;else{let e=1-Math.abs(t*2-1);this.shutterProgress=y.smoothstep(e,0,1)}}this._externalPose||this.syncTransform(),this.fit.set(...je(this.camera.aspect,this.media.aspect));let i=this.media.frame;this.uniforms[`${this.id}Frame`].value.set(i.x,1-i.y-i.height,i.width,i.height),this.uniforms[`${this.id}Slide`].value=this.slideTexture,this.uniforms[`${this.id}Power`].value=this.effectivePower,this.uniforms[`${this.id}LowQuality`].value=+!!r,this.uniforms[`${this.id}Optics`].value.set(this.focusDistance,n?this.aperture:0,n?this.dispersion:0,n?this.halation:0),this.updateBounceGI(e,t,n&&!r)}renderSlide(e,t){this.slidePass&&this.slidePass.render(e,{source:this.media.texture,frame:this.uniforms[`${this.id}Frame`].value,warmup:this._animatingPower?this._warmup:+!!this._power,shutter:this.shutterProgress,cinematic:t,time:this._time})}setFov(e){this.camera.fov=e,this.camera.updateProjectionMatrix()}setResolution(e){this.depthTarget.setSize(e,e),this.uniforms[`${this.id}Texel`].value.set(1/e,1/e)}dispose(){this.depthTarget.depthTexture?.dispose(),this.depthTarget.dispose(),this.slidePass?.dispose()}},yt=`
#ifndef SLIDE_OPTICAL_HELPERS
#define SLIDE_OPTICAL_HELPERS
float slideIgn(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

vec3 slideSpectralBand(int band) {
  if (band == 0) return vec3(0.42, 0.04, 0.00);
  if (band == 1) return vec3(0.46, 0.28, 0.00);
  if (band == 2) return vec3(0.12, 0.52, 0.12);
  if (band == 3) return vec3(0.00, 0.16, 0.46);
  return vec3(0.00, 0.00, 0.42);
}
#endif
`;function bt(e,t){let n=e.id,r=e.parentLight&&(!t||t.has(e.parentLight.id))?e.parentLight.id:null,i=r?`${r}Slide`:`${n}Slide`,a=r?`
      vec3 worldOnMirror = xmRel + ${n}MirrorCenter + ${n}MirrorNormal * 0.012;
      vec4 p0Clip = ${r}Clip * vec4(worldOnMirror, 1.0);
      if (p0Clip.w <= 0.0) return 0.0;
      vec3 p0q = p0Clip.xyz / p0Clip.w * 0.5 + 0.5;
      if (any(lessThan(p0q, vec3(0.0))) || any(greaterThan(p0q, vec3(1.0)))) return 0.0;
      float p0z = textureLod(${r}Depth, p0q.xy, 0.0).r;
      mask *= step(p0q.z - 0.00025, p0z);
    `:``;return{slideSampler:i,declareSlideUniform:!r,glsl:`
uniform mat4 ${n}Clip;
uniform vec3 ${n}Position;
uniform sampler2D ${n}Depth;
${r?``:`uniform sampler2D ${n}Slide;`}
uniform vec2 ${n}Fit;
uniform vec4 ${n}Frame;
uniform vec2 ${n}Texel;
uniform float ${n}Power;
uniform vec4 ${n}Optics;
uniform float ${n}LowQuality;
uniform float ${n}MirrorActive;
uniform vec3 ${n}MirrorCenter;
uniform vec3 ${n}MirrorNormal;
uniform vec3 ${n}MirrorRight;
uniform vec3 ${n}MirrorUp;
uniform vec3 ${n}PrismCenter;
uniform vec3 ${n}PrismNormal;
uniform vec3 ${n}PrismAxis;
uniform vec3 ${n}PrismParams;

float ${n}MirrorMask(vec3 world) {
  if (${n}MirrorActive < 0.5) return 1.0;
  vec3 ray = world - ${n}Position;
  float denom = dot(${n}MirrorNormal, ray);
  if (denom <= 1e-5) return 0.0;
  float tm = dot(${n}MirrorNormal, ${n}MirrorCenter - ${n}Position) / denom;
  if (tm <= 0.0 || tm >= 1.0) return 0.0;
  vec3 xmRel = ray * tm + (${n}Position - ${n}MirrorCenter);
  float mu = dot(xmRel, ${n}MirrorRight);
  float mv = dot(xmRel, ${n}MirrorUp);
  if (abs(mu) > 1.0 || abs(mv) > 1.0) return 0.0;
  float mask = smoothstep(1.0, 0.96, max(abs(mu), abs(mv)));
  ${a}
  return mask;
}

bool ${n}EvalPrism(vec3 world, out vec2 dispUvDir, out float dispSpread) {
  dispUvDir = vec2(0.0);
  dispSpread = 0.0;
  float radius = ${n}PrismParams.x;
  if (radius <= 0.001) return false;
  vec3 ray = world - ${n}Position;
  float denom = dot(${n}PrismNormal, ray);
  if (abs(denom) < 1e-5) return false;
  float tp = dot(${n}PrismNormal, ${n}PrismCenter - ${n}Position) / denom;
  if (tp <= 0.02 || tp >= 0.995) return false;
  vec3 hitRel = ${n}Position + ray * tp - ${n}PrismCenter;
  float radial = length(hitRel);
  if (radial > radius) return false;
  float edgeFade = smoothstep(radius, radius * 0.72, radial);
  float distAfter = (1.0 - tp) * length(ray);
  vec4 c0 = ${n}Clip * vec4(world, 1.0);
  vec4 c1 = ${n}Clip * vec4(world + ${n}PrismAxis * 0.25, 1.0);
  vec2 dNdc = (c1.xy / max(c1.w, 0.05) - c0.xy / max(c0.w, 0.05)) * 0.5;
  float dLen = length(dNdc);
  dispUvDir = (dLen > 1e-5 ? dNdc / dLen : vec2(1.0, 0.0)) / max(${n}Fit, vec2(0.1));
  if (${n}MirrorActive > 0.5) dispUvDir.x = -dispUvDir.x;
  dispSpread = clamp(distAfter * 0.028 * ${n}PrismParams.y, 0.004, 0.14) * edgeFade;
  return dispSpread > 0.0005;
}
`}}function xt(e,t){let n=e.id,{slideSampler:r,glsl:i}=bt(e,t);return`
${yt}
${i}
vec3 ${n}VolSample(vec3 world, out float visibility) {
  visibility = 0.0;
  if (${n}Power <= 0.001) return vec3(0.0);
  vec4 clip = ${n}Clip * vec4(world, 1.0);
  if (clip.w <= 0.0) return vec3(0.0);
  vec3 q = clip.xyz / clip.w * 0.5 + 0.5;
  if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return vec3(0.0);

  float mMask = ${n}MirrorMask(world);
  if (mMask <= 0.001) return vec3(0.0);

  vec2 qImg = vec2(mix(q.x, 1.0 - q.x, ${n}MirrorActive), q.y);
  vec2 uv = (qImg - 0.5) / ${n}Fit + 0.5;

  vec2 prismDir;
  float prismSpread;
  bool inPrism = ${n}EvalPrism(world, prismDir, prismSpread);
  float margin = inPrism ? prismSpread : 0.0;
  if (any(lessThan(uv, vec2(-margin))) || any(greaterThan(uv, vec2(1.0 + margin)))) return vec3(0.0);

  // Metric 1/w^2 bias via world-space offset toward lens
  vec3 lDir = normalize(${n}Position - world);
  vec4 sClip = ${n}Clip * vec4(world + lDir * (0.006 + 0.0014 * clip.w), 1.0);
  vec3 sq = sClip.xyz / max(sClip.w, 1e-4) * 0.5 + 0.5;
  float zDepth = textureLod(${n}Depth, clamp(sq.xy, vec2(0.0), vec2(1.0)), 0.0).r;
  visibility = step(sq.z - 0.000002, zDepth) * mMask;
  if (visibility <= 0.001) return vec3(0.0);

  float coc = ${n}Optics.y * abs(clip.w - ${n}Optics.x) / max(clip.w * ${n}Optics.x, 0.25);
  float mip = clamp(1.35 + coc * 38.0, 1.0, 5.5);

  if (inPrism) {
    vec3 specSum = vec3(0.0);
    for (int b = 0; b < 5; b++) {
      float shift = (float(b) - 2.0) * 0.5 * prismSpread;
      vec2 bUv = uv + prismDir * shift;
      if (all(greaterThanEqual(bUv, vec2(0.0))) && all(lessThanEqual(bUv, vec2(1.0)))) {
        specSum += textureLod(${r}, bUv, mip).rgb * slideSpectralBand(b) * 1.32;
      }
    }
    return specSum * visibility;
  }

  float edge = smoothstep(0.0, 0.015, min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)));
  return textureLod(${r}, clamp(uv, vec2(0.0), vec2(1.0)), mip).rgb * (visibility * edge);
}
`}function St(e,t){let n=e.id,{slideSampler:r,glsl:i}=bt(e,t);return`
${yt}
${i}
uniform vec3 ${n}BouncePos[4];
uniform vec3 ${n}BounceNorm[4];
uniform float ${n}BounceRad[4];
uniform float ${n}BounceGain;

vec3 ${n}SampleSurface(vec3 world, vec3 normalWorld, out float visibility) {
  visibility = 0.0;
  if (${n}Power <= 0.001) return vec3(0.0);
  vec4 clip = ${n}Clip * vec4(world, 1.0);
  if (clip.w <= 0.0) return vec3(0.0);
  vec3 q = clip.xyz / clip.w * 0.5 + 0.5;
  if (any(lessThan(q, vec3(0.0))) || any(greaterThan(q, vec3(1.0)))) return vec3(0.0);

  float mMask = ${n}MirrorMask(world);
  if (mMask <= 0.001) return vec3(0.0);

  vec2 qImg = vec2(mix(q.x, 1.0 - q.x, ${n}MirrorActive), q.y);
  vec2 uv = (qImg - 0.5) / ${n}Fit + 0.5;

  vec2 prismDir;
  float prismSpread;
  bool inPrism = ${n}EvalPrism(world, prismDir, prismSpread);
  float margin = inPrism ? prismSpread : 0.015;
  if (any(lessThan(uv, vec2(-margin))) || any(greaterThan(uv, vec2(1.0 + margin)))) return vec3(0.0);

  // Metric 1/w^2 + slope-scaled normal shadow bias (keeps video UV 100% unshifted)
  vec3 toLight = ${n}Position - world;
  float dist = length(toLight);
  vec3 lDir = toLight / max(dist, 1e-4);
  float cosNL = clamp(dot(normalWorld, lDir), 0.0, 1.0);
  float sinNL = sqrt(max(0.0, 1.0 - cosNL * cosNL));
  vec3 shadowPos = world
    + normalWorld * (0.0024 * sinNL * clamp(clip.w * 0.32, 0.25, 2.8))
    + lDir * (0.0042 + 0.0011 * clip.w);
  vec4 sClip = ${n}Clip * vec4(shadowPos, 1.0);
  vec3 sq = sClip.xyz / max(sClip.w, 1e-4) * 0.5 + 0.5;

  if (${n}LowQuality > 0.5) {
    float z = textureLod(${n}Depth, clamp(sq.xy, vec2(0.0), vec2(1.0)), 0.0).r;
    visibility = step(sq.z - 0.000002, z);
  } else {
    float rot = slideIgn(gl_FragCoord.xy) * 6.2831853;
    float s = sin(rot);
    float c = cos(rot);
    mat2 rMat = mat2(c, -s, s, c);
    vec2 filterRad = ${n}Texel * 1.45;
    float shadowAcc = 0.0;
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / 8.0);
      float a = fi * 2.3999632;
      vec2 offset = (rMat * vec2(cos(a), sin(a))) * (r * filterRad);
      float z = textureLod(${n}Depth, clamp(sq.xy + offset, vec2(0.0), vec2(1.0)), 0.0).r;
      shadowAcc += step(sq.z - 0.000002, z);
    }
    visibility = shadowAcc * 0.125;
  }

  visibility *= mMask;
  if (visibility <= 0.001) return vec3(0.0);

  float focusDist = ${n}Optics.x;
  float aperture = ${n}Optics.y;
  float dispersion = ${n}Optics.z;
  float halationAmt = ${n}Optics.w;

  float cocSigned = aperture * (clip.w - focusDist) / max(clip.w * focusDist, 0.25);
  float coc = min(abs(cocSigned), 0.045);
  float lod = clamp(log2(max(1.0, coc * 512.0 * 0.42)), 0.0, 6.5);

  if (inPrism) {
    vec3 prismColor = vec3(0.0);
    for (int b = 0; b < 5; b++) {
      float shift = (float(b) - 2.0) * 0.5 * prismSpread;
      vec2 bUv = uv + prismDir * shift;
      float bEdge = smoothstep(0.0, 0.012, min(min(bUv.x, bUv.y), min(1.0 - bUv.x, 1.0 - bUv.y)));
      if (bEdge > 0.001) {
        prismColor += textureLod(${r}, clamp(bUv, vec2(0.0), vec2(1.0)), lod).rgb
          * slideSpectralBand(b) * (1.28 * bEdge);
      }
    }
    return prismColor * visibility;
  }

  float edge = smoothstep(0.0, 0.012, min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)));
  if (edge <= 0.001) return vec3(0.0);

  vec2 radial = uv - 0.5;
  float r2 = dot(radial, radial);
  vec2 caShift = radial * dispersion * (0.018 * r2 + 0.28 * coc);

  vec3 film;
  if (${n}LowQuality > 0.5 || (coc < 0.0009 && dispersion < 0.012)) {
    film = textureLod(${r}, clamp(uv, vec2(0.0), vec2(1.0)), lod).rgb;
  } else if (coc < 0.0012) {
    film.r = textureLod(${r}, clamp(uv + caShift, vec2(0.0), vec2(1.0)), lod).r;
    film.g = textureLod(${r}, clamp(uv, vec2(0.0), vec2(1.0)), lod).g;
    film.b = textureLod(${r}, clamp(uv - caShift, vec2(0.0), vec2(1.0)), lod).b;
  } else {
    // 8-tap Golden-Angle Vogel bokeh disc with axial + lateral chromatic dispersion
    float cocR = min(abs(aperture * (clip.w - focusDist * (1.0 + 0.035 * dispersion)) / max(clip.w * focusDist, 0.25)), 0.048);
    float cocB = min(abs(aperture * (clip.w - focusDist * (1.0 - 0.035 * dispersion)) / max(clip.w * focusDist, 0.25)), 0.048);
    vec2 aspectScale = vec2(9.0 / 16.0, 1.0);
    vec3 acc = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float rad = sqrt((fi + 0.5) / 8.0);
      float ang = fi * 2.3999632;
      vec2 unitDisc = vec2(cos(ang), sin(ang)) * rad * aspectScale;
      acc.r += textureLod(${r}, clamp(uv + unitDisc * cocR + caShift, vec2(0.0), vec2(1.0)), lod).r;
      acc.g += textureLod(${r}, clamp(uv + unitDisc * coc, vec2(0.0), vec2(1.0)), lod).g;
      acc.b += textureLod(${r}, clamp(uv + unitDisc * cocB - caShift, vec2(0.0), vec2(1.0)), lod).b;
    }
    film = acc * 0.125;
  }

  // Single-tap Mip LOD 3.4 35mm vermilion in-gate film halation
  if (halationAmt > 0.001 && ${n}LowQuality < 0.5) {
    vec3 haloMip = textureLod(${r}, clamp(uv, vec2(0.0), vec2(1.0)), 3.4).rgb;
    float haloLuma = dot(haloMip, vec3(0.2126, 0.7152, 0.0722));
    film += haloMip * smoothstep(0.45, 1.05, haloLuma) * vec3(1.0, 0.28, 0.08) * halationAmt;
  }

  return film * (visibility * edge);
}

vec3 ${n}Sample(vec3 world, out float visibility) {
  return ${n}SampleSurface(world, vec3(0.0, 1.0, 0.0), visibility);
}

vec3 ${n}SampleBounceGI(vec3 world, vec3 normalWorld) {
  if (${n}BounceGain <= 0.001 || ${n}LowQuality > 0.5) return vec3(0.0);
  vec3 gi = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    vec3 toVpl = ${n}BouncePos[k] - world;
    float rad = ${n}BounceRad[k];
    float d2 = dot(toVpl, toVpl) + rad * rad;
    vec3 lDir = toVpl * inversesqrt(d2);
    // Hemispherical cosine emission only into front space of hit surface
    float emitCos = max(0.0, dot(${n}BounceNorm[k], -lDir));
    float recvCos = max(0.0, dot(normalWorld, lDir));
    if (emitCos * recvCos > 0.0001) {
      vec2 qUv = vec2((k == 1 || k == 3) ? 0.725 : 0.275, (k >= 2) ? 0.725 : 0.275);
      vec3 quadRgb = textureLod(${r}, qUv, 7.0).rgb;
      float window = clamp(1.0 - d2 / 260.0, 0.0, 1.0);
      gi += quadRgb * (emitCos * recvCos * window * window / d2);
    }
  }
  return gi * ${n}BounceGain;
}
`}function Ct(e,t){let n=new Set(t.map(e=>e.id));return e.onBeforeCompile=e=>{for(let n of t)Object.assign(e.uniforms,n.uniforms);let r=`#include <lights_fragment_end>`;if(!e.fragmentShader.includes(r))throw Error(`Projection shader integration needs updating for this Three.js release.`);e.vertexShader=`varying vec3 slideWorldPosition;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      {
        vec4 slideLocalPosition = vec4(transformed, 1.0);
        #ifdef USE_BATCHING
          slideLocalPosition = batchingMatrix * slideLocalPosition;
        #endif
        #ifdef USE_INSTANCING
          slideLocalPosition = instanceMatrix * slideLocalPosition;
        #endif
        slideWorldPosition = (modelMatrix * slideLocalPosition).xyz;
      }`),e.fragmentShader=`varying vec3 slideWorldPosition;\n${et}\n${t.map(e=>St(e,n)).join(`
`)}\n`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace(r,`#include <lights_fragment_end>
{
          #if !( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
            float slideEssMs = max(material.dfg.x + material.dfg.y, 0.001);
            material.multiScatteringCompensation = 1.0 + material.specularColorBlended * (1.0 / slideEssMs - 1.0);
          #endif
          vec3 slideNormalWorld = inverseTransformDirection(geometryNormal, viewMatrix);
          vec3 slideBounceTotal = vec3(0.0);
          ${t.map(e=>{let t=e.id;return`{
                vec3 toProj = ${t}Position - slideWorldPosition;
                float distSq = dot(toProj, toProj);
                vec3 dirWorld = toProj * inversesqrt(max(distSq, 1e-6));
                if (dot(slideNormalWorld, dirWorld) > 0.0 && ${t}Power > 0.001) {
                  float visibility;
                  vec3 film = ${t}SampleSurface(slideWorldPosition, slideNormalWorld, visibility);
                  if (visibility > 0.001) {
                    IncidentLight projIncident;
                    projIncident.direction = transformDirection(dirWorld, viewMatrix);
                    // Optical gain calibrated for the sealed concrete and indirect skylight.
                    projIncident.color = film * (${t}Power * 102.0 / max(distSq, 1.0));
                    projIncident.visible = true;
                    RE_Direct_Physical(
                      projIncident,
                      geometryPosition,
                      geometryNormal,
                      geometryViewDir,
                      geometryClearcoatNormal,
                      material,
                      reflectedLight
                    );
                  }
                }
                slideBounceTotal += ${t}SampleBounceGI(slideWorldPosition, slideNormalWorld);
              }`}).join(`
`)}
          if (dot(slideBounceTotal, vec3(1.0)) > 0.0001) {
            RE_IndirectDiffuse_Physical(
              slideBounceTotal,
              geometryPosition,
              geometryNormal,
              geometryViewDir,
              geometryClearcoatNormal,
              material,
              reflectedLight
            );
          }
        }`)},e.customProgramCacheKey=()=>`slide-projection-v2-${t.map(e=>`${e.id}:${e.parentLight?.id??``}`).join(`-`)}`,e}var wt=class{scene;camera;lights;roomLighting;renderer;target;volumetricPass;postPass;dust;dustScene=new A;depthMaterial=new l({side:2});cinematic=!0;beam=!0;low=!1;hazeDensity=1;bloomStrength=.38;hazerOrigin=null;physics;reducedMotion=!1;clockTime=0;lastRenderNow=0;constructor(e,t,n){this.scene=e,this.camera=t,this.lights=n,this.renderer=new de({antialias:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(`#101713`),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.3,this.renderer.outputColorSpace=H,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,typeof window<`u`&&window.matchMedia&&(this.reducedMotion=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches);let r=this.renderer.extensions.has(`EXT_color_buffer_float`)||this.renderer.extensions.has(`EXT_color_buffer_half_float`),a=this.renderer.capabilities.maxSamples>=4?4:0;this.target=new xe(1,1,{type:r?W:se,depthBuffer:!0,samples:a}),this.target.depthTexture=new i(1,1,q);for(let e of n)e.slidePass?.configureCapabilities(this.renderer);this.roomLighting=new lt(e,this.renderer,r,n[0]),this.volumetricPass=new ft(this.renderer,t,n),Object.assign(this.volumetricPass.material.uniforms,this.roomLighting.solar),this.postPass=new $e(this.renderer,t),this.dust=new dt(n,3200),this.dust.reducedMotion=this.reducedMotion,this.dustScene.add(this.dust.points);let o=this.renderer.getContext(),s=o.getExtension(`WEBGL_debug_renderer_info`),c=s?String(o.getParameter(s.UNMASKED_RENDERER_WEBGL)):``;/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(c)?this.setLowQuality(!0):this.resize()}resize(){let e=typeof window<`u`?window.innerWidth:1280,t=typeof window<`u`?window.innerHeight:720,n=typeof window<`u`&&window.devicePixelRatio||1,r=Math.min(n,this.low?1:1.5,Math.sqrt(21e5/Math.max(1,e*t)));this.renderer.setPixelRatio(r),this.renderer.setSize(e,t);let i=Math.max(1,Math.round(e*r)),a=Math.max(1,Math.round(t*r));this.target.setSize(i,a),this.roomLighting.resize(i,a,this.low),this.volumetricPass.setSize(i,a),this.postPass.setSize(i,a),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}setLowQuality(e){if(this.low===e)this.resize();else{this.low=e,this.target.depthTexture?.dispose(),this.target.dispose(),this.target.samples=!e&&this.renderer.capabilities.maxSamples>=4?4:0;for(let t of this.lights)t.setResolution(e?t.parentLight?256:512:t.parentLight?512:1024);this.scene.traverse(t=>{t instanceof ve&&t.castShadow&&(t.shadow.mapSize.setScalar(e?512:2048),t.shadow.map?.dispose(),t.shadow.map=null,t.shadow.needsUpdate=!0)}),this.resize()}}render(e){let t=this.renderer,n=e;if(n===void 0){let e=typeof performance<`u`?performance.now():0;n=this.lastRenderNow>0?Math.min((e-this.lastRenderNow)/1e3,.1):0,this.lastRenderNow=e}this.clockTime+=Math.max(0,n);let r=this.scene.background;this.scene.background=null,this.scene.overrideMaterial=this.depthMaterial,t.shadowMap.enabled=!1;for(let e of this.lights)e.update(n,this.physics,this.cinematic,this.low),!e.parentLight&&e.effectivePower>1e-4&&e.renderSlide(t,this.cinematic),e.effectivePower>1e-4&&(t.setRenderTarget(e.depthTarget),t.clear(),t.render(this.scene,e.camera));this.low||this.roomLighting.contacts(t),this.roomLighting.traceSun(t,this.low),this.scene.overrideMaterial=null,this.scene.background=r,t.shadowMap.enabled=!0;let i=this.roomLighting.reflect(t,this.camera,this.low);t.shadowMap.autoUpdate=!i,t.setRenderTarget(this.target),t.clear();try{t.render(this.scene,this.camera)}finally{t.shadowMap.autoUpdate=!0}let a=this.beam&&!this.low&&this.hazeDensity>.001;if(a){let e=this.roomLighting.sun,n=this.dust.points.material.uniforms;n.sunDepth.value=e?.shadow.map?.depthTexture??null,n.sunAmount.value=e?.visible&&n.sunDepth.value?e.intensity:0,e&&n.sunVP.value.copy(e.shadow.matrix),this.dust.reducedMotion=this.reducedMotion,this.dust.update(this.clockTime,Math.min(1.5,this.hazeDensity),t.getPixelRatio(),this.camera.position);let r=t.autoClear;t.autoClear=!1,t.render(this.dustScene,this.camera),t.autoClear=r}a&&this.volumetricPass.render(t,this.target.depthTexture,this.hazeDensity,this.reducedMotion?0:this.clockTime,this.hazerOrigin,this.roomLighting.sun),this.postPass.render(t,{sceneColor:this.target.texture,sceneDepth:this.target.depthTexture,volumetricTexture:this.volumetricPass.target.texture,beamStrength:+!!a,bloomStrength:this.bloomStrength,cinematic:this.cinematic,lowQuality:this.low,reducedMotion:this.reducedMotion,time:this.clockTime})}dispose(){this.target.depthTexture?.dispose(),this.target.dispose(),this.depthMaterial.dispose(),this.roomLighting.dispose(),this.volumetricPass.dispose(),this.postPass.dispose(),this.dust.dispose(),this.renderer.dispose()}};function Tt(e,t){if(typeof document>`u`)return;let n=document.createElement(`canvas`);n.width=512,n.height=128;let r=n.getContext(`2d`);r.fillStyle=`#1b221e`,r.fillRect(0,0,512,128),r.strokeStyle=`#9aa392`,r.lineWidth=4,r.strokeRect(6,6,500,116),r.fillStyle=`#e2dfd0`,r.font=`bold 38px Arial`,r.fillText(e,22,56),r.fillStyle=`#b4bcab`,r.font=`20px monospace`,r.fillText(t,22,98);let i=new K(n);return i.colorSpace=H,i}var Et=class extends EventTarget{physics;root=new g;trials=[{id:`lux`,code:`LUX-01`,title:`Direct Calibration`,hint:`Aim an unoccluded, focused beam onto the upper-right Lux Photometer.`,charge:0,completed:!1},{id:`umbra`,code:`UMBRA-02`,title:`Silhouette Registration`,hint:`Illuminate the outer frame while casting a prop or avatar shadow inside the center ring.`,charge:0,completed:!1},{id:`relay`,code:`RELAY-03`,title:`Specular Bounce`,hint:`Angle the Studio Mirror inside the beam to bounce light onto the right-wall receiver.`,charge:0,completed:!1},{id:`chroma`,code:`CHROMA-04`,title:`Prism Spectrum`,hint:`Place the Optical Filter Stand in the beam path aimed at the left-wall spectral array.`,charge:0,completed:!1}];activeMaxCharge=0;evalAccumulator=0;lastSatisfied={lux:!1,umbra:!1,relay:!1,chroma:!1};visuals=new Map;materials=[];textures=[];luxSamples=[];umbraOuterSamples=[];umbraInnerSamples=[];relaySamples=[];chromaSamples=[];ray=new e.Ray({x:0,y:0,z:0},{x:0,y:0,z:-1});tmpVec=new z;tmpDir=new z;tmpClip=new O;constructor(e,t,n){super(),this.physics=t,this.root.name=`Optical trial instruments`,e.add(this.root),this.luxSamples.push(new z(3.35,2.55,-6.77));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;this.luxSamples.push(new z(3.35+Math.cos(t)*.16,2.55+Math.sin(t)*.16,-6.77))}for(let e=0;e<12;e++){let t=e/12*Math.PI*2;this.umbraOuterSamples.push(new z(-2.55+Math.cos(t)*.4,1.85+Math.sin(t)*.4,-6.78))}this.umbraInnerSamples.push(new z(-2.55,1.85,-6.78));for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4;this.umbraInnerSamples.push(new z(-2.55+Math.cos(t)*.085,1.85+Math.sin(t)*.085,-6.78))}this.relaySamples.push(new z(6.76,2.15,-3.1));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;this.relaySamples.push(new z(6.76,2.15+Math.sin(t)*.16,-3.1+Math.cos(t)*.16))}this.chromaSamples.push(new z(-6.76,2.1,-2.2));for(let e=0;e<8;e++){let t=e/8*Math.PI*2;this.chromaSamples.push(new z(-6.76,2.1+Math.sin(t)*.16,-2.2+Math.cos(t)*.16))}this.buildWallHardware(n)}get completedCount(){return this.trials.filter(e=>e.completed).length}get allCompleted(){return this.completedCount===this.trials.length}buildWallHardware(e){let t=(t,n=!0)=>{let r=new S(t);return n&&Ct(r,e),this.materials.push(r),r},n=t({color:`#28302b`,roughness:.52,metalness:.68}),i=t({color:`#b89352`,roughness:.3,metalness:.84}),a=(e,a,o,s,c,l)=>{let u=new g;u.position.set(a[0],a[1],a[2]),u.rotation.y=o,this.root.add(u);let d=new r(new j(.26,.28,.045,28),n);d.rotation.x=Math.PI/2,d.receiveShadow=!0,u.add(d);let f=new r(new F(.22,.016,8,36),i);f.position.z=.024,u.add(f);let p=t({color:l,emissive:l,emissiveIntensity:.12,roughness:.25,metalness:.4}),m=new r(new R(.14,28),p);m.position.z=.026,u.add(m);let h=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2+Math.PI/2,n=new S({color:`#343c36`,emissive:`#d6ae72`,emissiveIntensity:.04,roughness:.35});this.materials.push(n),h.push(n);let i=new r(new X(.024,.014,.012),n);i.position.set(Math.cos(t)*.185,Math.sin(t)*.185,.028),i.rotation.z=t,u.add(i)}let _=new S({color:`#3c453e`,emissive:`#d6ae72`,emissiveIntensity:.02,roughness:.45,metalness:.65});this.materials.push(_);let v=new r(new j(.012,.012,2.4,10),_);v.position.set(0,1.45,.008),u.add(v);let y=Tt(s,c);y&&this.textures.push(y);let b=new r(new T(.44,.11),t({map:y??null,roughness:.88}));return b.position.set(0,-.36,.016),u.add(b),this.visuals.set(e,{id:e,leds:h,conduitMat:_,coreMat:p}),u};a(`lux`,[3.35,2.55,-6.8],0,`LUX-01`,`DIRECT PHOTOMETER`,`#4a5d52`);let o=new g;o.position.set(-2.55,1.85,-6.81),this.root.add(o);for(let e of[-1,1])for(let t of[-1,1]){let i=new r(new X(.22,.024,.016),n);i.position.set(e*.36,t*.46,.01),o.add(i);let a=new r(new X(.024,.22,.016),n);a.position.set(e*.46,t*.36,.01),o.add(a)}let s=new S({color:`#7a8874`,emissive:`#c8d69b`,emissiveIntensity:.14,roughness:.5});this.materials.push(s);let c=new r(new F(.16,.009,8,40),s);c.position.z=.012,o.add(c);let l=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new S({color:`#343c36`,emissive:`#d6ae72`,emissiveIntensity:.04});this.materials.push(n),l.push(n);let i=new r(new N(.014,10,8),n);i.position.set(Math.cos(t)*.41,Math.sin(t)*.41,.016),o.add(i)}let u=new S({color:`#3c453e`,emissive:`#d6ae72`,emissiveIntensity:.02,roughness:.45,metalness:.65});this.materials.push(u);let d=new r(new j(.012,.012,3.1,10),u);d.position.set(0,2.02,.008),o.add(d);let f=Tt(`UMBRA-02`,`SHADOW SILHOUETTE`);f&&this.textures.push(f);let p=new r(new T(.46,.115),t({map:f??null,roughness:.88}));p.position.set(0,-.58,.014),o.add(p),this.visuals.set(`umbra`,{id:`umbra`,leds:l,conduitMat:u,coreMat:s}),a(`relay`,[6.8,2.15,-3.1],-Math.PI/2,`RELAY-03`,`SPECULAR BOUNCE`,`#4f6369`);let m=new r(new X(.38,.68,.04),n);m.position.set(6.63,2.15,-2.62),m.rotation.y=.28,m.castShadow=m.receiveShadow=!0,m.layers.enable(1),this.root.add(m),this.physics.fixedBox(new z(6.63,2.15,-2.62),new z(.19,.34,.025)),a(`chroma`,[-6.8,2.1,-2.2],Math.PI/2,`CHROMA-04`,`PRISM SPECTRUM`,`#68526e`)}rayOccluded(t,n,r){this.tmpDir.subVectors(n,t);let i=this.tmpDir.length();if(i<.08)return{occluded:!1};this.tmpDir.multiplyScalar(1/i),this.ray.origin=t,this.ray.dir=this.tmpDir;let a=this.physics.world.castRay(this.ray,i-.07,!0,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,void 0,void 0,e=>{if(this.physics.invisibleColliders.has(e.handle))return!1;let t=e.parent()?.handle;return!(t!==void 0&&r?.includes(t))});return a?{occluded:!0,blockerHandle:a.collider.parent()?.handle}:{occluded:!1}}samplePrimaryFrustum(e,t,n){if(!e.power||e.media.kind===`youtube`||e.intensity<=0)return{inFrustum:!1,clipW:0,uvx:0,uvy:0};this.tmpVec.subVectors(e.position,t);let r=this.tmpVec.length();if(r<.1||this.tmpVec.dot(n)/r<.12||(this.tmpClip.set(t.x,t.y,t.z,1).applyMatrix4(e.clipFromWorld),this.tmpClip.w<=.02))return{inFrustum:!1,clipW:0,uvx:0,uvy:0};let i=this.tmpClip.x/this.tmpClip.w*.5+.5,a=this.tmpClip.y/this.tmpClip.w*.5+.5,o=this.tmpClip.z/this.tmpClip.w*.5+.5;if(i<0||i>1||a<0||a>1||o<0||o>1)return{inFrustum:!1,clipW:this.tmpClip.w,uvx:0,uvy:0};let s=(i-.5)/e.fit.x+.5,c=(a-.5)/e.fit.y+.5;return s<.01||s>.99||c<.01||c>.99?{inFrustum:!1,clipW:this.tmpClip.w,uvx:s,uvy:c}:{inFrustum:!0,clipW:this.tmpClip.w,uvx:s,uvy:c}}segmentPassesPrism(e,t,n){if(!n||!n.active)return!1;let r=t.clone().sub(e),i=n.normal.dot(r);if(Math.abs(i)<.12)return!1;let a=n.normal.dot(n.center.clone().sub(e))/i;return a<=.02||a>=.98?!1:e.clone().addScaledVector(r,a).distanceTo(n.center)<=n.radius}evaluateSampleReflected(e,t,n,r,i,a){if(!t||!e.power||e.media.kind===`youtube`)return{hit:!1,chromatic:!1};let o=e.position,s=o.clone().sub(t.center).dot(t.normal),c=n.clone().sub(t.center).dot(t.normal);if(s<=.05||c<=.05)return{hit:!1,chromatic:!1};let l=o.clone().addScaledVector(t.normal,-2*s),u=n.clone().sub(l),d=t.normal.dot(u);if(Math.abs(d)<1e-5)return{hit:!1,chromatic:!1};let f=t.normal.dot(t.center.clone().sub(l))/d;if(f<=.01||f>=.99)return{hit:!1,chromatic:!1};let p=l.clone().addScaledVector(u,f),m=p.clone().sub(t.center);if(Math.abs(m.dot(t.right))>t.halfWidth||Math.abs(m.dot(t.up))>t.halfHeight||p.clone().sub(n).normalize().dot(r)<.12||!this.samplePrimaryFrustum(e,p,t.normal).inFrustum)return{hit:!1,chromatic:!1};let h=[t.bodyHandle];return i!==void 0&&h.push(i),a&&h.push(a.bodyHandle),this.rayOccluded(o,p,h).occluded||this.rayOccluded(p,n,h).occluded?{hit:!1,chromatic:!1}:{hit:!0,chromatic:this.segmentPassesPrism(o,p,a)||this.segmentPassesPrism(p,n,a)}}evaluateConditions(e,t,n,r){let i=new z(0,0,1),a=new z(-1,0,0),o=new z(1,0,0),s=[];r!==void 0&&s.push(r),n&&s.push(n.bodyHandle);let c=0,l=e.focusDistance;for(let t of this.luxSamples){let n=this.samplePrimaryFrustum(e,t,i);n.inFrustum&&(n.uvx<.08||n.uvx>.92||n.uvy<.08||n.uvy>.92||typeof l==`number`&&Math.abs(n.clipW-l)>4.6||this.rayOccluded(e.position,t,s).occluded||c++)}this.lastSatisfied.lux=c>=7;let u=0;for(let t of this.umbraOuterSamples)this.samplePrimaryFrustum(e,t,i).inFrustum&&!this.rayOccluded(e.position,t,s).occluded&&u++;let d=0;for(let t of this.umbraInnerSamples)this.samplePrimaryFrustum(e,t,i).inFrustum&&this.rayOccluded(e.position,t,r===void 0?void 0:[r]).occluded&&d++;this.lastSatisfied.umbra=u>=7&&d>=3;let f=0;for(let i of this.relaySamples)this.evaluateSampleReflected(e,t,i,a,r,n).hit&&f++;this.lastSatisfied.relay=f>=6;let p=0;for(let i of this.chromaSamples){if(this.samplePrimaryFrustum(e,i,o).inFrustum&&!this.rayOccluded(e.position,i,s).occluded&&this.segmentPassesPrism(e.position,i,n)){p++;continue}let a=this.evaluateSampleReflected(e,t,i,o,r,n);a.hit&&a.chromatic&&p++}this.lastSatisfied.chroma=p>=6}update(e,t,n,r){let i=t[0];if(!i)return;let a=Math.min(Math.max(e,0),.1);if(this.evalAccumulator+=a,this.evalAccumulator>=.05||a===0){this.evalAccumulator=0;let e=r??this.physics.objects.find(e=>e.id===`projector01`)?.body.handle;this.evaluateConditions(i,n?.getMirrorPlane()??null,n?.getPrismVolume()??null,e)}let o=!1,s=0;for(let e of this.trials){let t=Math.round(e.charge*20);e.completed||(this.lastSatisfied[e.id]?(e.charge=Math.min(1,e.charge+a/1.5),s=Math.max(s,e.charge),e.charge>=1&&(e.charge=1,e.completed=!0,o=!0,this.dispatchEvent(new CustomEvent(`trialcomplete`,{detail:{trial:{...e},allCompleted:this.allCompleted}})))):e.charge>0&&(e.charge=Math.max(0,e.charge-a*.65))),Math.round(e.charge*20)!==t&&(o=!0),this.syncVisual(e)}this.activeMaxCharge=s,o&&this.dispatchEvent(new Event(`change`))}syncVisual(e){let t=this.visuals.get(e.id);if(!t)return;let n=e.completed?8:Math.floor(e.charge*8+.05),r=`#c8d69b`,i=`#e6a84c`;for(let a=0;a<t.leds.length;a++){let o=t.leds[a];e.completed?(o.emissive.set(r),o.emissiveIntensity=1.9):a<n?(o.emissive.set(i),o.emissiveIntensity=1.5):(o.emissive.set(i),o.emissiveIntensity=.04)}t.conduitMat.emissive.set(e.completed?r:i),t.conduitMat.emissiveIntensity=e.completed?.85:e.charge*.55+.02,t.coreMat.emissiveIntensity=e.completed?.95:.12+e.charge*.65}stagePreset(e,n,r){n.objects.forEach(e=>this.physics.reset(e)),r&&this.physics.reset(r),e===`prism-mirror`||e===`prism-mirror-lab`||e===`02`?(this.physics.place(n.prismObject,new z(.42,.44,-1.15),new t().setFromEuler(new x(0,-.08,0)),!1),this.physics.place(n.mirrorObject,new z(-.62,.84,-3.25),new t().setFromEuler(new x(-.08,.64,0)),!1)):e===`shadow-trials`||e===`04`?(r&&this.physics.place(r,new z(0,1.34,1.1),new t().setFromEuler(new x(.02,.31,0)),!1),this.physics.place(n.totemObject,new z(-1.35,.43,-3.1),new t().setFromEuler(new x(0,.25,0)),!1)):(e===`calibration`||e===`calibration-studio`||e===`05`)&&r&&this.physics.place(r,new z(0,1.34,1.1),new t().setFromEuler(new x(.04,.52,0)),!1)}resetTrials(){for(let e of this.trials)e.charge=0,e.completed=!1,this.syncVisual(e);this.activeMaxCharge=0,this.dispatchEvent(new Event(`change`))}dispose(){this.root.traverse(e=>{e instanceof r&&e.geometry.dispose()}),this.materials.forEach(e=>e.dispose()),this.textures.forEach(e=>e.dispose()),this.root.removeFromParent()}},Dt=class{physics;camera;canvas;enabled=!0;controls;mode=`move`;onSelection;onRelease;onHover;ray=new me;pointer=new B;plane=new d;localAnchor=new z;grabPoint=new z;distance=0;last=new B;keys=new Set;disposeListeners=[];guideGroup;plumbLine;plumbPositions=new Float32Array(6);floorRing;floorDot;constructor(e,t,n,r){this.physics=e,this.camera=t,this.canvas=n,this.controls=new V(t,n),this.controls.target.set(...Ce.target),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=2.5,this.controls.maxDistance=16,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=1.48,this.controls.minAzimuthAngle=-1.02,this.controls.maxAzimuthAngle=1.02,r&&this.attachScene(r);let i=(e,t,n,r)=>{e.addEventListener(t,n,r),this.disposeListeners.push(()=>e.removeEventListener(t,n,r))};i(n,`pointerdown`,(e=>this.down(e)),{capture:!0}),i(n,`pointermove`,(e=>this.move(e)));let a=()=>{this.enabled&&this.release()};i(n,`pointerup`,a),i(n,`pointercancel`,a),i(n,`lostpointercapture`,a),i(n,`wheel`,(n=>{if(!this.enabled||!e.held)return;n.preventDefault(),n.stopImmediatePropagation();let r=n.deltaY*.004;this.distance=y.clamp(this.distance+r,1.2,14),this.grabPoint.copy(this.ray.ray.origin).addScaledVector(this.ray.ray.direction,this.distance),this.clampGrabPoint(),this.plane.setFromNormalAndCoplanarPoint(t.getWorldDirection(new z),this.grabPoint),this.setTarget()}),{passive:!1,capture:!0}),i(window,`keydown`,(e=>{this.enabled&&!this.editable(e.target)&&(this.keys.add(e.code),e.code===`Escape`&&this.release())})),i(window,`keyup`,(e=>{this.keys.delete(e.code)})),i(window,`blur`,(()=>{this.keys.clear(),this.release()})),this.controls.update()}attachScene(e){if(this.guideGroup)return;let t=new g;t.name=`Manipulation floor guide`,t.visible=!1;let n=new r(new ue(.18,.215,36),new C({color:`#c8d69b`,side:2,transparent:!0,opacity:.42,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.012;let i=new r(new R(.032,20),new C({color:`#e6be82`,side:2,transparent:!0,opacity:.55,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.013;let a=new L;a.setAttribute(`position`,new P(this.plumbPositions,3));let o=new h(a,new _({color:`#c8d69b`,transparent:!0,opacity:.28,depthWrite:!1}));o.frustumCulled=!1,t.add(n,i,o),e.add(t),this.guideGroup=t,this.floorRing=n,this.floorDot=i,this.plumbLine=o}editable(e){return e instanceof HTMLElement&&!!e.closest(`input,textarea,select,button,iframe`)}setRay(e){let t=this.canvas.getBoundingClientRect();this.pointer.set((e.clientX-t.left)/t.width*2-1,-(e.clientY-t.top)/t.height*2+1),this.ray.setFromCamera(this.pointer,this.camera)}clampGrabPoint(){this.grabPoint.x=y.clamp(this.grabPoint.x,-6.6,6.6),this.grabPoint.y=y.clamp(this.grabPoint.y,.15,5.5),this.grabPoint.z=y.clamp(this.grabPoint.z,-6.6,7.6)}pick(){let e=this.ray.intersectObjects(this.physics.objects.filter(e=>e.active).map(e=>e.mesh),!0).find(e=>e.object.userData.physicalId);if(!e)return;let t=this.physics.castRayVisible(this.ray.ray.origin,this.ray.ray.direction,e.distance-.06);if(!(t&&t.bodyHandle===void 0))return e}down(e){if(!this.enabled||e.button!==0)return;this.setRay(e);let t=this.pick();if(!t)return;e.preventDefault(),e.stopImmediatePropagation();let n=this.physics.objects.find(e=>e.id===t.object.userData.physicalId);this.physics.hold(n),this.onSelection?.(n),this.controls.enabled=!1,this.grabPoint.copy(t.point),this.clampGrabPoint(),this.distance=t.distance,this.localAnchor.copy(t.point).sub(n.mesh.position).applyQuaternion(n.mesh.quaternion.clone().invert()),this.plane.setFromNormalAndCoplanarPoint(this.camera.getWorldDirection(new z),this.grabPoint),this.last.set(e.clientX,e.clientY),this.canvas.setPointerCapture(e.pointerId),this.canvas.classList.add(`grabbing`)}move(e){if(!this.enabled)return;if(this.setRay(e),!this.physics.held){let e=this.pick();this.canvas.classList.toggle(`can-grab`,!!e),this.onHover?.(e?this.physics.objects.find(t=>t.id===e.object.userData.physicalId).name:``);return}let n=e.shiftKey?.25:1;if(this.mode===`rotate`||this.keys.has(`KeyR`)){let r=(e.clientX-this.last.x)*.007*n,i=(e.clientY-this.last.y)*.007*n,a=new t().setFromAxisAngle(new z(0,1,0),r),o=new t().setFromAxisAngle(new z(1,0,0),i);this.physics.targetRotation.premultiply(a).multiply(o).normalize()}else{let e=this.ray.ray.intersectPlane(this.plane,new z);e&&(this.grabPoint.lerp(e,n),this.clampGrabPoint())}this.last.set(e.clientX,e.clientY),this.setTarget()}setTarget(){this.physics.target.copy(this.grabPoint).sub(this.localAnchor.clone().applyQuaternion(this.physics.targetRotation)),this.physics.target.x=y.clamp(this.physics.target.x,-6.4,6.4),this.physics.target.y=y.clamp(this.physics.target.y,.25,5.2),this.physics.target.z=y.clamp(this.physics.target.z,-6.3,7)}release(){let e=this.physics.held;this.physics.release(),e&&this.onRelease?.(e),this.controls.enabled=this.enabled,this.canvas.classList.remove(`grabbing`),this.guideGroup&&(this.guideGroup.visible=!1)}update(e){if(!this.enabled){this.guideGroup&&(this.guideGroup.visible=!1);return}this.controls.update();let n=this.physics.held;if(n){let r=(Number(this.keys.has(`KeyQ`))-Number(this.keys.has(`KeyE`)))*e*1.3;if(r&&(this.physics.targetRotation.multiply(new t().setFromAxisAngle(new z(0,0,-1),r)).normalize(),this.setTarget()),this.guideGroup&&this.floorRing&&this.floorDot&&this.plumbLine){let e=n.mesh.position;this.guideGroup.visible=!0;let t=this.physics.castRayVisible(e,new z(0,-1,0),Math.max(.1,e.y+.1),n.body),r=t?e.y-t.toi+.012:.012;this.floorRing.position.set(e.x,r,e.z),this.floorDot.position.set(e.x,r+.001,e.z);let i=y.clamp(Math.max(n.half.x,n.half.z)/.22,.75,2.2);this.floorRing.scale.setScalar(i),this.plumbPositions.set([e.x,e.y,e.z,e.x,r,e.z]),this.plumbLine.geometry.attributes.position.needsUpdate=!0}}else this.guideGroup&&(this.guideGroup.visible=!1)}setEnabled(e){this.enabled=e,this.keys.clear(),this.release(),this.controls.enabled=e,this.canvas.classList.remove(`can-grab`),this.guideGroup&&(this.guideGroup.visible=!1)}dispose(){this.release(),this.controls.dispose(),this.disposeListeners.forEach(e=>e()),this.guideGroup&&(this.guideGroup.removeFromParent(),[this.floorRing,this.floorDot,this.plumbLine].forEach(e=>{e&&(e.geometry.dispose(),e.material.dispose())}))}},Ot=[{code:`SLIDE 01 // ATRIUM`,title:`Brutalist Sunbeams`},{code:`SLIDE 02 // SPECTRUM`,title:`Spectral Dispersion Slit`},{code:`SLIDE 03 // CORONA`,title:`Total Eclipse Corona`},{code:`SLIDE 04 // TOPO`,title:`Topographic Isolines`},{code:`SLIDE 05 // FLORA`,title:`Botanical Cyanotype`},{code:`SLIDE 06 // SECTOR 04`,title:`Containment Graphic`},{code:`SLIDE 07 // VITRAIL`,title:`Cathedral Rose`},{code:`SLIDE 08 // LEITZ STAR`,title:`Optical Focus Target`}],kt={carousel:`35mm Archival Carousel`,caustics:`Abyssal Caustics`,kinetic:`Chromatic Blades`,theatre:`Shadow Stage`,monolith:`Astral Monolith`},At=class{width=1280;height=720;canvas;ctx;texture;activeId=`carousel`;carouselIndex=0;time=0;shutter=0;pendingSlideIndex=null;dirty=!0;constructor(){if(typeof document<`u`)this.canvas=document.createElement(`canvas`),this.canvas.width=this.width,this.canvas.height=this.height,this.ctx=this.canvas.getContext(`2d`),this.texture=new K(this.canvas);else{let e=new Uint8Array(4);this.texture=new b(e,1,1)}this.texture.colorSpace=``,this.texture.minFilter=s,this.texture.magFilter=s,this.renderCurrent()}get targetCarouselIndex(){return this.pendingSlideIndex??this.carouselIndex}get label(){return this.activeId===`carousel`?`35mm Carousel · ${String(this.targetCarouselIndex+1).padStart(2,`0`)}`:kt[this.activeId]}get status(){return this.activeId===`carousel`?Ot[this.targetCarouselIndex].title:`Generative reel`}select(e,t){this.activeId=e,typeof t==`number`&&(this.carouselIndex=(t%Ot.length+Ot.length)%Ot.length),this.pendingSlideIndex=null,this.shutter=0,this.dirty=!0,this.renderCurrent()}stepCarousel(e){let t=Ot.length,n=(((this.pendingSlideIndex??this.carouselIndex)+e)%t+t)%t;this.pendingSlideIndex=n,this.shutter=.001,this.ctx||(this.carouselIndex=n,this.pendingSlideIndex=null,this.shutter=0),this.dirty=!0}setCarouselSlide(e){let t=Ot.length;this.carouselIndex=(e%t+t)%t,this.pendingSlideIndex=null,this.shutter=0,this.dirty=!0,this.renderCurrent()}update(e=1/60){if(this.time+=Math.min(Math.max(e,0),.1),this.shutter>0){let t=this.shutter;this.shutter+=Math.max(e,1/60)/.22,t<.5&&this.shutter>=.5&&this.pendingSlideIndex!==null&&(this.carouselIndex=this.pendingSlideIndex,this.pendingSlideIndex=null),this.shutter>=1&&(this.shutter=0),this.dirty=!0}this.activeId!==`carousel`&&(this.dirty=!0),this.dirty&&=(this.renderCurrent(),!1)}renderCurrent(){let e=this.ctx;if(!e)return;let t=this.width,n=this.height;switch(e.save(),this.activeId){case`carousel`:this.drawCarouselSlide(e,t,n,this.carouselIndex);break;case`caustics`:this.drawCaustics(e,t,n,this.time);break;case`kinetic`:this.drawKinetic(e,t,n,this.time);break;case`theatre`:this.drawTheatre(e,t,n,this.time);break;case`monolith`:this.drawMonolith(e,t,n,this.time)}if(this.shutter>0){let r=Math.sin(Math.min(1,this.shutter)*Math.PI),i=t*.54*r;e.fillStyle=`#040505`,e.fillRect(0,0,i,n),e.fillRect(t-i,0,i,n)}e.restore(),this.texture.needsUpdate=!0}drawSlideGate(e,t,n,r,i){e.strokeStyle=`rgba(232, 228, 214, 0.42)`,e.lineWidth=2,e.strokeRect(30,26,t-60,n-52),e.fillStyle=`rgba(236, 232, 220, 0.78)`,e.font=`bold 16px monospace`,e.textAlign=`left`,e.fillText(r,48,54),e.textAlign=`right`,e.font=`14px monospace`,e.fillText(`KODACHROME ARCHIVE · ${i.toUpperCase()}`,t-48,n-42),e.textAlign=`left`}drawCarouselSlide(e,t,n,r){let i=Ot[r];if(e.fillStyle=`#070909`,e.fillRect(0,0,t,n),r===0){let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#121b22`),r.addColorStop(.6,`#1f2b2e`),r.addColorStop(1,`#0c1012`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let t=0;t<5;t++){let r=e.createLinearGradient(180+t*170,0,520+t*190,n);r.addColorStop(0,`rgba(255, 214, 138, 0.88)`),r.addColorStop(.55,`rgba(235, 162, 78, 0.42)`),r.addColorStop(1,`rgba(214, 120, 48, 0.04)`),e.fillStyle=r,e.beginPath(),e.moveTo(150+t*175,0),e.lineTo(255+t*175,0),e.lineTo(640+t*185,n),e.lineTo(470+t*185,n),e.closePath(),e.fill()}e.fillStyle=`#0d1214`;for(let t=0;t<6;t++)e.fillRect(90+t*215,110+t%2*50,74,n-110);e.fillRect(0,0,t,95)}else if(r===1)e.fillStyle=`#000000`,e.fillRect(0,0,t,n),[[`#ff2a1f`,-190],[`#ff8c1a`,-125],[`#ffe033`,-60],[`#2ee66b`,5],[`#1ad9ff`,70],[`#3b66ff`,135],[`#a63bff`,200]].forEach(([r,i])=>{let a=e.createLinearGradient(340,n/2,t-70,n/2+i*1.45);a.addColorStop(0,`#ffffff`),a.addColorStop(.18,r),a.addColorStop(1,r),e.strokeStyle=a,e.lineWidth=34,e.beginPath(),e.moveTo(340,n/2),e.lineTo(t-80,n/2+i*1.4),e.stroke()}),e.strokeStyle=`#ffffff`,e.lineWidth=14,e.beginPath(),e.moveTo(70,n/2+70),e.lineTo(340,n/2),e.stroke(),e.strokeStyle=`#d9e6ec`,e.lineWidth=5,e.beginPath(),e.moveTo(355,n/2-135),e.lineTo(245,n/2+95),e.lineTo(465,n/2+95),e.closePath(),e.stroke();else if(r===2){e.fillStyle=`#020305`,e.fillRect(0,0,t,n);let r=e.createRadialGradient(t/2,n/2,138,t/2,n/2,340);r.addColorStop(0,`#fff7e2`),r.addColorStop(.14,`#f5b962`),r.addColorStop(.42,`#8b4520`),r.addColorStop(1,`rgba(5, 8, 14, 0)`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<36;r++){let i=r/36*Math.PI*2,a=185+r%3*58;e.strokeStyle=`rgba(255, 232, 188, 0.35)`,e.lineWidth=2.5,e.beginPath(),e.moveTo(t/2+Math.cos(i)*140,n/2+Math.sin(i)*140),e.lineTo(t/2+Math.cos(i)*a,n/2+Math.sin(i)*a),e.stroke()}e.fillStyle=`#010102`,e.beginPath(),e.arc(t/2,n/2,142,0,Math.PI*2),e.fill()}else if(r===3){e.fillStyle=`#0d1417`,e.fillRect(0,0,t,n);for(let r=1;r<=18;r++){e.strokeStyle=r%5==0?`#f06449`:r%2==0?`#5ce1e6`:`#d8e2dc`,e.lineWidth=r%5==0?3.5:1.8,e.beginPath();for(let i=0;i<=Math.PI*2+.05;i+=.06){let a=r*26+Math.sin(i*3+r*.35)*28+Math.cos(i*5-r*.2)*16,o=t*.5+Math.cos(i)*a*1.35,s=n*.5+Math.sin(i)*a*.82;i===0?e.moveTo(o,s):e.lineTo(o,s)}e.stroke()}}else if(r===4){let r=e.createRadialGradient(t/2,n/2,40,t/2,n/2,680);r.addColorStop(0,`#184e77`),r.addColorStop(.65,`#0b3152`),r.addColorStop(1,`#05192d`),e.fillStyle=r,e.fillRect(0,0,t,n),e.save(),e.translate(t/2,n-75),e.strokeStyle=`#eef4ed`,e.lineWidth=5,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(18,-280,-12,-560),e.stroke();for(let t=0;t<15;t++){let n=-65-t*33,r=(1-t/17)*230;for(let i of[-1,1])e.fillStyle=`rgba(236, 246, 242, 0.9)`,e.beginPath(),e.ellipse(i*r*.55,n-12,r*.52,13*(1-t/22),i*-.28,0,Math.PI*2),e.fill()}e.restore()}else if(r===5)e.fillStyle=`#bd2426`,e.fillRect(0,0,t,n),e.fillStyle=`#111315`,e.beginPath(),e.moveTo(t/2,570),e.lineTo(t/2-320,110),e.lineTo(t/2+320,110),e.closePath(),e.fill(),e.strokeStyle=`#ede9df`,e.lineWidth=8,e.strokeRect(86,74,t-172,n-148),e.fillStyle=`#ede9df`,e.textAlign=`center`,e.font=`bold 68px Arial`,e.fillText(`OPTICS CONTAINMENT`,t/2,636),e.textAlign=`left`;else if(r===6){e.fillStyle=`#020203`,e.fillRect(0,0,t,n);let r=[`#e63946`,`#ffb703`,`#2a9d8f`,`#3a86ff`,`#9b5de5`,`#fb8500`];for(let i=3;i>=1;i--){let a=i*102,o=(i-1)*96+22,s=i*8;for(let c=0;c<s;c++){let l=c/s*Math.PI*2+.03,u=(c+1)/s*Math.PI*2-.03;e.fillStyle=r[(c+i)%r.length],e.beginPath(),e.arc(t/2,n/2,a,l,u),e.arc(t/2,n/2,o,u,l,!0),e.closePath(),e.fill()}}e.fillStyle=`#fff3d1`,e.beginPath(),e.arc(t/2,n/2,24,0,Math.PI*2),e.fill()}else{e.fillStyle=`#ebe8dc`,e.fillRect(0,0,t,n),e.strokeStyle=`#1b221e`,e.lineWidth=2;for(let r=80;r<t;r+=80)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();for(let r=80;r<n;r+=80)e.beginPath(),e.moveTo(0,r),e.lineTo(t,r),e.stroke();e.fillStyle=`#141917`;for(let r=0;r<36;r++){let i=r/36*Math.PI*2,a=i+Math.PI/36;e.beginPath(),e.moveTo(t/2,n/2),e.arc(t/2,n/2,240,i,a),e.closePath(),e.fill()}for(let[r,i]of[[180,150],[t-180,150],[180,n-150],[t-180,n-150]])e.lineWidth=3,e.strokeStyle=`#d92828`,e.strokeRect(r-38,i-38,76,76),e.strokeStyle=`#1a9e55`,e.beginPath(),e.arc(r,i,26,0,Math.PI*2),e.stroke(),e.strokeStyle=`#141917`,e.beginPath(),e.moveTo(r-52,i),e.lineTo(r+52,i),e.moveTo(r,i-52),e.lineTo(r,i+52),e.stroke()}r!==7&&this.drawSlideGate(e,t,n,i.code,i.title)}drawCaustics(e,t,n,r){let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,`#041926`),i.addColorStop(.55,`#083344`),i.addColorStop(1,`#03131d`),e.fillStyle=i,e.fillRect(0,0,t,n),e.globalCompositeOperation=`lighter`;for(let i=0;i<3;i++){e.strokeStyle=i===0?`rgba(64, 224, 208, 0.22)`:i===1?`rgba(255, 204, 112, 0.16)`:`rgba(120, 240, 255, 0.18)`,e.lineWidth=7-i*1.5;for(let a=0;a<14;a++){e.beginPath();let o=a/13*n;for(let n=0;n<=t;n+=32){let t=o+Math.sin(n*.008+r*(1.5+i*.4)+a*.7)*38+Math.cos(n*.015-r*1.1+a)*22;n===0?e.moveTo(n,t):e.lineTo(n,t)}e.stroke()}}e.globalCompositeOperation=`source-over`,this.drawSlideGate(e,t,n,`REEL 02 // CAUSTICS`,`Wave Interference Tank`)}drawKinetic(e,t,n,r){e.fillStyle=`#000000`,e.fillRect(0,0,t,n);let i=[`#ff3b30`,`#ffb703`,`#eef4ed`,`#00d2ff`,`#ff598f`];for(let a=0;a<7;a++){let o=(r*.28+a/7)%1*(t+260)-130,s=42+Math.sin(r*2+a)*18;e.fillStyle=i[a%i.length],e.fillRect(o-s/2,54,s,n-108)}e.save(),e.translate(t/2,n/2),e.rotate(r*.45),e.strokeStyle=`#ffffff`,e.lineWidth=12,e.strokeRect(-165,-165,330,330),e.restore(),this.drawSlideGate(e,t,n,`REEL 03 // KINETIC`,`Slit-Scan Light Blades`)}drawTheatre(e,t,n,r){let i=e.createRadialGradient(t/2,n*.48,40,t/2,n*.5,580);i.addColorStop(0,`#fff9eb`),i.addColorStop(.45,`#e8cfa0`),i.addColorStop(.82,`#695238`),i.addColorStop(1,`#120f0c`),e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=`rgba(34, 28, 22, 0.24)`;for(let n=0;n<5;n++){let i=(r*(28+n*9)+n*290)%(t+360)-180,a=155+n%3*85;e.beginPath(),e.ellipse(i,a,130,32,0,0,Math.PI*2),e.fill()}e.fillStyle=`#0d0b0a`,e.fillRect(0,0,74,n),e.fillRect(t-74,0,74,n),e.fillRect(0,n-68,t,68),this.drawSlideGate(e,t,n,`REEL 04 // THEATRE`,`Shadow Puppetry Stage`)}drawMonolith(e,t,n,r){e.fillStyle=`#070608`,e.fillRect(0,0,t,n);let i=e.createRadialGradient(t/2,n*.46,15,t/2,n*.46,420);i.addColorStop(0,`#ffdca8`),i.addColorStop(.32,`#c93b2b`),i.addColorStop(.75,`#2b1318`),i.addColorStop(1,`#070608`),e.fillStyle=i,e.fillRect(0,0,t,n);for(let i=1;i<=5;i++){let a=85+i*48+Math.sin(r*1.8-i)*8;e.strokeStyle=`rgba(248, 222, 178, ${.55-i*.08})`,e.lineWidth=2.5,e.beginPath(),e.arc(t/2,n*.46,a,0,Math.PI*2),e.stroke()}e.fillStyle=`#0a090c`,e.beginPath(),e.moveTo(t/2,n*.78),e.lineTo(t/2-195,n*.2),e.lineTo(t/2+195,n*.2),e.closePath(),e.fill(),this.drawSlideGate(e,t,n,`REEL 06 // SYNCHRONIZED`,`Astral Monolith`)}dispose(){this.texture.dispose()}},jt=`modulepreload`,Mt=function(e){return`/slide-projector/`+e},Nt={},Pt=function(e){return e.pathname.endsWith(`.css`)},Ft=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},It=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Mt(t,n);let r=s(t),i=Pt(r);return Ft(Nt,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:jt,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Lt=[`demo`,`carousel`,`caustics`,`kinetic`,`theatre`,`chart`];function Rt(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=1280,e.height=720;let t=e.getContext(`2d`);t.fillStyle=`#d8dfcc`,t.fillRect(0,0,1280,720),t.strokeStyle=`#28352f`,t.lineWidth=2;for(let e=0;e<1280;e+=80)t.beginPath(),t.moveTo(e,0),t.lineTo(e,720),t.stroke();for(let e=0;e<720;e+=80)t.beginPath(),t.moveTo(0,e),t.lineTo(1280,e),t.stroke();return t.fillStyle=`#d8dfcc`,t.fillRect(330,170,620,350),t.strokeStyle=`#28352f`,t.lineWidth=6,t.beginPath(),t.arc(640,360,244,0,Math.PI*2),t.stroke(),t.textAlign=`center`,t.fillStyle=`#26392d`,t.font=`bold 75px Arial`,t.fillText(`LIGHT STUDY`,640,325),t.font=`26px monospace`,t.fillText(`PROJECTION ROOM 04`,640,380),t.fillText(`↑  THIS SIDE UP`,640,435),[`#ecede4`,`#c5c6b5`,`#949c8d`,`#4e6554`,`#b94c35`,`#dcaa4e`,`#334a55`,`#131e19`].forEach((e,n)=>{t.fillStyle=e,t.fillRect(320+n*80,565,80,70)}),t.fillStyle=`#26392d`,t.textAlign=`left`,t.font=`20px monospace`,t.fillText(`01 / LEFT`,28,38),t.fillText(`03 / LEFT`,28,688),t.textAlign=`right`,t.fillText(`RIGHT / 02`,1252,38),t.fillText(`RIGHT / 04`,1252,688),e}var zt=class extends EventTarget{chart;reels=new At;texture;video;kind=`chart`;activeReelId=`chart`;frame={x:0,y:0,width:1,height:1};label=`Calibration chart`;youtubeId=``;status=`Ready`;muted=!0;volume=.65;previousVolume=.65;trayStepCounter=0;generation=0;cleanup;pendingCleanup;dimensions=``;constructor(){super();let e=Rt();this.chart=e?new K(e):new b(new Uint8Array(4),1,1),this.chart.colorSpace=``,this.texture=this.chart}changed(){this.dispatchEvent(new Event(`change`))}get aspect(){return this.video&&this.video.videoWidth*this.frame.width/(this.video.videoHeight*this.frame.height)||16/9}get playing(){return!!this.video&&!this.video.paused}get slideIndex(){if(this.kind===`canvas`&&this.activeReelId===`carousel`)return this.reels.targetCarouselIndex;let e=Lt.indexOf(this.activeReelId);return e>=0?e:0}get slideCount(){return this.kind===`canvas`&&this.activeReelId===`carousel`?Ot.length:Lt.length}get trayStep(){return this.trayStepCounter}chartSource(){this.generation++,this.pendingCleanup?.(),this.pendingCleanup=void 0,this.release(),this.texture=this.chart,this.kind=`chart`,this.activeReelId=`chart`,this.youtubeId=``,this.frame={x:0,y:0,width:1,height:1},this.label=`Calibration chart`,this.status=`Ready`,this.changed()}async demo(){this.activeReelId=`demo`,await this.loadVideo(`/slide-projector/media/light-study.webm`,`Light study / 01`),this.activeReelId=`demo`}async loadReel(e){if(e===`demo`)this.trayStepCounter++,this.dispatchEvent(new Event(`slidechange`)),await this.demo();else if(e===`chart`)this.trayStepCounter++,this.chartSource(),this.dispatchEvent(new Event(`slidechange`));else{if(![`carousel`,`caustics`,`kinetic`,`theatre`,`monolith`].includes(e))throw Error(`Unknown reel: ${e}`);this.generation++,this.pendingCleanup?.(),this.pendingCleanup=void 0,this.release(),this.reels.select(e),this.texture=this.reels.texture,this.kind=`canvas`,this.activeReelId=e,this.youtubeId=``,this.frame={x:0,y:0,width:1,height:1},this.label=this.reels.label,this.status=this.reels.status,this.trayStepCounter++,this.dispatchEvent(new Event(`slidechange`)),this.changed()}}stepSlide(e){if(this.trayStepCounter+=e,this.kind===`canvas`&&this.activeReelId===`carousel`){this.reels.stepCarousel(e),this.label=this.reels.label,this.status=this.reels.status,this.dispatchEvent(new Event(`slidechange`)),this.changed();return}let t=Lt[((Math.max(0,Lt.indexOf(this.activeReelId))+e)%Lt.length+Lt.length)%Lt.length];this.loadReel(t).catch(()=>{})}async file(e){this.activeReelId=``;let t=URL.createObjectURL(e);await this.loadVideo(t,e.name,()=>URL.revokeObjectURL(t))}async link(e){let t=Ae(e);this.activeReelId=``,t.kind===`youtube`?(this.generation++,this.pendingCleanup?.(),this.pendingCleanup=void 0,this.release(),this.kind=`youtube`,this.youtubeId=t.id,this.texture=this.chart,this.label=`YouTube playback`,this.status=`External player`,this.changed()):await this.loadVideo(t.url,`Linked video`,void 0,t.hls)}async shareDisplay(){if(!navigator.mediaDevices?.getDisplayMedia)throw Error(`Tab sharing needs a supported desktop browser over HTTPS. Try Chrome or Edge.`);let e=++this.generation;this.pendingCleanup?.(),this.pendingCleanup=void 0;let t={video:{displaySurface:`browser`,width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30,max:30}},audio:!1,selfBrowserSurface:`exclude`,monitorTypeSurfaces:`exclude`,surfaceSwitching:`include`},n;try{n=await navigator.mediaDevices.getDisplayMedia(t)}catch(t){if(e!==this.generation)return;let n=t instanceof DOMException?t.name:``;throw Error(n===`NotAllowedError`?`Sharing cancelled or blocked. Choose a tab to project.`:n===`NotReadableError`?`That surface cannot be shared. Try another tab or check system permissions.`:`Tab sharing could not start. Try a desktop browser and choose a video tab.`)}if(e!==this.generation){n.getTracks().forEach(e=>e.stop());return}let r=document.createElement(`video`);r.playsInline=!0,r.muted=!0;let i=!1,a=()=>{},o=()=>{this.video===r?this.chartSource():a()},s=()=>{i||(i=!0,a(),n.getTracks().forEach(e=>{e.removeEventListener(`ended`,o),e.stop()}),r.pause(),r.srcObject=null)};this.pendingCleanup=s;try{let t=n.getVideoTracks()[0];if(!t||t.readyState===`ended`)throw Error(`The shared tab has ended.`);t.addEventListener(`ended`,o);let i=new Promise((e,t)=>{let n=()=>{clearTimeout(s),r.removeEventListener(`loadeddata`,i),r.removeEventListener(`error`,o),a=()=>{}},i=()=>{n(),e()},o=()=>{n(),t(Error(`The shared tab did not provide video.`))},s=window.setTimeout(o,2e4);a=o,r.addEventListener(`loadeddata`,i),r.addEventListener(`error`,o)});if(r.srcObject=n,await Promise.all([i,r.play()]),e!==this.generation){s();return}this.release(),this.pendingCleanup=void 0,this.cleanup=s,this.video=r,this.kind=`capture`,this.activeReelId=``,this.youtubeId=``,this.label=`Shared tab`,this.status=`Live`,this.frame={x:0,y:0,width:1,height:1},this.replaceVideoTexture(),this.changed()}catch(t){if(s(),e!==this.generation)return;throw this.pendingCleanup=void 0,t}}setFrame(e){if(this.kind!==`capture`)return;let{x:t,y:n,width:r,height:i}=e;if(![t,n,r,i].every(Number.isFinite)||t<0||n<0||r<.01||i<.01||t+r>1.00001||n+i>1.00001)throw Error(`Select an area inside the shared picture.`);this.frame={x:t,y:n,width:r,height:i},this.changed()}async loadVideo(e,t,n,r=!1){let i=++this.generation;this.pendingCleanup?.();let a=document.createElement(`video`);a.crossOrigin=`anonymous`,a.playsInline=!0,a.loop=!0,a.preload=`auto`,a.muted=this.muted,a.volume=this.volume;let o,s=!1,c=()=>{},l=()=>{s||(s=!0,c(),a.pause(),o?.destroy(),a.removeAttribute(`src`),a.load(),n?.())};this.pendingCleanup=l,this.status=`Loading video…`,this.changed();try{if(r&&!a.canPlayType(`application/vnd.apple.mpegurl`)){let{default:t}=await It(async()=>{let{default:e}=await import(`./hls-BMtioDMk.js`);return{default:e}},[]);if(i!==this.generation)return;if(!t.isSupported())throw Error(`This browser cannot play this HLS stream.`);o=new t({maxBufferLength:20}),o.loadSource(e),o.attachMedia(a),o.on(t.Events.ERROR,(e,t)=>{t.fatal&&a.dispatchEvent(new Event(`error`))})}else a.src=e;if(await new Promise((e,t)=>{let n=window.setTimeout(()=>{r(),t(Error(`The video did not become ready. Try a local file or another link.`))},2e4),r=()=>{window.clearTimeout(n),a.removeEventListener(`loadeddata`,i),a.removeEventListener(`error`,o),c=()=>{}},i=()=>{r(),e()},o=()=>{r(),t(Error(`This video could not load for projection. The host may block access, or the format may be unsupported.`))};c=()=>{r(),t(Error(`Source loading was cancelled.`))},a.addEventListener(`loadeddata`,i,{once:!0}),a.addEventListener(`error`,o,{once:!0})}),i!==this.generation){l();return}this.release(),this.pendingCleanup=void 0,this.cleanup=l,this.video=a,this.kind=`video`,this.frame={x:0,y:0,width:1,height:1},this.label=t,this.youtubeId=``,this.replaceVideoTexture(),a.addEventListener(`waiting`,()=>{a===this.video&&(this.status=`Buffering…`,this.changed())}),a.addEventListener(`playing`,()=>{a===this.video&&(this.status=`Playing`,this.changed())}),a.addEventListener(`pause`,()=>{a===this.video&&(this.status=`Paused`,this.changed())}),a.addEventListener(`error`,()=>{a===this.video&&(this.status=`Playback error — try another source`,this.changed())});try{await a.play(),this.status=`Playing`}catch{this.status=`Press play to begin`}this.changed()}catch(e){if(l(),i!==this.generation)return;throw this.pendingCleanup=void 0,this.status=e instanceof Error?e.message:`Video could not load.`,this.changed(),e}}replaceVideoTexture(){this.texture!==this.chart&&this.texture!==this.reels.texture&&this.texture.dispose();let e=new _e(this.video);e.colorSpace=``,this.texture=e,this.dimensions=`${this.video.videoWidth}x${this.video.videoHeight}`}update(e=1/60){if(this.video&&(this.kind===`video`||this.kind===`capture`)&&this.dimensions!==`${this.video.videoWidth}x${this.video.videoHeight}`&&this.replaceVideoTexture(),this.kind===`canvas`){let t=this.reels.label;this.reels.update(e),this.activeReelId===`carousel`&&this.label!==this.reels.label&&!this.reels.canvas&&(this.label=t)}}async toggle(){if(this.video&&this.kind===`video`){if(this.video.paused)try{await this.video.play()}catch{this.status=`Playback was blocked. Try loading the video again.`,this.changed()}else this.video.pause()}}setMuted(e){this.muted=e,!e&&this.volume===0&&(this.volume=this.previousVolume>0?this.previousVolume:.65),this.video&&this.kind===`video`&&(this.video.volume=this.volume,this.video.muted=e),this.changed()}setVolume(e){let t=Math.max(0,Math.min(1,e));this.volume=t,t>0&&(this.previousVolume=t),this.muted=t===0,this.video&&this.kind===`video`&&(this.video.volume=t,this.video.muted=this.muted),this.changed()}seek(e){this.kind===`video`&&this.video&&Number.isFinite(this.video.duration)&&(this.video.currentTime=e*this.video.duration)}release(){this.video=void 0,this.cleanup?.(),this.cleanup=void 0,this.texture!==this.chart&&this.texture!==this.reels.texture&&this.texture.dispose(),this.texture=this.chart}dispose(){this.generation++,this.pendingCleanup?.(),this.release(),this.chart.dispose(),this.reels.dispose()}},Bt=class{world=new e.World({x:0,y:-9.81,z:0});objects=[];accumulator=0;beforeStep=new Set;afterStep=new Set;impacts=new Set;onReset=new Set;events=new e.EventQueue(!0);simulationTime=0;velocities=new Map;get interpolationAlpha(){return this.accumulator*60}held;target=new z;targetRotation=new t;sweep=new z;queryRay=new e.Ray({x:0,y:0,z:0},{x:0,y:0,z:-1});queryDir=new z;invisibleColliders=new Set;constructor(){this.world.timestep=1/60}castRayVisible(t,n,r,i,a){this.queryDir.copy(n);let o=this.queryDir.lengthSq();if(o<1e-10||r<=0)return null;this.queryDir.multiplyScalar(1/Math.sqrt(o)),this.queryRay.origin=t,this.queryRay.dir=this.queryDir;let s=this.world.castRayAndGetNormal(this.queryRay,r,!0,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,a,i,e=>!this.invisibleColliders.has(e.handle));return s?{toi:s.timeOfImpact,collider:s.collider,bodyHandle:s.collider.parent()?.handle,normal:new z(s.normal.x,s.normal.y,s.normal.z)}:null}fixedBox(t,n,r=!0){let i=this.world.createCollider(e.ColliderDesc.cuboid(n.x,n.y,n.z).setTranslation(t.x,t.y,t.z).setFriction(.8));return r||this.invisibleColliders.add(i.handle),i}dynamic(t,n,r,i,a=4){let o=this.world.createRigidBody(e.RigidBodyDesc.dynamic().setTranslation(r.position.x,r.position.y,r.position.z).setLinearDamping(.35).setAngularDamping(.8).setCcdEnabled(!0)),s={active:!0,id:t,name:n,mesh:r,body:o,collider:this.world.createCollider(e.ColliderDesc.cuboid(i.x,i.y,i.z).setMass(a).setFriction(.8).setRestitution(.04),o),half:i,home:r.position.clone(),homeRotation:r.quaternion.clone(),previousPosition:r.position.clone(),currentPosition:r.position.clone(),previousRotation:r.quaternion.clone(),currentRotation:r.quaternion.clone(),pieces:[{half:i.clone(),offset:new z}]};return r.userData.physicalId=t,r.traverse(e=>{e.userData.physicalId=t}),this.objects.push(s),s}addCollider(t,n,r){this.world.createCollider(e.ColliderDesc.cuboid(n.x,n.y,n.z).setTranslation(r.x,r.y,r.z).setMass(0).setFriction(.8),t.body),t.pieces.push({half:n,offset:r})}canPlace(t,n,r){return t.pieces.every(i=>!this.world.intersectionWithShape(n.clone().add(i.offset.clone().applyQuaternion(r)),r,new e.Cuboid(i.half.x,i.half.y,i.half.z),void 0,void 0,void 0,t.body))}hold(e){this.release(),this.held=e,this.target.copy(e.currentPosition),this.targetRotation.copy(e.currentRotation),e.body.wakeUp()}release(){if(this.held){let e=this.held.body,t=new z().copy(e.linvel()).clampLength(0,4),n=new z().copy(e.angvel()).clampLength(0,6);e.setLinvel(t,!0),e.setAngvel(n,!0)}this.held=void 0}launch(e,t=16){let n=this.held;if(n)return this.release(),n.body.setLinvel(e.clone().normalize().multiplyScalar(t),!0),n.body.setAngvel({x:.7,y:1.2,z:-.4},!0),n}reset(e){this.held===e&&this.release(),this.onReset.forEach(t=>t(e)),e.active=!0,e.body.setEnabled(!0),e.mesh.visible=!0,this.place(e,e.home,e.homeRotation,!1)}place(e,t,n,r=!0){return r&&!this.canPlace(e,t,n)?!1:(e.body.setTranslation(t,!0),e.body.setRotation(n,!0),e.body.setLinvel({x:0,y:0,z:0},!0),e.body.setAngvel({x:0,y:0,z:0},!0),this.world.propagateModifiedBodyPositionsToColliders(),e.currentPosition.copy(t),e.previousPosition.copy(t),e.currentRotation.copy(n),e.previousRotation.copy(n),e.mesh.position.copy(t),e.mesh.quaternion.copy(n),!0)}update(e){this.accumulator+=Math.min(e,.1);let t=0;for(;this.accumulator>=1/60&&t++<5;)this.objects.forEach(e=>{e.previousPosition.copy(e.currentPosition),e.previousRotation.copy(e.currentRotation)}),this.beforeStep.forEach(e=>e(1/60)),this.held&&this.servo(this.held),this.velocities.clear(),this.world.forEachRigidBody(e=>{e.isEnabled()&&this.velocities.set(e.handle,new z().copy(e.linvel()))}),this.world.step(this.events),this.simulationTime+=1/60,this.events.drainContactForceEvents(e=>{let t=e.collider1(),n=e.collider2(),r=this.world.getCollider(t)?.parent(),i=this.world.getCollider(n)?.parent(),a=new z;r&&a.add(this.velocities.get(r.handle)??new z),i&&a.sub(this.velocities.get(i.handle)??new z);let o={collider1:t,collider2:n,impulse:e.totalForceMagnitude()/60,relativeVelocity:a};this.impacts.forEach(e=>e(o))}),this.accumulator-=1/60,this.objects.forEach(e=>{e.active&&(e.currentPosition.copy(e.body.translation()),e.currentRotation.copy(e.body.rotation()),(e.currentPosition.y<-3||Math.abs(e.currentPosition.x)>15||Math.abs(e.currentPosition.z)>15)&&this.reset(e))}),this.afterStep.forEach(e=>e(1/60));this.accumulator>=1/60&&(this.accumulator%=1/60);let n=this.accumulator*60;this.objects.forEach(e=>{e.active&&(e.mesh.position.lerpVectors(e.previousPosition,e.currentPosition,n),e.mesh.quaternion.slerpQuaternions(e.previousRotation,e.currentRotation,n))})}servo(n){let r=n.body,i=new z().copy(r.translation()),a=this.target.clone();this.sweep.subVectors(a,i);let o=1;for(let a of n.pieces){let n=i.clone().add(a.offset.clone().applyQuaternion(new t().copy(r.rotation()))),s=this.world.castShape(n,r.rotation(),this.sweep,new e.Cuboid(a.half.x,a.half.y,a.half.z),.008,1,!1,e.QueryFilterFlags.EXCLUDE_DYNAMIC,void 0,void 0,r);s&&(o=Math.min(o,Math.max(0,s.time_of_impact-.01)))}a.copy(i).addScaledVector(this.sweep,o);let s=a.sub(i).multiplyScalar(150).addScaledVector(r.linvel(),-24).clampLength(0,45);s.y+=9.81,r.applyImpulse(s.multiplyScalar(r.mass()/60),!0);let c=new t().copy(r.rotation()),l=this.targetRotation.clone().multiply(c.clone().invert());l.w<0&&(l.x*=-1,l.y*=-1,l.z*=-1,l.w*=-1);let u=new z(l.x,l.y,l.z),d=2*Math.atan2(u.length(),Math.max(1e-5,l.w)),f=u.normalize().multiplyScalar(d*45).addScaledVector(r.angvel(),-11).clampLength(0,70),p=r.principalInertia();f.applyQuaternion(c.clone().invert()).multiply(new z(p.x,p.y,p.z)).applyQuaternion(c).multiplyScalar(1/60),r.applyTorqueImpulse(f,!0)}dispose(){this.release(),this.events.free(),this.world.free()}},Vt=class{scene;lights;root=new g;loaded=!1;error=``;animation=`Idle`;clips=[];mixer;actions=new Map;current;materials=[];arm;forearm;disposed=!1;loading;clock=0;constructor(e,t){this.scene=e,this.lights=t,this.root.name=`Player avatar`,this.root.visible=!1,e.add(this.root)}load(){return this.loading??=this.loadModel()}async loadModel(){try{let e=await new ie().loadAsync(`/slide-projector/models/robot-expressive/RobotExpressive.glb`),t=e.scene,n=new re().setFromObject(t),i=1.78/(n.max.y-n.min.y);t.scale.setScalar(i),t.position.y=-n.min.y*i,t.rotation.y=Math.PI,t.traverse(e=>{if(!(e instanceof r))return;e.castShadow=e.receiveShadow=!0,e.layers.enable(1),e.frustumCulled=!1;let t=e=>{let t=e.clone();return t.isMeshStandardMaterial&&(t.roughness=.7,t.metalness=.2,t.color.lerp(new ge(`#828779`),.35),e instanceof S&&e.color.r>e.color.g*1.2&&e.color.r>e.color.b*1.2&&t.color.set(`#59645d`),Ct(t,this.lights),this.materials.push(t)),t};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)}),this.root.add(t),this.arm=t.getObjectByName(`UpperArmL`),this.forearm=t.getObjectByName(`LowerArmL`),this.mixer=new M(t);for(let t of e.animations){this.clips.push(t.name);let e=this.mixer.clipAction(t);(t.name===`Jump`||t.name===`Punch`)&&(e.setLoop(p,1).clampWhenFinished=!0),this.actions.set(t.name,e)}this.play(`Idle`),this.loaded=!0,this.disposed&&this.freeModel()}catch(e){this.error=e instanceof Error?e.message:String(e)}}play(e){if(this.current&&e===this.animation)return;let t=this.actions.get(e);if(!t)return;let n=this.current;this.current=t,this.animation=e,t.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),n&&t.crossFadeFrom(n,.17,!0)}update(e,t,n,r,i,a){if(this.mixer){if(this.clock+=e,this.play(n?t>3.5?`Running`:t>.15?`Walking`:`Idle`:`Jump`),this.mixer.update(e),this.animation===`Walking`&&this.current?.setEffectiveTimeScale(y.clamp(t/2.2,.5,1.5)),this.animation===`Running`&&this.current?.setEffectiveTimeScale(y.clamp(t/4.5,.75,1.3)),r&&this.arm&&this.forearm&&a){this.root.updateMatrixWorld(!0),this.pointBone(this.arm,this.forearm,a);let e=this.root.getObjectByName(`HandL`)||this.forearm.children.find(e=>e.type===`Bone`);e&&this.pointBone(this.forearm,e,a)}for(let e of this.materials)e.colorWrite=!i,e.depthWrite=!i}}pointBone(e,n,r){let i=e.getWorldPosition(new z),a=n.getWorldPosition(new z).sub(i),o=r.clone().sub(i);if(a.lengthSq()<1e-6||o.lengthSq()<1e-6)return;a.normalize(),o.normalize();let s=new t().setFromUnitVectors(a,o),c=e.getWorldQuaternion(new t).premultiply(s),l=e.parent?.getWorldQuaternion(new t).invert()||new t;e.quaternion.copy(l.multiply(c)),e.updateWorldMatrix(!1,!0)}freeModel(){this.mixer?.stopAllAction(),this.root.traverse(e=>{e instanceof r&&(e.geometry.dispose(),e instanceof fe&&e.skeleton.dispose())}),this.materials.forEach(e=>e.dispose()),this.root.clear()}dispose(){this.disposed=!0,this.freeModel(),this.scene.remove(this.root)}},Ht=class t{physics;body;collider;controller;previous=new z;current=new z;move=new z;velocity=new z;enabled=!1;grounded=!1;sprint=!1;aiming=!1;vertical=0;dashTime=0;dashCooldown=0;dashDirection=new z;jumpBuffer=0;coyote=0;step=e=>this.update(e);static centerHeight=.89;constructor(n){this.physics=n,this.body=n.world.createRigidBody(e.RigidBodyDesc.kinematicPositionBased().setTranslation(-1.5,t.centerHeight+.05,3.5)),this.collider=n.world.createCollider(e.ColliderDesc.capsule(.59,.28).setFriction(.2),this.body),this.controller=n.world.createCharacterController(.02),this.controller.enableAutostep(.25,.16,!1),this.controller.enableSnapToGround(.15),this.controller.setApplyImpulsesToDynamicBodies(!0),this.controller.setCharacterMass(72),this.current.copy(this.body.translation()),this.previous.copy(this.current),this.body.setEnabled(!1),n.beforeStep.add(this.step)}activate(e){this.enabled=e,this.body.setEnabled(e),this.move.set(0,0,0),this.velocity.set(0,0,0),this.vertical=0,this.jumpBuffer=this.dashTime=this.dashCooldown=0}jump(){this.jumpBuffer=.14}dash(e){return!this.enabled||this.dashCooldown>0?!1:(this.dashDirection.copy(e).setY(0).normalize(),this.dashTime=.18,this.dashCooldown=.65,!0)}teleport(e){let n=e.clone().add(new z(0,t.centerHeight,0));this.body.setTranslation(n,!0),this.body.setNextKinematicTranslation(n),this.current.copy(n),this.previous.copy(n),this.vertical=0,this.velocity.set(0,0,0)}feet(e=new z,n=!0){return e.lerpVectors(this.previous,this.current,n?this.physics.interpolationAlpha:1).add(new z(0,-t.centerHeight,0))}update(t){if(!this.enabled)return;this.previous.copy(this.current),this.current.copy(this.body.translation()),this.dashCooldown=Math.max(0,this.dashCooldown-t),this.jumpBuffer=Math.max(0,this.jumpBuffer-t),this.coyote=this.grounded?.1:Math.max(0,this.coyote-t),this.jumpBuffer>0&&this.coyote>0&&(this.vertical=5.5,this.jumpBuffer=this.coyote=0,this.grounded=!1),this.vertical=Math.max(-18,this.vertical-14*t);let n=this.aiming?1.6:this.sprint?5.4:2.8,r=this.move.clone().clampLength(0,1).multiplyScalar(n);this.velocity.lerp(r,1-Math.exp(-16*t)),this.dashTime>0&&(this.dashTime=Math.max(0,this.dashTime-t),this.velocity.copy(this.dashDirection).multiplyScalar(10));let i=this.velocity.clone().multiplyScalar(t).setY(this.vertical*t);this.controller.computeColliderMovement(this.collider,i,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,e=>!this.physics.held||e.parent()?.handle!==this.physics.held.body.handle);let a=this.controller.computedMovement();this.grounded=this.controller.computedGrounded(),this.grounded&&this.vertical<0&&(this.vertical=-.1),i.y>0&&a.y<i.y*.5&&(this.vertical=0),this.current.add(a),this.body.setNextKinematicTranslation(this.current),this.current.y<-3&&this.teleport(new z(-1.5,.05,3.5))}dispose(){this.physics.beforeStep.delete(this.step),this.physics.world.removeCharacterController(this.controller),this.physics.world.removeRigidBody(this.body)}};function Ut(e,t,n=.17){let r=Math.hypot(e,t);if(!Number.isFinite(r)||r<=n)return[0,0];let i=Math.min(1,(r-n)/(1-n))/r;return[e*i,t*i]}var Wt=class{pad;connected=!1;unsupported=!1;previous=[];pressed=new Set;released=new Set;axes=[0,0,0,0];buttons=[];poll(e){if(!e)try{e=navigator.getGamepads?.()||[]}catch{e=[]}let t=[...e].filter(e=>!!e?.connected),n=t.find(e=>e.mapping===`standard`);this.unsupported=!n&&t.length>0,this.pressed.clear(),this.released.clear(),this.connected=!!n,this.pad=n,this.buttons=n?n.buttons.map(e=>e.pressed||e.value>.55):[];for(let e=0;e<17;e++)this.buttons[e]&&!this.previous[e]&&this.pressed.add(e),!this.buttons[e]&&this.previous[e]&&this.released.add(e);this.previous=[...this.buttons],this.axes=n?[...Ut(n.axes[0]||0,n.axes[1]||0),...Ut(n.axes[2]||0,n.axes[3]||0)]:[0,0,0,0]}rumble(e,t){let n=this.pad?.vibrationActuator;n&&typeof n.playEffect==`function`&&n.playEffect(`dual-rumble`,{duration:t,strongMagnitude:e,weakMagnitude:e*.4}).catch(()=>{})}},Gt=class{root=new g;strandPositions=[new Float32Array(108),new Float32Array(108),new Float32Array(108)];strands;halo=new r(new F(.46,.006,6,48),new C({color:`#d8e2d5`,transparent:!0,opacity:.18,depthWrite:!1,blending:2}));innerHalo=new r(new F(.32,.004,6,40),new C({color:`#e6be82`,transparent:!0,opacity:.14,depthWrite:!1,blending:2}));targetRing=new r(new ue(.28,.305,36),new C({color:`#c8d69b`,side:2,transparent:!0,opacity:.22,depthWrite:!1,blending:2}));particles=new E(new L().setAttribute(`position`,new P(new Float32Array(192),3)),new v({color:`#ecd8be`,size:.038,transparent:!0,opacity:.9,depthWrite:!1,blending:2}));velocities=Array.from({length:64},()=>new z);burstLife=0;time=0;right=new z;up=new z;span=new z;reduced=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;constructor(e){let t=[`#d8e2d5`,`#e6be82`,`#cf785c`],n=[.62,.42,.28];this.strands=this.strandPositions.map((e,r)=>{let i=new h(new L().setAttribute(`position`,new P(e,3)),new _({color:t[r],transparent:!0,opacity:n[r],depthWrite:!1,blending:2}));return i.frustumCulled=!1,i.visible=!1,i}),this.particles.frustumCulled=!1,this.halo.visible=this.innerHalo.visible=this.targetRing.visible=this.particles.visible=!1,this.root.add(...this.strands,this.halo,this.innerHalo,this.targetRing,this.particles),e.add(this.root)}burst(e,t){if(this.reduced)return;this.burstLife=.45;let n=this.particles.geometry.getAttribute(`position`);for(let r=0;r<64;r++)n.setXYZ(r,e.x,e.y,e.z),this.velocities[r].set(Math.sin(r*19.7),Math.cos(r*7.3),Math.sin(r*3.8)).multiplyScalar(.65+r%5*.22).addScaledVector(t,1.85);n.needsUpdate=!0,this.particles.visible=!0}update(e,t,n,r,i,a=.42){this.time+=e;let o=!!t&&!!n;for(let e of this.strands)e.visible=o;if(this.halo.visible=this.innerHalo.visible=o,t&&n){if(this.span.subVectors(n,t),this.span.lengthSq()>1e-4){this.span.normalize();let e=Math.abs(this.span.y)>.9?new z(1,0,0):new z(0,1,0);this.right.crossVectors(this.span,e).normalize(),this.up.crossVectors(this.right,this.span).normalize()}else this.right.set(1,0,0),this.up.set(0,1,0);for(let e=0;e<this.strands.length;e++){let r=e*Math.PI*2/3,i=e===1?-1:1,a=this.strandPositions[e];for(let o=0;o<36;o++){let s=o/35,c=Math.sin(Math.PI*s)*(e===0?.055:.075),l=y.lerp(t.x,n.x,s),u=y.lerp(t.y,n.y,s),d=y.lerp(t.z,n.z,s);if(this.reduced)a[o*3]=l,a[o*3+1]=u,a[o*3+2]=d;else{let t=s*18*i+this.time*(7+e*1.6)*i+r,n=Math.cos(t)*c,f=Math.sin(t)*c;a[o*3]=l+this.right.x*n+this.up.x*f,a[o*3+1]=u+this.right.y*n+this.up.y*f,a[o*3+2]=d+this.right.z*n+this.up.z*f}}this.strands[e].geometry.attributes.position.needsUpdate=!0}this.halo.position.copy(n),this.innerHalo.position.copy(n),r&&(this.halo.quaternion.copy(r.quaternion),this.innerHalo.quaternion.copy(r.quaternion),this.reduced||(this.halo.rotateZ(this.time*.9),this.innerHalo.rotateX(Math.sin(this.time*2.1)*.35),this.innerHalo.rotateY(Math.cos(this.time*1.7)*.35))),this.halo.scale.setScalar(1+(this.reduced?0:Math.sin(this.time*5)*.045)),this.innerHalo.scale.setScalar(1+(this.reduced?0:Math.cos(this.time*6.5)*.05))}let s=!o&&!!i&&!!r;if(this.targetRing.visible=s,s&&i&&r){this.targetRing.position.copy(i),this.targetRing.quaternion.copy(r.quaternion);let e=this.reduced?1:1+Math.sin(this.time*4.5)*.04;this.targetRing.scale.setScalar(y.clamp(a*1.15,.65,1.5)*e)}if(this.burstLife>0){this.burstLife=Math.max(0,this.burstLife-e);let t=this.particles.geometry.getAttribute(`position`);this.velocities.forEach((n,r)=>{n.multiplyScalar(Math.max(0,1-2.4*e)),t.setXYZ(r,t.getX(r)+n.x*e,t.getY(r)+n.y*e,t.getZ(r)+n.z*e)}),t.needsUpdate=!0,this.particles.material.opacity=Math.min(1,this.burstLife*2.2),this.particles.visible=this.burstLife>0}}dispose(){this.root.removeFromParent(),[...this.strands,this.halo,this.innerHalo,this.targetRing,this.particles].forEach(e=>{e.geometry.dispose(),e.material.dispose()})}},Kt=class extends EventTarget{physics;scene;camera;interaction;mode=`room`;paused=!1;yaw=-.35;pitch=-.08;motor;avatar;gamepad=new Wt;fx;target;held;launches=0;cameraDistance=3;viewBlend=1;onGrab;onDrop;onLaunch;onDash;onStep;viewStart=1;viewTarget=1;viewElapsed=.5;keys=new Set;pressedKeys=new Set;releasedKeys=new Set;disposers=[];previousPad=!1;padSprint=!1;dragging=!1;holdRoll=0;stepTravel=0;editorPosition=new z;editorRotation=new t;editorFov=49;time=0;kick=0;facing=0;forward=new z;right=new z;direction=new z;eye=new z;rollQuat=new t;ray=new e.Ray({x:0,y:0,z:0},{x:0,y:0,z:-1});sphere=new e.Ball(.16);constructor(e,t,n,r,i){super(),this.physics=e,this.scene=t,this.camera=n,this.interaction=r,this.motor=new Ht(e),this.avatar=new Vt(t,i),this.fx=new Gt(t);let a=r.canvas;a.tabIndex=0;let o=(e,t,n,r)=>{e.addEventListener(t,n,r),this.disposers.push(()=>e.removeEventListener(t,n,r))};o(window,`keydown`,(e=>{this.mode===`room`||this.editing(e.target)||(e.code===`Escape`?this.setPaused(!0):[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyE`,`KeyQ`,`KeyF`,`KeyV`,`KeyZ`,`KeyC`,`Space`,`ShiftLeft`,`ShiftRight`,`ControlLeft`,`ControlRight`].includes(e.code)&&(e.preventDefault(),this.keys.add(e.code),e.repeat||this.pressedKeys.add(e.code)))})),o(window,`keyup`,(e=>{this.keys.delete(e.code),this.releasedKeys.add(e.code)})),o(a,`pointerdown`,(e=>{this.mode!==`room`&&(this.paused?(this.setPaused(!1),this.lockPointer()):(e.button===0&&(this.dragging=!0),e.button===2&&this.keys.add(`Aim`),document.pointerLockElement!==a&&e.pointerType===`mouse`&&this.lockPointer()))})),o(window,`pointerup`,(e=>{e.buttons&1||(this.dragging=!1),e.buttons&2||this.keys.delete(`Aim`)})),o(window,`pointercancel`,(()=>{this.dragging=!1,this.keys.delete(`Aim`)})),o(window,`pointermove`,(e=>{this.mode===`room`||this.paused||this.modal()||(document.pointerLockElement===a||this.dragging)&&(this.yaw-=e.movementX*.0025,this.pitch=y.clamp(this.pitch-e.movementY*.0025,-1.15,1.15))})),o(a,`contextmenu`,(e=>{this.mode!==`room`&&e.preventDefault()})),o(document,`pointerlockchange`,(()=>{this.mode!==`room`&&document.pointerLockElement!==a&&!this.gamepad.connected&&this.setPaused(!0)})),o(window,`blur`,(()=>{this.mode!==`room`&&this.setPaused(!0)})),o(document,`visibilitychange`,(()=>{document.hidden&&this.mode!==`room`&&this.setPaused(!0)}))}modal(){return!!document.querySelector(`dialog[open]`)}editing(e){return this.modal()||e instanceof HTMLElement&&!!e.closest(`input,textarea,select,button,iframe`)}lockPointer(){this.mode!==`room`&&(this.interaction.canvas.focus({preventScroll:!0}),(this.interaction.canvas.requestPointerLock?.())?.catch(()=>{}))}setMode(e){if(e===this.mode)return;let t=this.mode===`room`,n=e===`room`;(t||n)&&this.drop(),this.mode===`room`&&(this.editorPosition.copy(this.camera.position),this.editorRotation.copy(this.camera.quaternion),this.editorFov=this.camera.fov,this.interaction.setEnabled(!1),this.motor.activate(!0),this.avatar.root.visible=!0,this.avatar.load().then(()=>{this.avatar.error&&this.mode!==`room`&&(this.setMode(`room`),this.dispatchEvent(new Event(`asseterror`)))})),e!==`room`&&(this.viewStart=t?Number(e===`third`):this.viewBlend,this.viewTarget=Number(e===`third`),this.viewElapsed=t?.5:0,t&&(this.viewBlend=this.viewTarget)),this.mode=e,e!==`room`&&this.interaction.canvas.focus({preventScroll:!0}),(t||n)&&this.setPaused(!1),e===`room`&&(document.pointerLockElement&&document.exitPointerLock(),this.motor.activate(!1),this.avatar.root.visible=!1,this.fx.update(0),this.camera.rotation.order=`XYZ`,this.camera.position.copy(this.editorPosition),this.camera.quaternion.copy(this.editorRotation),this.camera.fov=this.editorFov,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.interaction.setEnabled(!0),this.interaction.controls.update()),this.dispatchEvent(new Event(`change`))}toggleView(){this.mode!==`room`&&this.setMode(this.mode===`third`?`first`:`third`)}setPaused(e){this.paused=e,this.keys.clear(),this.pressedKeys.clear(),this.releasedKeys.clear(),this.dragging=!1,this.motor.move.set(0,0,0),e&&(this.drop(),document.pointerLockElement&&document.exitPointerLock()),this.dispatchEvent(new Event(`change`))}drop(){let e=!!this.held;this.held&&this.physics.held===this.held&&this.physics.release(),this.held=void 0,this.holdRoll=0,e&&this.onDrop?.()}rayHit(t,n,r,i=!1){return this.ray.origin=t,this.ray.dir=n,this.physics.world.castRay(this.ray,r,!0,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,this.motor.collider,this.motor.body,e=>!this.physics.invisibleColliders.has(e.handle)&&(!i||e.parent()?.handle!==this.held?.body.handle))}acquire(){let e=this.rayHit(this.camera.position,this.direction,9);if(e){let t=this.physics.objects.find(t=>t.body.handle===e.collider.parent()?.handle);if(t?.active)return t}let t,n=.985;for(let e of this.physics.objects){if(!e.active)continue;let r=e.currentPosition.clone().sub(this.eye),i=r.length();if(i>8||i<.2)continue;let a=r.normalize().dot(this.direction);a<n||this.rayHit(this.eye,r,i+.3)?.collider.parent()?.handle===e.body.handle&&(t=e,n=a)}return t}update(e){if(this.gamepad.poll(),this.previousPad&&!this.gamepad.connected&&this.mode!==`room`&&this.setPaused(!0),this.previousPad=this.gamepad.connected,this.gamepad.pressed.has(9)&&!this.modal()&&(this.mode===`room`?this.setMode(`third`):this.setPaused(!this.paused)),this.paused&&this.mode!==`room`&&!this.modal()&&(this.gamepad.pressed.has(3)?this.setMode(`room`):(this.gamepad.pressed.has(0)||this.gamepad.pressed.has(1))&&(this.setPaused(!1),this.gamepad.pressed.delete(0),this.gamepad.pressed.delete(1))),this.mode===`room`)return;if(this.time+=e,this.paused||this.modal()||document.hidden){this.motor.move.set(0,0,0),this.drop(),this.pressedKeys.clear(),this.releasedKeys.clear(),this.fx.update(e);return}let t=e=>this.pressedKeys.has(e);(t(`KeyV`)||this.gamepad.pressed.has(8))&&this.toggleView(),this.yaw-=this.gamepad.axes[2]*e*2.2,this.pitch=y.clamp(this.pitch-this.gamepad.axes[3]*e*1.8,-1.15,1.15),this.forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));let n=Number(this.keys.has(`KeyD`))-Number(this.keys.has(`KeyA`))+this.gamepad.axes[0],r=Number(this.keys.has(`KeyW`))-Number(this.keys.has(`KeyS`))-this.gamepad.axes[1];if(this.motor.move.copy(this.right).multiplyScalar(n).addScaledVector(this.forward,r).clampLength(0,1),this.gamepad.pressed.has(10)&&(this.padSprint=!this.padSprint),(Math.hypot(this.gamepad.axes[0],this.gamepad.axes[1])<.1||this.gamepad.buttons[6])&&(this.padSprint=!1),this.motor.sprint=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||this.padSprint,this.motor.aiming=this.keys.has(`Aim`)||!!this.gamepad.buttons[6],(t(`Space`)||this.gamepad.pressed.has(0))&&this.motor.jump(),t(`ControlLeft`)||t(`ControlRight`)||this.gamepad.pressed.has(1)){let e=this.motor.move.lengthSq()>.01?this.motor.move:this.forward;this.motor.dash(e)&&(this.fx.burst(this.motor.feet().add(new z(0,1,0)),e.clone().negate()),this.gamepad.rumble(.18,70),this.onDash?.())}let i=this.motor.velocity.length();if(this.motor.grounded&&i>.35&&this.motor.dashTime<=0){this.stepTravel+=i*e;let t=this.motor.sprint?1.85:1.35;this.stepTravel>=t&&(this.stepTravel%=t,this.onStep?.(this.motor.sprint))}else(!this.motor.grounded||i<.15)&&(this.stepTravel=0);if(this.camera.rotation.set(this.pitch,this.yaw,0,`YXZ`),this.camera.getWorldDirection(this.direction),this.eye.copy(this.motor.feet()).add(new z(0,1.55,0)),this.target=this.acquire(),this.held&&(!this.held.active||this.physics.held!==this.held)&&(this.held=void 0,this.holdRoll=0),(t(`KeyE`)||this.gamepad.pressed.has(5))&&(this.held?this.drop():this.target&&(this.held=this.target,this.holdRoll=0,this.physics.hold(this.held),this.gamepad.rumble(.13,80),this.onGrab?.(this.held))),(t(`KeyF`)||this.gamepad.pressed.has(2))&&this.drop(),(t(`KeyQ`)||this.gamepad.pressed.has(4))&&this.held){let e=this.held,t=this.rayHit(this.camera.position,this.direction,30,!0),n=this.camera.position.clone().addScaledVector(this.direction,t?.timeOfImpact??30).sub(this.held.currentPosition).normalize();this.fx.burst(this.held.currentPosition,n),this.physics.launch(n,17),this.held=void 0,this.holdRoll=0,this.launches++,this.kick=.12,this.gamepad.rumble(.35,110),this.onLaunch?.(e)}if(this.held){let t=(Number(this.keys.has(`KeyZ`))-Number(this.keys.has(`KeyC`)))*e*1.45;t&&(this.holdRoll+=t),this.physics.target.copy(this.eye).addScaledVector(this.direction,1.65).addScaledVector(this.right,-.7),this.physics.target.y+=.25,this.physics.target.y=y.clamp(this.physics.target.y,.45,5),this.physics.target.x=y.clamp(this.physics.target.x,-6.3,6.3),this.physics.target.z=y.clamp(this.physics.target.z,-6.3,7.4),this.physics.targetRotation.copy(this.camera.quaternion),this.holdRoll!==0&&(this.rollQuat.setFromAxisAngle(new z(0,0,-1),this.holdRoll),this.physics.targetRotation.multiply(this.rollQuat).normalize())}this.pressedKeys.clear(),this.releasedKeys.clear()}afterPhysics(n){if(this.mode===`room`)return;this.viewElapsed=Math.min(.5,this.viewElapsed+n);let r=this.viewElapsed/.5;this.viewBlend=y.lerp(this.viewStart,this.viewTarget,r*r*(3-2*r));let i=this.motor.feet();this.avatar.root.position.copy(i);let a=this.motor.velocity.length()>.15,o=this.held||this.motor.aiming||!a?this.yaw:Math.atan2(-this.motor.velocity.x,-this.motor.velocity.z);this.facing+=(y.euclideanModulo(o-this.facing+Math.PI,Math.PI*2)-Math.PI)*(1-Math.exp(-14*n)),this.avatar.root.rotation.y=this.facing,this.eye.copy(i).add(new z(0,1.55,0)),this.forward.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.right.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this.camera.rotation.set(this.pitch,this.yaw,0,`YXZ`),this.camera.getWorldDirection(this.direction);let s=this.motor.aiming?.38:.55,c=this.direction.clone().multiplyScalar(this.motor.aiming?-1.8:-3).addScaledVector(this.right,s).multiplyScalar(this.viewBlend);if(this.cameraDistance=0,c.lengthSq()>1e-6){let n=this.physics.world.castShape(this.eye,new t,c,this.sphere,.02,1,!0,e.QueryFilterFlags.EXCLUDE_SENSORS,void 0,this.motor.collider,this.motor.body,e=>!this.held||e.parent()?.handle!==this.held.body.handle),r=n?Math.max(.02,n.time_of_impact-.035):1;c.multiplyScalar(r),this.cameraDistance=c.length(),this.camera.position.copy(this.eye).add(c)}else this.camera.position.copy(this.eye);this.avatar.update(n,this.motor.velocity.length(),this.motor.grounded,!!this.held,this.cameraDistance<.85,this.held?.mesh.position),this.kick=Math.max(0,this.kick-n),!this.fx.reduced&&this.kick>0&&(this.camera.position.y+=Math.sin(this.time*90)*this.kick*.12);let l=this.motor.aiming?49:this.motor.sprint&&a?66:60;this.camera.fov=y.lerp(this.camera.fov,l,1-Math.exp(-9*n)),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld();let u=i.clone().add(new z(0,1.3,0)).addScaledVector(this.right,-.35).addScaledVector(this.forward,.3);this.fx.update(n,this.held?u:void 0,this.held?.mesh.position,this.camera,!this.held&&!this.paused?this.target?.mesh.position:void 0,this.target?Math.max(this.target.half.x,this.target.half.y,this.target.half.z):.42)}dispose(){this.setMode(`room`),this.disposers.forEach(e=>e()),this.motor.dispose(),this.avatar.dispose(),this.fx.dispose()}};function qt(e,t){if(!t)return;let n=e.userData.ownedTextures??=[];return n.includes(t)||n.push(t),t}function Jt(e){let t=new Set;e.traverse(e=>{(e.userData?.ownedTextures)?.forEach(e=>{t.has(e)||(t.add(e),e.dispose())}),(e instanceof ve||e instanceof ee||e instanceof G)&&e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}function Yt(e,t){let n=new Map;for(let i of e.children){if(!(i instanceof r)||i===t||i.children.length||Array.isArray(i.material))continue;let e=i.material.uuid+`-`+i.layers.mask+`-`+i.castShadow;n.has(e)||n.set(e,[]),n.get(e).push(i)}for(let t of n.values()){let n=t[0].material;if(t.length<2)continue;let i=t.map(e=>(e.updateMatrix(),(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrix))),a=new r(le(i),n);a.receiveShadow=!0,a.castShadow=t.some(e=>e.castShadow),t.some(e=>e.layers.isEnabled(1))&&a.layers.enable(1),e.add(a),e.remove(...t);for(let e of i)e.dispose();for(let e of t)e.geometry.dispose()}}function Xt(e){if(typeof document>`u`)return;let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=2026,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;if(e){let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#fffbdc`),e.addColorStop(.63,`#aec4d0`),e.addColorStop(1,`#627e92`),n.fillStyle=e,n.fillRect(0,0,512,512),n.filter=`blur(16px)`,n.fillStyle=`rgba(25,38,48,.61)`;for(let e=-2;e<8;e++)n.fillRect(e*103,296+i()*122,112,240);n.fillStyle=`rgba(32,45,54,.44)`,n.fillRect(82,193,25,324),n.fillRect(115,222,24,313),n.filter=`none`;for(let e=0;e<1700;e++)n.fillStyle=`rgba(42,40,29,`+i()*.11+`)`,n.fillRect(i()*512,i()*512,i()*6,i()*160);n.strokeStyle=`rgba(14,23,21,.54)`,n.beginPath();for(let e=-512;e<1024;e+=22)n.moveTo(e,0),n.lineTo(e+512,512),n.moveTo(e,0),n.lineTo(e-512,512);n.stroke();for(let e=0;e<4;e++){let e=n.createLinearGradient(0,0,0,40);e.addColorStop(0,`rgba(22,28,20,.8)`),e.addColorStop(1,`rgba(32,24,15,0)`),n.fillStyle=e,n.fillRect(0,0,512,40),n.translate(512,0),n.rotate(Math.PI/2)}}else for(let e=0;e<8;e++){n.fillStyle=[`#a8784b`,`#ad8656`,`#926a48`,`#bb9166`][e%4],n.fillRect(0,e*64,512,64);for(let t=0;t<300;t++){let r=i()*620-110,a=e*64+i()*64;n.strokeStyle=(t%2?`rgba(64,27,13,`:`rgba(255,242,192,`)+i()*.24+`)`,n.beginPath(),n.moveTo(r,a),n.quadraticCurveTo(r+90,a+i()*8-4,r+i()*220,a+1),n.stroke()}n.fillStyle=`#412e21`,n.fillRect(0,e*64,512,2),n.fillStyle=`#d3ad7f`,n.fillRect(0,e*64+2,512,1)}let a=new K(t);return a.colorSpace=H,a.anisotropy=4,a}function Zt(e,t,n=`#d3d1bc`,r=`#222d25`){if(typeof document>`u`)return;let i=document.createElement(`canvas`);i.width=1024,i.height=256;let a=i.getContext(`2d`);a.fillStyle=n,a.fillRect(0,0,1024,256),a.strokeStyle=r,a.lineWidth=6,a.strokeRect(14,14,996,228),a.fillStyle=r,a.font=`bold 80px Arial`,a.fillText(e,38,115),a.font=`27px monospace`,a.fillText(t,40,192);let o=new K(i);return o.colorSpace=H,o}function Qt(){let e=new g;e.name=`Slide projector 01`;let t=new S({color:`#6e7461`,roughness:.47,metalness:0,envMapIntensity:.77});if(typeof document<`u`){let n=new he().load(`/slide-projector/materials/steel-normal.webp`);qt(e,n),t.normalMap=n,t.normalScale.set(.18,.18),t.metalness=.18}let n=new S({color:`#151c17`,roughness:.44,metalness:.72}),i=new S({color:`#aaa992`,roughness:.32,metalness:.78}),a=new S({color:`#b89456`,roughness:.3,metalness:.85}),o=new S({color:`#dfd9c3`,roughness:.78,metalness:.05}),s=new S({color:`#f2b866`,emissive:`#e88b2e`,emissiveIntensity:1.6,roughness:.35}),c=new S({color:`#c4d8aa`,emissive:`#d8e5bd`,emissiveIntensity:2,roughness:.16,metalness:.1}),l=new S({color:`#ca3b21`,emissive:`#ba250b`,emissiveIntensity:2,roughness:.3}),u=(n,i,a=t,o=e)=>{let s=new r(new X(...n),a);return s.position.set(...i),s.castShadow=s.receiveShadow=!0,s.layers.enable(1),o.add(s),s};function d(t,n,i,a,o,s){let c=new r(new pe(t,n,i,1,o),s);c.position.y=a,c.castShadow=c.receiveShadow=!0,c.layers.enable(1),e.add(c)}d(.66,.253,.48,-.026,.016,t),d(.648,.016,.468,.102,.006,n),d(.676,.057,.494,.139,.014,t),u([.52,.025,.39],[0,-.166,0],n);let f=new r(new j(.121,.132,.026,32),i);f.position.set(0,.173,-.035),f.castShadow=f.receiveShadow=!0,e.add(f);for(let t of[-.24,.24])for(let i of[-.15,.15]){u([.06,.04,.06],[t,-.2,i],n);let o=new r(new j(.019,.022,.024,16),a);o.position.set(t,-.175,i),o.castShadow=!0,o.layers.enable(1),e.add(o)}let p=new g;p.position.set(0,.02,-.24),p.rotation.x=.1,e.add(p);let m=new r(new j(.1,.115,.22,32),n);m.rotation.x=Math.PI/2,m.position.z=-.1,m.layers.enable(1),m.castShadow=!0,p.add(m);for(let[e,t]of[-.04,-.15,-.21].entries()){let n=new r(new F(.101,.009,8,40),e===1?a:i);n.position.z=t,p.add(n)}let h=new g;h.position.z=-.125,p.add(h);let _=new r(new j(.106,.106,.052,28),n);_.rotation.x=Math.PI/2,_.layers.enable(1),h.add(_);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new r(new X(.006,.006,.048),e===0?a:i);n.position.set(Math.cos(t)*.107,Math.sin(t)*.107,0),n.rotation.z=t,h.add(n)}let v=new r(new R(.088,32),c);v.rotation.y=Math.PI,v.position.z=-.216,p.add(v);let y=new r(new T(.16,.11),s);y.rotation.y=Math.PI/2,y.position.set(.312,.015,-.02),e.add(y);let b=new g;b.position.set(.323,.015,-.02),e.add(b);let x=new r(new j(.022,.022,.014,14),a);x.rotation.z=Math.PI/2,b.add(x);for(let e=0;e<7;e++){let t=e/7*Math.PI*2,n=new r(new X(.005,.056,.02),i);n.position.set(0,Math.cos(t)*.036,Math.sin(t)*.036),n.rotation.set(t,.38,0),b.add(n)}for(let e of[-1,1]){u([.004,.127,.334],[e*.331,.014,-.017],n);for(let n=0;n<18;n++)u([.016,.127,.008],[e*.338,.015,-.171+n*.018],t).rotation.y=e*.28}let C=new g;C.position.set(0,.22,-.035),e.add(C);let w=new r(new j(.184,.188,.054,36),n);w.castShadow=w.receiveShadow=!0,w.layers.enable(1),C.add(w);let E=new r(new F(.184,.006,8,44),i);E.rotation.x=Math.PI/2,E.position.y=.027,C.add(E);for(let e=0;e<24;e++){let t=e/24*Math.PI*2,n=new g;n.rotation.y=t,C.add(n);let a=new r(new X(.004,.056,.068),i);if(a.position.set(0,.003,.145),a.layers.enable(1),n.add(a),e%3!=2){let e=new r(new X(.005,.048,.052),o);e.position.set(.009,.008,.142),n.add(e)}}let D=null;if(typeof document<`u`){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#252923`,n.fillRect(0,0,512,512),n.translate(256,256),n.fillStyle=`#ece1bc`,n.textAlign=`center`,n.font=`bold 32px monospace`;for(let e=0;e<24;e++)n.fillText(String(e+1),0,-202),n.fillRect(-2,-248,4,14),n.rotate(Math.PI/12);n.fillStyle=`#bdb49a`,n.beginPath(),n.arc(0,0,153,0,Math.PI*2),n.fill(),n.fillStyle=`#292b28`,n.font=`bold 47px Arial`,n.fillText(`LUMEN`,0,1),n.font=`bold 23px monospace`,n.fillText(`24   /   35 MM`,0,48),D=new K(t),D.colorSpace=H,qt(e,D)}let O=new r(new j(.103,.107,.066,48),i);O.position.y=.006,O.layers.enable(1),C.add(O);let k=new r(new R(.101,48),new S({map:D,roughness:.76}));k.rotation.x=-Math.PI/2,k.position.y=.04,C.add(k);let A=new ne([[-.244,.174,.168],[-.238,.285,.179],[-.19,.345,.187],[0,.356,.19],[.19,.345,.187],[.238,.285,.179],[.244,.174,.168]].map(([e,t,n])=>new z(e,t,n))),M=new r(new te(A,24,.015,8),i);M.castShadow=M.receiveShadow=!0,e.add(M);let P=new S({color:3750707,roughness:.78}),I=new ne([.26,.36,.5,.64,.74].map(e=>A.getPointAt(e))),L=new r(new te(I,16,.023,10),P);L.castShadow=L.receiveShadow=!0,e.add(L);for(let t of[-.244,.244]){let a=new r(new j(.036,.034,.024,16),n);a.position.set(t,.175,.168),a.castShadow=a.receiveShadow=!0,e.add(a),u([.033,.005,.006],[t,.19,.168],i)}let B=new S({color:2823441,roughness:.72,emissive:13387296,emissiveIntensity:.74});u([.312,.098,.009],[-.015,-.069,.242],n);for(let e=0;e<5;e++){let n=-.109+e*.019;u([.286,.004,.003],[-.015,n,.248],B),u([.301,.007,.012],[-.015,n+.006,.252],t).rotation.x=.33}for(let e of[-.141,-.027,.107])u([.008,.095,.008],[e,-.069,.254],n);for(let t of[-.298,.298])for(let a of[-.117,.066]){let o=new r(new j(.011,.013,.006,16),i);o.position.set(t,a,.242),o.rotation.x=Math.PI/2,e.add(o),u([.016,.003,.001],[t,a,.246],n).rotation.z=t*4+a*8}for(let[a,o,s,c]of[[.242,.059,.009,n],[.25,.045,.014,i],[.264,.041,.016,n],[.276,.036,.01,t]]){let t=new r(new j(o,o,s,32),c);t.position.set(.224,-.048,a),t.rotation.x=Math.PI/2,t.castShadow=t.receiveShadow=!0,e.add(t)}for(let e=-7;e<=7;e++){let t=e*.3;u([.003,e%2==0?.013:.007,.002],[.224+Math.sin(t)*.065,-.048+Math.cos(t)*.065,.241],o).rotation.z=-t}u([.005,.025,.002],[.233,-.03,.282],o).rotation.z=-.46;for(let t of[-1,1]){for(let e=0;e<9;e++)u([.058,.003,.01],[t*.258,.168,-.181+e*.023],n),u([.055,.003,.003],[t*.258,.17,-.174+e*.023],i);let o=new r(new j(.027,.027,.018,24),a);o.rotation.z=Math.PI/2,o.position.copy(I.getPointAt(t===1?.972:.028)),e.add(o)}for(let t=1;t<19;t++){let i=new r(new F(.023,.0017,5,14),n);i.position.copy(I.getPointAt(t/19)),i.quaternion.setFromUnitVectors(new z(0,0,1),I.getTangentAt(t/19)),e.add(i)}u([.287,.077,.012],[-.04,.044,.242],i);let V=qt(e,Zt(`LUMEN   24`,`OPTICAL INSTRUMENTS    No. 0208`)),U=new r(new T(.272,.068),new S({map:V??null,roughness:.9}));U.position.set(-.04,.045,.249),e.add(U),u([.046,.058,.012],[.185,.088,.243],i);let W=new r(new X(.026,.038,.018),n);W.position.set(.185,.088,.249),W.rotation.x=-.22,e.add(W);let re=new r(new N(.014,12,8),l);re.position.set(.25,.09,.245),e.add(re),u([.075,.048,.012],[-.232,-.075,.243],n);for(let e of[-.249,-.231,-.213])u([.005,.016,.004],[e,-.075,.25],a);let G={carouselTray:C,fanImpeller:b,focusRing:h,powerSwitch:W,glassMat:c,halogenMat:s,indicatorMat:l,fanSpeed:28,trayAngle:0,trayVelocity:0};for(let t of[C,h,b,e])Yt(t,W);let q=new ee(`#ff9f45`,.035,.65,2);return q.position.set(-.23,-.085,.26),q.name=`Vent spill`,e.add(q),e.userData.projectorParts=G,e}function $t(e,t,n){let r=e.userData?.projectorParts;if(!r)return;let i=Math.min(Math.max(n,0),.1),a=t.power&&!t.youtube,o=y.clamp(t.intensity/9,0,2),s=t.power?28:0;r.fanSpeed=y.lerp(r.fanSpeed,s,1-Math.exp(-(t.power?5.5:2.1)*i)),r.fanImpeller.rotation.x+=r.fanSpeed*i;let c=a?.35+o*1.65:0,l=a?.45+o*1.55:0,u=e.getObjectByName(`Vent spill`);u.intensity=l*.014;let d=t.power?t.youtube?.45:2:.03;if(i===0)r.glassMat.emissiveIntensity=c,r.halogenMat.emissiveIntensity=l,r.indicatorMat.emissiveIntensity=d;else{let e=1-Math.exp(-14*i);r.glassMat.emissiveIntensity=y.lerp(r.glassMat.emissiveIntensity,c,e),r.halogenMat.emissiveIntensity=y.lerp(r.halogenMat.emissiveIntensity,l,e),r.indicatorMat.emissiveIntensity=y.lerp(r.indicatorMat.emissiveIntensity,d,e)}let f=t.power?-.22:.22;r.powerSwitch.rotation.x=y.lerp(r.powerSwitch.rotation.x,f,i===0?1:1-Math.exp(-18*i));let p=(Math.log2(y.clamp(t.focusDistance||7.5,1,18))/Math.log2(18)-.5)*1.9;r.focusRing.rotation.z=y.lerp(r.focusRing.rotation.z,p,i===0?1:1-Math.exp(-14*i));let m=Math.PI*2/24,h=(t.slideIndex||0)*m;if(i===0)r.trayAngle=h,r.trayVelocity=0;else{let e=h-r.trayAngle;r.trayVelocity+=(e*145-r.trayVelocity*15.5)*i,r.trayAngle+=r.trayVelocity*i}r.carouselTray.rotation.y=r.trayAngle}function en(e,t,i){let a=t=>{if(typeof document>`u`)return null;let n=new he().load(`/slide-projector/materials/`+t+`.webp`);return n.wrapS=n.wrapT=ae,n.anisotropy=8,t.endsWith(`color`)&&(n.colorSpace=H),qt(e,n),n},o=e=>Ct(new S(e),i),s=o({color:`#c6d0d4`,map:a(`shuttering-color`),normalMap:a(`shuttering-normal`),normalScale:new B(.58,.58),roughness:.86}),c=o({name:`Sealed slab`,color:`#a0aabc`,map:a(`slab-color`),normalMap:a(`slab-normal`),roughnessMap:a(`slab-roughness`),normalScale:new B(.32,.32),roughness:.49,metalness:.055}),l={normalMap:a(`steel-normal`),roughnessMap:a(`steel-roughness`),normalScale:new B(.36,.36)},u=o({...l,color:`#53615e`,roughness:.82,metalness:.57}),d=o({...l,color:`#394246`,roughness:.84,metalness:.67}),f=o({color:`#ca995c`,roughness:.29,metalness:.82}),p=o({color:`#b3b8b4`,roughness:.33,metalness:.83}),m=qt(e,Xt(!1))??null,h=o({map:m,bumpMap:m,bumpScale:.003,roughness:.72}),_=o({color:`#2b302f`,roughness:.92}),v=new g;e.add(v);function y(n,i,a,o=!0,l=o){let u=new r(new X(...n),a);if(u.position.set(...i),a===s||a===c){let{position:e,normal:t,uv:n}=u.geometry.attributes,r=a===c?3.8:4.25;for(let a=0;a<e.count;a++){let o=e.getX(a)+i[0],s=e.getY(a)+i[1],c=e.getZ(a)+i[2];n.setXY(a,(t.getX(a)?-c:o)/r,(t.getY(a)?-c:s)/r)}}return l&&u.layers.enable(1),u.castShadow=l,u.receiveShadow=!0,a===c||!a.colorWrite?e.add(u):v.add(u),o&&t.fixedBox(u.position,new z(n[0]/2,n[1]/2,n[2]/2)),u}y([14,.35,17],[0,-.175,0],c),y([14,6,.35],[0,3,-7],s);let[b,x,w,E]=nt.opening;t.fixedBox(new z(-7,3,-.5),new z(.175,3,6.5)),y([.35,b,13],[-7,b/2,-.5],s,!1,!0),y([.35,6-x,13],[-7,(6+x)/2,-.5],s,!1,!0),y([.35,x-b,w+7],[-7,(b+x)/2,(w-7)/2],s,!1,!0),y([.35,x-b,6-E],[-7,(b+x)/2,(E+6)/2],s,!1,!0);let D=new C({color:new ge(2.24,2.6,3.14),map:qt(e,Xt(!0))??null}),O=new g;e.add(O);let k=(e,t,n=d,r=!0)=>{let i=y(e,t,n,!1,r);return O.add(i),i};for(let e=0;e<3;e++){let t=w+1.35+2.7*e,n=new r(new T(2.7,x-b),D);n.position.set(-6.97,(x+b)/2,t),n.rotation.y=Math.PI/2,O.add(n),k([.08,x-b,.05],[-6.86,(b+x)/2,t]);for(let e of[-1,1])k([.025,x-b,.017],[-6.79,(b+x)/2,t+e*1.22],p)}for(let e=0;e<4;e++)k([.22,x-b+.08,.15],[-6.81,(b+x)/2,w+2.7*e]),k([.11,.06,E-w],[-6.85,b+e*(x-b)/3,(E+w)/2]);k([.49,.12,8.42],[-6.82,b-.055,1.4],u),k([.26,.16,8.36],[-6.82,x+.045,1.4]);let A=new r(new T(14,15.5),s);A.position.set(0,5.85,.75),A.rotation.x=Math.PI/2,A.receiveShadow=!0;let M=A.geometry.attributes.uv;for(let e=0;e<M.count;e++)M.setXY(e,M.getX(e)*3,M.getY(e)*3.4);e.add(A);let P=new C({colorWrite:!1,depthWrite:!1,side:2});for(let[e,t]of[[[16,.12,18],[0,6.08,.75]],[[.3,6,3],[-7,3,7.5]],[[14,6,.12],[0,3,8.56]]]){let n=y(e,t,P,!1,!0);n.layers.disable(1),n.raycast=()=>{}}for(let e=0;e<3;e++){let t=w+e*2.7+1.35;k([.25,.17,2.68],[-6.615,5.22,t],u);let n=[3,2,1][e];for(let e=0;e<n;e++)k([.17,.039,2.63],[-6.64,5.06-e*.18,t],d).rotation.z=-.36;for(let e of[-.89,.89])k([.015,.18*n,.013],[-6.61,5.16-.09*n,t+e],p)}let I=new C({color:new ge(1.68,2.14,2.26)});for(let e of[-3.2,3.2])for(let t of[-4.8,.25,2.75]){k([2.44,.12,.29],[e,5.67,t]),k([2.35,.045,.23],[e,5.59,t],u);for(let n of[-.06,.06])k([2.23,.036,.038],[e,5.55,t+n],I,!1);for(let n of[-1.06,-.53,0,.53,1.06])k([.014,.064,.26],[e+n,5.55,t])}for(let e of[.11,5.15])k([13.68,.12,.08],[0,e,-6.78]),k([.08,.12,12.8],[-6.78,e,-.5]),k([.08,.12,8.8],[6.78,e,-2.5]);for(let e of[-4.65,5.1]){for(let t of[.12,.83,.91])k([.72,t<.2?.24:.044,.72],[e,t,-4.1],t<.2?d:f);for(let t of[-.312,.312])k([.024,2,.1],[e+t,1,-3.77],u)}for(let e of[4.68,4.75,4.84]){k([13.68,.036,.05],[0,e,-6.73],u);for(let t=-6;t<7;t+=1.5)k([.036,.067,.09],[t,e,-6.73])}for(let e of[-.32,.32])k([.046,2.85,.06],[6.19+e,4.38,-6.72]);k([.92,.24,.14],[6.2,2.81,-6.755]);for(let e of[-.325,-.16,0,.16,.325])k([.014,.18,.09],[6.2+e,2.8,-6.65]);for(let e of[-.52,.52])for(let t of[.78,1.42]){k([.052,.18,.052],[e,.203,t],p),k([.093,.054,.106],[e,.15,t],u);for(let n of[-.041,.041])k([.008,.085,.063],[e+n,.096,t],p);for(let[n,i,a]of[[.072,.067,d],[.032,.095,p],[.016,.101,f]]){let o=new r(new j(n,n,i,24),a);o.rotation.z=Math.PI/2,o.position.set(e,.072,t),o.layers.enable(1),o.castShadow=!0,O.add(o)}}for(let e of[.32,1.04]){let t=e>.5?1.3:1.16,n=e>.5?.9:.78;for(let r of[-1,1]){k([t,.013,.014],[0,e+.022,1.1+r*n/2],p),k([.018,.063,n],[r*t/2,e+.04,1.1],u);for(let t of[-.53,.53])k([.02,.02,.018],[t,e-.015,1.1+r*n/2],f)}}for(let e of[.84,1.36])k([.134,.023,.023],[-.712,1.035,e],p);k([.042,.042,.558],[-.765,1.035,1.1],d),k([.88,.15,.61],[.04,.91,1.1],u),k([.83,.122,.014],[.04,.91,1.41],d),k([.26,.023,.042],[.04,.91,1.44],p);for(let e=0;e<7;e++)k([.128,.007,.006],[.342,.875+e*.012,1.42],u);for(let e=0;e<4;e++){let t=new r(new F(.206+e*.01,.012,7,48),d);t.rotation.set(Math.PI/2+.015*e,.035*e,0),t.position.set(.22,.37+.024*e,1.1),t.layers.enable(1),t.castShadow=!0,O.add(t)}Yt(O),y([.35,6,9],[7,3,-2.5],s),t.fixedBox(new z(0,3,8.5),new z(7,3,.175),!1),t.fixedBox(new z(-7,3,7.25),new z(.175,3,1.25),!1),t.fixedBox(new z(7,3,5.25),new z(.175,3,3.25),!1),t.fixedBox(new z(0,6.05,.75),new z(7.2,.2,7.95),!1),y([.7,5.8,.7],[-4.65,2.9,-4.1],s),y([.65,5.8,.65],[5.1,2.9,-4.1],s);for(let e=-6;e<=4;e+=2.5)y([14,.35,.35],[0,5.6,e],s);y([7.4,.04,.28],[-3.1,5.22,1.1],d,!1,!1);for(let e of[-6.2,-3.8,-1.4,.4])y([.03,.36,.03],[e,5.41,1],d,!1,!1),y([.03,.36,.03],[e,5.41,1.2],d,!1,!1);for(let e=-6;e<=6;e+=2)y([.012,.004,16],[e,.003,0],_,!1,!1);for(let e=-6;e<=8;e+=2)y([14,.004,.012],[0,.003,e],_,!1,!1);y([1.3,.09,.9],[0,1.04,1.1],u),y([1.16,.07,.78],[0,.32,1.1],u);for(let e of[-.52,.52])for(let n of[.78,1.42])y([.045,.73,.045],[e,.66,n],u),t.fixedBox(new z(e,.145,n),new z(.055,.145,.073));y([1.7,.1,.85],[5.45,.86,.25],u);for(let e of[4.8,6.1])for(let t of[-.05,.55])y([.07,.81,.07],[e,.405,t],u);y([.7,.11,.48],[5.4,.96,.3],h);let L=new g;L.position.set(5.96,.91,.04),e.add(L);let te=new r(new j(.095,.11,.03,20),d);te.position.y=.015,te.castShadow=te.receiveShadow=!0,L.add(te);let R=new r(new j(.01,.01,.32,10),f);R.position.set(.03,.17,0),R.rotation.z=-.22,L.add(R);let ne=new r(new j(.009,.009,.28,10),f);ne.position.set(-.05,.36,.03),ne.rotation.set(.18,0,.58),L.add(ne);let V=new r(new be(.085,.13,20,1,!0),Ct(new S({color:`#465244`,roughness:.45,metalness:.55,side:2}),i));V.position.set(-.18,.41,.07),V.rotation.z=.35,L.add(V);let U=new r(new N(.026,10,8),new S({color:`#f3cf98`,emissive:`#d6ae72`,emissiveIntensity:1.8}));U.position.set(-.19,.37,.07),L.add(U);let W=new ee(`#ffc480`,2.5,3.8,2);W.position.set(5.74,1.24,.12),e.add(W);for(let[t,[n,i,a]]of[[4.92,.928,.02],[4.94,.966,.04],[4.9,1.004,.01]].entries()){let o=new r(new j(.115,.115,.034,24),p);o.position.set(n,i,a),o.rotation.y=t*.8,o.castShadow=o.receiveShadow=!0,e.add(o)}y([.55,1.3,.72],[-5.85,.65,-2.65],u);for(let e=.2;e<1.3;e+=.3)y([.5,.02,.02],[-5.85,e,-2.28],_,!1,!1),y([.13,.025,.035],[-5.85,e+.12,-2.26],u,!1,!1);y([1.3,2,.65],[-5.9,1,-5.9],u);for(let e=.25;e<2;e+=.4)y([1.18,.025,.02],[-5.9,e,-5.56],_,!1,!1),y([.2,.022,.06],[-5.9,e+.15,-5.53],u,!1,!1);let re=qt(e,Zt(`ROOM 04`,`AUDIOVISUAL RESEARCH / LEVEL -02`)),G=new r(new T(1.5,.375),Ct(new S({map:re??null,roughness:.9}),i));G.position.set(-4.4,3.9,-6.81),e.add(G),y([1.08,2.66,.08],[6.2,1.33,-6.79],d,!1,!1),y([.92,2.54,.05],[6.2,1.27,-6.765],u,!1,!1),y([.18,.42,.06],[6.2,1.82,-6.755],_,!1,!1),y([.09,.03,.08],[5.86,1.18,-6.73],f,!1,!1);let K=qt(e,Zt(`SECTOR 05`,`RESTRICTED OPTICS ARCHIVE`,`#272d28`,`#d3d1bc`)),q=new r(new T(.42,.105),Ct(new S({map:K??null,roughness:.85}),i));q.position.set(6.2,1.42,-6.735),e.add(q),y([.7,.1,.1],[6.2,2.8,-6.73],new S({color:`#882618`,emissive:`#d9230d`,emissiveIntensity:5.5}),!1,!1);let ie=new ee(`#ff3914`,9,5,2);ie.position.set(6.1,2.7,-6.3),e.add(ie),e.add(new n(`#9ac5ef`,`#856b54`,.145));let J=new ve(`#ffe9c9`,7.45);J.name=`Clerestory`,J.position.fromArray(nt.sun).multiplyScalar(14),J.castShadow=!0,J.shadow.mapSize.setScalar(2048),Object.assign(J.shadow.camera,{left:-10.5,right:10.5,bottom:-10.5,top:10.5,near:1,far:36}),J.shadow.camera.updateProjectionMatrix(),J.shadow.radius=2.35,J.shadow.bias=-15e-5,J.shadow.normalBias=.012,e.add(J);let Y=new ee(`#a8cfff`,6.7,12,2);Y.position.set(-3.2,5.3,.25),e.add(Y),Yt(v);let oe=[];for(let[n,i]of[[0,[2.65,.46,-2]],[1,[-2.45,.33,-3.5]]]){let a=new g;a.position.set(i[0],i[1],i[2]),e.add(a);let o=n===0?new z(.45,.45,.45):new z(.38,.32,.38),s=new r(new pe(o.x*2,o.y*2,o.z*2,2,.012),h);s.castShadow=s.receiveShadow=!0,s.layers.enable(1),a.add(s);for(let e of[-o.x+.03,o.x-.03]){let t=new r(new X(.05,o.y*2+.01,o.z*2+.02),u);t.position.x=e,t.layers.enable(1),a.add(t)}for(let e of[-1,1]){for(let t of[-o.y+.046,o.y-.046]){let n=new r(new pe(o.x*2,.085,.038,1,.006),h);n.position.set(0,t,e*o.z),a.add(n);for(let n of[-o.x+.048,o.x-.048]){let i=new r(new N(.013,8,6),p);i.position.set(n,t,e*(o.z+.019)),a.add(i)}}let t=new r(new pe(.24,.055,.04,1,.008),d);t.position.set(e*o.x,o.y*.34,0),t.rotation.y=Math.PI*.5,a.add(t)}Yt(a),oe.push(t.dynamic(`crate${n}`,`Equipment crate`,a,o,3))}return{props:oe,dispose:()=>Jt(e)}}var tn=class{physics;root=new g;breakables=new Map;fragments=[];objects=[];breaks=0;maxFragments=64;onBreak;onImpact;pending=new Set;materials=[];textures=[];cardboard;paper;wood;ceramic;leaf;metal;dark;constructor(e,t,n){this.physics=t,this.root.name=`Archive office props`,e.add(this.root);let r=(e,t=0,r)=>{let i=Ct(new S({color:e,roughness:.83,metalness:t,map:r??null,side:2,shadowSide:2}),n);return this.materials.push(i),i},i;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=128,e.height=192;let t=e.getContext(`2d`);t.fillStyle=`#dad6bd`,t.fillRect(0,0,128,192),t.fillStyle=`#343b35`,t.fillRect(12,17,64,8),t.fillStyle=`#7e8274`;for(let e=42;e<165;e+=9)t.fillRect(12,e,e%3?103:70,2);t.fillStyle=`#883c31`,t.fillRect(69,151,40,16),i=new K(e),i.colorSpace=H,this.textures.push(i)}this.cardboard=r(`#8c7654`),this.paper=r(`#e6e0c9`,0,i),this.wood=r(`#675b43`),this.ceramic=r(`#a29c82`),this.leaf=r(`#485641`),this.metal=r(`#4b554e`,.6),this.dark=r(`#232c28`,.35),this.ceramic.roughness=.34,this.metal.roughness=.4,this.leaf.roughness=.49,this.leaf.color.set(`#405b34`),this.populate(),t.impacts.add(this.impact),t.beforeStep.add(this.beforeStep),t.afterStep.add(this.afterStep),t.onReset.add(this.resetObject)}mesh(e,t,n,i){let a=new r(new pe(t[0],t[1],t[2],1,Math.min(.012,Math.min(...t)*.22)),i);return a.position.set(n[0],n[1],n[2]),a.castShadow=a.receiveShadow=!0,a.layers.enable(1),e.add(a),a}prop(e,t,n,r,i,a){let o=new g;o.position.set(n[0],n[1],n[2]),this.root.add(o);let s=this.physics.dynamic(e,t,o,new z(...r),i);return this.objects.push(s),a&&this.breakables.set(e,{object:s,kind:a,armedAt:this.physics.simulationTime+.35}),s}populate(){let t=this.prop(`archive-carton`,`Archive carton`,[-3.8,.31,-1.4],[.38,.3,.28],.9,`carton`);this.mesh(t.mesh,[.76,.6,.56],[0,0,0],this.cardboard),this.mesh(t.mesh,[.79,.055,.59],[0,.285,0],this.cardboard),this.mesh(t.mesh,[.27,.16,.006],[0,.07,.283],this.paper),this.mesh(t.mesh,[.16,.025,.008],[0,.17,.29],this.dark);let n=this.prop(`transit-crate`,`Transit crate`,[3.7,.44,-4.4],[.42,.42,.38],2.4,`crate`);this.mesh(n.mesh,[.82,.82,.74],[0,0,0],this.wood);for(let e of[-.32,.32])this.mesh(n.mesh,[.09,.86,.79],[e,0,0],this.cardboard);this.mesh(n.mesh,[.26,.19,.01],[0,.04,.383],this.paper);let i=this.prop(`ceramic-planter`,`Ceramic planter`,[1.8,.38,-4.4],[.32,.36,.32],1.6,`planter`),a=new U([[.02,-.35],[.225,-.35],[.243,-.331],[.25,-.235],[.307,.26],[.32,.27],[.32,.33],[.31,.35],[.289,.35],[.285,.332],[.278,.27],[.268,.23]].map(([e,t])=>new B(e,t)),48),o=new r(a,this.ceramic),s=new r(new j(.276,.26,.045,40),this.dark);s.position.y=.27;let c=[];for(let e=0;e<26;e++){let t=e*2.39996,n=e/26,r=.43+.28*n+.06*Math.sin(e*17),i=.4-.31*n,a=new T(1,1,4,12),o=a.attributes.position;for(let t=0;t<o.count;t++){let a=o.getX(t)*2,s=o.getY(t)+.5,c=(.045+e%3*.025)*(.018+Math.sin(Math.PI*s**1.4)),l=r*s-(1-n)*.34*s*s*s;o.setXYZ(t,a*c+.045*s*s,.28+l+c*Math.abs(a)*.3,.03+i*s*s)}a.rotateY(t),a.computeVertexNormals(),c.push(a)}let l=new r(le(c),this.leaf);for(let e of c)e.dispose();for(let e of[o,s,l])e.layers.enable(1),e.castShadow=e.receiveShadow=!0,i.mesh.add(e);this.physics.addCollider(i,new z(.28,.24,.28),new z(0,.53,0));for(let{object:t}of this.breakables.values())for(let n=0;n<t.body.numColliders();n++){let r=t.body.collider(n);r.setActiveEvents(e.ActiveEvents.CONTACT_FORCE_EVENTS),r.setContactForceEventThreshold(40)}let u=this.prop(`office-stool`,`Steel stool`,[3.8,.46,1.8],[.32,.45,.32],3);this.mesh(u.mesh,[.63,.09,.63],[0,.4,0],this.dark);for(let e of[-.25,.25])for(let t of[-.25,.25])this.mesh(u.mesh,[.045,.85,.045],[e,-.025,t],this.metal);for(let e of[-1,1]){this.mesh(u.mesh,[.5,.027,.029],[0,-.19,e*.25],this.metal),this.mesh(u.mesh,[.029,.027,.5],[e*.25,-.19,0],this.metal),this.mesh(u.mesh,[.54,.065,.016],[0,.33,e*.25],this.metal);for(let t of[-.25,.25])this.mesh(u.mesh,[.055,.06,.055],[e*.25,-.42,t],this.dark)}let d=this.prop(`waste-bin`,`Steel waste bin`,[-4.7,.37,1.3],[.28,.36,.28],1.7);this.mesh(d.mesh,[.56,.04,.56],[0,-.33,0],this.dark);for(let e of[-.26,.26])this.mesh(d.mesh,[.04,.72,.56],[e,0,0],this.metal);for(let e of[-.26,.26])this.mesh(d.mesh,[.48,.72,.04],[0,0,e],this.metal);for(let e of[-1,1]){this.mesh(d.mesh,[.58,.044,.054],[0,.335,e*.26],this.dark),this.mesh(d.mesh,[.054,.044,.58],[e*.26,.335,0],this.dark);for(let t=-2;t<=2;t++)this.mesh(d.mesh,[.02,.56,.015],[t*.083,0,e*.28],this.metal)}let f=this.prop(`file-caddy`,`Document caddy`,[4.8,.26,-1.5],[.34,.25,.25],1.4);this.mesh(f.mesh,[.68,.06,.5],[0,-.22,0],this.metal);for(let e of[-.31,.31])this.mesh(f.mesh,[.06,.47,.5],[e,0,0],this.metal);for(let e=0;e<5;e++)this.mesh(f.mesh,[.075,.4,.41],[-.22+e*.11,.01,0],e%2?this.cardboard:this.paper);this.objects.forEach(e=>e.mesh.traverse(t=>{t.userData.physicalId=e.id}))}impact=e=>{if(this.onImpact&&e.impulse>.45&&e.relativeVelocity.lengthSq()>.6)for(let t of this.objects){if(!t.active)continue;let n=!1;for(let r=0;r<t.body.numColliders();r++){let i=t.body.collider(r).handle;if(i===e.collider1||i===e.collider2){n=!0;break}}if(n){let n=this.breakables.get(t.id);this.onImpact(e.impulse,n?n.kind:`metal`);break}}if(!(e.relativeVelocity.lengthSq()<3.5**2))for(let[t,n]of this.breakables){if(!n.object.active||this.physics.simulationTime<n.armedAt)continue;let r=n.object.body,i=!1;for(let t=0;t<r.numColliders();t++){let n=r.collider(t).handle;i||=n===e.collider1||n===e.collider2}i&&e.impulse>Math.max(1.5,r.mass()*1.2)&&this.pending.add(t)}};beforeStep=e=>{for(let t of this.fragments){if(t.previousPosition.copy(t.currentPosition),t.previousRotation.copy(t.currentRotation),t.kind!==`paper`&&t.kind!==`leaf`)continue;let n=this.physics.simulationTime-t.born,r=t.body.linvel(),i=r.x*r.x+r.y*r.y+r.z*r.z;if(n>5&&t.currentPosition.y<.09||n>2.5&&i<.025)continue;let a=n*7+t.body.handle*.7,o=new z(Math.sin(a)*1.8-r.x*.7,7.5-r.y*1.4,Math.cos(a*.7)*1.5-r.z*.7);t.body.applyImpulse(o.multiplyScalar(t.body.mass()*e),!0),t.body.applyTorqueImpulse({x:Math.sin(a)*4e-5,y:1e-5,z:Math.cos(a)*4e-5},!0)}};afterStep=()=>{for(let e of this.pending){let t=this.breakables.get(e);t?.object.active&&this.breakApart(t)}this.pending.clear();for(let e=this.fragments.length-1;e>=0;e--){let t=this.fragments[e];this.physics.simulationTime-t.born>26||t.body.translation().y<-3?this.removeFragment(e):(t.currentPosition.copy(t.body.translation()),t.currentRotation.copy(t.body.rotation()))}};breakApart({object:t,kind:n}){let i=t.currentPosition.clone(),a=t.currentRotation.clone(),o=new z().copy(t.body.linvel()).clampLength(0,5);this.physics.held===t&&this.physics.release(),t.active=!1,t.mesh.visible=!1,t.body.setEnabled(!1),this.breaks++,this.onBreak?.(n,i.clone());let s=n===`carton`?18:n===`crate`?12:16;for(let c=0;c<s;c++){for(;this.fragments.length>=this.maxFragments;)this.removeFragment(0);let s=n===`carton`&&c>=6,l=n===`planter`&&c>=10,u=s?`paper`:l?`leaf`:n===`carton`?`cardboard`:n===`crate`?`wood`:`ceramic`,d=c*2.39996,f=new z(Math.sin(d),c%5/4-.3,Math.cos(d)).normalize(),p=s?[.24,.005,.32]:l?[.11,.009,.28]:n===`crate`?[.1,.07,.66]:n===`carton`?[.45,.012,.3]:[.14,.04,.19],m=new X(p[0],p[1],p[2],s?3:1,1,s?3:1);if(s){let e=m.attributes.position;for(let t=0;t<e.count;t++)e.setY(t,e.getY(t)+Math.abs(e.getX(t))*.17+Math.sin(e.getZ(t)*20)*.01);m.computeVertexNormals()}let h=s?this.paper:l?this.leaf:n===`carton`?this.cardboard:n===`crate`?this.wood:this.ceramic,g=new r(m,h);g.name=`${t.id}/${u}/${c}`,g.castShadow=g.receiveShadow=!0,g.layers.enable(1),g.position.copy(i).add(f.clone().multiplyScalar(.24).applyQuaternion(a)),g.quaternion.setFromEuler(new x(c*.41,d,c*.63)).premultiply(a),this.root.add(g);let _=this.physics.world.createRigidBody(e.RigidBodyDesc.dynamic().setTranslation(g.position.x,g.position.y,g.position.z).setRotation(g.quaternion).setCcdEnabled(!0).setLinearDamping(s||l?.35:.6).setAngularDamping(1.1));this.physics.world.createCollider(e.ColliderDesc.cuboid(p[0]/2,Math.max(.008,p[1]/2),p[2]/2).setMass(s||l?.015:.12).setFriction(.75).setRestitution(.15).setCollisionGroups(131073),_),_.setLinvel(o.clone().addScaledVector(f,s||l?2.5:2).add(new z(0,s?3.2:1.9,0)),!0),_.setAngvel({x:Math.sin(d)*5,y:2,z:Math.cos(d)*5},!0),this.fragments.push({owner:t.id,kind:u,mesh:g,body:_,born:this.physics.simulationTime,previousPosition:g.position.clone(),currentPosition:g.position.clone(),previousRotation:g.quaternion.clone(),currentRotation:g.quaternion.clone()})}}update(){let e=this.physics.interpolationAlpha;for(let t of this.fragments)t.mesh.position.lerpVectors(t.previousPosition,t.currentPosition,e),t.mesh.quaternion.slerpQuaternions(t.previousRotation,t.currentRotation,e)}removeFragment(e){let[t]=this.fragments.splice(e,1);this.physics.world.removeRigidBody(t.body),t.mesh.removeFromParent(),t.mesh.geometry.dispose()}resetObject=e=>{this.pending.delete(e.id);let t=this.breakables.get(e.id);t&&(t.armedAt=this.physics.simulationTime+.35);for(let t=this.fragments.length-1;t>=0;t--)this.fragments[t].owner===e.id&&this.removeFragment(t)};dispose(){for(this.physics.impacts.delete(this.impact),this.physics.beforeStep.delete(this.beforeStep),this.physics.afterStep.delete(this.afterStep),this.physics.onReset.delete(this.resetObject);this.fragments.length;)this.removeFragment(0);for(let e of this.objects){this.physics.held===e&&this.physics.release(),this.physics.world.removeRigidBody(e.body);let t=this.physics.objects.indexOf(e);t>=0&&this.physics.objects.splice(t,1)}this.root.traverse(e=>{e instanceof r&&e.geometry.dispose()}),this.materials.forEach(e=>e.dispose()),this.textures.forEach(e=>e.dispose()),this.root.removeFromParent()}};function nn(e,t,n=`#232a25`,r=`#d6d3be`){if(typeof document>`u`)return;let i=document.createElement(`canvas`);i.width=512,i.height=160;let a=i.getContext(`2d`);a.fillStyle=n,a.fillRect(0,0,512,160),a.strokeStyle=r,a.lineWidth=4,a.strokeRect(8,8,496,144),a.fillStyle=r,a.font=`bold 42px Arial`,a.fillText(e,24,68),a.font=`20px monospace`,a.fillText(t,24,118);let o=new K(i);return o.colorSpace=H,o}var rn=class{physics;root=new g;objects=[];shards=[];mirrorObject;prismObject;totemObject;hazerObject;glassVesselObject;glassBreaks=0;hazeEnabled=!0;onBreak;onImpact;glassArmedAt=.35;pendingGlassBreak=!1;time=0;materials=[];textures=[];shardMaterial;vaporPoints;vaporOffsets=Array.from({length:24},(e,t)=>({phase:t/24*Math.PI*2,driftX:Math.sin(t*4.1)*.14,driftZ:-.32-t%5*.08}));reduced=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;tempCenter=new z;tempNormal=new z;tempRight=new z;tempUp=new z;nozzleWorld=new z;constructor(t,n,i){this.physics=n,this.root.name=`Optical studio props`,t.add(this.root);let a=(e,t=!0)=>{let n=new S(e);return t&&Ct(n,i),this.materials.push(n),n},o=a({color:`#202723`,roughness:.48,metalness:.72}),s=a({color:`#b7bcb4`,roughness:.24,metalness:.88}),c=a({color:`#8f968d`,roughness:.34,metalness:.78}),l=a({color:`#be9854`,roughness:.28,metalness:.86}),u=a({color:`#1b201e`,roughness:.62,metalness:.45}),d=a({color:`#454f41`,roughness:.64,metalness:.48}),f=a({color:`#e2eae8`,roughness:.04,metalness:.96}),p=new S({color:`#d8f3ff`,emissive:`#6ad2f0`,emissiveIntensity:.35,roughness:.08,metalness:.15,transparent:!0,opacity:.68}),m=new S({color:`#ffae42`,emissive:`#e07b1a`,emissiveIntensity:.38,roughness:.14,transparent:!0,opacity:.54,side:2}),h=new S({color:`#38d9f5`,emissive:`#149bb8`,emissiveIntensity:.34,roughness:.14,transparent:!0,opacity:.52,side:2}),_=a({color:`#b8dfd4`,emissive:`#4d7a6e`,emissiveIntensity:.18,roughness:.12,metalness:.2,transparent:!0,opacity:.78});this.shardMaterial=a({color:`#cdebe3`,emissive:`#5d8a7e`,emissiveIntensity:.22,roughness:.1,metalness:.25,side:2,shadowSide:2});let y=new S({color:`#e89e3c`,emissive:`#e8891e`,emissiveIntensity:1.8});this.materials.push(p,m,h,y);let b=(e,t,n,i,a=!0)=>{let o=new r(new X(t[0],t[1],t[2]),i);return o.position.set(n[0],n[1],n[2]),o.castShadow=a,o.receiveShadow=!0,a&&o.layers.enable(1),e.add(o),o},x=(e,t,n,r,i,a=0)=>{let o=new g;o.position.set(n[0],n[1],n[2]),a!==0&&(o.rotation.y=a),this.root.add(o);let s=this.physics.dynamic(e,t,o,new z(r[0],r[1],r[2]),i);return a!==0&&(this.physics.place(s,o.position,o.quaternion,!1),s.homeRotation.copy(o.quaternion)),this.objects.push(s),s};this.mirrorObject=x(`studio-mirror`,`Studio mirror`,[-3.6,.84,-3.1],[.44,.82,.3],4.5,.58),this.mirrorObject.body.setAngularDamping(2.2);let C=this.mirrorObject.mesh;b(C,[.96,.05,.07],[0,-.75,0],o);for(let e of[-.44,.44]){b(C,[.065,.05,.58],[e,-.75,0],o),b(C,[.045,1.38,.045],[e*1.04,-.06,-.02],s);let t=new r(new j(.026,.026,.035,14),l);t.rotation.z=Math.PI/2,t.position.set(e*1.11,.14,-.02),C.add(t);for(let t of[-.24,.24]){let n=new r(new j(.032,.032,.024,14),o);n.rotation.z=Math.PI/2,n.position.set(e,-.79,t),n.layers.enable(1),C.add(n)}}b(C,[.92,1.2,.036],[0,.14,-.02],c);let w=new r(new T(.86,1.14),f);w.name=`Optical mirror`,w.position.set(0,.14,.001),w.receiveShadow=!0,w.layers.enable(1),C.add(w);let ee=nn(`SPECULAR // M-01`,`FIRST-SURFACE OPTICAL MIRROR`);ee&&this.textures.push(ee);let D=new r(new T(.42,.13),a({map:ee??null,roughness:.85}));D.rotation.y=Math.PI,D.position.set(0,.14,-.04),C.add(D),this.prismObject=x(`optical-prism`,`Optical filter stand`,[1.85,.44,.85],[.27,.42,.27],2.6,-.38),this.prismObject.body.setAngularDamping(2),this.physics.addCollider(this.prismObject,new z(.035,.36,.035),new z(-.24,.56,0)),this.physics.addCollider(this.prismObject,new z(.23,.032,.035),new z(0,1.05,0));let O=this.prismObject.mesh,k=new r(new j(.25,.28,.045,24),o);k.position.y=-.395,k.castShadow=k.receiveShadow=!0,k.layers.enable(1),O.add(k);let A=new r(new j(.022,.026,1.28,16),s);A.position.set(-.24,.26,0),A.castShadow=!0,A.layers.enable(1),O.add(A);let M=new r(new j(.038,.038,.07,16),l);M.rotation.z=Math.PI/2,M.position.set(-.21,.81,0),M.layers.enable(1),O.add(M);let I=new r(new F(.225,.02,10,44),o);I.position.set(0,.81,0),I.castShadow=!0,I.layers.enable(1),O.add(I);let te=new r(new j(.058,.058,.37,3),p);te.position.set(0,.81,0),O.add(te);let ne=new r(new R(.195,24,Math.PI*.55,Math.PI*.9),m);ne.position.set(-.015,.81,-.004),O.add(ne);let B=new r(new R(.195,24,-Math.PI*.45,Math.PI*.9),h);B.position.set(.015,.81,.004),O.add(B),this.totemObject=x(`shadow-totem`,`Calibration sculpture`,[-1.55,.43,-1.85],[.24,.41,.24],2.2,.32);let V=this.totemObject.mesh;b(V,[.46,.06,.46],[0,-.38,0],l),b(V,[.34,.05,.34],[0,-.33,0],o),b(V,[.11,.44,.11],[0,-.1,0],u);let H=new r(new F(.185,.034,12,36),u);H.position.set(0,.19,0),H.castShadow=H.receiveShadow=!0,H.layers.enable(1),V.add(H),b(V,[.44,.036,.04],[0,.19,0],l),this.hazerObject=x(`haze-machine`,`Studio hazer`,[4.55,.23,1.05],[.28,.21,.2],3.2,-2.15);let U=this.hazerObject.mesh;b(U,[.54,.36,.38],[0,-.02,0],d),b(U,[.32,.03,.03],[0,.2,0],o),b(U,[.03,.05,.03],[-.14,.17,0],o),b(U,[.03,.05,.03],[.14,.17,0],o);let W=new r(new j(.036,.048,.08,18),l);W.rotation.x=Math.PI/2,W.position.set(0,.05,-.22),W.layers.enable(1),U.add(W);let re=new r(new N(.012,10,8),y);re.position.set(.19,.09,-.195),U.add(re);let G=nn(`ATMOS // H-04`,`OPTICAL HAZE GENERATOR`,`#252c24`,`#d8d4be`);G&&this.textures.push(G);let q=new r(new T(.32,.1),a({map:G??null,roughness:.86}));q.position.set(-.04,.02,.192),U.add(q);let ie;if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=32,e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,1,16,16,16);n.addColorStop(0,`rgba(255,255,255,0.32)`),n.addColorStop(.45,`rgba(255,255,255,0.12)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),ie=new K(e),this.textures.push(ie)}let ae=new L;ae.setAttribute(`position`,new P(new Float32Array(72),3));let J=new v({color:`#cfd8ce`,map:ie??null,size:.36,transparent:!0,opacity:.065,depthWrite:!1,blending:2});this.materials.push(J),this.vaporPoints=new E(ae,J),this.vaporPoints.frustumCulled=!1,U.add(this.vaporPoints),this.glassVesselObject=x(`glass-vessel`,`Optical glass case`,[2.2,.27,2.3],[.23,.25,.23],1.3,.2);let Y=this.glassVesselObject.mesh;b(Y,[.44,.045,.44],[0,-.225,0],o),b(Y,[.44,.035,.44],[0,.225,0],o);for(let e of[-.2,.2])for(let t of[-.2,.2])b(Y,[.024,.44,.024],[e,0,t],c);for(let[e,t]of[[-.08,-.05],[.09,-.04],[0,.09]]){let n=new r(new j(.058,.058,.39,18),_);n.position.set(e,0,t),n.castShadow=n.receiveShadow=!0,n.layers.enable(1),Y.add(n)}for(let t=0;t<this.glassVesselObject.body.numColliders();t++){let n=this.glassVesselObject.body.collider(t);n.setActiveEvents(e.ActiveEvents.CONTACT_FORCE_EVENTS),n.setContactForceEventThreshold(36)}this.glassArmedAt=this.physics.simulationTime+.35,this.objects.forEach(e=>e.mesh.traverse(t=>{t.userData.physicalId=e.id})),n.impacts.add(this.handleImpact),n.beforeStep.add(this.beforeStep),n.afterStep.add(this.afterStep),n.onReset.add(this.handleReset)}getMirrorPlane(){if(!this.mirrorObject.active)return null;let e=this.mirrorObject.mesh;return e.updateMatrixWorld(!0),this.tempCenter.set(0,.14,.003).applyMatrix4(e.matrixWorld),this.tempNormal.set(0,0,1).applyQuaternion(e.quaternion).normalize(),this.tempRight.set(1,0,0).applyQuaternion(e.quaternion).normalize(),this.tempUp.set(0,1,0).applyQuaternion(e.quaternion).normalize(),{center:this.tempCenter.clone(),normal:this.tempNormal.clone(),right:this.tempRight.clone(),up:this.tempUp.clone(),halfWidth:.43,halfHeight:.57,bodyHandle:this.mirrorObject.body.handle}}getPrismVolume(){if(!this.prismObject.active)return null;let e=this.prismObject.mesh;return e.updateMatrixWorld(!0),{active:!0,center:new z(0,.81,0).applyMatrix4(e.matrixWorld),normal:new z(0,0,1).applyQuaternion(e.quaternion).normalize(),axis:new z(1,0,0).applyQuaternion(e.quaternion).normalize(),radius:.23,strength:1,bodyHandle:this.prismObject.body.handle}}getHazerNozzle(e=this.nozzleWorld){return this.hazerObject.mesh.updateMatrixWorld(!0),e.set(0,.05,-.24).applyMatrix4(this.hazerObject.mesh.matrixWorld)}handleImpact=e=>{if(this.onImpact&&e.impulse>.45&&e.relativeVelocity.lengthSq()>.6)for(let t of this.objects){if(!t.active)continue;let n=!1;for(let r=0;r<t.body.numColliders();r++){let i=t.body.collider(r).handle;if(i===e.collider1||i===e.collider2){n=!0;break}}if(n){this.onImpact(e.impulse,t===this.glassVesselObject?`glass`:`metal`);break}}if(!this.glassVesselObject.active||this.physics.simulationTime<this.glassArmedAt||e.relativeVelocity.lengthSq()<3.4**2)return;let t=this.glassVesselObject.body,n=!1;for(let r=0;r<t.numColliders();r++){let i=t.collider(r).handle;n||=i===e.collider1||i===e.collider2}n&&e.impulse>Math.max(1.5,t.mass()*1.1)&&(this.pendingGlassBreak=!0)};beforeStep=()=>{for(let e of this.shards)e.previousPosition.copy(e.currentPosition),e.previousRotation.copy(e.currentRotation)};afterStep=()=>{this.pendingGlassBreak&&this.glassVesselObject.active&&(this.pendingGlassBreak=!1,this.shatterGlassVessel());for(let e=this.shards.length-1;e>=0;e--){let t=this.shards[e];this.physics.simulationTime-t.born>24||t.body.translation().y<-3?this.removeShard(e):(t.currentPosition.copy(t.body.translation()),t.currentRotation.copy(t.body.rotation()))}};shatterGlassVessel(){let t=this.glassVesselObject,n=t.currentPosition.clone(),i=t.currentRotation.clone(),a=new z().copy(t.body.linvel()).clampLength(0,5);this.physics.held===t&&this.physics.release(),t.active=!1,t.mesh.visible=!1,t.body.setEnabled(!1),this.glassBreaks++,this.onBreak?.(`glass`,n.clone());for(let o=0;o<14;o++){let s=o*2.39996,c=new z(Math.sin(s),o%4*.25-.15,Math.cos(s)).normalize(),l=[.09+o%3*.03,.012,.13+(o+1)%3*.03],u=new X(l[0],l[1],l[2]),d=new r(u,this.shardMaterial);d.name=`glass-vessel/shard/${o}`,d.castShadow=d.receiveShadow=!0,d.layers.enable(1),d.position.copy(n).add(c.clone().multiplyScalar(.16).applyQuaternion(i)),d.quaternion.setFromEuler(new x(o*.5,s,o*.8)).premultiply(i),this.root.add(d);let f=this.physics.world.createRigidBody(e.RigidBodyDesc.dynamic().setTranslation(d.position.x,d.position.y,d.position.z).setRotation(d.quaternion).setCcdEnabled(!0).setLinearDamping(.45).setAngularDamping(.95));this.physics.world.createCollider(e.ColliderDesc.cuboid(l[0]/2,.008,l[2]/2).setMass(.05).setFriction(.6).setRestitution(.28).setCollisionGroups(131073),f),f.setLinvel(a.clone().addScaledVector(c,2.3).add(new z(0,1.8,0)),!0),f.setAngvel({x:Math.sin(s)*6,y:3,z:Math.cos(s)*6},!0),this.shards.push({owner:t.id,mesh:d,body:f,born:this.physics.simulationTime,previousPosition:d.position.clone(),currentPosition:d.position.clone(),previousRotation:d.quaternion.clone(),currentRotation:d.quaternion.clone()})}}removeShard(e){let[t]=this.shards.splice(e,1);this.physics.world.removeRigidBody(t.body),t.mesh.removeFromParent(),t.mesh.geometry.dispose()}handleReset=e=>{if(e===this.glassVesselObject){this.pendingGlassBreak=!1,this.glassArmedAt=this.physics.simulationTime+.35;for(let e=this.shards.length-1;e>=0;e--)this.removeShard(e)}};update(e=1/60){this.time+=Math.min(Math.max(e,0),.1);let t=this.physics.interpolationAlpha;for(let e of this.shards)e.mesh.position.lerpVectors(e.previousPosition,e.currentPosition,t),e.mesh.quaternion.slerpQuaternions(e.previousRotation,e.currentRotation,t);let n=this.hazeEnabled&&!this.reduced&&this.hazerObject.active;if(this.vaporPoints.visible=n,n){let e=this.vaporPoints.geometry.getAttribute(`position`);for(let t=0;t<24;t++){let n=this.vaporOffsets[t],r=(this.time*.55+n.phase/(Math.PI*2))%1;e.setXYZ(t,Math.sin(this.time*1.4+n.phase)*.06+n.driftX*r,.05+r*.38,-.25+n.driftZ*r*2.2)}e.needsUpdate=!0}}dispose(){for(this.physics.impacts.delete(this.handleImpact),this.physics.beforeStep.delete(this.beforeStep),this.physics.afterStep.delete(this.afterStep),this.physics.onReset.delete(this.handleReset);this.shards.length;)this.removeShard(0);for(let e of this.objects){this.physics.held===e&&this.physics.release(),this.physics.world.removeRigidBody(e.body);let t=this.physics.objects.indexOf(e);t>=0&&this.physics.objects.splice(t,1)}this.root.traverse(e=>{(e instanceof r||e instanceof E)&&e.geometry.dispose()}),this.materials.forEach(e=>e.dispose()),this.textures.forEach(e=>e.dispose()),this.root.removeFromParent()}},an={play:`<path d="m8 5 11 7-11 7z"/>`,pause:`<path d="M8 5v14M16 5v14"/>`,power:`<path d="M12 3v9M7 5.7a8 8 0 1 0 10 0"/>`,reset:`<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/>`,volume:`<path d="m11 5-6 4H2v6h3l6 4zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>`,mute:`<path d="m11 5-6 4H2v6h3l6 4zM16 9l6 6M22 9l-6 6"/>`,expand:`<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>`,move:`<path d="M12 3v18M3 12h18M8 7l4-4 4 4M8 17l4 4 4-4M7 8l-4 4 4 4M17 8l4 4-4 4"/>`,rotate:`<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6M12 8v4l3 2"/>`,plus:`<path d="M12 4v16M4 12h16"/>`,prev:`<path d="M6 6v12M18 6l-8 6 8 6z"/>`,next:`<path d="M18 6v12M6 6l8 6-8 6z"/>`,autofocus:`<path d="M7 4H4v3M17 4h3v3M4 17v3h3M20 17v3h-3"/><circle cx="12" cy="12" r="3"/><path d="M12 7v2M12 15v2M7 12h2M15 12h2"/>`,camera:`<path d="M4 8h3l2-2h6l2 2h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.2"/>`,eye:`<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/>`,eyeOff:`<path d="M3 3l18 18M10.6 10.6a2.5 2.5 0 0 0 3.5 3.5M9.9 5.3A10.4 10.4 0 0 1 12 5c6 0 9.5 7 9.5 7a16.8 16.8 0 0 1-3.2 4.2M6.3 6.3C4 8 2.5 12 2.5 12a16.9 16.9 0 0 0 5.4 5.5A10.5 10.5 0 0 0 12 19c1.5 0 2.9-.4 4.2-1"/>`,sfxOn:`<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>`,sfxOff:`<path d="M4 10v4M8 8v8M12 5v4M12 15v4M16 7v5M20 10v4M3 3l18 18"/>`,target:`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>`,home:`<path d="M3 11.5 12 4l9 7.5M6 10v9h12v-9"/>`,prism:`<path d="M12 4 3.5 19h17zM14.8 10.5 21 8M15.8 12.5 21.5 12M16.8 14.5 21 16"/>`,reel:`<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="6.8" r="1"/><circle cx="16.5" cy="14.6" r="1"/><circle cx="7.5" cy="14.6" r="1"/>`,check:`<path d="m5 12.5 4.5 4.5L19 7.5"/>`},Z=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${an[e]}</svg>`;function on(e,t,n){return e.target!==t||e.detail===0||e.clientX===0&&e.clientY===0?!1:e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}function sn(e=document){let t=[];return e.querySelectorAll(`dialog`).forEach(e=>{let n=t=>{on(t,e,e.getBoundingClientRect())&&e.close()};e.addEventListener(`click`,n),t.push(()=>e.removeEventListener(`click`,n))}),()=>t.forEach(e=>e())}function cn(e){e.classList.remove(`finished`),e.replaceChildren();let t=document.createElement(`h2`);t.textContent=`Graphics paused.`;let n=document.createElement(`p`);n.textContent=`The graphics context was lost.`;let r=document.createElement(`button`);r.type=`button`,r.className=`primary-button`,r.textContent=`Reload room →`,r.addEventListener(`click`,()=>location.reload()),e.append(t,n,r)}var ln=[`demo`,`carousel`,`caustics`,`kinetic`,`theatre`,`chart`],un=class{bindings;root;director;cinemaMode=!1;trialsOpen=!1;activePreset=null;userBeamPreference=!0;snapshotCount=0;afTimer=0;flashTimer=0;toastTimer=0;lastLampPower=null;lastTrialsSummary=``;disposers=[];trialNodes=new Map;constructor(e,t=document){this.bindings=e,this.root=t,this.director=new Oe(e.cameraPosition,e.orbitTarget,e.updateOrbitControls);let n=e.getOptics();this.userBeamPreference=n.beam,this.bindEvents(),this.syncOpticsUI(),this.syncReelUI(),this.syncTrialsUI(),this.syncSfxUI()}el(e){return this.root.getElementById(e)}get reducedMotion(){return typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches}listen(e,t,n,r){e&&(e.addEventListener(t,n,r),this.disposers.push(()=>e.removeEventListener(t,n,r)))}toast(e){if(this.bindings.onToast){this.bindings.onToast(e);return}let t=this.el(`toast`);t&&(t.textContent=e,t.classList.add(`visible`),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>t.classList.remove(`visible`),4200))}bindEvents(){let e=this.bindings.getCanvas(),t=()=>this.director.cancel();this.listen(e,`pointerdown`,t,{passive:!0,capture:!0}),this.listen(e,`wheel`,t,{passive:!0,capture:!0}),this.root.querySelectorAll(`#preset-bar [data-preset]`).forEach(e=>{this.listen(e,`click`,()=>{let t=e.dataset.preset;t&&this.activatePreset(t)})}),this.listen(this.el(`camera-home`),`click`,()=>{this.bindings.isCharacterMode()||(this.clearPresetHighlight(),this.director.resetToHero(this.reducedMotion),this.toast(`Camera framing reset.`))});let n=this.el(`focus-distance`);this.listen(n,`input`,()=>{if(!n)return;let e=Number(n.value);this.clearPresetHighlight(),this.bindings.applyOptics({focusDistance:e}),this.updateFocusReadout(e)}),this.listen(this.el(`autofocus`),`click`,()=>this.triggerAutoFocus());let r=this.el(`throw`);this.listen(r,`input`,()=>{if(!r)return;let e=Number(r.value);this.bindings.applyOptics({fov:e}),this.updateThrowReadout(e)});let i=this.el(`brightness`);this.listen(i,`input`,()=>{if(!i)return;let e=Number(i.value);this.bindings.applyOptics({intensity:e});let t=this.el(`brightness-value`);t&&(t.textContent=`${Math.round(e/12*100)}%`)});let a=this.el(`dispersion`);this.listen(a,`input`,()=>{if(!a)return;let e=Number(a.value);this.clearPresetHighlight(),this.bindings.applyOptics({dispersion:e/100});let t=this.el(`dispersion-value`);t&&(t.textContent=`${Math.round(e)}%`)});let o=this.el(`halation`);this.listen(o,`input`,()=>{if(!o)return;let e=Number(o.value);this.clearPresetHighlight(),this.bindings.applyOptics({halation:e/100});let t=this.el(`halation-value`);t&&(t.textContent=`${Math.round(e)}%`)});let s=this.el(`haze-density`);this.listen(s,`input`,()=>{if(!s)return;let e=Number(s.value);this.clearPresetHighlight(),this.bindings.applyOptics({hazeDensity:e/100});let t=this.el(`haze-value`);t&&(t.textContent=`${Math.round(e)}%`)});let c=this.el(`bounce-gi`);this.listen(c,`input`,()=>{if(!c)return;let e=Number(c.value);this.clearPresetHighlight(),this.bindings.applyOptics({bounceIntensity:e/100});let t=this.el(`bounce-value`);t&&(t.textContent=`${Math.round(e)}%`)});let l=this.el(`beam`);this.listen(l,`change`,()=>{l&&(this.userBeamPreference=l.checked,this.bindings.applyOptics({beam:l.checked}))});let u=this.el(`cinematic`);this.listen(u,`change`,()=>{u&&this.bindings.applyOptics({cinematic:u.checked})});let d=this.el(`low-quality`);this.listen(d,`change`,()=>{if(!d)return;let e=d.checked;this.syncLowQualityOverride(e),this.bindings.applyOptics({lowQuality:e,beam:this.userBeamPreference})}),this.listen(this.el(`power`),`click`,()=>{queueMicrotask(()=>this.syncLampIndicators(this.bindings.getOptics().power))}),this.listen(this.el(`reel-prev`),`click`,()=>{this.bindings.stepReel(-1),this.syncReelUI()}),this.listen(this.el(`reel-next`),`click`,()=>{this.bindings.stepReel(1),this.syncReelUI()});let f=this.el(`source-dialog`);this.root.querySelectorAll(`#source-dialog [data-reel]`).forEach(e=>{this.listen(e,`click`,()=>{let t=e.dataset.reel;t&&((e.id===`demo-source`||e.id===`chart-source`)&&typeof e.onclick==`function`?queueMicrotask(()=>this.syncReelUI()):(f?.close(),Promise.resolve(this.bindings.selectReel(t)).then(()=>this.syncReelUI()).catch(e=>{this.toast(e instanceof Error?e.message:String(e))})))})}),this.listen(this.el(`trials-pill`),`click`,()=>this.setTrialsOpen(!this.trialsOpen)),this.listen(this.el(`trials-close`),`click`,()=>this.setTrialsOpen(!1));let p=this.root.querySelector(`details.advanced`);this.listen(p,`toggle`,()=>{p?.open&&typeof window<`u`&&window.innerWidth<=640&&this.setTrialsOpen(!1)}),this.listen(this.el(`trials-reset`),`click`,()=>{this.bindings.resetTrials?.(),this.syncTrialsUI(),this.toast(`Optical trials reset.`)}),this.listen(this.el(`sfx-toggle`),`click`,()=>this.toggleSfx()),this.listen(this.el(`snapshot-btn`),`click`,()=>this.captureSnapshot()),this.listen(this.el(`cinema-toggle`),`click`,()=>this.setCinemaMode(!this.cinemaMode)),this.listen(this.el(`cinema-exit`),`click`,()=>this.setCinemaMode(!1)),this.bindings.manageDialogBackdrop!==!1&&this.disposers.push(sn(this.root)),this.listen(window,`keydown`,(e=>this.onKeyDown(e)))}onKeyDown(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||this.root.querySelector(`dialog[open]`)||e.target?.closest(`input:not([type="range"]):not([type="checkbox"]),textarea,select,[contenteditable="true"]`))return;let t=this.bindings.isCharacterMode(),n=!!this.bindings.isHoldingObject?.();if(e.code===`Escape`&&this.cinemaMode&&!t)e.preventDefault(),this.setCinemaMode(!1);else if(e.code===`BracketLeft`)e.preventDefault(),this.bindings.stepReel(-1),this.syncReelUI();else if(e.code===`BracketRight`)e.preventDefault(),this.bindings.stepReel(1),this.syncReelUI();else if(!(t||n)){if(e.code>=`Digit1`&&e.code<=`Digit5`&&!e.shiftKey){let t=we[Number(e.code.slice(5))-1];t&&(e.preventDefault(),this.activatePreset(t.id))}else switch(e.code){case`KeyF`:e.preventDefault(),this.triggerAutoFocus();break;case`KeyH`:e.preventDefault(),this.setCinemaMode(!this.cinemaMode);break;case`KeyP`:e.preventDefault(),this.captureSnapshot();break;case`KeyM`:e.preventDefault(),this.toggleSfx();break;case`KeyT`:e.preventDefault(),this.setTrialsOpen(!this.trialsOpen);break;case`Slash`:e.shiftKey&&(e.preventDefault(),this.el(`help-dialog`)?.showModal())}}}activatePreset(e){let t=Te(e);if(!t)return;this.activePreset=t.id,this.root.querySelectorAll(`#preset-bar [data-preset]`).forEach(e=>{let n=e.dataset.preset===t.id;e.classList.toggle(`active`,n),e.setAttribute(`aria-pressed`,String(n))});let n=this.bindings.getOptics();this.userBeamPreference=t.optics.beam,this.bindings.applyPresetStage(t),this.bindings.applyOptics({...t.optics,lowQuality:n.lowQuality}),this.bindings.getReelState().kind!==`capture`&&Promise.resolve(this.bindings.selectReel(t.reel)).catch(()=>{}),this.bindings.isCharacterMode()||this.director.transitionTo(t.cameraPosition,t.cameraTarget,this.reducedMotion),this.setTrialsOpen(!!t.openTrials),this.syncOpticsUI(),this.syncReelUI(),this.syncTrialsUI(),this.toast(`${t.index} · ${t.title}`)}clearPresetHighlight(){this.activePreset&&(this.activePreset=null,this.root.querySelectorAll(`#preset-bar [data-preset]`).forEach(e=>{e.classList.remove(`active`),e.setAttribute(`aria-pressed`,`false`)}))}triggerAutoFocus(){let e=this.bindings.autoFocus(),t=Math.round(Math.max(1,Math.min(18,Number.isFinite(e)?e:7.5))*10)/10;this.bindings.applyOptics({focusDistance:t});let n=this.el(`focus-distance`);n&&(n.value=t.toFixed(1)),this.updateFocusReadout(t);let r=this.el(`autofocus`);return r?.classList.add(`af-locked`),window.clearTimeout(this.afTimer),this.afTimer=window.setTimeout(()=>r?.classList.remove(`af-locked`),680),this.toast(`Focus locked · ${t.toFixed(1)}m`),t}setCinemaMode(e){this.cinemaMode=e,this.root.body.classList.toggle(`cinema-mode`,e);let t=this.el(`cinema-toggle`);t&&(t.setAttribute(`aria-pressed`,String(e)),t.innerHTML=Z(e?`eyeOff`:`eye`));let n=this.el(`cinema-exit`);n&&(n.hidden=!e)}setTrialsOpen(e){if(this.trialsOpen=e,e&&typeof window<`u`&&window.innerWidth<=640){let e=this.root.querySelector(`details.advanced`);e?.open&&(e.open=!1)}let t=this.el(`trials-card`),n=this.el(`trials-pill`);t&&(t.hidden=!e),n&&(n.setAttribute(`aria-expanded`,String(e)),n.classList.toggle(`active`,e)),e&&this.syncTrialsUI()}toggleSfx(){if(!this.bindings.setSfxEnabled||!this.bindings.getSfxEnabled)return;let e=!this.bindings.getSfxEnabled();this.bindings.setSfxEnabled(e),this.syncSfxUI(),this.toast(e?`Room soundscape enabled.`:`Room soundscape muted.`)}captureSnapshot(){let e=this.el(`shutter-flash`);e&&!this.reducedMotion&&(e.classList.remove(`active`),e.offsetWidth,e.classList.add(`active`),window.clearTimeout(this.flashTimer),this.flashTimer=window.setTimeout(()=>e.classList.remove(`active`),280));try{this.bindings.renderNow();let e=this.bindings.getCanvas().toDataURL(`image/png`),t=String(++this.snapshotCount).padStart(3,`0`),n=this.root.createElement(`a`);n.download=`slide-projector-rm04-${t}.png`,n.href=e,n.click(),this.toast(`Frame captured · rm04-${t}.png`)}catch{this.toast(`Snapshot unavailable for protected external stream.`)}}syncLowQualityOverride(e){let t=this.el(`beam`),n=this.el(`beam-row`),r=this.el(`haze-density`),i=this.el(`haze-section`);t&&(t.checked=this.userBeamPreference,t.disabled=e),n?.classList.toggle(`is-overridden`,e),r&&(r.disabled=e),i?.classList.toggle(`is-overridden`,e)}updateFocusReadout(e){let t=`${e.toFixed(1)}m`,n=this.el(`focus-value`);n&&(n.textContent=t);let r=this.el(`telemetry-focus`);r&&(r.textContent=`FOC ${t}`)}updateThrowReadout(e){let t=Ee(e),n=this.el(`throw-value`);n&&(n.textContent=`${Math.round(e)}° · ${t}mm`);let r=this.el(`chassis-readout`);r&&(r.textContent=`${t}MM · f/2.5`)}syncLampIndicators(e){if(this.lastLampPower===e)return;this.lastLampPower=e;let t=this.el(`lamp-led`),n=this.el(`masthead-led`);t?.classList.toggle(`led-on`,e),t?.classList.toggle(`led-off`,!e),n?.classList.toggle(`led-on`,e),n?.classList.toggle(`led-off`,!e)}syncOpticsUI(){let e=this.bindings.getOptics(),t=(e,t)=>{let n=this.el(e);n&&this.root.activeElement!==n&&(n.value=t)};t(`focus-distance`,e.focusDistance.toFixed(1)),this.updateFocusReadout(e.focusDistance),t(`throw`,String(Math.round(e.fov))),this.updateThrowReadout(e.fov),t(`brightness`,e.intensity.toFixed(1));let n=this.el(`brightness-value`);n&&(n.textContent=`${Math.round(e.intensity/12*100)}%`);let r=Math.round(e.dispersion*100);t(`dispersion`,String(r));let i=this.el(`dispersion-value`);i&&(i.textContent=`${r}%`);let a=Math.round(e.halation*100);t(`halation`,String(a));let o=this.el(`halation-value`);o&&(o.textContent=`${a}%`);let s=Math.round(e.hazeDensity*100);t(`haze-density`,String(s));let c=this.el(`haze-value`);c&&(c.textContent=`${s}%`);let l=Math.round(e.bounceIntensity*100);t(`bounce-gi`,String(l));let u=this.el(`bounce-value`);u&&(u.textContent=`${l}%`);let d=this.el(`cinematic`);d&&(d.checked=e.cinematic);let f=this.el(`low-quality`);f&&(f.checked=e.lowQuality),e.lowQuality||(this.userBeamPreference=e.beam),this.syncLowQualityOverride(e.lowQuality),this.syncLampIndicators(e.power)}syncReelUI(){let e=this.bindings.getReelState(),t=this.el(`reel-counter`);if(t){let n;if(e.slideCount&&e.slideCount>1)n=`SLIDE ${String((e.slideIndex??0)+1).padStart(2,`0`)}/${String(e.slideCount).padStart(2,`0`)}`;else if(e.activeReelId){let t=ln.indexOf(e.activeReelId);n=t>=0?`REEL 0${t+1}/0${ln.length}`:e.activeReelId.toUpperCase()}else n=e.kind.toUpperCase();t.textContent!==n&&(t.textContent=n)}let n=this.el(`source-tag`);if(n){let t=e.kind===`capture`?`LIVE`:e.activeReelId===`carousel`?`35MM`:e.kind===`canvas`?`REEL`:e.kind.toUpperCase();n.textContent!==t&&(n.textContent=t)}this.root.querySelectorAll(`#source-dialog [data-reel]`).forEach(t=>{let n=!!e.activeReelId&&t.dataset.reel===e.activeReelId&&e.kind!==`capture`&&e.kind!==`youtube`;t.classList.toggle(`active`,n),n?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`)})}syncSfxUI(){let e=this.el(`sfx-toggle`);if(!e)return;let t=!this.bindings.getSfxEnabled||this.bindings.getSfxEnabled();e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,t?`Mute room soundscape`:`Unmute room soundscape`),e.innerHTML=Z(t?`sfxOn`:`sfxOff`)}syncTrialsUI(){let e=this.bindings.getTrials?.(),t=this.el(`trials-pill`);if(!e||e.length===0){t&&!t.hidden&&(t.hidden=!0);return}t&&t.hidden&&(t.hidden=!1);let n=e.filter(e=>e.completed).length,r=e.length,i=`${n}/${r} Trials`;if(this.lastTrialsSummary!==i){this.lastTrialsSummary=i;let e=this.el(`trials-summary`);e&&(e.textContent=i),t?.classList.toggle(`trials-complete`,n===r);let a=this.el(`reel-monolith`);a&&n===r&&(a.hidden=!1);let o=this.el(`trials-bonus`);o&&(o.hidden=n<r)}let a=this.el(`trials-list`);if(a)for(let t of e){let e=this.trialNodes.get(t.id);if(!e){let n=this.root.createElement(`li`);n.className=`trial-item`;let r=this.root.createElement(`div`);r.className=`trial-top`;let i=this.root.createElement(`div`),o=this.root.createElement(`span`);o.className=`trial-code`,o.textContent=t.code;let s=this.root.createElement(`strong`);s.className=`trial-title`,s.textContent=t.title,i.append(o,s);let c=this.root.createElement(`span`);c.className=`trial-pct`;let l=this.root.createElement(`span`);l.className=`led`;let u=this.root.createElement(`div`);u.className=`trial-right`,u.append(c,l),r.append(i,u);let d=this.root.createElement(`p`);d.className=`trial-hint`,d.textContent=t.hint;let f=this.root.createElement(`div`);f.className=`trial-meter`;let p=this.root.createElement(`div`);p.className=`trial-meter-fill`,f.append(p),n.append(r,d,f),a.append(n),e={li:n,status:l,bar:p,pct:c,hint:d,lastStatusClass:``,lastWidth:``,lastPct:``,lastComplete:!1},this.trialNodes.set(t.id,e)}let n=t.completed?1:Math.max(0,Math.min(1,t.charge));e.lastComplete!==t.completed&&(e.lastComplete=t.completed,e.li.classList.toggle(`is-complete`,t.completed));let r=t.completed?`led led-on`:n>.05?`led led-amber`:`led led-idle`;e.lastStatusClass!==r&&(e.lastStatusClass=r,e.status.className=r);let i=`${Math.round(n*100)}%`;e.lastWidth!==i&&(e.lastWidth=i,e.bar.style.width=i);let o=t.completed?`LOCKED`:i;e.lastPct!==o&&(e.lastPct=o,e.pct.textContent=o),e.hint.textContent!==t.hint&&(e.hint.textContent=t.hint)}}update(e,t){if(this.bindings.isCharacterMode()||this.bindings.isHoldingObject?.()?this.director.cancel():this.director.update(e),t!==void 0&&Number.isFinite(t)){let e=this.el(`telemetry-fps`),n=`${Math.round(t)} FPS`;e&&e.textContent!==n&&(e.textContent=n)}if(this.bindings.getThrowDistance){let e=this.bindings.getThrowDistance(),t=this.el(`telemetry-throw`);if(t&&Number.isFinite(e)){let n=`THROW ${e.toFixed(1)}m`;t.textContent!==n&&(t.textContent=n)}}this.syncLampIndicators(this.bindings.getOptics().power),this.syncTrialsUI()}dispose(){this.director.cancel(),this.root.body.classList.remove(`cinema-mode`),window.clearTimeout(this.afTimer),window.clearTimeout(this.flashTimer),window.clearTimeout(this.toastTimer),this.disposers.forEach(e=>e()),this.disposers.length=0,this.trialNodes.clear()}},dn=[{id:`demo`,domId:`demo-source`,code:`01 · FILM`,title:`Light study / 01`,subtitle:`16mm archival study`},{id:`carousel`,domId:`reel-carousel`,code:`02 · 35MM`,title:`35mm Carousel`,subtitle:`8 Kodachrome plates`},{id:`caustics`,domId:`reel-caustics`,code:`03 · WAVE`,title:`Abyssal Caustics`,subtitle:`Live interference field`},{id:`kinetic`,domId:`reel-kinetic`,code:`04 · SLIT`,title:`Chromatic Blades`,subtitle:`RGB volumetric bars`},{id:`theatre`,domId:`reel-theatre`,code:`05 · STAGE`,title:`Shadow Theatre`,subtitle:`Proscenium silhouette`},{id:`chart`,domId:`chart-source`,code:`06 · GRID`,title:`Test chart`,subtitle:`Room 04 optical plate`},{id:`monolith`,domId:`reel-monolith`,code:`07 · BONUS`,title:`Astral Monolith`,subtitle:`Unlocked via 4/4 Trials`,bonus:!0}];function fn(){let e=we.map(e=>`<button type="button" class="preset-chip" data-preset="${e.id}" aria-pressed="false" title="${e.shortcut} · ${e.title} — ${e.summary}"><span class="preset-num">${e.index}</span><span class="preset-label">${e.shortLabel}</span></button>`).join(``),t=dn.map(e=>`<button type="button" id="${e.domId}" class="reel-card${e.bonus?` reel-card-bonus`:``}" data-reel="${e.id}"${e.bonus?` hidden`:``}><span class="reel-card-top"><span class="reel-code">${e.code}</span><span class="reel-glyph" aria-hidden="true">↗</span></span><strong>${e.title}</strong><small>${e.subtitle}</small></button>`).join(``);return`
  <main id="experience" aria-label="Slide Projector interactive room">
    <div id="canvas-host"></div>
    <div id="shutter-flash" class="shutter-flash" aria-hidden="true"></div>
    <button id="cinema-exit" class="cinema-exit" type="button" hidden aria-label="Exit cinema mode">
      <span class="led led-amber" aria-hidden="true"></span>
      <span>Exit Cinema</span>
      <kbd>H</kbd>
    </button>

    <header class="masthead">
      <div class="masthead-top">
        <div class="masthead-brand">
          <span id="masthead-led" class="led led-on" aria-hidden="true"></span>
          <h1>SLIDE PROJECTOR</h1>
          <span class="room-badge" aria-hidden="true">RM-04 · LEITZ 90MM f/2.5</span>
          <div id="telemetry-pill" class="telemetry-pill" aria-label="Optical telemetry">
            <span id="telemetry-fps">60 FPS</span>
            <span class="telemetry-sep" aria-hidden="true">·</span>
            <span id="telemetry-throw">THROW 7.9m</span>
            <span class="telemetry-sep" aria-hidden="true">·</span>
            <span id="telemetry-focus">FOC 7.5m</span>
          </div>
        </div>
        <div class="header-actions">
          <button type="button" id="trials-pill" class="trials-pill" aria-expanded="false" aria-controls="trials-card" title="Optical Trials (T)">
            ${Z(`target`)}
            <span id="trials-summary">0/4 Trials</span>
          </button>
          <button type="button" id="character-mode" class="mode-entry" aria-pressed="false">Play</button>
          <button type="button" class="icon-button" id="sfx-toggle" aria-label="Mute room soundscape" aria-pressed="true" title="Room soundscape (M)">${Z(`sfxOn`)}</button>
          <button type="button" class="icon-button" id="snapshot-btn" aria-label="Capture frame" title="Capture frame (P)">${Z(`camera`)}</button>
          <button type="button" class="icon-button" id="cinema-toggle" aria-label="Hide UI cinema mode" aria-pressed="false" title="Cinema mode (H)">${Z(`eye`)}</button>
          <button type="button" class="icon-button" id="help-open" aria-label="Controls" title="Controls (?)">?</button>
          <button type="button" class="icon-button" id="fullscreen" aria-label="Enter fullscreen" title="Fullscreen">${Z(`expand`)}</button>
        </div>
      </div>

      <nav id="preset-bar" class="preset-bar" aria-label="Optical showcase presets">
        ${e}
      </nav>
    </header>

    <section id="trials-card" class="trials-card" aria-label="Optical trials progress" hidden>
      <div class="trials-card-head">
        <div>
          <span class="eyebrow">BUREAU OPTICS PROTOCOL</span>
          <h2>Optical Trials</h2>
        </div>
        <div class="trials-head-actions">
          <button type="button" id="trials-reset" class="micro-button">Reset Trials</button>
          <button type="button" id="trials-close" class="icon-button micro-close" aria-label="Close optical trials">×</button>
        </div>
      </div>
      <ul id="trials-list" class="trials-list"></ul>
      <p id="trials-bonus" class="trials-bonus" hidden>All sensors calibrated — Reel 07 Astral Monolith unlocked in Source.</p>
    </section>

    <aside class="instrument" aria-label="Projector controls">
      <div class="instrument-chassis" aria-hidden="true">
        <span class="chassis-model"><i id="lamp-led" class="led led-on"></i> LUMEN / 01</span>
        <span id="chassis-readout" class="chassis-code">90MM · f/2.5</span>
      </div>

      <button type="button" class="source-select" id="source-open" aria-label="Choose video source">
        <span>
          <strong id="source-name">Calibration chart</strong>
          <small id="source-status">Loading…</small>
        </span>
        <span class="source-meta">
          <span id="source-tag" class="source-badge">CHART</span>
          <span class="source-arrow" aria-hidden="true">↗</span>
        </span>
      </button>

      <div class="reel-stepper" role="group" aria-label="Slide and reel switcher">
        <button type="button" id="reel-prev" class="stepper-btn" aria-label="Previous slide or reel" title="Previous slide / reel ([)">${Z(`prev`)}<span>Prev</span></button>
        <output id="reel-counter" class="reel-counter" aria-live="off">01 / 06</output>
        <button type="button" id="reel-next" class="stepper-btn" aria-label="Next slide or reel" title="Next slide / reel (])"><span>Next</span>${Z(`next`)}</button>
      </div>

      <div class="capture-tools" id="capture-tools" hidden>
        <button type="button" id="frame-open">Frame</button>
        <button type="button" id="capture-stop">Stop sharing</button>
      </div>

      <div class="focus-deck">
        <div class="focus-header">
          <label for="focus-distance">Focus Distance</label>
          <div class="focus-actions">
            <output id="focus-value" for="focus-distance">7.5m</output>
            <button type="button" id="autofocus" class="af-button" aria-label="Auto-focus projector lens" title="Auto-focus lens (F)">AF</button>
          </div>
        </div>
        <div class="vernier-wrap">
          <input id="focus-distance" class="vernier-range" type="range" min="1" max="18" step="0.1" value="7.5" aria-label="Focus distance in meters" />
          <div class="vernier-scale" aria-hidden="true">
            <span>1m</span><span>5m</span><span>9m</span><span>14m</span><span>18m</span>
          </div>
        </div>
      </div>

      <div class="instrument-actions">
        <button type="button" id="power" class="icon-button" aria-label="Toggle projector lamp" title="Lamp" aria-pressed="true">${Z(`power`)}<span class="sr-only">Lamp on</span></button>
        <button type="button" id="reset" class="icon-button" aria-label="Reset projector position" title="Reset position">${Z(`reset`)}</button>
        <details class="advanced">
          <summary>Settings</summary>
          <div class="settings-body">
            <div class="bench-group-label">LENS &amp; FILM GATE</div>
            <div class="control-section">
              <div class="row"><label for="throw">Lens Throw</label><output id="throw-value">30° · 90mm</output></div>
              <input id="throw" class="vernier-range" type="range" min="18" max="52" value="30" step="1" aria-label="Lens field of view" />
            </div>
            <div class="control-section">
              <div class="row"><label for="brightness">Brightness</label><output id="brightness-value">75%</output></div>
              <input id="brightness" class="vernier-range" type="range" min="1" max="16" value="9" step="0.1" aria-label="Lamp intensity" />
            </div>
            <div class="control-section">
              <div class="row"><label for="dispersion">Chromatic Dispersion</label><output id="dispersion-value">25%</output></div>
              <input id="dispersion" class="vernier-range" type="range" min="0" max="100" value="25" step="1" aria-label="Chromatic dispersion" />
            </div>
            <div class="control-section">
              <div class="row"><label for="halation">Film Gate &amp; Halation</label><output id="halation-value">32%</output></div>
              <input id="halation" class="vernier-range" type="range" min="0" max="100" value="32" step="1" aria-label="Film gate halation" />
            </div>

            <div class="bench-group-label">ATMOSPHERE &amp; BOUNCE</div>
            <div class="control-section" id="haze-section">
              <div class="row"><label for="haze-density">Volumetric Haze</label><output id="haze-value">100%</output></div>
              <input id="haze-density" class="vernier-range" type="range" min="0" max="150" value="100" step="1" aria-label="Atmospheric volumetric density" />
            </div>
            <div class="control-section">
              <div class="row"><label for="bounce-gi">Bounce GI</label><output id="bounce-value">100%</output></div>
              <input id="bounce-gi" class="vernier-range" type="range" min="0" max="150" value="100" step="1" aria-label="Bounce global illumination intensity" />
            </div>

            <div class="bench-group-label">PIPELINE</div>
            <label class="check" id="beam-row"><input id="beam" type="checkbox" checked /><span>Light beam</span></label>
            <label class="check"><input id="cinematic" type="checkbox" checked /><span>Color grading</span></label>
            <label class="check"><input id="low-quality" type="checkbox" /><span>Reduced effects</span></label>

            <div class="bench-footer">
              <button type="button" id="placement-open" class="text-button">Position &amp; rotation</button>
              <button type="button" id="reset-room" class="text-button">Reset room</button>
            </div>
          </div>
        </details>
      </div>
    </aside>

    <div class="bottom-left">
      <div class="bottom-controls-row">
        <div class="mode-switch" id="room-manipulation" role="group" aria-label="Manipulation mode">
          <button type="button" id="move-mode" class="active" aria-pressed="true" title="Move">${Z(`move`)} Move</button>
          <button type="button" id="rotate-mode" aria-pressed="false" title="Aim">${Z(`rotate`)} Aim</button>
        </div>
        <button type="button" id="camera-home" class="icon-button camera-home-btn" aria-label="Reset camera view" title="Reset camera view">${Z(`home`)}</button>
        <div id="character-controls" class="mode-switch" hidden>
          <button type="button" id="view-toggle">First person</button>
          <button type="button" id="pause-character" aria-label="Pause character">${Z(`pause`)}</button>
        </div>
      </div>
      <p class="interaction-hint" id="hint">Drag · R aim · Q/E roll</p>
      <span id="controller-status" hidden></span>
    </div>

    <div id="reticle" hidden aria-hidden="true"><i></i><span id="grab-prompt"></span></div>
    <div id="character-pause" hidden><button type="button" id="resume-character" class="primary-button">Resume</button><small id="pause-help">Esc · release mouse</small></div>

    <div class="transport" aria-label="Playback controls">
      <button type="button" id="play" class="icon-button" aria-label="Play video">${Z(`play`)}</button>
      <span id="time-current">00:00</span>
      <input id="seek" type="range" min="0" max="1000" value="0" aria-label="Video progress" />
      <span id="time-duration">00:00</span>
      <button type="button" id="mute" class="icon-button" aria-label="Unmute video">${Z(`mute`)}</button>
      <input id="volume" type="range" min="0" max="1" step="0.01" value="0.65" aria-label="Video volume" />
    </div>

    <span id="engine-status" hidden></span>
    <div id="toast" role="status" aria-live="polite"></div>
    <div id="loading" class="loading">
      <div class="loading-aperture" aria-hidden="true"></div>
      <span class="loading-kicker">PROJECTION ROOM 04 · LUMEN-01</span>
      <h2>Slide Projector</h2>
      <p>Loading…</p>
    </div>
  </main>

  <dialog id="source-dialog">
    <form method="dialog"><div class="dialog-heading"><h2>Source</h2><button aria-label="Close source panel" class="close-button">×</button></div></form>
    <div class="dialog-subhead">35MM REELS &amp; OPTICAL PLATES</div>
    <div class="reel-grid">${t}</div>
    <div class="dialog-subhead">EXTERNAL INPUT &amp; LIVE CAPTURE</div>
    <div class="source-options">
      <button type="button" id="file-source">Video file <span>+</span></button>
      <button type="button" id="tab-source">Share a tab <span>↗</span></button>
    </div>
    <form id="url-form">
      <label for="video-url">Video URL</label>
      <div class="url-input">
        <input id="video-url" type="url" placeholder="YouTube, MP4, WebM, HLS…" required aria-describedby="url-help" />
        <button type="submit" aria-label="Load video link">→</button>
      </div>
      <p id="url-help" class="dialog-description">YouTube projection uses tab sharing.</p>
      <p id="source-error" class="form-error" role="alert"></p>
    </form>
    <input id="file-input" type="file" accept="video/*" hidden />
  </dialog>

  <dialog id="youtube-dialog">
    <form method="dialog"><div class="dialog-heading"><h2>YouTube</h2><button class="close-button" aria-label="Close YouTube player">×</button></div></form>
    <p class="dialog-description">Open the video, return here, then share its tab.</p>
    <div class="youtube-actions">
      <a id="youtube-open" class="primary-button" target="_blank" rel="noopener">1. Open YouTube ↗</a>
      <button type="button" id="youtube-share" class="primary-button">2. Share tab</button>
    </div>
    <p class="dialog-description" id="capture-support">Sound and playback stay in the video tab. Use Frame to select the picture.</p>
    <p id="youtube-error" class="form-error" role="alert"></p>
    <div id="youtube-host"></div>
    <button type="button" id="youtube-return" class="text-button">Back to room</button>
  </dialog>

  <dialog id="frame-dialog">
    <form method="dialog"><div class="dialog-heading"><h2>Frame</h2><button class="close-button" aria-label="Close framing">×</button></div></form>
    <p class="dialog-description">Drag to select the video.</p>
    <div id="frame-surface"><video id="frame-preview" muted autoplay playsinline></video><div id="frame-selection"></div></div>
    <div class="frame-actions"><button type="button" id="frame-reset" class="text-button">Full tab</button><button type="button" id="frame-apply" class="primary-button">Apply</button></div>
  </dialog>

  <dialog id="help-dialog">
    <form method="dialog"><div class="dialog-heading"><h2>Controls</h2><button class="close-button" aria-label="Close controls">×</button></div></form>
    <h3>Optical Showcase</h3>
    <dl class="help-list">
      <div><dt>1 – 5</dt><dd>Showcase scene presets</dd></div>
      <div><dt>[ / ]</dt><dd>Previous / next slide or reel</dd></div>
      <div><dt>F</dt><dd>Auto-focus lens (Room mode)</dd></div>
      <div><dt>T · H · P · M</dt><dd>Trials · Hide UI · Capture PNG · Room audio</dd></div>
    </dl>
    <h3>Room</h3>
    <dl class="help-list">
      <div><dt>Drag / R + drag</dt><dd>Move / aim an object</dd></div>
      <div><dt>Q / E · Shift</dt><dd>Roll while holding · precision drag</dd></div>
      <div><dt>Scroll</dt><dd>Distance while holding · camera zoom</dd></div>
      <div><dt>Empty space</dt><dd>Orbit · right-drag to pan</dd></div>
    </dl>
    <h3>Play</h3>
    <dl class="help-list">
      <div><dt>WASD / LS</dt><dd>Move</dd></div>
      <div><dt>Mouse / RS</dt><dd>Look</dd></div>
      <div><dt>E / RB · Q / LB</dt><dd>Lift / drop · Throw</dd></div>
      <div><dt>Z / C</dt><dd>Roll held object</dd></div>
      <div><dt>Space / A · Ctrl / B</dt><dd>Jump · Evade</dd></div>
      <div><dt>Shift / L3 · RMB / LT</dt><dd>Sprint · Precision aim</dd></div>
      <div><dt>V / View · Esc / Menu</dt><dd>First / third person · Pause</dd></div>
    </dl>
    <p class="dialog-description">Connect an Xbox controller, then press a button to activate it. Play supports keyboard/mouse and standard-mapped controllers. Touch: use Room mode. YouTube: open the video, then Share tab.</p>
  </dialog>

  <dialog id="placement-dialog">
    <form id="placement-form">
      <div class="dialog-heading"><h2>Position &amp; rotation</h2><button type="button" class="close-button" id="placement-close" aria-label="Close placement">×</button></div>
      <p class="dialog-description">Meters / degrees</p>
      <div class="placement-grid">
        <label>X<input id="pose-x" name="x" type="number" step="0.1" required /></label>
        <label>Y<input id="pose-y" name="y" type="number" step="0.1" required /></label>
        <label>Z<input id="pose-z" name="z" type="number" step="0.1" required /></label>
        <label>PITCH<input id="pose-pitch" name="pitch" type="number" step="5" required /></label>
        <label>YAW<input id="pose-yaw" name="yaw" type="number" step="5" required /></label>
        <label>ROLL<input id="pose-roll" name="roll" type="number" step="5" required /></label>
      </div>
      <p id="placement-error" class="form-error" role="alert"></p>
      <button class="primary-button" type="submit">Apply</button>
    </form>
  </dialog>
`}var pn=document.querySelector(`#app`);pn.innerHTML=fn();function Q(e){return document.getElementById(e)}function $(e){return Q(e)}var mn=0;function hn(e){let t=Q(`toast`);t.textContent=e,t.classList.add(`visible`),clearTimeout(mn),mn=window.setTimeout(()=>t.classList.remove(`visible`),4500)}var gn=(e,t,n)=>Math.abs(e)<=6.4&&t>=.25&&t<=5.2&&n>=-6.3&&n<=7;async function _n(){await e.init();let n=new Bt,i=new ke,a=new A;a.background=new ge(`#171a19`),a.fog=new o(`#242a2a`,.023);let s=new ce(49,window.innerWidth/window.innerHeight,.05,70);s.position.set(...Ce.position);let c=Qt();c.position.set(0,1.34,1.1),a.add(c);let l=new zt,u=new vt(`slide01`,l,c);u.physics=n;let d=new Qe(u),f=[u,d.light],p=n.dynamic(`projector01`,`Slide projector 01`,c,new z(.34,.22,.25));n.addCollider(p,new z(.11,.11,.12),new z(0,.04,-.35)),n.addCollider(p,new z(.25,.08,.025),new z(0,.26,.07));let h=en(a,n,f),g=new tn(a,n,f),_=new rn(a,n,f),v=new Et(a,n,f),b=new wt(a,s,f);b.physics=n,Q(`canvas-host`).append(b.renderer.domElement);let S=new Dt(n,s,b.renderer.domElement);S.attachScene(a);let w=new Kt(n,a,s,S,f);window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(b.beam=!1,_.hazeEnabled=!1,Q(`beam`).checked=!1);let ee=!1,T=()=>{ee||(_.hazeEnabled=b.beam&&!b.low&&b.hazeDensity>.01,d.update(_.getMirrorPlane(),n),u.setPrismVolume(_.getPrismVolume()),b.hazerOrigin=_.hazeEnabled?_.getHazerNozzle():null)},E=b.render.bind(b);b.render=e=>{T(),E(e)};function D(e){Q(`power`).setAttribute(`aria-pressed`,String(e));let t=Q(`power`).querySelector(`span`);t&&(t.textContent=e?`Lamp on`:`Lamp off`)}let O=``;function k(){let e=w.mode!==`room`;Q(`character-mode`).textContent=e?`Room`:`Play`,Q(`character-mode`).setAttribute(`aria-pressed`,String(e)),Q(`room-manipulation`).hidden=e,Q(`character-controls`).hidden=!e,Q(`camera-home`).hidden=e,Q(`reticle`).hidden=!e||w.paused,Q(`character-pause`).hidden=!e||!w.paused||!!document.querySelector(`dialog[open]`),Q(`view-toggle`).textContent=w.mode===`third`?`First person`:`Third person`,Q(`controller-status`).hidden=!e,Q(`controller-status`).textContent=w.gamepad.connected?`Xbox / gamepad`:w.gamepad.unsupported?`Standard controller mapping required`:`Keyboard / mouse`,Q(`pause-help`).textContent=w.gamepad.connected?`A / B resume · Y Room`:`Esc · release mouse`,e&&!w.avatar.loaded&&(Q(`controller-status`).textContent=`Loading character…`),e?(Q(`hint`).textContent=w.gamepad.connected?`RB lift/drop · LB throw · View camera`:`E lift/drop · Q throw · V camera`,Q(`grab-prompt`).textContent=w.held?`${w.gamepad.connected?`RB · Drop / LB · Throw`:`E · Drop / Q · Throw`}`:w.target?`${w.gamepad.connected?`RB`:`E`} · Lift ${w.target.name}`:``,Q(`reticle`).classList.toggle(`has-target`,!!w.target||!!w.held)):Q(`hint`).textContent=O?`Drag to move · R to aim`:`Drag · R aim · Q/E roll`}w.addEventListener(`change`,k),w.addEventListener(`asseterror`,()=>hn(`The character could not load. Reload to try again.`)),Q(`character-mode`).onclick=()=>{w.mode===`room`?(w.setMode(`third`),w.lockPointer()):w.setMode(`room`)},Q(`view-toggle`).onclick=()=>w.toggleView(),Q(`pause-character`).onclick=()=>w.setPaused(!w.paused),Q(`resume-character`).onclick=()=>{w.setPaused(!1),w.lockPointer()},k();let j=new Map([[p.id,{object:p,media:l,projection:u}]]),M=p,N,P=new C({color:`#c1d37e`,wireframe:!0,transparent:!0,opacity:.45,depthTest:!1,depthWrite:!1}),F=0,I=performance.now(),L=0,te=performance.now(),R=0,ne=60;l.addEventListener(`slidechange`,()=>{u.triggerShutter(),i.playSlideChange()}),g.onBreak=e=>i.playShatter(e),g.onImpact=(e,t)=>i.playImpact(e,t===`planter`?`ceramic`:t),_.onBreak=e=>i.playShatter(e),_.onImpact=(e,t)=>i.playImpact(e,t),S.onSelection=e=>{M=e,i.playGrab(e.body.mass())},S.onRelease=()=>{i.playRelease()},S.onHover=e=>{O=e,w.mode===`room`&&(Q(`hint`).textContent=e?`Drag to move · R to aim`:`Drag · R aim · Q/E roll`)},w.onGrab=e=>i.playGrab(e.body.mass()),w.onDrop=()=>i.playRelease(),w.onLaunch=()=>i.playThrow(),w.onDash=()=>i.playDash(),w.onStep=e=>i.playFootstep(e);let B=new un({getCanvas:()=>b.renderer.domElement,renderNow:()=>b.render(0),cameraPosition:s.position,orbitTarget:S.controls.target,updateOrbitControls:()=>S.controls.update(),isCharacterMode:()=>w.mode!==`room`,isHoldingObject:()=>!!n.held||!!w.held,getOptics:()=>({power:u.power,fov:u.camera.fov,intensity:u.intensity,focusDistance:u.focusDistance,dispersion:u.dispersion,halation:u.halation,hazeDensity:b.hazeDensity,bounceIntensity:u.bounceIntensity,beam:b.beam,cinematic:b.cinematic,lowQuality:b.low}),applyOptics:e=>{e.power!==void 0&&e.power!==u.power&&(u.power=e.power,D(e.power)),e.fov!==void 0&&u.setFov(e.fov),e.intensity!==void 0&&(u.intensity=e.intensity),e.focusDistance!==void 0&&(u.focusDistance=e.focusDistance),e.dispersion!==void 0&&(u.dispersion=e.dispersion),e.halation!==void 0&&(u.halation=e.halation),e.hazeDensity!==void 0&&(b.hazeDensity=e.hazeDensity),e.bounceIntensity!==void 0&&(u.bounceIntensity=e.bounceIntensity),e.cinematic!==void 0&&(b.cinematic=e.cinematic),e.lowQuality!==void 0&&b.setLowQuality(e.lowQuality),e.beam!==void 0&&(b.beam=e.beam),_.hazeEnabled=b.beam&&!b.low&&b.hazeDensity>.01},autoFocus:()=>{let e=u.autoFocus(n);return i.playAutoFocusLock(),e},selectReel:e=>l.loadReel(e),stepReel:e=>l.stepSlide(e),getReelState:()=>({activeReelId:l.activeReelId||void 0,slideIndex:l.slideIndex,slideCount:l.slideCount,kind:l.kind}),applyPresetStage:e=>{S.release(),w.drop(),h.props.forEach(e=>n.reset(e)),v.stagePreset(e.id,_,p),e.id!==`prism-mirror-lab`&&e.id!==`shadow-trials`&&n.place(p,new z(...e.projectorPosition),new t().setFromEuler(new x(...e.projectorRotation)),!1),T()},getTrials:()=>v.trials,resetTrials:()=>v.resetTrials(),getSfxEnabled:()=>i.enabled,setSfxEnabled:e=>i.setEnabled(e),getThrowDistance:()=>{let e=n.castRayVisible(u.position,u.forward,u.camera.far,p.body);return e?e.toi:7.5},onToast:hn});i.addEventListener(`change`,()=>B.syncSfxUI()),v.addEventListener(`change`,()=>B.syncTrialsUI()),v.addEventListener(`trialcomplete`,e=>{let t=e.detail;if(i.playTrialComplete(t.allCompleted),B.syncTrialsUI(),t.allCompleted){let e=document.getElementById(`reel-monolith`);e&&(e.hidden=!1),hn(`All 4 Optical Trials calibrated — Reel 07 Astral Monolith unlocked in Source.`)}else hn(`${t.trial.code} · ${t.trial.title} calibrated (${v.completedCount}/${v.trials.length}).`)});function V(){Q(`source-name`).textContent=l.label,Q(`source-status`).textContent=l.status,Q(`capture-tools`).hidden=l.kind!==`capture`,Q(`mute`).disabled=l.kind!==`video`;let e=Q(`volume`);if(e.disabled=l.kind!==`video`,document.activeElement!==e&&(e.value=String(l.volume)),Q(`play`).disabled=l.kind!==`video`,Q(`play`).innerHTML=Z(l.playing?`pause`:`play`),Q(`play`).setAttribute(`aria-label`,l.playing?`Pause video`:`Play video`),Q(`mute`).innerHTML=Z(l.muted?`mute`:`volume`),Q(`mute`).setAttribute(`aria-label`,l.muted?`Unmute video`:`Mute video`),B.syncReelUI(),l.kind===`youtube`){let e=Q(`youtube-host`);if(Q(`youtube-open`).href=`https://www.youtube.com/watch?v=${l.youtubeId}`,e.dataset.videoId!==l.youtubeId){e.replaceChildren();let t=document.createElement(`iframe`);t.src=`https://www.youtube.com/embed/${l.youtubeId}?playsinline=1&origin=${encodeURIComponent(location.origin)}`,t.title=`YouTube video player`,t.allow=`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`,t.allowFullscreen=!0,t.referrerPolicy=`strict-origin-when-cross-origin`,e.append(t),e.dataset.videoId=l.youtubeId}$(`youtube-dialog`).open||$(`youtube-dialog`).showModal()}else $(`youtube-dialog`).open&&$(`youtube-dialog`).close();l.kind!==`capture`&&$(`frame-dialog`).open&&$(`frame-dialog`).close()}l.addEventListener(`change`,V),V();let H=$(`source-dialog`);Q(`source-open`).onclick=()=>{Q(`source-error`).textContent=``,H.showModal()},Q(`file-source`).onclick=()=>Q(`file-input`).click();let U=!!navigator.mediaDevices?.getDisplayMedia;U||(Q(`capture-support`).textContent=`Tab projection needs desktop Chrome or Edge. You can watch in the player below.`,Q(`tab-source`).title=`Tab sharing needs a supported desktop browser over HTTPS`,Q(`youtube-share`).disabled=!0,Q(`tab-source`).disabled=!0);let W=!1;async function re(e){if(!W){W=!0,Q(`youtube-error`).textContent=``,Q(`source-error`).textContent=``,Q(`youtube-share`).disabled=!0,Q(`tab-source`).disabled=!0;try{await l.shareDisplay(),l.kind===`capture`&&(H.close(),$(`youtube-dialog`).open&&$(`youtube-dialog`).close(),hn(`Tab connected. Frame selects the video area.`))}catch(t){Q(e).textContent=t.message}finally{W=!1,Q(`youtube-share`).disabled=!U,Q(`tab-source`).disabled=!U}}}Q(`tab-source`).onclick=()=>void re(`source-error`),Q(`youtube-share`).onclick=()=>void re(`youtube-error`),Q(`capture-stop`).onclick=()=>l.chartSource(),Q(`file-input`).onchange=e=>{let t=e.target.files?.[0];t&&(H.close(),l.file(t).catch(e=>hn(e.message))),e.target.value=``},Q(`url-form`).onsubmit=async e=>{e.preventDefault();let t=Q(`url-form`).querySelector(`button`);t.disabled=!0,Q(`source-error`).textContent=``;try{await l.link(Q(`video-url`).value),H.close()}catch(e){Q(`source-error`).textContent=e.message}finally{t.disabled=!1}},Q(`youtube-return`).onclick=()=>$(`youtube-dialog`).close(),$(`youtube-dialog`).addEventListener(`close`,()=>{Q(`youtube-host`).replaceChildren(),delete Q(`youtube-host`).dataset.videoId,l.kind===`youtube`&&l.chartSource()});let G={...l.frame},K,q=Q(`frame-surface`);function ie(){let e=Q(`frame-selection`);e.style.left=`${G.x*100}%`,e.style.top=`${G.y*100}%`,e.style.width=`${G.width*100}%`,e.style.height=`${G.height*100}%`}Q(`frame-open`).onclick=()=>{if(l.kind!==`capture`||!l.video)return;G={...l.frame},q.style.aspectRatio=`${l.video.videoWidth||16} / ${l.video.videoHeight||9}`;let e=Q(`frame-preview`);e.srcObject=l.video.srcObject,e.muted=!0,e.play().catch(()=>{}),ie(),$(`frame-dialog`).showModal()};let ae=e=>{let t=q.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),y:Math.max(0,Math.min(1,(e.clientY-t.top)/t.height))}};q.onpointerdown=e=>{e.button===0&&(K=ae(e),q.setPointerCapture(e.pointerId),e.preventDefault())},q.onpointermove=e=>{if(!K)return;let t=ae(e),n=Math.abs(t.x-K.x),r=Math.abs(t.y-K.y);n>=.01&&r>=.01&&(G={x:Math.min(t.x,K.x),y:Math.min(t.y,K.y),width:n,height:r},ie())};let J=()=>{K=void 0};q.onpointerup=J,q.onpointercancel=J,q.onlostpointercapture=J,Q(`frame-reset`).onclick=()=>{G={x:0,y:0,width:1,height:1},ie()},Q(`frame-apply`).onclick=()=>{l.setFrame(G),$(`frame-dialog`).close()},$(`frame-dialog`).addEventListener(`close`,()=>{J();let e=Q(`frame-preview`);e.pause(),e.srcObject=null}),Q(`play`).onclick=()=>{l.toggle()},Q(`mute`).onclick=()=>l.setMuted(!l.muted),Q(`volume`).oninput=e=>l.setVolume(Number(e.target.value)),Q(`seek`).oninput=e=>l.seek(Number(e.target.value)/1e3),Q(`power`).onclick=()=>{let e=!u.power;u.triggerPowerToggle(e),D(e),i.playLampSwitch(e)};function Y(){S.release(),w.drop(),n.objects.forEach(e=>n.reset(e)),_.objects.forEach(e=>{e.active||n.reset(e)})}Q(`reset`).onclick=()=>{S.release(),w.drop(),n.reset(p),hn(`Position reset.`)},Q(`reset-room`).onclick=()=>{Y(),hn(`Room reset.`)};function oe(e){S.mode=e,[`move`,`rotate`].forEach(t=>{Q(`${t}-mode`).classList.toggle(`active`,t===e),Q(`${t}-mode`).setAttribute(`aria-pressed`,String(t===e))})}Q(`move-mode`).onclick=()=>oe(`move`),Q(`rotate-mode`).onclick=()=>oe(`rotate`),Q(`help-open`).onclick=()=>$(`help-dialog`).showModal(),Q(`fullscreen`).onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{hn(`Fullscreen is unavailable in this browser.`)}},Q(`placement-open`).onclick=()=>{S.release(),w.drop(),M.active||(M=p);let e=new x().setFromQuaternion(M.currentRotation,`XYZ`),t=[M.currentPosition.x,M.currentPosition.y,M.currentPosition.z,...[e.x,e.y,e.z].map(y.radToDeg)];[`x`,`y`,`z`,`pitch`,`yaw`,`roll`].forEach((e,n)=>{Q(`pose-${e}`).value=t[n].toFixed(2)}),Q(`placement-error`).textContent=``,N=M.mesh.clone(!0),N.traverse(e=>{e instanceof m&&(e.visible=!1),e.layers.set(0),e.userData={},e instanceof r&&(e.material=P,e.castShadow=!1,e.receiveShadow=!1)}),P.color.set(`#c1d37e`),a.add(N),$(`placement-dialog`).showModal()},Q(`placement-close`).onclick=()=>$(`placement-dialog`).close(),$(`placement-dialog`).addEventListener(`close`,()=>{N&&a.remove(N),N=void 0}),Q(`placement-form`).addEventListener(`input`,()=>{if(!N)return;M.active||(M=p);let e=[`x`,`y`,`z`,`pitch`,`yaw`,`roll`].map(e=>Number(Q(`pose-${e}`).value));if(e.some(e=>!Number.isFinite(e)))return;N.position.set(e[0],e[1],e[2]),N.rotation.set(...e.slice(3).map(y.degToRad));let t=gn(e[0],e[1],e[2])&&n.canPlace(M,N.position,N.quaternion);P.color.set(t?`#c1d37e`:`#e47650`)}),Q(`placement-form`).onsubmit=e=>{e.preventDefault(),M.active||(M=p);let r=[`x`,`y`,`z`,`pitch`,`yaw`,`roll`].map(e=>Number(Q(`pose-${e}`).value));if(r.some(e=>!Number.isFinite(e))||!gn(r[0],r[1],r[2])){Q(`placement-error`).textContent=`Keep the object inside the room.`;return}let i=new z(r[0],r[1],r[2]),a=new t().setFromEuler(new x(...r.slice(3).map(y.degToRad)));n.place(M,i,a)?($(`placement-dialog`).close(),hn(`Position applied.`)):Q(`placement-error`).textContent=`That position intersects another object. Move it into clear space.`};let se=()=>b.resize();window.addEventListener(`resize`,se);let le=e=>{w.mode===`room`&&(e.target?.closest(`input,textarea,button,select,summary,a`)||document.querySelector(`dialog[open]`)||e.code===`Space`&&(e.preventDefault(),l.toggle()))};window.addEventListener(`keydown`,le);let ue=!1,de=()=>{document.hidden?(ue=l.kind===`video`&&l.playing,l.kind===`video`&&l.video?.pause(),S.release()):(I=performance.now(),ue&&l.video?.play().catch(()=>{l.status=`Press play to resume`,l.changed()}))};document.addEventListener(`visibilitychange`,de);let fe=b.renderer.domElement;fe.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),ee=!0,cn(Q(`loading`))}),fe.addEventListener(`dragover`,e=>e.preventDefault()),fe.addEventListener(`drop`,e=>{e.preventDefault();let t=e.dataTransfer?.files[0];t&&l.file(t).catch(e=>hn(e.message))});function pe(e){if(ee)return;F=requestAnimationFrame(pe);let t=Math.min((e-I)/1e3,.1);if(I=e,document.hidden)return;S.update(t),w.update(t),n.update(t),g.update(),_.update(t),w.afterPhysics(t),B.update(t,ne),$t(c,{power:u.power,intensity:u.intensity,focusDistance:u.focusDistance,slideIndex:l.trayStep,youtube:l.kind===`youtube`},t),b.render(t),v.update(t,f,_,p.body.handle);let r=n.held,a=r?r.body.linvel():void 0,o=a?Math.hypot(a.x,a.y,a.z):0;if(i.update(t,{projectorPos:p.currentPosition,listenerPos:s.position,lampOn:u.isEmitting,telekinesisHeld:w.mode!==`room`&&!!w.held,heldSpeed:o,sensorCharge:v.activeMaxCharge}),e-L>150){let t=l.video;Q(`time-current`).textContent=l.kind===`capture`?`LIVE`:Me(t?.currentTime||0),Q(`time-duration`).textContent=l.kind===`capture`?``:Me(t?.duration||0);let n=Q(`seek`);n.disabled=!t||!Number.isFinite(t.duration),t&&Number.isFinite(t.duration)&&document.activeElement!==n&&(n.value=String(t.currentTime/t.duration*1e3)),L=e,k()}R++,e-te>1500&&(ne=Math.round(R*1e3/(e-te)),Q(`engine-status`).textContent=`BUILD 0.2 · ${ne} FPS · REAL-TIME PROJECTION`,te=e,R=0)}window.setTimeout(()=>Q(`loading`).classList.add(`finished`),250),pe(performance.now()),l.demo().catch(()=>{hn(`Demo unavailable. The calibration chart is ready; open a local video to begin.`)}),Object.assign(window,{slideProjector:{projectors:j,scene:a,camera:s,physics:n,projection:u,mirrorBounce:d,media:l,renderer:b,interaction:S,player:w,props:g,studioProps:_,trials:v,audio:i,hud:B,reset:Y,screenshotReady:()=>!!b.renderer.info.render.calls,setPose:(e,r)=>n.place(p,new z(...e),new t().setFromEuler(new x(...r)),!1),dispose:()=>{ee=!0,cancelAnimationFrame(F),window.clearTimeout(mn),B.dispose(),S.dispose(),w.dispose(),l.dispose(),d.dispose(),u.dispose(),v.dispose(),_.dispose(),g.dispose(),h.dispose(),a.traverse(e=>{e instanceof ve&&e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null),e instanceof r&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),n.dispose(),b.dispose(),i.dispose(),P.dispose(),window.removeEventListener(`resize`,se),window.removeEventListener(`keydown`,le),document.removeEventListener(`visibilitychange`,de)}}})}_n().catch(e=>{console.error(e);let t=Q(`loading`);t.replaceChildren();let n=document.createElement(`h2`);n.textContent=`The room could not open.`;let r=document.createElement(`p`);r.textContent=`Slide Projector needs WebGL 2 and WebAssembly. Try an updated browser with graphics acceleration enabled.`;let i=document.createElement(`p`);i.className=`error-detail`,i.textContent=e instanceof Error?e.message:String(e),t.append(n,r,i)});