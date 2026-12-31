const off={vis:0};
// Finn is meant to be recorded by the channel owner; am_michael is only a stand-in
export const cast22={poster:{},lowpower:{fvo:['am_michael',1.17,1.1],finn:['am_michael',1.17,1.02],slow:['am_michael',1.05,.74],skye:['af_bella',1.1,1.04],dave:['am_puck',1.0,1.04],teach:['bf_emma',1.0,1.06]}};
export const music22={poster:{key:0,bpm:100},lowpower:{key:2,bpm:114}};
const O={vis:1,x:0,z:0,y:0,ry:0,hy:0,look:0},L=(x,ry)=>({vis:1,x,z:0,y:0,ry,hy:0,look:ry>0?1:-1}),A=L(-1.9,.4),B=L(1.9,-.4);
export const script22={poster:C=>[['',"",1,[],{quiet:1,set:'none',poster:1,finn:{vis:1,x:-.75,y:0,z:0,ry:.18,hy:0,f:'happy',pose:'idle'},skye:{vis:0},dave:{vis:0},teach:{vis:0},pops:{vis:0},cam:{p:[0,5.2,13],l:[.25,4.75,0],fov:34,punch:0}}]],
lowpower:C=>{const c=q=>({set:'hall',finn:off,skye:off,dave:off,pops:off,teach:off,...q}),k=q=>({...c(q),set:'class'});return [
['fvo',"I turned on low power *mode.*",.12,[['pop',.28],['powerdown',.32]],c({sw:.32,g:[0,1,.34,.45],b:{finn:20},finn:{...O,f:'happy',pose:'wave'},cam:{...C.cl(0,0,38),zoom:.08,punch:0}})],
['slow',"*Hello.*",.3,[['laugh',-.05]],c({g:1,b:{finn:20},finn:{...O,f:'flat',pose:'idle'},cam:C.cl(0,0,35)})],
['fvo',"It saves battery. But I only get one *word* at a time.",.12,[],c({g:1,b:{finn:20},finn:{...O,f:'flat',pose:'idle'},cam:{...C.full,zoom:.08}})],
['teach',"Finn! What's nine times *nine?*",.12,[],k({g:1,teach:{...O,f:'happy',pose:'point'},cam:C.cl(0,0,37)})],
['slow',"*Math.*",.35,[['laugh',-.05]],k({g:1,b:{finn:20},finn:{...O,f:'flat',pose:'idle'},cam:C.cl(0,0,36)})],
['skye',"Do you like my new *haircut?*",.12,[],c({g:1,b:{skye:88},skye:{...O,f:'happy',pose:'hips'},cam:C.cl(0,0,37)})],
['slow',"*Hair.*",.35,[['laugh',-.05]],c({g:1,b:{finn:20},finn:{...O,f:'flat',pose:'idle'},cam:C.cl(0,0,35)})],
['fvo',"It was *perfect.* I was still at twenty percent at the end of the day!",.15,[['ding',.5]],c({g:1,b:{finn:20},finn:{...O,f:'flat',pose:'hips'},cam:{...C.full,zoom:.08}})],
['dave',"Finn? I have to tell you something. I'm *moving.*",.5,[],c({soft:1,quiet:1,g:1,b:{finn:20,dave:41},finn:{...A,f:'flat',pose:'idle'},dave:{...B,f:'sad',pose:'shy'},cam:{...C.two,zoom:.12}})],
['slow',"*Okay.*",.55,[],c({soft:1,quiet:1,g:1,b:{finn:20},finn:{...O,f:'flat',pose:'idle'},cam:{...C.cl(0,0,36),zoom:.06}})],
['dave',"That's it? Just... *okay?*",.5,[],c({soft:1,quiet:1,g:1,b:{dave:39},dave:{...O,f:'sad',pose:'idle'},cam:{...C.cl(0,0,36),zoom:.1}})],
['fvo',"I had so much to say. But I was saving my *battery.*",.3,[],c({soft:1,quiet:1,g:1,away:1,b:{finn:20},finn:{...O,x:-1.7,z:2.4,ry:.5,f:'sad',pose:'idle'},dave:{...O,x:1.3,z:-2,ry:Math.PI,f:'sad',pose:'slump0'},cam:{...C.two,zoom:.06}})],
['fvo',"Saving it for *what?*",.35,[],c({soft:1,quiet:1,g:1,b:{finn:20},finn:{...O,f:'sad',pose:'idle'},cam:{...C.cl(0,0,38),zoom:.16}})],
['finn',"Low power mode, *off!*",.2,[['pop',.75],['riser',.1],['sparkle',.9]],c({sw:-.85,g:[1,0,.85,.25],b:{finn:20},finn:{...O,f:'angry',pose:'cheer'},lines:1,cam:{...C.cl(0,0,38),shake:.12}})],
['finn',"Wait! *WAIT!*",.35,[['whoosh',0],['alarm',.5]],c({run:1,b:{finn:[20,5,.1,1.2]},finn:{...O,z:-6,f:'shock',pose:'idle'},cam:C.full})],
['finn',"You're my best *friend!* And I'm going to miss you every single *day!*",.4,[['blip',.8],['blip',1.6],['blip',2.4]],c({soft:1,b:{finn:[5,1,.6,2.2],dave:39},finn:{...A,f:'sad',pose:'talk'},dave:{...B,f:'shock',pose:'idle'},cam:{...C.two,zoom:.1}})],
['slow',"Worth... *it.*",.9,[['powerdown',-.15],['thud',.4]],c({quiet:1,b:{finn:[1,0,'e',.05]},fall:.05,finn:{...O,f:'smile',pose:'idle'},cam:{...C.full,zoom:.08}})],
['dave',"Finn? *FINN!*",.12,[],c({quiet:1,down:1,b:{finn:0,dave:39},finn:{...O,x:-1.4,f:'off',pose:'idle'},dave:{...O,x:1.6,ry:-.6,f:'panic',pose:'up'},cam:C.lo})],
['',"",1.9,[['quack',.15],['clang',.55],['riser',.6],['ding',1.6]],c({quiet:1,down:1,gs:1,b:{finn:[0,100,.65,.9]},finn:{...O,x:-1.4,f:'off',pose:'idle'},cam:{...C.lo,zoom:.1}})],
['finn',"I feel *AMAZING!*",.25,[['sparkle',0],['boing',.1]],c({b:{finn:100},pow:1,finn:{...O,f:'happy',pose:'cheer'},lines:1,cam:C.full})],
['dave',"Finn, I'm only moving across the *street.*",.4,[['womp',-.1]],c({quiet:1,b:{dave:37},dave:{...O,f:'flat',pose:'point'},cam:C.cl(0,0,36)})],
['slow',"*Okay.*",.8,[['honk',.05],['laugh',.2]],c({quiet:1,sw:.02,g:[0,1,.05,.15],gs:2,b:{finn:100},finn:{...O,x:-1.3,f:'flat',pose:'idle'},cam:C.two})],
]}};
