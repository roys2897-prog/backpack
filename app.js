(() => {
"use strict";
const $ = id => document.getElementById(id);

/* ================= constants ================= */
const ICONS = {
  sun:"M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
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
  pen:"M4 20h4L19 9l-4-4L4 16zM14 6l4 4",
  pin:"M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  swap:"M7 7h12l-3-3M17 17H5l3 3",
  share:"M12 3v12M7 8l5-5 5 5M5 13v7h14v-7",
  star:"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  list:"M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  takeoff:"M2 20h20M3.5 13.5l3 1.5 4-2-5-5 2-1 7 3 4-2c1.5-.7 3 .3 2.5 1.5-.3.8-1 1.3-1.8 1.7L6 17l-3-2z"
};
const PREP = {"מסמכים":"passport","בריאות":"health","כסף":"wallet","ציוד":"pack","הזמנות":"cal","טכנולוגיה":"phone","אחר":"dots"};
const PREP_CATS = Object.keys(PREP);
const EXP = {"אוכל":["food","--mango"],"לינה":["bed","--indigo"],"תחבורה":["bus","--sky"],"טיסות":["plane","--plum"],"אטרקציות":["ticket","--sun"],"קניות":["shop","--coral"],"בריאות וביטוח":["health","--lagoon"],"אחר":["dots","--stone"]};
const EXP_CATS = Object.keys(EXP);
const DOCT = {"דרכון":["passport","--indigo"],"ויזה":["stamp","--plum"],"ביטוח":["shield","--lagoon"],"טיסה":["plane","--sky"],"לינה":["bed","--mango"],"חיסונים":["syringe","--coral"],"רישיון נהיגה":["car","--sun"],"כרטיס אשראי":["card","--stone"],"אחר":["doc","--stone"]};
const DOC_TYPES = Object.keys(DOCT);
const CUR_NAMES = {ILS:"שקל",USD:"דולר אמריקאי",EUR:"אירו",GBP:"לירה שטרלינג",CHF:"פרנק שווייצרי",CZK:"קורונה צ׳כית",HUF:"פורינט הונגרי",PLN:"זלוטי פולני",TRY:"לירה טורקית",GEL:"לארי גאורגי",
  THB:"באט תאילנדי",VND:"דונג וייטנאמי",INR:"רופי הודי",NPR:"רופי נפאלי",LAK:"קיפ לאוסי",KHR:"ריאל קמבודי",IDR:"רופיה אינדונזית",PHP:"פסו פיליפיני",MYR:"רינגיט מלזי",LKR:"רופי סרי לנקי",SGD:"דולר סינגפורי",
  JPY:"ין יפני",KRW:"וון קוריאני",CNY:"יואן סיני",TWD:"דולר טייוואני",HKD:"דולר הונג קונגי",AUD:"דולר אוסטרלי",NZD:"דולר ניו זילנדי",CAD:"דולר קנדי",
  MXN:"פסו מקסיקני",BRL:"ריאל ברזילאי",ARS:"פסו ארגנטינאי",PEN:"סול פרואני",COP:"פסו קולומביאני",CLP:"פסו צ׳יליאני",BOB:"בוליביאנו",CRC:"קולון קוסטה ריקני",
  AED:"דירהם אמירותי",EGP:"לירה מצרית",MAD:"דירהם מרוקאי",ZAR:"ראנד דרום אפריקאי",TZS:"שילינג טנזני",KES:"שילינג קנייתי"};
// ₪ per 1 unit (3 Dec 2026). Used offline; replaced by live rates whenever online.
const DEFAULT_RATES = {ILS:1,USD:3.272,EUR:3.546,GBP:4.254,CHF:3.848,CZK:0.1457,HUF:0.009596,PLN:0.8006,TRY:0.06418,GEL:1.258,
  THB:0.09599,VND:0.000125,INR:0.03508,NPR:0.02192,LAK:0.0001437,KHR:0.0008009,IDR:0.0001775,PHP:0.05106,MYR:0.784,LKR:0.009976,SGD:2.524,
  JPY:0.0203,KRW:0.002464,CNY:0.4897,TWD:0.09941,HKD:0.4171,AUD:2.168,NZD:1.773,CAD:2.293,
  MXN:0.167,BRL:0.5836,ARS:0.002022,PEN:0.9337,COP:0.0009481,CLP:0.00317,BOB:0.274,CRC:0.007339,
  AED:0.8905,EGP:0.06066,MAD:0.3227,ZAR:0.1882,TZS:0.001209,KES:0.02507};
const CUR_SIGN = {ILS:"₪",USD:"$",EUR:"€",GBP:"£"};
const REGIONS = [
  ["sea","דרום־מזרח אסיה","🏝️","THB","TLV → BKK"],["india","הודו ונפאל","🛕","INR","TLV → DEL"],
  ["east","יפן ומזרח אסיה","🗻","JPY","TLV → TYO"],["europe","אירופה","🏰","EUR","TLV → ROM"],
  ["latam","דרום ומרכז אמריקה","🦙","USD","TLV → LIM"],["na","ארה״ב וקנדה","🗽","USD","TLV → NYC"],
  ["oceania","אוסטרליה וניו זילנד","🦘","AUD","TLV → SYD"],["other","מקום אחר","🌍","USD","TLV → ?"]];
const OK_TYPES = ["image/png","image/jpeg","image/webp","image/gif","application/pdf"];
const DEFAULT_SETTINGS = {name:"",route:"",start:"",end:"",budget:0,defaultCur:"USD",goal:0,goalDate:"",savePct:30,oneWay:false,daily:0,sos:{},bookings:[],hourly:0,rates:{...DEFAULT_RATES},funds:[],journal:[],places:[]};
const STARTER_TASKS = [
  ["מסמכים","דרכון בתוקף לפחות 6 חודשים מיום החזרה"],["מסמכים","לבדוק דרישות ויזה לכל מדינה במסלול"],["מסמכים","לצלם את הדרכון ולשמור בתיק המסמכים"],
  ["מסמכים","ביטוח נסיעות כולל אופנוע וספורט אתגרי"],["מסמכים","רישיון נהיגה בינלאומי"],
  ["בריאות","ייעוץ במרפאת מטיילים וחיסונים"],["בריאות","ערכת עזרה ראשונה ותרופות קבועות"],["בריאות","קרם הגנה ודוחה יתושים"],
  ["כסף","כרטיס אשראי בלי עמלת המרה + כרטיס גיבוי"],["כסף","להודיע לבנק על הנסיעה ולבדוק משיכה בחו״ל"],["כסף","מזומן דולרים כגיבוי (שטרות חדשים)"],
  ["ציוד","תרמיל 40–50 ליטר"],["ציוד","מנעול קטן ושקיות ייבוש"],["ציוד","מגבת מיקרופייבר וסנדלים"],["ציוד","שכבה חמה לטיסות ולערבים"],
  ["הזמנות","טיסה הלוך (ולבדוק אם נדרש כרטיס יציאה)"],["הזמנות","לינה ללילות הראשונים"],
  ["טכנולוגיה","eSIM או סים מקומי"],["טכנולוגיה","מתאם חשמל אוניברסלי + סוללה ניידת"],["טכנולוגיה","להוריד מפות אופליין ואפליקציית מוניות מקומית"]
];

const TEMPLATES = {
  "טרק בנפאל":["mountain",[["ציוד","נעלי הליכה גבוהות שכבר נעלתם"],["ציוד","שק שינה עד מינוס 10"],["ציוד","מעיל פוך ומעיל גשם"],["ציוד","מקלות הליכה"],["ציוד","פנס ראש וסוללות"],["בריאות","כדורים נגד מחלת גבהים (להתייעץ עם רופא)"],["בריאות","טבליות לטיהור מים"],["מסמכים","היתר TIMS וכרטיס שמורה"],["מסמכים","ביטוח שמכסה חילוץ במסוק מעל 5,000 מ׳"],["כסף","מזומן ברופי נפאלי לטרק (אין כספומטים)"]]],
  "חופים ואיים בתאילנד":["sun",[["ציוד","בגד ים ומגבת חוף"],["ציוד","שקית אטומה לטלפון"],["ציוד","כפכפים וסנדלי שורש"],["בריאות","קרם הגנה SPF50 ידידותי לשונית"],["בריאות","אלוורה לכוויות שמש"],["בריאות","דוחה יתושים"],["ציוד","משקפת שנורקל"],["הזמנות","מעבורות בין האיים"],["כסף","מזומן לאיים הקטנים"]]],
  "אופנוע בווייטנאם":["bike",[["מסמכים","רישיון נהיגה בינלאומי עם דרגת אופנוע"],["מסמכים","ביטוח שמכסה נהיגה באופנוע"],["ציוד","קסדה טובה (או לקנות במקום)"],["ציוד","כפפות ומעיל רוח"],["ציוד","כיסוי גשם לתרמיל"],["ציוד","רצועות קשירה (בנג׳י)"],["טכנולוגיה","מתקן לטלפון על הכידון"],["טכנולוגיה","מפות אופליין של הצפון"],["בריאות","ערכת עזרה ראשונה לשריטות"]]],
  "הודו":["temple",[["מסמכים","ויזה אלקטרונית להודו"],["בריאות","חיסונים: צהבת A, טיפוס"],["בריאות","אנטיביוטיקה ותכשיר נגד שלשולים"],["בריאות","ג׳ל לחיטוי ידיים"],["ציוד","בגדים שמכסים כתפיים וברכיים"],["ציוד","סדין שינה דק"],["ציוד","מנעול ושרשרת לתרמיל ברכבות"],["הזמנות","רכבות ארוכות (נגמרות מהר)"],["טכנולוגיה","סים מקומי (צריך תמונת פספורט)"]]],
  "ערים באירופה":["castle",[["מסמכים","ביטוח נסיעות"],["כסף","כרטיס אשראי בלי עמלת המרה (אירו)"],["ציוד","נעלי הליכה נוחות לעיר"],["ציוד","מתאם חשמל אירופאי"],["הזמנות","כרטיסי רכבת בין ערים (זול יותר מראש)"],["הזמנות","הזמנת מוזיאונים ואטרקציות מראש"],["טכנולוגיה","eSIM אירופאי"],["ציוד","תיק קטן עם רוכסן נגד כייסים"]]],
  "יפן":["fuji",[["מסמכים","ביטוח נסיעות"],["הזמנות","JR Pass או כרטיסי רכבת אזוריים"],["כסף","מזומן ין (יש מקומות שלא מקבלים אשראי)"],["טכנולוגיה","eSIM או ראוטר כיס"],["טכנולוגיה","כרטיס Suica/Pasmo בטלפון"],["ציוד","גרביים בלי חורים (מורידים נעליים)"],["ציוד","שקית קטנה לזבל (אין פחים ברחוב)"],["ציוד","מתאם חשמל יפני (תקע אמריקאי)"]]],
  "דרום אמריקה":["llama",[["מסמכים","ביטוח שמכסה טרקים בגובה"],["בריאות","חיסון קדחת צהובה (וכרטיס החיסונים)"],["בריאות","כדורים נגד מחלת גבהים (להתייעץ עם רופא)"],["כסף","דולרים חדשים ושלמים להמרה"],["ציוד","שכבות חמות לרמה הגבוהה"],["ציוד","מנעול ונרתיק כסף מתחת לבגדים"],["טכנולוגיה","מילון ספרדית אופליין"],["הזמנות","כרטיסים למאצ׳ו פיצ׳ו (נגמרים מהר)"]]],
  "רואד טריפ בארה״ב":["car",[["מסמכים","ויזה לארה״ב או ESTA"],["מסמכים","רישיון נהיגה בינלאומי"],["מסמכים","ביטוח נסיעות עם כיסוי רפואי גבוה"],["הזמנות","השכרת רכב (עדיף עם ביטוח מלא)"],["הזמנות","כרטיס שנתי לפארקים הלאומיים"],["טכנולוגיה","מטען לרכב וכבל ארוך"],["טכנולוגיה","מפות אופליין לאזורים בלי קליטה"],["כסף","כרטיס אשראי לפיקדון בהשכרה"]]],
  "עונת הגשמים":["rain",[["ציוד","מעיל גשם קל"],["ציוד","כיסוי גשם לתרמיל"],["ציוד","שקיות ייבוש לבגדים"],["ציוד","נעליים שמתייבשות מהר"],["טכנולוגיה","כיסוי אטום לטלפון"],["בריאות","דוחה יתושים חזק (דנגי)"],["הזמנות","לשאיר ימי גמישות בתכנון"]]]
};
const TPL_EMOJI = {mountain:"🏔️",sun:"🏝️",bike:"🏍️",temple:"🛕",rain:"🌧️",castle:"🏰",fuji:"🗻",llama:"🦙",car:"🚗"};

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
const journal = () => Array.isArray(S.journal)?S.journal:[];
const places = () => Array.isArray(S.places)?S.places:[];
// "דף אחד" / "3 דפים" instead of "1 דפים"
const cnt=(n,one,many)=>n===1?one:`${fmt(n)} ${many}`;
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fundIls = f => (+f.amount||0)*rate(f.cur||"ILS");
async function fetchLive(){
  if(!navigator.onLine)return;
  try{const r=await fetch("https://open.er-api.com/v6/latest/ILS");const j=await r.json();
    if(j.result!=="success")return;const out={};
    curList().forEach(c=>{const v=j.rates?.[c];if(c!=="ILS"&&v>0)out[c]=+(1/v).toPrecision(4)});
    if(Object.keys(out).length){LIVE={r:out,at:Date.now()};try{localStorage.setItem("bp:live",JSON.stringify(LIVE))}catch(e){};if(user)renderAll()}
  }catch(e){console.warn("rates",e)}}
const curList = () => Object.keys({...DEFAULT_RATES,...S.rates});
const goal = () => +S.goal||+S.budget||0;
const cssVar = v => `var(${v})`;
const edBtn = (label,fn) => el("button",{class:"x ed",type:"button","aria-label":label,title:"עריכה",onclick:fn},ico("pen"));
const acts = (...b) => el("div",{class:"acts"},...b);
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
function saveCache(){try{localStorage.setItem(cacheKey(),JSON.stringify({S,tasks,expenses,income,docs,trips}))}catch(e){}}
function loadCache(){try{const c=JSON.parse(localStorage.getItem(cacheKey())||"null");if(c){S={...DEFAULT_SETTINGS,...c.S};tasks=c.tasks||[];expenses=c.expenses||[];income=c.income||[];docs=c.docs||[];trips=c.trips||[];loaded=true;return true}}catch(e){}return false}
function changed(){saveCache();renderAll()}
async function loadAll(){
  await flushQueue();
  const [s,t,e,i,d,tr]=await Promise.all([
    sb.from("settings").select("data").maybeSingle(),
    sb.from("tasks").select("*").order("sort"),
    sb.from("expenses").select("*").order("date",{ascending:false}),
    sb.from("income").select("*").order("date",{ascending:false}),
    sb.from("documents").select("*").order("created_at",{ascending:false}),
    sb.from("trips").select("*").order("created_at",{ascending:false})
  ]);
  const bad=[s,t,e,i,d].find(r=>r.error);
  if(bad){console.error(bad.error);status(navigator.onLine?"לא הצלחנו לטעון את הנתונים. משכו למטה או פתחו מחדש.":"אין חיבור — מוצג המידע האחרון שנשמר בטלפון.");return}
  status("");
  if(!s.data){await firstRun();return loadAll()}
  S={...DEFAULT_SETTINGS,...s.data.data,rates:{...DEFAULT_RATES,...(s.data.data?.rates||{})}};
  tasks=t.data;expenses=[...e.data,...pending("expenses")];income=[...i.data,...pending("income")];docs=d.data;loaded=true;
  if(!tr.error)trips=tr.data||[];
  changed();refreshSigned();
  if(!sheetKind&&$("stories").hidden&&needsWelcome()){if(storiesSeen())openSheet("welcome");else openStories(()=>openSheet("welcome"))}
  loadWeather();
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
async function removeRow(table,list,row,msg){if(row._q){qSet(qGet().filter(x=>x.row.id!==row.id));const i=list.indexOf(row);if(i>=0)list.splice(i,1);changed();toast(msg);return true}if(await run(sb.from(table).delete().eq("id",row.id),msg)){const i=list.indexOf(row);if(i>=0)list.splice(i,1);changed();return true}return false}

/* ================= routing ================= */
const VIEWS=["home","prep","money","docs","settings","journal"];
function route(){
  let v=(location.hash||"").slice(1);
  if(v==="spend"||v==="earn"){moneyTab=v;v="money"}
  if(!VIEWS.includes(v))v="home";
  VIEWS.forEach(x=>$("v-"+x).hidden=x!==v);
  document.querySelectorAll(".tabbar a").forEach(a=>{if(a.dataset.v===v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(v==="settings")$("avatar").setAttribute("aria-current","page");else $("avatar").removeAttribute("aria-current");
  if(v==="money")renderMoney();
  if(v==="docs"||v==="journal")refreshSigned();
  window.scrollTo({top:0});
}
addEventListener("hashchange",route);
const go = v => {if(location.hash==="#"+v)route();else location.hash=v};

/* ================= derived ================= */
function tripCalc(){
  const t=today(),{start,end}=S,budget=+S.budget||0;
  const oneWay=!!S.oneWay,daily=+S.daily||0;
  const tripDays=start&&end&&!oneWay?dayDiff(start,end)+1:0;
  const spent=sum(expenses,x=>x.ils);
  const spentToday=sum(expenses.filter(x=>x.date===t),x=>x.ils);
  const inTrip=!!(start&&t>=start&&(!end||t<=end));
  const before=!!(start&&t<start);
  const elapsed=start&&t>=start?Math.min(dayDiff(start,t)+1,tripDays||1e9):0;
  const remainingIncl=inTrip&&end?dayDiff(t,end)+1:before?tripDays:0;
  const onTrip=start?sum(expenses.filter(x=>x.date>=start&&x.cat!=="טיסות"),x=>x.ils):0;
  const avg=elapsed?onTrip/elapsed:0, left=budget-spent;
  const allowToday=oneWay?(inTrip?daily:0):inTrip&&budget&&remainingIncl?(left+spentToday)/remainingIncl:0;
  const plannedDaily=oneWay?daily:budget&&tripDays?budget/tripDays:0;
  return{t,tripDays,spent,spentToday,inTrip,before,elapsed,remainingIncl,avg,left,budget,allowToday,plannedDaily,oneWay,daily};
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
  const ref=S.oneWay?S.start:S.end;
  if(d.type==="דרכון"&&ref&&d.expires<addMonths(ref,6))return{cls:"bad",text:"פחות מ-6 חודשים"};
  if(!S.oneWay&&S.end&&d.expires<S.end)return{cls:"warn",text:"פג באמצע הטיול"};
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
  $("pRoute").textContent=(S.route||"TLV → ✈").toUpperCase();
  $("pStart").textContent=hDate(S.start);$("pEnd").textContent=S.oneWay?"פתוח":hDate(S.end);
  const T=tripCalc(),V=saveCalc();
  $("pLen").textContent=S.oneWay?"כיוון אחד":T.tripDays?`${T.tripDays} ימים`:"—";
  if(S.start){const d=dayDiff(T.t,S.start);
    if(d>0){$("pCount").textContent=fmt(d);$("pCountLbl").textContent=d===1?"יום להמראה!":"ימים להמראה"}
    else if(T.inTrip){$("pCount").textContent=fmt(1-d);$("pCountLbl").textContent=T.tripDays?`יום בטיול מתוך ${T.tripDays}`:"יום בטיול"}
    else{$("pCount").textContent="✓";$("pCountLbl").textContent="ברוכים השבים"}}
  else{$("pCount").textContent="?";$("pCountLbl").textContent="מתי טסים? הגדירו בהגדרות"}
  if(user&&!$("barcode").childElementCount)$("barcode").replaceChildren(...barcode(user.id));

  // the screen changes with the trip: countdown before, "today" while travelling
  const phase=T.inTrip?"trip":S.start&&T.t>S.start&&!T.inTrip&&!T.before?"after":"before";
  ["before","trip","after"].forEach(x=>$("v-home").classList.toggle("ph-"+x,x===phase));
  const hs=$("helloSub");hs.hidden=phase!=="trip";
  if(phase==="trip"){const n=dayDiff(S.start,T.t)+1;hs.textContent=T.tripDays?`יום ${n} מתוך ${T.tripDays}`:`יום ${n} בטיול`}
  const ps=places(),vis=ps.filter(p=>p.visited).length;
  $("pProg").textContent=ps.length?(vis?`${vis} מתוך ${ps.length} יעדים`:`${cnt(ps.length,"יעד אחד","יעדים")} במסלול`):"";
  $("prepMapCard").hidden=phase!=="before";

  const tc=$("todayCard");tc.hidden=!(T.inTrip&&T.allowToday);
  if(!tc.hidden){const rem=T.allowToday-T.spentToday,over=rem<0,local=S.defaultCur&&S.defaultCur!=="ILS"&&rate(S.defaultCur)?` (${fmt(Math.abs(rem)/rate(S.defaultCur))} ${S.defaultCur})`:"";
    tc.replaceChildren(el("div",{class:"today"},
      el("span",{class:"today-lbl",text:over?"חרגתם היום ב":"נשאר להיום"}),
      el("div",{class:"today-big"+(over?" over":"")},ils(Math.abs(rem)),el("small",{text:` מתוך ${ils(T.allowToday)}${local}`})),
      el("div",{class:"meter"},el("i",{style:{width:clamp(T.spentToday/(T.allowToday||1))*100+"%"}})),
      el("div",{class:"row-btns"},el("button",{class:"btn sm coral",type:"button",text:"+ הוצאה",onclick:()=>openSheet("expense")}),el("button",{class:"btn sm ghost-b",type:"button",text:"ממיר",onclick:()=>openSheet("convert")}))))}
  renderNext(T);

  const done=tasks.filter(t=>t.done).length,pp=tasks.length?done/tasks.length:0;
  const warnDocs=docs.filter(d=>{const s=docState(d);return s&&s.cls!=="good"});
  const docP=docs.length?(docs.length-warnDocs.length)/docs.length:0;
  const takeoffP=S.start?(T.t>=S.start?1:0):0;
  const stops=[
    {c:"--lagoon",p:V.g?clamp(V.saved/V.g):0,icon:"coin",t:"קופת הטיול",s:V.g?`${ils(V.saved)} מתוך ${ils(V.g)}`:"הגדירו יעד חיסכון",v:V.g?Math.round(clamp(V.saved/V.g)*100)+"%":"",href:"#earn"},
    {c:"--mango",p:pp,icon:"pack",t:"התרמיל",s:tasks.length?(done===tasks.length?"הכל ארוז":(tasks.length-done===1?"נשאר דבר אחד לסדר":`עוד ${tasks.length-done} דברים לסדר`)):"אין משימות",v:Math.round(pp*100)+"%",href:"#prep"},
    {c:"--indigo",p:docP,icon:"passport",t:"תיק המסמכים",s:docs.length?(warnDocs.length?`${warnDocs.length} דורשים טיפול`:`${cnt(docs.length,"מסמך אחד","מסמכים")}, הכל תקין`):"עוד לא הועלו מסמכים",v:docs.length?String(docs.length):"",href:"#docs"},
    {c:"--coral",p:takeoffP,icon:"takeoff",t:"המראה",s:S.start?hDate(S.start,{weekday:"long",day:"numeric",month:"long"}):"עוד לא נקבע תאריך",v:S.start&&T.t<S.start?`${dayDiff(T.t,S.start)} ימים`:"",href:S.start?"#home":"#settings"}];
  renderMap([{c:"--jungle",p:1,icon:"check",t:"יוצאים לדרך",s:"ההחלטה התקבלה",v:"",href:"#settings"},stops[1],stops[2],stops[0],stops[3]]);

  const al=[];
  warnDocs.forEach(d=>{const s=docState(d);al.push([s.cls,`${d.title}: ${s.text==="פחות מ-6 חודשים"?(S.oneWay?"הדרכון צריך להיות בתוקף 6 חודשים מיום הכניסה":"הדרכון צריך להיות בתוקף 6 חודשים אחרי החזרה"):s.text}`,"#docs"])});
  if(!S.start)al.push(["warn","עוד לא בחרתם תאריכים. הגדירו אותם כדי לראות ספירה לאחור ותקציב יומי","#settings"]);
  if(T.budget&&T.spent>T.budget)al.push(["bad",`חרגתם מהתקציב ב-${ils(T.spent-T.budget)}`,"#spend"]);
  else if(T.inTrip&&T.avg&&T.allowToday&&T.avg>T.allowToday*1.15)al.push(["warn",`הממוצע היומי שלכם (${ils(T.avg)}) גבוה ממה שנשאר ליום (${ils(T.allowToday)})`,"#spend"]);
  if(V.g&&T.before&&V.saved<V.g&&dayDiff(T.t,S.start)<45)al.push(["warn",`עוד ${dayDiff(T.t,S.start)} ימים לטיסה, וחסרים ${ils(V.g-V.saved)} ליעד`,"#earn"]);
  if(T.inTrip&&T.allowToday&&T.spentToday>T.allowToday)al.push(["bad",`היום חרגתם מהתקציב היומי ב-${ils(T.spentToday-T.allowToday)}`,"#spend"]);
  visaAlerts().forEach(r=>al.push(r));// upcoming bookings already show as lines under "today"
reminders(T).forEach(r=>al.push(r));
  renderClock();renderWeather();renderVisaCard();renderWeek(T);
  $("alertCard").hidden=!al.length;
  renderHomeJournal();
  $("alerts").replaceChildren(...al.map(([c,t,h])=>el("a",{class:"alert "+c,href:h},ico("alert"),el("span",{text:t}))));
  $("docDot").hidden=!warnDocs.length;$("docDot").textContent=warnDocs.length;
  const initial=(name||user?.email||"?").trim().charAt(0).toUpperCase();$("avatar").textContent=initial;
}

// what is coming up in the next 3 days, as notebook lines
function renderNext(T){
  const box=$("homeNext"),soon=[...bookings()].filter(b=>b.date&&b.date>=T.t&&dayDiff(T.t,b.date)<=3).sort(bkSort).slice(0,3);
  box.hidden=!soon.length;if(!soon.length){box.replaceChildren();return}
  const when=b=>{const n=dayDiff(T.t,b.date);return (n===0?"היום":n===1?"מחר":hDate(b.date,{weekday:"long"}))+(b.time?` ${b.time}`:"")};
  box.replaceChildren(...soon.map(b=>el("button",{class:"nb-row",type:"button",onclick:()=>openSheet("booking",b)},
    el("span",{class:"bk-i",text:BK_TYPES[b.kind]||"📌"}),el("span",{class:"nb-t"},el("b",{text:when(b)}),` ${b.title}`),el("span",{class:"nb-go","aria-hidden":"true",text:"‹"}))))}

/* ================= reminders ================= */
function reminders(T){
  const r=[];if(!loaded||!S.start)return r;
  const d=dayDiff(T.t,S.start),has=t=>docs.some(x=>x.type===t),open=tasks.filter(t=>!t.done).length;
  if(T.before){
    if(d===1)r.push(["warn","מחר טסים! דרכון, כרטיס טיסה, מטען לטלפון וכסף בכיס","#prep"]);
    if(d<=120&&!has("דרכון"))r.push(["warn","עוד לא שמרתם צילום של הדרכון בתיק המסמכים","#docs"]);
    if(d<=30&&!has("ביטוח"))r.push(["warn",`עוד ${d} ימים לטיסה. הזמנתם ביטוח נסיעות?`,"#docs"]);
    if(d<=7&&!has("טיסה"))r.push(["warn","כדאי לשמור את כרטיס הטיסה בתיק המסמכים","#docs"]);
    if(d<=14&&open)r.push(["warn",`עוד ${d} ימים ויש עוד ${open} דברים לסדר בתרמיל`,"#prep"]);
  }
  if(T.inTrip&&!journal().some(j=>j.date===T.t)&&new Date().getHours()>=17)r.push(["warn","איך היה היום? כתבו דף ביומן","#journal"]);
  return r;
}

/* ================= badges ================= */
const BADGES=[
  ["first-save","חיסכון ראשון","coin",(V)=>V.saved>0],
  ["save-1k","₪1,000 בקופה","coin",(V)=>V.saved>=1000],
  ["save-5k","₪5,000 בקופה","coin",(V)=>V.saved>=5000],
  ["save-10k","₪10,000 בקופה","coin",(V)=>V.saved>=10000],
  ["half-pack","חצי תרמיל","pack",()=>tasks.length>0&&tasks.filter(t=>t.done).length>=tasks.length/2],
  ["full-pack","תרמיל ארוז","pack",()=>tasks.length>0&&tasks.every(t=>t.done)],
  ["passport","דרכון בתיק","passport",()=>docs.some(d=>d.type==="דרכון")],
  ["docs-ok","תיק מסודר","shield",()=>docs.length>=3&&docs.every(d=>{const s=docState(d);return !s||s.cls==="good"})],
  ["takeoff","ממריאים!","takeoff",(V,T)=>!!S.start&&T.t>=S.start],
  ["budget","שומרים על התקציב","wallet",(V,T)=>T.inTrip&&T.elapsed>=3&&T.avg>0&&T.plannedDaily>0&&T.avg<=T.plannedDaily],
  ["page-1","דף ראשון ביומן","pen",()=>journal().length>=1],
  ["page-7","כותבים קבוע","pen",()=>journal().length>=7],
  ["place-1","יעד ראשון","pin",()=>places().some(p=>p.visited)],
  ["place-5","מטיילים אמיתיים","star",()=>places().filter(p=>p.visited).length>=5]
];
function earnedBadges(){const V=saveCalc(),T=tripCalc();return BADGES.filter(b=>{try{return b[3](V,T)}catch(e){return false}}).map(b=>b[0])}
function checkBadges(){
  if(!loaded||!user)return;const key="bp:badges:"+user.id,got=earnedBadges();
  let seen=null;try{seen=JSON.parse(localStorage.getItem(key)||"null")}catch(e){}
  if(seen){const fresh=got.filter(b=>!seen.includes(b));
    if(fresh.length){const b=BADGES.find(x=>x[0]===fresh[0]);setTimeout(()=>toast(`חותמת חדשה: ${b[1]}`),900)}}
  try{localStorage.setItem(key,JSON.stringify([...new Set([...(seen||[]),...got])]))}catch(e){}
}

/* ================= JOURNAL ================= */
const photosOf=j=>Array.isArray(j?.photos)&&j.photos.length?j.photos:j?.photo?[j.photo]:[];
const urlOf=p=>signed.get(p)?.url||"";
function photoOf(j){const p=photosOf(j)[0];return p?urlOf(p):""}
function polaroid(p){const src=urlOf(p);return el(src?"a":"div",{class:"polaroid",href:src||null,target:src?"_blank":null,rel:src?"noopener":null},src?el("img",{src,alt:"",loading:"lazy"}):el("span",{class:"eyebrow",text:"טוען תמונה…"}))}
function entryCard(j,full){
  const ph=photosOf(j);
  return el("article",{class:"page"+(full?"":" mini")},
    el("div",{class:"page-h"},el("b",{text:hDate(j.date,{weekday:"long",day:"numeric",month:"long"})}),j.place?el("span",{class:"page-place"},ico("pin"),j.place):null),
    full&&ph.length>1?el("div",{class:"pola-grid"},...ph.map(polaroid)):ph.length?polaroid(ph[0]):null,
    !full&&ph.length>1?el("small",{class:"eyebrow pola-more",text:`+${ph.length-1} תמונות`}):null,
    j.text?el("p",{class:"page-t",text:full?j.text:(j.text.length>140?j.text.slice(0,140)+"…":j.text)}):null,
    full?el("div",{class:"page-f"},acts(edBtn("עריכת הדף",()=>openSheet("entry",j)),delBtn("מחיקת הדף",()=>deleteEntry(j)))):null)}
async function deleteEntry(j){const ph=photosOf(j);if(await saveSettings({...S,journal:journal().filter(x=>x!==j)},"הדף נמחק")&&ph.length){sb.storage.from("docs").remove(ph);ph.forEach(p=>signed.delete(p))}}
function renderHomeJournal(){
  const last=[...journal()].sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.id||"").localeCompare(a.id||""))[0];
  $("homeJournal").replaceChildren(last?entryCard(last,false):el("p",{class:"page-t muted",text:"היומן עוד ריק. כל יום בטיול יכול להיות דף, עם כמה מילים ותמונה."}));
}
function renderJournal(){
  const ps=places(),vis=ps.filter(p=>p.visited).length;
  $("journalSub").textContent=`${cnt(journal().length,"דף אחד","דפים")}${ps.length?`, ביקרתם ב-${vis} מתוך ${ps.length} יעדים`:""}`;
  $("placeList").replaceChildren(...(ps.length?ps.map((p,k)=>el("div",{class:"place"+(p.visited?" done":"")},
      el("button",{class:"place-stamp",type:"button","aria-label":p.visited?`${p.name}: ביקרתי. לחיצה לביטול`:`${p.name}: לסמן שביקרתי`,
        style:{"--r":((k*37)%15-7)+"deg"},onclick:()=>togglePlace(p)},p.visited?ico("check"):String(k+1)),
      el("div",{class:"place-t"},el("b",{text:(ctry(p.country)?ctry(p.country)[0]+" ":"")+p.name}),el("small",{text:p.visited?`ביקרתי ✓ ${p.date?hDate(p.date,{day:"numeric",month:"numeric"}):""}`:"עוד בדרך"})),
      acts(ctry(p.country)?el("button",{class:"x ed info",type:"button","aria-label":"מידע על "+ctry(p.country)[1],title:"מידע על היעד",onclick:()=>openCountry(p.country)},"i"):null,edBtn("עריכת "+p.name,()=>openSheet("place",p)),delBtn("מחיקת "+p.name,()=>saveSettings({...S,places:ps.filter(x=>x!==p)},"נמחק")))))
    :[el("p",{class:"page-t muted",text:"הוסיפו את היעדים בטיול לפי הסדר. כל יעד שתגיעו אליו יקבל חותמת."})]));
  const got=new Set(earnedBadges());
  $("badgeGrid").replaceChildren(...BADGES.map(([id,t,ic],k)=>el("div",{class:"badge"+(got.has(id)?" on":""),style:{"--r":((k*53)%17-8)+"deg"},title:t},el("span",{class:"badge-i"},ico(ic)),el("small",{text:t}))));
  $("badgeCount").textContent=`${got.size}/${BADGES.length}`;
  const list=[...journal()].sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.id||"").localeCompare(a.id||""));
  $("entries").replaceChildren(...(list.length?list.map(j=>entryCard(j,true)):[el("div",{class:"card"},emptyState("pen","הדף הראשון מחכה לך. מה קרה היום?","+ דף ראשון","entry","mango"))]));
}
async function togglePlace(p){const v=!p.visited;await saveSettings({...S,places:places().map(x=>x===p?{...x,visited:v,date:v?today():""}:x)},v?`קיבלתם חותמת ב${p.name}`:"בוטל")}

// share a snapshot with family
async function shareTrip(){
  const T=tripCalc(),V=saveCalc(),vis=places().filter(p=>p.visited).map(p=>p.name),last=[...journal()].sort((a,b)=>(b.date||"").localeCompare(a.date||""))[0];
  const done=tasks.filter(t=>t.done).length,lines=[`🎒 ${S.name?S.name+" ב":"ב"}טיול ${S.route?"("+S.route+")":""}`.trim()];
  if(S.start&&T.before)lines.push(`✈️ עוד ${dayDiff(T.t,S.start)} ימים להמראה`);
  if(T.inTrip)lines.push(`🌏 יום ${dayDiff(S.start,T.t)+1} בטיול${S.oneWay?" (כרטיס לכיוון אחד 😉)":""}`);
  if(vis.length)lines.push(`📍 ביקרתי ב: ${vis.join(" ← ")}`);
  if(T.before&&tasks.length)lines.push(`🧳 התרמיל ארוז ${Math.round(done/tasks.length*100)}%`);
  if(last?.text)lines.push(`📔 מהיומן (${hDate(last.date,{day:"numeric",month:"numeric"})}): "${last.text.slice(0,200)}"`);
  const text=lines.join("\n");
  try{if(navigator.share){await navigator.share({title:"הטיול שלי",text});return}}catch(e){if(e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(text);toast("הועתק. אפשר להדביק בוואטסאפ")}catch(e){toast("השיתוף לא נתמך בדפדפן הזה")}
}
document.addEventListener("click",e=>{if(e.target.closest("[data-share]"))shareTrip()});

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
  $("packSub").textContent=!tasks.length?"התרמיל ריק":done===tasks.length?"הכל ארוז. אפשר לטוס!":(tasks.length===1?(done?"הכל מוכן":"דבר אחד לסדר"):`${done} מתוך ${tasks.length} מוכנים`);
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
      return el("div",{class:"item"+(t.done?" done":"")},cb,el("label",{for:id,text:t.text}),acts(edBtn("עריכת "+t.text,()=>openSheet("task",t)),delBtn("מחיקת "+t.text,()=>removeRow("tasks",tasks,t,"נמחק"))))})));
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
  if(T.inTrip&&T.allowToday){const rem=T.allowToday-T.spentToday,over=rem<0;
    gc.replaceChildren(gauge(T.spentToday/(T.allowToday||1),over?"var(--bad)":null),el("div",{class:"gauge-num",style:{color:over?"var(--bad)":""},text:ils(rem)}),el("div",{class:"gauge-lbl",text:over?"חריגה מהתקציב של היום":"נשאר להיום"}),
      el("div",{class:"gauge-sub",text:`הוצאתם היום ${ils(T.spentToday)} מתוך ${ils(T.allowToday)} · ≈ ${fmt(rem/rate(S.defaultCur))} ${S.defaultCur}`}))}
  else if(T.budget){
    gc.replaceChildren(gauge(T.spent/T.budget,T.spent>T.budget?"var(--bad)":null),el("div",{class:"gauge-num",text:ils(T.left)}),el("div",{class:"gauge-lbl",text:"נשאר מהתקציב"}),
      el("div",{class:"gauge-sub",text:T.plannedDaily?`תקציב יומי מתוכנן: ${ils(T.plannedDaily)} ≈ ${fmt(T.plannedDaily/rate(S.defaultCur))} ${S.defaultCur}`:S.oneWay?"בטיול בכיוון אחד: קבעו תקציב ליום בהגדרות":"הגדירו תאריכים כדי לראות תקציב יומי"}))}
  else gc.replaceChildren(gauge(0),el("div",{class:"gauge-num",text:ils(T.spent)}),el("div",{class:"gauge-lbl",text:"הוצאתם עד עכשיו"}),el("a",{class:"link",href:"#settings",text:"הגדירו תקציב כדי לדעת כמה מותר ביום ←"}));
  $("spendStats").replaceChildren(stat("סה״כ הוצאות",ils(T.spent),cnt(expenses.length,"קבלה אחת","קבלות")),stat("נשאר",T.budget?ils(T.left):"—",T.budget?`מתוך ${ils(T.budget)}`:""),stat("ממוצע ליום",T.avg?ils(T.avg):"—",T.avg?"בלי טיסות":"מתחיל ביציאה"));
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
        el("div",{class:"line-t"},el("b",{text:x.note||x.cat}),el("small",{text:[x._q?"⏳ ממתין לחיבור":"",x.note?x.cat:""].filter(Boolean).join(" · ")})),
        el("div",{class:"line-m"},ils(x.ils),x.cur!=="ILS"?el("small",{text:`${fmt(x.amount,2)} ${x.cur}`}):null),
        acts(edBtn("עריכת הוצאה",()=>openSheet("expense",x)),delBtn("מחיקת הוצאה",()=>removeRow("expenses",expenses,x,"ההוצאה נמחקה"))))}))));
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
      el("div",{class:"line-t"},el("b",{text:r.source||"הכנסה"}),el("small",{text:[r._q?"⏳ ממתין לחיבור":"",hDate(r.date,{day:"numeric",month:"numeric"}),r.hours?`${fmt(r.hours,2)} שעות`:"",r.note].filter(Boolean).join(" · ")})),
      el("div",{class:"line-m"},ils(r.amount),r.saved?el("small",{class:"save",text:"לקופה "+ils(r.saved)}):null),
      acts(edBtn("עריכת הכנסה",()=>openSheet("income",r)),delBtn("מחיקת הכנסה",()=>removeRow("income",income,r,"נמחק"))))))));
}

