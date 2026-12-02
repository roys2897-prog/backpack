(() => {
"use strict";
const $ = id => document.getElementById(id);

/* ================= constants ================= */
const ICONS = {
  bed:"M3 18v-8M3 14h18v4M21 18v-4a3 3 0 0 0-3-3h-7v3M7 11.5h.01",
  food:"M4 11h16a8 8 0 0 1-16 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4",
  bus:"M5 17V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10zM5 12h14M8 20v.01M16 20v.01",
  plane:"M3 11l18-8-6 18-3-8zM12 13l9-10",
  ticket:"M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 7v10",
  shop:"M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2",
  health:"M12 20s-8-4.5-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 10-8 10zM12 9v5M9.5 11.5h5",
  dots:"M6 12h.01M12 12h.01M18 12h.01",
  passport:"M6 3h12v18H6zM12 8.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM9 17h6",
  wallet:"M4 7h14a2 2 0 0 1 2 2v9H4zM4 7l11-3v3M16 13h.01",
  pack:"M9 6V5a3 3 0 0 1 6 0v1M5 11a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v10H5zM9 14h6v4H9z",
  cal:"M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
  phone:"M8 3h8v18H8zM11 18h2",
  stamp:"M9 3h6v5l3 3v3H6v-3l3-3zM5 18h14v3H5z",
  shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  syringe:"M18 3l3 3M16 5l3 3M14 7l3 3-9 9H5v-3zM10 11l3 3",
  card:"M3 6h18v12H3zM3 10h18M7 15h4",
  car:"M5 16v-4l2-5h10l2 5v4zM5 16v2M19 16v2M8 13h.01M16 13h.01",
  doc:"M6 3h9l3 3v15H6zM9 12h6M9 16h4",
  coin:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M15 9.5c-1-1.3-6-1.3-6 .6 0 2.4 6 1 6 3.6 0 1.8-5 2-6.2.4",
  check:"M5 12l4 4 10-10",
  chev:"M6 9l6 6 6-6",
  trash:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",
  alert:"M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  takeoff:"M2 20h20M3.5 13.5l3 1.5 4-2-5-5 2-1 7 3 4-2c1.5-.7 3 .3 2.5 1.5-.3.8-1 1.3-1.8 1.7L6 17l-3-2z"
};
const PREP = {"מסמכים":"passport","בריאות":"health","כסף":"wallet","ציוד":"pack","הזמנות":"cal","טכנולוגיה":"phone","אחר":"dots"};
const PREP_CATS = Object.keys(PREP);
const EXP = {"אוכל":["food","--mango"],"לינה":["bed","--indigo"],"תחבורה":["bus","--sky"],"טיסות":["plane","--plum"],"אטרקציות":["ticket","--sun"],"קניות":["shop","--coral"],"בריאות וביטוח":["health","--lagoon"],"אחר":["dots","--stone"]};
const EXP_CATS = Object.keys(EXP);
const DOCT = {"דרכון":["passport","--indigo"],"ויזה":["stamp","--plum"],"ביטוח":["shield","--lagoon"],"טיסה":["plane","--sky"],"לינה":["bed","--mango"],"חיסונים":["syringe","--coral"],"רישיון נהיגה":["car","--sun"],"כרטיס אשראי":["card","--stone"],"אחר":["doc","--stone"]};
const DOC_TYPES = Object.keys(DOCT);
const CUR_NAMES = {ILS:"שקל",THB:"באט תאילנדי",VND:"דונג וייטנאמי",INR:"רופי הודי",NPR:"רופי נפאלי",LAK:"קיפ לאוסי",KHR:"ריאל קמבודי",IDR:"רופיה אינדונזית",PHP:"פסו פיליפיני",MYR:"רינגיט מלזי",LKR:"רופי סרי לנקי",USD:"דולר אמריקאי",EUR:"אירו"};
const DEFAULT_RATES = {ILS:1,THB:0.105,VND:0.000135,INR:0.041,NPR:0.0255,LAK:0.00016,KHR:0.00085,IDR:0.00021,PHP:0.06,MYR:0.8,LKR:0.0115,USD:3.25,EUR:3.54};
const LIVE_CURS = ["USD","EUR"];
const CUR_SIGN = {ILS:"₪",USD:"$",EUR:"€"};
const OK_TYPES = ["image/png","image/jpeg","image/webp","image/gif","application/pdf"];
const DEFAULT_SETTINGS = {name:"",route:"",start:"",end:"",budget:0,defaultCur:"THB",goal:0,goalDate:"",savePct:30,hourly:0,rates:{...DEFAULT_RATES},funds:[]};
const STARTER_TASKS = [
  ["מסמכים","דרכון בתוקף לפחות 6 חודשים מיום החזרה"],["מסמכים","לבדוק דרישות ויזה לכל מדינה במסלול"],["מסמכים","לצלם את הדרכון ולשמור בתיק המסמכים"],
  ["מסמכים","ביטוח נסיעות כולל אופנוע וספורט אתגרי"],["מסמכים","רישיון נהיגה בינלאומי"],
  ["בריאות","ייעוץ במרפאת מטיילים וחיסונים"],["בריאות","ערכת עזרה ראשונה ותרופות קבועות"],["בריאות","דוחה יתושים עם DEET וקרם הגנה"],
  ["כסף","כרטיס אשראי בלי עמלת המרה + כרטיס גיבוי"],["כסף","להודיע לבנק על הנסיעה ולבדוק משיכה בחו״ל"],["כסף","מזומן דולרים כגיבוי (שטרות חדשים)"],
  ["ציוד","תרמיל 40–50 ליטר"],["ציוד","מנעול קטן ושקיות ייבוש"],["ציוד","מגבת מיקרופייבר וסנדלים"],["ציוד","מעיל דק לטרקים / צפון קר"],
  ["הזמנות","טיסה הלוך (ולבדוק אם נדרש כרטיס יציאה)"],["הזמנות","לינה ללילות הראשונים"],
  ["טכנולוגיה","eSIM או סים מקומי"],["טכנולוגיה","מתאם חשמל אוניברסלי + סוללה ניידת"],["טכנולוגיה","להוריד מפות אופליין ו-Grab"]
];

/* ================= state ================= */
const cfg = window.BACKPACK_CONFIG || {};
let sb = null, user = null;
let S = {...DEFAULT_SETTINGS}, tasks = [], expenses = [], income = [], docs = [];
let loaded = false, prepFilter = "הכל", docFilter = "הכל", moneyTab = "spend";
const signed = new Map();
const justPacked = new Set();
let openPockets; try{openPockets=new Set(JSON.parse(localStorage.getItem("bp:open")||"null")||PREP_CATS)}catch(e){openPockets=new Set(PREP_CATS)}

/* ================= utils ================= */
const fmt = (n,d=0) => Number(n||0).toLocaleString("he-IL",{maximumFractionDigits:d});
const ils = n => (n<0?"-₪":"₪")+fmt(Math.abs(n));
const iso = d => {const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const today = () => iso(new Date());
const dayDiff = (a,b) => Math.round((new Date(b+"T00:00")-new Date(a+"T00:00"))/864e5);
const addMonths = (s,m) => {const d=new Date(s+"T00:00");d.setMonth(d.getMonth()+m);return iso(d)};
const hDate = (s,o={day:"numeric",month:"short"}) => s?new Date(s+"T00:00").toLocaleDateString("he-IL",o):"—";
const ym = s => (s||"").slice(0,7);
const sum = (a,f) => a.reduce((s,x)=>s+(+f(x)||0),0);
const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
function el(tag,props={},...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(v==null||v===false)continue;if(k==="class")e.className=v;else if(k==="text")e.textContent=v;else if(k==="style"&&typeof v==="object")for(const[sk,sv]of Object.entries(v)){if(sk.startsWith("--"))e.style.setProperty(sk,sv);else e.style[sk]=sv}else if(k.startsWith("on"))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?"":v)}for(const c of kids)if(c!=null&&c!==false)e.append(c);return e}
function ico(name){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("class","i");s.setAttribute("aria-hidden","true");const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",ICONS[name]||ICONS.dots);s.append(p);return s}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2300)}
function status(m){$("status").textContent=m||"";$("status").hidden=!m}
let LIVE={};try{LIVE=JSON.parse(localStorage.getItem("bp:live")||"{}")||{}}catch(e){}
const rate = c => +(LIVE.r?.[c]??S.rates?.[c]??DEFAULT_RATES[c]??0);
const funds = () => Array.isArray(S.funds)?S.funds:[];
const fundIls = f => (+f.amount||0)*rate(f.cur||"ILS");
async function fetchLive(){
  if(!navigator.onLine)return;
  try{const r=await fetch("https://open.er-api.com/v6/latest/ILS");const j=await r.json();
    if(j.result!=="success")return;const out={};
    LIVE_CURS.forEach(c=>{const v=j.rates?.[c];if(v>0)out[c]=Math.round(1/v*10000)/10000});
    if(Object.keys(out).length){LIVE={r:out,at:Date.now()};try{localStorage.setItem("bp:live",JSON.stringify(LIVE))}catch(e){};if(user)renderAll()}
  }catch(e){console.warn("rates",e)}}
const curList = () => Object.keys({...DEFAULT_RATES,...S.rates});
const goal = () => +S.goal||+S.budget||0;
const cssVar = v => `var(${v})`;
function delBtn(label,fn){
  const b=el("button",{class:"x",type:"button","aria-label":label},ico("trash"));
  b.addEventListener("click",()=>{if(b.classList.contains("armed")){fn();return}
    b.classList.add("armed");b.replaceChildren("למחוק?");clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove("armed");b.replaceChildren(ico("trash"))},3000)});
  return b}
