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
  const css = document.createElement('style');
  css.textContent = `
  .ov{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:14px;background:#0b1f1699}
  .tc{width:100%;max-width:520px;max-height:100%;overflow:auto;background:#fff;color:#13231c;border-radius:18px;padding:26px;box-shadow:0 20px 60px #0005}
  .tc .row{display:flex;justify-content:space-between;align-items:center;gap:10px}
  .tc small{color:#215b43;font-weight:700}
  .tc h2{font-size:clamp(1.4rem,6vw,2rem);line-height:1.2;margin:16px 0 8px}
  .tc p{color:#5d6b63;margin:0}
  .tc button{font:inherit;font-weight:700;color:#215b43;background:#fff;border:1px solid #dfe5de;border-radius:9px;padding:10px 18px;cursor:pointer}
  .tc button.go{background:#123828;color:#fff;margin-left:auto}
  .bars{display:flex;gap:7px;margin-top:12px}.bars i{flex:1;height:4px;border-radius:4px;background:#e4efe1}.bars i.on{background:#215b43}
  .snap{background:#123828;border-radius:14px;padding:18px;margin:18px 0;color:#fff}
  .snap small{color:#d2eba8}.snap b{display:block;font-size:1.25rem;margin:4px 0}.snap span{color:#c3d3c9;font-size:.9rem}
  .pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .load{flex-direction:column;gap:16px;background:#123828;color:#fff}
  .load svg{animation:pulse 1s ease-in-out infinite alternate}@keyframes pulse{to{transform:scale(1.08)}}`;
  document.head.append(css);

  function steps() {
    const ys = co ? co.ys : [];
    const good = ys.filter(o => o.acc && !o.sus);
    const b = good.at(-1);
    const gap = ys.find(o => !o.acc);
    const best = b && good.every(o => o.revenue <= b.revenue && o.profit <= b.profit);
    const forms = b ? [...new Set(b.events.map(e => e.form))].join(', ') : '';
    return [
      ['Find the numbers that matter',
       'Start with the headline numbers in Overview. Open Financials to compare revenue and profit across years.',
       b ? `<small>${b.y} FINANCIAL SNAPSHOT</small><div class="pair"><div><b>${money(b.revenue)}</b><span>Revenue</span></div><div><b>${money(b.profit)}</b><span>Net profit</span></div></div>` : '<b>No usable accounts</b>'],
      ['Read the company’s story',
       'Open Filings to see what happened each year, from the latest results to the earliest records.',
       b ? `<small>${b.y} FILING HIGHLIGHT</small><b>${best ? 'Highest revenue and profit on record' : 'Latest reliable results'}</b><span>${b.events.length} filing(s) · ${esc(forms)}</span>` : '<b>No filing highlight</b>'],
      ['See how gaps were handled',
       'Open Data notes to see what was missing, duplicated or inconsistent, and how it was handled.',
       gap ? `<small>${gap.y} DATA NOTE</small><b>No accounts in this data</b><span>Revenue and profit are blank, not zero.</span>` : `<small>DATA NOTES</small><b>${co ? co.issues.length : 0} things to check</b>`]
    ];
  }

  const ov = document.createElement('div');
  ov.className = 'ov';
  let i = 0;
  const end = () => ov.remove();

  function show(n) {
    i = n;
    const all = steps();
    const [title, text, snap] = all[i];
    ov.innerHTML = `<div class="tc" role="dialog" aria-modal="true" aria-label="Guided tour">
      <div class="row"><div><small>GUIDED TOUR</small><br>Step ${i + 1} of ${all.length}</div><button data-a="skip">Skip tour</button></div>
      <div class="bars">${all.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
      <h2>${title}</h2><p>${text}</p><div class="snap">${snap}</div>
      <div class="row">${i ? '<button data-a="back">Back</button>' : ''}<button class="go" data-a="next">${i === all.length - 1 ? 'Done' : 'Next'}</button></div></div>`;
    ov.querySelector('.go').focus();
  }

  ov.onclick = e => {
    const a = e.target.dataset.a;
    if (a === 'skip') end();
    if (a === 'back') show(i - 1);
    if (a === 'next') i === 2 ? end() : show(i + 1);
  };
  addEventListener('keydown', e => { if (e.key === 'Escape') end(); });

  const loader = document.createElement('div');
  loader.className = 'ov load';
  loader.setAttribute('role', 'status');
  loader.innerHTML = `<svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true"><rect width="72" height="72" rx="18" fill="#fff"/><path d="M22 16h20l10 10v30H22z" fill="none" stroke="#123828" stroke-width="4"/><path d="M29 47V38M37 47V31M45 47V42" stroke="#215b43" stroke-width="5"/></svg><b>Company story</b><span>Loading filings...</span>`;
  document.body.append(loader);
  setTimeout(() => {
    loader.remove();
    document.body.append(ov);
    show(0);
  }, 1200);
})();