function renderFunds(V){
  const fs=funds();
  $("fundsSub").textContent=fs.length?`${ils(V.fromFunds)} כבר בצד${V.fromIncome?` · ועוד ${ils(V.fromIncome)} מהכנסות`:""}`:"כסף שכבר יש לכם: בבנק, בחיסכון, במזומן";
  $("fundsList").replaceChildren(...(fs.length?fs.map(f=>{const c=f.cur||"ILS",sg=CUR_SIGN[c]||"";
    const sub=[c!=="ILS"?`${sg}${fmt(f.amount,2)} · שער ${fmt(rate(c),3)}`:"",c==="EUR"&&rate("USD")?`≈ $${fmt(f.amount*rate("EUR")/rate("USD"),2)}`:""].filter(Boolean).join(" · ");
    return el("div",{class:"line"},el("span",{class:"line-ico",style:{background:"var(--jungle)"}},ico("coin")),
      el("div",{class:"line-t"},el("b",{text:f.label||"כסף קיים"}),el("small",{text:sub||"בשקלים"})),
      el("div",{class:"line-m"},ils(fundIls(f)),c!=="ILS"?el("small",{text:"משתנה לפי השער"}):null),
      acts(edBtn("עריכת "+(f.label||"סכום"),()=>openSheet("fund",f)),delBtn("מחיקת "+(f.label||"סכום"),()=>saveSettings({...S,funds:fs.filter(x=>x!==f)},"נמחק"))))})
    :[el("div",{class:"empty"},el("p",{text:"עוד לא הוספתם כסף קיים."}))]));
  $("liveNote").textContent=LIVE.at?`שערים עדכניים: $1 = ₪${fmt(rate("USD"),3)} · €1 = ₪${fmt(rate("EUR"),3)}`:"";
}

/* ================= DOCS ================= */
/* offline copies: every document file is also kept on the phone (IndexedDB), so it opens with no signal.
   Keys are the storage paths, which start with the user's id. Cleared on logout / account deletion. */
const OFF={db:null,urls:new Map(),busy:false};
function offDb(){if(!("indexedDB" in window))return Promise.reject(new Error("no idb"));
  return OFF.db||(OFF.db=new Promise((res,rej)=>{const r=indexedDB.open("bp-offline",1);r.onupgradeneeded=()=>r.result.createObjectStore("files");r.onsuccess=()=>res(r.result);r.onerror=()=>{OFF.db=null;rej(r.error)}}))}
async function offTx(mode,fn){const db=await offDb();return new Promise((res,rej)=>{const tx=db.transaction("files",mode);const r=fn(tx.objectStore("files"));tx.oncomplete=()=>res(r?.result);tx.onerror=tx.onabort=()=>rej(tx.error)})}
async function offLoad(){ // make the saved copies openable (after a restart, or with no signal)
  try{const keys=await offTx("readonly",s=>s.getAllKeys());let n=0;
    for(const k of keys){if(OFF.urls.has(k)||!docs.some(d=>d.file_path===k))continue;
      const rec=await offTx("readonly",s=>s.get(k));if(rec?.blob){OFF.urls.set(k,URL.createObjectURL(rec.blob));n++}}
    if(n)renderDocs()}catch(e){}}
