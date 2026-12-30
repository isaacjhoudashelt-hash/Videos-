import numpy as np,pyworld as pw
def T(n,R):return np.arange(n)/R
def stretch(x,sr,dur,notes,p,flat=True,shift=0):
    """retime x to dur seconds and (if flat) retune to midi notes; p = resample pitch factor of the character"""
    x=x.astype(np.float64);f0,t=pw.harvest(x,sr,f0_floor=60,f0_ceil=700);sp=pw.cheaptrick(x,f0,t,sr);ap=pw.d4c(x,f0,t,sr)
    e=np.log(sp.mean(1)+1e-12);n=len(f0);M=max(4,int(dur*p/.005))
    core=(f0>0)&(e>np.percentile(e,55));run=(0,0);s=None
    for i in range(n+1):
        if i<n and core[i]:s=i if s is None else s
        else:
            if s is not None and i-s>run[1]-run[0]:run=(s,i)
            s=None
    w=np.ones(n)
    if M>n and run[1]-run[0]>3:
        a,b=run;m=b-a;a2,b2=a+int(m*.3),a+max(int(m*.3)+2,int(m*.75));w[a2:b2]+= (M-n)/(b2-a2)
    c=np.concatenate([[0],np.cumsum(w)]);c=c/c[-1]*(M-1);src=np.interp(np.arange(M),c[:-1],np.arange(n))
    lo=np.floor(src).astype(int);hi=np.minimum(lo+1,n-1);fr=(src-lo)[:,None]
    SP=np.exp(np.log(sp[lo])*(1-fr)+np.log(sp[hi])*fr);AP=ap[lo]*(1-fr)+ap[hi]*fr
    v=f0[lo]>0
    if flat:
        k=len(notes);tt=np.arange(M)*.005/p;m=np.zeros(M);seg=dur/k
        for i,q in enumerate(notes):m[tt>=i*seg]=q
        g=9;m=np.convolve(np.pad(m,(g,g),'edge'),np.ones(2*g+1)/(2*g+1),'valid')
        since=tt-np.floor(tt/seg).clip(0,k-1)*seg;m+=.38*np.sin(2*np.pi*5.6*tt)*np.clip((since-.22)/.25,0,1)
        F=440*2**((m-69)/12)/p
    else:F=np.interp(src,np.arange(n),f0)*2**(shift/12)
    y=pw.synthesize(np.where(v,F,0.),np.ascontiguousarray(SP),np.ascontiguousarray(AP),sr)
    return y
def hz(m):return 440*2**((m-69)/12)
def chordhit(m,R,d=.55):
    t=T(int(d*R),R);o=0
    for k in(0,4,7,12):o=o+sum(np.sin(2*np.pi*hz(m+k)*h*t)*a*np.exp(-t*q) for h,a,q in((1,1,6),(2,.4,10),(3,.15,16)))
    return o*.16*np.minimum(1,t/.004)
def bass(m,R,d=.4):
    t=T(int(d*R),R);return (np.sin(2*np.pi*hz(m-12)*t)+.4*np.sin(4*np.pi*hz(m-12)*t))*np.exp(-t*7)*.6*np.minimum(1,t/.004)
def kick(R):
    t=T(int(.28*R),R);return np.sin(2*np.pi*(48*t+ (150-48)/28*(1-np.exp(-28*t))))*np.exp(-t*13)
def snare(R,g):
    t=T(int(.2*R),R);n=g.normal(size=len(t));n=n-np.convolve(n,np.ones(24)/24,'same');return n*np.exp(-t*24)*.4+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.4
def hat(R,g):
    t=T(int(.05*R),R);n=g.normal(size=len(t));return np.diff(n,prepend=0)*np.exp(-t*90)*.13
