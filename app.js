const $=id=>document.getElementById(id);
const T={
ar:{title:'فاتورة إيجار',no:'رقم الفاتورة',date:'التاريخ',name:'اسم النزيل / الجهة',type:'نوع الشقة',big:'كبيرة (غرفتين)',small:'صغيرة (غرفة)',bigW:'كبيرة',smallW:'صغيرة',aptShort:'رقم الشقة',period:'الفترة',from:'من',to:'إلى',daysShort:'الأيام',rateShort:'سعر اليوم',sum:'الإجمالي',count:'عدد الشقق',curNote:'المبالغ بالجنيه السوداني',total:'المبلغ الإجمالي',paid:'المبلغ المدفوع',rest:'المبلغ المتبقي',notes:'ملاحظات',sign:'موظف الاستقبال',thanks:'شكراً لزيارتكم، مع تمنياتنا لكم بإقامة سعيدة',address:'ودمدني، شارع المحطة، جنوب برج العمال',phone:'هاتف',cur:'جنيه سوداني',none:'لا يوجد'},
en:{title:'Rental Invoice',no:'Invoice No.',date:'Date',name:'Guest / Organization Name',type:'Apartment Type',big:'Large (2 Rooms)',small:'Small (1 Room)',bigW:'Large',smallW:'Small',aptShort:'Apt. No.',period:'Stay Period',from:'From',to:'To',daysShort:'Days',rateShort:'Daily Rate',sum:'Total',count:'Number of Apartments',curNote:'All amounts are in Sudanese Pounds (SDG)',total:'Total Amount',paid:'Amount Paid',rest:'Balance Due',notes:'Notes',sign:'Receptionist',thanks:'Thank you for your visit. We wish you a pleasant stay.',address:'Wad Madani, Station Street, south of the Workers Tower',phone:'Phone',cur:'SDG',none:'None'}};
/* كتابة الأسماء العربية بالحروف الإنجليزية (تعمل بدون إنترنت) */
const clean=w=>w.replace(/[ً-ٰٟـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const DICT={};
('الامل Al-Amal,امل Amal,الخير Al-Khair,السلام Al-Salam,النهضه Al-Nahda,التنميه Development,الاغاثه Relief,الانسانيه Humanitarian,للتجاره Trading,التجاريه Trading,محمد Mohamed,احمد Ahmed,محمود Mahmoud,مصطفي Mustafa,المصطفي Al-Mustafa,علي Ali,عمر Omer,عثمان Osman,ابراهيم Ibrahim,اسماعيل Ismail,اسحق Ishag,اسحاق Ishag,يوسف Yousif,يعقوب Yagoub,موسي Musa,عيسي Eisa,ادم Adam,نوح Noah,داود Dawoud,سليمان Suliman,حسن Hassan,حسين Hussein,خالد Khalid,طارق Tarig,صلاح Salah,الدين Eldin,عبدالله Abdalla,عبدالرحمن Abdelrahman,عبدالرحيم Abdelrahim,عبدالعزيز Abdelaziz,عبدالقادر Abdelgadir,عبدالكريم Abdelkarim,عبداللطيف Abdellatif,عبدالمنعم Abdelmoniem,عبدالحميد Abdelhamid,عبدالمجيد Abdelmajid,عبدالباقي Abdelbagi,عبدالوهاب Abdelwahab,عبدالسلام Abdelsalam,الله Allah,الرحمن Elrahman,الطيب Eltayeb,طيب Tayeb,البشير Elbashir,بشير Bashir,الامين Elamin,امين Amin,الصادق Elsadig,صادق Sadig,الفاتح Elfatih,المعتصم Elmutasim,معتصم Mutasim,التجاني Eltijani,الشيخ Elsheikh,حاج Haj,الحاج Elhaj,بابكر Babiker,ابوبكر Abubakr,عوض Awad,حامد Hamid,حمد Hamad,ياسر Yasir,ياسين Yassin,انس Anas,ايمن Ayman,امجد Amjad,اسامه Osama,معاويه Muawia,مجدي Magdi,وليد Waleed,هشام Hisham,عماد Imad,عادل Adil,كمال Kamal,جمال Jamal,جعفر Jaafar,حمزه Hamza,بلال Bilal,زكريا Zakaria,يحيي Yahia,نصر Nasr,سعيد Saeed,سعد Saad,فيصل Faisal,ماجد Majid,مازن Mazin,منتصر Muntasir,مبارك Mubarak,النور Elnour,نور Nour,التوم Eltom,الزين Elzain,المهدي Elmahdi,قاسم Gasim,صديق Siddig,الصديق Elsiddig,رحمه Rahma,فاطمه Fatima,عائشه Aisha,خديجه Khadija,مريم Mariam,امنه Amna,زينب Zainab,سلمي Salma,ساره Sara,هدي Huda,اميره Amira,سمر Samar,مني Mona,نجلاء Naglaa,ايمان Iman,اسراء Israa,الاء Alaa,رانيا Rania,سودان Sudan,السودان Sudan,السوداني Sudanese,السودانيه Sudanese,الخرطوم Khartoum,الجزيره Al-Jazira,مدني Madani,ود Wad,ودمدني Wad Madani,النيل Al-Nile,الازرق Blue,الابيض White,بنك Bank,جامعه University,وزاره Ministry,مستشفي Hospital,مجموعه Group,مؤسسه Foundation,هيئه Authority,اتحاد Union,جمعيه Association,مركز Center,مكتب Office,وكاله Agency,ديوان Chamber')
 .split(',').forEach(x=>{const i=x.indexOf(' ');DICT[clean(x.slice(0,i))]=x.slice(i+1)});
/* كلمات الجهات: توضع في آخر الاسم بالإنجليزية */
const ORG={'شركه':'Company','منظمه':'Organization','مؤسسه':'Foundation','جمعيه':'Association','مجموعه':'Group','مكتب':'Office','وكاله':'Agency','مركز':'Center','بنك':'Bank','جامعه':'University','مستشفي':'Hospital'};
const CH={'ا':'a','ب':'b','ت':'t','ث':'th','ج':'j','ح':'h','خ':'kh','د':'d','ذ':'z','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a','غ':'gh','ف':'f','ق':'g','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'ou','ي':'i','ء':'','ئ':'e','ؤ':'o'};
const cap=w=>w?w[0].toUpperCase()+w.slice(1):'';
function word(w){
 const k=clean(w);
 if(w==='BlueNile')return 'Blue Nile';
 if(w==='WhiteNile')return 'White Nile';
 if(DICT[k])return DICT[k];
 if(!/[ء-ي]/.test(k))return latin(w);
 if(k.startsWith('ال')&&k.length>3)return 'El'+word(k.slice(2)).replace(/^El|^Al-/,'').toLowerCase();
 let r=[...k].map((c,i)=>i===0&&c==='و'?'w':i===0&&c==='ي'?'y':i===k.length-1&&c==='ه'?'a':c in CH?CH[c]:latin(c)).join('');
 return cap(r);
}
function toEnglish(text){
 let a=text.trim().replace(/عبد\s+ال/g,'عبدال').replace(/ابو\s+بكر|أبو\s+بكر/g,'ابوبكر').replace(/ود\s+مدني/g,'ودمدني').replace(/النيل\s+ال[أا]زرق/g,'BlueNile').replace(/النيل\s+ال[أا]بيض/g,'WhiteNile').split(/\s+/).filter(Boolean);
 let suffix='';
 if(a.length>1&&ORG[clean(a[0])])suffix=' '+ORG[clean(a.shift())];
 return a.map(word).join(' ')+suffix;
}
const IDS=['lang','notes','notesEn','no','date','name','nameEn','emp','empEn','paid','rest'];
const blank=()=>({type:'',apt:'',rate:'',in:'',out:'',days:'',derived:''});
/* عدد الأيام بين تاريخين: الدخول والخروج في نفس اليوم = يوم واحد */
const span=(a,b)=>(a&&b&&b>=a)?Math.max(1,Math.round((Date.parse(b)-Date.parse(a))/864e5)):0;
let units=[blank()];
/* قراءة المبلغ: النقطة التي بعدها 3 أرقام تعني فاصل آلاف (50.000 = خمسون ألف) */
const toNum=s=>{let t=latin(String(s)).replace(/[^\d.]/g,'');if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');const v=parseFloat(t);return isFinite(v)?v:0};
/* إضافة أيام إلى تاريخ */
const shift=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10);
const validDays=v=>{const n=Math.floor(toNum(v));return n>=1&&n<=3650?n:0};
/* changed: الحقل الذي كتبه المستخدم. o.derived: التاريخ الذي حسبه البرنامج */
function link(o,changed){
 const n=validDays(o.days);
 if(changed==='days'){
  if(!n)return;
  if(o.in&&o.derived!=='in'){o.out=shift(o.in,n);o.derived='out'}
  else if(o.out){o.in=shift(o.out,-n);o.derived='in'}
  return;
 }
 const other=changed==='in'?'out':'in',sign=changed==='in'?1:-1;
 if(!o[changed]){if(o.derived===other){o[other]='';o.derived=''}return}
 if(n&&(!o[other]||o.derived===other)){o[other]=shift(o[changed],sign*n);o.derived=other}
 else{o.derived='';if(o.in&&o.out)o.days=o.out>=o.in?String(span(o.in,o.out)):''}
}
/* حساب كل شقة من تاريخيها وأيامها */
function calc(){
 const list=units.map(u=>{
  const from=u.in,to=u.out,bad=!!(from&&to&&to<from),rate=toNum(u.type?price(u.type):u.rate);
  let days=u.days!==''?validDays(u.days):span(from,to);
  if(bad)days=0;
  return {...u,from,to,bad,days,rate,sum:Math.round(days*rate*100)/100};
 });
 const complete=list.every(u=>u.days>0&&u.rate>0);
 return {list,complete,total:complete?Math.round(list.reduce((n,u)=>n+u.sum,0)*100)/100:0};
}
function renderUnits(){
 $('units').innerHTML=units.map((u,i)=>`<div class="unit" data-i="${i}">
  <div class="head2"><b>الشقة ${i+1}</b><button type="button" data-act="copy">تكرار</button><button type="button" class="red" data-act="del">حذف</button></div>
  <label class="full">نوع الشقة (إلزامي)<select data-f="type"><option value="">-- اختر نوع الشقة --</option><option value="big">شقة كبيرة (غرفتين)</option><option value="small">صغيرة (غرفة)</option></select></label>
  <label class="full">رقم الشقة (اختياري)<input data-f="apt" inputmode="numeric" pattern="[0-9]*" autocomplete="off"></label>
  <label>تاريخ الدخول<input type="date" data-f="in"></label>
  <label>تاريخ الخروج<input type="date" data-f="out"></label>
  <label class="full">عدد الأيام<input data-f="days" inputmode="numeric"></label>
  <button type="button" class="full gold" data-act="dates"${i===0&&units.length>1?'':' hidden'}>تطبيق هذا التاريخ على كل الشقق</button>
  <span class="hint"></span></div>`).join('');
 [...$('units').children].forEach((el,i)=>el.querySelectorAll('[data-f]').forEach(f=>f.value=units[i][f.dataset.f]));
}
let toastTimer;
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,4500)}
/* الضغطة الأولى تطلب التأكيد، والثانية خلال 4 ثوان تنفذ */
let armed=null;
function disarm(){if(!armed)return;armed.btn.textContent=armed.text;armed.btn.classList.remove('sure');clearTimeout(armed.timer);armed=null}
function twice(btn,label){
 if(armed&&armed.btn===btn){disarm();return true}
 disarm();
 armed={btn,text:btn.textContent,timer:setTimeout(disarm,4000)};
 btn.textContent=label;btn.classList.add('sure');
 return false;
}
/* ===== عدد الشقق من كل نوع ===== */
const KINDS={big:'الكبيرة',small:'الصغيرة'};
const PRICES='mustafa-prices';
const price=k=>$('price_'+k).value;
const isBlank=u=>!u.type&&!u.apt&&!u.rate;
const datesOf=u=>({in:u.in,out:u.out,days:u.days,derived:''});
const countOf=k=>units.filter(u=>u.type===k).length;
function addKind(k){
 const fresh={...blank(),...datesOf(units[units.length-1]),type:k,rate:price(k)};
 const empty=units.findIndex(isBlank);
 if(empty>=0)units[empty]={...fresh,...datesOf(units[empty])};
 else{ // توضع بعد آخر شقة من نفس النوع
  const at=units.map(u=>u.type).lastIndexOf(k);
  units.splice(at<0?units.length:at+1,0,fresh);
 }
}
function removeUnit(i){units.splice(i,1);if(!units.length)units=[blank()]}
function setCount(k,n){
 if(n>50)toast('الحد الأقصى 50 شقة من كل نوع');
 n=Math.max(0,Math.min(50,n));
 while(countOf(k)<n)addKind(k);
 while(countOf(k)>n)removeUnit(units.map(u=>u.type).lastIndexOf(k));
 renderUnits();update();
}
/* هل في الشقق التي ستُحذف بيانات خاصة؟ */
const losesData=(k,n)=>units.filter(u=>u.type===k).slice(Math.max(0,n)).some(u=>u.apt||u.in!==units[0].in||u.out!==units[0].out);
$('kinds').addEventListener('click',e=>{
 const btn=e.target.closest('[data-step]');if(!btn)return;
 const k=btn.closest('.kind').dataset.kind,n=countOf(k)+Number(btn.dataset.step);
 if(losesData(k,n)&&!twice(btn,'✓؟')){toast('الشقة التي ستُحذف فيها بيانات. اضغط مرة أخرى للتأكيد');return}
 setCount(k,n);
});
$('kinds').addEventListener('change',e=>{
 if(!e.target.matches('[data-count]'))return;
 const k=e.target.closest('.kind').dataset.kind,n=parseInt(latin(e.target.value),10);
 if(isNaN(n)){update();return}
 if(losesData(k,n)){toast('لحذف شقق فيها بيانات استخدم زر − أو زر حذف');e.target.blur();update();return}
 setCount(k,n);
});
let oldPrice={big:'',small:''};
function priceInput(f){
 const k=f.closest('.kind').dataset.kind;
 f.value=latin(f.value).replace(/[^\d.]/g,'');
 // الأسعار المعدلة يدوياً تبقى كما هي
 units.forEach(u=>{if(u.type===k)u.rate=f.value});
 oldPrice[k]=f.value;
 store.set(PRICES,JSON.stringify(oldPrice));
 // بمجرد كتابة السعر تظهر الشقة من هذا النوع في التفاصيل بالأسفل بسعرها
 if(f.value&&countOf(k)===0){setCount(k,1);return}
 renderUnits();update();
}
function unitInput(e){
 const f=e.target,i=+f.closest('.unit').dataset.i,k=f.dataset.f;
 if(k==='rate'||k==='days')f.value=latin(f.value).replace(k==='days'?/\D/g:/[^\d.]/g,'');
 if(k==='apt')f.value=latin(f.value).replace(/\D/g,'');
 const u=units[i];
 if(k==='in'||k==='out'||k==='days'){
  const o={in:u.in,out:u.out,days:u.days,derived:u.derived};
  o[k]=f.value;
  if(k!=='days'&&!o.derived&&u.in&&u.out)o.days=''; // الأيام المكتوبة يدوياً لا تُمسح
  link(o,k);
  Object.assign(u,o);
 }else{
  const before=u[k];u[k]=f.value;
  if(k==='type')u.rate=f.value?price(f.value):'';
 }
 if(k==='type'&&f.value)f.classList.remove('bad');
 if(k==='rate'||k==='days')f.classList.remove('bad');
 update();
}
const KEY='mustafa-invoice';
let last='';            // آخر حقل مالي كتبه المستخدم: paid أو rest

const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const latin=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.');
const num=id=>toNum($(id).value);
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
/* عرض المبلغ بالأصفار مع نقطة بين الآلاف: 600.000 / 1.000.000 */
const dots=n=>{
 const r=Math.round(n*100)/100,[i,d]=String(r).split('.');
 return i.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(d?','+d:'');
};
function money(n,lang=$('lang').value){
 return dots(n)+' '+T[lang].cur;
}

/* تفقيط المبلغ بالحروف: 600.000 ← ستمائة ألف */
function arWords(n){
 const O=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
 const Tn=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
 const Hn=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
 const g3=m=>{const h=Math.floor(m/100),r=m%100,p=[];if(h)p.push(Hn[h]);if(r)p.push(r<20?O[r]:(r%10?O[r%10]+' و':'')+Tn[Math.floor(r/10)]);return p.join(' و')};
 if(n===0)return 'صفر';
 const parts=[];
 for(const [v,one,two,pl] of [[1e9,'مليار','ملياران','مليارات'],[1e6,'مليون','مليونان','ملايين'],[1e3,'ألف','ألفان','آلاف']]){
  const q=Math.floor(n/v);if(!q)continue;n-=q*v;
  if(q===1)parts.push(one);else if(q===2)parts.push(two);
  else if(q<=10)parts.push(O[q]+' '+pl);
  else if(q===200)parts.push('مائتا '+one);
  else parts.push(arWords(q)+' '+one);
 }
 if(n)parts.push(g3(n));
 return parts.join(' و');
}
function enWords(n){
 const O=['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
 const Tn=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
 const g3=m=>{const h=Math.floor(m/100),r=m%100,p=[];if(h)p.push(O[h]+' Hundred');if(r)p.push(r<20?O[r]:Tn[Math.floor(r/10)]+(r%10?'-'+O[r%10]:''));return p.join(' ')};
 if(n===0)return 'Zero';
 const parts=[];
 for(const [v,u] of [[1e9,'Billion'],[1e6,'Million'],[1e3,'Thousand']]){
  const q=Math.floor(n/v);if(!q)continue;n-=q*v;parts.push(enWords(q)+' '+u);
 }
 if(n)parts.push(g3(n));
 return parts.join(' ');
}
/* الرقم ثم الحروف بين قوسين في سطر واحد، بالعبارة المختصرة دائماً */
function moneyWords(n,lang=$('lang').value){
 const r=Math.round(n*100)/100,short=true,en=lang==='en';
 if(r!==Math.floor(r))return money(r,lang);
 const CW_=['','','اثنين','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'];
 const parts=[];let rem=r,big=false;
 for(const [v,e,a] of [[1e9,'Billion','مليار'],[1e6,'Million','مليون'],[1e3,'Thousand','ألف']]){
  const q=Math.floor(rem/v);if(!q)continue;rem-=q*v;
  if(v===1e3&&!big){parts.push(en?'Thousand':'ألف');continue}  // ألف فقط عندما لا يوجد مليون
  big=true;
  parts.push(q===1?(en?e:a):(en?q+' '+e:(q<=10?CW_[q]:q)+' '+a));
 }
 const w=en?'('+parts.join(' and ')+(parts.length?' ':'')+'SDG Only)':'('+parts.join(' و')+(parts.length?' ':'')+'ج/س فقط لاغير)';
 return dots(r)+' '+w;
}
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const showDate=s=>s?s.split('-').reverse().join('/'):'';

/* ترجمة الملاحظات: العبارات المعتادة بدون شبكة، وغيرها بخدمة ترجمة عند وجود شبكة */
const PHRASES={};
[['الرجاء تسليم المفتاح عند المغادرة','Please return the key upon checkout'],['تسليم المفتاح عند المغادرة','Return the key upon checkout'],['المغادرة الساعة 12 ظهرا','Checkout is at 12:00 PM'],['موعد المغادرة الساعة 12 ظهرا','Checkout time is 12:00 PM'],['ممنوع التدخين','No smoking'],['التدخين ممنوع','No smoking'],['شامل الافطار','Breakfast included'],['غير شامل الافطار','Breakfast not included'],['شامل الكهرباء','Electricity included'],['غير شامل الكهرباء','Electricity not included'],['شامل الانترنت','Internet included'],['شامل النظافة','Cleaning included'],['تم الدفع نقدا','Paid in cash'],['الدفع نقدا','Cash payment'],['تم الدفع عبر بنكك','Paid via Bankak'],['الدفع عبر بنكك','Payment via Bankak'],['تم الدفع بالكامل','Paid in full'],['تم دفع المبلغ كاملا','Paid in full'],['دفع جزئي','Partial payment'],['لم يتم الدفع','Not paid'],['المتبقي عند المغادرة','Balance due upon checkout'],['باقي المبلغ عند المغادرة','Balance due upon checkout'],['الدفع عند المغادرة','Payment upon checkout'],['الدفع مقدما','Payment in advance'],['المبلغ غير مسترد','The amount is non-refundable'],['العربون غير مسترد','The deposit is non-refundable'],['تم دفع العربون','Deposit paid'],['تم الحجز','Booking confirmed'],['تم تمديد الاقامة','Stay extended'],['تم الغاء الحجز','Booking cancelled'],['المحافظة على نظافة الشقة','Please keep the apartment clean'],['الرجاء المحافظة على نظافة الشقة','Please keep the apartment clean'],['النزيل مسؤول عن اي تلفيات','The guest is responsible for any damages']]
 .forEach(([a,e])=>PHRASES[clean(a)]=e);
const phraseKey=s=>clean(latin(s)).replace(/[.،,!؛:\-]+/g,' ').replace(/\s+/g,' ').trim();
let trTimer,trRun=0;
function translateNotes(){
 clearTimeout(trTimer);
 const run=++trRun,src=$('notes').value.trim(),hint=$('notesEnHint');
 hint.textContent='';
 if($('lang').value!=='en'||!src||$('notesEn').value.trim())return;
 const lines=src.split('\n'),has=l=>/[ء-ي]/.test(l);
 const out=lines.map(l=>has(l)?PHRASES[phraseKey(l)]:l);
 const done=()=>{$('notesEn').value=out.join('\n');hint.textContent='';update('notesEn')};
 if(out.every(x=>x!==undefined)){done();return}
 if(!navigator.onLine){hint.textContent='لا توجد شبكة: اكتب الترجمة هنا، أو ستترجم تلقائياً عند رجوع الشبكة';return}
 hint.textContent='جاري الترجمة...';
 trTimer=setTimeout(async()=>{
  try{
   for(let i=0;i<lines.length;i++){
    if(out[i]!==undefined)continue;
    const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
    const r=await fetch('https://api.mymemory.translated.net/get?langpair=ar|en&q='+encodeURIComponent(lines[i]),{signal:c.signal});
    const d=await r.json();clearTimeout(t);
    if(Number(d.responseStatus)!==200||!d.responseData.translatedText)throw 0;
    out[i]=new DOMParser().parseFromString(d.responseData.translatedText,'text/html').body.textContent;
   }
   if(run===trRun&&!$('notesEn').value.trim())done();
  }catch(e){if(run===trRun)hint.textContent='تعذرت الترجمة التلقائية: اكتب الترجمة هنا'}
 },900);
}
addEventListener('online',translateNotes);
function update(src){
 if(src==='notes')$('notesEn').value='';
 if(src==='name')$('nameEn').value='';
 if(src==='emp')$('empEn').value='';
 // الحقل الإنجليزي يمتلئ تلقائياً، وتصحيح المستخدم يبقى كما هو
 if(src!=='nameEn')$('nameEn').value=$('nameEn').value||toEnglish($('name').value);
 if(src!=='empEn')$('empEn').value=$('empEn').value||toEnglish($('emp').value);
 $('notesEnRow').classList.toggle('hide',$('lang').value!=='en'||!$('notes').value.trim());
 ['nameEnRow','empEnRow'].forEach(i=>$(i).classList.toggle('hide',$('lang').value!=='en'));
 const errors=[];
 const lang=$('lang').value,t=T[lang],inv=$('invoice');
 inv.lang=lang;inv.dir=lang==='en'?'ltr':'rtl';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
 const lines=$('notes').value.split('\n');
 if(lines.length>4)$('notes').value=lines.slice(0,3).concat(lines.slice(3).join(' ')).join('\n');
 $('notesBox').hidden=!$('notes').value.trim();
 inv.classList.toggle('has-notes',!$('notesBox').hidden);
 inv.classList.toggle('many',units.length>2);
 const {list,complete,total}=calc();
 list.forEach((u,i)=>{
  if(u.bad)errors.push('الشقة '+(i+1)+': تاريخ الخروج قبل تاريخ الدخول');
  else if(u.days===0&&units[i].days!=='')errors.push('الشقة '+(i+1)+': عدد الأيام يجب أن يكون من 1 إلى 3650');
 });
 if(src==='paid'||src==='rest'){last=$(src).value.trim()?src:''; if(!last)$(src==='paid'?'rest':'paid').value=''}
 let paid=null,rest=null;
 if(last&&total>0){
  const other=last==='paid'?'rest':'paid';
  let v=num(last);
  if(v>total){errors.push((last==='paid'?'المدفوع':'المتبقي')+' أكبر من الإجمالي، وتم حسابه مساوياً للإجمالي');v=total}
  const o=Math.round((total-v)*100)/100;
  $(other).value=fmt(o);
  paid=last==='paid'?v:o; rest=last==='paid'?o:v;
  // أي تغيير لاحق في الشقق يبقي المدفوع ثابتاً ويغير المتبقي
  if(last==='rest'){last='paid';$('paid').value=fmt(paid)}
 }else if(last){$(last==='paid'?'rest':'paid').value=''}
 else if(total>0){paid=0;rest=total;$('rest').value=fmt(total)} // لم يُكتب مدفوع: المدفوع 0 والمتبقي = الإجمالي
 else{$('rest').value=''}
 $('err').textContent=errors.join(' • ');
 const period=u=>(u.from||u.to)?t.from+' '+showDate(u.from)+'\n'+t.to+' '+showDate(u.to):'';
 const noDate=$('nodate').checked;$('date').disabled=noDate;inv.classList.toggle('nodate',noDate);
 const view={notes:(lang==='en'&&$('notesEn').value.trim())||$('notes').value.trim(),no:$('no').value,date:noDate?'':showDate($('date').value),name:lang==='en'?($('nameEn').value||toEnglish($('name').value)):$('name').value,emp:lang==='en'?($('empEn').value||toEnglish($('emp').value)):$('emp').value,
  total:total?moneyWords(total):'',paid:paid===null?'':moneyWords(paid),rest:rest===null?'':(rest===0?t.none:moneyWords(rest))};
 const kinds=['big','small'].map(k=>[k,list.filter(u=>u.type===k).length]).filter(k=>k[1]).map(([k,n])=>t[k+'W']+': '+n).join(lang==='en'?', ':'، ');
 view.count=list.length+(kinds?' ('+kinds+')':'');
 // جدول الشقق
 const short=n=>money(n,lang).slice(0,-T[lang].cur.length-1);
 $('rows').replaceChildren(...list.map((u,i)=>{
  const tr=document.createElement('tr');
  [['n',i+1],['type',u.type?t[u.type]:''],['apt',u.apt.trim()],['period',period(u)],['days',u.days||''],['rate',u.rate?short(u.rate):''],['sum',u.sum?short(u.sum):'']].forEach(([k,val])=>{
   const td=document.createElement('td'),b=document.createElement('bdi');td.className='c-'+k;b.textContent=val;td.appendChild(b);tr.appendChild(td);
  });
  return tr;
 }));
 document.querySelector('.list').classList.toggle('noapt',!list.some(u=>u.apt.trim()));
 [...$('units').children].forEach((el,i)=>{
  const u=list[i];
  [['in',u.from],['out',u.to],['days',u.days||'']].forEach(([k,val])=>{
   const f=el.querySelector('[data-f="'+k+'"]');
   if(f!==document.activeElement)f.value=k==='days'&&u.bad?'':val;
  });
  el.querySelector('.hint').textContent=u.sum?'إجمالي هذه الشقة: '+u.days+' يوم × '+money(u.rate,'ar')+' = '+money(u.sum,'ar'):'';
 });
 document.querySelectorAll('.kind').forEach(el=>{const f=el.querySelector('[data-count]');if(f!==document.activeElement)f.value=countOf(el.dataset.kind);el.classList.toggle('on',countOf(el.dataset.kind)>0)});
 $('totalHint').textContent=total?'إجمالي كل الشقق: '+money(total,'ar'):(units.length>1&&!complete?'أكمل السعر والأيام لكل شقة ليظهر الإجمالي':'');
 document.querySelectorAll('[data-v]').forEach(e=>e.textContent=view[e.dataset.v]);
 [['paid',paid],['rest',rest]].forEach(([i,v])=>$(i+'Hint').textContent=v===null?'':(i==='rest'&&v===0?T.ar.none:money(v,'ar')));
 const data={last,units,nodate:$('nodate').checked};IDS.forEach(i=>data[i]=$(i).value);
 store.set(KEY,JSON.stringify(data));
 if(src==='notes'||src==='lang')translateNotes();
 if(src==='notesEn'){clearTimeout(trTimer);trRun++;$('notesEnHint').textContent=''}
}
$('units').addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]');if(!btn)return;
 const i=+btn.closest('.unit').dataset.i;
 if(btn.dataset.act==='dates'){
  if(!units[i].in&&!units[i].out){toast('اكتب التاريخ في هذه الشقة أولاً');return}
  if(!twice(btn,'اضغط مرة أخرى للتطبيق على الكل'))return;
  units.forEach(u=>Object.assign(u,datesOf(units[i])));
 }
 else if(btn.dataset.act==='copy'){disarm();units.splice(i+1,0,{...units[i],apt:'',derived:''})}
 else{if(!twice(btn,'تأكيد الحذف؟'))return;removeUnit(i)}
 renderUnits();update();
});
$('units').addEventListener('focusout',()=>setTimeout(()=>update(),0));
$('f').addEventListener('input',e=>{
 if(e.target.dataset.f){unitInput(e);return}
 if(e.target.hasAttribute('data-price')){priceInput(e.target);return}
 if(e.target.hasAttribute('data-count'))return;
 const id=e.target.id;
 e.target.classList.remove('bad');
 if(['days','paid','rest'].includes(id)){const c=latin(e.target.value).replace(/[^\d.]/g,'');e.target.value=c}
 update(id);
});
// عند مغادرة الحقل يظهر المبلغ بعد تطبيق الحد الأقصى
['paid','rest'].forEach(id=>$(id).addEventListener('change',()=>{
 const {total}=calc();
 if(total>0&&num(id)>total){$(id).value=String(total);update(id)}
}));
['nameEn','empEn'].forEach(id=>$(id).addEventListener('change',()=>update()));
function reset(no){
 const lang=$('lang').value||'ar',emp=$('emp').value,empEn=$('empEn').value;
 IDS.forEach(i=>$(i).value='');$('lang').value=lang;$('emp').value=emp;$('empEn').value=empEn;last='';units=[blank()];renderUnits();
 $('no').value=no;$('date').value=today();update();
}
/* تفريغ: يمسح كل ما كُتب في الفاتورة، ويبقي رقمها واللغة والأسعار الثابتة */
$('clear').onclick=()=>{
 if(!twice($('clear'),'اضغط مرة أخرى للتفريغ'))return;
 $('emp').value='';$('empEn').value='';
 reset($('no').value||'1001');
 document.querySelectorAll('.bad').forEach(e=>e.classList.remove('bad'));
 toast('تم تفريغ البيانات');
};
/* تحديث: يعيد تحميل الصفحة مع بقاء البيانات؛ وإذا تعذر الحفظ يعيد الحساب فقط حتى لا تضيع */
$('refresh').onclick=()=>{
 update();
 const now=store.get(KEY);
 if(now&&JSON.parse(now).no===$('no').value){store.set('mustafa-refreshed','1');location.reload()}
 else{renderUnits();update();toast('تم تحديث الحسابات')}
};
$('new').onclick=()=>{
 if(!twice($('new'),'اضغط مرة أخرى لمسح البيانات'))return;
 reset(String((parseInt(latin($('no').value),10)||0)+1));
};
function ready(){
 const fail=(i,field,msg)=>{
  document.body.classList.remove('preview');
  const el=$('units').children[i].querySelector('[data-f="'+field+'"]');
  el.classList.add('bad');el.scrollIntoView({block:'center'});el.focus();toast(msg);return false;
 };
 const {list}=calc();
 if(!$('name').value.trim()){
  document.body.classList.remove('preview');$('name').classList.add('bad');$('name').scrollIntoView({block:'center'});$('name').focus();
  toast('اكتب اسم النزيل أو الجهة');return false;
 }
 for(let i=0;i<list.length;i++){
  const u=list[i],n=' للشقة '+(i+1);
  if(!u.type)return fail(i,'type','اختر نوع الشقة '+(i+1)+': كبيرة (غرفتين) أو صغيرة (غرفة)');
  if(!u.rate){const pi=$('price_'+u.type);document.body.classList.remove('preview');pi.classList.add('bad');pi.scrollIntoView({block:'center'});pi.focus();toast('اكتب السعر الثابت لليوم للشقة '+(u.type==='big'?'الكبيرة':'الصغيرة')+' في الأعلى');return false}
  if(!u.from)return fail(i,'in','اكتب تاريخ الدخول'+n);
  if(!u.to)return fail(i,'out','اكتب تاريخ الخروج'+n);
  if(u.bad)return fail(i,'out','تاريخ الخروج قبل تاريخ الدخول'+n);
  if(!u.days)return fail(i,'days','عدد الأيام يجب أن يكون من 1 إلى 3650'+n);
 }
 return true;
}
/* رسم الفاتورة على لوحة بمقاس A4 لحفظها صورة أو PDF */
async function drawInvoice(){
 update();
 const logo=document.querySelector('.logo');await logo.decode();
 const stamp=document.querySelector('#invoice .stamp');try{await stamp.decode()}catch(e){}
 const lang=$('lang').value,t=T[lang],rtl=lang==='ar';
 const W=1240,H=1754,M=80,CW=W-2*M,F=rtl?'Tahoma,"Noto Naskh Arabic",Arial,sans-serif':'Arial,Helvetica,sans-serif';
 const pages=[];let x,y=50;
 const newPage=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;pages.push(c);x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);y=70};
 newPage();y=50;
 // ينتقل إلى صفحة جديدة إذا لم تتسع المساحة
 const ensure=h=>{if(y+h>H-50){newPage();return true}return false};
 const v=k=>document.querySelector('[data-v="'+k+'"]').textContent;
 const box=(a,b,w,h,fill,stroke='#555',lw=2)=>{if(fill){x.fillStyle=fill;x.fillRect(a,b,w,h)}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.strokeRect(a,b,w,h)}};
 const font=(size,bold)=>x.font=(bold?'bold ':'')+size+'px '+F;
 const isAr=s=>/[؀-ۿ]/.test((s.match(/[A-Za-zء-ي]/)||[''])[0]);
 // كتابة نص مع تصغيره عند الحاجة حتى لا يخرج عن مساحته
 const text=(s,a,b,{size=28,bold=false,align='center',color='#111',max=CW,dir,heavy=false}={})=>{
  font(size,bold);while(x.measureText(s).width>max&&size>14)font(--size,bold);
  x.direction=dir||(isAr(s)?'rtl':'ltr');x.textAlign=align;x.textBaseline='middle';x.fillStyle=color;x.fillText(s,a,b);
  if(heavy){x.strokeStyle=color;x.lineWidth=size*.03;x.strokeText(s,a,b)}
 };
 const wrap=(str,max,size,bold)=>{
  font(size,bold);const out=[];
  str.split('\n').forEach(par=>{let line='';
   par.split(' ').forEach(word=>{
    let test=line?line+' '+word:word;
    if(x.measureText(test).width<=max){line=test;return}
    if(line)out.push(line);line='';
    for(const ch of word){if(x.measureText(line+ch).width>max){out.push(line);line=''}line+=ch}
   });out.push(line)});
  return out;
 };
 const start=rtl?W-M:M,end=rtl?M:W-M,sa=rtl?'right':'left',ea=rtl?'left':'right',dir=rtl?'rtl':'ltr';
 const compact=!$('notesBox').hidden||units.length>2;
 const lw=compact?230:370,lh=lw*logo.naturalHeight/logo.naturalWidth;
 x.drawImage(logo,(W-lw)/2,y,lw,lh);y+=lh+30;
 text(t.address,W/2,y+4,{size:38,bold:true,dir});y+=58;
 text(t.phone+': \u2066'+'0912320379 / 0119133333'+'\u2069',W/2,y,{size:42,bold:true,dir});y+=38;
 box(M,y,CW,6,'#b08a2e',null);y+=24;
 const TS=36; // حجم العنوان واسم النزيل
 box(M,y,CW,66,'#111',null);text(t.title,W/2,y+33,{size:TS,bold:true,color:'#fff',dir});y+=96;
 const pair=(label,value,at,align,sign)=>{
  text(label+':',at,y,{size:27,align,dir});font(27,false);const w=x.measureText(label+':').width+14;
  text(value,at+sign*w,y,{size:27,bold:true,align,dir:'ltr'});
 };
 pair(t.no,v('no'),start,sa,rtl?-1:1);
 if(v('date')){text(v('date'),end,y,{size:27,bold:true,align:ea,dir:'ltr'});font(27,true);
 text(t.date+':',end+(rtl?1:-1)*(x.measureText(v('date')).width+14),y,{size:27,align:ea,dir});}
 y+=36;
 const names=wrap(v('name'),CW-60,TS,true),ch=66+names.length*50;
 box(M,y,CW,ch,'#fffaf0','#b08a2e',4);
 const nameX=rtl?W-M-24:M+24;
 text(t.name,nameX,y+30,{size:25,bold:true,color:'#4a3b10',align:sa,dir});
 names.forEach((l,i)=>text(l,W/2,y+82+i*50,{size:TS,bold:true,max:CW-48}));
 y+=ch+22;
 const lbl=CW*0.38;
 const row=(label,value,h,size,fillL,fillV,bold)=>{
  const lx=rtl?W-M-lbl:M,vx=rtl?M:M+lbl,vl=String(value).split('\n'),gap=Math.round(size*1.25);
  h+=(vl.length-1)*gap;
  box(lx,y,lbl,h,fillL);box(vx,y,CW-lbl,h,fillV);
  text(label,rtl?W-M-18:M+18,y+h/2,{size,bold:true,align:sa,max:lbl-36,dir});
  vl.forEach((l,i)=>text(l,rtl?W-M-lbl-18:M+lbl+18,y+h/2+(i-(vl.length-1)/2)*gap,{size:i?Math.round(size*.85):size,bold,align:sa,max:CW-lbl-36,dir}));
  y+=h;
 };
 text(t.curNote,start,y,{size:26,bold:true,color:'#4a3b10',align:sa,dir});y+=22;
 const hasApt=!document.querySelector('.list').classList.contains('noapt');
 const cols=[['n',5,'#'],['type',hasApt?20:24.5,t.type],['apt',9,t.aptShort],['period',25,t.period],['days',8,t.daysShort],['rate',14,t.rateShort],['sum',hasApt?19:23.5,t.sum]].filter(c=>hasApt||c[0]!=='apt');
 const line=(values,h,size,fill,bold)=>{
  let cx=rtl?W-M:M;
  cols.forEach(([k,pc],i)=>{
   const w=CW*pc/100,left=rtl?cx-w:cx;
   box(left,y,w,h,fill);
   const sz=k==='period'&&size===25?26:size,parts=wrap(values[i],w-10,sz,bold),lh2=sz+6;
   parts.forEach((s2,j)=>text(s2,left+w/2,y+h/2+(j-(parts.length-1)/2)*lh2,{size:sz,bold,max:w-8,heavy:k==='period'&&size===25}));
   cx+=rtl?-w:w;
  });
  y+=h;
 };
 const tableHead=()=>line(cols.map(c=>c[2]),52,25,'#f0f3f6',true);
 tableHead();
 for(const tr of $('rows').children){
  const values=cols.map(c=>tr.querySelector('.c-'+c[0]).textContent);
  let most=1;cols.forEach(([k,pc],i)=>most=Math.max(most,wrap(values[i],CW*pc/100-10,k==='period'?26:25,true).length));
  const h=Math.max(compact?44:52,most*30+(compact?8:14));
  if(ensure(h))tableHead();
  line(values,h,25,'#fff',true);
 }
 y+=32;ensure(30);
 text(t.count+': '+v('count'),start,y,{size:26,bold:true,align:sa,dir});y+=28;
 ensure(210);
 ensure(compact?170:188);
 row(t.paid,v('paid'),compact?48:58,28,'#f0f3f6','#fff',true);
 row(t.rest,v('rest'),compact?48:58,28,'#f0f3f6','#fff',true);
 row(t.total,v('total'),compact?62:72,34,'#f8efd9','#f8efd9',true);
 if(!$('notesBox').hidden){
  y+=20;
  const lines=wrap(t.notes+': '+v('notes'),CW-40,25,false),h=lines.length*38+24;
  if(ensure(h))y+=10;
  box(M,y,CW,h,null,'#b08a2e',3);
  lines.forEach((l,i)=>text(l,rtl?W-M-20:M+20,y+31+i*38,{size:25,align:sa,max:CW-40,dir}));
  y+=h;
 }
 // مساحة الختم والتوقيع وعبارة الشكر يثبت أسفل الصفحة
 const bh=compact?200:240,footH=bh+160;
 ensure(footH+20);
 y=Math.max(y+28,H-50-footH);
 const half=(CW-80)/2,second=rtl?M:W-M-half; // النصف الآخر فارغ للختم
 text(t.sign,second+half/2,y,{size:30,bold:true,dir});y+=28;
 if(v('emp'))text(v('emp'),second+half/2,y+30,{size:32,bold:true,max:half});
 if(stamp&&stamp.naturalWidth){ // الختم في النصف الآخر بميلان خفيف
  const first=rtl?W-M-half:M,pxmm=W/210,sw=48.8*pxmm,sh=sw*stamp.naturalHeight/stamp.naturalWidth,s2=1;
  x.save();x.translate(first+half/2,y+bh/2);x.rotate(-5*Math.PI/180);x.globalAlpha=.92;
  x.drawImage(stamp,-sw*s2/2,-sh*s2/2,sw*s2,sh*s2);x.restore();
 }
 box(second,y+bh,half,2,'#555',null);
 y+=bh+36;
 box(M,y,CW,3,'#b08a2e',null);
 text(t.thanks,W/2,y+48,{size:34,bold:true,dir});
 pages[pages.length-1].dataset.bottom=Math.round(y+75);
 return pages;
}
/* ملف PDF: كل صفحة تحتوي صورة صفحة من الفاتورة */
function makePdf(pages){
 const W=595.28,H=841.89,draw='q '+W+' 0 0 '+H+' 0 0 cm /I Do Q';
 const objs=['<</Type/Catalog/Pages 2 0 R>>',
  '<</Type/Pages/Kids['+pages.map((c,i)=>(3+i*3)+' 0 R').join(' ')+']/Count '+pages.length+'>>'];
 pages.forEach((c,i)=>{
  const id=3+i*3,jpg=atob(c.toDataURL('image/jpeg',0.92).split(',')[1]);
  objs.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+W+' '+H+']/Resources<</XObject<</I '+(id+1)+' 0 R>>>>/Contents '+(id+2)+' 0 R>>',
   '<</Type/XObject/Subtype/Image/Width '+c.width+'/Height '+c.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpg.length+'>>\nstream\n'+jpg+'\nendstream',
   '<</Length '+draw.length+'>>\nstream\n'+draw+'\nendstream');
 });
 let out='%PDF-1.4\n';const off=[];
 objs.forEach((o,i)=>{off.push(out.length);out+=(i+1)+' 0 obj\n'+o+'\nendobj\n'});
 const xref=out.length,n=objs.length+1;
 out+='xref\n0 '+n+'\n0000000000 65535 f \n'+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<</Size '+n+'/Root 1 0 R>>\nstartxref\n'+xref+'\n%%EOF';
 return new Blob([Uint8Array.from(out,ch=>ch.charCodeAt(0))],{type:'application/pdf'});
}
/* الصورة: تُجمع الصفحات تحت بعضها في صورة واحدة */
function joinPages(pages){
 if(pages.length===1)return pages[0];
 const c=document.createElement('canvas');c.width=pages[0].width;c.height=pages[0].height*pages.length;
 pages.forEach((p,i)=>c.getContext('2d').drawImage(p,0,i*p.height));
 return c;
}
document.querySelectorAll('[data-save]').forEach(btn=>btn.onclick=async()=>{
 if(!ready())return;
 try{
  const kind=btn.dataset.save,pages=await drawInvoice();
  const blob=kind==='pdf'?makePdf(pages):await new Promise(r=>joinPages(pages).toBlob(r,'image/png'));
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  const guest=document.querySelector('[data-v="name"]').textContent.trim().replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,'-').slice(0,40);
  a.download='فاتورة-'+($('no').value.replace(/\D/g,'')||'1')+(guest?'-'+guest:'')+'.'+kind;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }catch(e){toast('تعذر الحفظ. افتح الملف في متصفح Chrome ثم حاول مرة أخرى.')}
});
/* المعاينة تستخدم نفس قواعد الطباعة (الخط والمسافات والمقاس) على ورقة بمقاسها الحقيقي. الختم لا يظهر كما في الطباعة */
(function(){
 const raw=$('printStyle').textContent.replace(/\/\*[\s\S]*?\*\//g,''),out=[];
 raw.split('}').forEach(r=>{
  const i=r.indexOf('{');if(i<0)return;
  const sel=r.slice(0,i).trim(),body=r.slice(i+1);
  if(!sel||/html,body|#toast|\.wrap|\.stage|@media/.test(sel))return;
  out.push(sel.split(',').map(x=>{x=x.trim();return 'body.preview '+(x.startsWith('body ')?x.slice(5):x)}).join(',')+'{'+body+'}');
 });
 const st=document.createElement('style');st.id='previewStyle';st.textContent='@media screen{'+out.join('\n')+'}';document.head.appendChild(st);
})();
const SHEET={A4:[210,297],A5:[148,210]};
let pvSize='A4';
function fitZoom(){
 if(!document.body.classList.contains('preview'))return;
 const px=SHEET[pvSize][0]*96/25.4;
 document.documentElement.style.setProperty('--pz',Math.min(1,(innerWidth-24)/px));
}
function showPreview(){
 const root=document.documentElement.style,P=PAPER[pvSize];
 setPaper(pvSize);
 root.setProperty('--sw',SHEET[pvSize][0]+'mm');root.setProperty('--sh',SHEET[pvSize][1]+'mm');root.setProperty('--sm',P.margin+'mm');
 document.body.classList.add('preview');
 document.querySelectorAll('[data-pv]').forEach(b=>b.classList.toggle('on',b.dataset.pv===pvSize));
 fitZoom();
}
document.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{pvSize=b.dataset.pv;showPreview()});
addEventListener('resize',fitZoom);
$('view').onclick=()=>{if(!ready())return;showPreview();scrollTo(0,0)};
$('close').onclick=()=>document.body.classList.remove('preview');
/* المساحة المطبوعة بالمليمتر وحدود حجم الخط بالنقطة */
const PAPER={A4:{w:186,h:273,margin:12,min:10.5,good:12.5,max:15,sheet:'A4'},A5:{w:134,h:196,margin:7,min:8.2,good:10,max:11,sheet:'A5'}}; // A5 = ورقة A5 كاملة (148×210مم)
let paper='A4';
/* يختار أكبر خط تتسع به الفاتورة في صفحة واحدة. إذا لم تتسع بأصغر خط مقروء تطبع في أكثر من صفحة */
function fitPrint(){
 const P=PAPER[paper],sheet=$('printStyle'),root=document.documentElement.style,inv=$('invoice');
 const wasPreview=document.body.classList.contains('preview');document.body.classList.remove('preview');
 const room=P.h*96/25.4*0.96; // هامش أمان لاختلاف الطابعات
 root.setProperty('--pw',P.w+'mm');root.setProperty('--ph','0px');
 sheet.media='all';
 const fits=size=>{
  root.setProperty('--fs',size+'pt');
  return inv.getBoundingClientRect().height<=room&&[...inv.querySelectorAll('th,td')].every(c=>c.scrollWidth<=c.clientWidth+1);
 };
 const largest=low=>{for(let n=P.max;n>=low-0.01;n=Math.round((n-0.2)*10)/10)if(fits(n))return n;return 0};
 inv.classList.remove('half');inv.classList.toggle('a5',paper==='A5');
 inv.dataset.n=Math.min(units.length,7);
 inv.classList.remove('tight');
 let size=largest(P.min);
 if(size<P.good){ // الأولوية لوضوح الخط
  inv.classList.add('tight');
  const small=largest(P.min);
  if(small&&small>=size+0.6)size=small;else inv.classList.remove('tight');
 }
 const one=!!size;
 if(!one){inv.classList.remove('tight');size=P.min+0.8}
 root.setProperty('--fs',size+'pt');
 root.setProperty('--ph',one?Math.floor(room)+'px':'0px'); // الختم والتوقيع أسفل الورقة
 sheet.media='print';
 if(wasPreview)document.body.classList.add('preview');
 return {size,one};
}
function setPaper(size){
 paper=size;
 $('pageStyle').textContent='@page{size:'+PAPER[size].sheet+' portrait;margin:'+PAPER[size].margin+'mm}';
 return fitPrint();
}
addEventListener('beforeprint',()=>fitPrint());
document.querySelectorAll('[data-print]').forEach(btn=>btn.onclick=()=>{
 if(!ready())return;
 setPaper(btn.dataset.print);
 setTimeout(()=>window.print(),150);
});
try{Object.assign(oldPrice,JSON.parse(store.get(PRICES))||{})}catch(e){}
Object.keys(KINDS).forEach(k=>$('price_'+k).value=oldPrice[k]||'');
let saved=null;try{saved=JSON.parse(store.get(KEY))}catch(e){}
if(saved){IDS.forEach(i=>$(i).value=saved[i]||'');$('nodate').checked=!!saved.nodate;$('lang').value=saved.lang||'ar';last=saved.last||'';
 units=Array.isArray(saved.units)&&saved.units.length?saved.units.map(u=>({...blank(),...u})):[{...blank(),type:saved.type||'',apt:saved.apt||'',rate:saved.rate||''}];
 if('in' in saved||'out' in saved)units=units.map(u=>{
  const {own,...r}=u;
  const from=(own&&r.in)||saved.in||'',to=(own&&r.out)||saved.out||'';
  return {...r,in:from,out:to,days:own&&(r.days||r.in||r.out)?r.days:(saved.days||''),derived:''};
 });
 units.forEach(u=>u.apt=latin(String(u.apt||'')).replace(/\D/g,''));
 renderUnits();update()}
else reset('1001');
if(store.get('mustafa-refreshed')==='1'){store.set('mustafa-refreshed','');toast('تم التحديث، وبياناتك محفوظة')}

/* كلمة المرور محفوظة كبصمة مشفرة وليست نصاً صريحاً (حماية بسيطة داخل الملف) */
(function(){
 const SALT='mustafa-apts:',H1='51fbaafe6a9fa94b69d8228f05c25e2974d6b89be12c9e6f9edf4decd24d73af',H2=511540608394491,b=document.body,inp=document.getElementById('lockPw'),msg=document.getElementById('lockMsg');
 const logo=document.querySelector('#invoice .logo'),ll=document.getElementById('lockLogo'),hl=document.getElementById('headLogo');
 if(logo&&logo.src){ll.src=logo.src;ll.hidden=false;hl.src=logo.src;hl.hidden=false}
 const digits=v=>v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
 let ok=false;try{ok=sessionStorage.getItem('mustafa-unlocked')==='1'}catch(e){}
 const open=()=>{b.classList.remove('locked');document.getElementById('lock').remove()};
 if(ok){open();return}
 const cyrb=(str,seed=0)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)};
 const check=async v=>{
  const t=SALT+v;
  try{if(window.crypto&&crypto.subtle){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')===H1}}catch(e){}
  return cyrb(t)===H2;
 };
 const go=async()=>{
  if(await check(digits(inp.value.trim()))){try{sessionStorage.setItem('mustafa-unlocked','1')}catch(e){}open()}
  else{msg.textContent='⚠ الرمز خطأ، أعد المحاولة';try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}inp.value='';inp.classList.remove('bad');void inp.offsetWidth;inp.classList.add('bad');inp.focus()}
 };
 document.getElementById('lockForm').addEventListener('submit',go);
 inp.addEventListener('input',()=>{msg.textContent='';inp.classList.remove('bad')});
 const eye=document.getElementById('lockEye'),slash=document.getElementById('eyeSlash');
 const setEye=show=>{inp.type=show?'text':'password';eye.classList.toggle('on',show);slash.style.display=show?'none':''};
 setEye(false);
 eye.addEventListener('click',()=>{setEye(inp.type==='password');inp.focus()});
 setTimeout(()=>inp.focus(),50);
})();

