(function(){
const g=id=>document.getElementById(id);
const nz=s=>String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g,' ').trim();
const canon=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
/* قاموس عربي/إنجليزي محلي: كلمة إنجليزي -> معاني عربي (أي واحد منهم يكفي) */
const EN={gasket:['كاوتش'],gaskets:['كاوتش'],rubber:['كاوتش'],seal:['كاوتش'],weatherstrip:['كاوتش'],
roller:['عجل'],rollers:['عجل'],wheel:['عجل'],wheels:['عجل'],single:['سنجل'],double:['دبل'],dual:['دبل'],volcano:['فولكانو'],
omega:['اوميجا'],mesh:['سلك'],wire:['سلك'],glass:['زجاج'],external:['قبل'],before:['قبل'],front:['قبل'],inner:['بعد'],after:['بعد'],
central:['مركزي'],centeral:['مركزي'],center:['مركزي'],centre:['مركزي'],middle:['مركزي'],
shock:['مصد','صدمات','اهتزاز'],absorber:['مصد','اهتزاز'],bumper:['مصد'],buffer:['مصد'],
lock:['قفل','كالون'],handle:['مقبض'],hinge:['مفصل'],corner:['كورنر','زاويه'],bolt:['ترباس'],latch:['سكاك'],sliding:['جرار'],
door:['باب','ابواب','ضلفه'],window:['شباك','شبابيك'],cap:['طبه'],plug:['سدادات','طبه'],profile:['قطاع'],screw:['مسمار','برغي'],
brush:['فرشه'],pile:['فرشه'],corner:['كورنر','زاويه'],stainless:['ستانلس'],steel:['ستانلس','صاج'],aluminum:['الومنيوم'],aluminium:['الومنيوم'],
italian:['ايطالي'],warranty:['ضمان'],years:['سنه','سنوات'],year:['سنه','سنوات'],dust:['اتربه'],stopper:['مانع'],stop:['مانع'],kit:['طقم'],set:['طقم'],
knife:['سكينه'],blade:['سكينه'],cover:['طبه'],cylinder:['سلندر'],key:['مفتاح'],guide:['دليل'],track:['مجري'],rail:['مجري'],clip:['كليبس'],
black:['اسود'],white:['ابيض'],silver:['فضي'],brown:['بني'],small:['صغير','صغيره'],large:['كبير','كبيره'],big:['كبير','كبيره'],
upper:['علوي'],lower:['سفلي'],top:['علوي'],bottom:['سفلي'],side:['جانب','جنب'],round:['مدور','دائري'],arc:['قوس'],silicone:['سيليكون'],
thermal:['ثرمل'],smart:['سمارت'],slim:['slim','سليم'],corner_:[]};
const AR={'كاوتشات':'كاوتش','جوان':'كاوتش','جوانات':'كاوتش','جوانه':'كاوتش','عجله':'عجل','عجلات':'عجل','سينجل':'سنجل','دابل':'دبل','ڤولكانو':'فولكانو','فولكانو':'فولكانو',
'اومجا':'اوميجا','اوميغا':'اوميجا','سلوك':'سلك','مركزي':'مركزي','مصدات':'مصد','ابواب':'باب','شبابيك':'شباك','زجاجي':'زجاج','سنوات':'سنه','سنين':'سنه','طبه':'طبه','زاويه':'زاويه'};
const STOP=new Set(['description','item','items','code','qty','quantity','no','name','unit','price','total','page','date','الصنف','اصناف','الاصناف','وصف','البيان','بيان','الكود','كود','الكميه','كميه','الاسم','اسم','رقم','م','mm','m','cm','pcs','pc','و','من','في','ال','of','the','and','for','with','x']);
const hasAr=s=>/[\u0600-\u06FF]/.test(s);
function tok(s){s=String(s||'').replace(/([\u0600-\u06FF])([A-Za-z0-9])/g,'$1 $2').replace(/([A-Za-z0-9])([\u0600-\u06FF])/g,'$1 $2').replace(/(\d)([A-Za-z])/g,'$1 $2').replace(/([A-Za-z])(\d)/g,'$1 $2');
return nz(s).split(' ').filter(Boolean).map(t=>hasAr(t)&&t.length>3&&t.startsWith('ال')?t.slice(2):t).filter(t=>!STOP.has(t))}
const norm1=t=>AR[t]||t;
function ed1(a,b){if(a===b)return true;if(Math.abs(a.length-b.length)>1||a.length<5)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
/* كل كلمة في السطر تتحول لمجموعة معاني: عربي بعد التوحيد + ترجمة */
const ENK=Object.keys(EN);function concepts(t){const out=new Set([norm1(t)]);let a=EN[t];if(!a&&t.length>=5&&!hasAr(t)){const k=ENK.find(k=>k.length>=5&&ed1(t,k));if(k)a=EN[k]}(a||[]).forEach(x=>out.add(norm1(nz(x))));return out}
const CODE_RE=/([A-Za-z]{1,4})\s*[-./ ]?\s*([A-Za-z]{0,3}\d+[A-Za-z]{0,3}|[A-Za-z]{1,3})(?=$|[^A-Za-z0-9])/g;
function extractCodes(line){const codes=[];let rest=String(line||'');
const par=[...rest.matchAll(/[(\[]\s*([^()\[\]]{2,16}?)\s*[)\]]/g)];
par.forEach(m=>{const c=canon(m[1]);if(/\d/.test(c)||/^[A-Z]{2,}$/.test(c))codes.push(c)});
rest=rest.replace(/[(\[][^()\[\]]*[)\]]/g,' ');
(rest.match(/\b[A-Za-z]{1,4}[-./]?\d+[A-Za-z0-9]*\b/g)||[]).forEach(m=>{codes.push(canon(m));rest=rest.replace(m,' ')});
(rest.match(/(?:^|\s)\d{4,}(?=\s|$)/g)||[]).forEach(m=>codes.push(canon(m)));
return{codes:[...new Set(codes)],rest}}
let IDX=null;
const idx=()=>IDX||(IDX=(window.ITEMS||[]).map(it=>{const cs=new Set();String(it.code||'').split(/[\s()]+/).forEach(p=>{const c=canon(p);if(c)cs.add(c)});const cc=canon(it.code);if(cc)cs.add(cc);cs.add(canon(it.no));
const t=tok(it.name).map(norm1);return{it,t,cs,tail:[...cs].filter(c=>/^\d+$/.test(c))}}));
function scoreName(qt,x,minQr){minQr=minQr||.5;let tw=0,mw=0,content=0,mc=0;const used=new Set();const seen=new Set();
qt.forEach(q=>{const key=[...concepts(q)].sort().join('|');if(seen.has(key))return;seen.add(key);const isNum=/^\d+$/.test(q);const w=isNum?.6:1;tw+=w;const cs=concepts(q);let hit=false;
x.t.forEach((t,i)=>{if(hit||used.has(i))return;if(cs.has(t)||(!isNum&&[...cs].some(c=>c.length>=3&&t.length>=3&&(t.startsWith(c)||c.startsWith(t)||ed1(c,t))))){hit=true;used.add(i)}});
if(hit){mw+=w;if(!isNum)mc++}if(!isNum)content++});
if(!tw||!mc)return 0;const qr=mw/tw,ir=used.size/Math.max(1,x.t.length);if(qr<minQr)return 0;return .75*qr+.25*ir}
function match(line,src){const{codes,rest}=extractCodes(line);const qt=tok(rest).map(t=>t.toLowerCase());const pool=idx().filter(x=>x.it.src===src);
let res=[],kind='';
if(codes.length){const h=pool.filter(x=>codes.some(c=>x.cs.has(c)));if(h.length){res=h.map(x=>x.it);kind='code'}
else{const dg=codes.map(c=>c.replace(/^[A-Z]+/,'')).filter(d=>d.length>=3&&/^\d+$/.test(d));const h2=pool.filter(x=>dg.some(d=>x.cs.has(d)));if(h2.length){res=h2.map(x=>x.it);kind='code'}}}
const seenIt=new Set(res);const sc=qt.length?pool.map(x=>({x,s:scoreName(qt,x,.25)})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s):[];
if(!res.length){const good=sc.filter(o=>o.s>=.5);if(good.length){const top=good[0].s;res=good.filter(o=>o.s>=top-.12).slice(0,4).map(o=>o.x.it);kind=top>=.9?'name':'maybe'}}
const room=Math.max(0,(res.length?4:3)-res.length);sc.forEach(o=>{if(room<=0||seenIt.has(o.x.it)||res.includes(o.x.it))return;if(res.length<(kind?4:3)){res.push(o.x.it);if(!kind)kind='near'}});
if(res.length>4)res.length=4;
if(!res.length)return{res:[]};return{res,exact:kind==='code'||kind==='name',kind,nprim:kind==='near'?0:undefined}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let rows=[];
const junk=l=>!(/[A-Za-z\u0600-\u06FF]{4,}/.test(l)||/\b[A-Za-z]{1,4}[-./ ]?\d{2,}/.test(l)||/\b\d{4,}\b/.test(l));
function show(lines){lines=lines.filter(l=>!junk(l));if(!lines.length)return status('معرفتش أقرا أسماء واضحة، جرب صورة أوضح وقريبة');rows=lines.map(l=>{const r={q:l,st:match(l,'مخزن ستاك'),lc:match(l,'مخزن محلي')};const P=m=>m.res.length&&m.kind!=='near';if(P(r.st)&&r.lc.kind==='near')r.lc={res:[]};if(P(r.lc)&&r.st.kind==='near')r.st={res:[]};return r});render()}
function render(){const b=g('ovb'),f=g('ovf');g('ovt').textContent='هات الكود من ملف أو صورة';
const has=(r,k)=>r[k]&&r[k].res.length;const nS=rows.filter(r=>has(r,'st')).length,nL=rows.filter(r=>has(r,'lc')).length,nN=rows.filter(r=>!has(r,'st')&&!has(r,'lc')).length;
const bs='display:block;width:100%;box-sizing:border-box;padding:16px 10px;border:0;border-radius:16px;background:linear-gradient(145deg,#1c5367,#12313c);color:#fff;font:700 18px Cairo,sans-serif;margin:0 0 10px';
let h='<div style="margin:0 0 12px"><button id=lkf2 style="'+bs+'">📄 ارفع ملف (Excel / CSV / txt)</button><button id=lkp2 style="'+bs+'">📷 ارفع صورة</button><div style="font-size:13px;color:#444;line-height:1.7">ارفع ملف أو صورة فيها أسماء الأصناف (عربي أو إنجليزي أو كود)، وهجيبلك كود كل صنف من أصناف البرنامج، ستاك لوحده ومحلي لوحده. لو مفيش تطابق تام هتلاقي أقرب الأصناف تحته، وتقدر تشيل أي سطر بعلامة ✕.</div></div>';
if(rows.length)h+='<div style="padding:4px 2px 10px;font-size:13px;color:#555">من '+rows.length+' سطر: ستاك '+nS+' · محلي '+nL+' · مش لاقي '+nN+'</div>';
const xb=i=>'<button data-x="'+i+'" aria-label="شيل" style="flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#f1d9d6;color:#b3261e;font:700 16px sans-serif">✕</button>';
const card=(r,k,i)=>{const m=r[k],res=m.res,near=m.kind==='near'||m.kind==='maybe';let x='<div style="background:#fff;border-radius:12px;padding:9px 11px;margin:0 0 8px;box-shadow:0 1px 4px rgba(0,0,0,.1)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div style="font-size:12px;color:#777;word-break:break-word">'+esc(r.q)+(near?' · <b style="color:#b26a00">'+(m.kind==='near'?'أقرب الأصناف':'احتمال')+'</b>':'')+'</div>'+xb(i)+'</div>';
res.forEach((it,j)=>{x+='<div style="display:flex;justify-content:space-between;gap:8px;'+(j?'opacity:.65;font-size:12px;':'font-weight:700;')+'margin-top:3px"><span>'+esc(it.name)+'</span><span dir=ltr style="white-space:nowrap">'+esc(it.code||'بدون كود')+' · '+esc(it.no)+'</span></div>'});return x+'</div>'};
if(rows.length){[['st','ستاك'],['lc','محلي']].forEach(([k,t])=>{const l=rows.map((r,i)=>[r,i]).filter(([r])=>has(r,k));h+='<div style="position:sticky;top:-12px;z-index:2;margin:6px 0 8px;padding:7px 10px;border-radius:14px;background:linear-gradient(145deg,#1c5367,#12313c);color:#fff;font-weight:700;font-size:13px">'+t+' ('+l.length+')</div>'+(l.length?l.map(([r,i])=>card(r,k,i)).join(''):'<div style="color:#777;margin:0 0 10px">مفيش</div>')});
const nn=rows.map((r,i)=>[r,i]).filter(([r])=>!has(r,'st')&&!has(r,'lc'));if(nn.length)h+='<div style="margin:10px 0 6px;font-weight:700;color:#b3261e">مش لاقي صنف قريب ('+nn.length+')</div>'+nn.map(([r,i])=>'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:8px 11px;margin:0 0 6px;font-size:13px"><span>'+esc(r.q)+'</span>'+xb(i)+'</div>').join('')}
b.innerHTML=h;
b.querySelectorAll('[data-x]').forEach(e=>e.onclick=()=>{const y=b.scrollTop;rows.splice(+e.dataset.x,1);render();b.scrollTop=y});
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
