const off={vis:0};
export const cast15={beat:{hno:['am_eric',1.22,1.08],ed:['am_eric',1.22,1.0],wren:['af_heart',1.14,.96],bo:['am_michael',1.2,1.04],gus:['am_onyx',1.14,.98],teach:['bf_emma',1.0,1.06]}};
export const music15={beat:{key:3,bpm:104}};
const O={vis:1,x:0,z:0,y:0,ry:0,hy:0,look:0},L=(x,ry)=>({vis:1,x,z:0,y:0,ry,hy:0,look:ry>0?1:-1});
export const script15={beat:C=>{const c=q=>({set:'hall',ed:off,wren:off,bo:off,gus:off,teach:off,...q}),k=q=>({...c(q),set:'class'}),s=q=>({...c(q),set:'stage'}),A=L(-1.9,.4),B=L(1.9,-.4);
return [
['hno',"At my school, everyone can hear your *heartbeat.*",.12,[['whoosh',0]],c({hb:[92,92,.8],ed:{...O,f:'panic',pose:'heart'},cam:{...C.cl(0,0,39),zoom:.08,punch:0}})],
['teach',"Who ate my *sandwich?*",.15,[],k({teach:{...O,f:'angry',pose:'hips'},cam:C.cl(0)})],
['gus',"Not *me.*",1.0,[['laugh',.45]],k({quiet:1,hb:[150,215],h:{bo:78,gus:'hb'},bo:{...A,f:'flat',pose:'idle'},gus:{...B,f:'panic',pose:'shy'},em:[['sweat','gus']],cam:{...C.two,zoom:.1}})],
['bo',"I do *not* have a crush on Ruby.",.7,[['laugh',.1]],c({hb:[110,190],bo:{...O,f:'flat',pose:'cross',blush:1},em:[['hearts','bo']],cam:C.cl(0,0,38)})],
['hno',"But mine was always the *loudest.*",.25,[],c({quiet:1,hb:[158,164,1.15],ed:{...O,f:'panic',pose:'hide'},cam:{...C.cl(0,0,37),zoom:.12}})],
['bo',"Uh oh. Here comes the *drum.*",.3,[['laugh',-.1]],c({quiet:1,hb:[165,170,.8],h:{ed:'hb',bo:80},bo:{...B,f:'smug',pose:'point'},ed:{...A,f:'sad',pose:'slump0'},cam:C.two})],
['hno',"I get nervous. About *everything.*",.25,[],c({soft:1,quiet:1,hb:[168,160,.8],ed:{...O,f:'sad',pose:'shy'},cam:{...C.cl(0,0,36),zoom:.1}})],
['hno',"Then Wren sat *next* to me.",.2,[['sparkle',-.2]],k({soft:1,quiet:1,hb:[140,120,.7],h:{ed:'hb',wren:72},ed:{...A,f:'shock',pose:'idle'},wren:{...B,f:'smile',pose:'wave'},cam:C.two})],
['hno',"And our hearts *matched.* Beat for beat.",.55,[],k({soft:1,quiet:1,hb:[84,84,1.1],h:{ed:'hb',wren:'hb'},mt:1,ed:{...A,f:'shock',pose:'heart'},wren:{...B,f:'smile',pose:'idle'},cam:{...C.two,zoom:.1}})],
['bo',"Ooooh! You two are in *LOVE!*",.1,[['ooh',-.3]],k({bo:{...O,f:'happy',pose:'up'},em:[['hearts','bo']],lines:1,cam:C.cl(0,0,39)})],
['ed',"We are *NOT!*",.35,[['laugh',-.1]],k({hb:[170,200,1],ed:{...O,f:'panic',pose:'up',blush:1},cam:{...C.cl(0,0,38),shake:.1}})],
['hno',"But it kept happening. In math. At lunch. Every single *day.*",.25,[],c({soft:1,quiet:1,hb:[80,80,.8],h:{ed:'hb',wren:'hb'},mt:1,ed:{...A,f:'smile',pose:'shy'},wren:{...B,f:'smile',pose:'idle'},cam:{...C.two,zoom:.08}})],
['hno',"Then I had to give a *speech.* In front of the whole school.",.25,[['whoosh',0],['riser',.8]],s({quiet:1,wp:1,hb:[130,180,1],ed:{...O,f:'panic',pose:'idle'},mic:1,cam:{...C.stg,zoom:.12}})],
['ed',"H, hi. My name. Is. Um...",.55,[],s({quiet:1,hb:[185,205,1.25],mic:1,ed:{...O,f:'panic',pose:'hide'},em:[['sweat','ed']],cam:{...C.cl(0,0,36),zoom:.12,shake:.04}})],
['hno',"I couldn't *breathe.*",.4,[],s({quiet:1,hb:[210,214,1.35],mic:1,dk:1,ed:{...O,f:'panic',pose:'hide'},cam:{...C.cl(0,0,33),zoom:.12,shake:.06}})],
['hno',"And then, I heard *hers.*",1.3,[],s({soft:1,quiet:1,hb:[58,58,1.3],cr:1,wren:{...O,z:1.2,f:'smile',pose:'heart'},cam:{...C.wr,zoom:.14}})],
['wren',"Breathe *in...* and *out.*",.6,[],s({soft:1,quiet:1,hb:[58,58,1],cr:1,br:1,wren:{...O,z:1.2,f:'love',pose:'heart'},cam:{...C.wc,zoom:.08}})],
['hno',"And mine slowed *down.*",1.1,[],s({soft:1,quiet:1,hb:[150,60,1.2],mic:1,br:1,ed:{...O,f:'smile',pose:'heart'},cam:{...C.cl(0,0,37),zoom:.1}})],
['ed',"How come our hearts always *match?*",.25,[],s({soft:1,quiet:1,hb:[62,62,.7],mic:1,ed:{...O,f:'sad',pose:'shy'},cam:C.cl(0,0,37)})],
['wren',"They *don't.* Yours is always fast.",.25,[],s({soft:1,quiet:1,hb:[60,60,.7],cr:1,wren:{...O,z:1.2,f:'smile',pose:'shy'},cam:C.wc})],
['wren',"So I sit close, and breathe slow, until yours copies *mine.*",.6,[['aww',-.1]],s({soft:1,quiet:1,hb:[60,60,.8],cr:1,wren:{...O,z:1.2,f:'love',pose:'heart'},cam:{...C.wc,zoom:.14}})],
['ed',"You did that *every* day?",.25,[],s({soft:1,quiet:1,hb:[66,66,.7],mic:1,ed:{...O,f:'shock',pose:'idle'},cam:{...C.cl(0,0,36),zoom:.1}})],
['wren',"Somebody did it for *me* once.",.45,[],s({soft:1,quiet:1,hb:[60,60,.7],cr:1,wren:{...O,z:1.2,f:'love',pose:'idle'},cam:{...C.wc,zoom:.1}})],
['hno',"Then Bo put his hand on his heart. And then, the whole *room.*",.9,[],s({soft:1,quiet:1,hb:[60,60,1.4],cr:2,h:{wren:'hb',bo:'hb',gus:'hb'},wren:{...O,z:1.2,f:'love',pose:'heart'},bo:{...O,x:-2.3,z:1.2,f:'smile',pose:'heart'},gus:{...O,x:2.3,z:1.2,f:'smile',pose:'heart'},cam:{...C.wr,zoom:.08}})],
['ed',"My name is *Eddie.* I'm still nervous. But I'm not *alone.*",.35,[],s({soft:1,quiet:1,hb:[62,62,.9],mic:1,ed:{...O,f:'happy',pose:'hips'},cam:{...C.cl(0,0,37),zoom:.12}})],
['',"",1.2,[['clap',0]],s({soft:1,cr:2,quiet:1,wren:{...O,z:1.2,f:'happy',pose:'cheer'},bo:{...O,x:-2.3,z:1.2,f:'happy',pose:'cheer'},gus:{...O,x:2.3,z:1.2,f:'happy',pose:'cheer'},cam:C.wr})],
['teach',"Wait. So who *DID* eat my sandwich?",.15,[['whoosh',0]],k({wp:1,teach:{...O,f:'angry',pose:'think'},cam:C.cl(0)})],
['',"",1.8,[['quack',.75],['laugh',.95]],k({quiet:1,hb:[330,480,1],gs:1,cam:{...C.gs,zoom:.1}})],
]}};