/* تسجيل الخروج: يمسح الدخول ويرجع لصفحة كلمة المرور. بيانات الفاتورة تبقى محفوظة */
document.getElementById('logout').addEventListener('click',()=>{
 try{sessionStorage.removeItem('mustafa-unlocked')}catch(e){}
 location.reload();
});

/* تفعيل لجهاز واحد: لا يفتح التطبيق إلا بكود يولّده مصمم النظام لرمز هذا الجهاز (توقيع رقمي، والمفتاح الخاص ليس في هذا الملف) */
(function(){
/*CORE*/
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',PUB={"kty": "EC", "crv": "P-256", "x": "HY4zv6nWJ4oWFdtwFXfwI5QXqLAkqRcmtVp4h0wDdIw", "y": "-usX0SB8yAwxk9wzVrzlC4UUR6JZF5WNRRAs5hQboZI"};
const b32dec=s=>{let bits=0,val=0;const out=[];for(const c of s.toUpperCase().replace(/[^A-Z2-7]/g,'')){val=(val<<5)|A.indexOf(c);bits+=5;if(bits>=8){bits-=8;out.push((val>>bits)&255)}}return new Uint8Array(out)};
/* الكود = رقم تسلسلي (8 بايت) + توقيع (64 بايت). الرقم داخل التوقيع فلا يمكن تغييره */
const clean32=s=>s.toUpperCase().replace(/[^A-Z2-7]/g,'');
async function verifySig(sig,text){
 const key=await crypto.subtle.importKey('jwk',PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
 return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,sig,new TextEncoder().encode(text));
}
/* يرجع الرقم التسلسلي للكود الصحيح، أو null */
async function verifyCode(code,id){
 const raw=b32dec(code);
 if(raw.length!==72)return null;
 const serial=[...raw.slice(0,8)].map(x=>x.toString(16).padStart(2,'0')).join('');
 return await verifySig(raw.slice(8),'mustafa-apts:v2:'+id+':'+serial)?serial:null;
}
/* الأجهزة المفعلة قبل التحديث تبقى مفعلة. الكود القديم لا يُقبل في تفعيل جديد */
async function verifyOld(code,id){
 const raw=b32dec(code);
 return raw.length===64&&verifySig(raw,'mustafa-apts:'+id);
}
/*END*/
 const $=id=>document.getElementById(id);
 const st={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
 let id=st.get('mustafa-dev');
 if(!/^[A-Z2-7]{12}$/.test(id||'')){const r=new Uint8Array(12);crypto.getRandomValues(r);id=[...r].map(b=>A[b%32]).join('');st.set('mustafa-dev',id)}
 const pretty=id.match(/.{4}/g).join('-'),msg=$('actMsg');
 const logo=document.querySelector('#invoice .logo');if(logo&&logo.src){$('actLogo').src=logo.src;$('actLogo').hidden=false}
 $('actId').textContent=pretty;
 $('actWa').href='https://wa.me/249114679276?text='+encodeURIComponent('رمز جهاز تطبيق فواتير شقق المصطفى:\n'+pretty);
 $('actCopy').onclick=async()=>{
  try{await navigator.clipboard.writeText(pretty)}catch(e){const t=document.createElement('textarea');t.value=pretty;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove()}
  const b=$('actCopy');b.textContent='✓ تم النسخ';setTimeout(()=>b.textContent='نسخ الرمز',1500);
 };
 const supported=!!(window.crypto&&crypto.subtle);
 const USED='mustafa-used';
 const usedCodes=()=>{try{const l=JSON.parse(st.get(USED));return Array.isArray(l)?l:[]}catch(e){return []}};
 const unlock=()=>{const a=$('act');if(a)a.remove()};
 $('actBtn').onclick=async()=>{
  msg.textContent='';const ta=$('actCode');ta.classList.remove('bad');
  if(!supported){msg.textContent='⚠ افتح التطبيق في متصفح Chrome أو نسخة حديثة للتفعيل';return}
  let serial=null;try{serial=await verifyCode(ta.value,id)}catch(e){}
  const used=usedCodes(),again=!!serial&&used.includes(serial);
  if(serial&&!again){st.set(USED,JSON.stringify([...used,serial]));st.set('mustafa-act',clean32(ta.value));unlock()}
  else{msg.textContent=again?'⚠ هذا الكود استُخدم من قبل على هذا الجهاز. اطلب كوداً جديداً':'⚠ كود التفعيل غير صحيح لهذا الجهاز';try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}void ta.offsetWidth;ta.classList.add('bad')}
 };
 $('actCode').addEventListener('input',()=>msg.textContent='');
 (async()=>{
  const saved=st.get('mustafa-act');
  try{if(supported&&saved&&(await verifyCode(saved,id)||await verifyOld(saved,id))){unlock();return}}catch(e){}
  $('actCard').hidden=false;
  if(!supported)msg.textContent='⚠ هذا المتصفح لا يدعم التحقق. افتح الملف في Chrome';
 })();
})();