async function offSync(){ // download any document not yet on the phone; drop copies of deleted ones
  if(OFF.busy||!navigator.onLine||!user)return;OFF.busy=true;let n=0;
  try{await offLoad();
    const want=new Set(docs.map(d=>d.file_path).filter(Boolean));
    const keys=await offTx("readonly",s=>s.getAllKeys());
    for(const k of keys)if(k.startsWith(user.id+"/")&&!want.has(k)){await offTx("readwrite",s=>s.delete(k));const u=OFF.urls.get(k);if(u){URL.revokeObjectURL(u);OFF.urls.delete(k)}}
    for(const d of docs){const p=d.file_path,u=p&&signed.get(p)?.url;if(!u||OFF.urls.has(p))continue;
      try{const r=await fetch(u);if(!r.ok)continue;const blob=await r.blob();if(blob.size>25e6)continue;
        await offTx("readwrite",s=>s.put({blob,type:d.content_type||blob.type,at:Date.now()},p));OFF.urls.set(p,URL.createObjectURL(blob));n++}catch(e){}}
    if(n){try{navigator.storage?.persist?.()}catch(e){}renderDocs()}
  }catch(e){}finally{OFF.busy=false}}
async function offDel(p){if(!p)return;const u=OFF.urls.get(p);if(u){URL.revokeObjectURL(u);OFF.urls.delete(p)}try{await offTx("readwrite",s=>s.delete(p))}catch(e){}}
async function offClear(){OFF.urls.forEach(u=>URL.revokeObjectURL(u));OFF.urls.clear();
  try{const db=await OFF.db;db?.close()}catch(e){}OFF.db=null;try{indexedDB.deleteDatabase("bp-offline")}catch(e){}}
/* in-app viewer for the saved copy (works with no signal) */
function openDoc(d){
  const local=OFF.urls.get(d.file_path),remote=signed.get(d.file_path)?.url;
  const isImg=(d.content_type||"").startsWith("image/");
  if(!local){if(remote)window.open(remote,"_blank","noopener");else toast("המסמך יהיה זמין כשתתחברו לאינטרנט");return}
  if(!isImg&&remote&&navigator.onLine){window.open(remote,"_blank","noopener");return}
  const close=()=>{v.remove();removeEventListener("keydown",esc)};const esc=e=>{if(e.key==="Escape")close()};
  const share=async()=>{try{const rec=await offTx("readonly",s=>s.get(d.file_path));const ext=isImg?(rec.type.split("/")[1]||"jpg"):"pdf";
    const f=new File([rec.blob],(d.title||"document").replace(/[\\/:*?"<>|]/g,"")+"."+ext,{type:rec.type});
    if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:d.title});else{const a=el("a",{href:local,download:f.name});document.body.append(a);a.click();a.remove()}}catch(e){}};
  const v=el("div",{class:"dv",role:"dialog","aria-modal":"true","aria-label":d.title},
    el("div",{class:"dv-bar"},el("b",{text:d.title}),
      el("button",{class:"btn sm ghost-b",type:"button",onclick:share},"שמירה או שליחה"),
      el("button",{class:"dv-x",type:"button","aria-label":"סגירה",onclick:close},"✕")),
    el("div",{class:"dv-body"},isImg?el("img",{src:local,alt:d.title}):el("iframe",{src:local,title:d.title})));
  document.body.append(v);addEventListener("keydown",esc);v.querySelector(".dv-x").focus()}
async function refreshSigned(){
  if(!sb||!navigator.onLine)return;const now=Date.now();
  const need=[...docs.map(d=>d.file_path),...journal().flatMap(photosOf)].filter(p=>p&&!(signed.get(p)?.exp>now+60e3));
  if(!need.length){offSync();return}
  const {data,error}=await sb.storage.from("docs").createSignedUrls(need,3600);
  if(error){console.error(error);return}
  data.forEach(x=>{if(x.signedUrl&&x.path)signed.set(x.path,{url:x.signedUrl,exp:now+3600e3})});
  renderDocs();renderJournal();renderHome();offSync();
}
async function deleteDoc(d){if(await removeRow("documents",docs,d,"המסמך נמחק")&&d.file_path){sb.storage.from("docs").remove([d.file_path]);signed.delete(d.file_path);offDel(d.file_path)}}
function renderDocs(){
  const warn=docs.filter(d=>{const s=docState(d);return s&&s.cls!=="good"}).length;
  $("docsSub").textContent=docs.length?(warn?`${cnt(docs.length,"מסמך אחד","מסמכים")}, ${warn===1?"אחד דורש טיפול":warn+" דורשים טיפול"}`:`${cnt(docs.length,"מסמך אחד","מסמכים")}, הכל תקין`):"כל מה שצריך להציג בגבול, במקום אחד";
  const types=DOC_TYPES.filter(t=>docs.some(d=>d.type===t));
  $("docFilter").hidden=types.length<2;
  $("docFilter").replaceChildren(...["הכל",...types].map(c=>el("button",{class:"chip",type:"button","aria-pressed":String(docFilter===c),onclick:()=>{docFilter=c;renderDocs()}},c!=="הכל"?ico(DOCT[c][0]):null,c)));
  if(!docs.length){$("docGrid").replaceChildren(el("div",{class:"card",style:{gridColumn:"1/-1"}},loaded?emptyState("passport","התיק ריק. התחילו מצילום של עמוד התמונה בדרכון.","+ מסמך ראשון","doc","indigo"):el("div",{class:"empty",text:"טוען…"})));return}
  const list=docs.filter(d=>docFilter==="הכל"||d.type===docFilter).sort((a,b)=>DOC_TYPES.indexOf(a.type)-DOC_TYPES.indexOf(b.type)||(b.created_at||"").localeCompare(a.created_at||""));
  $("docGrid").replaceChildren(...list.map(d=>{
    const [ic,cv]=DOCT[d.type]||DOCT["אחר"];
    const local=d.file_path?OFF.urls.get(d.file_path)||"":"";
    const src=d.file_path?local||signed.get(d.file_path)?.url||"":"";
    const isImg=(d.content_type||"").startsWith("image/");
    const pv=el(src?"button":"div",{class:"doc-pv",type:src?"button":null,onclick:src?()=>openDoc(d):null,"aria-label":src?"פתיחת "+d.title:null},
      isImg&&src?el("img",{src,alt:d.title,loading:"lazy"}):d.content_type==="application/pdf"?el("span",{class:"ft",text:"PDF"}):ico(ic));
    const img=pv.querySelector("img");if(img)img.addEventListener("error",()=>img.replaceWith(ico(ic)),{once:true});
    const st=docState(d);
    return el("div",{class:"doc",style:{"--c":cssVar(cv)}},pv,st?el("span",{class:"stamp "+st.cls,text:st.text}):null,
      el("div",{class:"doc-b"},el("span",{class:"doc-type",text:d.type}),el("b",{text:d.title}),d.note?el("small",{text:d.note}):null,d.expires?el("small",{text:"בתוקף עד "+hDate(d.expires,{day:"numeric",month:"short",year:"numeric"})}):null,
        local?el("small",{class:"off-ok",text:"✓ שמור בטלפון, נפתח גם בלי קליטה"}):null),
      el("div",{class:"doc-f"},src?el("button",{class:"doc-open",type:"button",onclick:()=>openDoc(d),text:"פתיחה ←"}):el("small",{class:"eyebrow",text:!d.file_path?"בלי קובץ":navigator.onLine?"טוען…":"ייפתח כשיהיה אינטרנט"}),acts(edBtn("עריכת "+d.title,()=>openSheet("doc",d)),delBtn("מחיקת "+d.title,()=>deleteDoc(d)))))}));
}

/* ================= SETTINGS ================= */
function renderSettings(){
  if(!document.activeElement?.closest?.("#setForm")){
    $("sName").value=S.name||"";$("sRoute").value=S.route||"";$("sStart").value=S.start||"";$("sEnd").value=S.end||"";$("sBudget").value=S.budget||"";$("sOneWay").checked=!!S.oneWay;$("sDaily").value=S.daily||"";oneWayRows()
    $("sGoal").value=S.goal||"";$("sGoalDate").value=S.goalDate||"";$("sPct").value=S.savePct??"";$("sHourly").value=S.hourly||""}
  const keep=$("sCur").value||S.defaultCur;
  $("sCur").replaceChildren(...curList().map(c=>el("option",{value:c,text:`${c} · ${CUR_NAMES[c]||c}`})));$("sCur").value=document.activeElement===$("sCur")?keep:S.defaultCur;
  // only the currencies this trip uses (main one, ones in expenses/money, $ and €)
  const used=[...new Set([S.defaultCur,...expenses.map(x=>x.cur),...funds().map(f=>f.cur),"USD","EUR"])].filter(c=>c&&c!=="ILS"&&curList().includes(c));
  $("saveRates").hidden=used.every(c=>LIVE.r?.[c]);
  if(!document.activeElement?.closest?.("#rates"))
    $("rates").replaceChildren(...used.map(c=>el("label",{class:"set-row"},
      el("span",{class:"rate-k"},el("b",{text:c}),el("small",{text:LIVE.r?.[c]?`${CUR_NAMES[c]||""} · מתעדכן אוטומטית`:`${CUR_NAMES[c]||""} · ₪100 = ${rate(c)?fmt(100/rate(c)):"—"}`})),
      el("input",{type:"number",step:"any",min:"0",inputmode:"decimal",id:"rate-"+c,value:String(rate(c)),disabled:!!LIVE.r?.[c],"aria-label":"שער "+c}))));
  if(user)$("whoami").textContent=user.email;
  renderPush();
}
$("setForm").addEventListener("submit",e=>{e.preventDefault();
  const ow=$("sOneWay").checked,s=$("sStart").value,en=ow?"":$("sEnd").value;if(s&&en&&en<s){toast("תאריך החזרה לפני היציאה");return}
  document.activeElement?.blur?.();
  saveSettings({...S,name:$("sName").value.trim(),route:$("sRoute").value.trim(),start:s,end:en,oneWay:ow,daily:+$("sDaily").value||0,budget:+$("sBudget").value||0,defaultCur:$("sCur").value,
    goal:+$("sGoal").value||0,goalDate:$("sGoalDate").value,savePct:clamp(+$("sPct").value||0,0,100),hourly:+$("sHourly").value||0},"נשמר")});
/* ---- push notifications ---- */
const pushOk=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const isIOS=()=>!/Android/i.test(navigator.userAgent)&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1));
const installed=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function b64u(s){const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0))}
async function pushSub(){if(!pushOk())return null;const r=await navigator.serviceWorker.getRegistration();return r?r.pushManager.getSubscription():null}
async function renderPush(){
  const st=$("pushState"),help=$("pushHelp"),on=$("pushOn"),off=$("pushOff"),test=$("pushTest");
  const show=(state,msg,mode)=>{st.textContent=state;help.hidden=!msg;help.textContent=msg||"";on.hidden=mode!=="off";off.hidden=test.hidden=mode!=="on"};
  if(isIOS()&&!installed())return show("צריך להתקין קודם","באייפון התראות עובדות רק מהאפליקציה שעל מסך הבית. הוסיפו את Backpack למסך הבית (שיתוף ← הוספה למסך הבית), פתחו אותה משם, וחזרו לכאן.","none");
  if(!pushOk()||!cfg.vapidPublicKey)return show("לא נתמך בדפדפן הזה","נסו מ-Chrome באנדרואיד, או מהאפליקציה שעל מסך הבית באייפון.","none");
  if(Notification.permission==="denied")return show("חסום","ההתראות נחסמו. אפשר לאשר אותן מחדש בהגדרות הטלפון ← התראות ← Backpack (או בהגדרות האתר בדפדפן).","none");
  const sub=await pushSub();
  if(sub&&Notification.permission==="granted")show("פעיל ✓","",'on');else show("כבוי","","off");
}
$("pushOn").addEventListener("click",async()=>{const b=$("pushOn");b.disabled=true;
  try{
    const perm=await Notification.requestPermission();if(perm!=="granted"){toast("לא אושרו התראות");return}
    const reg=await navigator.serviceWorker.ready;
    const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(cfg.vapidPublicKey)});
    const j=sub.toJSON();
    const ok=await run(sb.from("push_subs").upsert({endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,user_id:user.id},{onConflict:"endpoint"}),"ההתראות הופעלו");
    if(!ok)await sub.unsubscribe();
  }catch(e){console.error(e);toast("לא הצלחנו להפעיל התראות במכשיר הזה")}
  finally{b.disabled=false;renderPush()}});
$("pushOff").addEventListener("click",async()=>{const sub=await pushSub();
  if(sub){await sb.from("push_subs").delete().eq("endpoint",sub.endpoint);await sub.unsubscribe()}toast("ההתראות כובו");renderPush()});
$("pushTest").addEventListener("click",async()=>{const sub=await pushSub();if(!sub)return;
  try{const {error}=await sb.functions.invoke("daily-reminders",{body:{test:sub.endpoint}});
    if(error)throw error;toast("נשלחה התראת ניסיון. היא אמורה להופיע תוך כמה שניות")}
  catch(e){console.error(e);const reg=await navigator.serviceWorker.ready;
    reg.showNotification("Backpack 🎒",{body:"ההתראות עובדות במכשיר. (השרת עוד לא מחובר, אז התזכורות היומיות יתחילו אחרי ההגדרה ב-Supabase)",icon:"icons/icon-192.png",badge:"icons/icon-192.png"})}});

function oneWayRows(){const ow=$("sOneWay").checked;$("sEndRow").hidden=ow;$("sDailyRow").hidden=!ow}
$("sOneWay").addEventListener("change",oneWayRows);
$("saveRates").addEventListener("click",()=>{const rates={...S.rates};
  document.querySelectorAll("[id^=rate-]").forEach(i=>{const v=+i.value;if(v>0&&!i.disabled)rates[i.id.slice(5)]=v});rates.ILS=1;
  document.activeElement?.blur?.();saveSettings({...S,rates},"השערים נשמרו")});
$("exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify({exported:new Date().toISOString(),settings:S,tasks,expenses,income,documents:docs},null,2)],{type:"application/json"});
  const a=el("a",{href:URL.createObjectURL(blob),download:`backpack-${today()}.json`});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast("קובץ הגיבוי ירד")});
$("logoutBtn").addEventListener("click",async()=>{const b=$("logoutBtn");
  if(!b.classList.contains("armed")){b.classList.add("armed");b.querySelector("span").textContent="ללחוץ שוב כדי להתנתק";setTimeout(()=>{b.classList.remove("armed");b.querySelector("span").textContent="התנתקות"},3000);return}
  try{localStorage.removeItem(cacheKey())}catch(_){}await offClear();await sb.auth.signOut();location.hash=""});

/* ================= SHEETS ================= */
const SHEET_TITLES={pick:"מה להוסיף?",expense:"הוצאה חדשה",income:"הכנסה חדשה",fund:"כסף שכבר יש לי",entry:"דף ביומן",place:"יעד במסלול",convert:"ממיר מהיר",tpl:"רשימות מוכנות",task:"משימה לתרמיל",doc:"מסמך חדש",welcome:"נתחיל מהטיול",country:"מידע על היעד",sos:"כרטיס חירום 🆘",booking:"הזמנה חדשה",phrases:"מילון קטן",visa:"ספירת ימי ויזה",split:"הוצאה משותפת",stats:"סטטיסטיקת האתר"};
const EDIT_TITLES={booking:"עריכת הזמנה",expense:"עריכת הוצאה",income:"עריכת הכנסה",fund:"עריכת סכום",entry:"עריכת דף",place:"עריכת יעד",task:"עריכת משימה",doc:"עריכת מסמך"};
const SUBMIT={booking:["bkBtn","שמירת ההזמנה"],expense:["eBtn","שמירת הוצאה"],income:["iBtn","שמירת הכנסה"],fund:["fBtn","הוספה לקופה"],entry:["jBtn","שמירה ביומן"],place:["plBtn","הוספה למסלול"],task:["tBtn","הוספה לתרמיל"],doc:["dBtn","שמירה בתיק"]};
let sheetKind=null,lastFocus=null,editing=null;
function openSheet(kind,item){
  lastFocus=document.activeElement;sheetKind=kind;editing=item&&EDIT_TITLES[kind]?item:null;
  document.querySelectorAll("[data-sheet]").forEach(b=>b.hidden=b.dataset.sheet!==kind);
  $("sheetTitle").textContent=editing?EDIT_TITLES[kind]:SHEET_TITLES[kind];
  if(SUBMIT[kind])$(SUBMIT[kind][0]).textContent=editing?"שמירת השינויים":SUBMIT[kind][1];
  ({expense:prepExpense,income:prepIncome,fund:prepFund,entry:prepEntry,place:prepPlace,convert:prepConvert,tpl:prepTpl,task:prepTask,doc:prepDoc,welcome:prepWelcome,country:prepCountry,sos:prepSos,booking:prepBooking,phrases:prepPhrases,visa:prepVisa,split:prepSplit,stats:prepStats}[kind]||(()=>{}))();
  $("scrim").hidden=false;$("sheet").hidden=false;$("sheet").scrollTop=0;
  const f={split:"spDesc",booking:"bTitle",expense:"eAmt",income:"iAmt",fund:"fAmt",entry:"jText",place:"plName",convert:"cAmt",task:"taskText",doc:"dTitle"}[kind];
  setTimeout(()=>{if(f&&kind!=="doc"&&!editing)$(f).focus({preventScroll:true});else $("sheetClose").focus({preventScroll:true})},kind==="pick"?0:260);
  document.body.style.overflow="hidden";
}
function closeSheet(){if(sheetKind==="welcome")welcomeDone();$("scrim").hidden=true;$("sheet").hidden=true;sheetKind=null;editing=null;document.body.style.overflow="";lastFocus?.focus?.({preventScroll:true})}
// replace one row in a local list after an update
function swapRow(list,old,row){const i=list.findIndex(x=>x===old||(x.id!=null&&x.id===old.id));if(i>=0)list[i]=row;else list.push(row)}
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
const eRate=()=>editing&&sheetKind==="expense"&&editing.cur===eCur&&+editing.rate>0?+editing.rate:rate(eCur); // editing keeps the rate it was saved with
function eConv(){const a=+$("eAmt").value;$("eConv").textContent=a?(eCur==="ILS"?" ":`≈ ${ils(a*eRate())}`):`במטבע ${CUR_NAMES[eCur]||eCur}`}
function prepExpense(){
  const x=editing;
  eCur=x?.cur||S.defaultCur||"USD";$("eAmt").value=x?String(x.amount):"";$("eNote").value=x?.note||"";$("eDate").value=x?.date||today();if(x?.cat)eCat=x.cat;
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
  const ed=editing,r=eRate();
  const doc={amount,cur:eCur,rate:r,ils:Math.round(amount*r*100)/100,cat:eCat,date:$("eDate").value||today(),note:$("eNote").value.trim()};
  if(ed?._q){qEdit(expenses,ed,doc);closeSheet();return}
  if(ed){const row=await run(sb.from("expenses").update(doc).eq("id",ed.id).select().single(),"ההוצאה עודכנה");if(row){swapRow(expenses,ed,row);changed();closeSheet()}return}
  const row=await addRow("expenses",expenses,doc,`נשמר · ${ils(doc.ils)}`);
  if(row){changed();closeSheet();moneyTab="spend";go("spend");
    const T=tripCalc();if(doc.date===T.t&&T.allowToday&&T.spentToday>T.allowToday)setTimeout(()=>toast(`שימו לב: חרגתם היום מהתקציב ב-${ils(T.spentToday-T.allowToday)}`),2400)}});

// income
let amtTouched=false;
function iCalc(){const h=+$("iHours").value,r=+$("iRate").value;if(h&&r&&!amtTouched)$("iAmt").value=Math.round(h*r*100)/100;
  const a=+$("iAmt").value,p=+$("iPct").value;$("iPctLbl").textContent=p+"%";$("iSaveLbl").textContent=ils(Math.round(a*p)/100)}
function prepIncome(){const r=editing;amtTouched=!!r;["iAmt","iHours","iNote","iSrc"].forEach(i=>$(i).value="");$("iRate").value=S.hourly||"";$("iDate").value=today();$("iPct").value=String(S.savePct??30);
  if(r){$("iAmt").value=String(r.amount);$("iHours").value=r.hours||"";$("iRate").value=r.rate||"";$("iDate").value=r.date||today();$("iSrc").value=r.source||"";$("iNote").value=r.note||"";
    $("iPct").value=String(r.amount?Math.round((+r.saved||0)/r.amount*100):0);iCalc();return}
  const last=income.slice().sort((a,b)=>(b.created_at||"").localeCompare(a.created_at||""))[0];if(last?.source)$("iSrc").value=last.source;iCalc()}
["iHours","iRate","iPct"].forEach(i=>$(i).addEventListener("input",iCalc));
$("iAmt").addEventListener("input",()=>{amtTouched=$("iAmt").value!=="";iCalc()});
$("incForm").addEventListener("submit",async e=>{e.preventDefault();const amount=+$("iAmt").value;if(!(amount>0)){toast("כמה הרווחתם?");$("iAmt").focus();return}
  const doc={date:$("iDate").value||today(),source:$("iSrc").value.trim(),hours:+$("iHours").value||0,rate:+$("iRate").value||0,amount,saved:Math.round(amount*(+$("iPct").value||0))/100,note:$("iNote").value.trim()};
  const ed=editing;if(ed?._q){qEdit(income,ed,doc);closeSheet();return}
  if(ed){const row=await run(sb.from("income").update(doc).eq("id",ed.id).select().single(),"ההכנסה עודכנה");if(row){swapRow(income,ed,row);changed();closeSheet()}return}
  const row=await addRow("income",income,doc,doc.saved?`${ils(doc.saved)} נכנסו לקופה`:"נשמר");
  if(row){changed();closeSheet();moneyTab="earn";go("earn")}});

