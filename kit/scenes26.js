import {T,box,ball,cyl,G,mat,tex,sign,ease,back} from './lib.js';
import * as BGU from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry as RB} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {avatar,hair2,studs,F2} from './rb.js';import {hallSet,proj,windowTex,txt} from './scenes.js';import {scenes5,suit} from './scenes5.js';import {goose,soft,wr} from './scenes13.js';
const PI=Math.PI,H=PI/2,cut=q=>Math.min(1,Math.max(0,q)),fr=v=>v-Math.floor(v),rnd=(a,b=0)=>fr(Math.sin(a*127.1+b*311.7+7.3)*43758.5453);
const at=(a,l)=>typeof a=='string'?l.d+parseFloat(a.slice(1)):a;
// ---- falling things: one coloured geometry each, drawn many times
const col=(g,c)=>{g=g.index?g.toNonIndexed():g;const k=new T.Color(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=k.r;a[i*3+1]=k.g;a[i*3+2]=k.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
const bx=(w,h,d,c,x=0,y=0,z=0,r=.05)=>col(new RB(w,h,d,2,Math.min(r,w/2.01,h/2.01,d/2.01)).translate(x,y,z),c);
const sp=(r,c,x=0,y=0,z=0,sy=1)=>col(new T.SphereGeometry(r,14,10).scale(1,sy,1).translate(x,y,z),c);
const cy=(a,b,h,c,x=0,y=0,z=0,rx=0)=>col(new T.CylinderGeometry(a,b,h,16).rotateX(rx).translate(x,y,z),c);
const M=l=>BGU.mergeGeometries(l);
const ITEM={
 bread:()=>M([bx(1.15,.5,.55,'#d98c3f',0,0,0,.22),...[-.3,0,.3].map(x=>bx(.1,.06,.46,'#ffe0a8',x,.25,0,.02))]),
 toast:()=>M([bx(.8,.8,.16,'#8a4b1c',0,0,0,.06),bx(.62,.62,.18,'#e0a050',0,0,0,.05)]),
 coin:()=>M([cy(.34,.34,.1,'#ffc921',0,0,0,H),cy(.22,.22,.13,'#ffe884',0,0,0,H)]),
 bill:()=>M([bx(.95,.03,.5,'#51b865',0,0,0,.01),cy(.15,.15,.05,'#d3f9d8')]),
 flower:()=>M([...[0,1,2,3,4].map(i=>sp(.17,i%2?'#ff8fc0':'#ff6fae',Math.cos(i*1.2566)*.2,0,Math.sin(i*1.2566)*.2,.45)),sp(.13,'#ffe14d',0,.04,0,.7)]),
 ball:()=>M([sp(.58,'#3b2f8f'),...[[-.13,0],[.13,0],[0,.24]].map(([x,y])=>cy(.075,.075,.06,'#0c0920',x,y+.1,.55,H))]),
 rain:()=>col(new T.BoxGeometry(.05,.62,.05),'#4aa8ff'),
 mug:()=>M([cy(.26,.22,.5,'#ffffff'),cy(.21,.21,.03,'#5c3a1e',0,.25,0),bx(.12,.3,.08,'#ffffff',.33,0,0,.03)]),
 letter:()=>M([bx(.5,.5,.5,'#ffd43b',0,0,0,.06),bx(.36,.36,.52,'#e03131',0,0,0,.02)]),
 candle:()=>M([cy(.11,.11,.8,'#ff8fb8'),cy(.115,.115,.12,'#fff',0,.15,0),cy(.115,.115,.12,'#fff',0,-.15,0),sp(.15,'#ff9420',0,.55,0,1.7),sp(.08,'#fff3a0',0,.52,.07,1.6)])};
const SPEC={bread:[9,1.5,7],toast:[9,1.5,7],coin:[22,1.3,8],bill:[9,2.6,0],flower:[20,2.6,0],ball:[4,1.5,11],rain:[46,.5,10],mug:[6,1.5,8],letter:[11,1.4,7],candle:[9,1.4,7]},RESTY={bread:.25,coin:.2,bill:.05,flower:.08,ball:.55,mug:.25,letter:.25,candle:.14,toast:.1,rain:0};
const geo={},IM=(k,n,o={})=>{geo[k]??=ITEM[k]();const m=new T.InstancedMesh(geo[k],new T.MeshPhongMaterial({vertexColors:true,shininess:40,...o}),n);m.castShadow=k!='rain';m.frustumCulled=false;return m};
const D=new T.Object3D();
class Rain{constructor(S,k,n){this.k=k;this.n=n||SPEC[k][0];this.m=IM(k,this.n,k=='rain'?{transparent:true,opacity:.85,emissive:'#1463b8',emissiveIntensity:.5}:k=='candle'?{emissive:'#553300'}:{});S.add(this.m)}
 // drop from y0 at (x,z); things that hit the head bounce off it
 set(t,x,y0,z,o={}){const[,P,g]=SPEC[this.k],{r=1.45,head=5.75,n=this.n,on=-99,floor=0,sc=1}=o;this.m.visible=true;
  for(let i=0;i<this.n;i++){const c=t/P+fr(i*.618034),j=Math.floor(c),s=(c-j)*P,a=rnd(i,j)*2*PI,R=Math.sqrt(rnd(i+.5,j))*r;let X=x+Math.cos(a)*R,Z=z+Math.sin(a)*R*.8,y,ro=s*(2+3*rnd(i,3)),z0=sc,fl=RESTY[this.k]+floor;
   if(g){const v=this.k=='rain'?9:1.2,hit=R<1&&this.k!='rain'&&head;y=y0-v*s-g*s*s;if(hit){const sh=(-v+Math.sqrt(v*v+4*g*(y0-head)))/(2*g);if(s>sh){const w=s-sh;y=head+2.4*w-11*w*w;X+=Math.cos(a)*w*3.2;Z+=Math.abs(Math.sin(a))*w*2.6}}if(this.k=='rain'&&hit==false&&R<.95&&y<head)z0=0}
   else{y=y0-s*3.1;X+=Math.sin(s*3+i)*.3;ro=s*1.7+i}
   if(y<fl){y=fl;ro=this.k=='ball'?i:0;if(this.k=='rain')z0=0}
   if(s>P*.88)z0*=(P-s)/(P*.12);if(s<.1)z0*=s/.1;if(i>=n||t-s<on)z0=0;
   D.position.set(X,y,Z);if(this.k=='rain')D.rotation.set(0,0,0);else if(y==fl)D.rotation.set(this.k=='coin'?H:this.k=='candle'?H:0,i,0);else D.rotation.set(ro,i*2+ro*.6,ro*.5);D.scale.setScalar(Math.max(.0001,z0));D.updateMatrix();this.m.setMatrixAt(i,D.matrix)}this.m.instanceMatrix.needsUpdate=true}}
const pile=(S,k,n,r0,r1,lay=1)=>{const m=IM(k,n);for(let i=0;i<n;i++){const a=i*2.39996,R=r0+(r1-r0)*Math.sqrt(rnd(i,9));D.position.set(Math.cos(a)*R,RESTY[k]+(i%lay)*.28*(1-(R-r0)/(r1-r0)),Math.sin(a)*R*.8);D.rotation.set(k=='coin'?H+.3*(rnd(i)-.5):0,i*1.7,0);D.scale.setScalar(1);D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.receiveShadow=true;S.add(m);return m};
// ---- clouds have little faces
const CW={};const cloud=(gray=0)=>{const g=new T.Group(),m=new T.MeshPhongMaterial({color:'#ffffff',emissive:'#8fa3c8',emissiveIntensity:.35,shininess:4});for(const[x,y,z,r]of[[0,.1,0,1.0],[-1.05,-.1,.05,.72],[1.05,-.1,.05,.72],[-.5,.5,-.15,.75],[.55,.5,-.15,.8],[-1.65,-.25,0,.42],[1.65,-.25,0,.42],[0,-.25,.25,.75],[.0,.75,-.2,.6]]){const b=new T.Mesh(new T.SphereGeometry(r,20,14),m);b.position.set(x,y,z);b.castShadow=true;g.add(b)}
 const f=new F2(1.35,{});f.m.position.set(0,-.02,1.06);g.add(f.m);f.m.renderOrder=2;return{g,m,f}};
const WHITE=new T.Color('#ffffff'),GRAY=new T.Color('#8792a8'),STORM=new T.Color('#4c556b');
// ---- town
const roof=(w,h,d,c)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(0,h);s.lineTo(w/2,0);s.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).translate(0,0,-d/2),mat(c,{flatShading:true}));m.castShadow=true;m.receiveShadow=true;return m};
const house=(o)=>{const{w=7,h=6,d=6,c,r,t='#fff',dc='#8a5a34',rh=3.4}=o,g=new T.Group();g.add(box(w,h,d,c,0,h/2,0,.06),box(w+.3,.35,d+.3,t,0,h,0,.04),box(w+.2,.5,d+.2,'#adb5bd',0,.25,0,.04));if(!o.flat){const k=roof(w+1.2,rh,d+1,r);k.position.y=h+.15;g.add(k)}
 if(!o.nodoor)g.add(box(1.7,3.4,.25,dc,o.dx||0,1.9,d/2+.05,.06),ball(.11,'#ffd43b',(o.dx||0)+.5,1.9,d/2+.25));
 for(const[x,y]of o.win||[[-2.2,3.4],[2.2,3.4]])g.add(box(1.9,2.1,.2,t,x,y,d/2+.02,.05),sign(1.6,1.8,windowTex,x,y,d/2+.14,0,80));return g};
