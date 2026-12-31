const off={vis:0};
export const cast23={swap:{fvo:['am_michael',1.17,1.12],finn:['am_michael',1.17,1.0],fast:['am_michael',1.26,1.2],skye:['af_bella',1.1,1.02],dave:['am_puck',1.0,1.06],teach:['bf_emma',1.0,1.04],pops:['am_adam',.86,1.04],zpops:['am_adam',.98,1.12]}};
export const music23={swap:{key:4,bpm:118}};
const O={vis:1,x:0,z:0,y:0,ry:0,hy:0,look:0},L=(x,ry)=>({vis:1,x,z:0,y:0,ry,hy:0,look:ry>0?1:-1}),A=L(-1.9,.4),B=L(1.9,-.4);
// b: battery numbers. sw:[a,b,t] = those two batteries trade places at t. Anybody over 900 is electrified. night:1 or [t] = lights go out
export const script23={swap:C=>{const c=q=>({set:'hall',finn:off,skye:off,dave:off,pops:off,teach:off,...q}),k=q=>({...c(q),set:'class'});return [
['fvo',"The goose *bit* me. And we swapped *batteries!*",.1,[['quack',.12],['sizzle',.3],['boing',.42],['sparkle',.6]],c({b:{finn:5,goose:999},sw:['finn','goose',.3],capY:1590,gs:{x:2.15,ry:-1.4,peck:.3},finn:{...O,x:-1.2,f:'flat',pose:'slump0'},hit:.32,cam:{...C.bite,zoom:.06,punch:0,shake:.3,shakeAt:.32}})],
['fast',"I can see *sounds!*",.2,[['sizzle',0]],c({b:{finn:999},finn:{...O,f:'shock',pose:'up'},lines:1,cam:{...C.zc,shake:.12}})],
['fvo',"I did my homework in four *seconds.*",.25,[['whoosh',.2],['whoosh',.8],['riser',.4],['ding',-.1]],k({b:{finn:999},work:1,finn:{...O,z:-1.2,f:'happy',pose:'idle'},cam:{...C.work,zoom:.05}})],
['teach',"Finn, this is *next* year's homework.",.35,[['laugh',-.05]],k({work:2,b:{teach:12},teach:{...O,x:.2,f:'flat',pose:'hips'},cam:C.tt})],
['dave',"So, do you want to go to...",.02,[],c({b:{finn:999,dave:88},finn:{...A,f:'shock',pose:'idle'},dave:{...B,f:'happy',pose:'talk'},cam:C.tz})],
['fast',"Yes! We already *did!* It was great!",.15,[['whoosh',0],['whoosh',.9]],c({b:{finn:999},orbit:1,finn:{...A,f:'happy',pose:'cheer'},dave:{...O,f:'shock',pose:'idle'},lines:1,cam:C.tz})],
['dave',"I was going to say *lunch.*",.35,[['womp',-.1]],c({quiet:1,b:{dave:86},dave:{...O,f:'flat',pose:'idle',mess:1},cam:C.cl(0,0,37)})],
['fvo',"Meanwhile, the goose had five percent. So everybody *cuddled* her.",.15,[],c({b:{goose:5},bed:1,gs:{sleep:1},skye:{...A,x:-2.0,ry:.5,f:'love',pose:'give'},dave:{...B,x:2.0,ry:-.5,f:'love',pose:'give'},em:[['hearts','skye']],cam:{...C.bed,zoom:.1}})],
['skye',"Who's a sleepy *baby?*",.5,[['aww',-.1]],c({b:{goose:5},bed:1,gs:{sleep:1},skye:{...O,x:-1.9,ry:.6,f:'love',pose:'heart'},cam:C.bedc})],
['fvo',"But then it was night. And everybody shut *down.*",.45,[['powerdown',1.15],['thud',1.75]],c({quiet:1,night:[1.2],shut:1.7,b:{skye:9,dave:4},skye:{...A,ry:.1,look:0,f:'smile',pose:'idle'},dave:{...B,ry:-.1,look:0,f:'happy',pose:'talk'},cam:{...C.two,zoom:.06}})],
['fvo',"Everybody except *me.*",.6,[],c({soft:1,quiet:1,night:1,b:{finn:999},finn:{...O,z:-6,f:'sad',pose:'idle'},cam:{...C.alone,zoom:.1}})],
['finn',"Hello? Is anybody *up?*",.7,[],c({soft:1,quiet:1,night:1,b:{finn:999},finn:{...O,f:'sad',pose:'shy'},cam:{...C.zc,zoom:.08}})],
['finn',"Is *every* night like this for you?",.35,[],c({soft:1,quiet:1,night:1,b:{finn:999,goose:5},bed:2,gs:{sleep:1,x:1.35},finn:{...O,x:-1.75,ry:.75,look:1,f:'sad',pose:'idle'},cam:{...C.sit2,zoom:.08}})],
['finn',"All that honking. You were just *lonely.*",.65,[['bub',-.1]],c({soft:1,quiet:1,night:1,b:{finn:999,goose:5},bed:2,gs:{sleep:1,x:1.3,wake:.75},finn:{...O,x:-1.4,ry:.7,look:1,f:'sad',pose:'heart'},cam:{...C.near,zoom:.12}})],
['finn',"Swap me back. I'll stay up *with* you.",.75,[['quack',-.2],['sizzle',-.05],['ding',.1]],c({soft:1,quiet:1,night:1,b:{finn:999,goose:5},sw:['finn','goose','e'],capY:1590,gs:{x:1.9,ry:-1.2,peck:'e'},finn:{...O,x:-1.3,ry:.6,look:1,f:'smile',pose:'give'},cam:{...C.bite2,zoom:.06}})],
['',"",1.5,[['aww',.35]],c({soft:1,quiet:1,night:1,b:{finn:[5,4,.7,.2],goose:999},sit:1,gs:{lean:1},finn:{...O,f:'love',pose:'idle'},cam:{...C.sit,zoom:.1}})],
['pops',"Who is *honking* at three in the morning?",.25,[['honk',-.15]],c({quiet:1,night:1,b:{pops:3},pops:{...O,f:'angry',pose:'hips'},cam:C.cl(0,0,38)})],
['',"",1.15,[['quack',.3],['sizzle',.4],['boing',.5],['sparkle',.65]],c({quiet:1,night:1,b:{pops:3,goose:999},sw:['pops','goose',.4],hit:.42,gs:{x:2.0,ry:-1.4,peck:.4},pops:{...O,x:-1.1,f:'flat',pose:'idle'},cam:{...C.bite2,shake:.3,shakeAt:.42}})],
['zpops',"It's nineteen *EIGHTY* again!",.15,[['sizzle',0],['whoosh',-.5]],c({night:1,b:{pops:999},dash:1,pops:{...O,f:'happy',pose:'cheer'},lines:1,cam:{...C.zf,shake:.1}})],
['fvo',"Best sleep *ever.*",1.0,[['whoosh',.1],['whoosh',.95],['laugh',.75],['quack',-.05]],c({night:1,b:{finn:4,goose:3,pops:999},sit:2,gs:{lean:1,sleep:1},laps:1,finn:{...O,f:'off',pose:'idle'},pops:{...O,z:-20,f:'happy',pose:'cheer'},cam:{...C.sit,zoom:.05}})],
]}};
