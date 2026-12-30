import {T,box,ball,cyl,G,mat,glasses,ease,back,P} from './lib.js';
import {avatar} from './rb.js';import {proj,bill} from './scenes.js';import {suit} from './scenes5.js';import {scenes7} from './scenes7.js';
const PI=Math.PI,H=PI/2;
export const scenes9={song(S){
 const b=scenes7.pres(S,null,['WORD OF THE DAY: BUY ONE','TALKING: $1','SINGING: ???']),{leo,rich,ruby}=b.cast;
 const bank=avatar({skin:'#e9b48c',shirt:'#0b7285',sleeve:'#e9ecef',cuff:'#0b7285',pants:'#212529',shoe:'#5c3a1e',hair:h=>{for(const s of[-1,1])h.add(box(.3,.6,1.0,'#868e96',s*.86,.95,-.2,.14));h.add(box(1.74,.6,.32,'#868e96',0,.95,-.76,.12))},face:{brow:'#5c636a',bw:7},print:suit(0,'#ffd43b'),extra:({head,torso})=>{
  const v=new T.Mesh(new T.CylinderGeometry(1.0,1.15,.1,28,1,false,-H,PI),new T.MeshPhongMaterial({color:'#37d67a',transparent:true,opacity:.8,shininess:120,side:T.DoubleSide}));v.position.set(0,1.42,.35);v.rotation.x=.14;head.add(v,box(1.86,.24,1.8,'#212529',0,1.44,0,.08));
  for(const s of[-1,1]){const m=box(.52,.24,.24,'#868e96',s*.26,.56,.86,.1);m.rotation.z=-s*.22;head.add(m)}
  const c=cyl(.3,.3,.08,'#ffd43b',.55,.3,.68,24);c.rotation.x=H;torso.add(c)}});S.add(bank.g);b.cast.bank=bank;
 const shades=G(box(.72,.4,.1,'#111318',-.4,.92,.9,.06),box(.72,.4,.1,'#111318',.4,.92,.9,.06),box(1.7,.12,.1,'#111318',0,1.06,.88,.03),box(.22,.06,.04,'#fff',-.5,1.0,.97,.01),box(.22,.06,.04,'#fff',.3,1.0,.97,.01));shades.position.y=-.2;leo.head.add(shades);
 const desk=G(box(2.6,.22,1.6,'#c98a4b',0,2.1,0,.05),box(.2,2.0,.2,'#868e96',-1.1,1,0,.02),box(.2,2.0,.2,'#868e96',1.1,1,0,.02));desk.position.set(1.75,0,1.3);S.add(desk);
 const sw=G(box(1.7,.32,1.3,'#e8b877',0,-.3,0,.1),box(1.85,.1,1.42,'#69db7c',0,-.09,0,.03),box(1.7,.14,1.3,'#ff8787',0,.02,0,.03),box(1.8,.1,1.36,'#ffd43b',0,.13,0,.02),box(1.7,.34,1.3,'#e8b877',0,.33,0,.12));S.add(sw);
 const dl=['#ff4dd2','#4dd2ff','#ffe14d'].map(c=>{const l=new T.PointLight(c,0,26,1);S.add(l);return l});const spots=[...Array(26)].map((_,k)=>{const m=new T.Mesh(new T.CircleGeometry(.3,16),new T.MeshBasicMaterial({color:['#ff8ae2','#8ae2ff','#fff08a'][k%3],transparent:true,opacity:.8}));S.add(m);return m});const bz=S.children[0];
 const cg=new T.CylinderGeometry(.3,.3,.08,24),cm=mat('#ffd43b',{shininess:90,specular:0xffffff,emissive:'#6b4a00'}),coins=[...Array(16)].map(()=>{const m=new T.Mesh(cg,cm);S.add(m);return m});
 const pay=['leo','rich','ruby','bank'],Hh={leo:6.75,ruby:6.75,rich:8.4,teach:7.2,bank:7.0};let ml=[],bk0=0;
 const cost=(s,w)=>!pay.includes(w)||s.free?0:s.sng?5:1;const bu=b.update;
 return {...b,wipe:'#FFD43B',col:{...b.col,bank:'#5FE3C0'},hook:{until:2.1,size:100,lines:[['EVERY WORD COSTS $1','#FFD43B'],['PART 3','#fff']]},
 init(sh,L){b.init(sh,L);sh.forEach((s,i)=>{if(L[i].who=='bank'&&!s.sng)bk0+=L[i].words.length});const m={leo:1,rich:0,ruby:0,bank:bk0};ml=sh.map((s,i)=>{const r={...m};const c=cost(s,L[i].who);if(c)m[L[i].who]-=c*L[i].words.length;return r})},
 update(a){const{t,i,lt,l,shot,st,env,hemi,sun}=a;const c=cost(shot,l.who);bu({...a,l:c&&l.who!='bank'?l:{...l,who:''}});
  coins.forEach(m=>m.visible=false);if(l.who=='bank'&&c)l.words.forEach((w,k)=>{const n=c==5?3:1;for(let z=0;z<n;z++){const u=lt-(w[1]-l.t)-.05-z*.06;if(u<0||u>1)continue;const m=coins[(k*n+z)%16],p=st.bank;m.visible=true;m.position.set(p.x+((k+z)%2?-.9:.9)*u*(1.3+z*.5),5.8+4.5*u-9*u*u,p.z+1+u*.8);m.rotation.set(u*14,u*5,1)}});
  const free=!!shot.free&&!!l.who,D=!!shot.disco;
  if(free||(l.who=='bank'&&shot.sng)){const w=l.who,ch=b.cast[w],B=D?92/60:2;const q=t*B*PI;ch.hip.rotation.z+=Math.sin(q)*.09;ch.hip.position.y+=Math.abs(Math.sin(q))*.16;ch.head.rotation.z=Math.sin(q)*.12;if(!D)ch.head.rotation.x=-.12;}else for(const k in b.cast)b.cast[k].head.rotation.z*=.0;
  if(D){const q=lt*92/60*PI;leo.aR.rotation.x+=Math.sin(q*2)*.4;leo.aL.rotation.x+=Math.cos(q*2)*.3}
  shades.visible=!!shot.shades;desk.visible=!!shot.desk;sw.visible=!!shot.sw;const r=st.rich;sw.position.set(r.x,i>25?6.9+Math.sin(t*5)*.1+1.9:3.35,i>25?0:2.0);sw.rotation.y=i>25?t*3:Math.sin(t*2)*.2;
  if(shot.sw&&i>25)sw.position.set(2.0,4.6+Math.sin(t*6)*.15,1.2);
  hemi.intensity=D?.75:2.0;sun.intensity=D?.8:1.9;dl.forEach((p,k)=>{p.intensity=D?24*(0.55+.45*Math.sin(t*92/60*2*PI+k*2.1)):0;p.position.set(Math.sin(t*1.6+k*2.1)*6,8,4+Math.cos(t*1.6+k*2.1)*3)});
  spots.forEach((m,k)=>{m.visible=D;const u=(k*.618+t*.09)%1;m.position.set(-8+u*16,1.5+(k*3.7%10),-4.6);m.scale.setScalar(.7+.4*Math.sin(t*6+k))});
  if(shot.mute&&lt<.95){bank.face.vis=['a','o','e','m'][Math.floor(t*9)%4];bank.face.set('angry',1,0,0,0)}
 },
 overlay(x,{i,lt,l,cam,shot,st,t}){
  if(!(i==0&&lt<2.2)){const m=ml[i],c=cost(shot,l.who);for(const k of[...pay,'teach']){const p=st[k];if(!p.vis)continue;const[X,Y]=proj(cam,p.x,Hh[k],p.z);if(X<90||X>990)continue;const yy=Math.max(190,Y);if(k=='teach'){bill(x,'FREE',X,yy,'#7048e8',.9);continue}
   if(shot.free&&l.who==k){bill(x,'FREE!',X,yy,'#e64980',1+.12*Math.abs(Math.sin(t*2*PI)));continue}
   let v=m[k],z=1;if(l.who==k&&c){const n=l.words.filter(w=>l.t+lt>=w[1]+.05);v-=n.length*c;if(n.length)z=1+.35*Math.max(0,1-Math.abs(lt-(n[n.length-1][1]-l.t)-.1)/.12)}
   bill(x,(v<0?'-$':'$')+Math.abs(v),X,yy,v<=0?'#e03131':v<4?'#f76707':'#2f9e44',z*.95)}}
  if(shot.rule){const u=lt-.75;if(u>0){const s=1+.9*Math.max(0,1-u/.14);x.save();x.translate(540,1560);x.rotate(-.05);x.scale(s,s);x.fillStyle='#120a1c';x.beginPath();x.roundRect(-440,-110,880,220,40);x.fill();x.fillStyle='#e03131';x.beginPath();x.roundRect(-424,-94,848,188,30);x.fill();x.font='116px LG';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(shot.rule,0,8);x.restore()}}
  if(shot.cr!=null){const u=lt-l.d*shot.cr;if(u>0){const g=Math.min(1,u/.12);x.save();x.translate(760,560);x.lineCap='round';for(let k=0;k<11;k++){const a=k/11*2*PI+Math.sin(k*5)*.2,R=(380+Math.abs(Math.sin(k*3.3))*620)*g;for(const[c,w]of[['rgba(20,10,30,.55)',11],['#ffffff',5]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(0,0);let px=0,py=0;for(let j=1;j<=5;j++){const r=R*j/5,d=a+Math.sin(k*7+j*2.7)*.13;px=Math.cos(d)*r;py=Math.sin(d)*r;x.lineTo(px,py);if(j==3){x.lineTo(px+Math.cos(a+.8)*90*g,py+Math.sin(a+.8)*90*g);x.moveTo(px,py)}}x.stroke()}}x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=4;for(const r of[120,270]){x.beginPath();for(let k=0;k<=11;k++){const a=k/11*2*PI+Math.sin(k%11*5)*.2;x.lineTo(Math.cos(a)*r*g,Math.sin(a)*r*g)}x.stroke()}x.restore()}}
 }}
}};
