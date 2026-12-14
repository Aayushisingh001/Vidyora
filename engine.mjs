export const tokens=s=>s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
const stop=new Set('the a an and or of to in is are was were for with on as by it this that from be at which has have not'.split(' '));
export const terms=s=>tokens(s).filter(x=>x.length>2&&!stop.has(x));
export function passages(pages){return pages.flatMap((text,i)=>text.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(x=>x.length>15).map(text=>({text,page:i+1})));}
export function keywords(p){let f=new Map;for(const x of terms(p.map(x=>x.text).join(' ')))f.set(x,(f.get(x)||0)+1);return [...f].sort((a,b)=>b[1]-a[1]).slice(0,15).map(x=>x[0]);}
export function search(p,q){let ts=p.map(x=>terms(x.text)),avg=ts.reduce((a,b)=>a+b.length,0)/Math.max(1,p.length)||1;return p.map((x,i)=>({...x,score:[...new Set(terms(q))].reduce((s,t)=>{let n=ts.filter(a=>a.includes(t)).length,f=ts[i].filter(a=>a===t).length;return s+Math.log(1+(p.length-n+.5)/(n+.5))*f*2.2/(f+1.2*(.25+.75*ts[i].length/avg));},0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);}
export function summary(p,n=5){return search(p,keywords(p).join(' ')).slice(0,n);}
export function compare(a,b){let A=new Set(terms(a)),B=new Set(terms(b)),shared=[...A].filter(x=>B.has(x));return {similarity:Math.round(100*shared.length/(new Set([...A,...B]).size||1)),shared,onlyA:[...A].filter(x=>!B.has(x)),onlyB:[...B].filter(x=>!A.has(x))};}
export function cards(p){return summary(p,12).map(x=>{let word=keywords([x])[0];return {...x,word,prompt:x.text.replace(new RegExp('\\b'+word+'\\b','gi'),'_____'),due:0,interval:0};}).filter(x=>x.word&&x.prompt!==x.text);}
export function review(c,known,now=Date.now()){let interval=known?Math.max(1,c.interval*2):0;return {...c,interval,due:now+(known?interval*86400000:600000)};}
