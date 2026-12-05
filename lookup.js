(function(){
const g=id=>document.getElementById(id);
const nz=s=>String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();
const toks=s=>nz(s).split(' ').filter(Boolean);
let IDX=null;const idx=()=>IDX||(IDX=(window.ITEMS||[]).map(it=>({it,t:toks(it.name),n:nz(it.name)})));
function tokScore(q,t){if(q===t)return 1;if(/^\d+$/.test(q)||/^\d+$/.test(t))return 0;if(q.length>=3&&t.length>=3&&(t.startsWith(q)||q.startsWith(t)))return .75;return 0}
function match(line,src){const L=nz(line);if(!L)return null;const qt=L.split(' ');
const direct=idx().filter(x=>x.it.src===src).filter(x=>x.it.code&&nz(x.it.code)===L||x.it.no===L);if(direct.length)return{exact:true,res:direct.map(x=>x.it)};
const sc=idx().filter(x=>x.it.src===src).map(x=>{if(x.n===L)return{x,s:2};let hit=0;const used=new Set();qt.forEach(q=>{let b=0,bi=-1;x.t.forEach((t,i)=>{if(used.has(i))return;const v=tokScore(q,t);if(v>b){b=v;bi=i}});if(bi>=0){used.add(bi);hit+=b}});
const p=hit/qt.length,r=hit/x.t.length;const s=p+r?2*p*r/(p+r):0;return{x,s}}).filter(o=>o.s>0).sort((a,b)=>b.s-a.s);
if(!sc.length||sc[0].s<.6)return{res:[]};
const top=sc[0].s;const res=sc.filter(o=>o.s>=top-.001||o.s>=Math.max(.6,top-.15)).slice(0,4).map(o=>o.x.it);
return{exact:top>=.99,res}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let rows=[];
function show(lines){rows=lines.map(l=>({q:l,st:match(l,'مخزن ستاك'),lc:match(l,'مخزن محلي')}));render()}
function render(){const b=g('ovb'),f=g('ovf');g('ovt').textContent='هات الكود من ملف أو صورة';
const has=(r,k)=>r[k]&&r[k].res.length;const nS=rows.filter(r=>has(r,'st')).length,nL=rows.filter(r=>has(r,'lc')).length,nN=rows.filter(r=>!has(r,'st')&&!has(r,'lc')).length;
const bs='display:block;width:100%;box-sizing:border-box;padding:16px 10px;border:0;border-radius:16px;background:linear-gradient(145deg,#1c5367,#12313c);color:#fff;font:700 18px Cairo,sans-serif;margin:0 0 10px';let h='<div style="margin:0 0 12px"><button id=lkf2 style="'+bs+'">📄 ارفع ملف (Excel / CSV / txt)</button><button id=lkp2 style="'+bs+'">📷 ارفع صورة</button><div style="font-size:13px;color:#444;line-height:1.7">ارفع ملف أو صورة فيها أسماء الأصناف، وهجيبلك كود كل صنف من أصناف البرنامج، ستاك لوحده ومحلي لوحده.</div></div><div style="padding:4px 2px 10px;font-size:13px;color:#555">'+(rows.length?('من '+rows.length+' سطر: ستاك '+nS+' · محلي '+nL+' · مش لاقي '+nN):'')+'</div>';
const card=(r,k)=>{const m=r[k],res=m.res;let x='<div style="background:#fff;border-radius:12px;padding:9px 11px;margin:0 0 8px;box-shadow:0 1px 4px rgba(0,0,0,.1)"><div style="font-size:12px;color:#777">'+esc(r.q)+'</div>';res.forEach((it,i)=>{x+='<div style="display:flex;justify-content:space-between;gap:8px;'+(i?'opacity:.65;font-size:12px;':'font-weight:700;')+'margin-top:3px"><span>'+esc(it.name)+(i&&!m.exact?' (احتمال)':'')+'</span><span dir=ltr>'+esc(it.code||'بدون كود')+' · '+esc(it.no)+'</span></div>'});return x+'</div>'};
if(rows.length){[['st','ستاك'],['lc','محلي']].forEach(([k,t])=>{const l=rows.filter(r=>has(r,k));h+='<div style="position:sticky;top:-12px;z-index:2;margin:6px 0 8px;padding:7px 10px;border-radius:14px;background:linear-gradient(145deg,#1c5367,#12313c);color:#fff;font-weight:700;font-size:13px">'+t+' ('+l.length+')</div>'+(l.length?l.map(r=>card(r,k)).join(''):'<div style="color:#777;margin:0 0 10px">مفيش</div>')});
const nn=rows.filter(r=>!has(r,'st')&&!has(r,'lc'));if(nn.length)h+='<div style="margin:10px 0 6px;font-weight:700;color:#b3261e">مش لاقي صنف مطابق ('+nn.length+')</div>'+nn.map(r=>'<div style="background:#fff;border-radius:12px;padding:8px 11px;margin:0 0 6px;font-size:13px">'+esc(r.q)+'</div>').join('')}
b.innerHTML=h;
f.innerHTML='<button id=lkf style="display:none"></button><button id=lkp style="display:none"></button><button id=lkc style="flex:1;padding:12px;border:0;border-radius:12px;background:#12313c;color:#fff;font:700 15px Cairo,sans-serif">انسخ النتيجة</button>';
g('lkf').onclick=g('lkf2').onclick=()=>g('lkfi').click();g('lkp').onclick=g('lkp2').onclick=()=>g('lkpi').click();
g('lkc').onclick=()=>{const blk=(k,t)=>t+'\n'+rows.filter(r=>has(r,k)).map(r=>r.q+'\t'+r[k].res[0].code+'\t'+r[k].res[0].name).join('\n');const t=blk('st','ستاك')+'\n\n'+blk('lc','محلي')+'\n\nمش لاقي\n'+rows.filter(r=>!has(r,'st')&&!has(r,'lc')).map(r=>r.q).join('\n');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{g('lkc').textContent='اتنسخ ✓'},()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');g('lkc').textContent='اتنسخ ✓'}catch(e){}a.remove()})}}
function status(t){g('ovb').innerHTML='<div style="padding:30px 10px;text-align:center;font-weight:700">'+esc(t)+'</div>'}
const isId=c=>{c=nz(c);return /^\d{4,}$/.test(c)&&(window.ITEMS||[]).some(it=>nz(it.code)===c||it.no===c)};const okc=c=>/[\u0600-\u06FFa-zA-Z]/.test(c)||isId(c);
function fix(v){return typeof v=='string'&&!/[\u0100-\uFFFF]/.test(v)&&typeof fixStr=='function'?fixStr(v):v}
function fromRows(r){const out=[];r.forEach(row=>{const cells=row.map(c=>String(fix(c)).trim()).filter(c=>c&&okc(c));if(!cells.length)return;out.push(cells.sort((a,b)=>b.length-a.length)[0])});
return out}
async function onFile(f){status('بقرا الملف...');try{let lines;if(/\.(txt|csv)$/i.test(f.name)&&!/\.xlsx?$/i.test(f.name)){const buf=await f.arrayBuffer();let t=new TextDecoder('utf-8').decode(buf);if(t.includes('\uFFFD'))t=new TextDecoder('windows-1256').decode(buf);lines=t.split(/\r?\n/).map(x=>x.split(/[,;\t]/).filter(okc).sort((a,b)=>b.length-a.length)[0]||'').filter(Boolean)}
else{const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});lines=[];wb.SheetNames.forEach(n=>{lines=lines.concat(fromRows(XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:''})))})}
if(!lines.length)return status('مفيش أسماء في الملف');show(lines)}catch(e){status('الملف مش بيتقرا: '+e.message)}}
function loadScript(u,n){n=n||0;return new Promise((ok,no)=>{if(window.Tesseract)return ok();const s=document.createElement('script');s.src=u+(n?'?r='+n:'');s.onload=ok;s.onerror=()=>{s.remove();if(n<2)setTimeout(()=>loadScript(u,n+1).then(ok,no),1500);else no(new Error('محتاج نت'))};document.head.appendChild(s)})}
async function onPhoto(f){try{status('بحمّل قارئ الصور (محتاج نت)...');await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
status('بقرا الصورة... ممكن تاخد دقيقة');const r=await Tesseract.recognize(f,'ara+eng',{logger:m=>{if(m.status==='recognizing text')status('بقرا الصورة... '+Math.round(m.progress*100)+'%')}});
const lines=r.data.text.split(/\r?\n/).map(s=>s.trim()).filter(s=>s.length>2&&/[\u0600-\u06FFa-zA-Z0-9]/.test(s));if(!lines.length)return status('معرفتش أقرا نص من الصورة، جرب صورة أوضح');show(lines)}catch(e){status('القراءة فشلت: '+e.message)}}
function init(){const h=document.querySelector('header .row');if(!h||g('lkb'))return;
const b=document.createElement('button');b.className='ib';b.id='lkb';b.textContent='هات الكود';h.appendChild(b);
['lkfi','lkpi'].forEach((id,i)=>{const x=document.createElement('input');x.type='file';x.id=id;x.hidden=true;x.accept=i?'image/*':'.xls,.xlsx,.csv,.txt';document.body.appendChild(x);x.onchange=()=>{const f=x.files[0];x.value='';if(f)(i?onPhoto:onFile)(f)}});
b.onclick=()=>{rows=[];render();g('ov').classList.add('on')}}
init();window.__lookup=match;
})();