const tree=(x,z,s=1,c='#3fae4a')=>{const g=G(cyl(.35,.5,3.2,'#8a5a34',0,1.6,0),box(3.4,2.4,3.4,c,0,4,0,.35),box(2.3,1.8,2.3,c,.1,5.8,0,.35));g.position.set(x,0,z);g.scale.setScalar(s);return g};
const ground=(w,d,a,b)=>{const f=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshPhongMaterial({map:studs(a,b,[w/2,d/2]),shininess:8}));f.rotation.x=-H;f.receiveShadow=true;return f};
const BK=[-7.5,-14];
const townSet=()=>{const S=new T.Group();S.add(ground(160,120,'#6fcf57','#80dc68'));
 const road=new T.Mesh(new T.PlaneGeometry(160,6),mat('#6b7280'));road.rotation.x=-H;road.position.set(0,.03,7);road.receiveShadow=true;const plaza=new T.Mesh(new T.PlaneGeometry(46,17),new T.MeshPhongMaterial({map:(()=>{const t=tex(256,256,c=>{c.fillStyle='#f0dcb4';c.fillRect(0,0,256,256);c.fillStyle='#e6cf9f';c.fillRect(0,0,128,128);c.fillRect(128,128,128,128)});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(9,3.4);return t})(),shininess:6}));plaza.rotation.x=-H;plaza.position.set(0,.02,-4.5);plaza.receiveShadow=true;S.add(road,plaza);for(let i=-12;i<13;i++){const m=new T.Mesh(new T.PlaneGeometry(2,.3),mat('#fff'));m.rotation.x=-H;m.position.set(i*5,.04,7);S.add(m)}S.add(box(90,.25,.5,'#ced4da',0,.12,3.9,.03));
 const P=(g,x,z,ry=0)=>{g.position.set(x,0,z);g.rotation.y=ry;S.add(g);return g};
 const bk=P(house({w:8,h:6.2,d:6,c:'#ffc2d4',r:'#e64980',dc:'#c2255c',win:[[-2.5,2.6],[2.5,2.6]]}),...BK);for(let k=0;k<8;k++){const a=box(1,.16,1.7,k%2?'#fff':'#e64980',-3.5+k,4.35,3.7,.03);a.rotation.x=.35;bk.add(a)}bk.add(sign(5,1.25,txt('BAKERY','#fff4e0','#c2255c',112),0,5.45,3.12));
 const th=P(house({w:9,h:9,d:7,c:'#fff1d0',r:'#3b5bdb',dc:'#5f3dc4',win:[[-3,3.2],[3,3.2],[-3,6.6],[3,6.6]]}),2.2,-16);th.add(box(3,4,3,'#fff1d0',0,13,0,.06),roof(4,2.6,4,'#3b5bdb').translateY(15),sign(2.2,2.2,(c,w)=>{c.fillStyle='#fff';c.strokeStyle='#343a40';c.lineWidth=18;c.beginPath();c.arc(w/2,w/2,w*.43,0,7);c.fill();c.stroke();c.lineCap='round';c.beginPath();c.moveTo(w/2,w*.2);c.lineTo(w/2,w/2);c.lineTo(w*.7,w*.58);c.stroke()},0,13.4,1.55),sign(5,1.1,txt('TOWN HALL','#3b5bdb','#fff',92),0,8.05,3.62));for(const x of[-1.5,1.5])th.add(cyl(.28,.28,4.6,'#fff',x,2.3,4.3));th.add(box(4.2,.5,1.9,'#fff',0,4.8,4.2,.05));
 P(house({c:'#a5d8ff',r:'#f76707',dc:'#1c7ed6'}),11.5,-14);P(house({c:'#b2f2bb',r:'#2f9e44',dc:'#e8590c',h:7}),20,-13,-.25);P(house({c:'#ffe066',r:'#ae3ec9',dc:'#862e9c'}),-17,-13.5,.2);P(house({c:'#ffd8a8',r:'#0c8599',h:7.5}),-25.5,-10,.5);P(house({c:'#d0bfff',r:'#c92a2a'}),29,-9,-.6);P(house({c:'#ffc9c9',r:'#5c7cfa'}),-15,-27);P(house({c:'#c3fae8',r:'#e8590c',h:8}),14,-28);
 for(const[x,z,s,c]of[[-12.4,-11,.85],[7.2,-11.5,.8,'#ff9ec7'],[15.8,-10.5,.95],[-21.5,-7,1.1,'#59c265'],[24,-6,1,'#ff9ec7'],[-2.6,-22,1.3,'#59c265'],[-10,-24,1.4],[8,-25,1.5],[-32,-4,1.2],[34,-3,1.2],[-23,-24,1.6],[24,-25,1.6]])S.add(tree(x,z,s,c));
 for(const x of[-15,17.5]){S.add(cyl(.12,.16,5,'#343a40',x,2.5,3.1),box(.7,.8,.7,'#fff3bf',x,5.3,3.1,.1),box(.95,.2,.95,'#343a40',x,5.8,3.1,.03))}
 for(const[x,z]of[[-4.2,-9.5],[8.5,-9.3],[-11,-9.6]])S.add(box(2.2,.8,.9,'#a0673a',x,.4,z,.06),...[0,1,2,3].map(i=>ball(.32,['#ff6b9d','#ffe14d','#fff','#ff8f4d'][i],x-.75+i*.5,1.0,z)));
 for(const[x,z,r]of[[-38,-52,17],[-12,-60,21],[18,-58,19],[44,-50,16]]){const m=new T.Mesh(new T.SphereGeometry(r,24,16),mat('#8fd67a'));m.scale.y=.6;m.position.set(x,-1,z);S.add(m)}
 S.userData={bk};return S};
