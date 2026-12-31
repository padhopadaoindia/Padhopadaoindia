// ISO and ASQ feeds returned 403 to this bot (30 Dec 2026), so only IATF Global Oversight is read. Add feeds here only if they allow automated access.
// Daily: reads official RSS/Atom feeds, keeps quality-related items, writes news-auto.json
import fs from 'fs';
const FEEDS=(process.env.NEWS_FEEDS_FILE?JSON.parse(fs.readFileSync(process.env.NEWS_FEEDS_FILE,'utf8')):[
 {name:'IATF Global Oversight',url:'https://www.iatfglobaloversight.org/feed/'},
 {name:'ANAB',url:'https://anab.ansi.org/feed/'},
 {name:'Quality Digest',url:'https://www.qualitydigest.com/rss.xml'},
 {name:'IAF',url:'https://iaf.nu/feed/'},
 {name:'NIST',url:'https://www.nist.gov/news-events/news/rss.xml'},
 {name:'AIAG',url:'https://www.aiag.org/feed'}]);
const KEY=/\b(iso 9001|iso 14001|iatf|16949|iso\/ts|iso 13485|as9100|six sigma|lean|quality management|apqp|ppap|fmea|spc|msa|customer.specific|csr|audit|certification|standard)\b/i;
const OUT='news-auto.json',MAX=8,KEEP_DAYS=30;
const dec=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/\s+/g,' ').trim();
const tag=(x,t)=>{const m=x.match(new RegExp('<'+t+'[^>]*>([\\s\\S]*?)</'+t+'>','i'));return m?dec(m[1]):''};
let old=[];try{old=JSON.parse(fs.readFileSync(OUT,'utf8')).items||[]}catch(e){}
const seen=new Set(old.map(i=>i.l)),add=[];
for(const f of FEEDS){
 try{
  const r=await fetch(f.url,{headers:{'user-agent':'PadhoPadaoIndia-news-bot'},signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw new Error(r.status);const x=await r.text();
  console.log('feed ok',f.name,x.length);const its=x.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/gi)||[];
  for(const it of its.slice(0,15)){
   const title=tag(it,'title');let link=tag(it,'link');
   if(!link){const m=it.match(/<link[^>]*href="([^"]+)"/i);link=m?m[1]:''}
   const d=new Date(tag(it,'pubDate')||tag(it,'published')||tag(it,'updated')||tag(it,'dc:date'));
   if(!title||!/^https:\/\//.test(link)||isNaN(d))continue;
   if(Date.now()-d>KEEP_DAYS*864e5||d>Date.now()+864e5)continue;
   if(!KEY.test(title+' '+tag(it,'description')))continue;
   if(seen.has(link))continue;seen.add(link);
   add.push({t:title.slice(0,140),d:d.toISOString().slice(0,10),l:link,s:f.name});
  }
 }catch(e){console.log('feed failed',f.name,String(e))}
}
const all=[...add,...old].filter(i=>Date.now()-new Date(i.d)<KEEP_DAYS*864e5).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,MAX);
const out=JSON.stringify({updated:new Date().toISOString().slice(0,10),items:all},null,1)+'\n';
let cur='';try{cur=fs.readFileSync(OUT,'utf8')}catch(e){}
const strip=s=>s.replace(/"updated".*\n/,'');
if(strip(out)!==strip(cur)){fs.writeFileSync(OUT,out);console.log('updated, new items:',add.length)}else console.log('no change');