// existing money (stored in settings.funds, valued at live rates)
let fCur="ILS";
function fConv(){const a=+$("fAmt").value;$("fConv").textContent=fCur==="ILS"?"שקלים":a?`≈ ${ils(a*rate(fCur))} לפי השער של היום`:`ב${CUR_NAMES[fCur]}`}
function prepFund(){const f=editing;fCur=f?.cur||"ILS";$("fAmt").value=f?String(f.amount):"";$("fLabel").value=f?.label||"";
  const draw=()=>$("fCurRow").replaceChildren(...["ILS","USD","EUR"].map(c=>el("button",{class:"chip",type:"button",role:"radio","aria-checked":String(c===fCur),text:`${CUR_SIGN[c]} ${c}`,onclick:()=>{fCur=c;draw();fConv()}})));
  draw();fConv()}
$("fAmt").addEventListener("input",fConv);
$("fundForm").addEventListener("submit",async e=>{e.preventDefault();const amount=+$("fAmt").value;if(!(amount>0)){toast("כמה כסף יש?");$("fAmt").focus();return}
  const ed=editing;
  if(ed){const nf={...ed,label:$("fLabel").value.trim()||"כסף קיים",amount,cur:fCur};
    if(await saveSettings({...S,funds:funds().map(x=>x===ed?nf:x)},"הסכום עודכן"))closeSheet();return}
  const f={id:Date.now().toString(36),label:$("fLabel").value.trim()||"כסף קיים",amount,cur:fCur,added:today()};
  if(await saveSettings({...S,funds:[...funds(),f]},`${ils(fundIls(f))} נכנסו לקופה`)){closeSheet();moneyTab="earn";go("earn")}});

// journal entry (stored in settings.journal; up to 4 photos in the private docs bucket)
const MAXP=4;let jKeep=[],jNew=[];
const thumb=(src,onDel)=>el("div",{class:"jthumb"},src?el("img",{src,alt:""}):el("span",{text:"📷"}),el("button",{class:"jthumb-x",type:"button","aria-label":"הסרת התמונה",onclick:onDel},"✕"));
function jClear(){jNew.forEach(x=>x.url&&URL.revokeObjectURL(x.url));jNew=[];jKeep=[]}
function drawJPhotos(){
  jNew.forEach(x=>{if(!x.url)x.url=URL.createObjectURL(x.f)});
  const n=jKeep.length+jNew.length;
  $("jThumbs").replaceChildren(...jKeep.map(p=>thumb(urlOf(p),()=>{jKeep=jKeep.filter(x=>x!==p);drawJPhotos()})),
    ...jNew.map(x=>thumb(x.url,()=>{URL.revokeObjectURL(x.url);jNew=jNew.filter(y=>y!==x);drawJPhotos()})));
  $("jThumbs").hidden=!n;$("jDrop").hidden=n>=MAXP;$("jDropLbl").textContent=n?`הוספת עוד תמונה (${n}/${MAXP})`:"הוסיפו תמונות מהיום"}
function prepEntry(){const j=editing;$("jText").value=j?.text||"";$("jFile").value="";$("jDate").value=j?.date||today();
  jClear();jKeep=[...photosOf(j)];drawJPhotos();
  const vis=places().filter(p=>p.visited),cur=vis[vis.length-1]?.name||places().find(p=>!p.visited)?.name||"";$("jPlace").value=j?(j.place||""):cur;
  $("placeOpts").replaceChildren(...places().map(p=>el("option",{value:p.name})))}
$("jFile").addEventListener("change",()=>{const fs=[...$("jFile").files].filter(f=>f.type.startsWith("image/"));$("jFile").value="";
  const room=MAXP-jKeep.length-jNew.length;if(fs.length>room)toast(`אפשר עד ${MAXP} תמונות בדף`);
  jNew.push(...fs.slice(0,Math.max(0,room)).map(f=>({f})));drawJPhotos()});
async function shrink(file){ // resize big photos to ~1600px JPEG so they upload fast
  try{const bmp=await createImageBitmap(file);const k=Math.min(1,1600/Math.max(bmp.width,bmp.height));
    const c=document.createElement("canvas");c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(b=>r(b),"image/jpeg",.82))}catch(e){return null}}
$("entryForm").addEventListener("submit",async e=>{e.preventDefault();
  const ed=editing,text=$("jText").value.trim();if(!text&&!jKeep.length&&!jNew.length){toast("כתבו משהו או הוסיפו תמונה");$("jText").focus();return}
  const btn=$("jBtn");btn.disabled=true;btn.textContent="שומר…";const up=[];let saved=false;
  try{
    for(const x of jNew){const blob=await shrink(x.f);if(!blob){toast("את אחת התמונות אי אפשר להעלות. נסו תמונה אחרת");return}
      if(jNew.length>1)btn.textContent=`מעלה תמונה ${up.length+1} מתוך ${jNew.length}…`;
      const path=`${user.id}/j-${crypto.randomUUID()}.jpg`;
      const {error}=await sb.storage.from("docs").upload(path,blob,{contentType:"image/jpeg",upsert:false});
      if(error){console.error(error);toast(navigator.onLine?"העלאת התמונה נכשלה. נסו שוב":"אין חיבור לאינטרנט");return}
      up.push(path)}
    const photos=[...jKeep,...up],base={date:$("jDate").value||today(),place:$("jPlace").value.trim(),text,photos,photo:photos[0]||null};
    if(ed){saved=await saveSettings({...S,journal:journal().map(x=>x===ed?{...ed,...base}:x)},"הדף עודכן");
      if(saved){const gone=photosOf(ed).filter(p=>!photos.includes(p));if(gone.length){sb.storage.from("docs").remove(gone);gone.forEach(p=>signed.delete(p))}jClear();closeSheet();refreshSigned()}
      return}
    saved=await saveSettings({...S,journal:[...journal(),{id:uid(),...base}]},"הדף נשמר");
    if(saved){jClear();closeSheet();go("journal");refreshSigned()}
  }finally{if(!saved&&up.length)sb.storage.from("docs").remove(up);btn.disabled=false;btn.textContent=ed?"שמירת השינויים":"שמירה ביומן"}});

