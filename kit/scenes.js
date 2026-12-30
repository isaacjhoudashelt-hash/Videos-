import {T,box,ball,cyl,G,mat,tex,sign,person,hair,glasses,duck,Face,ease,back} from './lib.js';
const PI=Math.PI;
const floorTex=(a,b,n)=>{const t=tex(512,512,(c)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?a:b;c.fillRect(i*256,j*256,256,256);c.strokeStyle='rgba(0,0,0,.07)';c.lineWidth=5;c.strokeRect(i*256,j*256,256,256)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n[0],n[1]);return t};
const plane=(w,d,m)=>{const p=new T.Mesh(new T.PlaneGeometry(w,d),m);p.rotation.x=-PI/2;p.receiveShadow=true;return p};
const txt=(s,bg,fg,sz=70)=>(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=10;c.strokeRect(0,0,w,h);c.fillStyle=fg;c.font=sz+'px LG';c.textAlign='center';c.textBaseline='middle';s.split('\n').forEach((q,i,a)=>c.fillText(q,w/2,h/2+(i-(a.length-1)/2)*sz*1.1))};
const windowTex=(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#58b9ff');g.addColorStop(1,'#d3f1ff');c.fillStyle=g;c.fillRect(18,18,w-36,h-36);c.fillStyle='#7ed957';c.beginPath();c.ellipse(w*.3,h,w*.5,h*.25,0,0,7);c.fill();c.fillStyle='#fff';for(const[a,b,r]of[[.3,.3,30],[.38,.27,40],[.47,.31,28],[.75,.45,26],[.82,.43,34]]){c.beginPath();c.arc(w*a,h*b,r,0,7);c.fill()}c.fillRect(w/2-7,0,14,h);c.fillRect(0,h/2-7,w,14);c.lineWidth=18;c.strokeStyle='#fff';c.strokeRect(9,9,w-18,h-18)};
const bill=(x,s,X,Y,col,scale=1)=>{x.save();x.translate(X,Y);x.scale(scale,scale);x.font='92px LG';const w=x.measureText(s).width+70;x.fillStyle='#120a1c';x.beginPath();x.roundRect(-w/2-10,-70,w+20,140,40);x.fill();x.fillStyle=col;x.beginPath();x.roundRect(-w/2,-60,w,120,32);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.lineWidth=12;x.strokeStyle='#120a1c';x.lineJoin='round';x.strokeText(s,0,6);x.fillText(s,0,6);x.restore()};
const proj=(cam,x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)*540,(1-v.y)*960]};

const hallSet=()=>{const S=new T.Group();S.add(plane(13,60,new T.MeshPhongMaterial({map:floorTex('#fff6e6','#8fd3e8',[3.25,15]),shininess:40,specular:0x333333})));
 const cols=['#ff7a59','#ffb52e','#ff7a59','#2ec4b6'];
 for(const s of[-1,1]){const w=box(.3,11,60,'#fff0d6',s*6.6,5.5,0,0,false);S.add(w);S.add(box(.1,.5,60,'#2a9d8f',s*6.4,7.1,0,0,false));
  for(let i=-14;i<15;i++){const c=cols[(i+28)%4],l=box(1.1,5.6,1.75,c,s*5.95,2.8,i*1.85,.07,false);S.add(l);for(let k=0;k<3;k++)S.add(box(.05,.09,.9,'#3b2a3f',s*5.38,4.7-k*.24,i*1.85,0,false));S.add(box(.14,.5,.14,'#f5f5f5',s*5.36,2.9,i*1.85+.55,.05,false))}
  [-10,-3,4,11].forEach((z,i)=>S.add(sign(3,1.7,txt(['BE NICE','READ A\nBOOK','NO RUNNING','TACO\nTUESDAY'][i],['#ff5d8f','#6a4cff','#ffd23e','#22b573'][i],['#fff','#fff','#3b2a3f','#fff'][i],78),s*6.42,8.6,z,-s*PI/2)))}
 for(const z of[-25,25]){S.add(box(14,11,.3,'#ffd9a0',0,5.5,z,0,false));const f=z<0?1:-1;S.add(box(2.4,6,.2,'#2a9d8f',-1.25,3,z+f*.2,.05,false),box(2.4,6,.2,'#2a9d8f',1.25,3,z+f*.2,.05,false));for(const q of[-1.25,1.25])S.add(sign(1.3,1.8,windowTex,q,4.2,z+f*.33,z<0?0:PI));S.add(sign(4,1.2,txt('EXIT','#e63946','#fff',100),0,7.2,z+f*.33,z<0?0:PI))}
 for(let i=-4;i<5;i++){const l=new T.Mesh(new T.BoxGeometry(3.4,.12,1.2),new T.MeshBasicMaterial({color:'#ffffff'}));l.position.set(0,10.9,i*4.4);S.add(l)}
 const ceil=plane(14,60,mat('#fff7ea'));ceil.rotation.x=PI/2;ceil.position.y=11;S.add(ceil);
;return S};
const parkSet=()=>{const S=new T.Group();S.add(plane(160,160,mat('#79d15a')));const path=plane(7.5,120,mat('#f2dcae'));path.position.y=.02;S.add(path);for(const s of[-1,1])S.add(box(.35,.3,120,'#d8b878',s*3.9,.1,0,.05,false));
 const tree=(x,z,c)=>{S.add(cyl(.35,.5,3.4,'#8a5a34',x,1.7,z));for(const[a,b,d,r]of[[0,4.6,0,1.9],[1,3.8,.5,1.3],[-1.1,4,-.3,1.4],[.2,6,-.2,1.2]])S.add(box(r*1.7,r*1.5,r*1.7,c,x+a,b,z+d,.4))};
 for(const f of[-1,1]){[[-8,9],[8.5,7],[-10,17],[10,19],[-7,27],[8,29],[-15,12],[16,13]].forEach(([x,z],i)=>tree(x,f*z,['#3fae4a','#ff9ec7','#59c265','#ffb3d1'][i%4]));
  [[-19,34,'#ff8787','#c92a2a'],[-7,40,'#ffe066','#e8590c'],[6,38,'#91a7ff','#364fc7'],[19,34,'#8ce99a','#2b8a3e']].forEach(([x,z,c,r])=>{z*=f;S.add(box(9,8,7,c,x,4,z,.1,false));const ro=new T.Mesh(new T.ConeGeometry(7.4,4.2,4),mat(r,{flatShading:true}));ro.position.set(x,10.1,z);ro.rotation.y=PI/4;S.add(ro);for(const q of[-2.3,2.3])S.add(sign(2,2.2,windowTex,x+q,5,z-f*3.56,f>0?PI:0,64));S.add(box(1.7,3.6,.2,r,x,1.8,z-f*3.55,.05,false))})
  for(let i=0;i<7;i++){const z=f*(4+i*3);for(const s of[-1,1]){S.add(box(.3,1.6,.3,'#fff',s*5,.8,z,.05));S.add(box(.14,.22,3,'#fff',s*5,1.15,z+f*1.5,.04),box(.14,.22,3,'#fff',s*5,.6,z+f*1.5,.04))}}
  for(let i=0;i<5;i++){const x=-24+i*12,y=17+(i*7%5)*1.6;for(const[a,b,r]of[[0,0,2.2],[2.4,.2,1.7],[-2.3,-.1,1.6],[.7,1.3,1.6]]){const m=new T.Mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:'#fff',fog:false}));m.position.set(x+a,y+b,f*52);S.add(m)}}}
 S.add(box(4,.3,1.3,'#c98a4b',-7.4,1.3,-3,.08),box(4,1.2,.25,'#c98a4b',-7.4,2.3,-3.6,.08),box(.3,1.3,1.1,'#555',-8.9,.65,-3,.05),box(.3,1.3,1.1,'#555',-5.9,.65,-3,.05));
