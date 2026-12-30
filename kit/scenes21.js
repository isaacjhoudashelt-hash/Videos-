import {T,box,ball,cyl,G,mat,tex,sign,glasses,ease,back,P} from './lib.js';
import {avatar,hair2} from './rb.js';import {proj} from './scenes.js';import {mkSets,tee,suit,cl,two,full} from './scenes5.js';import {goose,soft,wr,pill,cone} from './scenes13.js';
const PI=Math.PI,H=PI/2,cut=q=>Math.min(1,Math.max(0,q));
const val=(a,q,l)=>{if(!Array.isArray(a))return a;const t0=a[2]=='e'?l.d:a[2];return a[0]+(a[1]-a[0])*cut((q-t0)/a[3])};
const GC={p:[.6,3.9,10],l:[0,2.8,0],fov:36};
const rrect=(x,X,Y,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()};
// give a character its own copies of the skin material so it can change color alone
const own=(g,cols)=>{const M={};const o=[];g.traverse(m=>{if(!m.isMesh||!m.material.color||m.material.map)return;const h='#'+m.material.color.getHexString();if(cols.includes(h)){if(!M[h]){M[h]=m.material.clone();o.push({m:M[h],b:M[h].color.clone()})}m.material=M[h]}});return o};
const frog=(o={})=>{const g=new T.Group(),c='#51b848',d='#3f9a38',b='#d8f5a2';const jaw=new T.Group();
 g.add(box(2.5,1.5,1.9,c,0,1.15,0,.5),box(1.9,1.0,.3,b,0,.95,.88,.14),box(2.7,1.15,1.8,c,0,2.2,.12,.45));
 for(const s of[-1,1]){g.add(ball(.5,c,s*.78,2.95,.3),ball(.4,'#fff',s*.78,3.02,.52),ball(.2,'#17131c',s*.76,3.02,.86,1,1.25,.5),ball(.07,'#fff',s*.7,3.12,.96));g.add(box(.75,1.1,1.5,d,s*1.35,.62,-.15,.3),box(1.0,.2,.9,d,s*1.35,.1,.85,.08),box(.4,1.0,.4,c,s*.7,.5,.95,.12),box(.62,.16,.6,d,s*.7,.08,1.2,.06))}
 if(o.beak)g.add(box(.9,.2,.8,'#ff922b',0,2.35,1.25,.08));else g.add(box(1.7,.12,.1,'#1d5c1a',0,2.16,1.03,.04));
 jaw.add(o.beak?box(.8,.14,.65,'#e8590c',0,0,.35,.06):box(1.6,.34,.3,'#8c1c3a',0,-.12,.02,.1));jaw.position.set(0,o.beak?2.2:2.08,o.beak?.9:.98);g.add(jaw);
 if(o.hair){g.add(ball(.55,o.hair,0,3.45,-.25),box(1.1,.4,1.0,o.hair,0,3.0,-.2,.18));for(const s of[-1,1]){const t=new T.Mesh(new T.TorusGeometry(.5,.06,8,26),mat('#22252e'));t.position.set(s*.78,3.02,.72);g.add(t)}g.add(box(.55,.07,.07,'#22252e',0,3.02,.75,0));const k=G(box(.3,.26,.14,'#ffd43b',0,1.62,1.06,.04),box(.4,.8,.12,'#ffd43b',0,1.1,1.07,.04));g.add(k)}
 return{g,jaw}};
