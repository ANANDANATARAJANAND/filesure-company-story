document.body.insertAdjacentHTML('afterbegin',"<style>.tip{position:relative;cursor:help;padding:4px 6px}.tip:hover::after,.tip:focus::after{content:attr(data-tip);position:absolute;right:0;bottom:100%;width:240px;white-space:normal;text-align:left;background:#13231c;color:#fff;font-size:13px;padding:8px 10px;border-radius:8px;z-index:5}</style><header><b>FileSure <small>/ Company story</small></b><label class=\"btn\" title=\"Upload the JSON file\">Upload JSON file<input type=\"file\" id=\"f\" accept=\".json,application/json\" hidden></label><button class=\"btn\" id=\"reset\">Sample</button><a class=\"btn dark\" href=\"filings.json\" download>Download JSON</a></header><p id=\"err\" role=\"alert\"></p><div id=\"app\"></div>");
const SAMPLE={"note": "This company and every figure are made up.", "company": "Tarangini Packaging Private Limited", "filings": [{"id": "S1001", "form": "Incorporation", "filed": "2016-07-11", "financial_year": null, "directors": ["Meera Joshi", "Arvind Rao"], "capital_inr": 100000}, {"id": "S1014", "form": "Accounts", "filed": "2017-10-28", "financial_year": "2016-17", "unit": "rupees", "revenue": 1840000, "profit": -310000}, {"id": "S1015", "form": "Annual return", "filed": "2017-11-26", "financial_year": "2016-17", "shareholders": 2}, {"id": "S1042", "form": "Accounts", "filed": "2018-10-30", "financial_year": "2017-18", "unit": "lakhs", "revenue": 96.4, "profit": 4.1}, {"id": "S1043", "form": "Annual return", "filed": "2018-11-29", "financial_year": "2017-18", "shareholders": 2}, {"id": "S1077", "form": "Share allotment", "filed": "2019-02-15", "financial_year": null, "shares": 15000, "raised_inr": 4500000}, {"id": "S1081", "form": "Accounts", "filed": "29/10/2019", "financial_year": "2018-19", "unit": "lakhs", "revenue": 214.7, "profit": 18.2}, {"id": "S1081", "form": "Accounts", "filed": "2019-10-29", "financial_year": "2018-19", "unit": "lakhs", "revenue": 214.7, "profit": 18.2}, {"id": "S1102", "form": "Loan registered", "filed": "2020-01-20", "financial_year": null, "lender": "Sample Bank", "amount_inr": 12000000}, {"id": "S1129", "form": "Accounts", "filed": "2021-01-12", "financial_year": "2019-20", "unit": "lakhs", "revenue": 198.3, "profit": -22.6}, {"id": "S1130", "form": "Director left", "filed": "2020-12-02", "financial_year": null, "name": "Arvind Rao"}, {"id": "S1131", "form": "Director joined", "filed": "2020-12-02", "financial_year": null, "name": "Farah Khan"}, {"id": "S1166", "form": "Accounts", "filed": "2022-10-27", "financial_year": "2021-22", "unit": "lakhs", "revenue": 402.9, "profit": 31.5}, {"id": "S1171", "form": "Accounts", "filed": "2022-12-15", "financial_year": "2021-22", "unit": "lakhs", "revenue": 412.9, "profit": 29.8, "note": "Revised"}, {"id": "S1190", "form": "Loan repaid", "filed": "2019-06-30", "financial_year": null, "lender": "Sample Bank", "amount_inr": 12000000}, {"id": "S1204", "form": "Accounts", "filed": "2023-10-29", "financial_year": "2022-23", "unit": "crores", "revenue": 6.38, "profit": 0.54}, {"id": "S1205", "form": "Annual return", "filed": "2023-11-28", "financial_year": "2022-23", "shareholders": 5}, {"id": "S1239", "form": "Accounts", "filed": "2024-10-30", "financial_year": "2023-24", "unit": "lakhs", "revenue": 8.91, "profit": 0.77}, {"id": "S1266", "form": "Accounts", "filed": "2025-10-30", "financial_year": "2024-25", "unit": "lakhs", "revenue": 1124.6, "profit": 102.3}]};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const UNIT={rupees:1,lakhs:1e5,crores:1e7};
const money=n=>{const a=Math.abs(n),s=n<0?'−':'';return s+'₹'+(a>=1e7?+(a/1e7).toFixed(2)+' Cr':a>=1e5?+(a/1e5).toFixed(2)+' L':a.toLocaleString('en-IN'))};
const iso=d=>{const m=/^(\d\d)\/(\d\d)\/(\d{4})$/.exec(d);const v=m?`${m[3]}-${m[2]}-${m[1]}`:d;return /^\d{4}-\d\d-\d\d$/.test(v)&&!isNaN(Date.parse(v))?v:null};
const fy=y=>y+'-'+String(y+1).slice(2);
const fyOf=d=>fy(+d.slice(0,4)-(+d.slice(5,7)<4?1:0));
let years,issues,metric='revenue',sel;