const roomSet=()=>{const S=new T.Group(),fl=new T.Mesh(new T.PlaneGeometry(20,24),new T.MeshPhongMaterial({map:(()=>{const t=tex(256,256,c=>{c.fillStyle='#d9a066';c.fillRect(0,0,256,256);c.fillStyle='rgba(0,0,0,.14)';for(let i=0;i<4;i++)c.fillRect(0,i*64,256,4)});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,4);return t})(),shininess:30}));fl.rotation.x=-H;fl.position.z=2;fl.receiveShadow=true;const W='#8ec5f0';S.add(fl,box(8.2,12,.4,W,-5.5,6,-7,0),box(7.0,12,.4,W,5.5,6,-7,0),box(3.6,5.9,.4,W,.3,9.05,-7,0),box(.4,12,18,'#7db8e8',-9.5,6,1,0),box(.4,12,18,'#7db8e8',9.5,6,1,0),box(20,.5,.5,'#fff',0,.25,-6.8,.03));
 S.add(box(2.6,2.8,.2,'#fff',5.3,6,-6.75,.05),sign(2.3,2.5,windowTex,5.3,6,-6.62),sign(2.6,3,txt('RAIN\nRAIN\nGO\nAWAY','#ffd43b','#343a40',62),-5.4,6.6,-6.75));
 S.add(box(3.9,.3,.5,'#fff',.3,6.15,-6.85,.03),box(.3,6.1,.5,'#fff',-1.55,3.05,-6.85,.03),box(.3,6.1,.5,'#fff',2.15,3.05,-6.85,.03));const dr=new T.Group();dr.position.set(-1.4,0,-7);dr.add(box(3.4,6,.25,'#e8590c',1.7,3,0,.05),ball(.17,'#ffd43b',3.0,2.9,.25));S.add(dr);const out=new T.Mesh(new T.PlaneGeometry(40,30),new T.MeshBasicMaterial({color:'#a8e0ff'}));out.position.set(0,8,-22);const lawn=new T.Mesh(new T.PlaneGeometry(30,14),mat('#7fdc66'));lawn.rotation.x=-H;lawn.position.set(0,-.03,-14);S.add(out,lawn);const tr=tree(3.4,-17,1);S.add(tr);
 const rug=new T.Mesh(new T.CircleGeometry(4,30),mat('#ff8787'));rug.rotation.x=-H;rug.position.set(0,.03,1);rug.receiveShadow=true;S.add(rug);S.userData={dr};return S};
const hillSet=()=>{const S=new T.Group();S.add(ground(80,60,'#7ecb5c','#8fdb6c'));const t=tree(-4.6,-3,1.35,'#ff9ec7');S.add(t,tree(7.5,-9,1.3,'#59c265'),tree(-11,-12,1.5,'#59c265'));for(const[x,z,r]of[[-20,-34,15],[14,-36,18]]){const m=new T.Mesh(new T.SphereGeometry(r,24,16),mat('#9bd36f'));m.scale.y=.5;m.position.set(x,-1,z);S.add(m)}
 S.add(box(6.6,.35,1.6,'#b9763c',0,1.55,-.35,.06),box(6.6,.6,.25,'#b9763c',0,2.6,-1.2,.05),box(6.6,.6,.25,'#b9763c',0,3.45,-1.3,.05));for(const x of[-2.8,2.8])S.add(box(.35,1.5,1.3,'#495057',x,.75,-.35,.04),box(.3,2.3,.25,'#495057',x,2.6,-1.38,.04));return S};
