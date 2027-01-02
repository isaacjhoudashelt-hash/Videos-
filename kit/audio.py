import os
import numpy as np,json,subprocess,soundfile as sf
from kokoro_onnx import Kokoro
import sing as SG
import sys;S=json.load(open('build/script.json'));V={k:v for k,v in S.items() if len(sys.argv)<2 or k in sys.argv[1:]}
R=48000;rng=np.random.default_rng(3)
K=Kokoro('voice/kokoro-v1.0.onnx','voice/voices-v1.0.bin')
T=lambda d:np.arange(int(d*R))/R
def lp(x,a):
    from scipy.signal import lfilter
    return lfilter([a],[1,a-1],x)
def nb(f0,f1,d,vib=0):
    t=T(d);f=np.linspace(f0,f1,len(t))*(1+vib*np.sin(40*t));return 2*np.pi*np.cumsum(f)/R,t
def bird(f0,f1,d,h):
    p,t=nb(f0,f1,d,.02);s=sum(np.sin(p*k)*np.exp(-((k*f0-h)/600)**2) for k in range(1,16))
    return s*np.minimum(1,t/.015)*np.minimum(1,(d-t)/.06)*.35
CR={}
def crowd(n):
    if n in CR:return CR[n]
    tx={'laugh':'Ha ha ha ha ha!','ooh':'Ooooooh!','aww':'Awwwww.'}[n];vs=['af_bella','am_puck','af_sky','am_eric','af_nova','am_liam','af_jessica']
    o=np.zeros(int(2.6*R))
    for i,v in enumerate(vs):
        p=1.12+.06*(i%5);a,sr=K.create(tx,voice=v,speed=.9+.05*(i%3),lang='en-us');ix=np.where(np.abs(a)>.012)[0];a=a[ix[0]:ix[-1]]
        m=int(len(a)*R/sr/p);a=np.interp(np.linspace(0,len(a)-1,m),np.arange(len(a)),a);a=a/np.sqrt(np.mean(a**2))*.05;k=int((.02+.035*i)*R);a=a[:len(o)-k];o[k:k+len(a)]+=a
    e=o.copy()
    for d,g in((.031,.35),(.057,.25),(.089,.18)):k=int(d*R);e[k:]+=o[:-k]*g
    f=int(.25*R);e[-f:]*=np.linspace(1,0,f);CR[n]=e*2.0;return CR[n]
