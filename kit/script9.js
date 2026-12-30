const off={vis:0};
export const cast9={song:{vo:['am_liam',1.1,1.12],leo:['am_liam',1.1,1.0],rich:['bm_fable',.98,1.05],ruby:['af_heart',1.08,1.0],teach:['bf_emma',1.0,1.15],bank:['bm_lewis',.9,1.12]}};
export const music9={song:{key:0,bpm:112}};
const RB=92;
export const script9={song:C=>{const O={vis:1,x:0,z:0,y:0,ry:0,hy:0,look:0},A={vis:1,x:-1.9,z:0,y:0,ry:.4,hy:0,look:1},B={vis:1,x:1.9,z:0,y:0,ry:-.4,hy:0,look:-1},N={leo:off,rich:off,ruby:off,teach:off,bank:off},F=1;
return [
['vo',"Every word costs a dollar. I have *one* left.",.15,[['whoosh',0]],{...N,leo:{...O,f:'sad',pose:'slump0'},cam:{...C.cl(0,0,38),zoom:.08,punch:0}}],
['vo',"Then I stubbed my *toe.*",.1,[['thud',-.15]],{leo:{...O,f:'smile',pose:'idle'},desk:1,cam:C.full}],
['leo',"*Owwwww!*",.35,[],{free:F,desk:1,leo:{...O,f:'shock',pose:'up'},em:[['notes','leo']],lines:1,cam:{...C.cl(0,.2,39),shake:.1},sing:{bpm:112,b:[4],n:[[60,64,67,72,71,72]],say:['Oww'],ref:60,ch:[60,60],echo:1}}],
['vo',"Wait. I still have my *dollar?*",.3,[['ding',-.35]],{quiet:1,leo:{...O,f:'shock',pose:'idle',hy:0},cam:{...C.cl(0,0,36),zoom:.1}}],
['leo',"Good *morning!*",.2,[],{free:F,leo:{...O,f:'smile',pose:'wave'},em:[['notes','leo']],cam:C.cl(0,0,38),sing:{bpm:112,b:[1,3],n:[[62],[67,71]],ref:64,ch:[55,55],echo:1}}],
['vo',"Singing is *free?!*",.2,[['sparkle',-.3]],{leo:{...O,f:'happy',pose:'cheer'},lines:1,cam:C.cl(0,.1,40)}],
['leo',"Pickles! Elbows! *Refrigerator!*",.2,[],{free:F,leo:{...O,f:'happy',pose:'up'},em:[['notes','leo']],cam:C.full,sing:{bpm:120,b:[2,2,4],n:[[60,64],[62,65],[67,65,64,62,60]],ref:62,ch:[60,53,55,60],dr:1}}],
['leo',"May I please go to the *bathroom?*",.2,[],{...N,free:F,leo:{...A,f:'love',pose:'heart'},teach:{...B,f:'shock',pose:'idle'},em:[['notes','leo']],cam:C.two,sing:{bpm:120,b:[.5,.5,1,.5,.5,1,4],n:[[60],[62],[64],[65],[64],[62],[67,72]],ref:62,ch:[60,57,55,60],echo:1}}],
['teach',"That was *beautiful.*",.2,[],{...N,quiet:1,teach:{...O,f:'love',pose:'heart'},em:[['hearts','teach']],cam:C.cl(0)}],
['teach',"*No.*",.25,[['womp',.1],['laugh',.2]],{teach:{...O,f:'flat',pose:'cross'},cam:C.cl(0,0,30)}],
['ruby',"Leo, your shoe is *untied!*",.15,[],{...N,free:F,ruby:{...B,f:'happy',pose:'point'},leo:{...A,f:'love',pose:'idle'},em:[['notes','ruby']],cam:C.two,sing:{bpm:120,b:[1.5,.5,1,1,4],n:[[67,64],[64],[69],[67],[65,72]],say:['Leo','your','shoe','is','untied'],ref:67,ch:[60,53,55,60],echo:1}}],
['vo',"That's the most romantic thing she's ever *said.*",.2,[['aww',-.6]],{leo:{...A,f:'love',pose:'heart',blush:1},ruby:{...B,f:'smile',pose:'idle'},em:[['hearts','leo']],cam:{...C.cl(-1.9,0,36)}}],
['vo',"Even *Sterling* joined in.",.15,[['riser',.1]],{...N,rich:{...O,f:'smug',pose:'hips'},cam:{...C.cl(0,.2,42),zoom:.1}}],
['rich',"I want a *sandwich!*",.35,[['clang',-1.0]],{free:F,cr:.62,rich:{...O,f:'love',pose:'cheer',shake:1},em:[['notes','rich']],lines:1,cam:{...C.cl(0,.4,44),shake:.12},sing:{bpm:92,b:[.5,1,.5,5],n:[[53],[57],[55],[60,65]],say:['I','want','uh','sandwich'],ref:57,ch:[53,53,48,53],echo:1}}],
['vo',"He got a *sandwich.*",.25,[['pop',-.4]],{sw:1,rich:{...O,f:'happy',pose:'give'},cam:C.cl(0,.2,42)}],
['vo',"Then *he* showed up.",.15,[['thud',-.2],['ooh',-.1]],{...N,quiet:1,bank:{...O,f:'angry',pose:'hips'},cam:{...C.full,zoom:.16}}],
['bank',"I own the Word *Bank!* Nobody has bought a word in *three* days!",.15,[],{bank:{...O,f:'angry',pose:'point'},em:[['anger','bank']],cam:C.cl(0,0,36)}],
['bank',"New *rule!* Singing costs *five* dollars!",.35,[['thud',.05],['ooh',-.2]],{bank:{...O,f:'smug',pose:'up'},rule:'SINGING: $5',cam:C.cl(0,0,38)}],
['vo',"But he never said anything about *rapping.*",.15,[['riser',.6]],{...N,quiet:1,leo:{...O,f:'smug',pose:'cross'},cam:{...C.cl(0,0,38),zoom:.16}}],
['leo',"Yo, my name is Leo and I got one *dollar,*",0,[],{free:F,shades:1,disco:1,leo:{...O,f:'smug',pose:'point'},cam:C.full,sing:{bpm:RB,rap:1,ck:[["Yo,", 0.5], ["my name is Leo", 1.25], ["and I got one", 1.0], ["dollar,", 1.25]]}}],
['leo',"You can charge me when I sing, or charge me when I *holler,*",0,[],{free:F,shades:1,disco:1,leo:{...O,f:'happy',pose:'up'},cam:C.cl(0,0,38),sing:{bpm:RB,rap:1,ck:[["You can charge me", 0.85], ["when I sing,", 0.95], ["or charge me", 0.7], ["when I holler,", 1.5]]}}],
['leo',"But a rap is not a song, so I don't pay a *thing,*",0,[],{free:F,shades:1,disco:1,...N,leo:{...A,f:'smug',pose:'hips'},ruby:{...B,f:'happy',pose:'cheer'},cam:C.two,sing:{bpm:RB,rap:1,ck:[["But a rap", 0.8], ["is not a song,", 1.1], ["so I don't pay", 0.9], ["a thing,", 1.2]]}}],
['leo',"And your mustache looks like a chicken *wing!*",.3,[['laugh',-.1]],{...N,free:F,shades:1,disco:1,leo:{...O,f:'happy',pose:'point'},lines:1,cam:{...C.cl(0,0,40),shake:.1},sing:{bpm:RB,rap:1,ck:[["And your mustache", 1.0], ["looks like a", 0.75], ["chicken", 0.75], ["wing!", 1.5]]}}],
['bank',"No *rapping!* No *humming!* No whistling! No...",.2,[['thud',0],['powerdown',-.25]],{...N,bank:{...O,f:'angry',pose:'up',shake:1},em:[['anger','bank']],cam:{...C.cl(0,.1,40),shake:.12}}],
['',"",1.3,[],{quiet:1,mute:1,bank:{...O,f:'panic',pose:'shock'},em:[['?','bank']],cam:{...C.cl(0,.1,37),zoom:.1}}],
['vo',"He ran out of *words.*",.35,[['womp',-.1],['laugh',.5]],{quiet:1,bank:{...O,f:'sad',pose:'slump0'},cam:C.cl(0,.1,39)}],
['bank',"Can I borrow a *dollar?*",.25,[],{sng:1,bank:{...A,x:-2.0,f:'sad',pose:'shy'},leo:{...B,f:'flat',pose:'cross'},em:[['notes','bank']],cam:C.two,sing:{bpm:88,b:[.5,.5,1,.5,2.5],n:[[49],[51],[53,54],[53],[51,49]],say:['can','eye','borrow','a','dollar'],ref:51,ch:[49,54,49],echo:1}}],
['vo',"I had one dollar. One *word.*",.3,[],{...N,quiet:1,leo:{...O,f:'smug',pose:'think'},cam:{...C.cl(0,0,36),zoom:.12}}],
['leo',"*No.*",.45,[['thud',.05],['laugh',.35]],{leo:{...O,f:'flat',pose:'hips'},cam:C.cl(0,0,29)}],
['vo',"Best dollar I ever *spent.*",.2,[['sparkle',0]],{...N,leo:{...A,f:'happy',pose:'cheer'},ruby:{...B,f:'love',pose:'heart'},em:[['hearts','ruby']],cam:C.two}],
['rich',"*Sandwich!*",.45,[['clang',-.9]],{...N,free:F,cr:.5,sw:1,rich:{...O,f:'love',pose:'cheer',shake:1},em:[['notes','rich']],lines:1,cam:{...C.cl(0,.4,44),shake:.16},sing:{bpm:92,b:[4],n:[[60,65]],ref:58,ch:[53,53],echo:1}}],
]}};
