import {T,box,ball,cyl,G,mat,ease,back} from './lib.js';
import {proj} from './scenes.js';import {scenes5} from './scenes5.js';import {goose,soft} from './scenes13.js';import {batt,val} from './scenes19.js';
const PI=Math.PI,H=PI/2,cut=q=>Math.min(1,Math.max(0,q));
const spikes=(c,list)=>{const g=new T.Group();list.forEach(([p,d,l,w])=>{const m=new T.Mesh(new T.ConeGeometry(w,l,5),mat(c,{flatShading:true}));const v=new T.Vector3(...d).normalize();m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v);m.position.set(...p).addScaledVector(v,l*.42);m.castShadow=true;g.add(m)});return g};
export const scenes23={swap(S){const b=scenes5.battery(S),cast=b.cast,{finn,pops,dave,skye}=cast;for(const l of[finn.lL,finn.lR])l.add(box(1.07,.14,1.12,'#ffffff',0,-1.97,.02,.03));
 const gs=goose();S.add(gs.g);const eyes=gs.n.children.slice(4);
 // electrified look: hair stands straight up and the whole body glows
 const kF=finn.head.children[0],soften=kF.children.filter(o=>o!=kF.children[0]&&o!=finn.face.m).slice(4),up=[];
 for(let r=0;r<4;r++){const n=[5,8,9,7][r],a=[.18,.55,.95,1.35][r];for(let j=0;j<n;j++){const p=(j+r*.5)/n*2*PI,d=[Math.sin(a)*Math.cos(p),Math.cos(a),Math.sin(a)*Math.sin(p)];if(d[2]>.62&&d[1]<.72)continue;up.push([[d[0]*.62,1.12+d[1]*.42,-.08+d[2]*.6],[d[0],d[1]+.45,d[2]*.8],1.45-.18*r+.2*(j%2),.27])}}
 const zF=spikes('#1f1714',up);kF.add(zF);
 const kP=pops.head.children[0],pw=[];for(const s of[-1,1])for(let j=0;j<6;j++)pw.push([[s*.86,.75+(j%3)*.3,.15-Math.floor(j/3)*.5],[s,.15+(j%3)*.35,-.1],1.0,.22]);for(let j=-1;j<2;j++)pw.push([[j*.16,1.5,0],[j*.35,1,0],.75,.13]);const zP=spikes('#ffffff',pw);kP.add(zP);
 const gl={};for(const k of['finn','pops']){gl[k]=[];cast[k].g.traverse(o=>{if(o.isMesh&&!o.material.map){o.material=o.material.clone();if(o.material.emissive)gl[k].push(o.material)}})}
 const lamp=new T.PointLight('#ffd9a0',0,16,1.1);S.add(lamp);
 const paper=[...Array(64)].map((_,j)=>{const m=box(1.5,.1,1.1,j%5==2?'#d0ebff':'#ffffff',0,0,0,.02);S.add(m);return m});
 const desk=G(box(4.2,.24,1.7,'#f3c386',0,2.3,0,.08),box(.2,2.3,.2,'#868e96',-1.8,1.15,.5,.03),box(.2,2.3,.2,'#868e96',1.8,1.15,.5,.03));S.add(desk);
 const bed=G(box(2.9,.7,2.6,'#ffc9de',0,.35,0,.25),box(3.1,1.1,.35,'#e64980',0,.55,-1.35,.15),box(1.5,.35,.7,'#ffffff',0,.85,-.75,.16)),quilt=G(box(2.5,1.15,1.7,'#74c0fc',0,1.35,.05,.45),box(2.54,.22,1.74,'#ffffff',0,1.78,.05,.1));bed.add(quilt);S.add(bed);
 const cur=(shot,q,l)=>{const o={};for(const k in shot.b||{})o[k]=val(shot.b[k],q,l);const s=shot.sw;if(s){const t0=s[2]=='e'?l.d+.12:s[2];if(q>=t0){const a=o[s[0]];o[s[0]]=o[s[1]];o[s[1]]=a}return{o,u:(q-t0)/.34}}return{o,u:null}};
 const hy=(k,v,shot)=>k=='goose'?(shot.sit?4.35:shot.gs.sleep?4.35:4.9):(shot.sit?4.75:v>900?(k=='pops'?7.35:7.9):6.75);
 const gp=(shot)=>[shot.gs?.x??(shot.sit?1.15:0),shot.bed?.72:0,shot.gs?.z??(shot.sit?.3:0)];
 return {set0:'hall',C:{...b.C,bite:{p:[.35,5.5,18.6],l:[.32,5.0,0],fov:37},bite2:{p:[.3,5.1,18.4],l:[.28,4.6,0],fov:37},near:{p:[.5,5.0,13.6],l:[-.05,4.15,0],fov:37},zc:{p:[.35,5.6,12.2],l:[0,5.35,0],fov:36},zf:{p:[0,5.4,17],l:[0,4.9,0],fov:37},tz:{p:[0,5.7,21],l:[0,5.1,0]},work:{p:[.3,6.1,17],l:[0,4.9,-1],fov:37},tt:{p:[.2,5.6,15.5],l:[0,4.6,0],fov:37},bed:{p:[0,6.4,18.5],l:[0,3.9,0],fov:37},bedc:{p:[.2,5.9,14.5],l:[-.55,3.9,0],fov:37},alone:{p:[0,5.0,17],l:[0,4.7,-6],fov:40},sit2:{p:[0,5.4,18],l:[-.1,4.6,0],fov:37},sit:{p:[.2,5.0,13.7],l:[.25,2.75,0],fov:36}},
 cast,wipe:'#FFD43B',col:{fvo:'#ffffff',finn:'#FFB066',fast:'#FFE14D',skye:'#FF9CC2',dave:'#FFE14D',teach:'#7FE0F0',pops:'#E3D5FF',zpops:'#FFE14D'},alias:{fast:'finn',zpops:'pops'},hook:{until:2.3,size:108,lines:[['I GOT THE',"#fff"],["GOOSE'S BATTERY",'#FFD43B']]},
 update(e){const{t,lt:q,l,shot,hemi,sun,rim}=e;b.update({...e,shot:{set:shot.set}});const{o}=cur(shot,q,l),zap={finn:o.finn>900,pops:o.pops>900};
  for(const s of soften)s.visible=!zap.finn;zF.visible=zap.finn;zP.visible=zap.pops;zF.scale.setScalar(1+.05*Math.sin(t*38));
  const nk=shot.night==null?0:Array.isArray(shot.night)?(q>shot.night[0]?1:0):1;hemi.intensity=2-1.0*nk;sun.intensity=1.9-1.45*nk;rim.intensity=1.1-.5*nk;hemi.color.set(nk?'#8fa8ff':'#ffffff');
  lamp.intensity=0;const calm=!!shot.soft;for(const k in gl){const f=zap[k]?(calm?.07:.09+.06*Math.sin(t*31)):0;for(const m of gl[k])m.emissive.setRGB(f*1.3,f*.7,f*.1);
   if(zap[k]){const c=cast[k],p=c.g.position;lamp.position.set(p.x,5,p.z+3);lamp.intensity=nk?(shot.laps?38:17+3*Math.sin(t*23)):7;const j=calm?.012:.05;c.hip.position.x+=Math.sin(t*71)*j;if(!calm){c.hip.position.y+=Math.abs(Math.sin(t*17))*.18;c.aL.rotation.x+=Math.sin(t*43)*.12;c.aR.rotation.x+=Math.cos(t*47)*.12}}}
  if(shot.hit!=null&&q>shot.hit){const k=shot.b.finn!=null?finn:pops,u=q-shot.hit;k.face.set(shot.b.finn!=null||u<.35?'shock':'happy',0,0,0,0);k.aL.rotation.set(-2.7,0,.5);k.aR.rotation.set(-2.7,0,-.5);k.g.position.y=u<.5?Math.sin(u/.5*PI)*.8:0}
  desk.visible=shot.work==1;desk.position.set(0,0,.6);paper.forEach((m,j)=>{m.visible=false;if(shot.work==1){const n=Math.floor(cut(q/(l.d*.95))*64),s=j%2?1:-1,row=Math.floor(j/2),at=j/64*l.d*.95,u=cut((q-at)/.22);m.visible=j<n;const Y=2.48+row*.145;m.position.set(s*1.95*u+Math.sin(j*3)*.08,Y+Math.sin(u*PI)*1.2,.6);m.rotation.set(0,(Math.sin(j*7)*.22)+(1-u)*4,(1-u)*2)}
   if(shot.work==2&&j<60){const s=j%2?1:-1,row=Math.floor(j/2);m.visible=true;m.position.set(s*2.15+Math.sin(j*3)*.1,.08+row*.21,-.3);m.rotation.set(0,Math.sin(j*7)*.22,0);m.scale.y=1.6}else m.scale.y=1});
  if(shot.work==1){finn.aL.rotation.set(-1.2+Math.sin(t*47)*.6,0,.1+Math.sin(t*31)*.4);finn.aR.rotation.set(-1.2+Math.cos(t*43)*.6,0,-.1+Math.cos(t*37)*.4)}
  if(shot.orbit){const w=-H*.6+q*11;finn.g.position.set(Math.cos(w)*2.35,0,Math.sin(w)*1.7-.2);finn.g.rotation.y=-w;finn.lL.rotation.x=Math.sin(t*40)*1;finn.lR.rotation.x=-Math.sin(t*40)*1;dave.head.rotation.y=Math.cos(w)*.6}
  if(shot.shut!=null&&q>shot.shut){for(const c of[skye,dave]){const k=ease((q-shot.shut)/.25);c.face.set('off',0,0,0,0);c.head.rotation.set(.45*k,0,.1);c.hip.rotation.x=.14*k;c.aL.rotation.set(-.1,0,.03);c.aR.rotation.set(-.1,0,-.03)}}
  if(shot.sit){finn.g.position.set(-1.05,-1.5,0);finn.g.rotation.y=.12;finn.lL.rotation.x=finn.lR.rotation.x=-H+.05;finn.lL.rotation.z=.12;finn.lR.rotation.z=-.12;finn.aL.rotation.set(-.35,0,.5);finn.aR.rotation.set(-.3,0,-.08);finn.head.rotation.z=-.16;finn.head.rotation.x=shot.sit==2?.18:0}else{finn.lL.rotation.z=finn.lR.rotation.z=0}
  if(shot.dash){const u=cut((q-(l.d-.45))/.6);const w=t*34;pops.lL.rotation.x=Math.sin(w)*.9;pops.lR.rotation.x=-Math.sin(w)*.9;pops.g.position.z=u*u*18;pops.g.position.x=u*u*-3.2}
  if(shot.laps){const n=Math.floor(q/.95),u=(q%.95)/.95,w=t*36;pops.g.position.set((n%2?1:-1)*3.3,0,-22+u*36);pops.lL.rotation.x=Math.sin(w)*1;pops.lR.rotation.x=-Math.sin(w)*1}
  bed.visible=!!shot.bed;const g=shot.gs;gs.g.visible=!!g;quilt.visible=!!shot.bed;if(g){const[x,y,z]=gp(shot);gs.g.position.set(x,y,z);gs.g.rotation.y=g.ry??(shot.sit?-.35:0);if(shot.bed)bed.position.set(x,0,z);gs.n.rotation.set(0,0,0);gs.j.rotation.x=0;eyes.forEach((m,j)=>{const sh=j%2;m.scale.y=g.sleep&&!(g.wake!=null&&q>g.wake)?(sh?.01:.18):(sh?1:1.2)});
   if(g.wake!=null){const k=ease((q-g.wake)/.35);gs.n.rotation.set(.12*(1-k),-1.0*k,-.12*(1-k))}else if(g.sleep){gs.n.rotation.x=.12+.04*Math.sin(t*2);gs.n.rotation.z=shot.sit?.3:-.12}
   if(g.lean&&!g.sleep)gs.n.rotation.z=.3*ease(cut((q-.25)/.4));
   if(g.peck!=null){const t0=g.peck=='e'?l.d+.1:g.peck,u=(q-t0+.16)/.38,k=u>0&&u<1?Math.sin(u*PI):0;gs.n.rotation.x=k*.95;gs.j.rotation.x=k*.5;gs.g.position.x-=k*.35;gs.g.position.y+=k*.15}
   if(o.goose>900&&!shot.soft&&!shot.night)gs.g.position.y+=Math.abs(Math.sin(t*15))*.08}},
 overlay(x,e){const{t,i,lt:q,l,cam,shot,st}=e;const nk=shot.night==null?0:Array.isArray(shot.night)?(q>shot.night[0]?1:0):1;if(nk){x.fillStyle='rgba(14,20,90,.13)';x.fillRect(0,0,1080,1920)}if(shot.soft&&!nk)soft(x,t,shot);
  const{o,u}=cur(shot,q,l);
  // lightning around anybody over 900
  for(const k of['finn','pops']){if(!(o[k]>900)||shot.laps)continue;const p=cast[k].g.position;if(p.z>4)continue;const[X,Y]=proj(cam,p.x,p.y+3.4,p.z),[X1]=proj(cam,p.x+1,p.y+3.4,p.z),un=Math.abs(X1-X),s=Math.floor(t*14),N=shot.soft?3:6;x.lineCap='round';x.lineJoin='round';
   for(let j=0;j<N;j++){const r=n=>{const v=Math.sin(j*127.1+n*311.7+s*74.7)*43758.5;return v-Math.floor(v)},a=j/N*2*PI+r(1)*.9;let px=X+Math.cos(a)*un*1.9,py=Y+Math.sin(a)*un*2.9;x.beginPath();x.moveTo(px,py);for(let m=1;m<5;m++){const R=1+m*.13;x.lineTo(X+Math.cos(a+(r(m+2)-.5)*.35)*un*1.9*R,Y+Math.sin(a+(r(m+7)-.5)*.35)*un*2.9*R)}x.strokeStyle='#7a3cff';x.lineWidth=un*.13;x.stroke();x.strokeStyle='#fff7b0';x.lineWidth=un*.06;x.stroke()}}
  const pos={};const all=Object.keys(shot.b||{});for(const k of all){if(k!='goose'&&!st[k].vis)continue;const p=k=='goose'?gs.g.position:cast[k].g.position,lim=i==0?600:185;const[X,Y]=proj(cam,p.x,hy(k,o[k],shot)+(k=='goose'?(shot.bed?.72:0):shot.sit?0:p.y*.3),p.z);if(p.z>7||shot.laps&&k=='pops')continue;pos[k]=[Math.min(890,Math.max(190,X)),Math.max(lim,Y)]}
  const sw=shot.sw;for(const k in pos){let[X,Y]=pos[k],v=o[k],s=v>900?1.1+.05*Math.sin(t*22):v<=5?1+.05*Math.sin(t*12):1;if(sw&&u>=0&&u<1){const ot=pos[k==sw[0]?sw[1]:sw[0]],w=ease(u);const X0=ot[0],Y0=ot[1];X=X0+(X-X0)*w;Y=Y0+(Y-Y0)*w+(v>900?-1:1)*Math.sin(w*PI)*90;s=1.2}batt(x,X,Y,v,s)}
  if(shot.hit!=null&&q>shot.hit&&q<shot.hit+.12){x.fillStyle=`rgba(255,250,190,${.75*(1-(q-shot.hit)/.12)})`;x.fillRect(0,0,1080,1920)}
  if(shot.night&&(shot.bed||shot.sit==2||shot.shut!=null&&q>shot.shut)){const P=shot.sit==2?[[540,820]]:shot.bed?(shot.gs.wake!=null?[]:[[830,900]]):[[330,560],[800,560]];for(const[a,c]of P)for(let j=0;j<3;j++){const w=(t*.45+j/3)%1;x.globalAlpha=Math.sin(w*PI);x.font=(46+w*46)+'px LG';x.textAlign='center';x.lineWidth=12;x.strokeStyle='#120a1c';x.strokeText('Z',a+w*70+Math.sin(w*7)*14,c-w*190);x.fillStyle='#d0ebff';x.fillText('Z',a+w*70+Math.sin(w*7)*14,c-w*190)}x.globalAlpha=1}}
 }}};