function analyse(data){
 if(!data||!Array.isArray(data.filings)||!data.filings.length)throw Error('No filings found. The file needs a non-empty "filings" list.');
 if(data.filings.length>5000)throw Error('Over 5,000 filings. Split the file and try again.');
 issues=[];const flag=(t,y)=>issues.push({t,y});const seen=new Map,list=[];
 data.filings.forEach((r,i)=>{
  if(!r||!r.id||!r.form||!iso(r.filed))return flag(`Row ${i+1} has no ID, form or readable date. Left out.`);
  const x={...r,filed:iso(r.filed)};x.y=/^\d{4}-\d\d$/.test(x.financial_year)?x.financial_year:fyOf(x.filed);
  if(x.filed!==r.filed)flag(`${x.id}: date written as ${r.filed}. Read as ${x.filed}.`,x.y);
  const key=JSON.stringify([x.form,x.filed,x.y,x.revenue,x.profit,x.name,x.amount_inr,x.shares,x.shareholders]);
  if(seen.has(x.id)){if(seen.get(x.id)===key)return flag(`${x.id} appears twice. Counted once.`,x.y);flag(`${x.id} is used for two different records. Both kept.`,x.y)}
  seen.set(x.id,key);list.push(x)});
 if(!list.length)throw Error('None of the rows could be read. Each needs an id, form and filed date.');
 list.sort((a,b)=>a.filed.localeCompare(b.filed));
 years={};const get=y=>years[y]??={y,events:[]};list.forEach(x=>get(x.y).events.push(x));
 const all=Object.keys(years).sort();for(let n=+all[0].slice(0,4);n<=+all.at(-1).slice(0,4);n++)get(fy(n));
 const ys=Object.values(years).sort((a,b)=>a.y.localeCompare(b.y));
 for(const o of ys){const acc=o.events.filter(e=>e.form==='Accounts');const a=acc.at(-1);if(!a)continue;
  if(!UNIT[a.unit]||typeof a.revenue!=='number'||typeof a.profit!=='number'){flag(`${a.id}: unit or figures unreadable. Not charted.`,o.y);continue}
  o.acc=a;o.revenue=a.revenue*UNIT[a.unit];o.profit=a.profit*UNIT[a.unit];
  if(acc.length>1){const p=acc.at(-2);flag(`Accounts were filed again. Using ${a.id} (revenue ${a.revenue} ${a.unit}, profit ${a.profit}); earlier ${p.id} showed revenue ${p.revenue} ${p.unit}, profit ${p.profit}.`,o.y)}}
 const have=ys.filter(o=>o.acc);
 have.forEach((o,i)=>{const near=[have[i-1],have[i+1]].filter(Boolean);if(near.length&&near.every(n=>o.revenue<n.revenue/20)){o.sus=true;flag(`Possible unit error: revenue is filed as ${o.acc.revenue} ${o.acc.unit}, far below the years around it. It may be crores. Shown as filed; please verify against the original document.`,o.y)}});
 if(have.length){const a=ys.indexOf(have[0]),b=ys.indexOf(have.at(-1));
  ys.slice(a,b+1).forEach(o=>{if(!o.acc)flag(`No accounts in this data. Left blank, not estimated.`,o.y)});
  if(list.some(e=>e.form==='Annual return'))ys.slice(a,b+1).forEach(o=>{if(!o.events.some(e=>e.form==='Annual return'))flag('No annual return in this data.',o.y)})}
 list.filter(e=>e.form==='Loan repaid').forEach(r=>{if(!list.some(l=>l.form==='Loan registered'&&l.lender===r.lender&&l.amount_inr===r.amount_inr&&l.filed<=r.filed))flag(`${r.id}: loan shown repaid on ${r.filed}, with no earlier registration. Check the dates.`,r.y)});
 const byId=[...list].sort((a,b)=>String(a.id).localeCompare(String(b.id),undefined,{numeric:true}));
 let max='';byId.forEach(e=>{if(e.filed<max)flag(`${e.id} is dated ${e.filed}, earlier than a lower-numbered filing. Date kept as filed.`,e.y);else max=e.filed});
 return{name:data.company||'Unnamed company',note:data.note,ys,list,issues,total:data.filings.length};
}
function say(e){const who=e.name||e.lender||'';
 if(e.form==='Accounts')return`Accounts: revenue ${esc(e.revenue)} ${esc(e.unit)}, profit ${esc(e.profit)} ${esc(e.unit)}`;
 if(e.form==='Incorporation')return`Company formed. Directors: ${esc([].concat(e.directors||[]).join(', '))}. Capital ${money(+e.capital_inr||0)}`;
 if(e.form==='Share allotment')return`Issued ${esc(e.shares)} shares, raising ${money(+e.raised_inr||0)}`;
 if(e.form==='Annual return')return`Annual return: ${esc(e.shareholders)} shareholders`;
 if(e.form.startsWith('Loan'))return`${esc(e.form)}: ${money(+e.amount_inr||0)}, ${esc(who)}`;
 return`${esc(e.form)} ${esc(who)}`}