def sfx(n):
    if n in('laugh','ooh','aww'):return crowd(n)
    if n=='clap':
        o=np.zeros(int(1.7*R))
        for k in range(90):
            a=int(rng.uniform(0,1.45)*R);t=T(.04);c=lp(rng.normal(size=len(t)),.55)*np.exp(-t*120)*rng.uniform(.1,.35);o[a:a+len(c)]+=c
        return o*np.minimum(1,T(1.7)/.1)[:len(o)]*np.linspace(1,.2,len(o))
    if n=='bub':
        o=np.zeros(int(.5*R))
        for i in range(5):
            p,t=nb(260+90*i,620+110*i,.07);a=int(i*.075*R);o[a:a+len(t)]+=np.sin(p)*np.exp(-t*30)*.35
        return o
    if n=='alarm':
        t=T(.5);return np.sign(np.sin(2*np.pi*np.where(t<.25,960,760)*t))*.07*np.minimum(1,(.5-t)/.03)
    if n=='whoosh':
        t=T(.4);return lp(rng.normal(size=len(t)),.12)*np.sin(np.pi*t/.4)**2*.9
    if n=='pop':
        p,t=nb(350,1100,.09);return np.sin(p)*np.exp(-t*25)*.5
    if n=='thud':
        p,t=nb(130,38,.4);return np.sin(p)*np.exp(-t*9)*.9+lp(rng.normal(size=len(t)),.2)*np.exp(-t*40)*.6
    if n=='coin':
        t=T(.45);return (np.where(t<.07,np.sin(2*np.pi*988*t),np.sin(2*np.pi*1319*t))*np.exp(-t*8))*.28
    if n=='ding':
        t=T(.9);return sum(np.sin(2*np.pi*f*t)*a for f,a in((1568,.3),(3136,.1),(4704,.05)))*np.exp(-t*5)
    if n=='sparkle':
        o=np.zeros(int(.9*R))
        for i,f in enumerate((1047,1319,1568,2093,2637)):
            t=T(.5);a=int(i*.065*R);o[a:a+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*9)*.14
        return o
    if n=='womp':
        o=[]
        for f0,f1,d in((311,300,.22),(277,266,.22),(247,196,.55)):
            p,t=nb(f0,f1,d,.01);o.append(sum(np.sin(p*k)/k for k in range(1,7))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)*.2)
        return np.concatenate(o)
    if n=='riser':
        p,t=nb(180,900,1.2);return np.sin(p)*(t/1.2)**2*.2
    if n=='clang':
        t=T(.9);return sum(np.sin(2*np.pi*f*t)*g for f,g in((523,.3),(1247,.25),(1893,.2),(2811,.12)))*np.exp(-t*6)*.8+lp(rng.normal(size=len(t)),.5)*np.exp(-t*45)*.6
    if n=='sizzle':
        t=T(1.3);return (rng.normal(size=len(t))-lp(rng.normal(size=len(t)),.3))*np.minimum(1,t/.1)*np.exp(-t*2)*.09
    if n=='float':
        t=T(.75);return np.sin(2*np.pi*np.cumsum(260+620*(t/.75)**1.3+22*np.sin(2*np.pi*9*t))/R)*np.minimum(1,t/.04)*np.minimum(1,(.75-t)/.2)*.32
    if n=='blip':
        t=T(.26);return np.where(t<.11,np.sin(2*np.pi*880*t),np.sin(2*np.pi*587*t))*np.minimum(1,(.26-t)/.06)*.3
    if n in('shrink','grow'):
        d=.5;t=T(d);a0,b0=(1250,260) if n=='shrink' else (240,1100);p=2*np.pi*np.cumsum(a0*(b0/a0)**(t/d)*(1+.05*np.sin(2*np.pi*16*t)))/R;return (np.sin(p)+.3*np.sin(2*p))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.12)*.32
    if n=='rewind':
        d=.8;t=T(d);p=2*np.pi*np.cumsum(500+500*np.abs(np.sin(2*np.pi*7*t))+400*t)/R;return (np.sin(p)*.16+lp(rng.normal(size=len(t)),.35)*.35*(.5+.5*np.sign(np.sin(2*np.pi*22*t))))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.08)*.8
    if n=='fire':
        t=T(1.4);q=lp(rng.normal(size=len(t)),.09)*2.6+lp(rng.normal(size=len(t)),.5)*.25;return q*np.minimum(1,t/.08)*np.minimum(1,(1.4-t)/.4)*(.8+.2*np.sin(2*np.pi*11*t))*.75
    if n=='splash':
        t=T(.7);return lp(rng.normal(size=len(t)),.25)*np.minimum(1,t/.02)*np.exp(-t*6)*1.1+np.sin(2*np.pi*np.cumsum(300-250*t/.7)/R)*np.exp(-t*8)*.3
    if n=='bark':
        p,t=nb(420,190,.16);s=sum(np.sin(p*k)*np.exp(-((k*300-900)/700)**2) for k in range(1,12))+lp(rng.normal(size=len(t)),.4)*.5;return s*np.minimum(1,t/.008)*np.exp(-t*12)*.55
    if n=='powerdown':
        p,t=nb(520,60,1.1);return sum(np.sin(p*k)/k for k in(1,2,3))*np.minimum(1,(1.1-t)/.2)*.2
    if n=='hum':
        t=T(1.6);return (np.sign(np.sin(2*np.pi*95*t))*.12+lp(rng.normal(size=len(t)),.15)*.35)*np.minimum(1,t/.2)*np.minimum(1,(1.6-t)/.3)*.6
    if n=='hic': # a hiccup: quick rising squeak that stops dead
        p,t=nb(300,820,.13);a=sum(np.sin(p*k)*np.exp(-((k*480-1100)/800)**2) for k in range(1,9))*np.minimum(1,t/.006)*np.minimum(1,(.13-t)/.008);b,u=nb(240,150,.07);return np.concatenate([a*.75,np.sin(b)*np.exp(-u*40)*.4])
    if n=='rain': # steady downpour, about 3 seconds
        t=T(3.1);z=rng.normal(size=len(t));return (lp(z,.5)*.33+lp(rng.normal(size=len(t)),.05)*.8)*np.minimum(1,t/.06)*np.minimum(1,(3.1-t)/1.0)*(.9+.1*np.sin(2*np.pi*1.3*t))*.75
    if n=='boom': # thunder
        t=T(1.9);return lp(lp(rng.normal(size=len(t)),.03),.06)*11*np.minimum(1,t/.01)*np.exp(-t*2.1)*(.7+.3*np.sin(2*np.pi*6*t))+np.sin(2*np.pi*np.cumsum(70-25*t/1.9)/R)*np.exp(-t*3)*.7
    if n=='boing':
        t=T(.4);return np.sin(2*np.pi*np.cumsum(230+190*t/.4+70*np.sin(2*np.pi*13*t))/R)*np.exp(-t*7)*.4
    if n=='quack': return bird(330,240,.2,1100)
    if n=='honk': return np.concatenate([bird(420,370,.22,900),np.zeros(1500),bird(400,300,.42,900)])*1.3