// place on the route
// place suggestions while typing (Open-Meteo geocoding: free, no key, made for search-as-you-type)
let plPick=null,plT=0,plSeq=0;
const flagOf=c=>/^[A-Z]{2}$/.test(c||"")?String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0))):"📍";
async function suggestPlaces(q){
  const my=++plSeq,cc=$("plCountry").value;
  const ask=async c=>{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=6&language=he&format=json&name=${encodeURIComponent(q)}${c?"&countryCode="+c:""}`);
    if(!r.ok)return[];const j=await r.json();return (j.results||[]).filter(x=>x.feature_code!=="PCLI"&&x.latitude!=null)};
  try{let rs=await ask(cc);if(!rs.length&&cc)rs=await ask("");
    if(my!==plSeq||$("plName").value.trim()!==q)return;
    $("plSugg").replaceChildren(...rs.map(x=>el("button",{class:"sugg-i",type:"button",role:"option",onclick:()=>pickPlace(x)},
      el("span",{class:"sugg-f",text:flagOf(x.country_code)}),el("span",{class:"sugg-t"},el("b",{text:x.name}),el("small",{text:[x.admin1&&x.admin1!==x.name?x.admin1:"",x.country].filter(Boolean).join(", ")})))));
    $("plSugg").hidden=!rs.length}
  catch(e){$("plSugg").hidden=true}}
function pickPlace(x){$("plName").value=x.name;$("plSugg").hidden=true;$("plCountry").value=COUNTRIES[x.country_code]?x.country_code:"";
  plPick={name:x.name,lat:+(+x.latitude).toFixed(4),lng:+(+x.longitude).toFixed(4)};$("plName").focus({preventScroll:true})}
$("plName").addEventListener("input",()=>{plPick=null;clearTimeout(plT);const q=$("plName").value.trim();
  if(q.length<2||!navigator.onLine){plSeq++;$("plSugg").hidden=true;return}plT=setTimeout(()=>suggestPlaces(q),300)});
$("plCountry").addEventListener("change",()=>{const q=$("plName").value.trim();if(q.length>=2&&!plPick)suggestPlaces(q)});
$("plName").addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("plSugg").hidden){e.stopPropagation();$("plSugg").hidden=true}});
const plCoords=name=>plPick&&plPick.name===name?{lat:plPick.lat,lng:plPick.lng}:null;
function prepPlace(){$("plName").value=editing?.name||"";$("plHint").hidden=!!editing;plPick=null;plSeq++;$("plSugg").hidden=true;
  const last=[...places()].reverse().find(p=>ctry(p.country));
  $("plCountry").replaceChildren(el("option",{value:"",text:"בחרו מדינה…"}),...CTRY_SORTED().map(c=>el("option",{value:c,text:`${COUNTRIES[c][0]} ${COUNTRIES[c][1]}`})));
  $("plCountry").value=editing?(editing.country||""):(last?.country||"")}
$("placeForm").addEventListener("submit",async e=>{e.preventDefault();const name=$("plName").value.trim();if(!name){$("plName").focus();return}
  const ed=editing;if(ed){if(await saveSettings({...S,places:places().map(x=>{if(x!==ed)return x;const country=$("plCountry").value;const co=plCoords(name);if(x.name===name&&(x.country||"")===country&&!co)return x;const {lat,lng,noGeo,...rest}=x;return{...rest,name,country,...(co||{})}})},"היעד עודכן"))closeSheet();return}
  if(await saveSettings({...S,places:[...places(),{id:uid(),name,country:$("plCountry").value,...(plCoords(name)||{}),visited:false,date:""}]},`${name} נוסף למסלול`)){closeSheet();go("journal")}});

// welcome: first-time setup (where, when, budget, currency)
let wRegion="";
const welKey = () => "bp:welcome:"+user?.id;
function welcomeDone(){try{localStorage.setItem(welKey(),"1")}catch(e){}}
function needsWelcome(){if(!user||!loaded||S.start||S.route||+S.budget)return false;try{return !localStorage.getItem(welKey())}catch(e){return false}}
function wOneWay(){const ow=$("wOneWay").checked;$("wEndWrap").hidden=ow;$("wBudgetLbl").textContent=ow?"תקציב ליום ₪":"תקציב לכל הטיול ₪";$("wBudget").placeholder=ow?"250":"20000"}
$("wOneWay").addEventListener("change",wOneWay);
function prepWelcome(){wRegion="";["wRoute","wStart","wEnd","wBudget"].forEach(i=>$(i).value="");$("wOneWay").checked=false;wOneWay();$("wRoute").placeholder="TLV → BKK → HAN";
  $("wCur").replaceChildren(...curList().filter(c=>c!=="ILS").map(c=>el("option",{value:c,text:`${c} · ${CUR_NAMES[c]||c}`})));$("wCur").value=S.defaultCur||"USD";
  $("wRegions").replaceChildren(...REGIONS.map(([id,name,em,cur,route])=>{const b=el("button",{class:"region",type:"button",role:"radio","aria-checked":"false",onclick:()=>{
      wRegion=id;$("wRegions").querySelectorAll(".region").forEach(x=>x.setAttribute("aria-checked",String(x===b)));$("wCur").value=cur;$("wRoute").placeholder=route}},el("span",{text:em}),name);return b}))}
$("wSkip").addEventListener("click",closeSheet);
$("welForm").addEventListener("submit",async e=>{e.preventDefault();
  const ow=$("wOneWay").checked,s=$("wStart").value,en=ow?"":$("wEnd").value;if(s&&en&&en<s){toast("תאריך החזרה לפני היציאה");return}
  const reg=REGIONS.find(r=>r[0]===wRegion),money=+$("wBudget").value||0;
  const next={...S,route:$("wRoute").value.trim()||(reg&&reg[0]!=="other"?reg[4]:S.route),start:s,end:en,oneWay:ow,budget:ow?S.budget:money,daily:ow?money:S.daily,defaultCur:$("wCur").value||S.defaultCur};
  if(await saveSettings(next,"הטיול מוכן")){closeSheet();go("home")}});

// quick converter (nothing is saved)
let cCur="",cDir="to";
function prepConvert(){cCur=S.defaultCur||"THB";cDir="to";$("cAmt").value="";drawConv();cCalc()}
function drawConv(){const main=[...new Set([S.defaultCur,"USD","EUR"])].filter(c=>c&&c!=="ILS");
  $("cCurRow").replaceChildren(...main.map(c=>el("button",{class:"chip",type:"button",role:"radio","aria-checked":String(c===cCur),text:c,onclick:()=>{cCur=c;drawConv();cCalc()}})),
    (()=>{const sel=el("select",{"aria-label":"מטבע אחר"},el("option",{value:"",text:main.includes(cCur)?"עוד…":cCur}),...curList().filter(c=>c!=="ILS"&&!main.includes(c)).map(c=>el("option",{value:c,text:`${c} · ${CUR_NAMES[c]||""}`})));
      sel.addEventListener("change",()=>{if(sel.value){cCur=sel.value;drawConv();cCalc()}});return sel})());
  $("cFrom").textContent=cDir==="to"?cCur:"₪";}
function cCalc(){const a=+$("cAmt").value,r=rate(cCur);
  if(!a||!r){$("cRes").textContent=cDir==="to"?"= ₪0":`= 0 ${cCur}`;$("cNote").textContent=`1 ${cCur} = ₪${fmt(r,4)}`;return}
  $("cRes").textContent=cDir==="to"?`= ${ils(a*r)}`:`= ${fmt(a/r,2)} ${cCur}`;$("cNote").textContent=`1 ${cCur} = ₪${fmt(r,4)} · ₪100 = ${fmt(100/r,2)} ${cCur}`}
$("cAmt").addEventListener("input",cCalc);
$("cSwap").addEventListener("click",()=>{cDir=cDir==="to"?"from":"to";drawConv();cCalc()});

// ready-made packing lists
function prepTpl(){const have=new Set(tasks.map(t=>t.text));
  $("tplList").replaceChildren(...Object.entries(TEMPLATES).map(([name,[em,items]])=>{const add=items.filter(([,t])=>!have.has(t)).length;
    return el("button",{class:"tpl",type:"button",disabled:!add,onclick:()=>addTemplate(name)},el("span",{class:"tpl-e",text:TPL_EMOJI[em]}),
      el("span",{class:"tpl-t"},el("b",{text:name}),el("small",{text:add?`${add} פריטים חדשים לתרמיל`:"כבר בתרמיל ✓"})))}))}
async function addTemplate(name){const have=new Set(tasks.map(t=>t.text)),now=Date.now();
  const rows=TEMPLATES[name][1].filter(([,t])=>!have.has(t)).map(([cat,text],k)=>({cat,text,done:false,sort:now+k}));if(!rows.length)return;
  const data=await run(sb.from("tasks").insert(rows).select(),`${cnt(rows.length,"דבר אחד נוסף","דברים נוספו")} לתרמיל`);
  if(data){tasks.push(...data);rows.forEach(r=>openPockets.add(r.cat));changed();closeSheet();go("prep")}}

// task
let tCat="ציוד";
function prepTask(){const t=editing;$("taskText").value=t?.text||"";if(t)tCat=t.cat||"אחר";radioChips($("taskCats"),PREP_CATS.map(c=>[c,c,PREP[c]]),tCat,v=>tCat=v)}
$("taskForm").addEventListener("submit",async e=>{e.preventDefault();const text=$("taskText").value.trim();if(!text){$("taskText").focus();return}
  const ed=editing;if(ed){const row=await run(sb.from("tasks").update({text,cat:tCat}).eq("id",ed.id).select().single(),"עודכן");if(row){swapRow(tasks,ed,row);openPockets.add(tCat);changed();closeSheet()}return}
  const row=await run(sb.from("tasks").insert({text,cat:tCat,done:false,sort:Date.now()}).select().single(),"נכנס לתרמיל");
  if(row){tasks.push(row);openPockets.add(tCat);changed();closeSheet();go("prep")}});

// doc
let dType="דרכון",dPreview=null;
function resetDrop(){if(dPreview)URL.revokeObjectURL(dPreview);dPreview=null;$("drop").classList.remove("has");$("drop").querySelector("img")?.remove();$("dropLbl").textContent="צלמו או בחרו קובץ";$("dropSub").textContent="תמונה או PDF · עד 20MB · לא חובה"}
function prepDoc(){["dTitle","dExp","dNote","dFile"].forEach(i=>$(i).value="");resetDrop();
  const d=editing;if(d){$("dTitle").value=d.title||"";$("dExp").value=d.expires||"";$("dNote").value=d.note||"";dType=d.type||"אחר";
    if(d.file_path){$("drop").classList.add("has");$("dropLbl").textContent=d.file_name||"יש קובץ";$("dropSub").textContent="לחצו כדי להחליף קובץ"}}
  radioChips($("dTypes"),DOC_TYPES.map(c=>[c,c,DOCT[c][0]]),dType,v=>{dType=v;if(!$("dTitle").value)$("dTitle").placeholder=v})}
$("dFile").addEventListener("change",()=>{const f=$("dFile").files[0];resetDrop();if(!f)return;
  $("drop").classList.add("has");$("dropLbl").textContent=f.name;$("dropSub").textContent=`${fmt(f.size/1048576,1)}MB · לחצו כדי להחליף`;
  if(f.type.startsWith("image/")&&OK_TYPES.includes(f.type)){dPreview=URL.createObjectURL(f);$("drop").prepend(el("img",{src:dPreview,alt:""}))}
  if(!$("dTitle").value)$("dTitle").value=f.name.replace(/\.[^.]+$/,"").slice(0,80)});
$("docForm").addEventListener("submit",async e=>{e.preventDefault();
  const ed=editing,file=$("dFile").files[0],title=$("dTitle").value.trim()||dType;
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
    if(ed){const upd={title,type:dType,expires:$("dExp").value||null,note:$("dNote").value.trim()};
      if(path)Object.assign(upd,{file_path:path,content_type:type,size:file.size,file_name:file.name});
      const row=await run(sb.from("documents").update(upd).eq("id",ed.id).select().single(),"המסמך עודכן");
      if(row){swapRow(docs,ed,row);if(path&&ed.file_path){sb.storage.from("docs").remove([ed.file_path]);signed.delete(ed.file_path);offDel(ed.file_path)}changed();closeSheet();refreshSigned()}
      else if(path)sb.storage.from("docs").remove([path]);
      return}
    const row=await run(sb.from("documents").insert({title,type:dType,expires:$("dExp").value||null,note:$("dNote").value.trim(),
      file_path:path,content_type:type||null,size:file?.size||null,file_name:file?.name||null}).select().single(),"נשמר בתיק");
    if(row){docs.unshift(row);changed();closeSheet();go("docs");refreshSigned()}
    else if(path)sb.storage.from("docs").remove([path]);
  }finally{btn.disabled=false;btn.textContent=ed?"שמירת השינויים":"שמירה בתיק"}});

/* ================= render ================= */
/* ================= COUNTRIES ================= */
// code: [flag, name, currency, plug types, emergency numbers, driving side]
const P3=(p,a,f)=>[["משטרה",p],["אמבולנס",a],["כבאות",f]];
const E1=n=>[["חירום",n]];
const EU=(f,n,c,pl)=>[f,n,c,pl,E1("112"),"R"];
const COUNTRIES={
  TH:["🇹🇭","תאילנד","THB","A B C O",[["משטרת תיירים","1155"],["משטרה","191"],["אמבולנס","1669"],["כבאות","199"]],"L"],
  VN:["🇻🇳","וייטנאם","VND","A C D",P3("113","115","114"),"R"],
  KH:["🇰🇭","קמבודיה","KHR","A C G",P3("117","119","118"),"R"],
  LA:["🇱🇦","לאוס","LAK","A B C E F",P3("1191","1195","1190"),"R"],
  ID:["🇮🇩","אינדונזיה","IDR","C F",[["חירום","112"],["משטרה","110"],["אמבולנס","118"]],"L"],
  MY:["🇲🇾","מלזיה","MYR","G",E1("999"),"L"],
  SG:["🇸🇬","סינגפור","SGD","G",[["משטרה","999"],["אמבולנס וכבאות","995"]],"L"],
  PH:["🇵🇭","הפיליפינים","PHP","A B C",E1("911"),"R"],
  IN:["🇮🇳","הודו","INR","C D M",E1("112"),"L"],
  NP:["🇳🇵","נפאל","NPR","C D M",P3("100","102","101"),"L"],
  LK:["🇱🇰","סרי לנקה","LKR","D G M",P3("119","1990","110"),"L"],
  JP:["🇯🇵","יפן","JPY","A B",[["משטרה","110"],["אמבולנס וכבאות","119"]],"L"],
  KR:["🇰🇷","דרום קוריאה","KRW","C F",[["משטרה","112"],["אמבולנס וכבאות","119"]],"R"],
  CN:["🇨🇳","סין","CNY","A C I",P3("110","120","119"),"R"],
  TW:["🇹🇼","טייוואן","TWD","A B",[["משטרה","110"],["אמבולנס וכבאות","119"]],"R"],
  HK:["🇭🇰","הונג קונג","HKD","G",E1("999"),"L"],
  AU:["🇦🇺","אוסטרליה","AUD","I",[["חירום","000"],["מהנייד","112"]],"L"],
  NZ:["🇳🇿","ניו זילנד","NZD","I",E1("111"),"L"],
  US:["🇺🇸","ארצות הברית","USD","A B",E1("911"),"R"],
  CA:["🇨🇦","קנדה","CAD","A B",E1("911"),"R"],
  MX:["🇲🇽","מקסיקו","MXN","A B",E1("911"),"R"],
  CR:["🇨🇷","קוסטה ריקה","CRC","A B",E1("911"),"R"],
  CO:["🇨🇴","קולומביה","COP","A B",E1("123"),"R"],
  EC:["🇪🇨","אקוודור","USD","A B",E1("911"),"R"],
  PE:["🇵🇪","פרו","PEN","A B C",P3("105","106","116"),"R"],
  BO:["🇧🇴","בוליביה","BOB","A C",P3("110","118","119"),"R"],
  CL:["🇨🇱","צ׳ילה","CLP","C L",P3("133","131","132"),"R"],
  AR:["🇦🇷","ארגנטינה","ARS","C I",P3("911","107","100"),"R"],
  BR:["🇧🇷","ברזיל","BRL","C N",P3("190","192","193"),"R"],
  GB:["🇬🇧","בריטניה","GBP","G",E1("999"),"L"],
  FR:EU("🇫🇷","צרפת","EUR","C E"),DE:EU("🇩🇪","גרמניה","EUR","C F"),IT:EU("🇮🇹","איטליה","EUR","C F L"),
  ES:EU("🇪🇸","ספרד","EUR","C F"),PT:EU("🇵🇹","פורטוגל","EUR","C F"),NL:EU("🇳🇱","הולנד","EUR","C F"),
  GR:EU("🇬🇷","יוון","EUR","C F"),AT:EU("🇦🇹","אוסטריה","EUR","C F"),HR:EU("🇭🇷","קרואטיה","EUR","C F"),
  CH:EU("🇨🇭","שווייץ","CHF","C J"),CZ:EU("🇨🇿","צ׳כיה","CZK","C E"),HU:EU("🇭🇺","הונגריה","HUF","C F"),
  PL:EU("🇵🇱","פולין","PLN","C E"),IS:EU("🇮🇸","איסלנד","ISK","C F"),
  CY:["🇨🇾","קפריסין","EUR","G",E1("112"),"L"],
  NO:["🇳🇴","נורווגיה","NOK","C F",P3("112","113","110"),"R"],
  TR:EU("🇹🇷","טורקיה","TRY","C F"),GE:EU("🇬🇪","גאורגיה","GEL","C F"),
  AE:["🇦🇪","איחוד האמירויות","AED","C D G",P3("999","998","997"),"R"],
  EG:["🇪🇬","מצרים","EGP","C F",P3("122","123","180"),"R"],
  JO:["🇯🇴","ירדן","JOD","B C D F G J",E1("911"),"R"],
  MA:["🇲🇦","מרוקו","MAD","C E",[["משטרה","19"],["אמבולנס וכבאות","15"]],"R"],
  ZA:["🇿🇦","דרום אפריקה","ZAR","C D M N",[["מהנייד","112"],["משטרה","10111"],["אמבולנס","10177"]],"L"],
  KE:["🇰🇪","קניה","KES","G",E1("999"),"L"],
  TZ:["🇹🇿","טנזניה","TZS","D G",E1("112"),"L"]
};
const ctry=c=>COUNTRIES[c]||null;
const CTRY_SORTED=()=>Object.keys(COUNTRIES).sort((a,b)=>COUNTRIES[a][1].localeCompare(COUNTRIES[b][1],"he"));
// an Israeli phone charger (thin 2-pin plug, type C) fits these sockets
const chargerFits=pl=>/[CEFJKL]/.test(pl);
const MFA_PHONE="+972-2-530-3155";
function telLink(n,label){return el("a",{class:"tel",href:"tel:"+String(n).replace(/[^\d+]/g,"")},el("b",{text:String(n),dir:"ltr"}),label?el("small",{text:label}):null)}
async function addTaskIfNew(cat,text){
  if(tasks.some(t=>t.text===text)){toast("כבר ברשימה ✓");return}
  const row=await run(sb.from("tasks").insert({cat,text,done:false,sort:Date.now()}).select().single(),"נוסף לתרמיל ✓");
  if(row){tasks.push(row);changed();prepCountry()}}
let infoCode="";
function openCountry(code){infoCode=code;openSheet("country");const c=ctry(code);if(c)$("sheetTitle").textContent=`${c[0]} ${c[1]}`}
function prepCountry(){
  const c=ctry(infoCode);if(!c){$("ctryBody").replaceChildren();return}
  const [flag,name,cur,pl,nums,side]=c,fits=chargerFits(pl);
  const row=(ic,title,...k)=>el("div",{class:"ctry-row"},el("span",{text:ic}),el("div",{},el("b",{text:title}),...k));
  const visaTask=`לבדוק ויזה ל${name}`,adTask=`מתאם לשקע ל${name} (סוג ${pl.split(" ").join("/")})`;
  const canCur=curList().includes(cur)&&cur!==S.defaultCur;
  $("ctryBody").replaceChildren(...[
    row("🚨","מספרי חירום",el("div",{class:"tels"},...nums.map(([l,n])=>telLink(n,l)))),
    row("💱","מטבע",el("p",{text:`${cur} · ${CUR_NAMES[cur]||""}`}),canCur?el("button",{class:"btn sm ghost-b",type:"button",text:`${cur} כמטבע העיקרי`,onclick:async()=>{if(await saveSettings({...S,defaultCur:cur},`המטבע העיקרי עכשיו ${cur}`))prepCountry()}}):null),
    row("🔌","שקעים",el("p",{},"סוג ",el("bdi",{dir:"ltr",text:pl.split(" ").join(", ")}),". "+(fits?"מטען רגיל של טלפון (תקע דק עם 2 פינים) נכנס. למכשיר עם תקע ישראלי של 3 פינים צריך מתאם.":"המטען הישראלי לא נכנס. צריך מתאם."))),
    CTRY_LANG[infoCode]?row("🗣️","מילון קטן",el("p",{text:"12 מילים ומשפטים שימושיים, עם הגייה בעברית."}),el("button",{class:"btn sm ghost-b",type:"button",text:"פתיחת המילון",onclick:()=>openPhrases(CTRY_LANG[infoCode])})):null,
    row("🚗","נהיגה",el("p",{text:side==="L"?"נוהגים בצד שמאל של הכביש. זהירות כשחוצים!":"נוהגים בצד ימין, כמו בארץ."})),
    row("🛂","ויזה",el("p",{text:"הכללים משתנים, אז כדאי לבדוק לפני שטסים."}),el("a",{class:"link",href:"https://www.google.com/search?q="+encodeURIComponent(`ויזה ${name} דרכון ישראלי`),target:"_blank",rel:"noopener",text:"בדיקת דרישות ויזה לדרכון ישראלי ←"}),visaBlock(infoCode)),
    row("💉","חיסונים",el("p",{text:"קבעו תור במרפאת מטיילים 4–6 שבועות לפני הטיסה. שם יגידו לכם מה צריך ליעד הזה."})),
    el("div",{class:"row-btns ctry-btns"},
      el("button",{class:"btn sm mango",type:"button",text:tasks.some(t=>t.text===visaTask)?"✓ ויזה ברשימה":"+ לבדוק ויזה",onclick:()=>addTaskIfNew("מסמכים",visaTask)}),
      fits?null:el("button",{class:"btn sm mango",type:"button",text:tasks.some(t=>t.text===adTask)?"✓ מתאם ברשימה":"+ מתאם לתרמיל",onclick:()=>addTaskIfNew("ציוד",adTask)})),
    el("p",{class:"eyebrow",text:"המידע כללי ונכון לזמן הכתיבה. כדאי לוודא כשמגיעים."})].filter(Boolean));
}

/* ================= EMERGENCY CARD (works offline: everything comes from the phone's copy) ================= */
let sosEdit=false;
const sos=()=>S.sos&&typeof S.sos==="object"?S.sos:{};
function prepSos(){sosEdit=!(sos().insurer||sos().contactPhone||sos().blood||sos().policy);drawSos()}
function drawSos(){
  $("sosView").hidden=sosEdit;$("sosForm").hidden=!sosEdit;
  if(sosEdit){const s=sos();
    [["sosIns","insurer"],["sosPolicy","policy"],["sosInsPhone","insPhone"],["sosName","contactName"],["sosPhone","contactPhone"],["sosBlood","blood"],["sosAllergy","allergies"],["sosMeds","meds"],["sosEmb","embassy"]].forEach(([i,k])=>$(i).value=s[k]||"");return}
  const s=sos(),sec=(cls,title,...k)=>el("div",{class:"sos-sec "+cls},el("h4",{text:title}),...k);
  const ps=places(),cur=[...ps].reverse().find(p=>p.visited&&ctry(p.country))||ps.find(p=>!p.visited&&ctry(p.country));
  const codes=[...new Set([cur?.country,...ps.map(p=>p.country)].filter(c=>ctry(c)))].slice(0,4);
  const insDocs=docs.filter(d=>d.type==="ביטוח");
  const out=[
    sec("red","🚨 מספרי חירום מקומיים",...(codes.length?codes.map(c=>{const [f,n,,,nums]=COUNTRIES[c];return el("div",{},el("p",{class:"sos-c",text:`${f} ${n}`}),el("div",{class:"tels"},...nums.map(([l,x])=>telLink(x,l))))})
      :[el("p",{class:"muted",text:"בחרו מדינה ליעדים במסלול (בלשונית יומן) והמספרים יופיעו כאן. ברוב אירופה: 112."}),el("div",{class:"tels"},telLink("112","אירופה ועוד"))])),
    sec("","🛡️ ביטוח נסיעות",
      s.insurer||s.policy?el("p",{},el("b",{text:s.insurer||""}),s.policy?el("span",{text:` · פוליסה `}):null,s.policy?el("b",{text:s.policy,dir:"ltr"}):null):el("p",{class:"muted",text:"עוד לא מילאתם פרטי ביטוח"}),
      s.insPhone?el("div",{class:"tels"},telLink(s.insPhone,"מוקד החירום של הביטוח")):null,
      ...insDocs.map(d=>{const u=d.file_path?signed.get(d.file_path)?.url:"";return u?el("a",{class:"link",href:u,target:"_blank",rel:"noopener",text:`פתיחת ${d.title} ←`}):el("p",{class:"muted",text:`${d.title}: נמצא בתיק המסמכים`})})),
    sec("","🏠 איש קשר בבית",s.contactPhone?el("div",{class:"tels"},telLink(s.contactPhone,s.contactName||"איש קשר")):el("p",{class:"muted",text:"עוד לא מילאתם איש קשר"})),
    sec("","🩺 מידע רפואי",
      el("p",{},el("span",{text:"סוג דם: "}),el("b",{text:s.blood||"לא ידוע",dir:"ltr"})),
      el("p",{},el("span",{text:"אלרגיות: "}),el("b",{text:s.allergies||"אין / לא צוין"})),
      el("p",{},el("span",{text:"תרופות קבועות: "}),el("b",{text:s.meds||"אין / לא צוין"}))),
    sec("","🇮🇱 משרד החוץ",el("p",{class:"muted",text:"חדר המצב עונה 24 שעות ביממה לישראלים בחו״ל במצב חירום"}),el("div",{class:"tels"},telLink(MFA_PHONE,"חדר המצב")),
      s.embassy?el("p",{},el("span",{text:"השגרירות ביעד: "}),el("b",{text:s.embassy})):null),
    el("button",{class:"btn ghost",type:"button",text:"עריכת הפרטים",onclick:()=>{sosEdit=true;drawSos()}}),
    el("p",{class:"eyebrow",text:"הכרטיס עובד גם בלי אינטרנט."})];
  $("sosView").replaceChildren(...out);
}
$("sosBtn").addEventListener("click",()=>openSheet("sos"));
$("sosForm").addEventListener("submit",async e=>{e.preventDefault();document.activeElement?.blur?.();
  const v=i=>$(i).value.trim();
  const next={insurer:v("sosIns"),policy:v("sosPolicy"),insPhone:v("sosInsPhone"),contactName:v("sosName"),contactPhone:v("sosPhone"),blood:$("sosBlood").value,allergies:v("sosAllergy"),meds:v("sosMeds"),embassy:v("sosEmb")};
  if(await saveSettings({...S,sos:next},"כרטיס החירום נשמר")){sosEdit=false;drawSos()}});

/* ================= OFFLINE QUEUE (expenses & income saved with no internet) ================= */
const qKey=()=>"bp:q:"+user.id;
function qGet(){try{return JSON.parse(localStorage.getItem(qKey())||"[]")||[]}catch(e){return[]}}
function qSet(q){try{localStorage.setItem(qKey(),JSON.stringify(q))}catch(e){}}
const netErr=e=>!navigator.onLine||/fetch|network|load failed|timed? ?out/i.test(e?.message||"");
async function addRow(table,list,doc,msg){
  if(navigator.onLine){
    const {data,error}=await sb.from(table).insert(doc).select().single();
    if(!error){list.push(data);if(msg)toast(msg);return data}
    if(!netErr(error)){console.error(error);toast(errText(error));return null}}
  const row={...doc,id:"q-"+uid(),created_at:new Date().toISOString(),_q:1};
  qSet([...qGet(),{t:table,row}]);list.push(row);
  toast("אין חיבור. נשמר בטלפון ויישלח כשתתחברו");return row}
function qEdit(list,ed,doc){const row={...ed,...doc};qSet(qGet().map(x=>x.row.id===ed.id?{...x,row}:x));swapRow(list,ed,row);changed();toast("עודכן. יישלח כשתתחברו")}
let flushing=null;
function flushQueue(){
  if(flushing)return flushing;
  if(!user||!navigator.onLine||!qGet().length)return Promise.resolve(0);
  flushing=(async()=>{let sent=0;
    for(const it of qGet()){const {_q,id,created_at,...doc}=it.row;
      const {error}=await sb.from(it.t).insert(doc);
      if(error){console.error(error);break}
      qSet(qGet().filter(x=>x.row.id!==it.row.id));sent++}
    if(sent)toast(sent===1?"מה שנשמר בלי חיבור נשלח":`${sent} דברים שנשמרו בלי חיבור נשלחו`);
    return sent})().finally(()=>{flushing=null});
  return flushing}
const pending=t=>qGet().filter(x=>x.t===t).map(x=>x.row);

/* ================= TRIPS (archive) ================= */
let trips=[];
function tripRange(s){const o={day:"numeric",month:"short",year:"numeric"};return s?.start?`${hDate(s.start,o)}${s.end&&!s.oneWay?" – "+hDate(s.end,o):""}`:""}
function renderTrips(){
  const cur=el("div",{class:"set-row trip-row"},el("span",{},el("b",{text:"עכשיו: "+(S.route||"הטיול הנוכחי")}),el("small",{class:"sub",text:tripRange(S)||"עוד בלי תאריכים"})),
    el("button",{class:"btn sm ghost-b",type:"button",text:"📖 ספר",onclick:()=>openBook({title:S.route||"הטיול שלי",settings:S,expenses})}));
  $("tripList").replaceChildren(cur,...trips.map(t=>{const s=t.data?.settings||{};
    return el("div",{class:"set-row trip-row"},el("span",{},el("b",{text:t.title||"טיול"}),el("small",{class:"sub",text:[tripRange(s),(n=>n===1?"דף אחד":cnt(n,"דף אחד","דפים"))((s.journal||[]).length)].filter(Boolean).join(" · ")})),
      acts(el("button",{class:"btn sm ghost-b",type:"button",text:"📖 ספר",onclick:()=>openBook({title:t.title,settings:s,expenses:t.data?.expenses||[]})}),
        delBtn("מחיקת "+(t.title||"הטיול"),()=>deleteTrip(t))))}));
}
async function deleteTrip(t){
  if(!await run(sb.from("trips").delete().eq("id",t.id),"הטיול נמחק מהארכיון"))return;
  const photos=(t.data?.settings?.journal||[]).flatMap(photosOf);
  if(photos.length)sb.storage.from("docs").remove(photos);
  trips=trips.filter(x=>x!==t);saveCache();renderTrips()}
async function archiveTrip(){
  if(qGet().length){toast("יש רשומות שממתינות לחיבור. התחברו לאינטרנט ונסו שוב");return}
  if(!navigator.onLine){toast("צריך חיבור לאינטרנט כדי לפתוח טיול חדש");return}
  const b=$("newTripBtn");b.disabled=true;status("שומר את הטיול בארכיון…");
  try{
    const title=(S.route||"").trim()||(S.start?"טיול "+hDate(S.start,{month:"long",year:"numeric"}):"הטיול שלי");
    const tr=await run(sb.from("trips").insert({title,data:{settings:S,tasks,expenses,income}}).select().single());
    if(!tr)return;
    trips=[tr,...trips];
    const del=await Promise.all(["tasks","expenses","income"].map(t=>sb.from(t).delete().eq("user_id",user.id)));
    const bad=del.find(r=>r.error);
    if(bad){console.error(bad.error);toast("הטיול נשמר בארכיון, אבל הניקוי לא הושלם. נסו שוב");await loadAll();return}
    tasks=[];expenses=[];income=[];
    const keep={name:S.name,rates:S.rates,defaultCur:S.defaultCur,savePct:S.savePct,hourly:S.hourly,sos:S.sos};
    if(!await saveSettings({...DEFAULT_SETTINGS,...keep}))return;
    const now=Date.now();await sb.from("tasks").insert(STARTER_TASKS.map(([cat,text],k)=>({cat,text,done:false,sort:now+k})));
    try{localStorage.removeItem(welKey())}catch(e){}
    toast("הטיול עבר לארכיון. אפשר להתחיל טיול חדש");go("home");await loadAll();
  }finally{b.disabled=false;status("")}
}
$("newTripBtn").addEventListener("click",()=>{const b=$("newTripBtn"),sp=b.querySelector("span");
  if(!b.classList.contains("armed")){b.classList.add("armed");sp.textContent="ללחוץ שוב: הטיול יישמר בארכיון ויתחיל טיול חדש";clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove("armed");sp.textContent="סיום הטיול ופתיחת טיול חדש"},4000);return}
  clearTimeout(b._t);b.classList.remove("armed");sp.textContent="סיום הטיול ופתיחת טיול חדש";archiveTrip()});

/* ================= TRIP BOOK (print / save as PDF) ================= */
async function signPaths(paths){
  const now=Date.now();paths=[...new Set(paths)].filter(p=>p&&!(signed.get(p)?.exp>now+60e3));
  if(!paths.length||!navigator.onLine)return;
  const {data,error}=await sb.storage.from("docs").createSignedUrls(paths,3600);
  if(error){console.error(error);return}
  data.forEach(x=>{if(x.signedUrl&&x.path)signed.set(x.path,{url:x.signedUrl,exp:now+3600e3})})}
async function openBook(snap){
  const s={...DEFAULT_SETTINGS,...snap.settings},ex=snap.expenses||[],ps=Array.isArray(s.places)?s.places:[];
  const jr=[...(Array.isArray(s.journal)?s.journal:[])].sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  $("bookPages").replaceChildren(el("p",{class:"book-load",text:"מכין את הספר…"}));
  $("book").hidden=false;document.body.classList.add("book-open");$("bookClose").focus({preventScroll:true});
  await signPaths(jr.flatMap(photosOf));
  const dates=[...ex.map(x=>x.date),...jr.map(j=>j.date)].filter(Boolean).sort(),t=today();
  const from=s.start||dates[0]||"";let to=(s.end&&!s.oneWay?s.end:"")||dates[dates.length-1]||"";
  if(from&&to>t&&from<=t)to=t;
  const days=from&&to&&to>=from?dayDiff(from,to)+1:0;
  const total=sum(ex,x=>x.ils),onTrip=ex.filter(x=>x.cat!=="טיסות"&&(!from||x.date>=from));
  const avg=days?sum(onTrip,x=>x.ils)/days:0;
  const byCat={};ex.forEach(x=>byCat[x.cat||"אחר"]=(byCat[x.cat||"אחר"]||0)+(+x.ils||0));const top=Object.entries(byCat).sort((a,b)=>b[1]-a[1])[0];
  const byDay={};onTrip.forEach(x=>byDay[x.date]=(byDay[x.date]||0)+(+x.ils||0));const big=Object.entries(byDay).sort((a,b)=>b[1]-a[1])[0];
  const vis=ps.filter(p=>p.visited),flags=[...new Set(ps.map(p=>ctry(p.country)?.[0]).filter(Boolean))];
  const nCountries=new Set(vis.map(p=>p.country).filter(c=>ctry(c))).size;
  const o={day:"numeric",month:"long",year:"numeric"};
  const range=from?`${hDate(from,o)}${to&&to!==from?" – "+hDate(to,o):""}`:"";
  const page=(cls,...k)=>el("section",{class:"bpage "+cls},...k);
  const stats=[[days||"—","ימים בדרך"],[vis.length,"יעדים"],[nCountries||"—","מדינות"],[jr.length,"דפי יומן"],[ils(total),"הוצאות"],[avg?ils(avg):"—","ממוצע ליום"]];
  $("bookPages").replaceChildren(
    page("bcover",el("div",{class:"bflags",text:flags.join(" ")||"🎒"}),el("h1",{text:snap.title||s.route||"הטיול שלי",dir:"auto"}),s.name?el("p",{class:"bname",text:s.name}):null,range?el("p",{class:"bdates",text:range}):null,el("small",{text:"ספר הטיול · Backpack"})),
    page("",el("h2",{text:"הטיול במספרים"}),el("div",{class:"bstats"},...stats.map(([v,k])=>el("div",{},el("b",{text:String(v)}),el("span",{text:k})))),
      top?el("p",{text:`הכי הרבה כסף הלך על ${top[0]}: ${ils(top[1])} (${Math.round(top[1]/(total||1)*100)}%)`}):null,
      big?el("p",{text:`היום הכי יקר: ${hDate(big[0],{weekday:"long",day:"numeric",month:"long"})}, ${ils(big[1])}`}):null),
    ps.length?page("",el("h2",{text:"המסלול"}),el("ol",{class:"broute"},...ps.map(p=>el("li",{class:p.visited?"on":""},el("span",{text:ctry(p.country)?.[0]||"📍"}),el("b",{text:p.name}),el("small",{text:p.visited?(p.date?"✓ "+hDate(p.date,{day:"numeric",month:"numeric"}):"✓"):"לא הגעתי"}))))):"",
    page("bjournal",el("h2",{text:"היומן"}),...(jr.length?jr.map(j=>{const us=photosOf(j).map(urlOf).filter(Boolean);
      return el("article",{class:"bentry"},el("div",{class:"bentry-h"},el("b",{text:hDate(j.date,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}),j.place?el("span",{text:"📍 "+j.place}):null),
        us.length>1?el("div",{class:"bphotos"},...us.map(u=>el("img",{src:u,alt:""}))):us.length?el("img",{src:us[0],alt:""}):null,j.text?el("p",{text:j.text}):null)}):[el("p",{class:"muted",text:"אין דפים ביומן."})]),
      el("p",{class:"bend",text:"נוצר ב-Backpack 🎒"})));
}
function closeBook(){$("book").hidden=true;document.body.classList.remove("book-open")}
$("bookClose").addEventListener("click",closeBook);
$("bookPrint").addEventListener("click",()=>{try{window.print()}catch(e){toast("ההדפסה לא נתמכת כאן. נסו מהדפדפן: שיתוף ← הדפסה")}});
$("bookBtn").addEventListener("click",()=>openBook({title:S.route||"הטיול שלי",settings:S,expenses}));
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("book").hidden)closeBook()});

/* ================= DELETE ACCOUNT ================= */
$("delAccBtn").addEventListener("click",async()=>{
  if(!navigator.onLine){toast("צריך חיבור לאינטרנט");return}
  const w=prompt("מחיקת החשבון תמחק לתמיד את כל מה ששמרת: הטיולים, ההוצאות, היומן, המסמכים והתמונות. אי אפשר לשחזר.\n\nכדי לאשר, כתבו: מחיקה");
  if(w===null)return;
  if(w.trim()!=="מחיקה"){toast("לא נמחק. צריך לכתוב בדיוק: מחיקה");return}
  const b=$("delAccBtn");b.disabled=true;status("מוחק את החשבון…");
  try{
    const st=sb.storage.from("docs");
    for(let k=0;k<50;k++){const {data,error}=await st.list(user.id,{limit:100});if(error)throw error;if(!data?.length)break;
      const {error:e2}=await st.remove(data.map(f=>`${user.id}/${f.name}`));if(e2)throw e2;if(data.length<100)break}
    try{const sub=await pushSub();if(sub)await sub.unsubscribe()}catch(e){}
    const {error}=await sb.rpc("delete_my_account");if(error)throw error;
    await offClear();const id=user.id;try{Object.keys(localStorage).filter(k=>k.includes(id)).forEach(k=>localStorage.removeItem(k))}catch(e){}
    status("");location.hash="";await sb.auth.signOut().catch(()=>{});
    toast("החשבון וכל הנתונים נמחקו");
  }catch(e){console.error(e);status("");toast("המחיקה לא הושלמה. נסו שוב בעוד רגע")}
  finally{b.disabled=false}});

/* ================= BOOKINGS (flights, hotels, buses…) with a reminder the day before ================= */
const BK_TYPES={"טיסה":"✈️","לינה":"🏨","אוטובוס / רכבת":"🚌","פעילות":"🎟️","השכרת רכב":"🚗","אחר":"📌"};
const bookings=()=>Array.isArray(S.bookings)?S.bookings:[];
const tomorrow=()=>{const d=new Date(today()+"T00:00");d.setDate(d.getDate()+1);return iso(d)};
const bkWhen=b=>{const t=today(),label=b.date===t?"היום":b.date===tomorrow()?"מחר":hDate(b.date,{weekday:"short",day:"numeric",month:"short"});return label+(b.time?` · ${b.time}`:"")};
const bkSort=(a,b)=>(a.date||"").localeCompare(b.date||"")||(a.time||"").localeCompare(b.time||"");
let showPastBk=false;
function renderBookings(){
  const t=today(),all=[...bookings()].sort(bkSort),up=all.filter(b=>(b.date||"")>=t),past=all.filter(b=>(b.date||"")<t).reverse();
  const row=b=>el("div",{class:"bk"+(b.date===t||b.date===tomorrow()?" soon":"")+(b.date<t?" past":"")},
    el("span",{class:"bk-i",text:BK_TYPES[b.kind]||"📌"}),
    el("div",{class:"bk-t"},el("b",{text:b.title}),el("small",{text:[bkWhen(b),b.ref?"הזמנה "+b.ref:"",b.note].filter(Boolean).join(" · ")})),
    acts(edBtn("עריכת "+b.title,()=>openSheet("booking",b)),delBtn("מחיקת "+b.title,()=>saveSettings({...S,bookings:bookings().filter(x=>x!==b)},"נמחק"))));
  const out=up.length?up.map(row):[el("p",{class:"page-t muted",text:all.length?"אין הזמנות קרובות.":"אין הזמנות עדיין. טיסות, לינות ואוטובוסים שתשמרו כאן יקבלו תזכורת יום לפני."})];
  if(past.length){out.push(el("button",{class:"link bk-past",type:"button",text:showPastBk?"הסתרת מה שעבר":`הצגת ${past.length} שכבר עברו`,onclick:()=>{showPastBk=!showPastBk;renderBookings()}}));if(showPastBk)out.push(...past.map(row))}
  $("bookingList").replaceChildren(...out);
}
function bookingAlerts(){const t=today(),tm=tomorrow();
  return [...bookings()].sort(bkSort).filter(b=>b.date===t||b.date===tm).map(b=>["warn",`${b.date===t?"היום":"מחר"}: ${BK_TYPES[b.kind]||"📌"} ${b.title}${b.time?" ב-"+b.time:""}`,"#home"])}
let bKind="טיסה";
function prepBooking(){const b=editing;bKind=b?.kind||"טיסה";
  $("bTitle").value=b?.title||"";$("bDate").value=b?.date||"";$("bTime").value=b?.time||"";$("bRef").value=b?.ref||"";$("bNote").value=b?.note||"";
  radioChips($("bKinds"),Object.keys(BK_TYPES).map(k=>[k,`${BK_TYPES[k]} ${k}`]),bKind,v=>bKind=v)}
$("bookingForm").addEventListener("submit",async e=>{e.preventDefault();
  const title=$("bTitle").value.trim(),date=$("bDate").value;
  if(!title){toast("מה הזמנתם?");$("bTitle").focus();return}
  if(!date){toast("באיזה תאריך?");$("bDate").focus();return}
  const doc={kind:bKind,title,date,time:$("bTime").value,ref:$("bRef").value.trim(),note:$("bNote").value.trim()};
  const ed=editing;
  if(ed){if(await saveSettings({...S,bookings:bookings().map(x=>x===ed?{...x,...doc}:x)},"ההזמנה עודכנה"))closeSheet();return}
  if(await saveSettings({...S,bookings:[...bookings(),{id:uid(),...doc}]},"ההזמנה נשמרה. נזכיר לכם יום לפני")){closeSheet();go("home")}});

/* ================= MAP of the route (Leaflet + OpenStreetMap, loaded only when opened) ================= */
let leafletP=null,map=null,mapLayer=null;
function loadScript(src,integrity){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;if(integrity){s.integrity=integrity;s.crossOrigin="anonymous"}s.onload=()=>res();s.onerror=()=>{s.remove();rej(new Error("load "+src))};document.head.append(s)})}
function loadLeaflet(){
  if(window.L)return Promise.resolve();if(leafletP)return leafletP;
  const css=document.createElement("link");css.rel="stylesheet";css.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";css.integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";css.crossOrigin="anonymous";document.head.append(css);
  leafletP=loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js","sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=").catch(e=>{leafletP=null;throw e});
  return leafletP}
async function geocode(p){
  const q=(p.name||"").replace(/[׳']/g,"'").replace(/\s+/g," ").trim();if(!q)return null;
  const cc=/^[A-Z]{2}$/.test(p.country||"")?p.country:"",first=q.split(/[,(\-–/]/)[0].trim();
  const names=[...new Set([q,first].filter(x=>x&&x.length>1))],pick=(a,b)=>({lat:+(+a).toFixed(4),lng:+(+b).toFixed(4)});
  const om=async(n,c)=>{try{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=1&language=he&format=json&name=${encodeURIComponent(n)}${c?"&countryCode="+c:""}`);
    if(!r.ok)return null;const x=(await r.json()).results?.[0];return x&&x.latitude!=null?pick(x.latitude,x.longitude):null}catch(e){return null}};
  const nm=async(n,c)=>{try{const r=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=he,en&q="+encodeURIComponent(n)+(c?"&countrycodes="+c.toLowerCase():""),{headers:{Accept:"application/json"}});
    if(!r.ok)return null;const j=await r.json();return j[0]?pick(j[0].lat,j[0].lon):null}catch(e){return null}};
  for(const n of names){let g=await om(n,cc);if(!g&&cc)g=await om(n,"");if(g)return g}
  for(const n of names){for(const c of cc?[cc,""]:[""]){const g=await nm(n,c);if(g)return g;await new Promise(r=>setTimeout(r,1100))}}
  return null}
