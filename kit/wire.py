# python3 wire.py 21  -> connects scenes21.js + script21.js to main.js (safe to run twice)
import sys,re
n=int(sys.argv[1]);m=open('main.js').read()
if f'scenes{n}.js' not in m:
    p=max(int(x) for x in re.findall(r"scenes(\d+)\.js",m))
    a=m.replace("import {viseme}",f"import {{scenes{n}}} from './scenes{n}.js';import {{script{n}}} from './script{n}.js';import {{viseme}}",1)
    a=a.replace(f"...scenes{p}}}",f"...scenes{p},...scenes{n}}}",1).replace(f"...script{p},",f"...script{p},...script{n},",1)
    assert f'...scenes{n}' in a and f'...script{n}' in a;open('main.js','w').write(a)
print('wired',n)
