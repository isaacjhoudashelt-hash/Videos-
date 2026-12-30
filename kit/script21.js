const off={vis:0};
export const cast21={
frog:{gvo:['am_liam',1.18,1.12],gil:['am_liam',1.18,1.04],cole:['am_eric',1.14,1.02],teach:['bf_emma',.96,1.04],frog:['bf_emma',.9,.95]},
arms:{avo:['am_puck',1.18,1.12],abe:['am_puck',1.18,1.06],bo:['af_nova',1.36,1.0],ivy:['af_bella',1.12,1.08],coach:['am_onyx',1.02,1.1],teach:['bf_emma',1.0,1.1]}};
export const music21={frog:{key:3,bpm:116},arms:{key:5,bpm:118}};
const O={vis:1,x:0,z:0,y:0,ry:0,hy:0,look:0},L=(x,ry)=>({vis:1,x,z:0,y:0,ry,hy:0,look:ry>0?1:-1}),A=L(-1.9,.4),B=L(1.9,-.4);
export const script21={
frog:C=>{const c=q=>({set:'hall',gil:off,cole:off,teach:off,...q}),k=q=>({...c(q),set:'class'});return [
['gvo',"When you get jealous, you turn *green.*",.08,[['whoosh',0],['riser',.5]],c({j:{gil:[10,70,.35,1.5]},gil:{...O,f:'panic',pose:'shock'},cam:{...C.cl(0,.1,38),zoom:.08,punch:0}})],
['gvo',"And at a hundred percent, you turn into a *frog.*",.1,[['alarm',.5]],c({j:{gil:[70,95,.2,1.4]},gil:{...O,f:'shock',pose:'up'},lines:1,cam:{...C.cl(0,.1,38),shake:.1}})],
['teach',"Ooh! Is that a new *car?*",.75,[['pop',-.05],['whoosh',.02]],k({j:{teach:[80,100,'e',.12]},pf:['teach','e'],teach:{...O,f:'love',pose:'point'},cam:C.full})],
['frog',"*Ribbit.*",.45,[['laugh',-.05]],k({fr:1,cam:C.fr})],
['gvo',"I was at forty. Then my best friend got new *shoes.*",.15,[['sparkle',1.5]],c({sh:1,cole:{...O,f:'happy',pose:'hips'},cam:{...C.full,zoom:.08}})],
['gil',"Wow. I am so *happy* for you.",.35,[['riser',.3],['laugh',-.1]],c({j:{gil:[40,65,.3,1.3]},gil:{...O,f:'flat',pose:'cross'},cam:C.cl(0,.1,37)})],
['cole',"And I got a *goose!*",.45,[['quack',-.05]],c({gs:1,cole:{...A,f:'happy',pose:'point'},cam:C.two})],
['gil',"I *always* wanted a goose!",.25,[['alarm',-.3]],c({j:{gil:[65,90,.2,.9]},gil:{...O,f:'angry',pose:'up',shake:1},cam:{...C.cl(0,.1,37),shake:.12}})],
['',"",1.25,[['whoosh',.4],['pop',.62],['boing',.7]],c({quiet:1,fly:1,j:{gil:90},gil:{...O,f:'flat',pose:'idle'},cam:C.cl(0,.1,38)})],
['gil',"Did I just eat a *bug?*",.35,[['laugh',-.1]],c({j:{gil:92},gil:{...O,f:'panic',pose:'shy'},cam:C.cl(0,.1,37)})],
['gvo',"And then he won the big *trophy.*",.25,[['ding',1.2],['alarm',-.2]],k({tr:1,j:{gil:[92,99,.8,.8]},cole:{...B,f:'happy',pose:'carry'},gil:{...A,f:'panic',pose:'hide',shake:1},cam:C.two})],
['cole',"Wait. I didn't win this *alone.*",.2,[],k({soft:1,quiet:1,tr:1,cole:{...O,f:'smile',pose:'carry'},cam:{...C.tc,zoom:.06}})],
['cole',"Gil practiced with me every single *day.*",.25,[],k({soft:1,quiet:1,j:{gil:99},gil:{...O,f:'sad',pose:'idle'},cam:{...C.cl(0,.1,37),zoom:.1}})],
['cole',"So half of it is *his.*",1.1,[['clang',.95],['aww',-.05]],k({soft:1,quiet:1,tr:2,j:{gil:99},cole:{...B,f:'love',pose:'carry'},gil:{...A,f:'shock',pose:'carry'},cam:{...C.two,zoom:.1}})],
['gvo',"I was so busy counting his *stuff,* I forgot I was his best *friend.*",.5,[['shrink',.6],['ding',-.1]],k({soft:1,quiet:1,tr:3,j:{gil:[99,0,.5,2.4]},cole:{...B,f:'happy',pose:'carry'},gil:{...A,f:'love',pose:'carry'},cam:{...C.two,zoom:.12}})],
['gvo',"But nobody gave the goose a *piece.*",.1,[['riser',.3]],k({gs:2,j:{goose:[60,99,.2,1.6]},cam:{...C.gs,zoom:.08}})],
['',"",1.25,[['pop',.1],['quack',.5],['laugh',.65]],k({quiet:1,gs:3,j:{goose:100},cam:C.gs})],
]},
arms:C=>{const c=q=>({set:'hall',abe:off,bo:off,ivy:off,coach:off,teach:off,...q}),k=q=>({...c(q),set:'class'});return [
['avo',"Every time you say yes, you grow another *arm.*",.08,[['whoosh',0],['pop',.45],['pop',1.1]],c({n:[2,3,4,.45,1.1],abe:{...O,f:'shock',pose:'idle'},cam:{...C.md,zoom:.06,punch:0}})],
['ivy',"Sam! Can you hold my *books?*",.05,[],c({ivy:{...O,f:'happy',pose:'wave'},cam:C.cl(0,0,38)})],
['abe',"*Yes!*",.3,[['pop',.1],['pop',.25]],c({n:[4,5,6,.1,.25],abe:{...O,f:'happy',pose:'hips'},cam:C.md})],
['coach',"Can you paint the whole *gym?*",.05,[],c({coach:{...O,f:'smile',pose:'point'},cam:C.cl(0,0,38)})],
['abe',"*Yes!*",.3,[['pop',.1],['pop',.25]],c({n:[6,7,8,.1,.25],abe:{...O,f:'happy',pose:'hips'},cam:C.fu})],
['bo',"Hey, can you tie my *shoe?*",.1,[],c({bo:{...O,f:'smile',pose:'shy'},cam:C.kid})],
['abe',"In a *minute,* okay!",.15,[],c({n:8,abe:{...O,f:'smile',pose:'hips'},cam:C.fu})],
['teach',"Can you teach my *class?*",.05,[],k({teach:{...O,f:'flat',pose:'hips'},cam:C.cl(0,0,37)})],
['abe',"*Yes!*",.35,[['pop',.1],['pop',.25],['laugh',.2]],k({n:[8,9,10,.1,.25],abe:{...O,f:'panic',pose:'hips'},cam:C.fu})],
['avo',"Even the *goose* said yes once.",.8,[['quack',-.05],['laugh',.2]],c({gs:1,cam:{...C.gs,zoom:.06}})],
['bo',"What about my *shoe?*",.1,[],c({bo:{...O,f:'sad',pose:'shy'},cam:C.kid})],
['abe',"One more *minute!*",.2,[['pop',.2],['pop',.4],['alarm',.6]],c({n:[10,11,12,.2,.4],abe:{...O,f:'panic',pose:'hips',shake:1},lines:1,cam:{...C.fu,shake:.12}})],
['',"",1.0,[['whoosh',.1],['thud',.45]],c({quiet:1,trip:1,bo:{...O,f:'shock',pose:'up'},cam:{...C.kf,shake:.2,shakeAt:.45}})],
['bo',"It's okay. I know you're *busy.*",.4,[],c({soft:1,quiet:1,sit:1,bo:{...O,f:'sad',pose:'slump0'},cam:{...C.ks,zoom:.08}})],
['avo',"I had twelve arms. And not one of them was *free.*",.85,[],c({soft:1,quiet:1,n:12,abe:{...O,f:'sad',pose:'idle'},cam:{...C.fu,zoom:.1}})],
['ivy',"Sam! Can you *also...*",.05,[],c({quiet:1,ivy:{...O,f:'happy',pose:'wave'},cam:C.cl(0,0,37)})],
['abe',"No. I *can't.*",1.4,[['pop',.85],['pop',.95],['pop',1.05],['pop',1.15],['thud',1.45],['clang',1.6]],c({quiet:1,n:12,drop:.85,abe:{...O,f:'angry',pose:'idle'},cam:C.fu})],
['abe',"I only need *two.*",.7,[['aww',-.1]],c({soft:1,quiet:1,tie:1,abe:{...O,x:-1.6,ry:.85,f:'love',pose:'give'},bo:{...O,x:1.35,ry:-.45,f:'love',pose:'idle'},cam:{...C.tie,zoom:.1}})],
['bo',"Can you tie the *other* one?",.1,[],c({soft:1,tie:2,bo:{...O,f:'happy',pose:'shy'},cam:C.kid})],
['abe',"*Yes.*",1.3,[['pop',.35],['laugh',.45]],c({tie:2,n:[2,2,3,.1,.35],up:1,abe:{...A,f:'happy',pose:'idle'},bo:{...O,x:1.6,ry:-.4,f:'happy',pose:'cheer'},cam:C.two})],
]}};