const stat = (k,v,s) => el("div",{class:"stat"},el("div",{class:"stat-k",text:k}),el("div",{class:"stat-v",text:v}),s?el("div",{class:"stat-s",text:s}):null);
const emptyState = (icon,text,btnLabel,kind,cls) => el("div",{class:"empty"},ico(icon),el("p",{text}),btnLabel?el("button",{class:"btn sm "+(cls||""),type:"button",text:btnLabel,onclick:()=>openSheet(kind)}):null);

/* ================= data layer ================= */
function errText(error){
  if(!navigator.onLine) return "אין חיבור לאינטרנט — נסו שוב כשתתחברו";
  const m=(error?.message||"").toLowerCase();
  if(m.includes("jwt")||m.includes("session")) return "פג תוקף הכניסה. התחברו מחדש";
  return "השמירה נכשלה. נסו שוב בעוד רגע";
}
async function run(q,msg){const {data,error}=await q;if(error){console.error(error);toast(errText(error));return null}if(msg)toast(msg);return data??true}
const cacheKey = () => "bp:"+user.id;
function saveCache(){try{localStorage.setItem(cacheKey(),JSON.stringify({S,tasks,expenses,income,docs}))}catch(e){}}
function loadCache(){try{const c=JSON.parse(localStorage.getItem(cacheKey())||"null");if(c){S={...DEFAULT_SETTINGS,...c.S};tasks=c.tasks||[];expenses=c.expenses||[];income=c.income||[];docs=c.docs||[];loaded=true;return true}}catch(e){}return false}
function changed(){saveCache();renderAll()}
async function loadAll(){
  const [s,t,e,i,d]=await Promise.all([
    sb.from("settings").select("data").maybeSingle(),
    sb.from("tasks").select("*").order("sort"),
    sb.from("expenses").select("*").order("date",{ascending:false}),
    sb.from("income").select("*").order("date",{ascending:false}),
    sb.from("documents").select("*").order("created_at",{ascending:false})
  ]);
  const bad=[s,t,e,i,d].find(r=>r.error);
  if(bad){console.error(bad.error);status(navigator.onLine?"לא הצלחנו לטעון את הנתונים. משכו למטה או פתחו מחדש.":"אין חיבור — מוצג המידע האחרון שנשמר בטלפון.");return}
  status("");
  if(!s.data){await firstRun();return loadAll()}
  S={...DEFAULT_SETTINGS,...s.data.data,rates:{...DEFAULT_RATES,...(s.data.data?.rates||{})}};
  tasks=t.data;expenses=e.data;income=i.data;docs=d.data;loaded=true;
  changed();refreshSigned();
}
async function firstRun(){
  const name=(user.user_metadata?.name||"").trim();
  await sb.from("settings").upsert({user_id:user.id,data:{...DEFAULT_SETTINGS,name}});
  const now=Date.now();
  await sb.from("tasks").insert(STARTER_TASKS.map(([cat,text],k)=>({cat,text,done:false,sort:now+k})));
}
async function saveSettings(next,msg){
  const prev=S;S=next;changed();
  const ok=await run(sb.from("settings").upsert({user_id:user.id,data:S,updated_at:new Date().toISOString()}),msg);
  if(!ok){S=prev;changed()}
  return !!ok;
}
async function removeRow(table,list,row,msg){if(await run(sb.from(table).delete().eq("id",row.id),msg)){const i=list.indexOf(row);if(i>=0)list.splice(i,1);changed();return true}return false}