const cake=()=>{const g=new T.Group(),fl=[];const tier=(r,h,y,c,ic,n)=>{g.add(cyl(r,r,h,c,0,y+h/2,0,40),cyl(r+.12,r+.12,.45,ic,0,y+h-.15,0,40));for(let i=0;i<n;i++){const a=i/n*2*PI;g.add(ball(.3,ic,Math.cos(a)*r,y+h-.5-.25*(i%2),Math.sin(a)*r,1,1.5,1),ball(.24,['#ff6b6b','#ffe14d','#74c0fc'][i%3],Math.cos(a)*r,y+.3,Math.sin(a)*r))}};
 tier(4.4,3,0,'#ff9ec7','#fff',26);tier(3.3,2.8,3,'#fff0c9','#ff6fae',20);tier(2.3,2.5,5.8,'#b197fc','#fff',16);
 const cd=(x,y,z,i)=>{const k=G(cyl(.1,.1,.95,i%2?'#ff6b6b':'#4dabf7',0,.47,0,8));const f=new T.Mesh(new T.SphereGeometry(.15,8,8),new T.MeshBasicMaterial({color:'#ffb020'}));f.scale.y=1.8;f.position.y=1.15;k.add(f);fl.push(f);k.position.set(x,y,z);g.add(k);return k};
 let i=0;for(const[r,y,n]of[[3.85,3,26],[2.8,5.8,18],[1.95,8.3,13]])for(let j=0;j<n;j++){const a=(j+.5)/n*2*PI;cd(Math.cos(a)*r,y,Math.sin(a)*r,i++)}
 g.add(sign(3.2,1.7,(c,w,h)=>{c.font='190px LG';c.textAlign='center';c.textBaseline='middle';c.lineWidth=26;c.strokeStyle='#c2255c';c.lineJoin='round';c.strokeText('100',w/2,h/2+12);c.fillStyle='#ffe14d';c.fillText('100',w/2,h/2+12)},0,1.45,4.5));
 g.userData={fl};return g};
const CK=[1.5,-7];
export const people=()=>{
 const baker=avatar({skin:'#f2c29b',shirt:'#ffffff',sleeve:'#ffffff',cuff:'#ff8fb1',pants:'#5c6b8a',shoe:'#3a2a20',hair:h=>{h.add(box(1.74,.5,.34,'#a85a24',0,1.05,-.72,.12),cyl(.95,.95,.55,'#fff',0,1.72,0,24));for(const[x,z]of[[0,0],[-.55,.2],[.55,.2],[-.3,-.5],[.35,-.5],[0,.55]])h.add(ball(.62,'#fff',x,2.25,z))},face:{brow:'#a85a24',bw:5},print:(c,w,h)=>{c.fillStyle='#ff8fb1';c.beginPath();c.roundRect(w*.16,h*.2,w*.68,h*.9,30);c.fill();c.fillStyle='#fff';c.font=`${h*.2}px LG`;c.textAlign='center';c.fillText('BREAD',w/2,h*.55)},extra:({head})=>{for(const s of[-1,1]){const m=box(.55,.22,.18,'#a85a24',s*.27,.5,.84,.09);m.rotation.z=-s*.25;head.add(m)}}});
 const mayor=avatar({skin:'#c98d62',shirt:'#3b2a66',sleeve:'#3b2a66',cuff:'#fff',pants:'#2a1f47',shoe:'#111',hair:h=>{for(const s of[-1,1])h.add(box(.25,.6,.9,'#e9ecef',s*.84,1.05,-.15,.1));h.add(box(1.7,.7,.3,'#e9ecef',0,1.0,-.74,.1),cyl(1.25,1.25,.14,'#2a1f47',0,1.56,0,28),cyl(.82,.86,1.25,'#2a1f47',0,2.2,0,28),cyl(.88,.88,.28,'#ffc921',0,1.8,0,28))},face:{brow:'#e9ecef',bw:5.5},print:(c,w,h)=>{suit(0,'#e03131')(c,w,h);c.save();c.translate(w/2,h/2);c.rotate(-.75);c.fillStyle='#ffc921';c.fillRect(-w,-h*.11,2*w,h*.22);c.fillStyle='#3b2a66';c.font=`${h*.17}px LG`;c.textAlign='center';c.textBaseline='middle';c.fillText('MAYOR',0,4);c.restore()}});
 const coach=avatar({skin:'#8a5a3c',shirt:'#12b886',sleeve:'#12b886',stripe:'#fff',pants:'#212529',shoe:'#fff',hair:h=>{h.add(box(1.74,.5,1.68,'#e8590c',0,1.5,-.02,.25),box(1.4,.14,.9,'#c2410c',0,1.33,1.05,.06),box(1.7,.5,.3,'#1a1412',0,1.0,-.73,.1))},face:{bw:5.2},print:(c,w,h)=>{c.fillStyle='#fff';c.font=`${h*.22}px LG`;c.textAlign='center';c.fillText('COACH',w/2,h*.62);c.strokeStyle='#212529';c.lineWidth=7;c.beginPath();c.moveTo(w*.3,0);c.lineTo(w*.5,h*.3);c.lineTo(w*.7,0);c.stroke();c.fillStyle='#ffd43b';c.beginPath();c.arc(w*.5,h*.33,16,0,7);c.fill()}});
 return{baker,mayor,coach}};
