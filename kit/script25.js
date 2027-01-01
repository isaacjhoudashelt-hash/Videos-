const off={vis:0};
// Battery Hiccups: every hiccup changes your battery to a random number, and the hiccups jump from person to person
export const cast25={hiccups:{fvo:['am_michael',1.17,1.1],finn:['am_michael',1.17,1.02],slow:['am_michael',1.08,.82],fast:['am_michael',1.24,1.16],skye:['af_bella',1.1,1.0],dave:['am_puck',1.0,1.06],pops:['am_adam',.86,1.0],zpops:['am_adam',.93,1.08]}};
export const music25={hiccups:{key:0,bpm:120}};
const O={vis:1,x:0,z:0,y:0,ry:0,hy:0,look:0},L=(x,ry)=>({vis:1,x,z:0,y:0,ry,hy:0,look:ry>0?1:-1}),A=L(-1.9,.4),B=L(1.9,-.4);
// b: battery numbers. hic:[[who,time,newNumber]] = a hiccup; time 'e.2' means .2 s after the line ends (sounds can use 'e.2' too)
// ball: 'finn'|'pops' holds it, 'play' = catch, 'toss' = a gentle throw after the line. sit:1 = Finn and Pops sit on the grass
export const script25={hiccups:C=>{const c=q=>({set:'hall',finn:off,skye:off,dave:off,pops:off,teach:off,...q}),y=q=>({...c(q),set:'yard'});return [
['fvo',"I have the *hiccups.* And so does my *battery!*",.3,[['hic',.28],['thud',.55],['hic',1.15],['boing',1.2],['hic',2.3],['thud',2.58]],c({b:{finn:80},hic:[['finn',.28,2],['finn',1.15,100],['finn',2.3,4]],finn:{...O,f:'smile',pose:'wave'},cam:{...C.open,zoom:.04,punch:0}})],
['slow',"When it's low, I can't even finish my...",.55,[['powerdown',-.5]],c({b:{finn:4},doze:1,finn:{...O,f:'sad',pose:'slump0'},cam:{...C.cl(0,0,38),zoom:.08}})],
['fast',"*SENTENCES!* Finish my sentences! Ha!",.15,[['hic',0],['sparkle',.1]],c({b:{finn:4},hic:[['finn',0,98]],lines:1,finn:{...O,f:'happy',pose:'cheer'},cam:{...C.cl(0,.2,42),shake:.15}})],
['fast',"Grandpa! Do you want to play *catch?*",.1,[],y({b:{finn:98,pops:3},hop:1,ball:'finn',finn:{...A,f:'happy',pose:'heart'},pops:{...B,f:'flat',pose:'slump0'},cam:C.two})],
['pops',"Maybe *tomorrow,* kiddo.",.25,[],y({b:{pops:3},pops:{...O,f:'sad',pose:'slump0'},cam:{...C.cl(0,0,37),zoom:.08}})],
['fvo',"He *always* says tomorrow.",.85,[['hic','e.05'],['thud','e.32']],y({quiet:1,capY:1600,b:{finn:91},hic:[['finn','e.05',5]],ball:'finn',finn:{...O,f:'sad',pose:'heart'},cam:{...C.open,zoom:.04}})],
['dave',"Just hold your *breath!*",1.3,[['riser','e-.1'],['hic','e.62'],['whoosh','e.64'],['clang','e.8']],c({b:{finn:12},hic:[['finn','e.62',100]],stuck:1,finn:{...O,x:1.5,z:1.9,f:'flat',pose:'hips'},dave:{...O,x:-1.8,z:1,ry:.5,look:1,f:'happy',pose:'talk'},cam:{...C.ceil,zoom:.03,shake:.0}})],
['finn',"That did *not* help.",.3,[['laugh',-.05]],c({capY:1620,b:{finn:100},vol:.75,stuck:2,finn:{...O,x:0,z:1.9,f:'flat',pose:'idle'},cam:{...C.hang,zoom:.07}})],
['skye',"I'll *scare* you. Boo.",.55,[['womp',-.05]],c({b:{finn:9,skye:97},finn:{...A,f:'flat',pose:'idle'},skye:{...B,f:'smile',pose:'up'},cam:C.two})],
['',"",1.35,[['honk',.5],['boing',.62]],c({quiet:1,b:{finn:9},gs:1,finn:{...O,x:-.55,f:'flat',pose:'idle'},cam:{...C.cl(.35,0,40),zoom:.05,shake:.3,shakeAt:.52}})],
['finn',"My hiccups are *gone!*",.2,[['ding',.1]],c({b:{finn:50},finn:{...O,f:'happy',pose:'cheer'},cam:C.cl(0,.1,40)})],
['dave',"So where did they *go?*",.4,[],c({quiet:1,b:{dave:71},dave:{...O,f:'flat',pose:'think'},cam:{...C.cl(0,0,37),zoom:.06}})],
['',"",1.6,[['hic',.6],['riser',.62],['ding',1.0]],y({quiet:1,b:{pops:3},hic:[['pops',.6,100]],glow:.6,pops:{...O,f:'flat',pose:'slump0'},cam:{...C.cl(0,.1,40),zoom:.08}})],
['zpops',"Quick! Where's that *ball?*",.25,[],y({soft:1,quiet:1,glow:-1,b:{pops:100},pops:{...O,f:'smile',pose:'idle'},cam:{...C.cl(0,0,37),zoom:.1}})],
['fvo',"We didn't know how long we *had.* So we didn't waste a *second.*",.75,[['pop',.24],['pop',1.19],['pop',2.14],['pop',3.09],['laugh',2.2]],y({soft:1,quiet:1,b:{finn:50,pops:100},ball:'play',finn:{...O,x:-2.45,ry:.95,f:'happy',pose:'heart'},pops:{...O,x:2.45,ry:-.95,f:'happy',pose:'heart'},cam:{...C.play,zoom:.08}})],
['zpops',"I've wanted to do this since you were *born.*",.75,[['hic','e.2'],['powerdown','e.25']],y({soft:1,quiet:1,b:{pops:100},capY:1660,hic:[['pops','e.2',3]],ball:'pops',pops:{...O,f:'love',pose:'heart'},cam:{...C.cl(0,-.1,40),zoom:.06}})],
['finn',"That's okay, Grandpa. Maybe *tomorrow.*",.3,[],y({soft:1,quiet:1,sit:1,capY:1640,b:{finn:50,pops:3},ball:'pops',finn:{...O,x:-1.85,ry:.3,look:1,f:'sad',pose:'idle'},pops:{...O,x:1.85,ry:-.25,f:'sad',pose:'heart'},cam:{...C.sit,zoom:.06}})],
['pops',"No. I've still got three *percent.*",1.2,[['pop','e.5'],['aww','e.45']],y({soft:1,quiet:1,sit:1,capY:1640,b:{finn:50,pops:3},b2:{finn:[50,100,.55,.5]},ball:'toss',finn:{...O,x:-1.85,ry:.3,look:1,f:'smile',pose:'heart'},pops:{...O,x:1.85,ry:-.25,look:-1,f:'smile',pose:'heart'},cam:{...C.sit,zoom:.08}})],
['fvo',"But wait. Who has the hiccups *now?*",1.75,[['hic','e.3'],['riser','e.3'],['fire','e.62'],['honk','e1.05']],y({quiet:1,eve:1,sit:1,gs:2,ball:'finn',b:{goose:999},hic:[['goose','e.3',9999]],finn:{...O,x:-2.15,z:-1.5,ry:.25,f:'smile',pose:'heart'},pops:{...O,x:2.15,z:-1.5,ry:-.25,f:'smile',pose:'idle'},cam:{...C.end,zoom:.03}})],
]}};