export const scenes21={
frog(S){const sw=mkSets(S,['hall','class'],['BE HAPPY','2 + 2 = 4','NO CROAKING']);
 const gil=avatar({skin:'#f2c296',shirt:'#ffd43b',cuff:'#fff',pants:'#364fc7',jeans:1,shoe:'#e03131',hair:hair2.fluffy('#5a3418'),face:{brow:'#3d210e'},print:(c,w,h)=>{c.fillStyle='#e8590c';for(let k=0;k<3;k++)c.fillRect(0,h*(.3+k*.18),w,h*.08)}});
 const cole=avatar({skin:'#a66a45',shirt:'#e64980',cuff:'#fff',pants:'#22252e',shoe:'#ffe600',sole:'#3bf0ff',hair:hair2.spiky('#1b1210'),face:{},print:tee('#e64980','#fff')});
 const teach=avatar({skin:'#ffd9bd',shirt:'#5f3dc4',cuff:'#fff',pants:'#343a40',shoe:'#22252e',hair:hair2.bun('#b5532a'),face:{lash:1},print:suit(0,'#ffd43b'),extra:({head})=>glasses(head,'#22252e')});
 const cast={gil,cole,teach};for(const k in cast)S.add(cast[k].g);
 const gs=goose();S.add(gs.g);const GR=new T.Color('#3fae3a');const skins={gil:own(gil.g,['#f2c296']),teach:own(teach.g,['#ffd9bd']),goose:own(gs.g,['#ffffff','#eef1f5'])};
 const F=frog({hair:'#b5532a'}),F2=frog({beak:1});S.add(F.g,F2.g);F2.g.scale.setScalar(.95);
 const fly=G(ball(.17,'#22252e',0,0,0),ball(.1,'#e03131',.12,.05,.12),ball(.16,'#e7f5ff',-.1,.2,0,1.3,.4,.8),ball(.16,'#e7f5ff',.12,.22,-.05,1.3,.4,.8));S.add(fly);
 const tg=cyl(.13,.13,1,'#ff5c8a',0,0,0,14),tb=ball(.24,'#ff5c8a');S.add(tg,tb);
 const gold=new T.MeshPhongMaterial({color:'#ffc629',shininess:130,specular:0x997733,side:T.DoubleSide}),inn=new T.MeshPhongMaterial({color:'#b87a00',side:T.DoubleSide});
 const half=s=>{const g=new T.Group(),a=s>0?0:PI,M=(t,b,h,y)=>{const m=new T.Mesh(new T.CylinderGeometry(t,b,h,20,1,false,a,PI),gold);m.position.y=y;m.castShadow=true;g.add(m)};M(.85,.5,1.1,.75);M(.92,.92,.14,1.33);M(.16,.16,.5,0);M(.55,.62,.3,-.35);const hd=new T.Mesh(new T.TorusGeometry(.36,.09,8,20,PI),gold);hd.rotation.z=s>0?-H:H;hd.position.set(s*.72,.85,0);g.add(hd);const f=new T.Mesh(new T.PlaneGeometry(1.7,1.9),inn);f.scale.set(.75,1,1);f.rotation.y=H;f.position.y=.45;f.scale.x=.55;g.add(f);return g};
 const tR=half(1),tL=half(-1),star=G(ball(.2,'#fff',0,0,0,1,1,.4));S.add(tR,tL,star);
 const puffs=(x,X,Y,u)=>{if(u<0||u>1)return;for(let k=0;k<16;k++){const a=k*2.4,r=(60+(k%4)*70)*(.5+ease(u)*1.6);x.fillStyle=`rgba(${k%3?'255,255,255':'190,240,150'},${.95*(1-u)})`;x.beginPath();x.arc(X+Math.cos(a)*r,Y+Math.sin(a)*r*1.15,(150-(k%3)*28)*(1-u*.45),0,7);x.fill()}};
 const meter=(x,X,Y,v,t)=>{const h=v/100,s=v>=95?1+.06*Math.sin(t*24):1;x.save();x.translate(X+(v>=95?Math.sin(t*50)*4:0),Y);x.scale(s,s);rrect(x,-208,-70,416,140,44,'#120a1c');rrect(x,-198,-60,396,120,36,'#26402a');x.save();x.beginPath();x.roundRect(-198,-60,396,120,36);x.clip();x.fillStyle=`rgb(${Math.round(90-30*h)},${Math.round(150+45*h)},60)`;x.fillRect(-198,-60,396*Math.max(.04,h),120);x.restore();x.save();x.translate(-122,4);x.fillStyle='#120a1c';x.beginPath();x.ellipse(0,8,56,42,0,0,7);x.fill();for(const e of[-1,1]){x.beginPath();x.arc(e*27,-24,27,0,7);x.fill()}x.fillStyle='#7be06a';x.beginPath();x.ellipse(0,8,48,34,0,0,7);x.fill();for(const e of[-1,1]){x.fillStyle='#7be06a';x.beginPath();x.arc(e*27,-24,20,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(e*27,-26,13,0,7);x.fill();x.fillStyle='#120a1c';x.beginPath();x.arc(e*27,-25,7,0,7);x.fill()}x.strokeStyle='#120a1c';x.lineWidth=6;x.lineCap='round';x.beginPath();x.arc(0,2,24,.35,PI-.35);x.stroke();x.restore();wr(x,Math.round(v)+'%',58,6,v>99?84:92);x.restore()};
 return {set0:'hall',C:{cl,two,full,gs:GC,fr:{p:[.5,3.9,12],l:[0,2.6,0],fov:36},tc:{p:[.35,4.9,12],l:[0,4.2,0],fov:37}},cast,alias:{frog:'none'},wipe:'#51CF66',col:{gvo:'#ffffff',gil:'#FFE14D',cole:'#FF9CC2',teach:'#CDB8FF',frog:'#8CF07A'},hook:{until:2.5,size:104,lines:[["DON'T GET JEALOUS",'#fff'],['YOU TURN GREEN','#7BF06A']]},
 update({t,i,lt:q,l,env,shot,st}){sw({shot});for(const k in skins){const v=shot.j?.[k]==null?0:val(shot.j[k],q,l);for(const s of skins[k])s.m.color.copy(s.b).lerp(GR,cut((v-8)/80)*.95)}
  const pt=shot.pf?l.d+.02:9e9;if(shot.pf&&q>pt)teach.g.visible=false;
  F.g.visible=!!shot.fr||!!(shot.pf&&q>pt);if(F.g.visible){const u=shot.pf?q-pt:9;F.g.position.set(0,shot.pf?Math.abs(Math.sin(cut(u/.5)*PI))*.8:0,0);F.g.rotation.y=.12*Math.sin(t*1.4);F.g.scale.set(1,shot.fr?1+env*.10:1,1);F.jaw.position.y=2.06-(shot.fr?env*.12:0);F.jaw.scale.y=.35+(shot.fr?env*1.1:0)}
  gs.g.visible=shot.gs==1||shot.gs==2||(shot.gs==3&&q<.12);gs.g.position.set(shot.gs==1?2.0:0,0,shot.gs==1?.3:0);gs.g.rotation.y=shot.gs==1?-.4:-.15+Math.sin(t*1.4)*.15;if(shot.gs==2)gs.g.position.x=Math.sin(t*55)*.03*cut(q);gs.j.rotation.x=shot.gs==1&&q>l.d-.1&&q<l.d+.35?.5:0;
  F2.g.visible=shot.gs==3&&q>=.12;if(F2.g.visible){F2.g.position.y=Math.abs(Math.sin(cut((q-.12)/.4)*PI))*.6;F2.g.rotation.y=-.2;F2.jaw.rotation.x=q>.5&&q<.85?.45:0}
  const fv=!!shot.fly;fly.visible=fv&&q<.72;tg.visible=tb.visible=fv&&q>.42&&q<.78;if(fv){const w=new T.Vector3(.92+Math.sin(t*5)*.18-(1-cut(q/.4))*1.6,5.75+Math.sin(t*9)*.12,1.6),m=new T.Vector3(0,4.38,.7);const u=q<.6?cut((q-.42)/.12):1-cut((q-.64)/.12);const e=m.clone().lerp(w,u);if(q>.62)w.copy(e);fly.position.copy(w);fly.children[2].rotation.z=Math.sin(t*90)*.7;fly.children[3].rotation.z=-Math.sin(t*90)*.7;const d=e.clone().sub(m),L=Math.max(.01,d.length());tg.position.copy(m).addScaledVector(d,.5);tg.scale.y=L;tg.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());tb.position.copy(e);if(q>.8)gil.face.set('smile',q<1.2?.5*Math.abs(Math.sin(t*16)):0,0,0,0);else if(q>.4)gil.face.set('shock',.6,0,0,0)}
  const tr=shot.tr;tR.visible=tL.visible=!!tr;star.visible=false;if(tr){const at=(c)=>{c.g.updateMatrixWorld(true);return c.g.localToWorld(new T.Vector3(0,2.75,1.75))};const a=at(cole);const u=tr==3?1:tr==2?ease(cut((q-l.d-.0)/.45)):0;tR.position.copy(a);tL.position.copy(a);if(u>0){const b=at(gil);tL.position.lerp(b,u);tL.position.y+=Math.sin(u*PI)*.9}const w=u>0?.12:0;tR.rotation.set(0,0,-w);tL.rotation.set(0,0,w);}},
 overlay(x,{t,lt:q,i,l,cam,shot,st}){soft(x,t,shot);
  if(shot.sh){for(const s of[-1,1]){const[X,Y]=proj(cam,s*.5,.35,.6);x.save();x.translate(X,Y);x.rotate(t*1.2*s);for(let k=0;k<10;k++){x.rotate(PI/5);x.fillStyle=`rgba(${k%2?'59,240,255':'255,240,80'},${.45+.25*Math.sin(t*12+k)})`;x.beginPath();x.moveTo(0,0);x.lineTo(190,-22);x.lineTo(190,22);x.fill()}x.restore()}}
  if(shot.pf){const[X,Y]=proj(cam,0,3.2,0);puffs(x,X,Y,(q-l.d+.06)/.5)}if(shot.gs==3){const[X,Y]=proj(cam,0,2.4,0);puffs(x,X,Y,(q-.02)/.5)}
  if(tR.visible&&shot.tr==2){const u=(q-l.d)/.35;if(u>0&&u<1){const[X,Y]=proj(cam,1.2,3.9,1.6);x.save();x.translate(X,Y);x.fillStyle=`rgba(255,255,255,${1-u})`;for(let k=0;k<12;k++){x.rotate(PI/6);x.beginPath();x.moveTo(60*u,-10);x.lineTo(90+330*u,0);x.lineTo(60*u,10);x.fill()}x.restore()}}
  const N=shot.j||{};for(const k in N){let p;if(k=='goose')p={x:0,z:.4,h:5.35};else{if(!st[k].vis)continue;const g=cast[k].g.position;p={x:g.x,z:g.z,h:7.0}}if(shot.pf&&k=='teach'&&q>l.d+.3)p={...p,h:5.2};const v=val(N[k],q,l);const[X0,Y0]=proj(cam,p.x,p.h,p.z);meter(x,Math.min(850,Math.max(230,X0)),Math.max(i<2?580:200,Y0),v,t)}
  if(!shot.soft)for(const k in N){const v=val(N[k],q,l);if(v>=94&&v<100){x.fillStyle=`rgba(60,220,40,${.10+.08*Math.sin(t*20)})`;x.fillRect(0,0,1080,1920);break}}}
 }},
arms(S){const sw=mkSets(S,['hall','class'],['JUST SAY YES','2 + 2 = 4','HELP WANTED']);
 const abe=avatar({skin:'#f6cfae',shirt:'#1c7ed6',cuff:'#ffd43b',pants:'#495057',shoe:'#fff',hair:hair2.spiky('#d9480f'),face:{brow:'#8a2f08'},print:(c,w,h)=>{c.fillStyle='#ffd43b';c.font=`${h*.32}px LG`;c.textAlign='center';c.fillText('YES',w/2,h*.6)}});
 const bo=avatar({skin:'#f6cfae',shirt:'#40c057',cuff:'#fff',pants:'#364fc7',jeans:1,shoe:'#e03131',hair:hair2.fluffy('#d9480f'),face:{brow:'#8a2f08'},print:tee('#40c057','#fff')});bo.g.scale.setScalar(.72);for(const l of[bo.lL,bo.lR])l.children[2].position.y-=.04;
 const ivy=avatar({skin:'#8a5a3c',shirt:'#cc5de8',cuff:'#fff',pants:'#22252e',shoe:'#fff',hair:hair2.long('#1b1210'),face:{lash:1},print:tee('#cc5de8','#ffe066')});
 const coach=avatar({skin:'#c98d63',shirt:'#f8f9fa',cuff:'#e03131',pants:'#e03131',shoe:'#22252e',hair:hair2.under('#2a1712'),face:{bw:7},print:(c,w,h)=>{c.fillStyle='#e03131';c.font=`${h*.22}px LG`;c.textAlign='center';c.fillText('COACH',w/2,h*.84)},extra:({head})=>head.add(box(1.8,.62,1.74,'#e03131',0,1.5,0,.26),box(1.45,.12,.9,'#c92a2a',0,1.3,1.15,.05))});
 const teach=avatar({skin:'#ffd9bd',shirt:'#0ca678',cuff:'#fff',pants:'#343a40',shoe:'#22252e',hair:hair2.bun('#6b3a1a'),face:{lash:1},print:suit(0,'#ffd43b'),extra:({head})=>glasses(head,'#c2255c')});
 const cast={abe,bo,ivy,coach,teach};for(const k in cast)S.add(cast[k].g);const gs=goose();S.add(gs.g);
 const mkArm=(sl,cuff,sk)=>{const p=new T.Group();p.add(box(.6,2.2,.6,sk,0,-1.05,0,.05),box(.64,1.7,.64,sl,0,-.7,0,.05),box(.68,.16,.68,cuff,0,-1.5,0,.03));return p};
 const bk=(c,c2)=>G(box(1.3,1.6,.35,c,0,0,0,.05),box(1.2,1.5,.28,'#fff',.08,0,0,.02),box(.8,.3,.37,c2,0,.35,0,.02));
 const items=[()=>bk('#e03131','#ffd43b'),()=>bk('#0ca678','#fff'),
  ()=>G(cyl(.1,.1,1.5,'#c98a4b',0,-.1,0,12),box(.5,.3,.2,'#ced4da',0,.7,0,.03),box(.6,.7,.24,'#ff5c8a',0,1.1,0,.08)),
  ()=>G(cyl(.55,.48,1.0,'#ced4da',0,0,0,24),cyl(.5,.5,.06,'#ff5c8a',0,.5,0,24),box(.3,.6,.1,'#ff5c8a',.1,.2,.5,.04)),
  ()=>G(ball(.62,'#4dabf7'),ball(.4,'#40c057',.2,.15,.32),cyl(.4,.45,.15,'#c98a4b',0,-.7,0,20)),
  ()=>{const g=new T.Group();for(let k=0;k<6;k++){const b=box(1.3,.09,1.0,k%2?'#fff':'#dee2e6',(k%3-1)*.08,k*.11-.25,0,.01);g.add(b)}return g},
  ()=>G(cyl(.09,.09,2.2,'#c98a4b',0,0,0,10),box(.9,.5,.4,'#ffe066',0,1.15,0,.12)),
  ()=>G(cyl(.03,.03,1.5,'#fff',0,.3,0,6),ball(.62,'#ff922b',0,1.5,0,1,1.15,1)),
  ()=>G(cyl(.75,.75,.1,'#fff',0,0,0,28),cyl(.6,.6,.12,'#f08c00',0,.06,0,28),ball(.12,'#e03131',.2,.12,.2),ball(.12,'#e03131',-.25,.12,-.05),ball(.12,'#e03131',.1,.12,-.3)),
  ()=>G(box(.9,1.1,.5,'#ffd43b',0,0,0,.08),box(.6,.4,.52,'#22252e',0,.15,0,.04),cyl(.05,.05,.8,'#22252e',.3,.9,0,8))].map(f=>f());
 const ANG=[2.2,1.65,2.72,1.15,.62],PY=[1.65,1.3,1.75,.85,.45];
 const ex=[...Array(10)].map((_,k)=>{const s=k%2?-1:1,j=k>>1,p=mkArm('#1c7ed6','#ffd43b','#f6cfae');const z=-.12-.13*j;p.userData={s,a:ANG[j],z,j};abe.hip.add(p);const it=items[k];p.add(it);it.scale.setScalar(.72);it.position.set(0,-2.25,.4);it.rotation.z=-s*ANG[j];return{p,it,s,a:ANG[j],z,j}});
 const ga=[-1,1].map(s=>{const p=mkArm('#1c7ed6','#ffd43b','#f6cfae');p.scale.setScalar(.62);gs.g.add(p);const f=mkArm('#1c7ed6','#ffd43b','#f6cfae');p.add(f);p.children[0].visible=false;return{p,f,s}});
 // shoelaces on Bo's shoes
 const W='#ffffff';const lace=leg=>{const loose=G(),tied=G();const tube=pts=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),20,.075,7),mat(W));return m};
  for(const s of[-1,1]){loose.add(tube([[0,.05,.1],[s*.35,.12,.3],[s*.5,-.15,.65],[s*.95,-.2,.8],[s*1.1,-.2,1.25]]));const r=new T.Mesh(new T.TorusGeometry(.27,.075,8,20),mat(W));r.position.set(s*.3,.16,.16);r.rotation.x=-.5;tied.add(r);tied.add(tube([[0,.1,.15],[s*.2,-.05,.32],[s*.34,-.17,.36]]))}tied.add(ball(.13,W,0,.12,.2));for(const g of[loose,tied]){g.position.set(0,-1.75,.5);leg.add(g)}return{loose,tied}};const La=lace(bo.lL),Lb=lace(bo.lR);
 const cnt=(n,q)=>{if(n==null)return{n:2,t:[]};if(!Array.isArray(n))return{n,t:[]};const[a,b,c,t1,t2]=n;return{n:q<t1?a:q<t2?b:c,t:[a,b,c,t1,t2]}};
 return {set0:'hall',C:{cl,two,full,gs:{p:[.4,3.9,13],l:[0,2.7,0],fov:39},md:{p:[.2,6.0,17],l:[0,4.6,0],fov:38},fu:{p:[.2,5.9,20.5],l:[0,4.5,0],fov:38},kid:{p:[.3,3.8,10.5],l:[0,2.9,0],fov:36},kf:{p:[.4,4.2,14],l:[0,2.6,0],fov:36},ks:{p:[.6,3.3,9],l:[0,1.7,0],fov:36},tie:{p:[-.3,4.6,15],l:[-.3,2.9,0],fov:38}},cast,wipe:'#1C7ED6',col:{avo:'#ffffff',abe:'#8ECBFF',bo:'#9BF0A8',ivy:'#EBB0FF',coach:'#FF9A8A',teach:'#7FE8C6'},hook:{until:2.5,size:84,lines:[['EVERY TIME YOU SAY YES','#fff'],['YOU GROW AN ARM','#6FC3FF']]},
 update({t,i,lt:q,l,shot,st}){sw({shot});const c=cnt(shot.n,q);ex.forEach((o,k)=>{const idx=k+3;let on=c.n>=idx,s=1;if(c.t.length){const[a,b,d,t1,t2]=c.t;const tt=idx<=a?-9:idx<=b?t1:t2;on=q>=tt&&idx<=d;s=back(cut((q-tt)/.28))}
   o.p.visible=on;const wob=Math.sin(t*3+k*1.3)*.07+(shot.up?Math.sin(t*13)*.3:0);o.p.position.set(o.s*(o.j==2?1.15:.95),PY[o.j],o.z);o.p.rotation.set(0,0,o.s*(o.a+wob));o.p.scale.setScalar(Math.max(.01,s*.95));o.it.visible=on&&i>=2&&!shot.up&&(!c.t.length||s>=.9);
   if(shot.drop!=null){const u=q-shot.drop-(o.j*.09)-l.d*0;if(u>0){const v=6+o.j;o.p.position.x+=o.s*u*v;o.p.position.y+=Math.sin(o.a)*u*4+u*3-u*u*11;o.p.position.z+=u*1.5;o.p.rotation.z+=o.s*u*7;if(o.p.position.y<-1.6){o.p.visible=u<1.4;o.p.position.y=-1.6;o.p.rotation.z=o.s*H}}}});
  gs.g.visible=!!shot.gs;gs.g.rotation.y=-.1+Math.sin(t*1.4)*.1;ga.forEach(o=>{o.p.position.set(o.s*.75,2.0,-.1);const f=Math.sin(t*7)*.12;o.p.rotation.set(0,0,o.s*(1.65+f));o.f.position.set(0,-1.6,0);o.f.rotation.z=o.s*(1.45+f*1.5)});gs.j.rotation.x=shot.gs&&q>l.d-.08&&q<l.d+.3?.5:0;
  La.tied.visible=!!shot.tie&&(shot.tie==2||q>l.d*.75);La.loose.visible=!La.tied.visible;const both=false;Lb.tied.visible=both;Lb.loose.visible=!both;
  bo.g.rotation.x=0;
  if(shot.trip){const u=ease(cut((q-.12)/.34));bo.g.position.z=-1.2+u*.6;bo.g.rotation.x=u*H*.97;bo.g.position.y=u*.42;bo.lL.rotation.x=q<.2?Math.sin(t*12)*.6:0;if(q>.46)bo.g.position.y+=Math.sin(cut((q-.46)/.25)*PI)*.15}
  if(shot.sit){bo.hip.position.y=.5;bo.lL.rotation.x=-H+.05;bo.lR.rotation.x=-H+.05;bo.lL.rotation.z=.18;bo.lR.rotation.z=-.18;bo.g.rotation.y=.25}else{bo.lL.rotation.z=bo.lR.rotation.z=0}
  if(shot.tie==1){abe.hip.position.y=1.05;abe.lL.rotation.x=1.45;abe.lR.rotation.x=-.05;abe.lR.rotation.x=1.45;abe.hip.rotation.x=.6;abe.lL.rotation.x-=.6;abe.lR.rotation.x-=.6;const w=q<l.d*.75?Math.sin(t*18)*.12:0;abe.aL.rotation.set(-1.15+w,0,-.18);abe.aR.rotation.set(-1.15-w,0,.18);abe.head.rotation.x=q<l.d*.75?.12:-.35;bo.head.rotation.x=.2;bo.lL.rotation.x=-.12}},
 overlay(x,{t,lt:q,i,l,cam,shot,st}){soft(x,t,shot);if(shot.n!=null&&st.abe.vis){const c=cnt(shot.n,q);let n=c.n,z=1;if(c.t.length)for(const tt of[c.t[3],c.t[4]])if(q>=tt)z=1+.4*Math.max(0,1-(q-tt)/.18);if(shot.drop!=null){const u=q-shot.drop;n=u<0?12:Math.max(2,12-2*Math.ceil(u/.09));if(u>0&&u<.6)z=1.12}
   const p=abe.g.position,[X0,Y0]=proj(cam,p.x,7.1,p.z);const X=Math.min(830,Math.max(250,X0)),Y=Math.max(i==0?580:190,Y0);x.save();x.translate(X,Y);x.scale(z,z);const w=n>9?440:400;rrect(x,-w/2-10,-70,w+20,140,44,'#120a1c');rrect(x,-w/2,-60,w,120,36,n>=11?'#e03131':n>4?'#f08c00':n>2?'#1c7ed6':'#2f9e44');wr(x,n+' ARMS',0,6,90);x.restore()}}
 }}
};