function closeMap(){$("mapView").hidden=true;document.body.classList.remove("book-open")}
async function openMap(){
  $("mapView").hidden=false;document.body.classList.add("book-open");const msg=t=>$("mapMsg").textContent=t||"";msg("");
  if(!navigator.onLine){msg("המפה צריכה חיבור לאינטרנט");return}
  try{await loadLeaflet()}catch(e){console.error(e);msg("לא הצלחנו לטעון את המפה. נסו שוב בעוד רגע");return}
  const miss=places().filter(p=>p.lat==null&&p.name);
  if(miss.length){msg(`מחפש את היעדים על המפה… (${miss.length})`);const found={};
    for(const p of miss)found[p.id]=await geocode(p)||{noGeo:true};
    await saveSettings({...S,places:places().map(p=>{const f=found[p.id];if(!f)return p;const {noGeo,...rest}=p;return {...rest,...f}})})}
  if($("mapView").hidden)return;
  const ps=places(),pts=ps.filter(p=>p.lat!=null);
  if(!map){map=L.map("mapBox",{zoomControl:true,attributionControl:true});
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map)}
  if(mapLayer)mapLayer.remove();mapLayer=L.layerGroup().addTo(map);
  pts.forEach(p=>{const n=ps.indexOf(p)+1;
    L.marker([p.lat,p.lng],{title:p.name,icon:L.divIcon({className:"map-pin"+(p.visited?" on":""),html:`<span>${p.visited?"✓":n}</span>`,iconSize:[30,30],iconAnchor:[15,15]})})
      .bindTooltip(el("span",{text:`${n}. ${p.name}`}),{direction:"top",offset:[0,-14]}).addTo(mapLayer)});
  if(pts.length>1)L.polyline(pts.map(p=>[p.lat,p.lng]),{color:"#E3871C",weight:3,dashArray:"6 8"}).addTo(mapLayer);
  setTimeout(()=>{map.invalidateSize();if(pts.length)map.fitBounds(L.latLngBounds(pts.map(p=>[p.lat,p.lng])).pad(.3),{maxZoom:9});else map.setView([25,40],2)},60);
  const missing=ps.filter(p=>p.lat==null).map(p=>p.name);
  msg(!ps.length?"הוסיפו יעדים למסלול והם יופיעו כאן":missing.length?`לא מצאנו על המפה: ${missing.join(", ")}. אפשר לערוך את השם (למשל באנגלית) ולנסות שוב.`:"")}
$("mapBtn").addEventListener("click",openMap);
$("mapClose").addEventListener("click",closeMap);
addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("mapView").hidden)closeMap()});

/* ================= PHRASEBOOK (works offline; 🔊 uses the phone's own voices) ================= */
const PH_KEYS=["שלום","תודה","סליחה","כן / לא","כמה זה עולה?","יקר מדי","בלי חריף, בבקשה","איפה השירותים?","החשבון, בבקשה","מים","אני לא מבין/ה","הצילו!"];
const PHRASES={
  th:["תאילנדית","th-TH",[["สวัสดี","סַוַואדִי (קְרַאפּ / קָה)"],["ขอบคุณ","קוֹפּ קוּן"],["ขอโทษ","קוֹ טוֹט"],["ใช่ / ไม่","צָ׳אי / מַאי"],["เท่าไหร่","טָאוּ רַאי?"],["แพงไป","פֵּנְג פַּאי"],["ไม่เผ็ด","מַאי פֶּט"],["ห้องน้ำอยู่ที่ไหน","הוֹנְג נַאם יוּ טִי נַאי?"],["เช็คบิล","צֶ׳ק בִּין"],["น้ำ","נַאם"],["ไม่เข้าใจ","מַאי קָאוּ צַ׳אי"],["ช่วยด้วย","צ׳וּאַי דוּאַי!"]]],
  vi:["וייטנאמית","vi-VN",[["Xin chào","סִין צָ׳או"],["Cảm ơn","גָאם אֶן"],["Xin lỗi","סִין לוֹי"],["Có / Không","קוֹ / חוֹנְג"],["Bao nhiêu tiền?","בָּאוֹ נְיֶיו טְיֶין?"],["Đắt quá","דָאט קְוָוה"],["Không cay","חוֹנְג קַאי"],["Nhà vệ sinh ở đâu?","נְיָה וֶה סִין אֶה דָאוּ?"],["Tính tiền","טִין טְיֶין"],["Nước","נוּאוֹק"],["Tôi không hiểu","טוֹי חוֹנְג הְיֶיוּ"],["Cứu tôi!","קִיוּ טוֹי!"]]],
  id:["אינדונזית (מובנת גם במלזיה)","id-ID",[["Halo","הָלוֹ"],["Terima kasih","טְרִימָה קָסִיה"],["Maaf","מָאָף"],["Ya / Tidak","יָה / טִידָק"],["Berapa harganya?","בְּרָפָּה הַרְגָנְיָה?"],["Terlalu mahal","טֶרְלָלוּ מָהָל"],["Tidak pedas","טִידָק פֶּדַס"],["Di mana toilet?","דִי מָנָה טוֹילֶט?"],["Minta bon","מִינְטָה בּוֹן"],["Air","אָאִיר"],["Saya tidak mengerti","סָאיָה טִידָק מֶנְגֶרְטִי"],["Tolong!","טוֹלוֹנְג!"]]],
  ja:["יפנית","ja-JP",[["こんにちは","קוֹנִיצִ׳יוָוה"],["ありがとう","אָרִיגָאטוֹ"],["すみません","סוּמִימָסֶן"],["はい / いいえ","הַאי / אִיֶיה"],["いくらですか？","אִיקוּרָה דֶס קָה?"],["高すぎます","טָקָאסוּגִימָס"],["辛くしないでください","קָרָאקוּ שִׁינָאִידֶה קוּדָסַאי"],["トイレはどこですか？","טוֹאִירֶה וָוה דוֹקוֹ דֶס קָה?"],["お会計お願いします","אוֹקָאִיקֵיי אוֹנֶגָאִי שִׁימָס"],["お水","אוֹמִיזוּ"],["わかりません","וָוקָארִימָסֶן"],["助けて！","טָסוּקֶטֶה!"]]],
  zh:["סינית","zh-CN",[["你好","נִי הָאוֹ"],["谢谢","שְׁיֶה שְׁיֶה"],["对不起","דוּאֵי בּוּ צִ׳י"],["是 / 不是","שְׁר / בּוּ שְׁר"],["多少钱？","דוּאוֹ שָׁאוֹ צְ׳יֶן?"],["太贵了","טַאי גוּאֵי לָה"],["不要辣","בּוּ יָאוֹ לָה"],["厕所在哪里？","צֶה סוּאוֹ דְזַאי נָה לִי?"],["买单","מַאי דָן"],["水","שׁוּאֵי"],["我听不懂","ווֹ טִינְג בּוּ דוֹנְג"],["救命！","גִ׳יוֹ מִינְג!"]]],
  ko:["קוריאנית","ko-KR",[["안녕하세요","אָנְיוֹנְג הָסֶיוֹ"],["감사합니다","קָמְסָהָמְנִידָה"],["죄송합니다","צֶ׳וֶוסוֹנְג הָמְנִידָה"],["네 / 아니요","נֶה / אָנִיוֹ"],["얼마예요?","אוֹלְמָה יֶיוֹ?"],["너무 비싸요","נוֹמוּ בִּיסָאיוֹ"],["안 맵게 해 주세요","אָן מֶפְּקֶה הֶה ג׳וּסֶיוֹ"],["화장실 어디예요?","הְוָואגָ׳נְגְשִׁיל אוֹדִי יֶיוֹ?"],["계산해 주세요","קֶסָן הֶה ג׳וּסֶיוֹ"],["물","מוּל"],["이해 못 해요","אִיהֶה מוֹט הֶיוֹ"],["도와주세요!","טוֹוָוה ג׳וּסֶיוֹ!"]]],
  hi:["הינדי","hi-IN",[["नमस्ते","נָמַסְטֶה"],["धन्यवाद","דְהַנְיָוָואד"],["माफ़ कीजिए","מָאף קִיגִ׳יֶה"],["हाँ / नहीं","הָאן / נָהִין"],["कितने का है?","קִיטְנֶה קָא הֶה?"],["बहुत महँगा है","בָּהוּט מָהַנְגָה הֶה"],["तीखा नहीं","טִיקָה נָהִין"],["टॉयलेट कहाँ है?","טוֹיְלֶט קָהָאן הֶה?"],["बिल दीजिए","בִּיל דִיגִ׳יֶה"],["पानी","פָּאנִי"],["मैं नहीं समझा","מֶה נָהִין סָמְגָ׳ה"],["बचाओ!","בָּצָ׳או!"]]],
  ne:["נפאלית","ne-NP",[["नमस्ते","נָמַסְטֶה"],["धन्यवाद","דְהַנְיָבָּאד"],["माफ गर्नुहोस्","מָאף גַרְנוּהוֹס"],["हो / होइन","הוֹ / הוֹאִין"],["कति हो?","קָטִי הוֹ?"],["धेरै महँगो भयो","דֶרַאי מָהַנְגוֹ בְּהַיוֹ"],["पिरो नहाल्नुहोस्","פִּירוֹ נָהָאלְנוּהוֹס"],["शौचालय कहाँ छ?","שׁוֹצָ׳אלַאי קָהָאן צְ׳ה?"],["बिल दिनुहोस्","בִּיל דִינוּהוֹס"],["पानी","פָּאנִי"],["मैले बुझिनँ","מַאילֶה בּוּגִ׳ינָה"],["बचाउ!","בָּצָ׳או!"]]],
  es:["ספרדית","es-ES",[["Hola","אוֹלָה"],["Gracias","גְרַסְיָאס"],["Perdón","פֶּרְדוֹן"],["Sí / No","סִי / נוֹ"],["¿Cuánto cuesta?","קוּאַנְטוֹ קוּאֶסְטָה?"],["Es muy caro","אֶס מוּי קָארוֹ"],["Sin picante, por favor","סִין פִּיקָנְטֶה, פּוֹר פָבוֹר"],["¿Dónde está el baño?","דוֹנְדֶה אֶסְטָה אֶל בָּנְיוֹ?"],["La cuenta, por favor","לָה קוּאֶנְטָה, פּוֹר פָבוֹר"],["Agua","אָגוּאָה"],["No entiendo","נוֹ אֶנְטְיֶנְדוֹ"],["¡Ayuda!","אָיוּדָה!"]]],
  pt:["פורטוגזית","pt-BR",[["Olá","אוֹלָה"],["Obrigado / Obrigada","אוֹבְּרִיגָאדוּ / אוֹבְּרִיגָאדָה"],["Desculpe","דֶסְקוּלְפִּי"],["Sim / Não","סִים / נָאוּן"],["Quanto custa?","קְוָואנְטוּ קוּסְטָה?"],["Está muito caro","אֶסְטָה מוּינְטוּ קָארוּ"],["Sem pimenta, por favor","סֵיין פִּימֶנְטָה, פּוּר פָבוֹר"],["Onde fica o banheiro?","אוֹנְדְזִי פִיקָה אוּ בָּנְיֵירוּ?"],["A conta, por favor","אָה קוֹנְטָה, פּוּר פָבוֹר"],["Água","אָגְוָוה"],["Não entendo","נָאוּן אֶנְטֶנְדוּ"],["Socorro!","סוֹקוֹחוּ!"]]],
  fr:["צרפתית","fr-FR",[["Bonjour","בּוֹנְז׳וּר"],["Merci","מֶרְסִי"],["Pardon","פַּרְדוֹן"],["Oui / Non","וִוי / נוֹן"],["C'est combien ?","סֶה קוֹמְבְּיֶן?"],["C'est trop cher","סֶה טְרוֹ שֶׁר"],["Pas épicé, s'il vous plaît","פָּה אֶפִּיסֶה, סִיל וּו פְּלֶה"],["Où sont les toilettes ?","אוּ סוֹן לֶה טוּאָלֶט?"],["L'addition, s'il vous plaît","לָדִיסְיוֹן, סִיל וּו פְּלֶה"],["De l'eau","דֶה לוֹ"],["Je ne comprends pas","ז׳ֶה נֶה קוֹמְפְּרָן פָּה"],["Au secours !","אוֹ סְקוּר!"]]],
  it:["איטלקית","it-IT",[["Ciao / Buongiorno","צָ׳או / בּוּאוֹנְגִ׳ורְנוֹ"],["Grazie","גְרָצְיֶה"],["Scusi","סְקוּזִי"],["Sì / No","סִי / נוֹ"],["Quanto costa?","קְוָואנְטוֹ קוֹסְטָה?"],["È troppo caro","אֶה טְרוֹפּוֹ קָארוֹ"],["Non piccante, per favore","נוֹן פִּיקָנְטֶה, פֶּר פָבוֹרֶה"],["Dov'è il bagno?","דוֹבֶה אִיל בָּנְיוֹ?"],["Il conto, per favore","אִיל קוֹנְטוֹ, פֶּר פָבוֹרֶה"],["Acqua","אָקְוָוה"],["Non capisco","נוֹן קָפִּיסְקוֹ"],["Aiuto!","אָיוּטוֹ!"]]],
  de:["גרמנית","de-DE",[["Hallo","הָאלוֹ"],["Danke","דַנְקֶה"],["Entschuldigung","אֶנְטְשׁוּלְדִיגוּנְג"],["Ja / Nein","יָה / נַיין"],["Wie viel kostet das?","וִוי פִיל קוֹסְטֶט דָס?"],["Das ist zu teuer","דָס אִיסְט צוּ טוֹיֶיר"],["Nicht scharf, bitte","נִיכְט שַׁרְף, בִּיטֶה"],["Wo ist die Toilette?","ווֹ אִיסְט דִי טוֹאָלֶטֶה?"],["Die Rechnung, bitte","דִי רֶכְנוּנְג, בִּיטֶה"],["Wasser","וָואסֶר"],["Ich verstehe nicht","אִיךְ פֶרְשְׁטֵיֶיה נִיכְט"],["Hilfe!","הִילְפֶה!"]]],
  el:["יוונית","el-GR",[["Γεια σας","יָאסָס"],["Ευχαριστώ","אֶפְחָרִיסְטוֹ"],["Συγγνώμη","סִיגְנוֹמִי"],["Ναι / Όχι","נֶה / אוֹחִי"],["Πόσο κάνει;","פּוֹסוֹ קָאנִי?"],["Είναι πολύ ακριβό","אִינֶה פּוֹלִי אָקְרִיווֹ"],["Όχι καυτερό, παρακαλώ","אוֹחִי קָאפְטֶרוֹ, פָּרָקָאלוֹ"],["Πού είναι η τουαλέτα;","פּוּ אִינֶה אִי טוּאָלֶטָה?"],["Τον λογαριασμό, παρακαλώ","טוֹן לוֹגָרִיָאזְמוֹ, פָּרָקָאלוֹ"],["Νερό","נֶרוֹ"],["Δεν καταλαβαίνω","דֶן קָטָלָוֶנוֹ"],["Βοήθεια!","ווֹאִיתִיָה!"]]],
  tr:["טורקית","tr-TR",[["Merhaba","מֶרְהָבָּה"],["Teşekkürler","טֶשֶׁקְקוּרְלֶר"],["Pardon","פַּרְדוֹן"],["Evet / Hayır","אֶבֶת / הָאיִר"],["Ne kadar?","נֶה קָדָר?"],["Çok pahalı","צ׳וֹק פָּהָלִי"],["Acısız lütfen","אָגִ׳יסִיז לוּטְפֶן"],["Tuvalet nerede?","טוּוָולֶט נֶרֶדֶה?"],["Hesap lütfen","הֶסָאפּ לוּטְפֶן"],["Su","סוּ"],["Anlamıyorum","אָנְלָמִיוֹרוּם"],["İmdat!","אִימְדָאט!"]]],
  ar:["ערבית","ar-SA",[["مرحبا","מַרְחַבָּא"],["شكرا","שׁוּכְּרַן"],["آسف","אָסֶף"],["نعم / لا","נַעַם / לָא"],["بكم هذا؟","בִּכַּם הַאדַא?"],["غالي كثير","גָ׳אלִי כְּתִיר"],["بدون حار","בִּדוּן חַאר"],["وين الحمام؟","וֵין אִל-חַמַּאם?"],["الحساب من فضلك","אִל-חִסַאבּ, מִן פַדְלַכּ"],["مي","מַיּ"],["ما بفهم","מָא בַּפְהַם"],["النجدة!","אִן-נַגְ׳דֶה!"]]]
};
const CTRY_LANG={TH:"th",VN:"vi",ID:"id",MY:"id",JP:"ja",CN:"zh",TW:"zh",KR:"ko",IN:"hi",NP:"ne",
  ES:"es",MX:"es",CR:"es",CO:"es",EC:"es",PE:"es",BO:"es",CL:"es",AR:"es",BR:"pt",PT:"pt",FR:"fr",IT:"it",DE:"de",AT:"de",CH:"de",
  GR:"el",CY:"el",TR:"tr",AE:"ar",EG:"ar",JO:"ar",MA:"ar"};