def pluck(f,d=.32):
    t=T(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*14)+.12*np.sin(8*np.pi*f*t)*np.exp(-t*25))*np.exp(-t*11)*np.minimum(1,t/.003)
def music(L,key,bpm):
    o=np.zeros(int((L+1)*R));b=60/bpm/2;i=0
    ch=[(0,4,7),(9,12,16),(5,9,12),(7,11,14)];pat=[0,2,1,2,0,2,1,2]
    while i*b<L:
        sec=(i//64)%3;c=[ch,[(9,12,16),(5,9,12),(0,4,7),(7,11,14)],[(5,9,12),(7,11,14),(9,12,16),(0,4,7)]][sec][(i//8)%4];hz=lambda s:220*2**((s+key-9+3)/12)
        def add(x,g):
            a=int(i*b*R);x=x[:len(o)-a];o[a:a+len(x)]+=x*g
        if i%2==1:add(pluck(hz(c[pat[i%8]]+12)),.3)
        if i%4==0:add(pluck(hz(c[0]-12),.4),.75)
        if i%4==2:add(pluck(hz(c[2]-24),.4),.6)
        if (i*7)%16 in((0,3,5,12),(0,2,6,9,12),(1,4,10))[sec]:add(pluck(hz(c[(i*3)%3]+24),.25),.18)
        n=T(.04);add(lp(rng.normal(size=len(n)),.8)*np.exp(-n*110),.09 if i%2 else .04)
        i+=1
    return o[:int(L*R)]
for name,v in V.items():
    segs=[];backs=[];t=0.;lines=[]
    for i,(who,txt,gap,fx,fl) in enumerate(v['lines']):
        if fl.get('sing'):
            g=fl['sing'];vo,p,sp=v['cast'][who];b=60/g['bpm'];ww=txt.split();say=g.get('say') or [x.strip('*.,!?') for x in ww];rap=g.get('rap');tt=0;parts=[];W=[];lk='en-gb' if vo[0]=='b' else 'es' if vo[0]=='e' else 'en-us'
            for j,(x,sw,bt) in enumerate(zip(ww,say,g['b']) if not rap else [(None,c,q) for c,q in g['ck']]):
                y,sr=K.create(sw,voice=vo,speed=1.0 if not rap else 1.15,lang=lk);ix=np.where(np.abs(y)>.012)[0];y=y[max(0,ix[0]-200):ix[-1]+500]
                du=bt*b*(.97 if not rap else 1.0);nn=(g.get('n') or [[60]]*99)[j];y=SG.stretch(y,sr,du,nn,p,flat=not rap,shift=g.get('sh',[0]*99)[j] if rap else 0)
                m=int(du*R);y=np.interp(np.linspace(0,len(y)-1,m),np.arange(len(y)),y);y=y/np.sqrt(np.mean(y[np.abs(y)>.15*np.abs(y).max()]**2))*.135
                f=int(.006*R);y[:f]*=np.linspace(0,1,f);y[-f*2:]*=np.linspace(1,0,f*2);parts.append((tt,y))
                if rap:
                    z=len(sw.split());ls=[len(q)+1.5 for q in sw.split()];cc=0
                    for q in range(z):W.append([ww[len(W)],round(t+tt+du*cc/sum(ls),3),0]);cc+=ls[q]
                else:W.append([x,round(t+tt,3),nn[0]-g.get('ref',64)])
                tt+=bt*b
            d=tt;a=np.zeros(int(d*R)+R//10)
            for q,y in parts:k=int(q*R);a[k:k+len(y)]+=y[:len(a)-k]
            if g.get('echo') :
                for q,z in((.11,.25),(.21,.14)):k=int(q*R);a[k:]+=a[:-k]*z*.6
            bk=np.zeros(len(a)+R);nbt=int(round(tt/b));ch=g.get('ch')
            def ad(s,at,z):
                k=int(at*R);s=s[:len(bk)-k];bk[k:k+len(s)]+=s*z
            for q in range(nbt*2):
                at=q*b/2
                if ch:
                    c=ch[min(len(ch)-1,q//4)]
                    if q%2==0:ad(SG.bass(c-12 if q%4==0 else c-5,R),at,.10)
                    else:ad(SG.chordhit(c,R),at,.10)
                if rap or g.get('dr'):
                    if q%8 in(0,3,4) :ad(SG.kick(R),at,.17)
                    if q%4==2:ad(SG.snare(R,rng),at,.13)
                    ad(SG.hat(R,rng),at,.12)
            backs.append((t,bk));segs.append((t,a));lines.append(dict(who=who,text=txt,t=round(t,3),d=round(d,3),end=round(t+d+gap,3),words=W));t+=d+gap;continue
        if who:
            vo,p,sp=v['cast'][who]
            _rec=f'rec/{name}/{len(lines):02d}.wav'
            if os.path.exists(_rec):
                a,sr=sf.read(_rec);a=a.mean(1) if a.ndim>1 else a;p=v.get('recpitch',1)
            else:
                a,sr=K.create(txt.replace('*',''),voice=vo,speed=min(2,max(.5,sp/p)),lang='en-gb' if vo[0]=='b' else 'es' if vo[0]=='e' else 'en-us')
            ix=np.where(np.abs(a)>.012)[0];a=a[max(0,ix[0]-400):ix[-1]+1200]
            n=int(len(a)*R/sr/p);a=np.interp(np.linspace(0,len(a)-1,n),np.arange(len(a)),a)
            a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13;d=n/R
        else:a=np.zeros(0);d=0
        if fl.get('mut'):a=a*0
        if fl.get('vol'):a=a*fl['vol']
        if fl.get('rb'):
            nn=np.arange(len(a))/R;dl=int(.006*R);w0=a.copy();a=w0*(.62+.38*np.sign(np.sin(2*np.pi*58*nn)));a[dl:]+=.55*w0[:-dl];a=a*(np.sqrt((w0**2).mean()+1e-9)/np.sqrt((a**2).mean()+1e-9))
        segs.append((t,a));w=txt.split();ws=[len(x.replace('*',''))+2+(3 if x.replace('*','')[-1:] in tuple('.,!?') else 0) for x in w]
        c=0;W=[]
        for x,l in zip(w,ws):W.append([x,round(t+d*c/sum(ws),3)]);c+=l
        lines.append(dict(who=who,text=txt,t=round(t,3),d=round(d,3),end=round(t+d+gap,3),words=W));t+=d+gap
    N=int(t*30);L=N/30;vox=np.zeros(int((t+1)*R));fxb=vox.copy()
    for s,a in segs:k=int(s*R);vox[k:k+len(a)]+=a
    for l,r in zip(lines,v['lines']):
        hb=r[4].get('hb')
        if not hb:continue
        b0,b1,gv=(hb+[1])[:3];D=l['end']-l['t'];z=np.zeros(int((D+.5)*R));tq=0.;n=0
        def thump(f0,am):
            tz=np.arange(int(.16*R))/R;ph=2*np.pi*(f0*tz+ (f0*.9)/30*(1-np.exp(-30*tz)));return (np.sin(ph)+.45*np.sin(2*ph)+.2*np.sin(3*ph))*np.exp(-tz*26)*np.minimum(1,tz/.003)*am
        while tq<D-.05:
            bp=b0+(b1-b0)*tq/D;pe=60/bp
            for of,fr,am in((0,78,1.),(min(.27,pe*.36),98,.7)):
                k=int((tq+of)*R);s=thump(fr,am)*.30*gv;s=s[:max(0,len(z)-k)];z[k:k+len(s)]+=s
            tq+=pe
        backs.append((l['t'],z))
    TH={'hero':(132,'brass',[(60,1),(67,1.5),(65,.5),(64,.5),(65,.5),(67,2),(72,1.5),(71,.5),(69,1),(67,1),(62,2)],[48,48,53,55]),
     'tuba':(100,'tuba',[(43,.5),(50,.5),(43,.5),(50,.5),(41,.5),(48,.5),(42,.5),(38,.5)],[]),
     'disco':(124,'sq',[(69,.5),(72,.25),(74,.75),(72,.5),(69,.5),(67,.5),(69,1),(64,.5),(67,.25),(69,.75),(74,.5),(76,1),(74,1)],[45,45,41,43]),
     'jig':(150,'pl',[(74,.5),(71,.5),(74,.5),(79,1),(78,.5),(76,.5),(73,.5),(69,.5),(71,1)],[50,45]),
     'box':(84,'box',[(76,1),(79,.5),(83,.5),(81,1),(79,1),(74,1),(76,.5),(79,.5),(76,2)],[])}
    def tone(m,d,ins):
        tz=np.arange(int((d+.25)*R))/R;f=440*2**((m-69)/12);H={'brass':[1,.7,.55,.4,.28,.2],'tuba':[1,.8,.5,.3,.15],'sq':[1,0,.33,0,.2,0,.14],'pl':[1,.5,.3,.2,.1],'box':[1,.02,.22,0,.06]}[ins]
        s=sum(np.sin(2*np.pi*f*(h+1)*tz)*g for h,g in enumerate(H) if f*(h+1)<9000);e=np.minimum(1,tz/.012)*(np.exp(-tz*(2.2 if ins=='box' else 7)) if ins in('pl','box') else np.clip((d-tz)/.05,0,1)*(.75+.25*np.exp(-tz*6)));return s*e
    for l,r in zip(lines,v['lines']):
        for nm,gv in (r[4].get('th') or []):
            bp,ins,no,ba=TH[nm];b_=60/bp;D=l['end']-l['t'];z=np.zeros(int((D+1.2)*R));tq=0.;j=0
            while tq<D-.05:
                m,du=no[j%len(no)];s=tone(m,min(du*b_*.95,D-tq),ins)*{'brass':.075,'tuba':.16,'sq':.07,'pl':.10,'box':.13}[ins]*gv;k=int(tq*R);s=s[:len(z)-k];z[k:k+len(s)]+=s;tq+=du*b_;j+=1
            if ba:
                n=0
                while n*b_<D-.05:
                    k=int(n*b_*R);s=tone(ba[(n//4)%len(ba)],.8*b_*.5,'tuba')*.11*gv;z[k:k+len(s)]+=s[:len(z)-k]
                    s=SG.kick(R)*.13*gv;z[k:k+len(s)]+=s[:len(z)-k];n+=1
            fz=int(.12*R);e0=int(D*R);
            if not r[4].get('tail') and ins!='box':z[max(0,e0-fz):e0]*=np.linspace(1,0,e0-max(0,e0-fz));z[e0:]=0
            backs.append((l['t'],z))
    so=[(l['t'],l['end']) for l,r in zip(lines,v['lines']) if r[4].get('soft')];rg=[]
    for x,y in so:
        if rg and abs(rg[-1][1]-x)<.02:rg[-1][1]=y
        else:rg.append([x,y])
    for x,y in rg:
        z=np.zeros(int((y-x+1.6)*R));b=60/76/2;ky=60+v['key'];ch=[(0,4,7,12,16),(-5,2,7,11,14),(-3,0,4,9,12),(-7,0,5,9,12)];mel=[16,14,12,11,9,7,9,11];st=0
        while st*b<y-x-.15:
            c=ch[(st//8)%4];nt=[c[[0,2,3,4,3,2,3,2][st%8]]+(0 if st%8 else -12)]+([mel[(st//4)%8]+(0 if (st//4)%2==0 else 0)] if st%4==0 else [])
            for j,q in enumerate(nt):
                tz=np.arange(int(2.0*R))/R;f=440*2**((ky+q-69)/12);s=sum(np.sin(2*np.pi*f*h*tz)*g*np.exp(-tz*(1.6+h*1.1)) for h,g in((1,1),(2,.45),(3,.18),(4,.07)))*np.minimum(1,tz/.006);k=int(st*b*R);s=s[:len(z)-k];z[k:k+len(s)]+=s*(.05 if j==0 else .075)
            st+=1
        fo=int(1.4*R);z[-fo:]*=np.linspace(1,0,fo);fi=int(.3*R);z[:fi]*=np.linspace(0,1,fi);backs.append((x,z))
    for s,x in backs:k=int(s*R);x=x[:len(fxb)-k];fxb[k:k+len(x)]+=x
    for l,(who,_,gap,fx,fl) in zip(lines,v['lines']):
        if name in('words','pres','song') and who in('leo','rich','ruby','dot','bank') and not fl['free']:fx=fx+[['coin',w[1]-l['t']+.05] for w in l['words']]
        for n,o in fx:
            if isinstance(o,str):o=(l['d'] or 0)+float(o[1:])  # 'e.2' = .2 s after the line ends
            s=sfx(n);k=max(0,int((l['t']+(o if o>=0 else (l['d'] or 0)+o)) *R));s=s[:len(fxb)-k];fxb[k:k+len(s)]+=s*(.26 if l['d'] and -.05<=o<l['d']-.1 else .42)
    env=[float(np.sqrt(np.mean(vox[int(f/30*R):int((f+1.5)/30*R)]**2))) for f in range(N)]
    m=max(env) or 1;env=[round(min(1,e/m*1.5),2) for e in env]
    duck=lp((np.abs(vox)>.02).astype(float),.0004)
    mus=music(t+1,v['key'],v['bpm']);n=min(len(mus),len(vox))
    mus=mus[:n]*(.17-.1*np.minimum(1,duck[:n]*1.5))
    q=np.zeros(n)
    for l,row in zip(lines,v['lines']):
        if row[4]['quiet'] or row[4].get('sing') or row[4].get('soft'):q[int(l['t']*R):int(l['end']*R)]=1
    mus*=1-np.clip(lp(q,.0006),0,1)
    mix=(vox[:n]+fxb[:n]+mus)[:int(L*R)]
    mix[-4000:]*=np.linspace(1,0,4000)
    sf.write(f'build/{name}_raw.wav',mix*.7,R)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'build/{name}_raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000',f'build/{name}.wav'],check=True)
    json.dump(dict(name=name,N=N,lines=lines,env=env),open(f'build/{name}.json','w'))
    print(name,round(L,2),[(i,l['t'],l['d']) for i,l in enumerate(lines)])