let co,base,diff;
const LABEL={financial_year:'Financial year',filed:'Filing date',revenue:'Revenue',profit:'Profit',unit:'Unit',form:'Filing type',amount_inr:'Loan amount (₹)',raised_inr:'Money raised (₹)',capital_inr:'Capital (₹)',shares:'Shares',shareholders:'Shareholders',directors:'Directors',name:'Name',lender:'Lender',note:'Note'};
function compare(a,b){
 const keyed=l=>{const n={};return new Map(l.map(x=>{n[x.id]=(n[x.id]||0)+1;return[x.id+(n[x.id]>1?' #'+n[x.id]:''),x]}))};
 const A=keyed(a),B=keyed(b),out=[];
 for(const[k,x]of B){const o=A.get(k);if(!o){out.push({t:'Added',k,y:x.y,form:x.form,d:say(x)});continue}
  const f=[...new Set([...Object.keys(o),...Object.keys(x)])].filter(n=>n!=='y'&&JSON.stringify(o[n])!==JSON.stringify(x[n]));
  if(f.length)out.push({t:'Changed',k,y:x.y,form:x.form,f:f.map(n=>[LABEL[n]||n,o[n],x[n]])})}
 for(const[k,x]of A)if(!B.has(k))out.push({t:'Removed',k,y:x.y,form:x.form,d:say(x)});
 return out}
function changes(){
 if(!diff)return'<h2>Compare a file</h2><p>Press <b>Upload JSON file</b> and choose an updated filings file. You will see what is different here.</p>';
 const show=v=>v===undefined||v===null||v===''?'blank':esc([].concat(v).join(', '));
 const card=d=>`<div class="card"><span class="tag">${d.t}</span><h3>${esc(d.form)}</h3><small>Filing ${esc(d.k)}</small>${d.f?`<table><tr><th>What changed<th>Before<th>Now</tr>${d.f.map(([n,o,x])=>`<tr><td>${esc(n)}<td><del>${show(o)}</del><td><ins>${show(x)}</ins></tr>`).join('')}</table>`:`<p>${d.t==='Added'?'Only in your file':'Missing from your file'}: ${d.d}</p>`}${years[d.y]?`<button class="btn" data-y="${esc(d.y)}">See ${esc(d.y)}</button>`:''}</div>`;
 const was=base.issues.map(i=>i.t),now=co.issues.map(i=>i.t);
 const added=co.issues.filter(i=>!was.includes(i.t)),gone=base.issues.filter(i=>!now.includes(i.t));
 const list=(h,l)=>l.length?`<h3>${h}</h3><ul>${l.map(i=>`<li>${esc(i.y||'')}: ${esc(i.t)}</li>`).join('')}</ul>`:'';
 return`<h2>${diff.length?`${diff.length} filing${diff.length>1?'s are':' is'} different from the sample`:'No differences: your file matches the sample'}</h2>${co.name!==base.name?`<p class="w">⚠ This is a different company from the sample (${esc(base.name)}).</p>`:''}
 ${diff.slice(0,200).map(card).join('')}${diff.length>200?'<p>First 200 shown.</p>':''}${list('New things to check',added)}${list('Resolved by your file',gone)}`}
