"use strict";
/* Crow BD — offline bilingual guide to the crows of Bangladesh. Pure helpers are exported for node tests. */
const SPECIES=[
{id:"house",en:"House Crow",bn:"পাতি কাক",sci:"Corvus splendens",size:42,kind:"crow",
 whereEn:"Every town and village — markets, rooftops, rail stations, rubbish points.",whereBn:"প্রতিটি শহর ও গ্রাম — বাজার, ছাদ, রেলস্টেশন, ময়লার জায়গা।",
 noteEn:"Glossy black with a smoky-grey nape and breast. The crow of daily life: bold, noisy, always watching for a dropped scrap.",noteBn:"চকচকে কালো, ঘাড় ও বুক ধোঁয়াটে ধূসর। প্রতিদিনের কাক: সাহসী, সরব, ফেলে দেওয়া খাবারের দিকে সবসময় নজর।"},
{id:"large-billed",en:"Large-billed Crow",bn:"দাঁড় কাক",sci:"Corvus macrorhynchos",size:52,kind:"crow",
 whereEn:"Forest edge, hills, large trees, quieter countryside; also called jungle crow.",whereBn:"বনের ধার, পাহাড়, বড় গাছ, শান্ত গ্রামাঞ্চল; জঙ্গল কাক নামেও পরিচিত।",
 noteEn:"All black, noticeably bigger, with a heavy arched bill and a deeper, harsher caw. No grey anywhere — that is the quickest check.",noteBn:"সম্পূর্ণ কালো, স্পষ্টত বড়, ভারী বাঁকানো ঠোঁট আর গভীর কর্কশ ডাক। কোথাও ধূসর নেই — এটাই সবচেয়ে দ্রুত পরীক্ষা।"},
{id:"treepie",en:"Rufous Treepie (corvid cousin)",bn:"হাঁড়িচাচা (কাকের আত্মীয়)",sci:"Dendrocitta vagabunda",size:47,kind:"cousin",
 whereEn:"Gardens, village groves and forest edge across the country.",whereBn:"সারাদেশে বাগান, গ্রামের বন ও বনের ধার।",
 noteEn:"Not a true crow, but a member of the same crow family (Corvidae): rufous-brown body, black head, very long tail.",noteBn:"আসল কাক নয়, তবে একই কাক-পরিবারের (Corvidae) সদস্য: লালচে-বাদামি শরীর, কালো মাথা, খুব লম্বা লেজ।"}];