let phLang="";
const voiceFor=lang=>{try{const vs=speechSynthesis.getVoices(),l=lang.toLowerCase();return vs.find(v=>v.lang.toLowerCase().replace("_","-")===l)||vs.find(v=>v.lang.toLowerCase().startsWith(l.slice(0,2)))||null}catch(e){return null}};
function say(text,lang){const v=voiceFor(lang);if(!v)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=v.lang;u.voice=v;u.rate=.85;speechSynthesis.speak(u)}
function openPhrases(lang){phLang=lang;openSheet("phrases");$("sheetTitle").textContent=`🗣️ ${PHRASES[lang][0]}`}
function prepPhrases(){
  const P=PHRASES[phLang];if(!P){$("phBody").replaceChildren();return}
  const [,speech,list]=P,canSay="speechSynthesis" in window&&!!voiceFor(speech);
  $("phBody").replaceChildren(
    el("p",{class:"wel-lead",text:canSay?"לחצו על 🔊 כדי לשמוע, או הראו את המסך.":"הראו את המסך, או קראו לפי ההגייה."}),
    ...list.map(([orig,pron],k)=>el("div",{class:"ph"},
      el("div",{class:"ph-t"},el("small",{text:PH_KEYS[k]}),el("b",{class:"ph-o",text:orig,dir:"auto"}),el("span",{class:"ph-p",text:pron})),
      canSay?el("button",{class:"x ed",type:"button","aria-label":"השמעה: "+PH_KEYS[k],onclick:()=>say(orig.split(" / ")[0],speech)},"🔊"):null)));
}
try{speechSynthesis.addEventListener("voiceschanged",()=>{if(sheetKind==="phrases")prepPhrases()})}catch(e){}

