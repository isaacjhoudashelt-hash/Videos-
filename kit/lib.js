import * as T from 'three';
import {RoundedBoxGeometry as RB} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
const mats={};
export const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]??=new T.MeshPhongMaterial({color:c,shininess:18,specular:0x222222,...o})};
export const box=(w,h,d,c,x=0,y=0,z=0,r=.08,cast=true)=>{const m=new T.Mesh(r?new RB(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d),typeof c=='object'?c:mat(c));m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;return m};
export const ball=(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const m=new T.Mesh(new T.SphereGeometry(r,24,18),mat(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;return m};
export const cyl=(a,b,h,c,x=0,y=0,z=0,n=20)=>{const m=new T.Mesh(new T.CylinderGeometry(a,b,h,n),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
export const G=(...k)=>{const g=new T.Group();k.forEach(x=>g.add(x));return g};
export const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
export const sign=(w,h,f,x,y,z,ry=0,px=128)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex(w*px,h*px,f),transparent:true}));m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;return m};
export const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
export const back=x=>{x=Math.min(1,Math.max(0,x));const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
// ---------- faces
export function drawFace(c,S,e,m,bl,o={}){ // e expression, m mouth 0..1, bl blink
 c.clearRect(0,0,S,S);const u=S/100,ink=o.ink||'#1d1420';c.lineCap='round';c.lineJoin='round';
 const wide=e=='shock'||e=='panic';
 for(const s of[-1,1]){const x=50+s*19,y=42;
  if(bl||e=='smug'&&0){c.strokeStyle=ink;c.lineWidth=4*u;c.beginPath();c.moveTo((x-7)*u,y*u);c.lineTo((x+7)*u,y*u);c.stroke()}
  else if(e=='happy'){c.strokeStyle=ink;c.lineWidth=4.6*u;c.beginPath();c.arc(x*u,(y+4)*u,8*u,Math.PI*1.1,Math.PI*1.9);c.stroke()}
  else{const rx=wide?11.5:8,ry=wide?14:11.5;c.fillStyle='#fff';c.beginPath();c.ellipse(x*u,y*u,rx*u,ry*u,0,0,7);c.fill();c.lineWidth=2*u;c.strokeStyle=ink;c.stroke();
   const lx=(o.look||0)*3.4;c.fillStyle=wide?(o.pupil||ink):(o.eye||'#4a2f1d');const pr=wide?3.6:6;c.beginPath();c.ellipse((x+lx)*u,(y+1)*u,pr*u,(pr*1.3)*u,0,0,7);c.fill();
   if(!wide){c.fillStyle=o.pupil||ink;c.beginPath();c.ellipse((x+lx)*u,(y+1.5)*u,3.4*u,4.8*u,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc((x+lx-2)*u,(y-3)*u,2.1*u,0,7);c.fill()}
   if(e=='smug'||e=='flat'){c.fillStyle=o.skin||'#f1c39b';c.fillRect((x-12)*u,(y-16)*u,24*u,13.5*u);c.lineWidth=3*u;c.beginPath();c.moveTo((x-9)*u,(y-2.5)*u);c.lineTo((x+9)*u,(y-2.5)*u);c.stroke()}
   if(o.lash){c.lineWidth=2.6*u;c.beginPath();c.moveTo((x+s*7)*u,(y-8)*u);c.lineTo((x+s*13)*u,(y-13)*u);c.moveTo((x+s*8)*u,(y-4)*u);c.lineTo((x+s*14)*u,(y-7)*u);c.stroke()}}
  // brows
  c.strokeStyle=o.brow||ink;c.lineWidth=4.4*u;const by=wide?20:25,t={angry:6,sad:-5,panic:-5,smug:s>0?-3:3}[e]||0;c.beginPath();c.moveTo((x-s*8)*u,(by+t)*u);c.lineTo((x+s*8)*u,(by-t)*u);c.stroke()}
 if(o.blush||e=='love'){c.fillStyle='rgba(255,70,110,.42)';for(const s of[-1,1]){c.beginPath();c.ellipse((50+s*32)*u,59*u,8*u,5*u,0,0,7);c.fill()}}
 const my=70;c.fillStyle='#5b1426';c.strokeStyle=ink;c.lineWidth=3.4*u;
 if(m>.12){const w=13+(wide?3:0),h=3+m*(wide?18:14);const q=new Path2D();if(e=='sad'||e=='angry'||wide)q.ellipse(50*u,(my+1)*u,w*.82*u,h*.72*u,0,0,7);else{q.moveTo((50-w)*u,(my-4)*u);q.quadraticCurveTo(50*u,(my-1)*u,(50+w)*u,(my-4)*u);q.bezierCurveTo((50+w)*u,(my+h)*u,(50-w)*u,(my+h)*u,(50-w)*u,(my-4)*u);q.closePath()}c.save();c.fill(q);c.clip(q);c.fillStyle='#fff';c.fillRect(30*u,(my-(wide||e=='sad'||e=='angry'?h*.72-1:5))*u,40*u,3.6*u);c.fillStyle='#ff6b81';c.beginPath();c.ellipse(50*u,(my+h*.85)*u,8*u,5*u,0,0,7);c.fill();c.restore();c.stroke(q)}
 else{c.beginPath();if(e=='sad'||e=='angry'){c.arc(50*u,(my+9)*u,11*u,Math.PI*1.2,Math.PI*1.8)}else if(e=='flat'||e=='shock'){c.moveTo(41*u,my*u);c.lineTo(59*u,my*u)}else if(e=='panic'){c.moveTo(37*u,my*u);for(let i=1;i<=6;i++)c.lineTo((37+i*4.4)*u,(my+(i%2?-3:3))*u)}else if(e=='smug'){c.moveTo(42*u,my*u);c.quadraticCurveTo(54*u,(my+4)*u,62*u,(my-5)*u)}else c.arc(50*u,(my-10)*u,13*u,Math.PI*.2,Math.PI*.8);c.stroke()}
}
export class Face{constructor(w,o={}){this.o=o;this.S=320;this.c=document.createElement('canvas');this.c.width=this.c.height=this.S;this.t=new T.CanvasTexture(this.c);this.t.colorSpace=T.SRGBColorSpace;this.m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshLambertMaterial({map:this.t,transparent:true}));}
 set(e,m,bl,look=0,blush=0){m=Math.round(m*6)/6;const k=[e,m,bl,look,blush].join();if(k==this.k)return;this.k=k;drawFace(this.c.getContext('2d'),this.S,e,m,bl,{...this.o,look,blush});this.t.needsUpdate=true}}
// ---------- characters
const shade=(c,f)=>'#'+new T.Color(c).multiplyScalar(f).getHexString();
export function person(o){
 const g=new T.Group(),hip=new T.Group();g.add(hip);hip.position.y=1.9;
 const {skin,shirt,pants}=o,sl=o.sleeve||shirt;
 const torso=box(1.9,1.9,.98,shirt,0,.95,0,.14);hip.add(torso);
 if(o.logo)torso.add((()=>{const m=sign(1.7,1.7,o.logo,0,0,.5);return m})());
 if(o.skirt)hip.add((()=>{const m=new T.Mesh(new T.CylinderGeometry(1.4,1.85,1.05,4,1),mat(o.skirt,{flatShading:true}));m.rotation.y=Math.PI/4;const q=G(m);q.scale.z=.58;q.position.y=-.3;m.castShadow=true;return q})());
 const limb=(x,y,w,h,c1,c2,f)=>{const p=new T.Group();p.position.set(x,y,0);p.add(box(w,h*f,.92,c1,0,-h*f/2,0,.13));p.add(box(w*.97,h*(1-f)+.12,.88,c2,0,-h*f-h*(1-f)/2+.04,0,.13));hip.add(p);return p};
 const aL=limb(1.43,1.72,.86,1.85,sl,skin,o.short?.45:.8),aR=limb(-1.43,1.72,.86,1.85,sl,skin,o.short?.45:.8);
 const lL=limb(.48,0,.92,1.9,pants,o.shoe||'#f4f4f4',.82),lR=limb(-.48,0,.92,1.9,pants,o.shoe||'#f4f4f4',.82);
 const head=new T.Group();head.position.y=1.92;hip.add(head);
 const hb=box(1.62,1.5,1.45,skin,0,.75,0,.36);head.add(hb);
 const face=new Face(1.5,{skin,...o.face});face.m.position.set(0,.74,.735);head.add(face.m);
 o.hair?.(head);o.extra?.({head,torso,hip,aL,aR,g});
 return {g,hip,torso,head,aL,aR,lL,lR,face,o};
}
// spiky / bob / bun hair
const cone=(r,h,c,x,y,z,rx,rz)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,5),mat(c,{flatShading:true}));m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=true;return m};
export const hair={
 swoop:c=>h=>{h.add(box(1.78,.62,1.62,c,0,1.42,-.05,.28));h.add(box(1.74,1.0,.5,c,0,.98,-.62,.2));const d=shade(c,.86);[-.6,-.2,.2,.6].forEach((x,i)=>{const b=box(.52,.42,.4,i%2?c:d,x,1.33-.05*i,.72,.17);b.rotation.z=-.35;h.add(b)});h.add(box(.2,.6,.6,c,-.83,1.0,.1,.1),box(.2,.6,.6,c,.83,1.0,.1,.1));const t=box(.5,.5,.6,d,.15,1.82,.1,.2);t.rotation.z=.5;h.add(t)},
 curly:c=>h=>{const d=shade(c,.85);for(let i=0;i<26;i++){const a=i*2.4,r=.3+.55*Math.sqrt(i/26);h.add(ball(.34,i%3?c:d,Math.cos(a)*r,1.72-r*r*.42,Math.sin(a)*r-.08))}for(let i=0;i<9;i++)h.add(ball(.3,i%2?c:d,(i%3-1)*.6,1.2-Math.floor(i/3)*.32,-.68))},
 long:c=>h=>{const d=shade(c,.87);h.add(box(1.82,.66,1.66,c,0,1.4,-.04,.3));h.add(box(1.84,2.3,.52,c,0,.35,-.66,.24));for(const s of[-1,1]){h.add(box(.3,1.75,.62,d,s*.86,.55,.18,.14));}h.add(box(1.0,.36,.34,c,-.3,1.3,.72,.15),box(.62,.36,.34,d,.48,1.33,.72,.15))},
 bob:c=>h=>{const d=shade(c,.87);h.add(box(1.86,.66,1.68,c,0,1.4,-.04,.3));h.add(box(1.9,1.3,.6,c,0,.82,-.6,.28));for(const s of[-1,1])h.add(box(.34,1.12,.9,d,s*.88,.82,.16,.16));[-.55,-.18,.18,.55].forEach((x,i)=>h.add(box(.4,.42,.32,i%2?c:d,x,1.27,.74,.12)))},
 puffs:c=>h=>{h.add(box(1.76,.55,1.6,c,0,1.42,-.06,.27));h.add(box(1.74,.9,.4,c,0,1,-.6,.18));for(const s of[-1,1]){h.add(ball(.6,c,s*.98,1.75,-.2));h.add(cyl(.24,.24,.2,'#ffd23e',s*.68,1.55,-.15))}},
 bun:c=>h=>{h.add(box(1.76,.55,1.6,c,0,1.42,-.06,.27));h.add(box(1.74,1.1,.4,c,0,.95,-.6,.18));h.add(ball(.52,c,0,2.0,-.25));h.add(box(.9,.3,.3,c,-.4,1.36,.7,.14),box(.9,.3,.3,c,.4,1.36,.7,.14))},
 side:c=>h=>{h.add(box(1.72,.3,1.56,c,0,1.48,-.05,.14));h.add(box(1.72,.8,.4,c,0,1.05,-.6,.18));for(const s of[-1,1])h.add(box(.16,.62,.8,c,s*.82,1.02,-.1,.07))}
};
export function glasses(head,c='#222'){for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.27,.045,8,24),mat(c));t.position.set(s*.29,.86,.8);head.add(t)}head.add(box(.12,.05,.05,c,0,.88,.82,0))}
export function duck(c,o={}){const g=new T.Group(),beak='#ff9620';
 g.add(box(1.25,1.0,1.35,c,0,.72,0,.4));const tail=box(.6,.42,.5,c,0,1.02,-.72,.16);tail.rotation.x=.6;g.add(tail);
 const wL=box(.18,.6,.85,o.wing||c,.68,.78,-.05,.09),wR=box(.18,.6,.85,o.wing||c,-.68,.78,-.05,.09);g.add(wL,wR);
 for(const s of[-1,1])g.add(box(.4,.12,.55,beak,s*.32,.08,.12,.05),box(.12,.25,.12,beak,s*.32,.22,0,.03));
 const head=new T.Group();head.position.set(0,1.18,.18);g.add(head);head.add(box(1.02,.98,.98,o.head||c,0,.5,0,.33));
 for(const s of[-1,1]){head.add(ball(.15,'#ffffff',s*.27,.62,.44,1,1.2,.5));head.add(ball(.085,'#15101a',s*.25,.62,.52,1,1.2,.5))}
 const up=box(.62,.16,.55,beak,0,.38,.66,.07),lo=box(.56,.12,.46,'#e87d10',0,.25,.6,.05);head.add(up);const jaw=new T.Group();jaw.position.set(0,.28,.42);lo.position.set(0,-.02,.2);jaw.add(lo);head.add(jaw);
 return {g,head,jaw,wL,wR}}