const FACTS=[
{big:"2",en:"true crow species live in Bangladesh: the house crow (পাতি কাক) and the large-billed crow (দাঁড় কাক).",bn:"বাংলাদেশে আসল কাকের প্রজাতি ২টি: পাতি কাক ও দাঁড় কাক।",src:"Bangladesh bird checklists (BRGB species checklist; Dhaka University campus checklist 2014)"},
{big:"~40 cm",en:"a house crow is about 40 cm long and 245–370 g — slim, long-legged, with a grey nape no other local crow has.",bn:"পাতি কাক প্রায় ৪০ সেমি লম্বা ও ২৪৫–৩৭০ গ্রাম — সরু, লম্বা পা, ধূসর ঘাড় যা অন্য স্থানীয় কাকের নেই।",src:"IUCN Global Invasive Species Database profile, Corvus splendens; SANBI"},
{big:"20 km",en:"house crows may travel up to 20 km a day between roost and known feeding places.",bn:"পাতি কাক বাসা ও পরিচিত খাবারের জায়গার মধ্যে দিনে ২০ কিমি পর্যন্ত যেতে পারে।",src:"IUCN GISD species profile (2007)"},
{big:"3–5",en:"eggs in a house-crow clutch — pale blue-green, speckled with brown; incubation takes about 16–17 days.",bn:"পাতি কাকের একবারে ডিম ৩–৫টি — হালকা নীল-সবুজ, বাদামি ছোপ; তা দিতে লাগে প্রায় ১৬–১৭ দিন।",src:"SANBI; Queensland Indian house crow risk assessment (2016)"},
{big:"16–17",en:"days from egg to hatching, then 21–28 days until the young leave the nest.",bn:"ডিম থেকে বাচ্চা ফুটতে ১৬–১৭ দিন, তারপর বাসা ছাড়তে আরও ২১–২৮ দিন।",src:"Queensland Indian house crow risk assessment (2016)"},
{big:"LC",en:"both Bangladeshi crows are listed Least Concern globally — common does not mean worthless: they clean carrion and refuse daily.",bn:"বাংলাদেশের দুই কাকই বিশ্বে Least Concern — সাধারণ মানেই মূল্যহীন নয়: তারা প্রতিদিন মরা প্রাণী ও আবর্জনা পরিষ্কার করে।",src:"IUCN Red List via SANBI; Global Ecology and Conservation 38 (2022) Bangladesh grassland study"}];
const QUIZ=[
{qEn:"How many true crow species live in Bangladesh?",qBn:"বাংলাদেশে আসল কাকের প্রজাতি কয়টি?",oEn:["One","Two","Five","Nine"],oBn:["একটি","দুইটি","পাঁচটি","নয়টি"],a:1},
{qEn:"What is the house crow called in Bangla?",qBn:"পাতি কাকের ইংরেজি নাম কী?",oEn:["Large-billed crow","Rufous treepie","House crow","Jungle crow"],oBn:["দাঁড় কাক","হাঁড়িচাচা","পাতি কাক","জঙ্গল কাক"],a:2},
{qEn:"Which mark instantly identifies a house crow?",qBn:"কোন চিহ্ন দেখলেই পাতি কাক চেনা যায়?",oEn:["Red bill","Grey nape","White wing bar","Long crest"],oBn:["লাল ঠোঁট","ধূসর ঘাড়","ডানায় সাদা দাগ","লম্বা ঝুঁটি"],a:1},
{qEn:"The large-billed crow is also called…",qBn:"দাঁড় কাককে আর কী বলা হয়?",oEn:["Jungle crow","House crow","Treepie","Koel"],oBn:["জঙ্গল কাক","পাতি কাক","হাঁড়িচাচা","কোকিল"],a:0},
{qEn:"About how long is a house crow?",qBn:"পাতি কাক প্রায় কত লম্বা?",oEn:["15 cm","25 cm","40 cm","80 cm"],oBn:["১৫ সেমি","২৫ সেমি","৪০ সেমি","৮০ সেমি"],a:2},
{qEn:"House crows eat…",qBn:"পাতি কাক কী খায়?",oEn:["Only seeds","Only fish","Almost anything — a true omnivore","Only nectar"],oBn:["শুধু বীজ","শুধু মাছ","প্রায় সবকিছু — সত্যিকারের সর্বভুক","শুধু ফুলের মধু"],a:2},
{qEn:"How many eggs in a typical house-crow clutch?",qBn:"পাতি কাক সাধারণত একবারে কয়টি ডিম পাড়ে?",oEn:["1","3–5","10–12","20"],oBn:["১টি","৩–৫টি","১০–১২টি","২০টি"],a:1},
{qEn:"How long does house-crow incubation take?",qBn:"পাতি কাকের ডিমে তা দিতে কতদিন লাগে?",oEn:["3 days","16–17 days","40 days","90 days"],oBn:["৩ দিন","১৬–১৭ দিন","৪০ দিন","৯০ দিন"],a:1},
{qEn:"The rufous treepie (হাঁড়িচাচা) is…",qBn:"হাঁড়িচাচা হলো…",oEn:["A true crow","A corvid cousin, not a true crow","A cuckoo","A myna"],oBn:["আসল কাক","কাকের আত্মীয়, আসল কাক নয়","কোকিল","শালিক"],a:1},
{qEn:"Why are crows useful in a city?",qBn:"শহরে কাক কেন উপকারী?",oEn:["They sing at dawn","They clean carrion and refuse","They guard crops at night","They pollinate flowers"],oBn:["ভোরে গান গায়","মরা প্রাণী ও আবর্জনা পরিষ্কার করে","রাতে ফসল পাহারা দেয়","ফুলে পরাগায়ন করে"],a:1}];
function toBn(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function filterSpecies(q,kind){q=(q||"").trim().toLowerCase();return SPECIES.filter(s=>(kind==="all"||s.kind===kind)&&(!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));}
function identify(nape,size,bill){
 const score={house:0,"large-billed":0,treepie:0};
 if(nape==="grey")score.house+=3; if(nape==="black")score["large-billed"]+=3; if(nape==="brown")score.treepie+=3;
 if(size==="small")score.house+=2; if(size==="large")score["large-billed"]+=2; if(size==="medium"){score.house+=1;score.treepie+=1;}
 if(bill==="slender")score.house+=2; if(bill==="heavy")score["large-billed"]+=2; if(bill==="longtail")score.treepie+=3;
 return SPECIES.map(s=>({id:s.id,score:score[s.id]})).sort((a,b)=>b.score-a.score);}
const COEXIST=["bins","food","water","tree","junk"];
function coexistScore(flags){return COEXIST.filter(k=>flags&&flags[k]).length*20;}
function validateSighting(place,date,count,today){
 if(!place||!String(place).trim())return"place";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date||"")||date>today)return"date";
 if(!Number.isInteger(count)||count<1||count>10000)return"count";
 return null;}
