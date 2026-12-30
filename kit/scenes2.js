import {T,box,ball,cyl,G,mat,tex,sign,person,hair,glasses,duck,Face,ease,back,P} from './lib.js';
import {parkSet,classSet,SKY,FOG,txt,plane,floorTex} from './scenes.js';
const PI=Math.PI,cl=(x,y=0,f=33,z=0)=>({p:[x+.35,4.75+y,z+9.4],l:[x,4.5+y,z],fov:f}),two={p:[0,5.2,20.5],l:[0,4.35,0]},full={p:[0,5,15.5],l:[0,4.3,0]};
const kids=g=>g.traverse(o=>{if(o.isMesh)o.castShadow=false});
export const scenes2={
shadow(S){
 const park=parkSet();S.add(park);const NIGHT=new T.Color('#2a2560'),NF=new T.Fog('#3a3080',30,95);
 const theo=person({skin:'#f0c09a',shirt:'#f783ac',sleeve:'#fff',pants:'#1864ab',shoe:'#ffd43b',hair:hair.side('#e8b931'),face:{skin:'#f0c09a',eye:'#1864ab',brow:'#a37a10'},logo:(c,w)=>{c.fillStyle='#fff';c.beginPath();for(let i=0;i<10;i++){const r=i%2?.12:.28,a=i*PI/5-PI/2;c.lineTo(w*(.5+Math.cos(a)*r),w*(.5+Math.sin(a)*r))}c.fill()}});
 const D='#6f62d8',sf={ink:'#1a1240',eye:'#2a1f7a',brow:'#1a1240',skin:'#6f62d8'};
 const mk=(h)=>person({skin:D,shirt:D,pants:D,shoe:D,hair:h||hair.side('#5548b8'),face:sf});const shade=mk();
 const mom=person({skin:'#f0c09a',shirt:'#12b886',pants:'#5f3dc4',skirt:'#0b7285',shoe:'#0b7285',hair:hair.long('#e8b931'),face:{lash:1,skin:'#f0c09a',eye:'#0b7285',brow:'#a37a10'}});
 [theo,shade,mom].forEach(c=>S.add(c.g));
 // Linda
 const lin=new T.Group();S.add(lin);const lb=new T.Group();lin.add(lb);lb.add(box(2.1,1.7,3.2,D,0,3.7,-.9,.3));for(const x of[-.7,.7])for(const z of[.3,-2.1])lb.add(box(.55,3.1,.55,D,x,1.5,z,.12));
 for(const[a,b,z]of[[1.07,4,-.4],[1.07,3.4,-1.5],[1.07,4.1,-1.9],[-1.07,3.9,-.7],[-1.07,3.3,-1.8]])lb.add(ball(.3,'#8f84ee',a,b,z,.12,1,1.1));
 const neck=new T.Group();neck.position.set(0,4.2,.45);lin.add(neck);neck.add(box(.85,4.2,.85,D,0,1.9,0,.2));for(const[a,b]of[[.2,.8],[-.15,1.7],[.18,2.6],[-.2,3.3]])neck.add(ball(.2,'#8f84ee',a,b,.43,1,1.1,.15));
 const lh=new T.Group();lh.position.set(0,3.9,0);neck.add(lh);lh.add(box(1.35,1.2,1.3,D,0,.4,.1,.3),box(1.0,.6,.95,'#8076e0',0,.18,.95,.2));const lj=new T.Group();lj.position.set(0,-.08,.6);lj.add(box(.86,.22,.85,'#8f84ee',0,-.06,.32,.1));lh.add(lj);
 for(const s of[-1,1]){lh.add(ball(.21,'#fff',s*.36,.62,.72,1,1.25,.5),ball(.11,'#2b2150',s*.35,.62,.83,1,1.25,.5),cyl(.07,.07,.55,D,s*.3,1.2,0,8),ball(.14,'#8f84ee',s*.3,1.5,0));const e=box(.5,.24,.12,D,s*.85,.75,0,.06);e.rotation.z=s*.3;lh.add(e);const la=box(.3,.05,.05,'#1a1240',s*.42,.93,.8,.02);la.rotation.z=s*.4;lh.add(la);lh.add(ball(.05,'#15101f',s*.2,.3,1.42))}
 lh.add(box(.5,.3,.2,'#ff6bcb',.0,-.35,.35,.1),box(.18,.2,.24,'#c2378f',0,-.35,.38,.05));kids(lin);
 const leaf=G(box(.9,.9,.7,'#3fae4a',0,0,0,.3),box(.6,.6,.6,'#59c265',.4,.3,.1,.25));lh.add(leaf);leaf.position.set(0,0,1.5);
 // party
 const crowd=[[-4,-4],[-1.9,-5.5],[.4,-6.2],[2.7,-5.2],[4.6,-3.8]].map(([x,z],i)=>{const p=mk([hair.puffs,hair.curly,hair.long,hair.bun,hair.bob][i]('#5548b8'));p.g.position.set(x,0,z);kids(p.g);S.add(p.g);const hat=new T.Mesh(new T.ConeGeometry(.5,1.1,12),mat(['#FFD43B','#FF6BCB','#4DE3FF','#7CFF6B','#FF8A3D'][i]));hat.position.set(0,2.2,0);p.head.add(hat);return p});
 const disco=new T.Mesh(new T.IcosahedronGeometry(1.1,2),new T.MeshPhongMaterial({color:'#e8e8ff',flatShading:true,shininess:120,specular:0xffffff}));disco.position.set(0,9.4,-3);S.add(disco);const rope=cyl(.04,.04,8,'#fff',0,14,-3,6);S.add(rope);
 const pl=['#ff3da5','#35d6ff','#ffd23d'].map(c=>{const l=new T.PointLight(c,0,34,1.1);S.add(l);return l});
 const beams=[0,1,2,3].map(i=>{const m=new T.Mesh(new T.ConeGeometry(2.2,14,20,1,true),new T.MeshBasicMaterial({color:['#ff3da5','#35d6ff','#ffd23d','#7cff6b'][i],transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));m.geometry.translate(0,-7,0);m.position.set(0,10,-3.5);S.add(m);return m});
 const moon=new T.Mesh(new T.CircleGeometry(2.6,40),new T.MeshBasicMaterial({color:'#fff6cf',fog:false}));moon.position.set(5.6,20,-50);S.add(moon);const stars=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.CircleGeometry(.12+.1*(i%3),6),new T.MeshBasicMaterial({color:'#fff',fog:false}));m.position.set(Math.sin(i*77.7)*17,13+(i*37%19),-51);S.add(m);return m});
 const clouds=[];park.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial)clouds.push(o)});let theoCast=null;
 return {set0:'park',C:{cl,two,full,lin:{p:[2.2,8.6,10.5],l:[1.75,8.35,.6],fov:34,zoom:.08},tall:{p:[0,5.8,24.5],l:[0,5.4,0],zoom:.05},party:{p:[0,6,20],l:[0,5,-1],zoom:.12}},cast:{theo,shade,mom},wipe:'#8F6BFF',emp:{},
 col:{tvo:'#ffffff',theo:'#FF9CC2',shade:'#C4A8FF',mom:'#5CF2C8',linda:'#FFB3EC'},hook:{until:2.2,size:120,lines:[['MY SHADOW','#C4A8FF'],['QUIT','#fff']]},
 update({t,i,lt,l,env,shot,st,hemi,sun,rim}){
  const night=shot.set=='night';S.background=night?NIGHT:SKY;S.fog=night?NF:FOG;hemi.intensity=night?(shot.party?1.25:1.35):2;hemi.color.set(night?'#a9a0ff':'#ffffff');sun.intensity=night?.55:1.9;sun.color.set(night?'#a8b8ff':'#fff1d8');rim.intensity=night?2.2:1.1;
  clouds.forEach(c=>c.visible=!night);moon.visible=night;stars.forEach((s,k)=>{s.visible=night;s.scale.setScalar(.8+.4*Math.sin(t*3+k))});
  const has=!!shot.sh;if(theoCast!==has){theoCast=has;theo.g.traverse(o=>{if(o.isMesh&&o!==theo.face.m)o.castShadow=has})}
  if(shot.tag=='rise'){const q=back(Math.min(1,lt/.5));shade.g.rotation.x=-PI/2*(1-q);shade.g.scale.set(1,1,.2+.8*Math.min(1,q))}else{shade.g.rotation.x=0;shade.g.scale.set(1,1,1)}
  lin.visible=!!shot.linda;leaf.visible=shot.linda==2;const tk=l.who=='linda'?env:0;lin.position.set(1.75,0,0);lin.rotation.y=-.12;neck.rotation.z=Math.sin(t*1.3)*.05;neck.rotation.x=.04-tk*.04;lh.rotation.y=-.1+Math.sin(t*.8)*.12;lh.rotation.x=shot.linda==2?Math.sin(t*9)*.05:-tk*.1;lj.rotation.x=tk*.55+(shot.linda==2&&!tk?Math.max(0,Math.sin(t*10))*.25:0);
  const pt=!!shot.party;disco.visible=rope.visible=pt;disco.rotation.y=t*1.4;crowd.forEach((p,k)=>{p.g.visible=pt&&!(k==0&&0);const b=t*6.8+k*1.1;p.hip.position.y=1.9+Math.abs(Math.sin(b))*.35;p.aL.rotation.set(-2.4+Math.sin(b*2)*.4,0,.3);p.aR.rotation.set(-2.4-Math.sin(b*2+1)*.4,0,-.3);p.hip.rotation.y=Math.sin(b)*.35;p.head.rotation.z=Math.sin(b)*.15;p.face.set('happy',(Math.sin(b*1.3)+1)*.3,0,0,0)});
  pl.forEach((q,k)=>{q.intensity=pt?34+16*Math.sin(t*8+k*2):0;q.position.set(Math.sin(t*1.6+k*2.1)*7,7,3+Math.cos(t*1.3+k*2.1)*4)});beams.forEach((b,k)=>{b.visible=pt;b.rotation.set(Math.sin(t*1.7+k*1.6)*.35,0,Math.sin(t*1.3+k*1.57)*.75)});
 }}
},
lava(S){
 const room=classSet(['MATH TIME','2 + 2 = ?','NO YELLING']);S.add(room);room.userData.DG.visible=false;room.userData.BW.visible=false;S.background=new T.Color('#ffe9c9');
 const mia=person({skin:'#ffe0c2',shirt:'#4dabf7',pants:'#343a40',skirt:'#1864ab',hair:hair.puffs('#d6336c'),short:1,face:{lash:1,skin:'#ffe0c2',eye:'#1864ab',brow:'#8a1f45'}});
 const benny=person({skin:'#b97a4f',shirt:'#ffd43b',pants:'#2f9e44',shoe:'#e03131',short:1,hair:hair.side('#2b1a10'),face:{skin:'#b97a4f',eye:'#3b2417',brow:'#2b1a10'},logo:(c,w)=>{c.fillStyle='#e03131';c.beginPath();c.moveTo(w*.56,w*.14);c.lineTo(w*.3,w*.55);c.lineTo(w*.47,w*.55);c.lineTo(w*.42,w*.86);c.lineTo(w*.72,w*.42);c.lineTo(w*.53,w*.42);c.fill()},extra:({head})=>{const cap=G(box(1.76,.6,1.65,'#e03131',0,1.52,-.04,.28),box(1.3,.14,.8,'#c92a2a',0,1.32,1.0,.06),ball(.13,'#fff',0,1.85,0));head.add(cap)}});
 const crumb=person({skin:'#f3c9a5',shirt:'#e9ecef',sleeve:'#e9ecef',pants:'#495057',shoe:'#212529',hair:hair.curly('#ced4da'),face:{skin:'#f3c9a5',brow:'#adb5bd',eye:'#495057'},logo:(c,w)=>{c.fillStyle='#7048e8';c.beginPath();c.moveTo(w*.5,w*.1);c.lineTo(w*.3,0);c.lineTo(w*.3,w*.22);c.lineTo(w*.7,0);c.lineTo(w*.7,w*.22);c.fill();c.fillStyle='#a9784a';c.fillRect(0,w*.28,w*.3,w);c.fillRect(w*.7,w*.28,w*.3,w)},extra:({head})=>glasses(head,'#343a40')});
 const gus=person({skin:'#8d5a3b',shirt:'#3b5bdb',pants:'#3b5bdb',shoe:'#212529',hair:hair.side('#212529'),face:{skin:'#8d5a3b',brow:'#212529'},extra:({head,torso,aL})=>{head.add(box(1,.24,.2,'#212529',0,.54,.82,.1),box(1.8,.5,1.66,'#364fc7',0,1.5,-.04,.22),box(1.3,.12,.7,'#2b409e',0,1.3,1,.05));torso.add(box(.6,.3,.06,'#fff',.45,.35,.5,.03));const m=G(cyl(.08,.08,5.4,'#c98a4b',0,0,0,8),box(1,.5,.6,'#f1f3f5',0,-2.8,0,.2));m.position.set(.1,-1.2,.5);aL.add(m)}});
 [mia,benny,crumb,gus].forEach(c=>S.add(c.g));
 const desk=(x,z,h,w=2.8)=>{const g=G(box(w,.3,2.2,'#f3c386',0,h-.15,0,.08));for(const a of[-1,1])for(const b of[-1,1])g.add(cyl(.13,.13,h-.2,'#868e96',a*(w/2-.3),h/2-.1,b*.8,8));g.position.set(x,0,z);S.add(g);return g};
 const desks=[desk(-1.75,0,2.1),desk(1.75,0,2.1),desk(0,-4.6,4.4,3.4)];
 // floors
 const ft=(f,rep=[3,5],o={})=>{const t=tex(512,512,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep);const m=new T.Mesh(new T.PlaneGeometry(17.6,30),o.lit?new T.MeshPhongMaterial({map:t,shininess:60}):new T.MeshBasicMaterial({map:t}));m.rotation.x=-PI/2;m.position.set(0,.09,3);m.receiveShadow=true;S.add(m);m.userData.t=t;return m};
 const R=(i,k)=>{const v=Math.sin(i*91.7+k*37.3)*9973;return v-Math.floor(v)};
 const wrapDraw=(c,x,y,f)=>{for(const a of[-512,0,512])for(const b of[-512,0,512]){c.save();c.translate(x+a,y+b);f();c.restore()}};
 const F={lava:ft((c,w,h)=>{c.fillStyle='#ff5a1f';c.fillRect(0,0,w,h);for(let i=0;i<16;i++)wrapDraw(c,R(i,1)*w,R(i,2)*h,()=>{c.fillStyle='#ffb01f';c.beginPath();c.ellipse(0,0,30+R(i,3)*45,18+R(i,4)*26,R(i,5)*3,0,7);c.fill();c.fillStyle='#ffe25a';c.beginPath();c.ellipse(0,0,14+R(i,3)*22,8+R(i,4)*12,R(i,5)*3,0,7);c.fill()});for(let i=0;i<9;i++)wrapDraw(c,R(i,6)*w,R(i,7)*h,()=>{c.fillStyle='#7a1e12';c.beginPath();for(let k=0;k<7;k++){const a=k/7*6.28,r=22+R(i*9+k,8)*26;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()})}),
  soup:ft((c,w,h)=>{c.fillStyle='#f0a63a';c.fillRect(0,0,w,h);for(let i=0;i<12;i++)wrapDraw(c,R(i,1)*w,R(i,2)*h,()=>{c.fillStyle='rgba(255,214,120,.6)';c.beginPath();c.arc(0,0,20+R(i,3)*30,0,7);c.fill()});for(let i=0;i<7;i++)wrapDraw(c,R(i,4)*w,R(i,5)*h,()=>{c.fillStyle='#ff7a1a';c.beginPath();c.arc(0,0,34,0,7);c.fill();c.fillStyle='#ffa14d';c.beginPath();c.arc(0,0,20,0,7);c.fill()});c.strokeStyle='#ffeeb5';c.lineWidth=13;c.lineCap='round';for(let i=0;i<9;i++)wrapDraw(c,R(i,6)*w,R(i,7)*h,()=>{c.rotate(R(i,8)*6);c.beginPath();c.moveTo(-50,0);c.bezierCurveTo(-20,-40,20,40,50,0);c.stroke()});c.fillStyle='#4f9e3a';for(let i=0;i<14;i++)wrapDraw(c,R(i,9)*w,R(i,10)*h,()=>{c.fillRect(-7,-4,14,8)})}),
  tramp:ft((c,w,h)=>{c.fillStyle='#2b2d6e';c.fillRect(0,0,w,h);c.strokeStyle='#4a4ea8';c.lineWidth=4;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke()}c.strokeStyle='#ff4fa0';c.lineWidth=36;c.strokeRect(0,0,w,h)},[2,3.4],{lit:1})};
 const gface=new Face(11.5,{lash:1,skin:'#ffd9bf',brow:'#adb5bd',eye:'#5f7fbf',blush:1});gface.S=900;gface.c.width=gface.c.height=900;gface.t.dispose();gface.t=new T.CanvasTexture(gface.c);gface.t.colorSpace=T.SRGBColorSpace;gface.m.material=new T.MeshBasicMaterial({map:gface.t,transparent:true});
 const gran=new T.Group();S.add(gran);const gs=new T.Mesh(new T.PlaneGeometry(17.6,30),new T.MeshLambertMaterial({color:'#ffd9bf'}));gs.rotation.x=-PI/2;gs.position.set(0,.08,3);gran.add(gs);gface.m.rotation.x=-PI/2;gface.m.position.set(0,.14,6.4);gran.add(gface.m);for(let k=0;k<9;k++)gran.add(ball(1.5,k%2?'#dee2e6':'#ced4da',-7.6+k*1.9,.1,-1.6-Math.sin(k/8*PI)*1.6,1,.5,1));for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(1.75,.16,10,36),mat('#c2255c'));t.rotation.x=-PI/2;t.position.set(s*2.2,.25,5.5);gran.add(t)}{const b=box(1.1,.16,.2,'#c2255c',0,.25,5.4,.05);gran.add(b)}
 const glow=new T.PointLight('#ff6a1f',0,40,1);glow.position.set(0,1.4,3.5);S.add(glow);
 const emb=[...Array(26)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.09+.07*(i%3),8,6),new T.MeshBasicMaterial({color:i%2?'#ffd23d':'#ff7a1f'}));S.add(m);return m});
 // toast
 const hid=benny.head.children.filter(o=>o!==benny.face.m),toast=G(box(2.1,1.9,.55,'#b06a2c',0,.85,.4,.28),box(1.78,1.58,.6,'#f2c98a',0,.85,.41,.22));benny.head.add(toast);
 const chz=[...Array(16)].map((_,i)=>{const g=G(box(1.3,.7,1.2,'#ffc83d',0,0,0,.12),ball(.18,'#e8a512',.3,.1,.58,1,1,.3),ball(.13,'#e8a512',-.3,-.12,.58,1,1,.3));g.visible=false;S.add(g);return g});
 const C={cl:(x,y=0,f=33,z=0)=>cl(x,y,f,z),low:{p:[0,5.4,20.5],l:[0,4.3,0]},all:{p:[0,8.4,20],l:[0,5.7,0],fov:40},high:{p:[0,8.6,21],l:[0,6.3,0],fov:41},cr:{p:[.2,9.1,5.2],l:[0,8.7,-4.6],fov:34},cr0:{p:[.2,4.8,5.2],l:[0,4.5,-4.6],fov:34},top:{p:[0,15.5,12.6],l:[0,0,5.4],fov:46}};
 let fl=[];
 return {set0:'x',C,cast:{mia,benny,crumb,gus},wipe:'#FF6B35',col:{mvo:'#ffffff',mia:'#7CC8FF',benny:'#FFE14D',crumb:'#C9B0FF',gran:'#FFB3D1',gus:'#8FE388'},hook:{until:2.3,size:100,lines:[['THE FLOOR IS','#fff'],['ACTUALLY LAVA','#FF7A2F']]},
 init(sh,L){let c='',ts=0;fl=sh.map(s=>{const o={from:c,to:s.fl??c,at:s.at||0,ts:s.toastAt?-1:(ts=s.toast??ts)};c=o.to;return o})},
 update({t,i,lt,l,env,shot,st,hemi,sun}){const o=fl[i],k=lt>=o.at?o.to:o.from,since=o.from!=o.to?lt-o.at:9;
  for(const q in F)F[q].visible=q==k;gran.visible=k=='gran';desks.forEach((d,j)=>d.visible=k!=''||(o.from!=''&&since<.1));if(st.gus.vis){desks[1].visible=false;if(!st.benny.vis)desks[0].visible=desks[2].visible=false}
  F.lava.userData.t.offset.set(Math.sin(t*.4)*.08,t*.05);F.soup.userData.t.offset.set(Math.sin(t*.5)*.05,Math.cos(t*.4)*.05);
  glow.intensity=k=='lava'?46+10*Math.sin(t*7):0;hemi.intensity=k=='lava'?1.35:2;hemi.groundColor.set(k=='lava'?'#ff7a30':'#c9b8d8');sun.intensity=k=='lava'?1.3:1.9;
  emb.forEach((m,j)=>{m.visible=k=='lava';const q=(t*(.22+.1*(j%4))+j*.137)%1;m.position.set(Math.sin(j*5.1)*7+Math.sin(t*2+j)*.3,q*9,-5+(j*2.7%13));m.scale.setScalar(1-q)});
  if(k=='tramp'&&since>0)[mia,benny,crumb].forEach((c,j)=>{const u=(t*1.45+j*.37)%1,b=st[['mia','benny','crumb'][j]];const h=4*u*(1-u);c.g.position.y=b.y-1.2+h*2.6;c.g.rotation.z=Math.sin(t*4+j*2)*.12;const s=u<.1||u>.9?.86:1;c.hip.scale.set(2-s,s,2-s)});
  if(k=='tramp')desks.forEach(d=>d.visible=false);
  if(k=='gran')gface.set(/shoes/.test(l.text)?'angry':'happy2',l.who=='gran'?env:0,(Math.floor(t*30)%95)<4,Math.sin(t*.8)*.6,1);
  const ts=o.ts==-1?(lt>l.d-.05):o.ts;hid.forEach(h=>h.visible=!ts);toast.visible=!!ts;if(ts&&shot.toastAt){const q=back(Math.min(1,(lt-l.d+.05)/.22));toast.scale.setScalar(Math.max(.01,q))}else toast.scale.setScalar(1);benny.face.m.position.z=ts?.74:.735;
  chz.forEach((g,j)=>{g.visible=!!shot.cheese;if(!shot.cheese)return;const d=.3+j*.05,x=Math.sin(j*3.3)*3.4,z=-4+(j*2.3%6.5),onC=j==3,X=onC?0:x,Z=onC?-4.6:z,land=onC?5.7:.35+(j%3)*.1;const u=shot.cheese==2?9:lt-d;g.position.set(X,Math.max(land,12-20*u*u*(u>0?1:0)),Z);if(u<=0)g.visible=false;g.rotation.set(0,j,g.position.y>land?u*5:j*.2%0.4)});
 },
 overlay(x,{i,lt}){const o=fl[i];if(o.from!=o.to){const u=lt-o.at;if(u>=0&&u<.22){x.fillStyle=`rgba(255,255,255,${.85*(1-u/.22)})`;x.fillRect(0,0,1080,1920)}}}
 }
},
dog(S){
 S.background=new T.Color('#dbe9ff');S.add(plane(20,40,new T.MeshPhongMaterial({map:floorTex('#5c7a9e','#54719a',[8,16]),shininess:5})));
 S.add(box(20,12,.3,'#eef3fb',0,6,-8,0,false),box(.3,12,34,'#d5e0f2',-10,6,6,0,false),box(.3,12,34,'#d5e0f2',10,6,6,0,false));
 const city=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5db8ff');g.addColorStop(1,'#ffe3c2');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<13;i++){const bw=w/11,bh=h*(.3+.45*Math.abs(Math.sin(i*2.7))),x=i*w/12-10;c.fillStyle=['#6b7fb3','#8593c4','#5a6aa0'][i%3];c.fillRect(x,h-bh,bw,bh);c.fillStyle='#ffe9a8';for(let a=0;a<3;a++)for(let b=0;b<bh/34-1;b++)if((a+b*3+i)%4)c.fillRect(x+9+a*bw/3.4,h-bh+14+b*34,bw/6,15)}c.strokeStyle='#fff';c.lineWidth=20;c.strokeRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(w/3-6,0,12,h);c.fillRect(w*2/3-6,0,12,h)};
 S.add(sign(15,6,city,0,6.9,-7.8,0,80));S.add(box(16,.3,.5,'#fff',0,3.8,-7.6,.05,false));
 S.add(cyl(.9,.7,1.5,'#e8590c',-6.6,.75,-5));for(let k=0;k<7;k++){const f=box(.5,2.6,.12,k%2?'#2f9e44':'#40c057',-6.6+Math.sin(k*.9)*.6,2.6,-5+Math.cos(k*.9)*.6,.05);f.rotation.set(Math.cos(k*.9)*.4,0,-Math.sin(k*.9)*.5);S.add(f)}
 S.add(box(1.4,2.6,1.4,'#f1f3f5',6.4,1.3,-5.4,.1),cyl(.62,.62,1.7,'#74c0fc',6.4,3.5,-5.4));S.add(box(5,.3,2,'#a0673a',0,2.5,-5.6,.08),box(.4,2.4,1.8,'#7a4a24',-2.1,1.2,-5.6,.05),box(.4,2.4,1.8,'#7a4a24',2.1,1.2,-5.6,.05));
 const dave=person({skin:'#e8b48c',shirt:'#fff',sleeve:'#fff',pants:'#343a40',shoe:'#5c3a1e',hair:hair.swoop('#5c3a1e'),face:{skin:'#e8b48c',brow:'#3b2412',eye:'#2f9e44'},logo:(c,w)=>{c.fillStyle='#1971c2';c.beginPath();c.moveTo(w*.44,0);c.lineTo(w*.56,0);c.lineTo(w*.61,w*.72);c.lineTo(w*.5,w*.86);c.lineTo(w*.39,w*.72);c.fill()}});
 const priya=person({skin:'#a9714b',shirt:'#c2255c',pants:'#212529',skirt:'#212529',hair:hair.bob('#1b1210'),face:{lash:1,skin:'#a9714b',eye:'#3b2417'},extra:({head})=>glasses(head,'#ffd43b')});
 const J=[];const bis=person({skin:'#e0a458',shirt:'#e0a458',pants:'#e0a458',shoe:'#fff3e0',face:{skin:'#e0a458',brow:'#8a5a20',eye:'#4a2c10'},extra:({head,torso,hip,aL,aR})=>{for(const s of[-1,1]){const e=box(.5,1.15,.35,'#a86a28',s*.95,.95,-.05,.16);e.rotation.z=s*.28;head.add(e)}head.add(box(.75,.5,.3,'#fff3e0',0,1.42,.62,.14),box(.98,.5,.62,'#fff3e0',0,.36,.98,.2),box(.42,.27,.25,'#2b1a10',0,.58,1.27,.1));torso.add(box(1.0,1.2,.1,'#fff3e0',0,-.1,.48,.05));const tl=box(.32,1.1,.32,'#a86a28',0,.45,-.75,.14);tl.rotation.x=-.7;hip.add(tl);J.tail=tl;
  const suit=G(box(2.0,1.98,1.08,'#2b3a67',0,0,0,.14));const sh=sign(1.0,1.5,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w/2,h);c.fill();c.fillStyle='#e03131';c.beginPath();c.moveTo(w*.42,0);c.lineTo(w*.58,0);c.lineTo(w*.62,h*.6);c.lineTo(w*.5,h*.78);c.lineTo(w*.38,h*.6);c.fill()},0,.2,.56);suit.add(sh);torso.add(suit);J.push(suit);for(const a of[aL,aR]){const q=box(.92,1.42,.98,'#2b3a67',0,-.72,0,.14);a.add(q);J.push(q)}}});
 const jaw=new T.Group();jaw.position.set(0,.18,.72);jaw.add(box(.8,.2,.52,'#f0dcc0',0,-.06,.24,.08),box(.46,.08,.4,'#ff6b81',0,.05,.28,.04));bis.head.add(jaw);
 [dave,priya,bis].forEach(c=>S.add(c.g));
 // vacuum
 const vac=new T.Group();S.add(vac);const vb=new T.Group();vac.add(vb);vb.add(box(3.4,1.1,2.0,'#c92a2a',0,.75,.4,.25),box(3.0,.25,.3,'#212529',0,.4,1.45,.08));for(const s of[-1,1]){const w=cyl(.5,.5,.4,'#212529',s*1.5,.5,-.6,18);w.rotation.z=PI/2;vb.add(w)}vb.add(box(2.4,4.2,1.7,'#e03131',0,3.4,-.3,.4),box(1.9,.5,1.75,'#868e96',0,1.5,-.28,.1),cyl(.16,.16,3,'#adb5bd',0,6.6,-.5,10),box(1.6,.35,.35,'#212529',0,8.1,-.5,.12));const vf=new Face(2.3,{ink:'#1b0a0a',eye:'#b00',skin:'#e03131',brow:'#1b0a0a'});vf.m.position.set(0,3.75,.57);vb.add(vf.m);
 const plug=G(box(.7,.6,.5,'#212529',0,0,0,.1),box(.1,.1,.4,'#adb5bd',-.16,0,.4,0),box(.1,.1,.4,'#adb5bd',.16,0,.4,0));bis.aR.add(plug);plug.position.set(0,-2.05,.3);const cord=[...Array(12)].map(()=>{const m=ball(.12,'#212529');S.add(m);return m});
 const chart=(up)=>sign(4.4,3.6,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#343a40';c.lineWidth=18;c.strokeRect(0,0,w,h);c.fillStyle='#343a40';c.font='62px LG';c.textAlign='center';c.fillText('SALES',w/2,86);c.strokeStyle=up?'#2f9e44':'#e03131';c.lineWidth=26;c.lineJoin='round';c.lineCap='round';c.beginPath();(up?[[.1,.85],[.35,.78],[.5,.82],[.86,.3]]:[[.1,.35],[.3,.42],[.5,.6],[.86,.86]]).forEach(([a,b])=>c.lineTo(a*w,b*h));c.stroke()},1.55,5.6,-1.4);const cU=chart(1),cD=chart(0),leg=G(box(4.7,3.9,.12,'#343a40',1.55,5.6,-1.5,.05),cyl(.1,.1,4,'#868e96',.4,2,-1.6,8),cyl(.1,.1,4,'#868e96',2.7,2,-1.6,8));S.add(cU,cD,leg);
 const mkb=()=>{const g=G(ball(.34,'#c8f03c'));const r=new T.Mesh(new T.TorusGeometry(.33,.035,6,24),mat('#ffffff'));r.rotation.y=.6;g.add(r);S.add(g);return g},balls=[...Array(60)].map(mkb),hb=mkb();
 return {set0:'o',C:{cl:(x,y=0,f=33)=>cl(x,y,f),two,full,pres:{p:[.1,5.5,19.5],l:[.1,4.6,0]},vac:{p:[.2,4,15],l:[0,4.3,0],fov:37}},cast:{dave,priya,bis},capDef:{bis:1425},wipe:'#FFB13D',col:{dvo:'#ffffff',dave:'#8EC5FF',bis:'#FFB454',priya:'#FF8AB8',vac:'#FF5C5C'},hook:{until:2.2,size:122,lines:[['MY DOG IS','#fff'],['MY BOSS','#FFB454']]},
 init(sh){let a=0;for(const s of sh)a=s.suit=s.suit??a},
 update({t,i,lt,l,env,shot,st}){J.forEach(o=>o.visible=!!shot.suit);const tk=l.who=='bis'?env:0;jaw.rotation.x=.08+tk*.6;J.tail.rotation.z=Math.sin(t*(['happy','love'].includes(st.bis.f)?22:6))*.5;
  vac.visible=shot.vac>0;if(shot.vac){const en=shot.vac==1&&i>0&&/Hello/.test(l.text)?ease(lt/.45):1;const off=shot.vac==3?ease((lt-.75)/.8):0;vac.position.set(shot.vac==1?(1-en)*8:-1.9,0,shot.vac==1?0:-.6);vac.rotation.y=shot.vac==1?0:.45;vb.rotation.x=off*.22;vb.position.x=off>0&&off<1?Math.sin(t*50)*.06:Math.sin(t*46)*.025*(1-off);vb.scale.y=1-off*.12;vf.set(shot.vac==3?(off>.6?'sad':'shock'):'angry',l.who=='vac'?env*(1-off*.6):0,off>.95,shot.vac==1?0:1,0)}
  plug.visible=shot.vac==3;cord.forEach((c,k)=>{c.visible=shot.vac==3;const q=k/11;c.position.set(-1.2+q*1.7,1.1+Math.sin(q*PI)*-.6+q*2.2,.7+q*1.2)});
  cU.visible=shot.chart==1;cD.visible=shot.chart==-1;leg.visible=!!shot.chart;
  balls.forEach((b,k)=>{b.visible=!!shot.balls;if(!shot.balls)return;const r=.34,x=Math.sin(k*12.9)*4.4,z=-4.5+(k*1.37%9.2),u=shot.balls==2?9:lt-.2-(k%20)*.045;if(u<0){b.visible=false;return}let y=11-26*u*u;const t1=Math.sqrt((11-r)/26);if(u>t1){const v=u-t1,T1=.5;y=r+(v<T1?4*1.9*(v/T1)*(1-v/T1):v<T1+.3?4*.5*((v-T1)/.3)*(1-(v-T1)/.3):0)}b.position.set(x,y,z);b.rotation.set(k,k*2,0)});
  hb.visible=!!shot.hold;if(shot.hold){dave.g.updateMatrixWorld(true);hb.position.copy(dave.aR.localToWorld(new T.Vector3(0,-2.2,.25)))}
  if(shot.power){const q=Math.min(1,lt/.3);bis.g.scale.setScalar(1+.12*back(q));bis.g.position.y=.6*back(q)}else bis.g.scale.setScalar(1);
 },
 overlay(x,{shot,lt,t}){if(shot.power){x.save();x.globalCompositeOperation='lighter';x.translate(540,900);for(let k=0;k<14;k++){x.rotate(PI/7);x.fillStyle=`rgba(255,200,60,${.09+.03*Math.sin(t*20+k)})`;x.beginPath();x.moveTo(0,0);x.lineTo(1500,-130);x.lineTo(1500,130);x.fill()}x.restore()}}
 }
}};