// ---------- poses: [aL.x,aL.z,aR.x,aR.z,torsoLean,headX,headZ]
export const P={idle:[0,.06,0,-.06,0,0,0],talk:[-.55,.12,-.75,-.1,.04,0,.04],wave:[0,.08,-.2,-2.75,0,0,-.1],point:[0,.1,-1.55,.05,.1,.02,0],up:[-2.7,.35,-2.7,-.35,-.1,-.12,0],shock:[-.6,.9,-.6,-.9,-.14,-.08,0],hips:[-.25,.62,-.25,-.62,-.03,0,0],hide:[-1.9,-.35,-1.9,.35,.18,.2,0],shy:[-.35,-.2,-.35,.2,.06,.14,.14],cross:[-1.15,-.55,-1.15,.55,-.05,0,0],think:[-.2,.05,-1.62,.3,0,-.05,.12],heart:[-1.35,-.55,-1.35,.55,.02,-.06,.16],sneeze:[-1.7,-.5,-1.7,.5,.5,.35,0],cheer:[-2.95,.15,-2.95,-.15,-.05,-.18,0],slump0:[.05,.02,.05,-.02,.08,.12,0],slump:[.05,.02,.05,-.02,.22,.45,0],carry:[-1.35,-.05,-1.35,.05,-.08,0,0],flat:[-1.57,1.2,-1.57,-1.2,0,0,0]};
