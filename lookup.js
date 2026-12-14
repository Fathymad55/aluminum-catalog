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
async function loadImg(blob){const u=URL.createObjectURL(blob);const im=new Image();im.src=u;await im.decode();return im}
function toCanvas(im,scale,maxW){let w=im.naturalWidth*scale,h=im.naturalHeight*scale;if(w>maxW){h=h*maxW/w;w=maxW}const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
function gray(c){const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),p=d.data,g=new Uint8Array(c.width*c.height);for(let i=0,j=0;i<p.length;i+=4,j++)g[j]=(p[i]*.299+p[i+1]*.587+p[i+2]*.114)|0;return g}
function stretch(g){const h=new Uint32Array(256);g.forEach(v=>h[v]++);const n=g.length;let lo=0,hi=255,a=0;for(;lo<255;lo++){a+=h[lo];if(a>n*.01)break}a=0;for(;hi>0;hi--){a+=h[hi];if(a>n*.01)break}const r=Math.max(1,hi-lo);for(let i=0;i<g.length;i++)g[i]=Math.max(0,Math.min(255,((g[i]-lo)*255/r)|0));return g}
function otsu(g){const h=new Uint32Array(256);g.forEach(v=>h[v]++);const n=g.length;let s=0;for(let i=0;i<256;i++)s+=i*h[i];let sb=0,wb=0,m=0,t=127;for(let i=0;i<256;i++){wb+=h[i];if(!wb)continue;const wf=n-wb;if(!wf)break;sb+=i*h[i];const mb=sb/wb,mf=(s-sb)/wf,v=wb*wf*(mb-mf)*(mb-mf);if(v>m){m=v;t=i}}return t}
function localThresh(g,w,h,r){const I=new Float64Array((w+1)*(h+1));for(let y=0;y<h;y++){let row=0;for(let x=0;x<w;x++){row+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+row}}const o=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const x0=Math.max(0,x-r),x1=Math.min(w-1,x+r),y0=Math.max(0,y-r),y1=Math.min(h-1,y+r);const s=I[(y1+1)*(w+1)+x1+1]-I[y0*(w+1)+x1+1]-I[(y1+1)*(w+1)+x0]+I[y0*(w+1)+x0];const m=s/((x1-x0+1)*(y1-y0+1));o[y*w+x]=g[y*w+x]<m-8?0:255}return o}
function skew(bin,w,h){/* bin: 0=ink. try angles, maximize row-projection variance */const sw=Math.min(w,700),k=sw/w,sh=Math.round(h*k);const px=[];for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)if(bin[Math.floor(y/k)*w+Math.floor(x/k)]===0)px.push(x,y);let best=0,bv=-1;for(let a=-10;a<=10;a+=.5){const t=Math.tan(a*Math.PI/180),rows=new Float64Array(sh*2+sw);for(let i=0;i<px.length;i+=2){const yy=Math.round(px[i+1]+px[i]*t)+sw;if(yy>=0&&yy<rows.length)rows[yy]++}let m=0;rows.forEach(v=>m+=v);m/=rows.length;let v=0;rows.forEach(r=>v+=(r-m)*(r-m));if(v>bv){bv=v;best=a}}return best}
function rotate(c,deg){if(Math.abs(deg)<.4)return c;const r=deg*Math.PI/180,o=document.createElement('canvas');const W=c.width,H=c.height;o.width=W;o.height=H;const x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.translate(W/2,H/2);x.rotate(-r);x.drawImage(c,-W/2,-H/2);return o}
function putGray(g,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);for(let i=0;i<g.length;i++){d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=g[i];d.data[i*4+3]=255}x.putImageData(d,0,0);return c}

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let rows=[];
const junk=l=>!(/[A-Za-z\u0600-\u06FF]{4,}/.test(l)||/\b[A-Za-z]{1,4}[-./ ]?\d{2,}/.test(l)||/\b\d{4,}\b/.test(l));
function rowFor(l){const r={q:l,raw:l,st:match(l,'مخزن ستاك'),lc:match(l,'مخزن محلي')};const P=m=>m.res.length&&m.kind!=='near';if(P(r.st)&&r.lc.kind==='near')r.lc={res:[]};if(P(r.lc)&&r.st.kind==='near')r.st={res:[]};return r}
function show(lines,fromPhoto){lines=lines.filter(l=>!junk(l));if(!lines.length)return status('معرفتش أقرا أسماء واضحة، جرب صورة أوضح وقريبة');rows=lines.map(rowFor);rows.forEach(r=>r.photo=!!fromPhoto);render()}
function render(){const b=g('ovb'),f=g('ovf');g('ovt').textContent='هات الكود من ملف أو صورة';
const has=(r,k)=>r[k]&&r[k].res.length;const nS=rows.filter(r=>has(r,'st')).length,nL=rows.filter(r=>has(r,'lc')).length,nN=rows.filter(r=>!has(r,'st')&&!has(r,'lc')).length;
const bs='display:block;width:100%;box-sizing:border-box;padding:16px 10px;border:0;border-radius:16px;background:linear-gradient(145deg,#1c5367,#12313c);color:#fff;font:700 18px Cairo,sans-serif;margin:0 0 10px';
let h='<div style="margin:0 0 12px"><button id=lkf2 style="'+bs+'">📄 ارفع ملف (Excel / CSV / txt)</button><button id=lkp2 style="'+bs+'">📷 ارفع صورة</button><div style="font-size:13px;color:#444;line-height:1.7">ارفع ملف أو صورة فيها أسماء الأصناف (عربي أو إنجليزي أو كود)، وهجيبلك كود كل صنف من أصناف البرنامج، ستاك لوحده ومحلي لوحده. لو مفيش تطابق تام هتلاقي أقرب الأصناف تحته، وتقدر تشيل أي سطر بعلامة ✕، أو تدوس على نص السطر (✎) وتصلّحه وتدوس «دوّر». <b>الملف (Excel / CSV / txt) بيتقرا بدقة كاملة. الصورة أحسن تكون مستقيمة وقريبة وإضاءتها كويسة، مش صورة لشاشة.</b></div></div>';
if(rows.length){const n=rows.length;const w=n===1?'سطر':n===2?'سطرين':n<=10?n+' أسطر':n+' سطر';h+='<div style="padding:4px 2px 10px;font-size:13px;color:#555">من '+w+': ستاك '+nS+' · محلي '+nL+' · مش لاقي '+nN+'</div>'}
const xb=i=>'<button data-x="'+i+'" aria-label="شيل" style="flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#f1d9d6;color:#b3261e;font:700 16px sans-serif">✕</button>';
const card=(r,k,i)=>{const m=r[k],res=m.res,near=m.kind==='near'||m.kind==='maybe';let x='<div style="background:#fff;border-radius:12px;padding:9px 11px;margin:0 0 8px;box-shadow:0 1px 4px rgba(0,0,0,.1)"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div data-e="'+i+'" style="font-size:12px;color:#777;word-break:break-word;flex:1">'+(r.photo?'اتقرا: ':'')+'<u>'+esc(r.q)+'</u> ✎'+(near?' · <b style="color:#b26a00">'+(m.kind==='near'?'أقرب الأصناف':'احتمال')+'</b>':'')+'</div>'+xb(i)+'</div>';
res.forEach((it,j)=>{x+='<div style="display:flex;justify-content:space-between;gap:8px;'+(j?'opacity:.65;font-size:12px;':'font-weight:700;')+'margin-top:3px"><span>'+esc(it.name)+'</span><span dir=ltr style="white-space:nowrap">'+esc(it.code||'بدون كود')+' · '+esc(it.no)+'</span></div>'});return x+'</div>'};
if(rows.length){[['st','ستاك'],['lc','محلي']].forEach(([k,t])=>{const l=rows.map((r,i)=>[r,i]).filter(([r])=>has(r,k));h+='<div style="position:sticky;top:-12px;z-index:2;margin:6px 0 8px;padding:7px 10px;border-radius:14px;background:linear-gradient(145deg,#1c5367,#12313c);color:#fff;font-weight:700;font-size:13px">'+t+' ('+l.length+')</div>'+(l.length?l.map(([r,i])=>card(r,k,i)).join(''):'<div style="color:#777;margin:0 0 10px">مفيش</div>')});
const nn=rows.map((r,i)=>[r,i]).filter(([r])=>!has(r,'st')&&!has(r,'lc'));if(nn.length)h+='<div style="margin:10px 0 6px;font-weight:700;color:#b3261e">مش لاقي صنف قريب ('+nn.length+')</div>'+nn.map(([r,i])=>'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:#fff;border-radius:12px;padding:8px 11px;margin:0 0 6px;font-size:13px"><span data-e="'+i+'" style="flex:1;word-break:break-word">'+(r.photo?'اتقرا: ':'')+'<u>'+esc(r.q)+'</u> ✎</span>'+xb(i)+'</div>').join('')}
b.innerHTML=h;
b.querySelectorAll('[data-e]').forEach(e=>e.onclick=()=>{const i=+e.dataset.e,r=rows[i];if(!r||e.querySelector('input'))return;e.innerHTML='<input value="'+esc(r.q).replace(/"/g,'&quot;')+'" style="width:100%;box-sizing:border-box;font:15px Cairo,sans-serif;padding:8px;border:1px solid #1c5367;border-radius:8px"><button style="margin-top:6px;padding:8px 14px;border:0;border-radius:8px;background:#1c5367;color:#fff;font:700 14px Cairo,sans-serif">دوّر</button>';const inp=e.querySelector('input');inp.focus();const go=()=>{const t=inp.value.trim();if(!t){rows.splice(i,1)}else{const n=rowFor(t);n.photo=r.photo;n.raw=r.raw;rows[i]=n}const y=b.scrollTop;render();b.scrollTop=y};e.querySelector('button').onclick=ev=>{ev.stopPropagation();go()};inp.onkeydown=ev=>{if(ev.key==='Enter')go()};inp.onclick=ev=>ev.stopPropagation()});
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
else{await needXLSX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});lines=[];wb.SheetNames.forEach(n=>{lines=lines.concat(fromRows(XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:''})))})}
if(!lines.length)return status('مفيش أسماء في الملف');show(lines)}catch(e){status('الملف مش بيتقرا: '+e.message)}}
function loadScript(u,n){n=n||0;return new Promise((ok,no)=>{if(window.Tesseract)return ok();const s=document.createElement('script');s.src=u+(n?'?r='+n:'');s.onload=ok;s.onerror=()=>{s.remove();if(n<2)setTimeout(()=>loadScript(u,n+1).then(ok,no),1500);else no(new Error('محتاج نت'))};document.head.appendChild(s)})}
async function ocrPrep(f){const im=await loadImg(f);const base=toCanvas(im,2,2000);const w=base.width,h=base.height;const g=stretch(gray(base));const bin=localThresh(g,w,h,Math.round(Math.min(w,h)/40));const ang=skew(bin,w,h);return{plain:putGray(g,w,h),straight:rotate(putGray(g,w,h),ang),ang}}
const goodCount=ls=>ls.filter(l=>['مخزن ستاك','مخزن محلي'].some(s=>{const m=match(l,s);return m.res.length&&m.kind!=='near'})).length;
const linesOf=t=>t.split(/\r?\n/).map(s=>s.replace(/[\u200E\u200F]/g,'').trim()).filter(s=>s.length>2&&!junk(s));
async function onPhoto(f){let worker;try{status('بحمّل قارئ الصور (محتاج نت)...');await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
status('بجهّز الصورة (تكبير وتظبيط التباين وتعديل الميل)...');const p=await ocrPrep(f);
worker=await Tesseract.createWorker('ara+eng',1,{logger:m=>{if(m.status==='recognizing text')status('بقرا الصورة... '+Math.round(m.progress*100)+'%')}});
let best=[],bs=-1;const tries=[[p.straight,'6'],[p.plain,'3']];
for(const [cv,psm] of tries){await worker.setParameters({tessedit_pageseg_mode:psm});const r=await worker.recognize(cv);const ls=linesOf(r.data.text);const sc=goodCount(ls);if(sc>bs||(sc===bs&&ls.length>best.length)){bs=sc;best=ls}if(sc>=8&&sc>=ls.length*.6)break}
await worker.terminate();worker=null;
if(!best.length)return status('معرفتش أقرا نص من الصورة. جرب صورة مستقيمة وقريبة، أو ارفع ملف Excel / txt.');show(best,true)}catch(e){try{worker&&worker.terminate()}catch(_){}status('القراءة فشلت: '+e.message)}}
function init(){const h=document.querySelector('header .row');if(!h||g('lkb'))return;
const b=document.createElement('button');b.className='ib';b.id='lkb';b.textContent='هات الكود';h.appendChild(b);
['lkfi','lkpi'].forEach((id,i)=>{const x=document.createElement('input');x.type='file';x.id=id;x.hidden=true;x.accept=i?'image/*':'.xls,.xlsx,.csv,.txt';document.body.appendChild(x);x.onchange=()=>{const f=x.files[0];x.value='';if(f)(i?onPhoto:onFile)(f)}});
b.onclick=()=>{rows=[];render();g('ov').classList.add('on')}}
init();window.__lookup=match;
})();