/* ================= routing ================= */
const VIEWS=["home","prep","money","docs","settings"];
function route(){
  let v=(location.hash||"").slice(1);
  if(v==="spend"||v==="earn"){moneyTab=v;v="money"}
  if(!VIEWS.includes(v))v="home";
  VIEWS.forEach(x=>$("v-"+x).hidden=x!==v);
  document.querySelectorAll(".tabbar a").forEach(a=>{if(a.dataset.v===v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(v==="settings")$("avatar").setAttribute("aria-current","page");else $("avatar").removeAttribute("aria-current");
  if(v==="money")renderMoney();
  if(v==="docs")refreshSigned();
  window.scrollTo({top:0});
}
addEventListener("hashchange",route);
const go = v => {if(location.hash==="#"+v)route();else location.hash=v};

/* ================= derived ================= */
function tripCalc(){
  const t=today(),{start,end}=S,budget=+S.budget||0;
  const tripDays=start&&end?dayDiff(start,end)+1:0;
  const spent=sum(expenses,x=>x.ils);
  const spentToday=sum(expenses.filter(x=>x.date===t),x=>x.ils);
  const inTrip=!!(start&&t>=start&&(!end||t<=end));
  const before=!!(start&&t<start);
  const elapsed=start&&t>=start?Math.min(dayDiff(start,t)+1,tripDays||1e9):0;
  const remainingIncl=inTrip&&end?dayDiff(t,end)+1:before?tripDays:0;
  const onTrip=start?sum(expenses.filter(x=>x.date>=start&&x.cat!=="טיסות"),x=>x.ils):0;
  const avg=elapsed?onTrip/elapsed:0, left=budget-spent;
  const allowToday=inTrip&&budget&&remainingIncl?(left+spentToday)/remainingIncl:0;
  const plannedDaily=budget&&tripDays?budget/tripDays:0;
  return{t,tripDays,spent,spentToday,inTrip,before,elapsed,remainingIncl,avg,left,budget,allowToday,plannedDaily};
}
function saveCalc(){
  const fromIncome=sum(income,r=>r.saved),fromFunds=sum(funds(),fundIls),saved=fromIncome+fromFunds,g=goal(),t=today(),cm=ym(t);
  const months=[];for(let i=5;i>=0;i--){const d=new Date(t+"T00:00");d.setDate(1);d.setMonth(d.getMonth()-i);months.push(d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"))}
  const byM={};income.forEach(r=>{const k=ym(r.date);const m=byM[k]??={amt:0,sv:0,h:0};m.amt+=+r.amount||0;m.sv+=+r.saved||0;m.h+=+r.hours||0});
  const past=months.slice(0,5).map(k=>byM[k]?.sv||0).filter(Boolean);
  const avgSave=past.length?past.reduce((a,b)=>a+b,0)/past.length:(byM[cm]?.sv||0);
  let eta="";
  if(g&&saved>=g)eta="הגעתם ליעד! כל שקל מעכשיו הוא בונוס לטיול.";
  else if(g){const need=g-saved;
    if(S.goalDate){const mLeft=dayDiff(t,S.goalDate)/30.44;eta=mLeft>.3?`עוד ${ils(need)}. כדי להגיע עד ${hDate(S.goalDate,{day:"numeric",month:"long"})} צריך לשים בצד כ-${ils(need/mLeft)} בחודש.`:`עוד ${ils(need)}, ותאריך היעד כבר כאן.`}
    else if(avgSave>0)eta=`עוד ${ils(need)}. בקצב של ${ils(avgSave)} בחודש, תגיעו בעוד כ-${fmt(need/avgSave,1)} חודשים.`;
    else eta=`עוד ${ils(need)} עד היעד. ההכנסה הראשונה מתחילה למלא את הצנצנת.`}
  return{saved,fromIncome,fromFunds,g,months,byM,cm,eta,cur:byM[cm]||{amt:0,sv:0,h:0}};
}
function docState(d){
  if(!d.expires)return null;const t=today(),left=dayDiff(t,d.expires);
  if(left<0)return{cls:"bad",text:"פג תוקף"};
  if(d.type==="דרכון"&&S.end&&d.expires<addMonths(S.end,6))return{cls:"bad",text:"פחות מ-6 חודשים"};
  if(S.end&&d.expires<S.end)return{cls:"warn",text:"פג באמצע הטיול"};
  if(left<60)return{cls:"warn",text:`עוד ${left} ימים`};
  return{cls:"good",text:"בתוקף"};
}

/* ================= HOME ================= */
function greeting(){const h=new Date().getHours();return h<5?"לילה טוב":h<12?"בוקר טוב":h<17?"צהריים טובים":h<22?"ערב טוב":"לילה טוב"}
function barcode(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);
  const bars=[];for(let i=0;i<34;i++){h=Math.imul(h^(h>>>13),1274126177);bars.push(el("i",{style:{width:(1+((h>>>0)%4))+"px"}}))}return bars}
function renderHome(){
  const name=S.name||user?.user_metadata?.name||"";
  $("hello").textContent=name?`${greeting()}, ${name}`:greeting();
  $("pRoute").textContent=(S.route||"TLV → ASIA").toUpperCase();
  $("pStart").textContent=hDate(S.start);$("pEnd").textContent=hDate(S.end);
  const T=tripCalc(),V=saveCalc();
  $("pLen").textContent=T.tripDays?`${T.tripDays} ימים`:"—";
  if(S.start){const d=dayDiff(T.t,S.start);
    if(d>0){$("pCount").textContent=fmt(d);$("pCountLbl").textContent=d===1?"יום להמראה!":"ימים להמראה"}
    else if(T.inTrip){$("pCount").textContent=fmt(1-d);$("pCountLbl").textContent=T.tripDays?`יום בטיול מתוך ${T.tripDays}`:"יום בטיול"}
    else{$("pCount").textContent="✓";$("pCountLbl").textContent="ברוכים השבים"}}
  else{$("pCount").textContent="?";$("pCountLbl").textContent="מתי טסים? הגדירו בהגדרות"}
  if(user&&!$("barcode").childElementCount)$("barcode").replaceChildren(...barcode(user.id));

  // during the trip: today's allowance
  const tc=$("todayCard");tc.hidden=!(T.inTrip&&T.budget);
  if(!tc.hidden){const rem=T.allowToday-T.spentToday;
    tc.replaceChildren(el("div",{class:"today"},
      el("div",{class:"today-row"},el("span",{class:"eyebrow",text:"היום מותר לכם עוד"}),el("button",{class:"btn sm coral",type:"button",text:"+ הוצאה",onclick:()=>openSheet("expense")})),
      el("div",{class:"today-big",style:{color:rem<0?"var(--bad)":"var(--coral)"},text:ils(rem)}),
      el("div",{class:"meter",style:{background:"var(--coral-soft)"}},el("i",{style:{width:clamp(T.spentToday/(T.allowToday||1))*100+"%",background:"var(--coral)"}})),
      el("small",{class:"eyebrow",text:`הוצאתם היום ${ils(T.spentToday)} מתוך ${ils(T.allowToday)} ליום · ≈ ${fmt(rem/rate(S.defaultCur))} ${S.defaultCur}`})))}

  const done=tasks.filter(t=>t.done).length,pp=tasks.length?done/tasks.length:0;
  const warnDocs=docs.filter(d=>{const s=docState(d);return s&&s.cls!=="good"});
  const docP=docs.length?(docs.length-warnDocs.length)/docs.length:0;
  const takeoffP=S.start?(T.t>=S.start?1:0):0;
  const stops=[
    {c:"--lagoon",p:V.g?clamp(V.saved/V.g):0,icon:"coin",t:"קופת הטיול",s:V.g?`${ils(V.saved)} מתוך ${ils(V.g)}`:"הגדירו יעד חיסכון",v:V.g?Math.round(clamp(V.saved/V.g)*100)+"%":"",href:"#earn"},
    {c:"--mango",p:pp,icon:"pack",t:"התרמיל",s:tasks.length?(done===tasks.length?"הכל ארוז":`עוד ${tasks.length-done} דברים לסדר`):"אין משימות",v:Math.round(pp*100)+"%",href:"#prep"},
    {c:"--indigo",p:docP,icon:"passport",t:"תיק המסמכים",s:docs.length?(warnDocs.length?`${warnDocs.length} דורשים טיפול`:`${docs.length} מסמכים, הכל תקין`):"עוד לא הועלו מסמכים",v:docs.length?String(docs.length):"",href:"#docs"},
    {c:"--coral",p:takeoffP,icon:"takeoff",t:"המראה",s:S.start?hDate(S.start,{weekday:"long",day:"numeric",month:"long"}):"עוד לא נקבע תאריך",v:S.start&&T.t<S.start?`${dayDiff(T.t,S.start)} ימים`:"",href:S.start?"#home":"#settings"}];
  renderMap([{c:"--jungle",p:1,icon:"check",t:"יוצאים לדרך",s:"ההחלטה התקבלה",v:"",href:"#settings"},stops[1],stops[2],stops[0],stops[3]]);

  const al=[];
  warnDocs.forEach(d=>{const s=docState(d);al.push([s.cls,`${d.title}: ${s.text==="פחות מ-6 חודשים"?"הדרכון צריך להיות בתוקף 6 חודשים אחרי החזרה":s.text}`,"#docs"])});
  if(!S.start)al.push(["warn","עוד לא בחרתם תאריכים. הגדירו אותם כדי לראות ספירה לאחור ותקציב יומי","#settings"]);
  if(T.budget&&T.spent>T.budget)al.push(["bad",`חרגתם מהתקציב ב-${ils(T.spent-T.budget)}`,"#spend"]);
  else if(T.inTrip&&T.avg&&T.allowToday&&T.avg>T.allowToday*1.15)al.push(["warn",`הממוצע היומי שלכם (${ils(T.avg)}) גבוה ממה שנשאר ליום (${ils(T.allowToday)})`,"#spend"]);
  if(V.g&&T.before&&V.saved<V.g&&dayDiff(T.t,S.start)<45)al.push(["warn",`עוד ${dayDiff(T.t,S.start)} ימים לטיסה, וחסרים ${ils(V.g-V.saved)} ליעד`,"#earn"]);
  $("alertCard").hidden=!al.length;
  $("alerts").replaceChildren(...al.map(([c,t,h])=>el("a",{class:"alert "+c,href:h},ico("alert"),el("span",{text:t}))));
  $("docDot").hidden=!warnDocs.length;$("docDot").textContent=warnDocs.length;
  const initial=(name||user?.email||"?").trim().charAt(0).toUpperCase();$("avatar").textContent=initial;
}

/* ================= PREP ================= */
async function toggleTask(t,cb){const done=cb.checked;t.done=done;cb.classList.remove("pop");void cb.offsetWidth;cb.classList.add("pop");
  const cat=t.cat||"אחר",items=tasks.filter(x=>(x.cat||"אחר")===cat);if(done&&items.every(x=>x.done))justPacked.add(cat);
  setTimeout(changed,done?260:0);
  if(!(await run(sb.from("tasks").update({done}).eq("id",t.id)))){t.done=!done;changed()}}
// adventure map: stations bottom→top along a winding trail
const MAP_PTS=[[22,90],[70,74],[28,55],[72,36],[40,12]];
const MAP_SEGS=["M70 396 C180 400 260 360 224 326","M224 326 C188 292 60 270 90 242","M90 242 C120 214 270 190 230 158","M230 158 C190 126 120 70 128 53"];
const MAP_DECO=`<path class="deco" d="M252 128 l18 -26 l14 18 l10 -12 l18 26z"/><path class="deco" d="M264 110 l6 -8 l5 6"/>
<path class="deco" d="M292 300 v-34 M292 266 q-14 -4 -22 6 M292 266 q14 -6 22 4 M292 266 q-6 -12 -18 -14 M292 266 q8 -12 20 -12"/>
<path class="deco" d="M200 420 q10 -6 20 0 t20 0 t20 0 M230 432 q10 -6 20 0 t20 0"/>
<path class="deco" d="M150 300 q6 -5 12 0 t12 0"/>
<g class="deco" transform="translate(40 52)"><circle r="16"/><path d="M0 -24 L4 -4 L0 0 L-4 -4Z M0 24 L4 4 L0 0 L-4 4Z M-24 0 L-4 -4 L0 0 L-4 4Z M24 0 L4 -4 L0 0 L4 4Z"/></g>
<text class="deco-t" x="40" y="96" text-anchor="middle">צפון</text>
<path class="x" d="M150 26 l12 12 M162 26 l-12 12"/>`;
function renderMap(st){
  const here=st.findIndex(s=>s.p<1);
  const svg=`<svg viewBox="0 0 320 440" aria-hidden="true">${MAP_DECO}${MAP_SEGS.map((d,k)=>`<path class="trail${st[k+1]?.p>=1?" done":""}" d="${d}"/>`).join("")}</svg>`;
  const box=$("route");box.innerHTML=svg;
  st.forEach((s,k)=>{const [x,y]=MAP_PTS[k];
    box.append(el("a",{class:"spot "+(x<50?"r":"l")+(s.p>=1?" done":"")+(k===here?" here":""),href:s.href,style:{left:x+"%",top:y+"%","--c":cssVar(s.c)},"aria-label":`${s.t}: ${s.s}`},
      el("span",{class:"pin"},s.p>=1?ico("check"):ico(s.icon)),
      el("span",{class:"lbl"},el("b",{text:s.t}),el("small",{text:s.s}),s.v&&s.p<1?el("span",{class:"v",text:s.v}):null)))});
}
function renderPrep(){
  const done=tasks.filter(t=>t.done).length,p=tasks.length?done/tasks.length:0;
  $("packPct").textContent=Math.round(p*100)+"%";
  $("packSub").textContent=!tasks.length?"התרמיל ריק":done===tasks.length?"הכל ארוז. אפשר לטוס!":`${done} מתוך ${tasks.length} דברים מוכנים`;
  const h=108*p;$("bagFill").setAttribute("y",String(134-h));$("bagFill").setAttribute("height",String(h));
  $("bagWave").style.transform=`translateY(${-h}px)`;$("bagWave").style.opacity=p>0&&p<1?"1":"0";
  const open=tasks.length-done;
  $("prepFilter").replaceChildren(...[["הכל",tasks.length],["נשארו",open]].map(([c,n])=>el("button",{class:"chip",type:"button","aria-pressed":String(prepFilter===c),onclick:()=>{prepFilter=c;renderPrep()}},c,el("span",{class:"n",text:String(n)}))));
  if(!tasks.length){$("pockets").replaceChildren(el("div",{class:"pocket"},loaded?emptyState("pack","התרמיל ריק. מה הדבר הראשון שצריך לסדר?","+ משימה ראשונה","task","mango"):el("div",{class:"empty",text:"טוען…"})));return}
  const cats=[...new Set([...PREP_CATS,...tasks.map(t=>t.cat||"אחר")])];
  const cards=cats.map(c=>{
    let items=tasks.filter(t=>(t.cat||"אחר")===c);if(!items.length)return null;
    const d=items.filter(t=>t.done).length,full=d===items.length;
    if(prepFilter==="נשארו")items=items.filter(t=>!t.done);
    if(!items.length)return null;
    items.sort((a,b)=>(!!a.done-!!b.done)||((a.sort||0)-(b.sort||0)));
    const isOpen=openPockets.has(c)&&!(full&&prepFilter==="הכל"&&!openPockets.has("!"+c));
    const card=el("div",{class:"pocket"+(full?" full":""),"data-open":String(isOpen)});
    const head=el("button",{class:"pocket-h",type:"button","aria-expanded":String(isOpen),onclick:()=>{
        const now=card.dataset.open!=="true";card.dataset.open=String(now);head.setAttribute("aria-expanded",String(now));
        if(now){openPockets.add(c);openPockets.add("!"+c)}else{openPockets.delete(c);openPockets.delete("!"+c)}
        try{localStorage.setItem("bp:open",JSON.stringify([...openPockets]))}catch(e){}}},
      el("span",{class:"pocket-ico"},ico(PREP[c]||"dots")),el("b",{text:c}),
      full?el("span",{class:"stamp mango"+(justPacked.has(c)?" fresh":""),text:"ארוז!"}):el("small",{text:`${d}/${items.length+(prepFilter==="נשארו"?d:0)}`}),
      el("span",{class:"chev"},ico("chev")));
    justPacked.delete(c);
    card.append(head,el("div",{class:"items"},...items.map(t=>{const id="cb-"+t.id;
      const cb=el("input",{type:"checkbox",class:"check",id,checked:!!t.done});cb.addEventListener("change",()=>toggleTask(t,cb));
      return el("div",{class:"item"+(t.done?" done":"")},cb,el("label",{for:id,text:t.text}),delBtn("מחיקת "+t.text,()=>removeRow("tasks",tasks,t,"נמחק")))})));
    return card}).filter(Boolean);
  $("pockets").replaceChildren(...(cards.length?cards:[el("div",{class:"pocket"},emptyState("check","אין כלום פתוח. התרמיל מוכן!"))]));
}

/* ================= MONEY ================= */
document.querySelectorAll("#moneySeg button").forEach(b=>b.addEventListener("click",()=>{moneyTab=b.dataset.m;renderMoney();history.replaceState(null,"","#"+moneyTab)}));
function renderMoney(){
  document.querySelectorAll("#moneySeg button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.m===moneyTab)));
  $("spendPane").hidden=moneyTab!=="spend";$("earnPane").hidden=moneyTab!=="earn";
}
function gauge(p,color){
  const len=Math.PI*100,svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 240 128");svg.setAttribute("class","gauge");svg.setAttribute("aria-hidden","true");
  const mk=(cls,dash)=>{const pa=document.createElementNS("http://www.w3.org/2000/svg","path");pa.setAttribute("d","M20 116 A100 100 0 0 1 220 116");pa.setAttribute("class",cls);if(dash!=null)pa.setAttribute("stroke-dasharray",`${dash} ${len}`);return pa};
  const v=mk("val",len*clamp(p));if(color)v.style.stroke=color;svg.append(mk("trk"),v);return svg}
function renderSpend(){
  const T=tripCalc(),gc=$("gaugeCard");
  if(T.inTrip&&T.budget){const rem=T.allowToday-T.spentToday,over=rem<0;
    gc.replaceChildren(gauge(T.spentToday/(T.allowToday||1),over?"var(--bad)":null),el("div",{class:"gauge-num",style:{color:over?"var(--bad)":""},text:ils(rem)}),el("div",{class:"gauge-lbl",text:over?"חריגה מהתקציב של היום":"נשאר להיום"}),
      el("div",{class:"gauge-sub",text:`הוצאתם היום ${ils(T.spentToday)} מתוך ${ils(T.allowToday)} · ≈ ${fmt(rem/rate(S.defaultCur))} ${S.defaultCur}`}))}
  else if(T.budget){
    gc.replaceChildren(gauge(T.spent/T.budget,T.spent>T.budget?"var(--bad)":null),el("div",{class:"gauge-num",text:ils(T.left)}),el("div",{class:"gauge-lbl",text:"נשאר מהתקציב"}),
      el("div",{class:"gauge-sub",text:T.plannedDaily?`תקציב יומי מתוכנן: ${ils(T.plannedDaily)} ≈ ${fmt(T.plannedDaily/rate(S.defaultCur))} ${S.defaultCur}`:"הגדירו תאריכים כדי לראות תקציב יומי"}))}
  else gc.replaceChildren(gauge(0),el("div",{class:"gauge-num",text:ils(T.spent)}),el("div",{class:"gauge-lbl",text:"הוצאתם עד עכשיו"}),el("a",{class:"link",href:"#settings",text:"הגדירו תקציב כדי לדעת כמה מותר ביום ←"}));
  $("spendStats").replaceChildren(stat("סה״כ הוצאות",ils(T.spent),`${expenses.length} קבלות`),stat("נשאר",T.budget?ils(T.left):"—",T.budget?`מתוך ${ils(T.budget)}`:""),stat("ממוצע ליום",T.avg?ils(T.avg):"—",T.avg?"בלי טיסות":"מתחיל ביציאה"));
  const by={};expenses.forEach(x=>by[x.cat||"אחר"]=(by[x.cat||"אחר"]||0)+(+x.ils||0));
  const rows=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  const col=c=>cssVar((EXP[c]||EXP["אחר"])[1]);
  $("stack").replaceChildren(...rows.map(([c,v])=>el("i",{title:`${c}: ${ils(v)}`,style:{flexGrow:String(v),background:col(c)}})));
  $("stackLegend").replaceChildren(...(rows.length?rows.map(([c,v])=>el("li",{},el("i",{style:{background:col(c)}}),el("span",{text:c}),el("b",{text:`${Math.round(v/T.spent*100)}%`}))):[el("li",{},el("span",{class:"eyebrow",text:"הפילוח יופיע אחרי ההוצאה הראשונה"}))]));
  if(!expenses.length){$("receipts").replaceChildren(el("div",{class:"card"},loaded?emptyState("ticket","עוד אין קבלות. כל הוצאה שתוסיפו תומר לשקלים לבד.","+ הוצאה ראשונה","expense","coral"):el("div",{class:"empty",text:"טוען…"})));return}
  const days={};[...expenses].sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.created_at||"").localeCompare(a.created_at||"")).forEach(x=>(days[x.date]??=[]).push(x));
  $("receipts").replaceChildren(...Object.entries(days).map(([d,xs])=>el("div",{class:"receipt"},
    el("div",{class:"receipt-h"},el("span",{text:d===T.t?"היום":hDate(d,{weekday:"long",day:"numeric",month:"long"})}),el("span",{text:ils(sum(xs,x=>x.ils))})),
    ...xs.map(x=>{const [ic,cv]=EXP[x.cat]||EXP["אחר"];
      return el("div",{class:"line"},el("span",{class:"line-ico",style:{background:cssVar(cv)}},ico(ic)),
        el("div",{class:"line-t"},el("b",{text:x.note||x.cat}),el("small",{text:x.note?x.cat:""})),
        el("div",{class:"line-m"},ils(x.ils),x.cur!=="ILS"?el("small",{text:`${fmt(x.amount,2)} ${x.cur}`}):null),
        delBtn("מחיקת הוצאה",()=>removeRow("expenses",expenses,x,"ההוצאה נמחקה")))}))));
}
const COINS=[[30,116],[46,118],[62,116],[78,117],[38,108],[54,109],[70,108],[30,100],[46,101],[62,100],[78,99],[38,92],[54,93],[70,91],[46,84],[62,84],[30,84],[78,83],[54,76],[38,76],[70,76],[46,68],[62,68]];
function renderEarn(){
  const V=saveCalc(),p=V.g?clamp(V.saved/V.g):0;
  $("jSaved").textContent=ils(V.saved);
  $("jGoal").textContent=V.g?`${Math.round(p*100)}% מתוך ${ils(V.g)}${S.goal?"":" (התקציב)"}`:"הגדירו יעד חיסכון בהגדרות";
  $("jBar").style.width=p*100+"%";$("jEta").textContent=V.eta;
  const top=124-88*p;$("jarFill").setAttribute("y",String(top));$("jarFill").setAttribute("height",String(124-top));
  const ns="http://www.w3.org/2000/svg";$("coins").replaceChildren(...COINS.filter(([,y])=>y-5>top).map(([x,y])=>{const c=document.createElementNS(ns,"circle");c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r","6");return c}));
  $("earnStats").replaceChildren(stat("הכנסה החודש",ils(V.cur.amt),V.cur.h?`${fmt(V.cur.h,1)} שעות`:""),stat("לקופה החודש",ils(V.cur.sv),V.cur.amt?`${Math.round(V.cur.sv/V.cur.amt*100)}% מההכנסה`:""),stat("שכר ממוצע",V.cur.h?ils(V.cur.amt/V.cur.h):"—",V.cur.h?"לשעה החודש":""));
  const max=Math.max(...V.months.map(k=>V.byM[k]?.amt||0),1);
  $("months").replaceChildren(...V.months.map(k=>{const m=V.byM[k]||{amt:0,sv:0};
    return el("div",{class:"mcol"+(k===V.cm?" cur":""),title:`${hDate(k+"-01",{month:"long",year:"numeric"})}: ${ils(m.amt)}, לקופה ${ils(m.sv)}`},
      el("span",{class:"amt",text:m.amt?(m.amt>=1000?"₪"+fmt(m.amt/1000,1)+"K":ils(m.amt)):""}),
      el("div",{class:"mbar",style:{height:m.amt/max*100+"%"}},el("i",{style:{height:(m.amt?m.sv/m.amt*100:0)+"%"}})),
      el("small",{text:hDate(k+"-01",{month:"short"})}))}));
  renderFunds(V);
  $("srcList").replaceChildren(...[...new Set(income.map(r=>r.source).filter(Boolean))].map(s=>el("option",{value:s})));
  if(!income.length){$("incomeList").replaceChildren(el("div",{class:"card"},loaded?emptyState("coin","עוד אין הכנסות. כל משמרת שתוסיפו ממלאת את הצנצנת.","+ הכנסה ראשונה","income","lagoon"):el("div",{class:"empty",text:"טוען…"})));return}
  const g={};[...income].sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.created_at||"").localeCompare(a.created_at||"")).forEach(r=>(g[ym(r.date)]??=[]).push(r));
  $("incomeList").replaceChildren(...Object.entries(g).map(([k,rs])=>el("div",{class:"card",style:{marginBottom:"12px"}},
    el("div",{class:"receipt-h"},el("span",{text:hDate(k+"-01",{month:"long",year:"numeric"})}),el("span",{text:ils(sum(rs,r=>r.amount))})),
    ...rs.map(r=>el("div",{class:"line"},el("span",{class:"line-ico",style:{background:"var(--lagoon)"}},ico("coin")),
      el("div",{class:"line-t"},el("b",{text:r.source||"הכנסה"}),el("small",{text:[hDate(r.date,{day:"numeric",month:"numeric"}),r.hours?`${fmt(r.hours,2)} שעות`:"",r.note].filter(Boolean).join(" · ")})),
      el("div",{class:"line-m"},ils(r.amount),r.saved?el("small",{class:"save",text:"לקופה "+ils(r.saved)}):null),
      delBtn("מחיקת הכנסה",()=>removeRow("income",income,r,"נמחק")))))));
}

function renderFunds(V){
  const fs=funds();
  $("fundsSub").textContent=fs.length?`${ils(V.fromFunds)} כבר בצד${V.fromIncome?` · ועוד ${ils(V.fromIncome)} מהכנסות`:""}`:"כסף שכבר יש לכם: בבנק, בחיסכון, במזומן";
  $("fundsList").replaceChildren(...(fs.length?fs.map(f=>{const c=f.cur||"ILS",sg=CUR_SIGN[c]||"";
    const sub=[c!=="ILS"?`${sg}${fmt(f.amount,2)} · שער ${fmt(rate(c),3)}`:"",c==="EUR"&&rate("USD")?`≈ $${fmt(f.amount*rate("EUR")/rate("USD"),2)}`:""].filter(Boolean).join(" · ");
    return el("div",{class:"line"},el("span",{class:"line-ico",style:{background:"var(--jungle)"}},ico("coin")),
      el("div",{class:"line-t"},el("b",{text:f.label||"כסף קיים"}),el("small",{text:sub||"בשקלים"})),
      el("div",{class:"line-m"},ils(fundIls(f)),c!=="ILS"?el("small",{text:"משתנה לפי השער"}):null),
      delBtn("מחיקת "+(f.label||"סכום"),()=>saveSettings({...S,funds:fs.filter(x=>x!==f)},"נמחק")))})
    :[el("div",{class:"empty"},el("p",{text:"עוד לא הוספתם כסף קיים."}))]));
  $("liveNote").textContent=LIVE.at?`שערים עדכניים: $1 = ₪${fmt(rate("USD"),3)} · €1 = ₪${fmt(rate("EUR"),3)}`:"";
}

/* ================= DOCS ================= */
async function refreshSigned(){
  if(!sb||!navigator.onLine)return;const now=Date.now();
  const need=docs.map(d=>d.file_path).filter(p=>p&&!(signed.get(p)?.exp>now+60e3));
  if(!need.length)return;
  const {data,error}=await sb.storage.from("docs").createSignedUrls(need,3600);
  if(error){console.error(error);return}
  data.forEach(x=>{if(x.signedUrl&&x.path)signed.set(x.path,{url:x.signedUrl,exp:now+3600e3})});
  renderDocs();
}
async function deleteDoc(d){if(await removeRow("documents",docs,d,"המסמך נמחק")&&d.file_path){sb.storage.from("docs").remove([d.file_path]);signed.delete(d.file_path)}}
function renderDocs(){
  const warn=docs.filter(d=>{const s=docState(d);return s&&s.cls!=="good"}).length;
  $("docsSub").textContent=docs.length?(warn?`${docs.length} מסמכים · ${warn} דורשים טיפול`:`${docs.length} מסמכים, הכל תקין`):"כל מה שצריך להציג בגבול, במקום אחד";
  const types=DOC_TYPES.filter(t=>docs.some(d=>d.type===t));
  $("docFilter").hidden=types.length<2;
  $("docFilter").replaceChildren(...["הכל",...types].map(c=>el("button",{class:"chip",type:"button","aria-pressed":String(docFilter===c),onclick:()=>{docFilter=c;renderDocs()}},c!=="הכל"?ico(DOCT[c][0]):null,c)));
  if(!docs.length){$("docGrid").replaceChildren(el("div",{class:"card",style:{gridColumn:"1/-1"}},loaded?emptyState("passport","התיק ריק. התחילו מצילום של עמוד התמונה בדרכון.","+ מסמך ראשון","doc","indigo"):el("div",{class:"empty",text:"טוען…"})));return}
  const list=docs.filter(d=>docFilter==="הכל"||d.type===docFilter).sort((a,b)=>DOC_TYPES.indexOf(a.type)-DOC_TYPES.indexOf(b.type)||(b.created_at||"").localeCompare(a.created_at||""));
  $("docGrid").replaceChildren(...list.map(d=>{
    const [ic,cv]=DOCT[d.type]||DOCT["אחר"];
    const src=d.file_path?signed.get(d.file_path)?.url||"":"";
    const isImg=(d.content_type||"").startsWith("image/");
    const pv=el(src?"a":"div",{class:"doc-pv",href:src||null,target:src?"_blank":null,rel:src?"noopener":null,"aria-label":src?"פתיחת "+d.title:null},
      isImg&&src?el("img",{src,alt:d.title,loading:"lazy"}):d.content_type==="application/pdf"?el("span",{class:"ft",text:"PDF"}):ico(ic));
    const img=pv.querySelector("img");if(img)img.addEventListener("error",()=>img.replaceWith(ico(ic)),{once:true});
    const st=docState(d);
    return el("div",{class:"doc",style:{"--c":cssVar(cv)}},pv,st?el("span",{class:"stamp "+st.cls,text:st.text}):null,
      el("div",{class:"doc-b"},el("span",{class:"doc-type",text:d.type}),el("b",{text:d.title}),d.note?el("small",{text:d.note}):null,d.expires?el("small",{text:"בתוקף עד "+hDate(d.expires,{day:"numeric",month:"short",year:"numeric"})}):null),
      el("div",{class:"doc-f"},src?el("a",{href:src,target:"_blank",rel:"noopener",text:"פתיחה ←"}):el("small",{class:"eyebrow",text:d.file_path?"טוען…":"בלי קובץ"}),delBtn("מחיקת "+d.title,()=>deleteDoc(d))))}));
}

/* ================= SETTINGS ================= */
function renderSettings(){
  if(!document.activeElement?.closest?.("#setForm")){
    $("sName").value=S.name||"";$("sRoute").value=S.route||"";$("sStart").value=S.start||"";$("sEnd").value=S.end||"";$("sBudget").value=S.budget||"";
    $("sGoal").value=S.goal||"";$("sGoalDate").value=S.goalDate||"";$("sPct").value=S.savePct??"";$("sHourly").value=S.hourly||""}
  const keep=$("sCur").value||S.defaultCur;
  $("sCur").replaceChildren(...curList().map(c=>el("option",{value:c,text:`${c} · ${CUR_NAMES[c]||c}`})));$("sCur").value=document.activeElement===$("sCur")?keep:S.defaultCur;
  if(!document.activeElement?.closest?.("#rates"))
    $("rates").replaceChildren(...curList().filter(c=>c!=="ILS").map(c=>el("label",{class:"set-row"},
      el("span",{class:"rate-k"},el("b",{text:c}),el("small",{text:LIVE.r?.[c]?`${CUR_NAMES[c]||""} · מתעדכן אוטומטית`:`${CUR_NAMES[c]||""} · ₪100 = ${rate(c)?fmt(100/rate(c)):"—"}`})),
      el("input",{type:"number",step:"any",min:"0",inputmode:"decimal",id:"rate-"+c,value:String(rate(c)),disabled:!!LIVE.r?.[c],"aria-label":"שער "+c}))));
  if(user)$("whoami").textContent=user.email;
}
$("setForm").addEventListener("submit",e=>{e.preventDefault();
  const s=$("sStart").value,en=$("sEnd").value;if(s&&en&&en<s){toast("תאריך החזרה לפני היציאה");return}
  document.activeElement?.blur?.();
  saveSettings({...S,name:$("sName").value.trim(),route:$("sRoute").value.trim(),start:s,end:en,budget:+$("sBudget").value||0,defaultCur:$("sCur").value,
    goal:+$("sGoal").value||0,goalDate:$("sGoalDate").value,savePct:clamp(+$("sPct").value||0,0,100),hourly:+$("sHourly").value||0},"נשמר ✓")});
$("saveRates").addEventListener("click",()=>{const rates={...S.rates};
  document.querySelectorAll("[id^=rate-]").forEach(i=>{const v=+i.value;if(v>0&&!i.disabled)rates[i.id.slice(5)]=v});rates.ILS=1;
  document.activeElement?.blur?.();saveSettings({...S,rates},"השערים נשמרו")});
$("exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({exported:new Date().toISOString(),settings:S,tasks,expenses,income,documents:docs},null,2)],{type:"application/json"});
  const a=el("a",{href:URL.createObjectURL(blob),download:`backpack-${today()}.json`});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast("קובץ הגיבוי ירד")});
$("logoutBtn").addEventListener("click",async()=>{const b=$("logoutBtn");
  if(!b.classList.contains("armed")){b.classList.add("armed");b.querySelector("span").textContent="ללחוץ שוב כדי להתנתק";setTimeout(()=>{b.classList.remove("armed");b.querySelector("span").textContent="התנתקות"},3000);return}
  try{localStorage.removeItem(cacheKey())}catch(_){}await sb.auth.signOut();location.hash=""});

/* ================= SHEETS ================= */
const SHEET_TITLES={pick:"מה להוסיף?",expense:"הוצאה חדשה",income:"הכנסה חדשה",fund:"כסף שכבר יש לי",task:"משימה לתרמיל",doc:"מסמך חדש"};
let sheetKind=null,lastFocus=null;
function openSheet(kind){
  lastFocus=document.activeElement;sheetKind=kind;
  document.querySelectorAll("[data-sheet]").forEach(b=>b.hidden=b.dataset.sheet!==kind);
  $("sheetTitle").textContent=SHEET_TITLES[kind];
  ({expense:prepExpense,income:prepIncome,fund:prepFund,task:prepTask,doc:prepDoc}[kind]||(()=>{}))();
  $("scrim").hidden=false;$("sheet").hidden=false;$("sheet").scrollTop=0;
  const f={expense:"eAmt",income:"iAmt",fund:"fAmt",task:"taskText",doc:"dTitle"}[kind];
  setTimeout(()=>{if(f&&kind!=="doc")$(f).focus({preventScroll:true});else $("sheetClose").focus({preventScroll:true})},kind==="pick"?0:260);
  document.body.style.overflow="hidden";
}
function closeSheet(){$("scrim").hidden=true;$("sheet").hidden=true;sheetKind=null;document.body.style.overflow="";lastFocus?.focus?.({preventScroll:true})}
$("fab").addEventListener("click",()=>openSheet("pick"));
$("scrim").addEventListener("click",closeSheet);$("sheetClose").addEventListener("click",closeSheet);
addEventListener("keydown",e=>{if(e.key==="Escape"&&sheetKind)closeSheet()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)openSheet(b.dataset.add)});
function radioChips(box,items,val,onPick,cls="chip"){
  box.replaceChildren(...items.map(([v,label,icon,color])=>{
    const b=el("button",{class:cls,type:"button",role:"radio","aria-checked":String(v===val),onclick:()=>{box.querySelectorAll("[role=radio]").forEach(x=>x.setAttribute("aria-checked",String(x===b)));onPick(v)}});
    if(cls==="tp"){b.append(el("i",{style:{background:cssVar(color)}},ico(icon)),label)}else{if(icon)b.append(ico(icon));b.append(label)}
    return b}))}

// expense
let eCur="THB",eCat="אוכל";
function eConv(){const a=+$("eAmt").value;$("eConv").textContent=a?(eCur==="ILS"?" ":`≈ ${ils(a*rate(eCur))}`):`במטבע ${CUR_NAMES[eCur]||eCur}`}
function prepExpense(){
  eCur=S.defaultCur||"THB";$("eAmt").value="";$("eNote").value="";$("eDate").value=today();
  const main=[...new Set([S.defaultCur,"ILS","USD"])].filter(Boolean);
  const row=$("eCurRow");
  const drawCur=()=>{row.replaceChildren(...main.map(c=>el("button",{class:"chip",type:"button",role:"radio","aria-checked":String(c===eCur),text:c,onclick:()=>{eCur=c;drawCur();eConv()}})));
    const others=curList().filter(c=>!main.includes(c));
    const sel=el("select",{"aria-label":"מטבע אחר"},el("option",{value:"",text:main.includes(eCur)?"עוד…":eCur}),...others.map(c=>el("option",{value:c,text:`${c} · ${CUR_NAMES[c]||""}`})));
    sel.addEventListener("change",()=>{if(sel.value){eCur=sel.value;drawCur();eConv()}});row.append(sel)};
  drawCur();eConv();
  radioChips($("eCats"),EXP_CATS.map(c=>[c,c,EXP[c][0],EXP[c][1]]),eCat,v=>eCat=v,"tp");
}
$("eAmt").addEventListener("input",eConv);
$("expForm").addEventListener("submit",async e=>{e.preventDefault();const amount=+$("eAmt").value;if(!(amount>0)){toast("כמה זה עלה?");$("eAmt").focus();return}
  const doc={amount,cur:eCur,rate:rate(eCur),ils:Math.round(amount*rate(eCur)*100)/100,cat:eCat,date:$("eDate").value||today(),note:$("eNote").value.trim()};
  const row=await run(sb.from("expenses").insert(doc).select().single(),`נשמר · ${ils(doc.ils)}`);
  if(row){expenses.push(row);changed();closeSheet();moneyTab="spend";go("spend")}});

// income
let amtTouched=false;
function iCalc(){const h=+$("iHours").value,r=+$("iRate").value;if(h&&r&&!amtTouched)$("iAmt").value=Math.round(h*r*100)/100;
  const a=+$("iAmt").value,p=+$("iPct").value;$("iPctLbl").textContent=p+"%";$("iSaveLbl").textContent=ils(Math.round(a*p)/100)}
function prepIncome(){amtTouched=false;["iAmt","iHours","iNote","iSrc"].forEach(i=>$(i).value="");$("iRate").value=S.hourly||"";$("iDate").value=today();$("iPct").value=String(S.savePct??30);
  const last=income.slice().sort((a,b)=>(b.created_at||"").localeCompare(a.created_at||""))[0];if(last?.source)$("iSrc").value=last.source;iCalc()}
["iHours","iRate","iPct"].forEach(i=>$(i).addEventListener("input",iCalc));
$("iAmt").addEventListener("input",()=>{amtTouched=$("iAmt").value!=="";iCalc()});
$("incForm").addEventListener("submit",async e=>{e.preventDefault();const amount=+$("iAmt").value;if(!(amount>0)){toast("כמה הרווחתם?");$("iAmt").focus();return}
  const doc={date:$("iDate").value||today(),source:$("iSrc").value.trim(),hours:+$("iHours").value||0,rate:+$("iRate").value||0,amount,saved:Math.round(amount*(+$("iPct").value||0))/100,note:$("iNote").value.trim()};
  const row=await run(sb.from("income").insert(doc).select().single(),doc.saved?`${ils(doc.saved)} נכנסו לקופה 🎉`:"נשמר");
  if(row){income.push(row);changed();closeSheet();moneyTab="earn";go("earn")}});

// existing money (stored in settings.funds, valued at live rates)
let fCur="ILS";
function fConv(){const a=+$("fAmt").value;$("fConv").textContent=fCur==="ILS"?"שקלים":a?`≈ ${ils(a*rate(fCur))} לפי השער של היום`:`ב${CUR_NAMES[fCur]}`}
function prepFund(){fCur="ILS";$("fAmt").value="";$("fLabel").value="";
  const draw=()=>$("fCurRow").replaceChildren(...["ILS","USD","EUR"].map(c=>el("button",{class:"chip",type:"button",role:"radio","aria-checked":String(c===fCur),text:`${CUR_SIGN[c]} ${c}`,onclick:()=>{fCur=c;draw();fConv()}})));
  draw();fConv()}
$("fAmt").addEventListener("input",fConv);
$("fundForm").addEventListener("submit",async e=>{e.preventDefault();const amount=+$("fAmt").value;if(!(amount>0)){toast("כמה כסף יש?");$("fAmt").focus();return}
  const f={id:Date.now().toString(36),label:$("fLabel").value.trim()||"כסף קיים",amount,cur:fCur,added:today()};
  if(await saveSettings({...S,funds:[...funds(),f]},`${ils(fundIls(f))} נכנסו לקופה 🎉`)){closeSheet();moneyTab="earn";go("earn")}});

// task
let tCat="ציוד";
function prepTask(){$("taskText").value="";radioChips($("taskCats"),PREP_CATS.map(c=>[c,c,PREP[c]]),tCat,v=>tCat=v)}
$("taskForm").addEventListener("submit",async e=>{e.preventDefault();const text=$("taskText").value.trim();if(!text){$("taskText").focus();return}
  const row=await run(sb.from("tasks").insert({text,cat:tCat,done:false,sort:Date.now()}).select().single(),"נכנס לתרמיל");
  if(row){tasks.push(row);openPockets.add(tCat);changed();closeSheet();go("prep")}});

// doc
let dType="דרכון",dPreview=null;
function resetDrop(){if(dPreview)URL.revokeObjectURL(dPreview);dPreview=null;$("drop").classList.remove("has");$("drop").querySelector("img")?.remove();$("dropLbl").textContent="צלמו או בחרו קובץ";$("dropSub").textContent="תמונה או PDF · עד 20MB · לא חובה"}
function prepDoc(){["dTitle","dExp","dNote","dFile"].forEach(i=>$(i).value="");resetDrop();
  radioChips($("dTypes"),DOC_TYPES.map(c=>[c,c,DOCT[c][0]]),dType,v=>{dType=v;if(!$("dTitle").value)$("dTitle").placeholder=v})}
$("dFile").addEventListener("change",()=>{const f=$("dFile").files[0];resetDrop();if(!f)return;
  $("drop").classList.add("has");$("dropLbl").textContent=f.name;$("dropSub").textContent=`${fmt(f.size/1048576,1)}MB · לחצו כדי להחליף`;
  if(f.type.startsWith("image/")&&OK_TYPES.includes(f.type)){dPreview=URL.createObjectURL(f);$("drop").prepend(el("img",{src:dPreview,alt:""}))}
  if(!$("dTitle").value)$("dTitle").value=f.name.replace(/\.[^.]+$/,"").slice(0,80)});
$("docForm").addEventListener("submit",async e=>{e.preventDefault();
  const file=$("dFile").files[0],title=$("dTitle").value.trim()||dType;
  const btn=$("dBtn");btn.disabled=true;btn.textContent="שומר…";let path=null,type="";
  try{
    if(file){
      type=file.type||(/\.pdf$/i.test(file.name)?"application/pdf":"");
      if(!OK_TYPES.includes(type)){toast(/heic|heif/i.test(file.name+type)?"תמונות HEIC לא נתמכות. שמרו כ-JPG ונסו שוב":"אפשר להעלות רק תמונה (JPG/PNG) או PDF");return}
      if(file.size>20*1048576){toast("הקובץ גדול מ-20MB");return}
      const ext=type==="application/pdf"?"pdf":type.split("/")[1].replace("jpeg","jpg");
      path=`${user.id}/${crypto.randomUUID()}.${ext}`;
      const {error}=await sb.storage.from("docs").upload(path,file,{contentType:type,upsert:false});
      if(error){console.error(error);toast(navigator.onLine?"ההעלאה נכשלה. נסו שוב":"אין חיבור לאינטרנט");return}
    }
    const row=await run(sb.from("documents").insert({title,type:dType,expires:$("dExp").value||null,note:$("dNote").value.trim(),
      file_path:path,content_type:type||null,size:file?.size||null,file_name:file?.name||null}).select().single(),"נשמר בתיק");
    if(row){docs.unshift(row);changed();closeSheet();go("docs");refreshSigned()}
    else if(path)sb.storage.from("docs").remove([path]);
  }finally{btn.disabled=false;btn.textContent="שמירה בתיק"}});

/* ================= render ================= */
function renderAll(){renderHome();renderPrep();renderSpend();renderEarn();renderDocs();renderSettings();renderMoney()}

/* ================= auth ================= */
let mode="in";
function authMsg(t,err){$("authMsg").textContent=t||"";$("authMsg").hidden=!t;$("authMsg").classList.toggle("err",!!err)}
function setMode(m){mode=m;
  document.querySelectorAll("#authSeg button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.m===m)));
  $("authSeg").hidden=m==="reset"||m==="newpass";
  $("nameWrap").hidden=m!=="up";$("passWrap").hidden=m==="reset";$("emailWrap").hidden=m==="newpass";
  $("aPass").autocomplete=m==="in"?"current-password":"new-password";
  $("passLbl").textContent=m==="newpass"?"סיסמה חדשה (8 תווים לפחות)":m==="up"?"סיסמה (8 תווים לפחות)":"סיסמה";
  $("authBtn").textContent={in:"יוצאים לדרך",up:"יצירת חשבון",reset:"שליחת קישור לאיפוס",newpass:"שמירת הסיסמה"}[m];
  $("forgotBtn").textContent=m==="reset"?"חזרה לכניסה":"שכחתי סיסמה";$("forgotBtn").hidden=m==="newpass";
  authMsg("")}
document.querySelectorAll("#authSeg button").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.m)));
$("forgotBtn").addEventListener("click",()=>setMode(mode==="reset"?"in":"reset"));
const AUTH_ERRORS=[["invalid login","האימייל או הסיסמה לא נכונים"],["email not confirmed","צריך לאשר את האימייל. חפשו את המייל (גם בספאם) ולחצו על הקישור"],["already registered","כבר יש חשבון עם האימייל הזה. נסו להתחבר"],["password should be","הסיסמה צריכה להיות באורך 8 תווים לפחות"],["rate limit","יותר מדי ניסיונות. חכו כמה דקות"],["invalid email","כתובת האימייל לא תקינה"],["unable to validate email","כתובת האימייל לא תקינה"]];
const authErr=e=>{const m=(e?.message||"").toLowerCase();return(AUTH_ERRORS.find(([k])=>m.includes(k))||[0,navigator.onLine?"משהו השתבש. נסו שוב":"אין חיבור לאינטרנט"])[1]};
$("authForm").addEventListener("submit",async e=>{e.preventDefault();
  const email=$("aEmail").value.trim(),password=$("aPass").value,btn=$("authBtn");
  if(mode!=="newpass"&&!/^\S+@\S+\.\S+$/.test(email)){authMsg("הכניסו כתובת אימייל תקינה",true);$("aEmail").focus();return}
  if(mode!=="reset"&&password.length<(mode==="in"?1:8)){authMsg(mode==="in"?"הכניסו סיסמה":"הסיסמה צריכה להיות באורך 8 תווים לפחות",true);$("aPass").focus();return}
  btn.disabled=true;authMsg("");
  const redirect=location.origin+location.pathname;
  try{
    if(mode==="in"){const{error}=await sb.auth.signInWithPassword({email,password});if(error)throw error}
    else if(mode==="up"){
      const{data,error}=await sb.auth.signUp({email,password,options:{data:{name:$("aName").value.trim()},emailRedirectTo:redirect}});if(error)throw error;
      if(!data.session){setMode("in");authMsg("כמעט שם! שלחנו לך מייל לאישור. לחצו על הקישור ואז התחברו כאן.")}}
    else if(mode==="reset"){const{error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:redirect});if(error)throw error;authMsg("אם יש חשבון עם האימייל הזה, נשלח אליו קישור לאיפוס.")}
    else if(mode==="newpass"){const{error}=await sb.auth.updateUser({password});if(error)throw error;toast("הסיסמה עודכנה");history.replaceState(null,"",location.pathname);mode="in";showApp()}
  }catch(err){console.error(err);authMsg(authErr(err),true)}finally{btn.disabled=false}});