function quizScore(ans){return QUIZ.reduce((n,q,i)=>n+(ans[i]===q.a?1:0),0);}
function validImport(x){return Array.isArray(x)&&x.every(r=>r&&SPECIES.some(s=>s.id===r.species)&&typeof r.place==="string"&&r.place.trim()&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Number.isInteger(r.count)&&r.count>=1&&r.count<=10000);}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,QUIZ,toBn,filterSpecies,identify,coexistScore,validateSighting,quizScore,validImport};

if(typeof document!=="undefined"){
let lang=localStorage.getItem("crowbd-lang")||"en";
let favs=JSON.parse(localStorage.getItem("crowbd-favs")||"[]");
let sightings=[];try{sightings=JSON.parse(localStorage.getItem("crowbd-sightings")||"[]");if(!validImport(sightings))sightings=[];}catch(e){sightings=[];}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=n=>lang==="bn"?toBn(n):String(n);
const T={
en:{sub:"The two crows of Bangladesh — পাতি কাক and দাঁড় কাক — plus their long-tailed cousin. Offline, bilingual, no account.",tabs:["Guide","Species","Identify","Coexist","Sightings","Quiz"],
 guide:"Why crows matter",guideLead:"The most familiar bird in the country is also one of the least looked-at. Six checked facts, each with its source.",
 warn:"<strong>Please do not harm crows.</strong> They remove carrion and refuse every day, and a nesting pair will defend its tree noisily for a few weeks each year — give the nest space and the noise passes. Never handle a sick or dead crow with bare hands; call your local livestock office or a wildlife rescue instead.",
 sp:"Species",spLead:"Two true crows and one corvid cousin. Search in English, বাংলা or scientific name.",search:"Search — e.g. pati, পাতি, Corvus",all:"All",crow:"True crows",cousin:"Cousin",where:"Where to look",size:"approx. length",
 id:"Which crow is it?",idLead:"Answer three checks. This gives a shortlist, not a certain ID — young birds and poor light can mislead.",nape:"Neck / body colour",grey:"Grey nape and breast",black:"All black",brown:"Brown body, black head",sizeL:"Size",small:"Slim, about 40 cm",medium:"Medium",large:"Big and heavy",bill:"Bill / tail",slender:"Slender bill",heavy:"Heavy arched bill",longtail:"Very long tail",go:"Identify",best:"Best match",
 co:"Live well with crows",coLead:"Tick what is already true at your home. Score 0–100, with a fix for every gap.",coItems:{bins:"Bins and food waste are covered",food:"No open food left on the roof or balcony",water:"Clean water is offered in a shallow bowl (changed daily)",tree:"Nesting trees nearby are left undisturbed",junk:"I do not feed crows junk food or plastic-wrapped scraps"},coBtn:"Score my home",coFix:{bins:"Cover bins — open waste draws a noisy crowd and spreads litter.",food:"Bring roof/balcony food in — crows learn a feeding spot in days.",water:"A shallow water bowl helps in hot months; change it daily so it stays clean.",tree:"Leave nest trees alone in breeding season; crows guard them loudly but briefly.",junk:"Skip junk food — salt, oil and plastic harm crows; plain rice or fruit scraps are safer."},coGreat:"Crow-friendly home. The crows will still visit — now on good terms.",
 si:"My sightings",siLead:"Private log, stored only in this browser. Ships empty — every row is yours.",place:"Place",date:"Date",count:"Count",species:"Species",add:"Add sighting",empty:"No sightings yet. Add your first crow above.",exp:"Export JSON",imp:"Import JSON",erase:"Erase all",errPlace:"Please enter a place.",errDate:"Date cannot be in the future.",errCount:"Count must be 1–10,000.",added:"Sighting added.",badImport:"Import rejected — file is not a valid Crow BD export. Your data is unchanged.",typeDelete:"Type DELETE to erase all sightings:",total:"sightings",birds:"birds counted",
 quiz:"Crow quiz",quizLead:"10 questions from the checked facts above.",submit:"Check answers",bestScore:"Best score",score:"You scored",
 foot:"Crow BD · MUSE Project Factory Ω run #638 · Offline — zero network requests. Facts are source-labelled in the Guide; sizes are approximate field values. Sightings never leave this browser."},
bn:{sub:"বাংলাদেশের দুই কাক — পাতি কাক ও দাঁড় কাক — আর তাদের লম্বা-লেজ আত্মীয়। অফলাইন, দ্বিভাষিক, অ্যাকাউন্ট ছাড়া।",tabs:["পরিচিতি","প্রজাতি","চেনা","সহাবস্থান","দেখা","কুইজ"],
 guide:"কাক কেন গুরুত্বপূর্ণ",guideLead:"দেশের সবচেয়ে পরিচিত পাখি, অথচ সবচেয়ে কম দেখা হয় যাকে। ছয়টি যাচাই করা তথ্য, প্রতিটির উৎসসহ।",
 warn:"<strong>কাকের ক্ষতি করবেন না।</strong> তারা প্রতিদিন মরা প্রাণী ও আবর্জনা সরায়, আর বাসা বাঁধা জুটি বছরে কয়েক সপ্তাহ গাছটি সরবে পাহারা দেয় — বাসাকে জায়গা দিন, শব্দ কেটে যাবে। অসুস্থ বা মরা কাক খালি হাতে ধরবেন না; স্থানীয় প্রাণিসম্পদ অফিস বা বন্যপ্রাণী উদ্ধারকারীদের জানান।",
 sp:"প্রজাতি",spLead:"দুটি আসল কাক আর একজন কাক-আত্মীয়। ইংরেজি, বাংলা বা বৈজ্ঞানিক নামে খুঁজুন।",search:"খুঁজুন — যেমন pati, পাতি, Corvus",all:"সব",crow:"আসল কাক",cousin:"আত্মীয়",where:"কোথায় দেখবেন",size:"প্রায় দৈর্ঘ্য",
 id:"এটা কোন কাক?",idLead:"তিনটি পরীক্ষার উত্তর দিন। এটি সংক্ষিপ্ত তালিকা দেয়, নিশ্চিত শনাক্তকরণ নয় — ছোট পাখি ও কম আলো ভুল করাতে পারে।",nape:"ঘাড় / শরীরের রং",grey:"ধূসর ঘাড় ও বুক",black:"সম্পূর্ণ কালো",brown:"বাদামি শরীর, কালো মাথা",sizeL:"আকার",small:"সরু, প্রায় ৪০ সেমি",medium:"মাঝারি",large:"বড় ও ভারী",bill:"ঠোঁট / লেজ",slender:"সরু ঠোঁট",heavy:"ভারী বাঁকানো ঠোঁট",longtail:"খুব লম্বা লেজ",go:"চিনুন",best:"সবচেয়ে মিল",
 co:"কাকের সঙ্গে ভালোভাবে থাকুন",coLead:"আপনার বাড়িতে যা ইতিমধ্যে সত্য, টিক দিন। স্কোর ০–১০০, প্রতিটি ঘাটতির সমাধানসহ।",coItems:{bins:"ময়লার পাত্র ও খাবারের বর্জ্য ঢাকা থাকে",food:"ছাদ বা বারান্দায় খোলা খাবার থাকে না",water:"অগভীর পাত্রে পরিষ্কার পানি দেওয়া হয় (প্রতিদিন বদলানো হয়)",tree:"কাছের বাসার গাছে হাত দেওয়া হয় না",junk:"কাককে জাঙ্ক ফুড বা প্লাস্টিকে মোড়া খাবার দিই না"},coBtn:"আমার বাড়ির স্কোর",coFix:{bins:"পাত্র ঢাকুন — খোলা বর্জ্য সরব ভিড় ডাকে ও ময়লা ছড়ায়।",food:"ছাদ/বারান্দার খাবার ভেতরে আনুন — কাক কয়েক দিনেই খাবারের জায়গা শিখে ফেলে।",water:"গরমের মাসে অগভীর পানির পাত্র সাহায্য করে; পরিষ্কার রাখতে প্রতিদিন বদলান।",tree:"প্রজনন মৌসুমে বাসার গাছ ছেড়ে দিন; কাক সরবে কিন্তু অল্পদিন পাহারা দেয়।",junk:"জাঙ্ক ফুড বাদ দিন — লবণ, তেল ও প্লাস্টিক কাকের ক্ষতি করে; সাদা ভাত বা ফলের টুকরো নিরাপদ।"},coGreat:"কাক-বান্ধব বাড়ি। কাক আসবেই — এখন ভালো সম্পর্কে।",
 si:"আমার দেখা কাক",siLead:"ব্যক্তিগত তালিকা, শুধু এই ব্রাউজারেই থাকে। খালি শুরু — প্রতিটি সারি আপনার।",place:"জায়গা",date:"তারিখ",count:"সংখ্যা",species:"প্রজাতি",add:"যোগ করুন",empty:"এখনো কোনো দেখা নেই। উপরে প্রথম কাকটি যোগ করুন।",exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",errPlace:"জায়গা লিখুন।",errDate:"তারিখ ভবিষ্যতের হতে পারে না।",errCount:"সংখ্যা ১–১০,০০০ হতে হবে।",added:"যোগ হয়েছে।",badImport:"আমদানি বাতিল — ফাইলটি বৈধ Crow BD রপ্তানি নয়। আপনার তথ্য অপরিবর্তিত।",typeDelete:"সব মুছতে DELETE লিখুন:",total:"টি দেখা",birds:"টি পাখি গোনা হয়েছে",
 quiz:"কাক কুইজ",quizLead:"উপরের যাচাই করা তথ্য থেকে ১০টি প্রশ্ন।",submit:"উত্তর দেখুন",bestScore:"সেরা স্কোর",score:"আপনার স্কোর",
 foot:"Crow BD · MUSE Project Factory Ω রান #৬৩৮ · অফলাইন — কোনো নেটওয়ার্ক অনুরোধ নেই। তথ্যের উৎস পরিচিতিতে দেওয়া; আকার আনুমানিক। দেখার তালিকা এই ব্রাউজার ছাড়ে না।"}};
let tab="guide";
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("subtitle").textContent=t.sub;$("langBtn").textContent=lang==="bn"?"English":"বাংলা";$("foot").textContent=t.foot;
 const keys=["guide","species","identify","coexist","sightings","quiz"];
 $("tabs").innerHTML=keys.map((k,i)=>`<button role="tab" data-k="${k}" aria-selected="${tab===k}">${t.tabs[i]}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.k;render();});
 keys.forEach(k=>$("tab-"+k).hidden=tab!==k);
 $("tab-guide").innerHTML=`<h2>${t.guide}</h2><p class="lead">${t.guideLead}</p><div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${num(f.big)}</div><p>${lang==="bn"?f.bn:f.en}</p><p class="src">${esc(f.src)}</p></div>`).join("")}</div><div class="warn">${t.warn}</div>`;
 $("tab-species").innerHTML=`<h2>${t.sp}</h2><p class="lead">${t.spLead}</p>
  <div class="row"><div><label for="q">${t.search}</label><input id="q" type="search"></div>
  <div><label for="kind">${t.sp}</label><select id="kind"><option value="all">${t.all}</option><option value="crow">${t.crow}</option><option value="cousin">${t.cousin}</option></select></div></div>
  <div class="grid" id="spList"></div>`;
 const drawSp=()=>{const list=filterSpecies($("q").value,$("kind").value);
  $("spList").innerHTML=list.length?list.map(s=>`<div class="card"><button class="fav" data-fav="${s.id}" aria-label="favourite">${favs.includes(s.id)?"★":"☆"}</button><h3>${lang==="bn"?s.bn:s.en}</h3><div class="sci">${s.sci} · ${lang==="bn"?s.en:s.bn}</div><span class="badge">${s.kind==="crow"?t.crow:t.cousin}</span><div class="bar"><i style="width:${Math.round(s.size/60*100)}%"></i></div><p>${t.size}: ${num(s.size)} ${lang==="bn"?"সেমি":"cm"}</p><p><strong>${t.where}:</strong> ${lang==="bn"?s.whereBn:s.whereEn}</p><p>${lang==="bn"?s.noteBn:s.noteEn}</p></div>`).join(""):`<div class="empty">—</div>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];localStorage.setItem("crowbd-favs",JSON.stringify(favs));drawSp();});};
 $("q").oninput=drawSp;$("kind").onchange=drawSp;drawSp();
 $("tab-identify").innerHTML=`<h2>${t.id}</h2><p class="lead">${t.idLead}</p>
  <label for="iNape">${t.nape}</label><select id="iNape"><option value="grey">${t.grey}</option><option value="black">${t.black}</option><option value="brown">${t.brown}</option></select>
  <label for="iSize">${t.sizeL}</label><select id="iSize"><option value="small">${t.small}</option><option value="medium">${t.medium}</option><option value="large">${t.large}</option></select>
  <label for="iBill">${t.bill}</label><select id="iBill"><option value="slender">${t.slender}</option><option value="heavy">${t.heavy}</option><option value="longtail">${t.longtail}</option></select>
  <button class="btn" id="iBtn">${t.go}</button><div class="msg" id="iOut"></div>`;
 $("iBtn").onclick=()=>{const r=identify($("iNape").value,$("iSize").value,$("iBill").value);
  $("iOut").innerHTML=`${t.best}: `+r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);return `${lang==="bn"?s.bn:s.en} (${num(x.score)})`;}).join(" · ");};
 $("tab-coexist").innerHTML=`<h2>${t.co}</h2><p class="lead">${t.coLead}</p><div class="check">${COEXIST.map(k=>`<label><input type="checkbox" id="co-${k}"> ${t.coItems[k]}</label>`).join("")}</div>
  <button class="btn" id="coBtn">${t.coBtn}</button><div class="msg" id="coOut"></div>`;
 $("coBtn").onclick=()=>{const flags={};COEXIST.forEach(k=>flags[k]=$("co-"+k).checked);const sc=coexistScore(flags);
  const fixes=COEXIST.filter(k=>!flags[k]).map(k=>`<li>${t.coFix[k]}</li>`).join("");
  $("coOut").innerHTML=`<div class="big">${num(sc)}/100</div>`+(fixes?`<ul>${fixes}</ul>`:`<p>${t.coGreat}</p>`);};
 const today=new Date().toISOString().slice(0,10);
 $("tab-sightings").innerHTML=`<h2>${t.si}</h2><p class="lead">${t.siLead}</p>
  <div class="row"><div><label for="sSpecies">${t.species}</label><select id="sSpecies">${SPECIES.map(s=>`<option value="${s.id}">${lang==="bn"?s.bn:s.en}</option>`).join("")}</select></div>
  <div><label for="sPlace">${t.place}</label><input id="sPlace"></div>
  <div><label for="sDate">${t.date}</label><input id="sDate" type="date" value="${today}"></div>
  <div><label for="sCount">${t.count}</label><input id="sCount" type="number" value="1" min="1" max="10000"></div></div>
  <button class="btn" id="sAdd">${t.add}</button> <button class="btn alt" id="sExp">${t.exp}</button>
  <label for="sImp">${t.imp}</label><input id="sImp" type="file" accept="application/json">
  <button class="btn danger" id="sErase">${t.erase}</button>
  <div class="msg" id="sMsg"></div><div id="sList"></div>`;
 const drawSi=()=>{const birds=sightings.reduce((n,r)=>n+r.count,0);
  $("sList").innerHTML=sightings.length?`<p><strong>${num(sightings.length)} ${t.total} · ${num(birds)} ${t.birds}</strong></p><table><tr><th>${t.species}</th><th>${t.place}</th><th>${t.date}</th><th>${t.count}</th></tr>${sightings.map(r=>{const s=SPECIES.find(y=>y.id===r.species);return `<tr><td>${lang==="bn"?s.bn:s.en}</td><td>${esc(r.place)}</td><td>${num(r.date)}</td><td>${num(r.count)}</td></tr>`;}).join("")}</table>`:`<div class="empty">${t.empty}</div>`;};
 const save=()=>localStorage.setItem("crowbd-sightings",JSON.stringify(sightings));
 $("sAdd").onclick=()=>{const place=$("sPlace").value,date=$("sDate").value,count=parseInt($("sCount").value,10);
  const err=validateSighting(place,date,count,today);
  if(err){$("sMsg").textContent=err==="place"?t.errPlace:err==="date"?t.errDate:t.errCount;return;}
  sightings.push({species:$("sSpecies").value,place:place.trim(),date,count});save();$("sMsg").textContent=t.added;drawSi();};
 $("sExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"}));a.download="crow-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
 $("sImp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{let x;try{x=JSON.parse(txt);}catch(_){x=null;}
   if(!validImport(x)){$("sMsg").textContent=t.badImport;return;}sightings=x;save();drawSi();});};
 $("sErase").onclick=()=>{if(prompt(t.typeDelete)==="DELETE"){sightings=[];save();drawSi();}};
 drawSi();
 const best=localStorage.getItem("crowbd-best");
 $("tab-quiz").innerHTML=`<h2>${t.quiz}</h2><p class="lead">${t.quizLead}${best!==null?` ${t.bestScore}: ${num(best)}/10.`:""}</p>`+
  QUIZ.map((q,i)=>`<div class="q"><p>${num(i+1)}. ${lang==="bn"?q.qBn:q.qEn}</p>${(lang==="bn"?q.oBn:q.oEn).map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("")}</div>`).join("")+
  `<button class="btn" id="qBtn">${t.submit}</button><div class="msg" id="qOut"></div>`;
 $("qBtn").onclick=()=>{const ans=QUIZ.map((_,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?parseInt(el.value,10):-1;});
  const sc=quizScore(ans);const prev=parseInt(localStorage.getItem("crowbd-best")||"-1",10);
  if(sc>prev)localStorage.setItem("crowbd-best",String(sc));
  $("qOut").textContent=`${t.score}: ${num(sc)}/10`;};
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("crowbd-lang",lang);render();};
render();
}