/* ================= SHARE LINK for family (read-only: route + journal, never money or documents) ================= */
const shareUrl=()=>S.shareToken?location.origin+location.pathname.replace(/[^/]*$/,"")+"share.html#"+S.shareToken:"";
function newToken(){const b=crypto.getRandomValues(new Uint8Array(18));return btoa(String.fromCharCode(...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function renderShareBox(){
  const box=$("shareBox");
  if(!S.shareToken){box.replaceChildren(el("button",{class:"set-row as-btn",type:"button",onclick:()=>saveSettings({...S,shareToken:newToken()},"הקישור למשפחה מוכן")},el("span",{text:"יצירת קישור למשפחה"}),el("b",{text:"+"})));return}
  const url=shareUrl();
  const off=el("button",{class:"set-row as-btn danger",type:"button"},el("span",{text:"ביטול הקישור"}),el("b",{text:"✕"}));
  off.addEventListener("click",()=>{if(!off.classList.contains("armed")){off.classList.add("armed");off.firstChild.textContent="ללחוץ שוב: הקישור יפסיק לעבוד";clearTimeout(off._t);off._t=setTimeout(()=>{off.classList.remove("armed");off.firstChild.textContent="ביטול הקישור"},3500);return}
    const {shareToken,...rest}=S;saveSettings({...rest},"הקישור בוטל. מי שקיבל אותו כבר לא יראה כלום")});
  box.replaceChildren(
    el("div",{class:"set-row share-url"},el("span",{text:"הקישור"}),el("a",{class:"who",href:url,target:"_blank",rel:"noopener",dir:"ltr",text:url.replace(/^https?:\/\//,"")})),
    el("button",{class:"set-row as-btn",type:"button",onclick:async()=>{const text=`🎒 ${S.name?S.name+": ":""}כאן אפשר לעקוב אחרי הטיול שלי`;
      try{if(navigator.share){await navigator.share({title:"הטיול שלי",text,url});return}}catch(e){if(e.name==="AbortError")return}
      try{await navigator.clipboard.writeText(url);toast("הקישור הועתק. אפשר להדביק בוואטסאפ")}catch(e){toast("לא הצלחנו להעתיק. לחצו לחיצה ארוכה על הקישור")}}},el("span",{text:"שליחת הקישור למשפחה"}),el("b",{text:"↗"})),
    off)}

/* ================= RECEIPT SCAN (text recognition on the phone; first time downloads a few MB) ================= */
let tessP=null;
function loadTess(){if(window.Tesseract)return Promise.resolve();if(tessP)return tessP;
  tessP=loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js","sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F").catch(e=>{tessP=null;throw e});return tessP}
// "1,250.00" → 1250 · "12,50" → 12.5 · "1.250.000" → 1250000
function toNum(tok){tok=tok.replace(/[\s']/g,"");const seps=tok.match(/[.,]/g)||[];if(!seps.length)return +tok;
  const li=Math.max(tok.lastIndexOf("."),tok.lastIndexOf(",")),tail=tok.slice(li+1),sep=tok[li];
  const decimal=tail.length<=2&&!(seps.length>1&&seps.every(c=>c===sep));
  return decimal?+(tok.slice(0,li).replace(/[.,]/g,"")+"."+tail):+tok.replace(/[.,]/g,"")}
function receiptTotal(text){
  const lines=String(text).split(/\n/).map(l=>l.trim()).filter(Boolean);
  const nums=l=>(l.match(/\d[\d.,' ]*\d|\d/g)||[]).map(toNum).filter(n=>n>0&&n<1e8);
  const KEY=/total|amount|grand|balance|to pay|payable|סה"?כ|סהכ|לתשלום|รวม|ยอด|tổng|cộng|thanh toán|importe|pagar|jumlah|合計|合计|总计|합계|toplam|summe|totale|montant/i;
  const SKIP=/sub ?-?total|change|cash|tip|vat|tax|discount|עודף|מע"?מ/i;
  const keyNums=lines.filter(l=>KEY.test(l)&&!SKIP.test(l)).flatMap(nums);
  if(keyNums.length)return Math.max(...keyNums);
  const all=lines.filter(l=>!/\d{1,2}[\/.:-]\d{1,2}[\/.:-]\d{2,4}|\d{2}:\d{2}|tel|phone|טל/i.test(l)).flatMap(nums).filter(n=>!(Number.isInteger(n)&&n>=1900&&n<=2100));
  return all.length?Math.max(...all):0}
$("scanBtn").addEventListener("click",()=>$("scanFile").click());
$("scanFile").addEventListener("change",async()=>{const f=$("scanFile").files[0];$("scanFile").value="";if(!f)return;
  if(!navigator.onLine){toast("הסריקה צריכה חיבור לאינטרנט. אפשר להקליד את הסכום");return}
  const b=$("scanBtn");b.disabled=true;b.textContent="קורא את הקבלה…";
  try{await loadTess();const img=await shrink(f)||f;
    const {data}=await Tesseract.recognize(img,"eng",{logger:m=>{if(m.status==="recognizing text")b.textContent=`קורא את הקבלה… ${Math.round(m.progress*100)}%`}});
    const n=receiptTotal(data?.text||"");
    if(n){$("eAmt").value=String(n);eConv();toast("מצאנו סכום. כדאי לבדוק שהוא נכון")}
    else toast("לא מצאנו סכום. נסו צילום ישר וקרוב, או הקלידו")}
  catch(e){console.error(e);toast("הסריקה לא הצליחה. אפשר להקליד את הסכום")}
  finally{b.disabled=false;b.textContent="סריקת קבלה"}});

/* ================= THEME: dark at night (19:00–06:00), by phone, or fixed ================= */
const themeMode=()=>{try{return localStorage.getItem("bp:theme")||"night"}catch(e){return"night"}};
function applyTheme(){const m=themeMode(),h=new Date().getHours(),r=document.documentElement;
  const t=m==="dark"||(m==="night"&&(h>=19||h<6))?"dark":m==="light"?"light":"";
  if(t)r.dataset.theme=t;else delete r.dataset.theme;
  const dark=t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#17130E":"#3E4A2F")}
$("sTheme").value=themeMode();
$("sTheme").addEventListener("change",()=>{try{localStorage.setItem("bp:theme",$("sTheme").value)}catch(e){}applyTheme();toast("נשמר")});
applyTheme();setInterval(applyTheme,60e3);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")applyTheme()});

/* ================= WEATHER for where you are (Open-Meteo, no key; cached 3h so it shows offline) ================= */
const WX={0:["☀️","בהיר"],1:["🌤️","בהיר ברובו"],2:["⛅","מעונן חלקית"],3:["☁️","מעונן"],45:["🌫️","ערפל"],48:["🌫️","ערפל"],51:["🌦️","טפטוף"],53:["🌦️","טפטוף"],55:["🌦️","טפטוף"],56:["🌧️","טפטוף קפוא"],57:["🌧️","טפטוף קפוא"],
  61:["🌧️","גשם קל"],63:["🌧️","גשם"],65:["🌧️","גשם חזק"],66:["🌧️","גשם קפוא"],67:["🌧️","גשם קפוא"],71:["🌨️","שלג קל"],73:["🌨️","שלג"],75:["❄️","שלג כבד"],77:["🌨️","שלג"],
  80:["🌦️","ממטרים"],81:["🌧️","ממטרים"],82:["⛈️","ממטרים חזקים"],85:["🌨️","ממטרי שלג"],86:["🌨️","ממטרי שלג"],95:["⛈️","סופת רעמים"],96:["⛈️","סופה וברד"],99:["⛈️","סופה וברד"]};
const wxPlace=()=>{const ps=places();return [...ps].reverse().find(p=>p.visited)||ps.find(p=>!p.visited)||null};
const wxCache=()=>{try{return JSON.parse(localStorage.getItem("bp:wx")||"null")}catch(e){return null}};
let wxBusy=false,wxTried={};
async function loadWeather(force){
  const p=wxPlace();if(!p||wxBusy||!navigator.onLine){renderWeather();return}
  wxTried[p.id+p.name]=Date.now();
  const c=wxCache();if(!force&&c&&c.id===p.id&&c.name===p.name&&Date.now()-c.at<3*3600e3){renderWeather();return}
  wxBusy=true;
  try{let lat=p.lat,lng=p.lng;
    if(lat==null){if(p.noGeo)return;const g=await geocode(p);
      await saveSettings({...S,places:places().map(x=>x.id===p.id?{...x,...(g||{noGeo:true})}:x)});if(!g)return;lat=g.lat;lng=g.lng}
    const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`);
    if(!r.ok){console.error("weather",r.status);return}const j=await r.json();
    try{localStorage.setItem("bp:wx",JSON.stringify({id:p.id,name:p.name,at:Date.now(),cur:j.current,daily:j.daily}))}catch(e){}
  }catch(e){console.error(e)}
  finally{wxBusy=false;renderWeather()}}
function renderWeather(){
  const card=$("wxCard"),p=wxPlace(),c=wxCache();
  const note=(t,btn)=>{card.hidden=false;card.open=false;card.classList.add("note");
    card.replaceChildren(el("summary",{},ico("sun"),el("span",{text:t}),btn||null))};
  if(!p)return note("מזג האוויר יופיע כאן כשתוסיפו יעד",el("button",{class:"link",type:"button","data-add":"place",text:"הוספת יעד"}));
  if(!c||c.id!==p.id||c.name!==p.name||!c.daily?.time){
    if(p.noGeo)return note(`לא מצאנו את ${p.name} במפה`,el("button",{class:"link",type:"button",text:"תיקון השם",onclick:()=>openSheet("place",p)}));
    if(!navigator.onLine)return note("מזג האוויר יחזור כשיהיה אינטרנט");
    const tried=wxTried[p.id+p.name];
    if(!wxBusy&&!tried){setTimeout(()=>loadWeather(),0);return note("בודקים את מזג האוויר…")}
    if(wxBusy)return note("בודקים את מזג האוויר…");
    return note("מזג האוויר לא נטען",el("button",{class:"link",type:"button",text:"לנסות שוב",onclick:()=>{delete wxTried[p.id+p.name];loadWeather(true)}}))}
  const d=c.daily,cur=c.cur,age=Math.floor((Date.now()-c.at)/36e5);card.hidden=false;card.classList.remove("note");
  const code=cur?cur.weather_code:d.weather_code[0],[ic,lb]=WX[code]||["🌡️",""];
  const temp=cur?Math.round(cur.temperature_2m):Math.round(d.temperature_2m_max[0]);
  card.replaceChildren(
    el("summary",{},el("span",{class:"wx-ic",text:ic}),el("span",{},el("b",{text:`${temp}°`}),` ב${p.name}${lb?", "+lb:""}`),el("small",{class:"wx-more",text:"3 ימים"})),
    el("div",{class:"wx"},...d.time.map((t,k)=>{const [i2,l2]=WX[d.weather_code[k]]||["🌡️",""],rain=d.precipitation_probability_max?.[k];
      return el("div",{class:"wx-d"},el("small",{text:k===0?"היום":k===1?"מחר":hDate(t,{weekday:"long"})}),el("span",{class:"wx-i",text:i2}),
        el("b",{text:`${Math.round(d.temperature_2m_max[k])}° / ${Math.round(d.temperature_2m_min[k])}°`}),el("small",{text:rain>=30?`${rain}% גשם`:l2}))})),
    ...(age>=3?[el("small",{class:"eyebrow",text:`עודכן לפני ${age} שעות`})]:[]))}

/* ================= VISA day countdown ================= */
const visas=()=>S.visas&&typeof S.visas==="object"?S.visas:{};
const visaEnd=v=>{const d=new Date(v.entry+"T00:00");d.setDate(d.getDate()+(+v.days||0)-1);return iso(d)};
function activeVisas(){return Object.entries(visas()).filter(([,v])=>v?.entry&&+v.days>0).map(([c,v])=>({code:c,v,end:visaEnd(v),left:dayDiff(today(),visaEnd(v))})).filter(x=>x.left>=-3).sort((a,b)=>a.left-b.left)}
const daysTxt=n=>n===1?"יום אחד":`${n} ימים`;
function visaAlerts(){return activeVisas().filter(x=>x.left<=7).map(({code,left,end})=>{const n=ctry(code)?.[1]||code;
  return [left<=2?"bad":"warn",left>0?`הוויזה ל${n} נגמרת בעוד ${daysTxt(left)} (היום האחרון: ${hDate(end,{day:"numeric",month:"numeric"})})`:left===0?`היום האחרון בוויזה ל${n}`:`הוויזה ל${n} נגמרה לפני ${daysTxt(-left)}`,"#home"]})}
function renderVisaCard(){
  const card=$("visaCard"),vs=activeVisas().filter(x=>x.left>=0);if(!vs.length){card.hidden=true;return}
  card.hidden=false;
  card.replaceChildren(el("h2",{class:"card-h",text:"ימי ויזה"}),...vs.map(({code,left,end})=>{const [f,n]=ctry(code)||["🛂",code];
    return el("div",{class:"visa-row"+(left<=7?" soon":"")},el("span",{class:"bk-i",text:f}),
      el("div",{class:"bk-t"},el("b",{text:left?`עוד ${daysTxt(left)} ב${n}`:`היום היום האחרון ב${n}!`}),el("small",{text:"היום האחרון: "+hDate(end,{weekday:"short",day:"numeric",month:"short"})})),
      edBtn("עריכת הוויזה",()=>openVisa(code)))}))}
function visaBlock(code){const v=visas()[code];
  if(!v)return el("button",{class:"btn sm ghost-b",type:"button",text:"ספירת ימי ויזה",onclick:()=>openVisa(code)});
  const end=visaEnd(v),left=dayDiff(today(),end);
  return el("div",{class:"visa-box"},el("p",{text:`נכנסתם ב-${hDate(v.entry)} · מותר ${v.days} ימים · ${left>0?`עוד ${daysTxt(left)} (היום האחרון ${hDate(end)})`:left===0?"היום היום האחרון!":`נגמרה ב-${hDate(end)}`}`}),
    el("div",{class:"row-btns"},el("button",{class:"btn sm ghost-b",type:"button",text:"עריכה",onclick:()=>openVisa(code)}),
      el("button",{class:"btn sm ghost-b",type:"button",text:"מחיקת הספירה",onclick:async()=>{const {[code]:_,...rest}=visas();if(await saveSettings({...S,visas:rest},"הספירה נמחקה"))prepCountry()}})))}
let visaCode="";
function openVisa(code){visaCode=code;openSheet("visa");const c=ctry(code);$("sheetTitle").textContent=`ויזה ל${c?c[1]:code}`}
function prepVisa(){const v=visas()[visaCode];$("vEntry").value=v?.entry||today();$("vDays").value=v?.days||""}
$("visaForm").addEventListener("submit",async e=>{e.preventDefault();const entry=$("vEntry").value,days=Math.round(+$("vDays").value);
  if(!entry){toast("מתי נכנסתם?");$("vEntry").focus();return}
  if(!(days>0&&days<=365)){toast("כמה ימים מותר להישאר?");$("vDays").focus();return}
  document.activeElement?.blur?.();
  const end=visaEnd({entry,days});
  if(await saveSettings({...S,visas:{...visas(),[visaCode]:{entry,days}}},`נשמר. היום האחרון: ${hDate(end)}`)){closeSheet();go("home")}});

/* ================= HOME TIME (Israel) ================= */
function tzStamp(tz){const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute)}
const hoursTxt=h=>h===1?"שעה":h===2?"שעתיים":`${String(h).replace(".5","½")} שעות`;
function renderClock(){
  const c=$("homeClock");
  try{const n=new Date(),here=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate(),n.getHours(),n.getMinutes()),il=tzStamp("Asia/Jerusalem");
    const diff=Math.round((here-il)/18e5)/2;if(!diff){c.hidden=true;return}
    const ih=new Date(il).getUTCHours(),t=n.toLocaleTimeString("he-IL",{timeZone:"Asia/Jerusalem",hour:"2-digit",minute:"2-digit"});
    c.hidden=false;c.textContent=`🇮🇱 בארץ עכשיו ${t} · ${hoursTxt(Math.abs(diff))} ${diff>0?"פחות מכאן":"יותר מכאן"}${ih>=23||ih<7?", שם עכשיו לילה":""}`}
  catch(e){c.hidden=true}}
setInterval(()=>{if(!$("v-home").hidden)renderClock()},30e3);

/* ================= LAST 7 DAYS (during the trip) ================= */
function renderWeek(T){
  const c=$("weekCard");if(!T.inTrip||dayDiff(S.start,T.t)<2){c.hidden=true;return}
  const d=new Date(T.t+"T00:00");d.setDate(d.getDate()-6);const from=iso(d),days=Math.min(7,dayDiff(S.start,T.t)+1);
  const sp=sum(expenses.filter(x=>x.date>=from&&x.date>=S.start&&x.cat!=="טיסות"),x=>x.ils);
  const pg=journal().filter(j=>j.date>=from).length,np=places().filter(p=>p.visited&&p.date>=from).length;
  c.hidden=false;
  c.replaceChildren(el("h2",{class:"card-h",text:"השבוע שלך"}),el("div",{class:"stats"},stat("הוצאות",ils(sp),`≈ ${ils(sp/days)} ליום`),stat("דפים ביומן",String(pg),pg?"":"מה קרה השבוע?"),stat("מקומות חדשים",String(np))))}

function renderAll(){renderBookings();renderShareBox();renderHome();renderPrep();renderSpend();renderSplit();renderEarn();renderDocs();renderJournal();renderSettings();renderTrips();renderMoney();checkBadges();if(sheetKind==="sos"&&!sosEdit)drawSos()}


/* ================= STORIES: a swipeable intro for new users (tap = next, hold = pause) ================= */
const STORIES=[
  {bg:"jungle",em:"🎒",h:"ברוכים הבאים ל־Backpack",p:"כל הטיול שלך, בתרמיל אחד. חצי דקה ואתם מכירים הכל."},
  {bg:"coral",em:"💰",h:"כמה נשאר להיום?",p:"מוסיפים הוצאה במטבע המקומי, והאפליקציה ממירה לשקלים ומראה כמה נשאר לכם להיום. עובד גם בלי קליטה.",demo:["฿350 ← ₪36","נשאר להיום ₪214"]},
  {bg:"indigo",em:"🛂",h:"הדרכון תמיד איתך",p:"מצלמים פעם אחת את הדרכון, הביטוח והכרטיסים. הם מחכים כאן כשצריך להציג אותם.",demo:["דרכון · בתוקף עד 2031","ביטוח · עוד 87 ימים"]},
  {bg:"lagoon",em:"🗺️",h:"המסלול והיומן",p:"מוסיפים יעדים ורואים אותם על המפה, עם מזג האוויר. בכל יום אפשר לכתוב דף ביומן ולהוסיף תמונות.",demo:["בנגקוק ✓","צ׳יאנג מאי","פאי"]},
  {bg:"mango",em:"🤝",h:"מתחלקים בלי ויכוחים",p:"שילמת על ההוסטל, החבר על המונית? רושמים, והאפליקציה מחשבת מי חייב למי.",demo:["דני חייב לך ₪120"]},
  {bg:"plum",em:"👨‍👩‍👧",h:"ההורים רגועים",p:"שולחים להם קישור, והם רואים איפה אתם ואת היומן. בלי כסף ובלי מסמכים.",demo:["עכשיו בצ׳יאנג מאי 🇹🇭"]},
  {bg:"sky",em:"🔔",h:"שומרים עליכם",p:"תזכורת יום לפני טיסה, התראה לפני שהוויזה נגמרת, וכרטיס חירום בלחיצה אחת.",demo:["✈️ מחר: טיסה להאנוי 07:40"]},
  {bg:"jungle",em:"✈️",h:"יוצאים לדרך",p:"כמה שאלות קצרות על הטיול, ואתם מוכנים.",cta:"בואו נתחיל"}];
const ST_MS=6500,stKey="bp:stories";
let stI=0,stT=0,stStart=0,stLeft=ST_MS,stPaused=false,stAfter=null,stHold=0,stDown=0;
const storiesSeen=()=>{try{return !!localStorage.getItem(stKey)}catch(e){return true}};
function openStories(after){stAfter=after||null;$("stories").hidden=false;document.body.style.overflow="hidden";
  $("stBars").replaceChildren(...STORIES.map(()=>el("i",{},el("b"))));stShow(0);setTimeout(()=>$("stClose").focus({preventScroll:true}),50)}
function closeStories(){clearTimeout(stT);clearTimeout(stHold);$("stories").hidden=true;document.body.style.overflow="";try{localStorage.setItem(stKey,"1")}catch(e){}
  const a=stAfter;stAfter=null;if(a)a()}
function stShow(i){if(i>=STORIES.length){closeStories();return}
  stI=Math.max(0,i);const s=STORIES[stI];stPaused=false;$("stories").dataset.bg=s.bg;
  [...$("stBars").children].forEach((b,k)=>{const f=b.firstChild;f.style.transition="none";f.style.width=k<stI||(k===stI&&s.cta)?"100%":"0%"});
  const sl=$("stSlide");
  sl.replaceChildren(...[el("div",{class:"st-em",text:s.em}),el("h2",{text:s.h}),el("p",{text:s.p}),
    s.demo?el("div",{class:"st-demo"},...s.demo.map(t=>el("span",{text:t}))):null,
    s.cta?el("button",{class:"btn big st-cta",type:"button",text:s.cta,onclick:closeStories}):null].filter(Boolean));
  sl.classList.remove("in");void sl.offsetWidth;sl.classList.add("in");
  stLeft=ST_MS;stRun()}
function stRun(){clearTimeout(stT);if(STORIES[stI].cta)return;
  stStart=Date.now();const f=$("stBars").children[stI].firstChild;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transition=`width ${stLeft}ms linear`;f.style.width="100%"}));
  stT=setTimeout(()=>stShow(stI+1),stLeft)}
function stPause(){if(stPaused||STORIES[stI].cta)return;stPaused=true;clearTimeout(stT);stLeft=Math.max(300,stLeft-(Date.now()-stStart));
  const f=$("stBars").children[stI].firstChild;f.style.width=getComputedStyle(f).width;f.style.transition="none"}
function stResume(){if(stPaused){stPaused=false;stRun()}}
// tap on the left side = next (RTL), right side = back; holding pauses
$("stNav").addEventListener("pointerdown",e=>{stDown=Date.now();clearTimeout(stHold);stHold=setTimeout(stPause,180)});
$("stNav").addEventListener("pointerup",e=>{clearTimeout(stHold);const held=Date.now()-stDown>=250;
  if(held){stResume();return}
  const r=$("stories").getBoundingClientRect(),back=e.clientX>r.left+r.width*.67;stShow(back?stI-1:stI+1)});
$("stNav").addEventListener("pointercancel",()=>{clearTimeout(stHold);stResume()});
$("stNav").addEventListener("contextmenu",e=>e.preventDefault());
$("stClose").addEventListener("click",closeStories);
addEventListener("keydown",e=>{if($("stories").hidden)return;
  if(e.key==="Escape")closeStories();else if(e.key==="ArrowLeft")stShow(stI+1);else if(e.key==="ArrowRight")stShow(stI-1)});
document.addEventListener("visibilitychange",()=>{if($("stories").hidden)return;if(document.hidden)stPause();else stResume()});
$("tourBtn").addEventListener("click",()=>openStories());

/* ================= SPLIT: shared costs with trip partners (kept in settings, no extra table) ================= */
const split=()=>{const s=S.split&&typeof S.split==="object"?S.split:{};return{people:Array.isArray(s.people)?s.people:[],items:Array.isArray(s.items)?s.items:[]}};
const pName=id=>id==="me"?"אני":(split().people.find(p=>p.id===id)?.name||"?");
function balances(){const b={me:0};split().people.forEach(p=>b[p.id]=0);
  for(const x of split().items){
    if(x.kind==="settle"){if(x.from in b)b[x.from]+=x.ils;if(x.to in b)b[x.to]-=x.ils;continue}
    const w=(x.with||[]).filter(id=>id in b);if(!w.length||!(x.by in b))continue;
    b[x.by]+=x.ils;w.forEach(id=>b[id]-=x.ils/w.length)}
  return b}
// fewest payments that settle everyone
function settleUps(){const b=balances(),cr=[],db=[];
  for(const[id,v]of Object.entries(b)){const r=Math.round(v*100)/100;if(r>0.5)cr.push([id,r]);else if(r<-0.5)db.push([id,-r])}
  cr.sort((a,c)=>c[1]-a[1]);db.sort((a,c)=>c[1]-a[1]);const out=[];let i=0,j=0;
  while(i<db.length&&j<cr.length){const m=Math.min(db[i][1],cr[j][1]);out.push({from:db[i][0],to:cr[j][0],ils:Math.round(m*100)/100});
    db[i][1]-=m;cr[j][1]-=m;if(db[i][1]<0.5)i++;if(cr[j][1]<0.5)j++}
  return out}
const owesTxt=({from,to,ils:v})=>from==="me"?`אתם חייבים ל${pName(to)} ${ils(v)}`:to==="me"?`מגיע לכם ${ils(v)} מ${pName(from)}`:`ל${pName(to)} מגיע ${ils(v)} מ${pName(from)}`;
async function saveSplit(next,msg){return saveSettings({...S,split:{...split(),...next}},msg)}
function renderSplit(){
  const card=$("splitCard");if(!card)return;const {people,items}=split();
  const addP=el("form",{class:"sp-add",novalidate:true},el("input",{id:"spNew",maxlength:"20",placeholder:"שם של מי שטס איתכם","aria-label":"שם"}),el("button",{class:"btn sm ghost-b",type:"submit",text:"+ הוספה"}));
  addP.addEventListener("submit",async e=>{e.preventDefault();const n=$("spNew").value.trim();if(!n){$("spNew").focus();return}
    if(people.some(p=>p.name===n)){toast("השם הזה כבר ברשימה");return}
    await saveSplit({people:[...people,{id:uid(),name:n}]},"נוסף לרשימה")});
  if(!people.length){card.replaceChildren(el("h2",{class:"card-h",text:"מתחלקים עם חברים"}),
    el("p",{class:"muted",text:"טסים עם עוד מישהו? מוסיפים אותו כאן, רושמים מי שילם על מה, ורואים מי חייב למי."}),addP);return}
  const ups=settleUps();
  const chips=el("div",{class:"chips wrap sp-people"},...people.map(p=>{const used=items.some(x=>x.by===p.id||x.from===p.id||x.to===p.id||(x.with||[]).includes(p.id));
    return el("span",{class:"chip"},p.name,used?null:el("button",{class:"x",type:"button","aria-label":`הסרת ${p.name}`,text:"✕",onclick:()=>saveSplit({people:people.filter(q=>q.id!==p.id)},"הוסר מהרשימה")}))}));
  const recent=items.slice(-6).reverse();
  card.replaceChildren(...[
    el("div",{class:"card-hh"},el("h2",{class:"card-h",text:"מתחלקים עם חברים"}),el("button",{class:"btn sm coral",type:"button",text:"+ הוצאה משותפת",onclick:()=>openSheet("split")})),
    ups.length?el("div",{class:"sp-bal"},...ups.map(u=>el("div",{class:"sp-row"+(u.to==="me"?" plus":u.from==="me"?" minus":"")},el("b",{text:owesTxt(u)}),
      el("button",{class:"btn sm ghost-b",type:"button",text:"סגרנו",onclick:async()=>{
        await saveSplit({items:[...split().items,{id:uid(),kind:"settle",from:u.from,to:u.to,ils:u.ils,date:today()}]},"סגרתם את החשבון")}}))))
      :el("p",{class:"sp-even",text:items.length?"אף אחד לא חייב לאף אחד":"אין עדיין הוצאות משותפות."}),
    recent.length?el("ul",{class:"sp-list"},...recent.map(x=>el("li",{},
      el("span",{text:x.kind==="settle"?(x.to==="me"?`קיבלתם החזר מ${pName(x.from)}`:x.from==="me"?`החזרתם ל${pName(x.to)}`:`החזר מ${pName(x.from)} ל${pName(x.to)}`):`${x.desc||"הוצאה"}, ${x.by==="me"?"שילמתם":"התשלום של "+pName(x.by)}`}),
      el("b",{text:x.kind==="settle"?ils(x.ils):x.cur==="ILS"?ils(x.amount):`${fmt(x.amount)} ${x.cur}`}),
      el("button",{class:"x",type:"button","aria-label":"מחיקה",text:"✕",onclick:e=>delSplit(x,e.currentTarget)})))):null,
    el("details",{class:"sp-more"},el("summary",{text:`חברים לטיול (${people.length})`}),chips,addP)].filter(Boolean))}
async function delSplit(x,btn){
  if(!btn.classList.contains("armed")){btn.classList.add("armed");btn.textContent="למחוק?";setTimeout(()=>{if(btn.isConnected){btn.classList.remove("armed");btn.textContent="✕"}},3000);return}
  if(!await saveSplit({items:split().items.filter(y=>y.id!==x.id)},"נמחק"))return;
  const ex=x.expId&&expenses.find(e=>e.id===x.expId);if(ex)removeRow("expenses",expenses,ex,"נמחק גם מההוצאות שלך")}
let spCur="",spBy="me",spWith=[];
const spRate=()=>rate(spCur);
function spConv(){const a=+$("spAmt").value,n=spWith.length;
  $("spConv").textContent=!a?" ":`${spCur==="ILS"?"":"≈ "+ils(a*spRate())+" · "}${n?`כל אחד ${ils(a*spRate()/n)}`:"בחרו בין מי מתחלקים"}`}
function prepSplit(){const {people}=split();spCur=S.defaultCur||"USD";spBy="me";spWith=["me",...people.map(p=>p.id)];
  ["spDesc","spAmt"].forEach(i=>$(i).value="");$("spMine").checked=true;
  const main=[...new Set([S.defaultCur,"ILS","USD"])].filter(Boolean);
  const drawCur=()=>$("spCurRow").replaceChildren(...main.map(c=>el("button",{class:"chip",type:"button",role:"radio","aria-checked":String(c===spCur),text:c,onclick:()=>{spCur=c;drawCur();spConv()}})));
  drawCur();
  const all=[["me","אני"],...people.map(p=>[p.id,p.name])];
  radioChips($("spBy"),all.map(([v,l])=>[v,l]),spBy,v=>spBy=v);
  const drawWith=()=>$("spWith").replaceChildren(...all.map(([v,l])=>el("button",{class:"chip",type:"button","aria-pressed":String(spWith.includes(v)),text:l,
    onclick:()=>{spWith=spWith.includes(v)?spWith.filter(x=>x!==v):[...spWith,v];drawWith();spConv();$("spMineRow").hidden=!spWith.includes("me")}})));
  drawWith();$("spMineRow").hidden=false;spConv();
  $("spEmpty").hidden=!!people.length;$("splitForm").querySelectorAll(".sp-needs").forEach(n=>n.hidden=!people.length)}
$("spAmt").addEventListener("input",spConv);
$("splitForm").addEventListener("submit",async e=>{e.preventDefault();
  if(!split().people.length){$("spEmptyName").focus();return}
  const amount=+$("spAmt").value,desc=$("spDesc").value.trim();
  if(!(amount>0)){toast("כמה זה עלה?");$("spAmt").focus();return}
  if(!spWith.length){toast("בין מי מתחלקים?");return}
  document.activeElement?.blur?.();
  const r=spRate(),item={id:uid(),date:today(),desc,amount,cur:spCur,rate:r,ils:Math.round(amount*r*100)/100,by:spBy,with:[...spWith]};
  if($("spMine").checked&&spWith.includes("me")){const share=Math.round(amount/spWith.length*100)/100;
    const row=await addRow("expenses",expenses,{amount:share,cur:spCur,rate:r,ils:Math.round(share*r*100)/100,cat:"אחר",date:item.date,note:(desc||"הוצאה משותפת")+" (החלק שלי)"});
    if(row)item.expId=row.id}
  if(await saveSplit({items:[...split().items,item]},"נשמר"))closeSheet()});
$("spEmptyForm").addEventListener("click",async e=>{if(e.target.id!=="spEmptyAdd")return;const n=$("spEmptyName").value.trim();if(!n){$("spEmptyName").focus();return}
  if(await saveSplit({people:[...split().people,{id:uid(),name:n}]},"נוסף לרשימה")){$("spEmptyName").value="";prepSplit()}});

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
  S={...DEFAULT_SETTINGS};tasks=[];expenses=[];income=[];docs=[];trips=[];loaded=false;$("barcode").replaceChildren();
  loadCache();renderAll();route();offLoad();loadAll();fetchLive();checkAdmin();
}
// owner-only link to the usage numbers (the server decides; this only shows or hides the link)
async function checkAdmin(){const k="bp:admin:"+user.id;try{$("statsLink").hidden=localStorage.getItem(k)!=="1"}catch(e){}
  try{const n=localStorage.getItem(k+":n");if(n)showUsers(JSON.parse(n))}catch(e){}
  try{const {data,error}=await sb.rpc("is_app_admin");if(error)return;$("statsLink").hidden=!data;try{localStorage.setItem(k,data?"1":"0")}catch(e){}
    if(data){const r=await sb.rpc("app_stats");if(!r.error&&r.data){const v={u:r.data.users,w:r.data.new7};showUsers(v);try{localStorage.setItem(k+":n",JSON.stringify(v))}catch(e){}}}}catch(e){}}
/* owner-only site stats sheet: numbers + who signed up (same idea as the profile stats in Poker House) */
const ST={tab:"nums",d:null,u:null,q:""};
$("statsLink").addEventListener("click",()=>openSheet("stats"));
$("stSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;ST.tab=b.dataset.t;renderStats()});
async function prepStats(){ST.q="";renderStats();
  const [a,b]=await Promise.all([sb.rpc("app_stats"),sb.rpc("app_users")]);
  if(!a.error)ST.d=a.data;if(!b.error&&Array.isArray(b.data))ST.u=b.data;
  if(a.error&&b.error){$("stBody").replaceChildren(el("p",{class:"st-empty",text:navigator.onLine?"לא הצלחנו לטעון. נסו שוב בעוד רגע.":"אין חיבור לאינטרנט."}));return}
  renderStats()}
function renderStats(){
  const U=ST.u||[],d=ST.d;
  document.querySelectorAll("#stSeg button").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.t===ST.tab));if(b.dataset.t==="users")b.textContent="משתמשים"+(U.length?` (${U.length})`:"")});
  const body=$("stBody");
  if(ST.tab==="users"){
    if(!ST.u){body.replaceChildren(el("p",{class:"st-empty",text:"טוען…"}));return}
    if(!U.length){body.replaceChildren(el("p",{class:"st-empty",text:"עוד אין משתמשים."}));return}
    const day=v=>v?new Date(v).toLocaleDateString("he-IL",{day:"numeric",month:"numeric",year:"2-digit"}):"—";
    const ini=n=>(n||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase()||"?";
    const search=el("input",{class:"st-search",type:"search",placeholder:"חיפוש לפי שם או מייל",autocomplete:"off",value:ST.q});
    const list=el("div",{class:"st-users"},...U.map(u=>el("div",{class:"st-u","data-q":((u.name||"")+" "+(u.email||"")).toLowerCase()},
      el("div",{class:"st-who"},el("span",{class:"st-av",text:ini(u.name||u.email)}),el("div",{},el("b",{text:u.name||"בלי שם"}),el("small",{dir:"ltr",text:u.email||""}))),
      el("div",{class:"st-meta"},el("span",{text:"נרשם "+day(u.joined)}),el("span",{text:"נכנס "+day(u.lastSeen)}),
        !u.confirmed?el("em",{class:"no",text:"לא אישר מייל"}):u.trip?el("em",{text:"הגדיר טיול"}):el("em",{class:"no",text:"בלי טיול"})))));
    const filter=()=>{const v=search.value.trim().toLowerCase();ST.q=search.value;list.querySelectorAll(".st-u").forEach(r=>r.hidden=!!v&&!r.dataset.q.includes(v))};
    search.addEventListener("input",filter);body.replaceChildren(search,list);filter();return}
  if(!d){body.replaceChildren(el("p",{class:"st-empty",text:"טוען…"}));return}
  const pct=(a,b)=>b?Math.round((a||0)/b*100)+"%":"";
  const tiles=[["משתמשים",d.users,d.new7?`+${fmt(d.new7)} השבוע`:""],["פעילים השבוע",d.active7,pct(d.active7,d.users)?pct(d.active7,d.users)+" מהמשתמשים":""],["פעילים החודש",d.active30,""],
    ["הגדירו טיול",d.withTrip,pct(d.withTrip,d.users)],["הוצאות",d.expenses,"נרשמו"],["מסמכים",d.docs,"בתיקים"],["דפי יומן",d.journal,""],["קישור למשפחה",d.shares,"שיתפו"],["התראות",d.push,"הפעילו"]];
  body.replaceChildren(el("p",{class:"st-note",text:"פעילים = הוסיפו או שינו משהו. לא רואים מה מישהו שמר."}),
    el("div",{class:"st-grid"},...tiles.map(([l,v,sub])=>el("div",{class:"st-tile"},el("span",{text:l}),el("b",{text:fmt(v||0)}),sub?el("small",{text:sub}):null))),
    el("a",{class:"st-more",href:"stats.html",text:"גרף הרשמות ופירוט נוסף ←"}))}
function showUsers(v){$("statsUsers").textContent=fmt(v.u||0);$("statsSub").textContent=v.w?`+${fmt(v.w)} השבוע · רק לך`:"גלוי רק לך"}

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
if("serviceWorker" in navigator){const had=!!navigator.serviceWorker.controller;let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded&&!sheetKind){reloaded=true;location.reload()}});
  addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>{document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")r.update().catch(()=>{})})}).catch(()=>{}))}
})();