export {townSet};
export const scenes26={cloud(S){
 const b=scenes5.battery(S),{finn,skye,dave,teach}=b.cast;b.update({shot:{set:'x'},st:{},lt:0,t:0,i:0,l:{d:0}});let bowlI=99;
 const hallG=hallSet(),sets={town:townSet(),room:roomSet(),hill:hillSet(),hall:hallG};for(const k in sets)S.add(sets[k]);
 const{baker,mayor,coach}=people();
 const cast={finn,skye,dave,teach,baker,mayor,coach};for(const k of['baker','mayor','coach'])S.add(cast[k].g);
 const KIND={baker:'bread',mayor:'coin',skye:'flower',coach:'ball',finn:'rain',teach:'mug',dave:'letter'},cl={},rn={},pl={};for(const k in KIND){cl[k]=cloud();S.add(cl[k].g);rn[k]=new Rain(S,KIND[k])}
 const bills=new Rain(S,'bill');pl.baker=pile(S,'bread',26,1.2,2.6,2);pl.mayor=pile(S,'coin',70,1.1,2.6,3);pl.skye=pile(S,'flower',46,.9,2.6);pl.coach=pile(S,'ball',5,1.6,2.8);
 const gcl=cloud();S.add(gcl.g);const gr=new Rain(S,'candle',12),fireBread=new Rain(S,'bread',16),fireCoin=new Rain(S,'coin',34),fireBall=new Rain(S,'ball',4);
 const gs=goose();S.add(gs.g);
 const puddle=new T.Mesh(new T.CircleGeometry(1.7,30),new T.MeshPhongMaterial({color:'#4da3e8',transparent:true,opacity:.8,shininess:120,specular:'#ffffff'}));puddle.rotation.x=-H;S.add(puddle);
 const storm=IM('rain',800,{transparent:true,opacity:.75,emissive:'#3b8be0',emissiveIntensity:.5});S.add(storm);
 const ck=cake();ck.position.set(CK[0],0,CK[1]);S.add(ck);const fly=new T.Mesh(ITEM.candle(),new T.MeshPhongMaterial({vertexColors:true,emissive:'#553300'}));fly.scale.setScalar(1.5);S.add(fly);
 const bunt=new T.Group();for(let r=0;r<2;r++)for(let i=0;i<34;i++){const x=-17+i,s=new T.Mesh(new T.ConeGeometry(.42,.9,3),mat(['#ff6b6b','#ffe14d','#4dabf7','#69db7c'][i%4],{flatShading:true}));s.rotation.x=PI;s.position.set(x,8.2+.9*Math.cos((i%11-5)/5*1.5+PI),-9.6+r*7.6);if(r)s.position.y+=3.6;bunt.add(s)}S.add(bunt);
 // fire on the bakery roof
 const FL=[...Array(34)].map((_,i)=>{const m=new T.Mesh(new T.ConeGeometry(.75,2.3,7).translate(0,1.05,0),new T.MeshBasicMaterial({color:['#ff5a1f','#ff8a1f','#ffc31f','#fff0a0'][i%4],fog:false}));S.add(m);return m}),SM=[...Array(22)].map((_,i)=>{const m=new T.Mesh(new RB(1.5,1.5,1.5,2,.3),new T.MeshLambertMaterial({color:'#6a6470',fog:false}));S.add(m);return m}),glow=new T.PointLight('#ff7a20',0,30,1.2);glow.position.set(BK[0],8,BK[1]+6);S.add(glow);
 const holes=[[-1.5,1.0],[1.4,1.1]].map(([x,y])=>{const m=new T.Mesh(new T.CircleGeometry(.75,9),new T.MeshBasicMaterial({color:'#1c1014'}));S.add(m);m.userData=[x,y];return m});
 const fuel=u=>BK[1]+2+u;
 // props
 const umb=new T.Group();{const m=new T.Mesh(new T.ConeGeometry(2.5,1.25,8,1,true),new T.MeshPhongMaterial({color:'#e03131',side:T.DoubleSide,flatShading:true}));m.castShadow=true;m.position.set(1.0,3.4,-.3);umb.add(m,cyl(.07,.07,5.2,'#495057',0,1.3,0,8))}S.add(umb);
 const bed=G(box(4.4,1.2,6.4,'#a0673a',0,.6,0,.1),box(4.2,.8,6.2,'#fff',0,1.5,0,.25),box(4.4,2.8,.4,'#a0673a',0,1.9,-3.2,.1),box(2.6,.5,1.3,'#dbe4ff',0,2.05,-2.2,.2),box(4.3,.5,3.8,'#4dabf7',0,1.95,1.2,.2));S.add(bed);
 const desk=G(box(5,.3,2.2,'#c98a4b',0,3.0,0,.05),box(.3,3,2,'#a86f38',-2.3,1.5,0,.03),box(.3,3,2,'#a86f38',2.3,1.5,0,.03),box(1.5,.06,1.1,'#fff',0,3.2,.1,.01),box(.5,.8,.5,'#e03131',1.7,3.5,-.3,.05));const sg=sign(1.3,.9,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='rgba(60,90,220,.55)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(w*(.2+.15*i),h*(.3+.12*(i%3)),24,16+i*4,0,0,7);c.fill()}},0,3.24,.1);sg.rotation.x=-H;desk.add(sg);S.add(desk);
 const mop=G(cyl(.08,.08,5,'#c98a4b',0,2.7,0,8),box(1.1,.5,.5,'#e9ecef',0,.25,0,.12));S.add(mop);
 const slice=[...Array(3)].map(()=>{const m=new T.Mesh(ITEM.toast(),new T.MeshPhongMaterial({vertexColors:true}));m.castShadow=true;S.add(m);return m});
 const bag=G(box(1.5,1.7,.8,'#1c7ed6',0,.95,0,.15),box(.7,.2,.2,'#343a40',0,1.95,0,.05));S.add(bag);
 const bow=new T.Group();['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].forEach((c,i)=>{const m=new T.Mesh(new T.TorusGeometry(15-i*.85,.45,8,60,PI),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.85,fog:false}));bow.add(m)});bow.position.set(0,1,-34);S.add(bow);
 b.cast.pops.g.visible=false;const mini=[...Array(8)].map(()=>{const m=dave.g.clone(true);m.scale.setScalar(.24);S.add(m);return m});
 const SKYC={day:new T.Color('#86d2ff'),eve:new T.Color('#ffc48a'),dusk:new T.Color('#8ea0cf'),storm:new T.Color('#5c6a86'),smoke:new T.Color('#ffb98a'),in:new T.Color('#9fd0f5')},FOG=new T.Fog('#bfe6ff',42,105),bg=new T.Color();S.background=bg;
 return {set0:'town',C:{},cast,wipe:'#4DABF7',sun:[7],col:{fvo:'#ffffff',finn:'#FFB066',skye:'#FF9CC2',dave:'#FFE14D',teach:'#7FE0F0',baker:'#FFC58A',mayor:'#D9B8FF'},
 init(sh,L){bowlI=sh.findIndex(s=>s.bowl);sh.forEach((s,i)=>{for(const c of s.cams||[])if(c.w!=null)c.at=L[i].words[c.w][1]-L[i].t-.03;(s.cams||[]).forEach((c,j)=>c.end=s.cams[j+1]?.at)})},
 update(e){const{t,lt:q,l,shot,st,hemi,sun,rim,i}=e,town=shot.set=='town';for(const k in sets)sets[k].visible=k==shot.set;
  const fire=shot.fire==null?0:shot.fire<0?1:ease((q-shot.fire)/.4),fl=!!shot.flood,put=fl?1-ease((q-.9)/1.1):fire,storming=fl?1:shot.miss?.7*ease(cut((q-l.d*.45)/(l.d*.5))):0;
  const key=shot.set=='hill'?(shot.night?'dusk':'eve'):!town?'in':fl?'storm':shot.after?'dusk':shot.fire!=null?'smoke':'day';bg.copy(SKYC[key]);if(shot.miss)bg.lerp(SKYC.storm,storming);if(shot.fire>0)bg.copy(SKYC.day).lerp(SKYC.smoke,fire);S.fog=town||shot.set=='hill'?FOG:null;FOG.color.copy(bg);
  const dim=fl?.55:shot.miss?1-.4*storming:shot.after?.8:shot.night?.7:1;hemi.intensity=2*dim;sun.intensity=1.9*(fl?.35:shot.night?.4:shot.after?.7:dim);rim.intensity=1.1*dim;hemi.color.set(shot.set=='hill'&&!shot.night?'#ffe6c0':shot.night||fl||shot.after?'#c3d3ff':'#ffffff');
  for(const k in cast)cast[k].g.rotation.x=0;
  // everybody's cloud and what it rains
  for(const k in KIND){const c=cl[k],p=cast[k].g.position,v=!!st[k].vis,r=rn[k];c.g.visible=v;r.m.visible=false;if(pl[k])pl[k].visible=v&&!shot.cake&&shot.fire==null&&!shot.after;if(!v)continue;let y=(shot.set=='hill'?6.6:shot.bed?7.2:8.15)+Math.sin(t*1.7+k.length)*.12,s=1,g=0,f='smile',type=1,X=p.x,Z=p.z;
   if(k=='baker'||k=='mayor'||k=='coach'){y+=k=='mayor'?1.0:k=='baker'?.75:.3}
   if(pl[k])pl[k].position.set(p.x,.02,p.z);
   if(k=='baker'&&shot.breadAt!=null&&q<shot.breadAt){type=0;f='panic';X+=Math.sin(t*50)*.05}
   if(k!='finn'&&shot.fire!=null&&!shot.breadAt&&!shot.hot&&!shot.bowl)type=.0;if(shot.hot||shot.bowl)type=1;if(shot.after&&k=='skye')type=1;if(shot.party)f='happy';
   if(k=='finn'){g=.75;f='sad';if(shot.hard&&q>at(shot.hard,l)-.05){g=1;s=1.18;f='angry'}
    if(shot.umb&&q<=shot.umb)y=10;if(shot.umb&&q>shot.umb){const u=back(cut((q-shot.umb)/.35));y=10+(6.85-10)*u;s=.55;Z+=.35;f='smug';X+=.0}
    if(shot.dry){type=0;g=.25;f=shot.dry==2?'panic':'smile';if(shot.set=='hill')f='happy',g=0;if(shot.dry==2){X+=Math.sin(t*60)*.06*(q<l.d?1:0);const z=1+.08*Math.sin(t*30)*(q<l.d?1:0);s=z}}
    if(shot.first){type=0;g=.2+.6*ease(q/l.d);f='sad'}
    if(shot.miss){type=cut((q-l.d*.4)*2)>0?1:0;g=.4+.9*storming;s=1+1.2*storming;y+=1.4*storming;f=storming>.3?'sad':'sad'}
    if(fl){const u=ease(cut(q/.5));g=1.6;s=2.2+4.5*u;y=9.6+7.5*u;Z-=5*u;type=0}
    if(shot.after){g=.3;type=0;f='smile'}if(shot.bow||shot.daves){g=0;type=0;f='happy'}if(shot.door!=null){g=.7;f=shot.door?'shock':'sad';if(shot.door)type=0}}
   c.g.position.set(X,y,Z);c.g.scale.set(s*(1+.03*Math.sin(t*3)),s*(1-.03*Math.sin(t*3)),s);c.g.rotation.y=Math.min(.5,Math.max(-.5,cast[k].g.rotation.y*.4));c.m.color.copy(WHITE).lerp(GRAY,cut(g)).lerp(STORM,cut(g-1));c.m.emissiveIntensity=.35*(1-.6*cut(g));c.f.set(f,0,((t*30+k.length*17)%110)<4,0,0);c.f.m.visible=!fl;
   if(type){const hd=5.75+(k=='mayor'?1.25:k=='baker'?1.0:.1),heavy=k=='finn'&&shot.hard&&q>at(shot.hard,l);const sit=shot.set=='hill'?4.35:0;
    r.set(t,X,y-.4,Z,{r:k=='rain'?1.3:s<1?.55:1.5*Math.min(1.5,s),head:sit||(shot.bed?3.1:hd),floor:shot.bed&&0?2:0,on:k=='baker'&&shot.breadAt?l.t+shot.breadAt:-99,n:k=='finn'?(heavy?46:s<1?26:34):undefined});if(shot.umb&&q<shot.umb&&k=='finn')r.m.visible=false;if(k=='mayor'&&!shot.fire)bills.set(t,X,y-.3,Z,{r:1.8})}}
  bills.m.visible=!!st.mayor.vis&&shot.fire==null&&!shot.gs;
  // rain on top of the umbrella before the cloud ducks under it
  umb.visible=!!shot.umb;if(shot.umb){const p=finn.g.position;umb.position.set(p.x-1.35,4.7,p.z+.55);umb.scale.setScalar(back(cut((q-.15)/.3)));finn.aR.rotation.set(-1.3,0,.35);if(q<shot.umb){const r=rn.finn;r.set(t,cl.finn.g.position.x,cl.finn.g.position.y-.3,p.z,{r:1.5,floor:8.2,head:0});}else finn.face.set('flat',0,0,0,0);if(q<shot.umb&&q>.4)finn.face.set('happy',0,0,0,0)}
  puddle.visible=!!st.finn.vis&&!shot.dry&&!shot.first&&!shot.bow&&!shot.daves&&!shot.bed&&!shot.miss||!!shot.wet;if(puddle.visible){const p=st.finn.vis?finn.g.position:teach.g.position;puddle.position.set(p.x,.06,p.z+.2);puddle.scale.setScalar(shot.wet?2.6:fl?3.5*ease(q/1.5)+.1:shot.after?3:1+.04*Math.sin(t*9))}
  if(shot.miss){finn.face.set('sad',0,1,0,0);finn.head.rotation.x=.12*ease(q/1.2)}
  // bed, desk, mop, door
  bed.visible=!!shot.bed;if(shot.bed){bed.position.set(0,0,-1.2);finn.g.position.set(0,1.0,-.7);finn.lL.rotation.x=finn.lR.rotation.x=-H+.02;finn.aL.rotation.set(-.5,0,.3);finn.aR.rotation.set(-.5,0,-.3);finn.hip.rotation.x=0;cl.finn.g.position.set(0,8.4,-.7);rn.finn.set(t,0,8,-.3,{r:1.9,head:6.6,floor:2.3})}
  desk.visible=!!shot.desk;desk.position.set(0,0,.6);mop.visible=!!shot.mop;if(shot.mop){mop.position.set(-2.3,0,.7);mop.rotation.z=.12;teach.aR.rotation.set(-1.1,0,-.35);puddle.scale.setScalar(2.8)}
  const dr=sets.room.userData.dr;dr.rotation.y=shot.door==1?-1.9*ease(cut((q+.05)/.25)):shot.door===0&&q>l.d-.4?Math.sin(t*70)*.012:0;bag.visible=!!shot.bag;bag.position.set(2.0,0,-5.2);if(shot.bag){finn.g.rotation.y=q<(shot.cams[1].at)?2.75:.25;if(q<shot.cams[1].at){finn.g.position.set(-5.2,0,-1.5)}else{dave.g.visible=false;cl.dave.g.visible=rn.dave.m.visible=false;const u=q-shot.cams[1].at;finn.face.set(u<.5?'shock':'love',0,0,0,0);finn.aL.rotation.set(-.9,0,-.4);finn.aR.rotation.set(-.9,0,.4);if(q>=shot.cams[2].at){dave.g.visible=cl.dave.g.visible=rn.dave.m.visible=true;finn.g.visible=cl.finn.g.visible=false}}puddle.visible=false}
  if(shot.set=='hill'){for(const c of[finn,dave]){c.g.position.y=-.27;c.g.position.z=-.1;c.lL.rotation.x=c.lR.rotation.x=-H+.08;c.hip.rotation.x=0}if(shot.first)finn.head.rotation.x=.25*ease(q/1.2)}
  // party, goose, fire
  ck.visible=!!shot.cake;bunt.visible=!!(shot.cake&&shot.gs!='cake'||shot.bow||shot.daves);if(shot.cake){const g=shot.party&&l.who=='fvo'&&shot.cams?back(cut((q-shot.cams[1].at+.1)/.45)):1;const early=shot.cams&&q<shot.cams[1].at;ck.scale.setScalar(early?.0001:Math.max(.01,g));ck.userData.fl.forEach((f,j)=>{f.scale.set(1,1.7+.35*Math.sin(t*19+j*2.1),1)})}
  const gk=shot.gs;gs.g.visible=!!gk;gs.n.rotation.set(0,0,0);gs.j.rotation.x=0;gcl.g.visible=gr.m.visible=false;gs.g.scale.setScalar(1);
  if(gk=='cake'||gk=='kick'){gs.g.position.set(CK[0]+.1,8.35,CK[1]+.1);gs.g.rotation.y=gk=='cake'?.35:-1.1;gs.g.scale.setScalar(.95);if(gk=='cake'){const hk=q>.33&&q<.85;gs.j.rotation.x=hk?.55:0;gs.n.rotation.x=hk?-.15:.05;gs.n.rotation.y=q>1.1?-.8*ease((q-1.1)/.25):0}else{const u=cut(q/.25);gs.n.rotation.x=Math.sin(u*PI)*.9}}
  if(gk=='think'||gk=='think2'){const two=gk=='think2';gs.g.position.set(two?0:0,0,two?2.6:0);gs.g.scale.setScalar(two?.95:1.25);gs.g.rotation.y=-.15+.1*Math.sin(t*2);const s=two?0:gs.g.position.z;if(two){gs.g.visible=false;gr.set(t,0,10.5,1.4,{r:3.4,head:0,sc:1.1})}else{gcl.g.visible=true;gcl.g.position.set(0,7.2,0);gcl.m.color.copy(GRAY);gcl.f.set('smug',0,0,0,0);gr.set(t,0,6.8,0,{r:1.9,head:0,on:l.t+l.d*.35});gs.j.rotation.x=q>l.d&&q<l.d+.5?.5:0}}
  fly.visible=!!shot.toss&&q<shot.toss[1];if(shot.toss){const[a,z]=shot.toss,u=cut((q-a)/(z-a));fly.position.set(CK[0]-1.7+(BK[0]-CK[0]+1.7)*u,9+(9-9)*u+Math.sin(u*PI)*4.2,CK[1]+.6+(BK[1]+1.5-CK[1])*u);fly.rotation.set(0,0,u*13)}
  const ro=(u,v)=>{const x=(u*2-1)*4.2;return[BK[0]+x,6.4+(1-Math.abs(x)/4.6)*3.3,BK[1]+(v*2-1)*3.3]};
  FL.forEach((m,j)=>{m.visible=town&&put>.03;if(!m.visible)return;const[x,y,z]=ro(rnd(j,1),.55+.45*rnd(j,2)),s=(.75+.75*rnd(j,4))*put*(1+.28*Math.sin(t*(11+j%5)+j*2));m.position.set(x,y-.25,z);m.scale.set(s*.9,s*(1.15+.35*Math.sin(t*(14+j%4)+j)),s*.9);m.rotation.z=.16*Math.sin(t*7+j)});
  const smk=fl?1:put;SM.forEach((m,j)=>{const w=fr(t*.35+j/22),wht=fl&&q>.9;m.visible=town&&smk>.1;const[x,y,z]=ro(rnd(j,6),.4);m.position.set(x+w*2.5,y+1.5+w*9,z-1);m.scale.setScalar(Math.max(.001,(.7+w*1.1)*Math.sin(Math.PI*Math.min(1,w*1.0))*1.3*smk));m.material.color.set(wht?'#f4f7ff':'#5a5560');m.rotation.set(w*3+j,w*2,j)});glow.intensity=town?put*(26+8*Math.sin(t*21)):0;
  const hv=shot.bowl||fl||shot.after;holes.forEach((m,j)=>{const[x,y]=m.userData,hit=i>bowlI||q>[.93,1.5][j]+.0;m.visible=town&&i>=bowlI&&hit&&!shot.sunny&&!shot.bow&&!shot.daves&&!shot.gs;m.position.set(BK[0]+x,6.5+y,BK[1]+3.56)});
  fireBread.m.visible=fireCoin.m.visible=fireBall.m.visible=false;if(shot.breadAt!=null&&q>shot.breadAt)fireBread.set(t*.98,BK[0],15,BK[1]+1.5,{r:3.6,head:0,floor:7,on:l.t+shot.breadAt});if(shot.hot)fireCoin.set(t,BK[0],15,BK[1]+1.5,{r:3.6,head:0,floor:7});if(shot.bowl){fireBall.m.visible=true;for(let j=0;j<4;j++){const a=[.35,.92,9,9][j],u=q-a,y=17-11*u-10*u*u,lim=8.9;D.position.set(BK[0]+[-1.5,1.4,2.4,-.6][j],y,BK[1]+4.2);D.rotation.set(u*6,0,0);D.scale.setScalar(u>0&&y>lim-1.4?1.5:.0001);D.updateMatrix();fireBall.m.setMatrixAt(j,D.matrix)}fireBall.m.instanceMatrix.needsUpdate=true}
  if(shot.hot&&q>.5){mayor.g.position.y+=Math.abs(Math.sin(t*16))*.45;mayor.lL.rotation.x=Math.sin(t*24)*.6;mayor.lR.rotation.x=-Math.sin(t*24)*.6}
  slice.forEach((m,j)=>{m.visible=!!shot.toast;const u=cut((q-.05-j*.14)/.42),p=baker.g.position;m.position.set(p.x+(j-1)*.55,3.9+Math.sin(u*PI)*2.5+j*.05+(1-u)*3,p.z+1.55+.05*j-(1-u)*4);m.rotation.set(-.25+(1-u)*9,(j-1)*-.2,(j-1)*-.15)});
  // the big one
  storm.visible=fl||storming>.5&&false;if(fl){const[cx,cz]=[BK[0],-6];for(let j=0;j<800;j++){const P=.55,c=t/P+fr(j*.618),k=Math.floor(c),u=c-k,x=cx+(rnd(j,k)-.5)*26,z=cz+(rnd(j+.3,k)-.5)*30;D.position.set(x+u*.8,19-u*21,z);D.rotation.set(0,0,.04);D.scale.set(1.3,2.3,1.3).multiplyScalar(u*P<q-.05+.2?1:.0001);D.updateMatrix();storm.setMatrixAt(j,D.matrix)}storm.instanceMatrix.needsUpdate=true;if(q>2.1){const u=ease((q-2.1)/.35);finn.face.set(u>.5?'sad':'off',0,0,0,0);finn.aL.rotation.set(-2.7*(1-u),0,.1);finn.aR.rotation.set(-2.7*(1-u),0,-.1)}}
  bow.visible=!!(shot.bow);bow.scale.setScalar(shot.bow&&!shot.daves?.6+.4*ease(q/.8):1);
  mini.forEach((m,j)=>{m.visible=!!shot.daves;const P=1.5,c=t/P+j/8,k=Math.floor(c),s=(c-k)*P,a=rnd(j,k)*2*PI,R=.9+rnd(j+.4,k)*1.0;let y=7.6-1.0*s-9*s*s;if(y<0){const w=s-.87;y=Math.abs(Math.sin(w*9))*.5}m.position.set(Math.cos(a)*R,y,.3+Math.sin(a)*R*.9);m.rotation.set(y>1?Math.sin(s*9)*.5:0,-.3+Math.sin(j)*.5,0)});if(shot.daves){dave.face.set('happy',.5+.5*Math.sin(t*26),0,0,0);dave.face.m.visible=true}
 },
 overlay(x,e){const{t,lt:q,shot,l,cam}=e;soft(x,t,shot.set=='hill'&&!shot.night?shot:{});
  if(shot.night||shot.after){x.fillStyle='rgba(30,50,120,.14)';x.fillRect(0,0,1080,1920)}
  if(shot.first&&q>l.d-.15){const u=cut((q-l.d+.15)/.4),[X,Y]=proj(cam,-1.45,6-2.2*u*u,1);x.fillStyle='#4aa8ff';x.strokeStyle='#120a1c';x.lineWidth=5;if(u<1){x.beginPath();x.moveTo(X,Y-26);x.quadraticCurveTo(X+20,Y+6,X,Y+16);x.quadraticCurveTo(X-20,Y+6,X,Y-26);x.stroke();x.fill()}}
  if(shot.dry==2&&q>l.d){const u=cut((q-l.d)/.45),[X,Y]=proj(cam,-7.5,7.4-1.9*u*u,-2);x.fillStyle='#4aa8ff';x.strokeStyle='#120a1c';x.lineWidth=7;if(u<1){x.beginPath();x.moveTo(X,Y-44);x.quadraticCurveTo(X+34,Y+10,X,Y+26);x.quadraticCurveTo(X-34,Y+10,X,Y-44);x.stroke();x.fill()}}
  if(shot.flood){x.strokeStyle='rgba(190,225,255,.5)';x.lineCap='round';for(let j=0;j<70;j++){const u=fr(t*2.6+rnd(j)),X=rnd(j,2)*1180-50;x.lineWidth=3+rnd(j,5)*4;x.beginPath();x.moveTo(X+u*60,u*2300-250);x.lineTo(X+u*60+5,u*2300-90);x.stroke()}for(const a of[0,.16])if(q>a&&q<a+.13){x.fillStyle=`rgba(240,246,255,${.85*(1-(q-a)/.13)})`;x.fillRect(0,0,1080,1920)}}
  if(shot.bow&&!shot.daves){const g=x.createRadialGradient(820,120,20,820,120,900);g.addColorStop(0,'rgba(255,244,190,.75)');g.addColorStop(1,'rgba(255,244,190,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920)}}
 }}};