;return S};
const classSet=(B)=>{const S=new T.Group();const fl=plane(18,40,new T.MeshPhongMaterial({map:floorTex('#e8b777','#dca863',[5,11]),shininess:30}));S.add(fl);
 S.add(box(18,11,.3,'#a5d8ff',0,5.5,-8,0,false),box(.3,11,24,'#ffe8cc',-9,5.5,3.5,0,false),box(.3,11,24,'#ffe8cc',9,5.5,3.5,0,false));
 const ceil=plane(18,24,mat('#fff9ef'));ceil.rotation.x=PI/2;ceil.position.set(0,11,3.5);S.add(ceil);
 S.add(box(10.6,5.2,.2,'#a0673a',0,5.8,-7.8,.06,false),sign(10,4.6,(c,w,h)=>{c.fillStyle='#2f6f4f';c.fillRect(0,0,w,h);c.fillStyle='#f4fff6';c.font='84px LG';c.textAlign='center';B[0].split('\n').forEach((q,i)=>c.fillText(q,w/2,(B[0].includes('\n')?205:265)+i*96));c.font='54px LG';c.fillStyle='#ffe066';c.fillText(B[1],w*.2,h-70);c.fillStyle='#ffc9de';c.fillText(B[2],w*.68,h-70)},0,5.8,-7.68));
 S.add(box(4.6,2.5,1.8,'#c98a4b',6.9,1.25,-5.4,.1),box(.5,.55,.5,'#e63946',5.9,2.78,-5.2,.2),box(1.2,.35,.9,'#4c6ef5',7.6,2.68,-5.3,.05),box(1.1,.28,.85,'#ffd43b',7.6,2.98,-5.3,.05));
 const BW=new T.Group();S.add(BW);BW.add(box(18,11,.3,'#ffd8a8',0,5.5,15,0,false));BW.add(sign(3.4,4,windowTex,-5,6,14.8,PI),sign(3.4,4,windowTex,5,6,14.8,PI),sign(3,3.6,txt('YOU\nCAN\nDO IT\n(MAYBE)','#ff8787','#fff',72),0,6.2,14.8,PI));
 const DG=new T.Group();S.add(DG);for(const[x,z]of[[-1.6,6],[1.6,6],[-5.4,6],[5.4,6]]){DG.add(box(2.7,.22,1.7,'#f3c386',x,2.55,z-1.5,.08));for(const a of[-1.1,1.1])for(const b of[-.6,.6])DG.add(cyl(.09,.09,2.5,'#868e96',x+a,1.25,z-1.5+b,8));DG.add(box(1.9,.2,1.5,'#4dabf7',x,1.5,z,.08),box(1.9,1.8,.2,'#4dabf7',x,2.8,z+.85,.08))}
;S.userData={DG,BW};return S};
const useSets=(S,sets)=>({shot})=>{for(const k in sets)sets[k].visible=k==shot.set;const pk=shot.set=='park';S.background=pk?SKY:WARM;S.fog=pk?FOG:null;const c=sets.class;if(c&&c.visible){c.userData.DG.visible=!!shot.stud;c.userData.BW.visible=!!shot.stud&&!shot.nobw}};
const SKY=new T.Color('#7fd0ff'),WARM=new T.Color('#ffe9c9'),FOG=new T.Fog('#bfe8ff',45,110);
export const scenes={
backpack(S){
 const sets={hall:hallSet(),class:classSet(['POP QUIZ!','2 + 2 = ?','NO RACCOONS'])};for(const k in sets)S.add(sets[k]);const us=useSets(S,sets);
 const mkBag=(c,c2,sz,face)=>{const g=new T.Group();g.add(box(1.75*sz,1.95*sz,.95*sz,c,0,0,0,.3),box(1.4*sz,.42*sz,.3*sz,c2,0,-.76*sz,-.5*sz,.12),box(.6*sz,.2*sz,.2*sz,c2,0,1.05*sz,0,.08));const f=new Face(1.5*sz,face);f.m.rotation.y=PI;f.m.position.set(0,.27*sz,-.49*sz);g.add(f.m);for(const s of[-1,1]){const e=box(.3*sz,.5*sz,.25*sz,c2,s*.72*sz,1.05*sz,0,.1);e.rotation.z=-s*.35;g.add(e)}return{g,f}};
 const max=person({skin:'#f3bd8c',shirt:'#37b24d',pants:'#3d5a98',hair:hair.swoop('#d9480f'),shoe:'#ff6b35',face:{brow:'#8a2f08',eye:'#2b8a3e'},logo:(c,w)=>{c.strokeStyle='#e9ffe9';c.lineWidth=9;c.beginPath();c.moveTo(w*.4,0);c.lineTo(w*.4,w*.32);c.moveTo(w*.6,0);c.lineTo(w*.6,w*.32);c.stroke();c.fillStyle='#2b8a3e';c.beginPath();c.roundRect(w*.22,w*.58,w*.56,w*.32,18);c.fill()}});
 const bag=mkBag('#ff922b','#d9480f',1.12,{brow:'#6b2400',skin:'#ff922b'});bag.g.position.set(0,1.0,-1.02);max.hip.add(bag.g);
 const zoe=person({skin:'#8d5a3b',shirt:'#ffd23e',pants:'#7048e8',skirt:'#7048e8',hair:hair.puffs('#2b1b2e'),face:{lash:1,skin:'#8d5a3b',eye:'#3b2417'},short:1});
 const zb=mkBag('#f06595','#a61e4d',1,{lash:1,brow:'#7a1238',skin:'#f06595'});zb.g.position.set(0,1.0,-.98);zoe.hip.add(zb.g);
 const plum=person({skin:'#fbd3b4',shirt:'#862e9c',pants:'#343a40',skirt:'#5f3dc4',shoe:'#212529',hair:hair.bun('#adb5bd'),face:{lash:1,brow:'#868e96',skin:'#fbd3b4',eye:'#5f3dc4'},extra:({head})=>glasses(head,'#c2255c')});
 const pb=mkBag('#6b4226','#3e2412',1.05,{brow:'#1b0f07',skin:'#6b4226'});pb.g.position.set(0,1.0,-1.0);plum.hip.add(pb.g);
 [max,zoe,plum].forEach(c=>S.add(c.g));

 const cl=(x,z,ry,fov=30,d=8.5,y=4.6,h=4.45)=>({p:[x+Math.sin(ry)*d,h+(y-h)*1.6,z+Math.cos(ry)*d],l:[x,y-.25,z],fov});
 const C={cl,two:{p:[0,4.8,20.5],l:[0,3.9,0]},rear:{p:[-.1,4.7,-14],l:[.45,3.85,0]},rearZ:{p:[0,4.7,-14],l:[-.65,3.85,0]},behind:{p:[0,5.3,21],l:[0,3.7,4],zoom:.06},board:{p:[0,4.9,7.5],l:[0,4.2,-5]},bcl:{p:[0,4.8,3.2],l:[0,4.5,-5],fov:33},stud:{p:[0,4.7,-6.6],l:[0,3.9,6],fov:48}};
 return {C,set0:'hall',cast:{max,zoe,plum},voices:{},col:{mvo:'#ffffff',max:'#7CFF6B',bag:'#FFA531',plum:'#E59CFF',zoe:'#FFE14D',zbag:'#FF8AC0',pbag:'#E0A57A'},
 hook:{until:2.4,size:104,lines:[['MY BACKPACK','#FFA531'],['CAN’T LIE','#fff']]},
 init(sh){let c=null;for(const s of sh){if('bag' in s)c=s.bag;s.bag=c}},
 update(a){us(a);const{i,lt,l,env,t,shot}=a;
  if(shot.bag){if(bag.g.parent!==S)S.add(bag.g);let[x,y,z,ry]=shot.bag;if(shot.hop){const[x0,z0,x1,z1,d]=shot.hop,u=Math.min(1,lt/d);x=x0+(x1-x0)*u;z=z0+(z1-z0)*u;y+=u<1?Math.abs(Math.sin(u*PI*4))*1.1:0}else if(l.who=='bag')y+=Math.abs(Math.sin(t*9))*.12*Math.min(1,env*3);bag.g.position.set(x,y,z);bag.g.rotation.y=ry}
  else{if(bag.g.parent!==max.hip)max.hip.add(bag.g);bag.g.position.set(0,1,-1.02);bag.g.rotation.y=0}
  const b=(o,k,e)=>{const on=l.who==k;o.f.set(on?e:'smug',on?env:0,(Math.floor(t*30)%80)<4,0,0);const s=on?1+env*.1:1;o.g.scale.set(s,1+(on?env*.17:0),s);o.g.rotation.z=on?Math.sin(t*17)*.05:0};
  b(bag,'bag',/fish|mop said|sandwich|letter/.test(l.text)?'smug':/yes!/.test(l.text)?'panic':'smile');b(zb,'zbag','smile');b(pb,'pbag','sad')}}
},
words(S,D){
 const sets={park:parkSet()};S.add(sets.park);const us=useSets(S,sets);
 const leo=person({skin:'#c68a5e',shirt:'#1c7ed6',sleeve:'#ffffff',pants:'#495057',shoe:'#ff4d4d',hair:hair.curly('#3a2418'),face:{skin:'#c68a5e',eye:'#4a2c18'},logo:(c,w)=>{c.fillStyle='#ffd43b';c.fillRect(0,w*.42,w,w*.2)}});
 const ruby=person({skin:'#ffd9bd',shirt:'#ff6b6b',pants:'#f8f0fc',skirt:'#e03131',shoe:'#c92a2a',hair:hair.long('#0ca678'),face:{lash:1,brow:'#066649',skin:'#ffd9bd',eye:'#0b7285'},short:1,extra:({head})=>{head.add(box(.5,.3,.2,'#ffd43b',.6,1.45,.78,.1),box(.18,.2,.24,'#f59f00',.6,1.45,.8,.05))}});
 const rich=person({skin:'#f1c39b',shirt:'#f0b429',pants:'#2b2d42',shoe:'#111',hair:hair.side('#fff3bf'),face:{skin:'#f1c39b',brow:'#c79a1c'},logo:(c,w)=>{c.fillStyle='#fff';c.beginPath();c.moveTo(w*.3,0);c.lineTo(w*.7,0);c.lineTo(w*.5,w*.6);c.fill();c.fillStyle='#7b2cbf';c.beginPath();c.moveTo(w*.5,w*.12);c.lineTo(w*.32,w*.02);c.lineTo(w*.32,w*.24);c.lineTo(w*.68,w*.02);c.lineTo(w*.68,w*.24);c.fill()},extra:({head})=>{head.add(cyl(1.25,1.25,.14,'#2b2d42',0,1.72,0,28),cyl(.78,.84,1.3,'#2b2d42',0,2.35,0,28),cyl(.86,.86,.25,'#7b2cbf',0,1.92,0,28));glasses(head,'#f0b429')}});
 [leo,ruby,rich].forEach(c=>S.add(c.g));
 // coins
 const cg=new T.CylinderGeometry(.3,.3,.08,24),cm=mat('#ffd43b',{shininess:90,specular:0xffffff,emissive:'#6b4a00'}),coins=[...Array(14)].map(()=>{const m=new T.Mesh(cg,cm);m.castShadow=true;m.visible=false;S.add(m);return m});

 const dot=person({skin:'#e0a67e',shirt:'#ff922b',pants:'#343a40',hair:hair.bun('#e64980'),face:{lash:1,skin:'#e0a67e',eye:'#862e9c'},short:1,extra:({torso})=>torso.add(box(1.5,1.5,.1,'#fff',0,-.15,.5,.05))});S.add(dot.g);
 // shop
 const shop=new T.Group();S.add(shop);shop.add(box(5.6,2.5,1.2,'#a0673a',0,1.25,0,.08),box(6,.25,1.6,'#c98a4b',0,2.6,0,.08));for(const s of[-1,1])shop.add(box(.3,9,.3,'#fff',s*2.8,4.5,-1.9,.05),box(.3,9.4,.3,'#fff',s*2.8,4.7,.3,.05));
 for(let k=0;k<8;k++){const a=box(.78,.2,3.6,k%2?'#fff':'#e03131',-2.73+k*.78,9.4,-.6,.04);a.rotation.x=.16;shop.add(a)}
 shop.add(sign(5.2,2.7,(c,w,h)=>{c.fillStyle='#fff8e1';c.fillRect(0,0,w,h);c.strokeStyle='#a0673a';c.lineWidth=16;c.strokeRect(0,0,w,h);c.font='74px LG';c.textBaseline='middle';[['LOVE','$500','#e03131'],['BEAUTIFUL','$90','#ae3ec9'],['SORRY','$75','#1971c2']].forEach(([a,b,q],k)=>{const y=h*(.22+k*.29);c.fillStyle=q;c.textAlign='left';c.fillText(a,38,y);c.fillStyle='#222';c.textAlign='right';c.fillText(b,w-38,y)})},0,7.4,-1.7),sign(4.4,1.2,txt('WORD SHOP','#ffd43b','#7b2cbf',100),0,1.35,.63));
 shop.add(box(1.7,1.3,1.4,'#868e96',1.9,.65,1.7,.06),sign(1.4,.7,txt('FREE','#2f9e44','#fff',70),1.9,.7,2.42));const card=G(box(1.35,.75,.08,'#fff',0,0,0,.03),sign(1.25,.65,txt('MOIST','#ffffff','#5c7cfa',52),0,0,.05));card.position.set(1.9,1.62,1.9);card.rotation.z=.12;shop.add(card);
 const boxes=G(box(1.9,1.2,1.4,'#d9a066',0,.85,1.45,.06),box(1.6,1.0,1.3,'#c58b4e',.1,1.95,1.45,.06),box(.3,1.22,1.42,'#f1d6a8',0,.85,1.46,0));leo.hip.add(boxes);
 const bird=duck('#4dabf7',{wing:'#1c7ed6'});bird.g.scale.setScalar(.55);S.add(bird.g);
 const cl=(x,s=0,fov=33)=>({p:[x+s,4.7,9.3],l:[x,4.55,0],fov});
 const C={cl,two:{p:[0,5.2,20.5],l:[0,4.45,0]},duo:{p:[0,5.3,18.5],l:[0,4.7,0]},full:{p:[0,5,15.5],l:[0,4.4,0]},shop:{p:[0,5.4,21],l:[0,4.9,0]},bin:{p:[2.4,3.4,8.4],l:[1.9,1.6,1.7],fov:34},top:{p:[-1.7,11.5,4.6],l:[-1.7,.6,-2.2],fov:40,zoom:.06}};
 const pay=['leo','rich','ruby','dot'];let ml;
 const H={leo:6.15,ruby:6.05,rich:7.95,dot:6.4};
 return {C,set0:'park',cast:{leo,ruby,rich,dot},sun:[7],hemi:[0xffffff,0xb7d9a0,2.2],col:{vo:'#ffffff',leo:'#5CC8FF',rich:'#FFD43B',ruby:'#FF7B7B',dot:'#FFA94D'},
 hook:{until:2.3,size:104,lines:[['EVERY WORD','#fff'],['COSTS $1','#FFD43B']]},
 init(sh,L){const m={leo:5,rich:999999,ruby:1,dot:842};ml=sh.map((s,i)=>{Object.assign(m,s.money||{});const r={...m};if(pay.includes(L[i].who)&&!s.free)m[L[i].who]=Math.max(0,m[L[i].who]-L[i].words.length);return r})},
 update(a){us(a);const{i,lt,l,t,shot}=a;shop.visible=!!shot.shop;boxes.visible=!!shot.boxes;bird.g.visible=!!shot.bird;leo.g.rotation.x=0;
  if(shot.bird==1){const u=Math.min(1,lt/1.4);bird.g.position.set(4-2.3*u,6.6-1.4*u+Math.sin(t*9)*.1,.6);bird.g.rotation.y=-.9}if(shot.bird==2){const w=t*5;bird.g.position.set(Math.sin(w)*1.7,5.2+Math.sin(t*8)*.35,Math.cos(w)*1.7);bird.g.rotation.y=w+PI/2}
  bird.wL.rotation.z=.8+Math.sin(t*38)*.7;bird.wR.rotation.z=-bird.wL.rotation.z;bird.jaw.rotation.x=shot.bird==2?.4:.05;
  if(shot.tag=='fall'){const q=Math.min(1,Math.max(0,(lt-.35)/.42));leo.g.rotation.x=-PI/2*q*q;leo.g.position.y=.45*q}
  if(shot.tag=='lie'){leo.g.rotation.x=-PI/2;leo.g.position.y=.5}
  coins.forEach(c=>c.visible=false);
  if(pay.includes(l.who)&&!shot.free){const p=a.st[l.who];l.words.forEach((w,k)=>{const u=lt-(w[1]-l.t)-.05;if(u<0||u>1)return;const c=coins[k%14];c.visible=true;c.position.set(p.x+(k%2?-.9:.9)*u*1.3,5.6+4.5*u-9*u*u,p.z+1+u*.8);c.rotation.set(u*14,u*5,1)})}
 },
 overlay(x,{i,lt,l,cam,shot,st}){if(shot.notag)return;const m=ml[i];
  for(const k of pay){const p=st[k];if(!p.vis)continue;if(k=='dot')continue;const[X,Y]=proj(cam,p.x,H[k],p.z);if(X<90||X>990)continue;let v=m[k],b=1;
   if(l.who==k&&!shot.free){const n=l.words.filter(w=>l.t+lt>=w[1]+.05);v=Math.max(0,v-n.length);if(n.length)b=1+.35*Math.max(0,1-Math.abs(lt-(n[n.length-1][1]-l.t)-.1)/.12)}
   if(shot.money&&k in shot.money)b=back(lt/.25);
   if(l.who==k&&shot.free){bill(x,'FREE',X,Math.max(Y,200),'#2f9e44',1.1*back(lt/.2));continue}
   bill(x,'$'+v.toLocaleString('en-US'),X,Math.max(Y,200),k=='rich'?'#ae3ec9':v==0?'#e03131':v<3?'#f76707':'#2f9e44',b*.95)}
 }}
},
ducks(S){
 const sets={park:parkSet(),class:classSet(['WELCOME KEVIN!','2 + 2 = ?','NO BREAD IN CLASS']),class2:null};delete sets.class2;for(const k in sets)S.add(sets[k]);const us=useSets(S,sets);
 const pond=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshPhongMaterial({color:'#38a9f0',shininess:90,specular:0x88bbdd}));pond.rotation.x=-PI/2;pond.scale.set(5,3.4,1);pond.position.set(0,.06,-6.5);const rim=new T.Mesh(new T.CircleGeometry(1,48),mat('#b8a07a'));rim.rotation.x=-PI/2;rim.scale.set(5.4,3.8,1);rim.position.set(0,.04,-6.5);sets.park.add(pond,rim);
 const board2=sign(10,4.6,(c,w,h)=>{c.fillStyle='#2f6f4f';c.fillRect(0,0,w,h);c.fillStyle='#ffe066';c.font='92px LG';c.textAlign='center';c.fillText('100% NORMAL',w/2,230);c.fillText('SCHOOL',w/2,340)},0,5.8,-7.6);sets.class.add(board2);
 const sam=person({skin:'#ffd2a6',shirt:'#e8590c',pants:'#364fc7',shoe:'#fff',hair:hair.bob('#5c3a1e'),face:{skin:'#ffd2a6',eye:'#364fc7',brow:'#4a2c14'},logo:(c,w)=>{c.fillStyle='#fff';c.fillRect(0,w*.3,w,w*.13);c.fillRect(0,w*.56,w,w*.13)}});
 const ivy=person({skin:'#a9714b',shirt:'#20c997',pants:'#5f3dc4',skirt:'#5f3dc4',hair:hair.long('#4a1d5c'),short:1,face:{lash:1,skin:'#a9714b',eye:'#5f3dc4'}});
 const boggs=person({skin:'#f0b48a',shirt:'#5c7cfa',pants:'#5c4033',shoe:'#2b1a10',hair:hair.side('#6b3e1f'),face:{skin:'#f0b48a',brow:'#5a3116'},logo:(c,w)=>{c.fillStyle='#fff';c.beginPath();c.moveTo(w*.3,0);c.lineTo(w*.7,0);c.lineTo(w*.5,w*.3);c.fill();c.fillStyle='#e03131';c.beginPath();c.moveTo(w*.44,w*.08);c.lineTo(w*.56,w*.08);c.lineTo(w*.6,w*.75);c.lineTo(w*.5,w*.88);c.lineTo(w*.4,w*.75);c.fill()},extra:({head})=>{const m=box(.95,.24,.2,'#5a3116',0,.55,.82,.1);head.add(m)}});
 // goose hidden inside teacher
 const goose=new T.Group();goose.add(cyl(.3,.38,2.4,'#fdfdfd',0,1.2,0));const gh=new T.Group();gh.position.y=2.4;gh.add(box(.95,.9,1.15,'#fdfdfd',0,.3,.1,.34));const gu=box(.55,.2,.75,'#ff8c1a',0,.3,.95,.08),gj=new T.Group();gj.position.set(0,.18,.6);gj.add(box(.48,.14,.62,'#d96c06',0,-.02,.32,.06));gh.add(gu,gj);for(const s of[-1,1]){gh.add(ball(.13,'#15101a',s*.46,.45,.35));const b=box(.1,.09,.36,'#15101a',s*.48,.68,.35,.03);b.rotation.x=.4;gh.add(b)}goose.add(gh);goose.position.y=1.8;goose.visible=false;boggs.hip.add(goose);
 [sam,ivy,boggs].forEach(c=>S.add(c.g));
 // Kevin
 const d=[duck('#ffffff',{wing:'#e9ecef'}),duck('#b08968',{wing:'#8a6646',head:'#2b8a3e'}),duck('#ffd43b',{wing:'#fab005'})];const kev=new T.Group();S.add(kev);d.forEach(q=>S.add(q.g));
 const coat=new T.Group();kev.add(coat);const cm=new T.Mesh(new T.CylinderGeometry(.98,1.35,3.5,4,1),mat('#c9a066',{flatShading:true}));cm.rotation.y=PI/4;cm.position.y=2.1;cm.castShadow=true;coat.add(cm);
 coat.add(box(.1,3.2,.06,'#8f6b3a',0,2.05,.86,0),box(2.0,.26,1.7,'#7a5528',0,2.2,0,.06),box(.4,.36,.1,'#ffd43b',0,2.2,.88,.05));for(const y of[1.3,2.9,3.4])for(const s of[-1,1])coat.add(ball(.09,'#5a3d1c',s*.28,y,.9-.06*(y-1.3)));
 for(const s of[-1,1]){const c=box(.72,.5,.2,'#b58a4f',s*.4,3.75,.62,.08);c.rotation.z=-s*.5;coat.add(c);const a=box(.6,2.1,.7,'#c9a066',s*1.2,2.75,0,.16);a.rotation.z=s*.24;coat.add(a)}
 const hat=G(cyl(.95,.95,.1,'#5a3d1c',0,0,0,24),cyl(.58,.66,.6,'#5a3d1c',0,.32,0,24),cyl(.68,.68,.16,'#e03131',0,.12,0,24));S.add(hat);
 const shades=G(box(.44,.3,.1,'#111',-.27,0,0,.06),box(.44,.3,.1,'#111',.27,0,0,.06),box(.2,.08,.08,'#111',0,.06,0,0));d[2].head.add(shades);shades.position.set(0,.64,.56);

 const stache=box(.9,.2,.16,'#5a3116',0,.46,.99,.08);d[2].head.add(stache);
 const ib=G(box(.72,.18,.5,'#ff9620',0,.5,.95,.07),box(.64,.13,.42,'#e87d10',0,.36,.9,.05));ivy.head.add(ib);
 const bread=G(box(.8,.8,.24,'#c98a4b',0,0,0,.12),box(.64,.64,.28,'#ffe8b8',0,0,0,.1));S.add(bread);
 const stand=box(1.2,2.2,1.2,'#9775fa',1.7,1.1,-3.1,.08),pil=box(1.35,.2,1.35,'#ffd43b',1.7,2.28,-3.1,.08),egg=new T.Group();egg.add(ball(.5,'#fff3d6',0,.6,0,1,1.22,1));for(const[a,b,z]of[[.2,.8,.4],[-.25,.5,.42],[.05,.35,.45]])egg.add(ball(.08,'#74c0fc',a,b,z,1,1,.5));const eh=G(cyl(.42,.42,.05,'#212529',0,1.16,0),cyl(.26,.28,.36,'#212529',0,1.34,0));egg.add(eh);egg.position.set(1.7,2.36,-3.1);
 const baby=duck('#ffe066',{wing:'#ffd43b'});baby.g.scale.setScalar(.5);const cap=new T.Mesh(new T.SphereGeometry(.62,20,10,0,7,0,1.5),mat('#fff3d6',{side:T.DoubleSide}));cap.position.set(0,.78,0);baby.head.add(cap);const shell=new T.Mesh(new T.CylinderGeometry(.5,.32,.34,14,1,true),mat('#fff3d6',{side:T.DoubleSide}));shell.position.set(1.7,2.55,-3.1);S.add(stand,pil,egg,baby.g,shell);
 const wide={p:[0,4.9,13],l:[0,4.2,-5],fov:37},pcl=(x,f=33)=>({p:[x+.3,4.7,9],l:[x,4.45,0],fov:f});
 const C={wide,kc:{p:[1.35,4.9,2.6],l:[1.7,4.35,-5],fov:32},stud:{p:[0,4.7,-6.6],l:[0,3.9,6],fov:48},bc:{p:[-1.9,4.8,2.8],l:[-1.9,4.55,-5],fov:33},scl:(f=31)=>({p:[-1.3,4.5,-2.6],l:[-1.6,4.15,6],fov:f}),icl:{p:[1.3,4.5,-2.6],l:[1.6,4.15,6],fov:31},
  peek:{p:[1.5,3.4,.6],l:[1.7,2.95,-5],fov:32,zoom:.1},lowc:{p:[1.55,2.3,.8],l:[1.7,1.65,-5],fov:33,zoom:.08},pwide:{p:[-.1,5,19],l:[-.1,4.1,0]},pk:{p:[1.35,4.9,7.6],l:[1.6,4.35,0],fov:32},ppeek:{p:[1.4,3.4,6],l:[1.6,2.95,0],fov:33},plow:{p:[1.45,2.3,5.8],l:[1.6,1.65,0],fov:33},pcl,pboth:{p:[0,4.9,18.5],l:[0,4,0]},
  eggc:{p:[1.75,4.2,3.9],l:[1.7,3.35,-3.6],fov:34},fall:{p:[1.3,4.6,6.5],l:[1.55,3.3,-5],fov:38,punch:0,shake:.3,shakeAt:.78},land:{p:[1.7,3.1,4.6],l:[1.7,2.2,-4.4],fov:38}};
 let iF,iN,iS,iG,iQ,kp;
 return {C,set0:'class',cast:{sam,ivy,boggs},hemi:[0xffffff,0xe6c8a8,2.1],col:{boggs:'#8FB4FF',kevin:'#FFD43B',prin:'#FFD43B',sam:'#FF9A4D',ivy:'#4DF0C0',mid:'#D9A878',low:'#ffffff',baby:'#FFF08A'},
 hook:{until:2.35,size:112,lines:[['THE NEW KID','#fff'],['IS… WEIRD','#FFD43B']]},
 init(sh,L){const f=k=>sh.findIndex(s=>s.tag==k);iF=f('fall');iN=f('new');iG=f('honk');iS=sh.findIndex(s=>s.stache);iQ=L.findIndex(l=>l.who=='ivy'&&l.text=='Quack.');let c=[1.7,-5];kp=sh.map(s=>c=s.kev||c)},
 update(a){us(a);const{i,lt,l,env,t,L,shot}=a,[kx,kz]=kp[i],tag=shot.tag;
  const k=l.who=='kevin'||l.who=='prin'?env:0,m=l.who=='mid'?env:0,lo=l.who=='low'?env:0;
  const T0=L[iF].t+.55,u=t-T0,fallen=u>0&&i<iN;stache.visible=i>=iS;ib.visible=i>=iQ&&i<iN;board2.visible=i>=iN;
  const wob=fallen?0:Math.sin(t*2.6)*.035+(tag=='fall'?Math.sin(t*22)*.09*Math.min(1,lt/.5):0)+(shot.shiver?Math.sin(t*52)*.018:0);
  kev.position.set(kx,0,kz);kev.rotation.z=wob;const land=[[-1.3,.1,.5],[1.3,.1,-.5],[0,.95,0]],q=Math.min(1,Math.max(0,u/.32));
  const pk=back(lt/.22)*(1-ease((lt-l.d)/.12));
  d.forEach((o,j)=>{const y0=[0,1.3,2.55][j],X=land[j];o.g.rotation.set(0,0,0);o.g.scale.setScalar(1);
   const Q=fallen?q:0;o.g.position.set(kx-Math.sin(wob)*y0+X[0]*Q,y0*(1-Q*Q)+(fallen?Math.sin(Math.min(1,u/.32)*PI)*.5:0),kz+X[1]*Q*1.6);
   if(fallen){o.g.rotation.y=X[2]*q*-1;const b=Math.max(0,1-Math.abs(u-.4)/.14);o.g.scale.set(1+b*.22,1-b*.3,1+b*.22);o.g.position.y+=u>.5&&j!=2?Math.abs(Math.sin(t*5+j))*.06:0}else o.g.rotation.z=wob;
   const jaw=[lo,m,k][j],qk=(tag=='fall'&&lt>.8+j*.25&&lt<1+j*.25)||(tag=='end'&&j==2&&lt>.05&&lt<.25)?.8:0;o.jaw.rotation.x=(jaw+qk)*.5;o.head.rotation.x=-(jaw+qk)*.14;o.head.rotation.y=tag=='fall'&&fallen?Math.sin(t*3+j*2)*.3:0;
   o.wL.rotation.z=fallen?.25+Math.sin(t*14+j)*.12:0;o.wR.rotation.z=-o.wL.rotation.z});
  if(!fallen){const p1=tag=='peek'?pk:0,p0=tag=='low'?pk:0;d[1].g.visible=p1>.01;d[1].g.position.z=kz-.35+p1*.95;d[1].g.position.y=1.2;d[0].head.visible=p0>.01;d[0].g.scale.setScalar(.95);d[0].g.position.z=kz+p0*.62}else{d[1].g.visible=d[0].head.visible=true}
  if(!fallen){hat.position.set(kx-Math.sin(wob)*5,4.72+k*.06,kz+.12);hat.rotation.set(-.06-k*.1,0,wob);coat.scale.set(1,1,1);coat.position.set(0,0,0)}
  else{const s=Math.min(1,u/.3);coat.scale.set(1+.25*s,1-.93*s,1+.2*s);coat.position.z=-1.2*s;const hy=Math.max(2.26,5.6+3*u-11*u*u);hat.position.set(kx+land[2][0]*q,hy,kz+land[2][1]*q*1.6+.15);hat.rotation.set(-.06-k*.1,u*3*(1-q),.12)}
  // bread
  bread.visible=!!shot.bread;if(shot.bread=='hold'){sam.g.updateMatrixWorld(true);const v=sam.aR.localToWorld(new T.Vector3(0,-2.05,.2));bread.position.copy(v);bread.rotation.set(0,.4,Math.sin(t*6)*.15)}
  if(shot.bread=='bite'){const w=ease(lt/.16);bread.scale.setScalar(.7);bread.position.set(kx,2.5+(1-w)*.5,kz-.35+1.35+pk*.95+(1-w)*1.6);bread.rotation.set(0,0,Math.sin(t*40)*.12)}
  // egg
  const E=shot.egg||0,hatch=E==3||(E==2&&lt>.65);stand.visible=pil.visible=E>0;egg.visible=E>0&&!hatch;egg.rotation.z=E==2?Math.sin(t*60)*.12*(Math.abs(lt-.1)<.1||Math.abs(lt-.42)<.12?1:.2):Math.sin(t*3)*.03;
  shell.visible=hatch;baby.g.visible=hatch||fallen;const bj=l.who=='baby'?env:0;baby.jaw.rotation.x=bj*.5;baby.head.rotation.x=-bj*.15;baby.head.rotation.z=Math.sin(t*4)*.08;
  if(fallen)baby.g.position.set(kx+1.0,Math.abs(Math.sin(t*7))*.15,kz+3);else baby.g.position.set(1.7,2.38+(hatch&&E==2?Math.sin(Math.min(1,(lt-.65)/.25)*PI)*.4:0)+bj*.1,-3.1);
  // teacher reveal
  const G0=i==iG?Math.max(0,lt-.3):i>iG?9:0;if(G0>0){const a=back(G0/.3);goose.visible=true;goose.scale.set(1,Math.max(.05,a),1);const w=Math.min(G0,3);boggs.head.position.set(1.6*w,1.92+6*w-9*w*w,-.6*w);boggs.head.rotation.z=-w*5;boggs.head.visible=G0<1.1;const hk=i==iG&&lt>.75&&lt<1.45?1:0;gj.rotation.x=hk*(.55+.2*Math.sin(t*30));gh.rotation.x=-hk*.28;gh.rotation.y=i==iG&&lt<.72?Math.sin(t*4)*.3:.5}
  else{goose.visible=false;boggs.head.visible=true}
 },
 overlay(x,{shot,lt}){const h=shot.tag=='honk'&&lt>.75&&lt<1.6?lt-.75:shot.tag=='end'&&lt>.05?lt-.05:-1,s0=shot.tag=='end'?'QUACK.':'HONK!';if(h>=0){x.save();x.translate(540,shot.tag=='end'?1560:1330);x.rotate(Math.sin(h*50)*.04*Math.exp(-h*4));const s=.6+.4*back(h/.12);x.scale(s,s);x.font=(shot.tag=='end'?170:230)+'px LG';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=40;x.strokeStyle='#120a1c';x.strokeText(s0,0,0);x.fillStyle='#fff';x.fillText(s0,0,0);x.restore()}}
 }
}};

export {hallSet,parkSet,classSet,useSets,SKY,WARM,FOG,txt,windowTex,plane,floorTex,proj,bill};