const tag=t=>/twice|two different/.test(t)?'Duplicate':/unit/i.test(t)?'Unit':/^No /.test(t)?'Missing':/filed again/.test(t)?'Revised':/date|dated/i.test(t)?'Date':'Check';
const HOW={Duplicate:'Repeated copies are counted once. Records that differ are both kept.',Unit:'Value shown exactly as filed and left out of the headline. Verify with the original document.',Missing:'Left blank. Nothing is estimated.',Revised:'The latest filing is used. Earlier figures are stated here.',Date:'Readable dates are standardised. Conflicts are flagged, not changed.',Check:'Flagged for manual review.'};
const PAGES=[['overview','⌂','Overview'],['financials','▥','Financials'],['filings','▤','Filings'],['notes','ⓘ','Data notes']];
const page=()=>PAGES.find(p=>'#'+p[0]===location.hash)?.[0]||'overview';
function draw(){
 const ys=co.ys,cur=page(),old=diff?Object.fromEntries(base.ys.filter(o=>o.acc).map(o=>[o.y,o])):{};
 const v=[...ys,...Object.values(old)].filter(o=>o.acc).flatMap(o=>[o.revenue,o.profit]),hi=Math.max(0,...v),lo=Math.min(0,...v),R=hi-lo||1,z=hi/R*100;
 const good=ys.filter(o=>o.acc&&!o.sus),a=good[0],b=good.at(-1),p=good.at(-2),loss=good.filter(o=>o.profit<0);
 const pos=n=>`height:${Math.abs(n)/R*100}%;top:${n<0?z:z-n/R*100}%`;
 const change=k=>p&&p[k]>0?`${b[k]>=p[k]?'↑':'↓'} ${Math.abs((b[k]/p[k]-1)*100).toFixed(1)}% vs ${p.y}`:'';
 const head=!a?'No usable accounts in this data.':a===b?`Revenue was ${money(a.revenue)} in ${a.y}.`:`Revenue went from ${money(a.revenue)} in ${a.y} to ${money(b.revenue)} in ${b.y}.${loss.length?' It made a loss in '+loss.map(o=>o.y).join(' and ')+'.':''}`;
 const stat=(l,n,sub)=>`<div class="card"><span class="mut">${l}</span><strong>${n}</strong><small>${sub}</small></div>`;
 const go=(h,t,sub)=>`<a class="card go" href="#${h}"><span><b>${t}</b><br><small>${sub}</small></span>→</a>`;
 const title=(k,h,sub)=>`<small class="kick">${k}</small><h1>${h}</h1><p class="mut">${sub}</p>`;
 const u=(o,k,c)=>old[o.y]&&old[o.y][k]!==o[k]?`<u class="${c}" style="${pos(old[o.y][k])}"></u>`:'';
 const views={
 overview:()=>`<section class="hero"><div><small>COMPANY STORY</small><h1>${esc(co.name)}</h1><p>${head}</p><small>${esc(co.note)}</small></div><div class="glance"><p>Filing period <b>${ys[0].y} to ${ys.at(-1).y}</b></p><p>Records used <b>${co.list.length} of ${co.total}</b></p><p>Things to check <b>${co.issues.length}</b></p></div></section>
  ${b?`<div class="grid">${stat(b.y+' revenue',money(b.revenue),change('revenue'))}${stat(b.y+' net profit',money(b.profit),change('profit'))}${stat(b.y+' net margin',b.revenue?(b.profit/b.revenue*100).toFixed(1)+'%':'n/a','Profit as a share of revenue')}</div>`:''}
  <div class="grid">${go('financials','Financials','Revenue and profit')}${go('filings','Filings','Year-by-year story')}${go('notes','Data notes',diff?diff.length+' differences from sample':'How records were handled')}</div>`,
 financials:()=>`${title('FINANCIAL PERFORMANCE','Revenue &amp; profit','Dark is revenue, light is profit, red is a loss, striped needs checking. Tap a year.')}
  <section class="card"><div class="chart">${ys.map(o=>`<button class="col" data-y="${o.y}" title="${!o.acc?'No accounts in this data':o.sus?'Possible unit error. Shown as filed; it may be crores. Check the original document.':'Revenue '+money(o.revenue)+', profit '+money(o.profit)}"><div class="plot"><span class="z" style="top:${z}%"></span>${o.acc?`<i class="r ${o.sus?'sus':''}" style="${pos(o.revenue)}"></i><i class="p ${o.sus?'sus':o.profit<0?'neg':''}" style="${pos(o.profit)}"></i>`:'<em>No data</em>'}${u(o,'revenue','r')}${u(o,'profit','p')}</div><b>${o.y}</b><span>${o.acc?money(o.revenue)+(o.sus?' ⚠':''):'—'}</span></button>`).join('')}</div></section>
  <section class="card"><h2>Annual figures</h2><table><tr><th>Year<th>Revenue<th>Net profit</tr>${ys.map(o=>`<tr class="${o.acc&&!o.sus?'':'flag'}"><td>${o.y}<td>${o.acc?money(o.revenue)+(o.sus?' <a href="#notes" class="tip" data-tip="Possible unit error. Shown as filed; it may be crores. Check the original document." aria-label="Possible unit error. Shown as filed; it may be crores. Check the original document.">⚠</a>':''):'—'}<td>${o.acc?money(o.profit):'—'}</tr>`).join('')}</table></section>`,
 filings:()=>`${title('FILING TIMELINE','Year by year',`Newest first. ${co.list.length} filings. Open a year for details.`)}
  <section class="card">${[...ys].reverse().map(o=>`<details id="y${o.y}" class="${o.acc&&!o.sus?'':'flag'}" ${o.y===sel?'open':''}><summary><b>${o.y}</b> ${!o.acc?'Financials unavailable':o.sus?'Figures need checking':o===b?'Latest reliable results':o.profit<0?'Loss-making year':'Profitable year'}<br><small>${o.acc?`Revenue ${money(o.revenue)}, profit ${money(o.profit)}`:`${o.events.length} filings`}</small></summary><ul>${o.events.map(e=>`<li><span class="tag">${esc(e.id)}</span>${say(e)} <small>(filed ${e.filed})</small></li>`).join('')||'<li>Nothing filed.</li>'}</ul></details>`).join('')}</section>`,
 notes:()=>`${title('DATA QUALITY','What needed a closer look','What was missing or inconsistent, and how it was handled.')}
  <section class="card">${changes()}</section>
  <section class="hero one"><h2>${co.list.length} of ${co.total} records used</h2><small>The download has the original sample records.</small></section>
  <div class="grid">${co.issues.slice(0,100).map(i=>`<div class="card warnbox"><span class="tag">${tag(i.t)}</span><h3>${esc(i.y||'File')}</h3><p>${esc(i.t)}</p><small><b>HOW IT WAS HANDLED</b><br>${HOW[tag(i.t)]}</small></div>`).join('')}</div>`};
 $('#app').innerHTML=`<div class="shell"><nav>${PAGES.map(([h,i,t])=>`<a href="#${h}" ${h===cur?'aria-current="page"':''}><span>${i}</span>${t}</a>`).join('')}</nav><main>${views[cur]()}<footer>Fictional company and filings. Not an official MCA record.</footer></main></div>`;
}
function load(d){try{base=analyse(SAMPLE);co=analyse(d);diff=d===SAMPLE?null:compare(base.list,co.list);sel=(co.ys.filter(o=>o.acc).at(-1)||co.ys.at(-1)).y;$('#err').textContent='';draw();return true}catch(e){$('#err').textContent=e.message;$('#app').innerHTML=''}}
$('#app').onclick=e=>{const t=e.target.closest('button');if(!t||!years[t.dataset.y])return;sel=t.dataset.y;if(page()==='filings')draw();else location.hash='filings'};
addEventListener('hashchange',()=>{if($('#app').innerHTML){draw();scrollTo(0,0)}});
$('#f').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>2e6){$('#err').textContent='File is over 2 MB. Choose a smaller one.';return}try{const d=JSON.parse(await f.text());if(load(d)){try{localStorage.setItem('upload',JSON.stringify(d))}catch{$('#err').textContent='Compared, but this file could not be saved for reload.'}location.hash='notes';draw();scrollTo(0,0)}}catch{$('#err').textContent='That file is not valid JSON. Check it and open it again.';$('#app').innerHTML=''}};
$('#reset').onclick=()=>{try{localStorage.removeItem('upload')}catch{}load(SAMPLE)};
let saved;try{saved=JSON.parse(localStorage.getItem('upload'))}catch{}
if(!saved||!load(saved))load(SAMPLE);

