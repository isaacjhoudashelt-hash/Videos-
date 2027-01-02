import {T,ease,P} from './lib.js';
import {scenes as sA} from './scenes.js';import {script as cA} from './script.js';import {scenes2} from './scenes2.js';import {script2} from './script2.js';import {scenes3} from './scenes3.js';import {script3} from './script3.js';import {scenes4} from './scenes4.js';import {script4} from './script4.js';import {scenes5} from './scenes5.js';import {script5} from './script5.js';import {scenes6,rewindFx} from './scenes6.js';import {script6} from './script6.js';import {scenes7} from './scenes7.js';import {script7} from './script7.js';import {scenes8} from './scenes8.js';import {script8} from './script8.js';import {scenes9} from './scenes9.js';import {script9} from './script9.js';import {scenes10} from './scenes10.js';import {script10} from './script10.js';import {scenes11} from './scenes11.js';import {script11} from './script11.js';import {scenes12} from './scenes12.js';import {script12} from './script12.js';import {scenes13} from './scenes13.js';import {script13} from './script13.js';import {scenes14} from './scenes14.js';import {script14} from './script14.js';import {scenes15} from './scenes15.js';import {script15} from './script15.js';import {scenes16} from './scenes16.js';import {script16} from './script16.js';import {scenes17} from './scenes17.js';import {script17} from './script17.js';import {scenes18} from './scenes18.js';import {script18} from './script18.js';import {scenes19} from './scenes19.js';import {script19} from './script19.js';import {scenes20} from './scenes20.js';import {script20} from './script20.js';import {scenes21} from './scenes21.js';import {script21} from './script21.js';import {scenes22} from './scenes22.js';import {script22} from './script22.js';import {scenes23} from './scenes23.js';import {script23} from './script23.js';import {scenes24} from './scenes24.js';import {script24} from './script24.js';import {scenes25} from './scenes25.js';import {script25} from './script25.js';import {scenes26} from './scenes26.js';import {script26} from './script26.js';import {viseme} from './rb.js';import {emote,speedLines,wipe,vignette} from './fx.js';const scenes={...sA,...scenes2,...scenes3,...scenes4,...scenes5,...scenes6,...scenes7,...scenes8,...scenes9,...scenes10,...scenes11,...scenes12,...scenes13,...scenes14,...scenes15,...scenes16,...scenes17,...scenes18,...scenes19,...scenes20,...scenes21,...scenes22,...scenes23,...scenes24,...scenes25,...scenes26},script={...cA,...script3,...script4,...script5,...script6,...script7,...script8,...script9,...script10,...script11,...script12,...script13,...script14,...script15,...script16,...script17,...script18,...script19,...script20,...script21,...script22,...script23,...script24,...script25,...script26,...script2};
const W=1080,H=1920,name=new URLSearchParams(location.search).get('v');
const D=await(await fetch(`build/${name}.json`)).json();
await document.fonts.load('100px LG');
const out=document.getElementById('o'),x=out.getContext('2d');
const gl=document.createElement('canvas');
const R=new T.WebGLRenderer({canvas:gl,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene(),cam=new T.PerspectiveCamera(36,W/H,.1,200);
const sc=scenes[name](S,D);
const hemi=new T.HemisphereLight(sc.hemi?.[0]||0xffffff,sc.hemi?.[1]||0xc9b8d8,sc.hemi?.[2]||2.0);S.add(hemi);const rim=new T.DirectionalLight(0xbfd8ff,1.1);S.add(rim,rim.target);
const sun=new T.DirectionalLight(0xfff1d8,1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const L=D.lines,n=L.length;let cs0=sc.set0;sc.shots=script[name](sc.C).map(r=>{const s={...r[4]};cs0=s.set||cs0;s.set=cs0;return s});sc.init?.(sc.shots,L);
// carry state forward per line
const st=[];let cur={};for(const k in sc.cast)cur[k]={x:0,z:0,y:0,ry:0,pose:'idle',f:'smile',hy:0,look:0,vis:1};
for(let i=0;i<n;i++){const s=sc.shots[i]||{};const nx={};for(const k in cur)nx[k]={...cur[k],blush:0,shake:0,...(s[k]||{})};st.push(nx);cur=nx}
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7);
let RW=false;function draw(f){const t=f/30;let i=n-1;while(i>0&&t<L[i].t)i--;const s=sc.shots[i];if(s.rw!=null){const a=L[s.rw].t,b=L[i].t,u=Math.min(1,(t-b)/((L[i+1]?.t||D.N/30)-b));let g=(b-.05)-(b-.05-a)*u,j=n-1;while(j>0&&g<L[j].t)j--;let F=Math.max(0,Math.floor(g*30));const at=q=>{let k=n-1;while(k>0&&q/30<L[k].t)k--;return k};while(F>0&&sc.shots[at(F)].rw!=null)F=Math.floor((L[at(F)].t-.1)*30);RW=true;draw0(F);RW=false;globalThis.RWT=sc.rwt;rewindFx(x,out,t,u,sc,i)}else draw0(f)}
function draw0(f){const t=f/30;let i=n-1;while(i>0&&t<L[i].t)i--;const l=L[i],lt=t-l.t,env=D.env[f]||0,shot=sc.shots[i],prev=st[Math.max(0,i-1)],now=st[i];
 const cut=!shot.nocut;
 for(const k in sc.cast){const c=sc.cast[k],a=prev[k],b=now[k];if(!c.aL){continue}
  const h=hash(k),q=ease(lt/.2),mv=shot.move?.[k],r=mv?ease(lt/mv):1;
  const mx=mv?a.x+(b.x-a.x)*r:b.x,mz=mv?a.z+(b.z-a.z)*r:b.z,walking=mv&&lt<mv;
  const talk=l.who==k||sc.alias?.[l.who]==k,e=talk?env:0;
  c.g.visible=!!b.vis;c.g.position.set(mx,b.y+(walking?Math.abs(Math.sin(t*11))*.12:0),mz);c.g.rotation.set(0,b.ry,0);
  const pa=P[a.pose],pb=P[b.pose],p=pb.map((v,j)=>pa[j]+(v-pa[j])*q),w=Math.sin(t*2.3+h),bob=e*.09,ws=walking?Math.sin(t*11)*.7:0;
  const wv=b.pose=='wave'?Math.sin(t*13)*.28:0,ch=b.pose=='cheer'?Math.abs(Math.sin(t*9))*.35:0,sh=b.shake?Math.sin(t*55)*.035:0;
  c.aL.rotation.set(p[0]+w*.04+ws-e*.22*(talk?1:0),0,p[1]+w*.02);c.aR.rotation.set(p[2]-w*.04-ws-e*.28,0,p[3]-w*.02+wv);
  c.lL.rotation.x=-ws;c.lR.rotation.x=ws;c.hip.rotation.x=p[4];c.hip.position.y=(c.hy0||1.9)+w*.015+ch;c.hip.position.x=sh;
  if(p[4]){c.lL.rotation.x-=p[4];c.lR.rotation.x-=p[4]}
  const tk=talk&&l.words.length?l.words.findLastIndex(q=>t>=q[1]):-1,wt=tk>=0?t-l.words[tk][1]:9,hit=Math.max(0,1-wt/.16),big=tk>=0&&/\*/.test(l.words[tk][0]);c.hip.position.y+=hit*(big?.22:.05);if(talk&&!mv){const sd=tk%2?1:-1,g=ease(wt/.1)*.22;if(sd>0)c.aL.rotation.x-=g;else c.aR.rotation.x-=g;c.hip.rotation.z=sd*.035*ease(wt/.15)}else c.hip.rotation.z=0;const sq=lt<.22&&(b.pose!=a.pose||b.f!=a.f)?Math.sin(lt/.22*Math.PI)*.07:0;c.hip.scale.set(1+sq*.6,1-sq,1+sq*.6);c.torso.scale.y=1+w*.008;c.head.rotation.set(p[5]-bob*1.2,b.hy*ease(lt/.18)+(prev[k].hy)*(1-ease(lt/.18))+(talk?0:Math.sin(t*.9+h)*.06),p[6]+Math.sin(t*7+h)*e*.06);c.head.position.y=(c.ny0||1.92)+bob*.5;
  const pop=!cut&&a.f==b.f?0:Math.max(0,1-lt/.22)*(b.f!=a.f?1:0);c.head.scale.setScalar(1+pop*.1);
  const bl=((f+h*7)%97)<4&&!['shock','panic'].includes(b.f);if(talk&&tk>=0){const wn=l.words[tk+1]?.[1]??(l.t+l.d);c.face.vis=viseme(l.words[tk][0],(t-l.words[tk][1])/Math.max(.08,wn-l.words[tk][1]))}c.face.set(b.f,e,bl,b.look,b.blush);
 }
 sc.update?.({t,i,lt,l,env,f,st:now,L,shot,hemi,sun,rim,S});
 let cs=typeof shot.cam=='function'?shot.cam(lt,l):shot.cam||shot.cams?.[0];if(shot.cams)for(const q of shot.cams)if(lt>=q.at)cs=q;
 const c0=lt-(cs.at||0),dur=(L[i+1]?.t||D.N/30)-l.t,z=(cs.zoom??.05)*ease(c0/Math.max(dur,.8))+.07*Math.max(0,1-c0/.18)*(cs.punch??1)*-1;
 const mu=cs.p2?1-(1-Math.min(1,Math.max(0,c0/((cs.end??dur)-(cs.at||0)))))**1.5:0;const tp=new T.Vector3(...cs.l),cp=new T.Vector3(...cs.p);if(cs.p2){tp.lerp(new T.Vector3(...cs.l2),mu);cp.lerp(new T.Vector3(...cs.p2),mu)}cp.lerp(tp,z);const k=(cs.shake||0)*Math.exp(-Math.max(0,c0-(cs.shakeAt||0))*5)*(c0>=(cs.shakeAt||0)?1:0);
 cp.x+=Math.sin(t*61)*k+Math.sin(t*.9)*.04;cp.y+=Math.cos(t*73)*k+Math.sin(t*1.1)*.03;
 cam.position.copy(cp);cam.fov=cs.fov||36;cam.updateProjectionMatrix();cam.up.set(Math.sin(cs.roll||0),Math.cos(cs.roll||0),0);cam.lookAt(tp);
 sun.target.position.set(tp.x,0,tp.z);sun.position.set(tp.x+(sc.sun?.[0]??6),16,tp.z+(cp.z>tp.z?1:-1)*9);
 rim.target.position.copy(sun.target.position);rim.position.set(tp.x-7,9,tp.z-(cp.z>tp.z?1:-1)*10);sc.late?.({t,i,lt,l,shot,sun,hemi,rim,cam,env});R.render(S,cam);x.drawImage(gl,0,0);
 vignette(x);if(shot.lines)speedLines(x,t);for(const[e,k]of shot.em||[]){const b=now[k];if(!b?.vis&&!sc.emp?.[k])continue;const q=sc.emp?.[k]||[b.x,b.y+5.3,b.z],v=new T.Vector3(...q).project(cam),v2=new T.Vector3(q[0]+1,q[1],q[2]).project(cam);emote(x,e,(v.x+1)*540,(1-v.y)*960,Math.abs(v2.x-v.x)*540,lt,t)}
 sc.overlay?.(x,{t,i,lt,l,L,env,cam,shot,st:now});
 if(!RW)for(let j=1;j<n;j++)if(sc.shots[j].set!=sc.shots[j-1].set||sc.shots[j].wp){const d=t-L[j].t;if(d>-.2&&d<.24)wipe(x,d<0?(d+.2)/.2*.5:.5+d/.24*.5,sc.wipe||'#FFD43B')}
 // hook banner on first line
 if(!RW&&sc.hook&&t<sc.hook.until){const a=1;x.save();x.translate(W/2,300);x.rotate(-.025);x.font='112px LG';x.textAlign='center';x.lineJoin='round';sc.hook.lines.forEach(([s,c],j)=>{x.font=(sc.hook.size||112)+'px LG';x.lineWidth=30;x.strokeStyle='#120a1c';x.strokeText(s,0,j*122);x.fillStyle=c;x.fillText(s,0,j*122)});x.restore()}
 // caption: one word at a time
 if(!RW&&l.words.length&&lt<l.d+.14){let j=l.words.length-1;while(j>0&&t<l.words[j][1])j--;let[w,wt,nt]=l.words[j];const em=w.includes('*');w=w.replaceAll('*','');const s=.78+.22*Math.min(1,(t-wt)/.07)+.1*Math.max(0,1-Math.abs(t-wt-.08)/.07);
  const big=/!/.test(l.text),col=sc.col[l.who]||'#fff';x.save();x.translate(W/2,(shot.capY||sc.capDef?.[l.who]||1330)-(nt||0)*9);x.scale(s,s);let fs=em?172:big?142:124;if(em){x.rotate(Math.sin((t-wt)*42)*.05*Math.exp(-(t-wt)*7)-.03)}x.font=fs+'px LG';const tw=x.measureText(w.toUpperCase()).width;if(tw>900){fs*=900/tw;x.font=fs+'px LG'}
  x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=30;x.strokeStyle='#120a1c';x.strokeText(w.toUpperCase(),0,8);x.strokeText(w.toUpperCase(),0,0);x.fillStyle=em?(col=='#ffffff'?'#FFE14D':'#ffffff'):col;x.fillText(w.toUpperCase(),0,0);x.restore()}
}
window.N=D.N;window.L=L;window.draw=draw;window.grab=(f,q=.93)=>{draw(f);return out.toDataURL('image/jpeg',q).slice(23)};
draw(0);window.ready=1;
