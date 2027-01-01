import {T,box,ball,cyl,G,mat,ease,back} from './lib.js';
import {proj} from './scenes.js';import {scenes5} from './scenes5.js';import {goose,soft,wr,yard} from './scenes13.js';import {batt,val} from './scenes19.js';
const PI=Math.PI,H=PI/2,cut=q=>Math.min(1,Math.max(0,q));
const at=(a,l)=>typeof a=='string'?l.d+parseFloat(a.slice(1)):a; // 'e.2' = .2 s after the line
export const scenes25={hiccups(S){const b=scenes5.battery(S),cast=b.cast,{finn,pops,dave,skye}=cast;for(const l of[finn.lL,finn.lR])l.add(box(1.07,.14,1.12,'#ffffff',0,-1.97,.02,.03));
 const gs=goose();S.add(gs.g);const yd=yard();S.add(yd);const sky=yd.userData.sky;sky.material=new T.MeshBasicMaterial({color:'#8fd3ff'});const day=new T.Color('#8fd3ff'),eve=new T.Color('#ffbe7a');
 const bl=G(ball(.68,'#fa5252'),(()=>{const m=new T.Mesh(new T.TorusGeometry(.66,.09,8,30),mat('#ffffff'));return m})(),(()=>{const m=new T.Mesh(new T.TorusGeometry(.66,.09,8,30),mat('#ffffff'));m.rotation.y=H;return m})());S.add(bl);
 const bits=[...Array(18)].map((_,j)=>{const m=box(.3+.1*(j%3),.16,.28,j%3?'#fff7ea':'#d8c9a8',0,0,0,.02);S.add(m);return m});
 const hole=[...Array(9)].map((_,j)=>{const a=j/9*2*PI,m=box(1.0,.25,.5,j%2?'#e6d8b8':'#fff7ea',0,0,0,.03);m.userData.a=a;S.add(m);return m});
 const puff=[...Array(22)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.5,12,9),new T.MeshBasicMaterial({color:'#fff',transparent:true,depthWrite:false}));S.add(m);return m});
 const fea=[...Array(14)].map(()=>{const m=box(.16,.5,.05,'#ffffff',0,0,0,.02);S.add(m);return m});
 const warm=new T.PointLight('#ffd27a',0,15,1);S.add(warm);
 // current number for k, and seconds since their last hiccup
 const now=(k,q,l,shot)=>{let v=val(shot.b2?.[k]!=null&&q>l.d?shot.b2[k]:shot.b[k],shot.b2?.[k]!=null?q-l.d:q,l),u=9,p=v,nx=9;for(const[w,a,n]of shot.hic||[])if(w==k){const d=q-at(a,l);if(d>=0){p=v;v=n;u=d}else nx=Math.min(nx,-d)}return{v,u,p,nx}};
 const fallK=(s)=>s.v<=5&&s.u<9?cut((s.u-.05)/.27)**2:0,riseK=(s)=>s.v>=90&&s.u<9&&s.p<=5?1-ease(s.u/.16):0;
 const sitting=(c,ph)=>{c.g.position.y=-1.5;c.lL.rotation.x=c.lR.rotation.x=-H+.05;c.lL.rotation.z=.12;c.lR.rotation.z=-.12};
 let dy={};const V=(x,y,z)=>new T.Vector3(x,y,z),hand=c=>{c.g.updateMatrixWorld(true);return c.hip.localToWorld(V(0,1.3,1.5))};
 return {set0:'hall',C:{...b.C,open:{p:[.1,6.1,17],l:[0,5.0,0],fov:42},two:{p:[0,5.7,21],l:[0,4.8,0]},ceil:{p:[0,4.6,19.5],l:[0,6.0,0],fov:42},hang:{p:[.5,5.4,14],l:[0,7.9,1.9],fov:42},play:{p:[0,5.6,21],l:[0,4.9,0],fov:38},sit:{p:[.1,5.2,14.5],l:[0,2.7,0],fov:38},end:{p:[0,5.2,18],l:[0,4.3,0],fov:38}},
 cast,wipe:'#FFD43B',col:{fvo:'#ffffff',finn:'#FFB066',slow:'#FFB066',fast:'#FFE14D',skye:'#FF9CC2',dave:'#FFE14D',pops:'#E3D5FF',zpops:'#E3D5FF'},alias:{fast:'finn',slow:'finn',zpops:'pops'},hook:{until:2.5,size:124,lines:[['BATTERY',"#fff"],['HICCUPS','#FFD43B']]},
 update(e){const{t,i,lt:q,l,shot,hemi,sun,rim,st}=e;b.update({...e,shot:{set:shot.set}});yd.visible=shot.set=='yard';if(yd.visible)S.background=shot.soft||shot.eve?eve:day;sky.material.color.copy(shot.soft||shot.eve?eve:day);hemi.color.set(shot.soft||shot.eve?'#ffe3bd':'#ffffff');
  dy={};
  for(const k of['finn','pops']){const c=cast[k];c.lL.rotation.z=c.lR.rotation.z=0;c.g.rotation.z=0;c.torso.scale.x=c.torso.scale.z=1;if(!st[k].vis||shot.b?.[k]==null)continue;const s=now(k,q,l,shot),p=c.g.position;
   // breath in just before the hiccup, then the whole body jerks
   if(s.nx<.16){const z=1+.14*(1-s.nx/.16);c.torso.scale.x=c.torso.scale.z=z;c.head.rotation.x=-.18*(1-s.nx/.16)}
   if(s.u<.3){const z=Math.sin(s.u/.3*PI);c.head.rotation.x=-.3*z;c.hip.position.y+=z*.3;c.aL.rotation.z+=z*.9;c.aR.rotation.z-=z*.9;c.face.set('shock',s.u<.14?1:.3,0,0,0)}
   const f=shot.sit||k=='pops'?0:Math.max(fallK(s),riseK(s),i==2?0:0);
   if(f>0){c.g.rotation.x=-H*f;c.g.rotation.z=1.15*f;p.x+=2.1*f;p.y+=.52*f;c.hip.rotation.x=0;c.head.rotation.x*=1-f;c.aL.rotation.set(0,0,.1+f*.7);c.aR.rotation.set(0,0,-.1-f*.7);if(s.v<=5&&s.u>.12)c.face.set('off',0,0,0,0);dy[k]=-3.0*f}
   if(k=='pops'&&s.v<=5&&s.u<9){const z=ease(cut((s.u-.1)/.4));c.hip.rotation.x=.16*z;c.head.rotation.x=.35*z;c.lL.rotation.x=c.lR.rotation.x=-.16*z;if(s.u>.3)c.face.set('sad',0,0,0,0)}
   if(k=='pops'&&s.v>=90&&s.u<9){const z=ease(cut(s.u/.3));c.hip.rotation.x=.08*(1-z);c.head.rotation.x*=.3;if(s.u>.55)c.face.set('happy',0,0,0,0);p.y+=s.u<.45?Math.sin(s.u/.45*PI)*.7:0}
   if(k=='finn'&&s.v>=90&&s.u<9&&!shot.stuck){const z=cut(s.u/.55);p.y+=Math.sin(z*PI)*(i==0?.95:.6);if(s.u>.12){c.aL.rotation.set(-2.8+Math.sin(t*40)*.25,0,.3);c.aR.rotation.set(-2.8-Math.sin(t*40)*.25,0,-.3);if(!l.who||i==0)c.face.set('happy',0,0,0,0)}if(z>=1)p.y+=Math.abs(Math.sin(t*14))*.3}
   if(shot.hop&&k=='finn')p.y+=Math.abs(Math.sin(t*13))*.35}
  if(shot.doze){const z=ease(cut((q-l.d+.9)/.9));finn.head.rotation.x=.5*z;finn.head.rotation.z=.2*z;finn.hip.rotation.x=.2*z;finn.lL.rotation.x=finn.lR.rotation.x=-.2*z;if(q>l.d-.12)finn.face.set('off',0,0,0,0)}
  // Dave's idea: hold your breath, then up through the ceiling
  for(const m of bits)m.visible=false;for(const m of hole)m.visible=false;
  if(shot.stuck){const a=shot.stuck==2?9:q-l.d-.62,hold=shot.stuck==1?ease(cut((q-l.d+.35)/.5))*(a<0?1:0):0;
   if(hold){finn.head.scale.set(1+.28*hold,1+.06*hold,1+.15*hold);finn.face.set('panic',0,0,0,1);finn.hip.position.x+=Math.sin(t*50)*.05*hold;finn.aL.rotation.set(0,0,.25);finn.aR.rotation.set(0,0,-.25)}else finn.head.scale.setScalar(1);
   if(a>=0){const u=cut(a/.17),p=finn.g.position;p.y=6.75*u+(a>.17?Math.sin(a*26)*.25*Math.exp(-(a-.17)*6):0);finn.aL.rotation.set(0,0,.12+.1*Math.sin(t*6));finn.aR.rotation.set(0,0,-.12-.1*Math.sin(t*6));const w=Math.sin(t*(a>2?5:13))*.55;finn.lL.rotation.x=w;finn.lR.rotation.x=-w;finn.hip.rotation.x=0;
    if(a>.15){hole.forEach(m=>{const g=m.userData.a;m.visible=true;m.position.set(p.x+Math.cos(g)*1.35,10.85,p.z+Math.sin(g)*1.0);m.rotation.set(.3*Math.sin(g),-g,.35*Math.cos(g))});
     bits.forEach((m,j)=>{const z=a-.15-(shot.stuck==2?0:0);m.visible=shot.stuck==1&&z<2;const g=j*2.4,Y=10.6-9*z*z-.5*z+(j%4)*.25;m.position.set(p.x+Math.cos(g)*(.5+z*2.2),Math.max(.1,Y),p.z+Math.sin(g)*(.4+z*1.6));m.rotation.set(z*7+j,z*5,j)})}
    if(shot.stuck==1&&a>.2){dave.face.set('shock',0,0,0,0);dave.head.rotation.x=-.5;dave.aL.rotation.set(-.6,0,.9);dave.aR.rotation.set(-.6,0,-.9)}}}else finn.head.scale.setScalar(1);
  // goose
  const g=shot.gs;gs.g.visible=!!g;gs.n.rotation.set(0,0,0);gs.j.rotation.x=0;gs.g.scale.setScalar(1.15);gs.g.rotation.set(0,0,0);for(const m of puff)m.visible=false;for(const m of fea)m.visible=false;
  if(g==1){const r=ease(cut((q-.02)/.38)),hk=q>.5&&q<.95;gs.g.position.set(1.72,-2.2+2.9*r,.25);gs.g.rotation.y=-1.25;gs.n.rotation.x=hk?.28:-.08;gs.j.rotation.x=hk&&!(q>.66&&q<.72)?.6:0;
   if(q>.55){const u=q-.55,z=Math.min(1,u/.5);finn.face.set('shock',.9,0,0,0);finn.g.position.y+=Math.sin(z*PI)*.95;finn.g.position.x-=.35*ease(u/.3);finn.aL.rotation.set(-2.6,0,.6);finn.aR.rotation.set(-2.6,0,-.6);finn.lL.rotation.z=.35*Math.sin(z*PI);finn.lR.rotation.z=-.35*Math.sin(z*PI)}else if(q>.25)finn.face.set('flat',0,0,1,0)}
  if(g==2){const s=now('goose',q,l,shot);let Y=0,sq=1;gs.g.rotation.y=-.15+Math.sin(t*1.5)*.15;if(s.nx<.2)sq=1-.12*(1-s.nx/.2);if(s.u<9){const u=s.u;if(u<.32){sq=1+.12*Math.sin(u*60);gs.g.rotation.y=0;gs.j.rotation.x=u<.2?.6:0;gs.g.position.x=0}else{const z=u-.32;Y=6*z+46*z*z;sq=1.25;gs.g.rotation.y=z*16}}
   gs.g.position.set(s.u<.32?Math.sin(t*70)*.08:0,Y,2.4);gs.g.scale.set(1.15/Math.sqrt(sq),1.15*sq,1.15/Math.sqrt(sq));
   if(s.u<9&&s.u>.3){const z=s.u-.3;puff.forEach((m,j)=>{const a=j*2.4,r=(j%2?.6:1)*(1-Math.exp(-z*4))*2.6,up=j>11;m.visible=true;if(up){const h=(j-11)*1.1,w=z-h/22;m.visible=w>0;m.position.set(Math.sin(j*3)*.25,h+.6,2.4);m.scale.setScalar(.7+w*1.3);m.material.opacity=Math.max(0,.9-w*.85)}else{m.position.set(Math.cos(a)*r,.45+z*.5,2.4+Math.sin(a)*r*.6);m.scale.setScalar(1+z*1.2);m.material.opacity=Math.max(0,.9-z*.75)}});
    fea.forEach((m,j)=>{const z2=z-.25-j*.03;m.visible=z2>0;const a=j*2.4;m.position.set(Math.cos(a)*(1+j%4*.65)+Math.sin(t*3+j)*.35,8.6-z2*2.3+(j%5)*.75,2.0+Math.sin(a)*1.2);m.rotation.set(t*1.3+j,j,Math.sin(t*3+j)*.9)});
    const lk=ease(cut(z/.25));for(const c of[finn,pops]){c.head.rotation.x=-.5*lk;c.face.set('shock',.5,0,0,0)}}}
  if(shot.sit){sitting(finn);sitting(pops);if(now('pops',q,l,{...shot,b:{pops:3,...shot.b}}).v<=5&&g!=2){pops.head.rotation.x+=.1;pops.hip.rotation.x=.05}if(shot.ball!='toss'&&g!=2)pops.head.rotation.z=.07}
  // ball
  const B=shot.ball;bl.visible=!!B;if(B=='finn'||B=='pops'){const c=cast[B],s=now(B,q,l,{...shot,b:{finn:50,pops:3,...shot.b}});bl.position.copy(hand(c));if(B=='finn'&&fallK(s)>0){const u=s.u;bl.position.set(-.2-u*3.6,Math.max(.68,3.2+1.5*u-13*u*u),1.6);bl.rotation.z=u*7}}
  if(B=='play'){const P=.95,n=Math.floor(q/P),u=(q%P)/P,f=n%2?pops:finn,r=n%2?finn:pops,w=cut((u-.25)/.75),a=hand(f),c=hand(r);bl.position.copy(a).lerp(c,w);bl.position.y+=Math.sin(w*PI)*2.0+(w==0?1.3*Math.sin(u/.25*PI*.5):1.3*(1-cut(w/.3)));bl.rotation.z=-q*7;const k=u<.25?-2.9*ease(u/.2):-2.9+1.9*ease((u-.25)/.15);f.aR.rotation.set(Math.min(-1,k),0,.2);f.aL.rotation.set(-.9,0,-.1);r.aL.rotation.set(-1.35,0,-.35+.3*Math.sin(w*PI));r.aR.rotation.set(-1.35,0,.35-.3*Math.sin(w*PI));for(const o of[finn,pops])o.g.position.y=Math.abs(Math.sin(q*PI/P*2))*.18}
  if(B=='toss'){const a=hand(pops),c=hand(finn),u=cut((q-l.d-.1)/.42);bl.position.copy(a).lerp(c,u);bl.position.y+=Math.sin(u*PI)*1.3;bl.rotation.z=u*5;if(u>0&&u<1){pops.aL.rotation.x=-1.9;pops.aR.rotation.x=-1.9}if(u>=1){finn.face.set('love',0,0,0,0);pops.face.set('happy',0,0,0,0)}}
  const gw=shot.glow==null?0:shot.glow<0?1:cut((q-shot.glow)/.4);warm.intensity=gw*3.5;warm.position.set(0,5.5,4)},
 overlay(x,e){const{t,i,lt:q,l,cam,shot,st}=e;soft(x,t,shot);
  for(const k in shot.b||{}){if(k!='goose'&&!st[k].vis)continue;const s=now(k,q,l,shot),o=k=='goose'?gs.g:cast[k].g,p=o.position;let[X,Y]=proj(cam,p.x+(dy[k]||0)*.9,(k=='goose'?5.5:shot.sit?8.15:6.85)+p.y+(dy[k]||0),p.z);
   if(shot.stuck&&k=='finn'){const a=shot.stuck==2?9:q-l.d-.62;if(a>=0){const w=cut(a/.17);const[X2,Y2]=proj(cam,p.x,p.y-1.0,p.z);X+=(X2-X)*w;Y+=(Y2-Y)*w}}
   if(k=='goose'&&Y<-200)continue;X=Math.min(880,Math.max(200,X));Y=Math.max(k=='goose'&&s.u>.32?-300:i==0?560:185,Y);
   let v=s.v,z=v<=5?1+.05*Math.sin(t*13):1,r=0;if(s.u<.24){const n=Math.sin(Math.floor(t*30)*91.7)*43758.5;v=s.u<.17?Math.floor((n-Math.floor(n))*(k=='goose'?9999:100)):v;z=1+.55*Math.sin(Math.min(1,s.u/.24)*PI);r=Math.sin(s.u*70)*.12}
   if(k=='goose'&&v>999)z*=.95;batt(x,X,Y,v,z*(shot.set=='yard'&&shot.sit?.95:1),r);
   if(s.u<.5){const hx=k=='goose'?2.0:1.9,hy=k=='goose'?4.4:shot.sit?5.6:4.9;const[A,B]=i==0?[850,1060]:shot.stuck==1?[300,640]:k=='goose'?[235,560]:proj(cam,st[k].x+hx,hy-(i==2?-.3:.9),p.z>3?0:p.z);const k2=back(cut(s.u/.13))*(1-ease(cut((s.u-.38)/.12)));x.save();x.translate(Math.min(850,A),B);x.rotate(.14+Math.sin(s.u*60)*.06);x.scale(k2,k2);x.fillStyle='#120a1c';const star=(R,c)=>{x.fillStyle=c;x.beginPath();for(let j=0;j<20;j++){const g=j/20*2*PI,m=j%2?R*.7:R;x.lineTo(Math.cos(g)*m*1.25,Math.sin(g)*m)}x.fill()};star(166,'#120a1c');star(150,'#FF5C5C');wr(x,'HIC!',0,6,112,'#fff',18);x.restore()}}
  if(shot.gs==1&&q>.5&&q<1.05){const u=q-.5,k2=back(cut(u/.12));x.save();x.translate(600,1440);x.rotate(-.07+Math.sin(t*50)*.02);x.scale(k2,k2);wr(x,'HONK!',0,0,250,'#FF922B',34);x.restore()}
  if(shot.doze&&q>l.d-.1)for(let j=0;j<3;j++){const w=(t*.7+j/3)%1;x.globalAlpha=Math.sin(w*PI);wr(x,'Z',770+w*90,800-w*230,70+w*60,'#d0ebff');x.globalAlpha=1}}
 }}};