;(() => {
  const STEPS = [
    ['overview', 'Overview: the company story and the latest figures.'],
    ['financials', 'Financials: revenue and profit by year. Tap a bar to see its filings.'],
    ['filings', 'Filings: open any year to see what was filed.'],
    ['notes', 'Data notes: problems found and how they are handled. Use Upload JSON file to compare a file.']
  ];
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Tour';

  const box = document.createElement('div');
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Guided tour');
  box.style.cssText = 'position:fixed;display:none;right:12px;left:12px;max-width:340px;margin-left:auto;' +
    'bottom:calc(80px + env(safe-area-inset-bottom));z-index:100;background:#13231c;color:#fff;' +
    'padding:14px;border-radius:12px;box-shadow:0 8px 30px #0006';
  box.innerHTML = '<small></small><p></p><button class="btn">Back</button> <button class="btn">Next</button> <button class="btn">Skip</button>';
  const shade = document.createElement('div');
  shade.style.cssText = 'position:fixed;inset:0;display:none;z-index:99;background:#0009';
  document.body.append(shade, box);
  box.style.top = '50%';
  box.style.bottom = 'auto';
  box.style.transform = 'translateY(-50%)';
  box.style.margin = '0 auto';
  const [back, next, close] = box.querySelectorAll('button');
  box.querySelectorAll('button').forEach(b => b.style.color = '#13231c');
  let i = 0;

  function show(n) {
    i = n;
    box.style.display = shade.style.display = 'block';
    box.querySelector('small').textContent = `Step ${i + 1} of ${STEPS.length}`;
    box.querySelector('small').style.color = '#c3dbc0';
    box.querySelector('p').textContent = STEPS[i][1];
    back.disabled = i === 0;
    next.textContent = i === STEPS.length - 1 ? 'Finish' : 'Next';
    location.hash = STEPS[i][0];
    next.focus();
  }
  const end = () => { box.style.display = shade.style.display = 'none'; try { localStorage.setItem('tourSeen', '1'); } catch {} btn.focus(); };

  btn.onclick = () => show(0);

  const loader = document.createElement('div');
  loader.setAttribute('role', 'status');
  loader.style.cssText = 'position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;gap:14px;' +
    'align-items:center;justify-content:center;background:#123828;color:#fff;font-size:18px';
  loader.innerHTML = '<div style="width:42px;height:42px;border-radius:50%;border:4px solid #ffffff40;border-top-color:#fff"></div><span>Loading company story...</span>';
  document.body.append(loader);
  loader.firstChild.animate?.([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 800, iterations: Infinity });
  setTimeout(() => {
    loader.remove();
    show(0);
  }, 900);
  back.onclick = () => show(i - 1);
  next.onclick = () => i === STEPS.length - 1 ? end() : show(i + 1);
  close.onclick = end;
  addEventListener('keydown', e => { if (e.key === 'Escape' && box.style.display === 'block') end(); });
})();