function showAuth(m="in"){closeSheet();$("app").hidden=true;$("auth").hidden=false;setMode(m)}
let booted=null;
function showApp(){
  $("auth").hidden=true;$("app").hidden=false;
  if(booted===user.id)return;booted=user.id;
  S={...DEFAULT_SETTINGS};tasks=[];expenses=[];income=[];docs=[];loaded=false;$("barcode").replaceChildren();
  loadCache();renderAll();route();loadAll();fetchLive();
}

/* ================= boot ================= */
function setOnline(){$("offline").hidden=navigator.onLine}
addEventListener("online",()=>{setOnline();if(user)loadAll()});addEventListener("offline",setOnline);setOnline();
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&user&&navigator.onLine)loadAll()});
if(!cfg.url||!cfg.anonKey||/YOUR_/.test(cfg.url+cfg.anonKey)){
  $("auth").hidden=false;$("authForm").hidden=true;$("authSeg").hidden=true;$("forgotBtn").hidden=true;
  authMsg("האפליקציה עוד לא מחוברת למסד הנתונים (config.js).",true);return;
}
sb=supabase.createClient(cfg.url,cfg.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
sb.auth.onAuthStateChange((event,session)=>{
  if(event==="PASSWORD_RECOVERY"){user=session?.user||null;showAuth("newpass");return}
  user=session?.user||null;
  if(user){if(mode!=="newpass")showApp()}
  else{booted=null;showAuth("in")}
});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
