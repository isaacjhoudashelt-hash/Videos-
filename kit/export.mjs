// node export.mjs 21  -> build/script.json for the audio step
import fs from 'fs';const n=process.argv[2];fs.copyFileSync(`script${n}.js`,`build/script${n}.mjs`);
const m=await import(`./build/script${n}.mjs`),S=m['script'+n],K=m['cast'+n],M=m['music'+n];
const C=new Proxy({},{get:()=>()=>({})}),o={};
for(const k in S)o[k]={...M[k],cast:K[k],lines:S[k](C).map(([w,t,g,fx,s])=>[w,t,g,fx,{quiet:s.quiet||0,free:s.free||0,mut:s.mut||0,vol:s.vol||0,sing:s.sing||0,soft:s.soft||0,hb:s.hb||0,th:s.th||0,tail:s.tail||0,rb:s.rv||0}])};
fs.writeFileSync('build/script.json',JSON.stringify(o));for(const k in o)console.log(k,o[k].lines.length);
