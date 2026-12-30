import json,sys,re,soundfile as sf,numpy as np,sherpa_onnx as S,glob,difflib
d=glob.glob('voice/asr/*/')[0]
r=S.OfflineRecognizer.from_whisper(encoder=d+'base.en-encoder.onnx',decoder=d+'base.en-decoder.onnx',tokens=d+'base.en-tokens.txt',num_threads=2)
n=lambda s:re.sub(r'[^a-z ]','',s.lower()).split()
for v in sys.argv[1:]:
    a,sr=sf.read(f'build/{v}_raw.wav');L=json.load(open(f'build/{v}.json'))['lines'];print('##',v)
    for i,l in enumerate(L):
        if not l['who']:continue
        x=a[int(max(0,l['t']-.05)*sr):int((l['t']+l['d']+.1)*sr)];x=np.concatenate([np.zeros(sr//4),x,np.zeros(sr//3)]).astype('float32')
        s=r.create_stream();s.accept_waveform(sr,x);r.decode_stream(s);h=s.result.text.strip()
        q=difflib.SequenceMatcher(None,n(l['text']),n(h)).ratio()
        if q<.8:print(i,l['who'],'|',l['text'],'|',h)
