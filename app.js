const $=s=>document.querySelector(s), fa=n=>n.toLocaleString('fa-IR')
const paths={
box:'M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22 M7 4.5 17 9.5V13',
layers:'M12 2 22 7 12 12 2 7Z M2 12 12 17 22 12 M2 17 12 22 22 17',
left:'M20 12H4 M11 5 4 12 11 19',down:'M6 9 12 15 18 9',
play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M10 8l6 4-6 4Z',
home:'M2 21V8L12 3 22 8V21H2 M6 21V11H18V21 M6 14H18M6 17H18',
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
in:'M3 15v5h18v-5M12 3v12M7 10l5 5 5-5',out:'M3 15v5h18v-5M12 15V3M7 8l5-5 5 5',
transfer:'M3 8h18l-4-4M21 16H3l4 4',list:'M5 3h14v18H5z M9 8h6M9 12h6M9 16h4',
check:'M8 5H4v16h16V5h-4M8 3h8v4H8z M8 14l3 3 5-6',
users:'M15 21v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 7M18 15q4 1 3 6',
chart:'M3 3v18h18M8 16v-5M13 16V5M18 16V8',
settings:'M4 7h3m4 0h9M4 17h9m4 0h3M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
bell:'M4 17Q6 15 6 10a6 6 0 0 1 12 0q0 5 2 7ZM10 21h4',
date:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
warn:'M10 4Q12 1 14 4L22 18Q23 21 20 21H4Q1 21 2 18Z M12 9v5M12 17v.2',
wallet:'M21 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h16zM21 12h-6v4h6',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6'}
const icon=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const keys='grid box home in out transfer list check users chart users settings'.split(' ')
const logo='<svg width="36" height="40" viewBox="0 0 38 42" fill="#00986c"><path d="M19 1 37 11 19 21 1 11Z M1 14 17 23V41L1 32Z M37 14 21 23V41L37 32Z"/><path fill="white" d="M9 6 13 4 31 14V22L27 24V16Z"/></svg>انبارینو'
document.querySelectorAll('.brand').forEach(el=>el.innerHTML=logo)
document.querySelectorAll('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
const parcel=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round"><path fill="#f3fffb" d="M0 25 46 0 92 25 46 50Z"/><path fill="#d9f6ec" d="M0 25 46 50V104L0 79Z"/><path fill="#b9eedc" d="M46 50 92 25V79L46 104Z"/><path fill="#85dabe" d="M18 15 28 10 74 35V55L64 60V40Z"/><path d="M7 67l13 7m-13-2 8 4"/></g>`
$('#art').innerHTML=[0,1].map(n=>`<svg viewBox="0 0 330 300" fill="none" stroke="#62c6a9"><path stroke-dasharray="5 6" d="M-20 70 76 121 150 81 265 143 163 199 328 289M-10 262 105 200 30 157-20 184"/><circle cx="265" cy="143" r="5" fill="#21b587"/><circle cx="76" cy="121" r="4" fill="#21b587"/>${n?parcel(80,106,.86)+parcel(121,128,.86)+parcel(81,59,.86):parcel(110,90,1.14)+parcel(55,160,.65)+parcel(200,40,.44)}</svg>`).join('')
const palette=['#009b72','#5485f6','#9171ed','#f5a233']
const legend=(i,t)=>`<span><u style="background:${palette[i]}"></u>${t}</span>`
function metrics(){
return '<div class="metrics">'+[
['تعداد کل کالاها','۱٬۲۴۸','box',1,'۱۲٫۵٪','0,30 10,25 20,27 32,14 44,20 57,10 68,16 82,6 94,9 105,1'],
['ارزش کل موجودی','۸٫۴ میلیارد','wallet',9,'۸٫۲٪','0,29 12,20 24,23 35,12 48,17 58,11 70,16 85,4 96,8 105,2'],
['انبارهای فعال','۴','home',2,'','0,29 14,29 23,18 42,18 53,24 67,23 78,10 91,10 105,3'],
['کالاهای رو به اتمام','۲۳','warn',1,'','0,26 13,15 24,21 35,7 49,18 60,10 74,22 88,9 97,14 105,4']
].map(([label,value,key,page,growth,line],i)=>`<button class="metric" data-page="${page}" ${i===3?'data-low':''} style="--c:${palette[i]}"><span><i>${icon(key)}</i>${label}</span><strong>${value} <sub>${i===1?'تومان':''}</sub></strong><small>${growth?'↗ '+growth:i===2?'از ۴ انبار':'نیاز به بررسی'}</small><svg class="spark" viewBox="0 0 106 40"><defs><linearGradient id="s${i}" x2="0" y2="1"><stop stop-color="${palette[i]}" stop-opacity=".24"/><stop offset="1" stop-color="${palette[i]}" stop-opacity="0"/></linearGradient></defs><polygon points="0,40 ${line} 105,40" fill="url(#s${i})"/><polyline points="${line}" stroke="currentColor" stroke-width="2" fill="none"/></svg></button>`).join('')+'</div>'
}
function movement(month=false){
const dates=month?['تیر','مرداد','شهریور','مهر','آبان','آذر']:['۱ آذر','۲ آذر','۳ آذر','۴ آذر','۵ آذر','۶ آذر','۷ آذر']
const series=month?[[1340,2080,1570,2640,1850,2510],[950,1300,1060,1950,1410,1630]]:[[85,172,124,236,163,251,184],[44,85,62,143,98,165,112]]
const max=month?3000:300
return `<div class="panel line"><h4>${month?'گردش ماهانه تا ۷ آذر':'ورود و خروج کالا'} <sub>تعداد کالا</sub></h4><div class="legend">${legend(0,'ورود')}${legend(1,'خروج')}<output> </output></div><div class="plot">${[0,1,2,3].map(i=>`<div style="bottom:${100*i/3}%">${fa(max*i/3)}</div>`).join('')}<svg viewBox="0 0 600 180" preserveAspectRatio="none">${series.map((arr,j)=>{
const dx=600/(arr.length-1)
const d=arr.map((v,i)=>i?`C${(i-.55)*dx} ${180-arr[i-1]*180/max} ${(i-.45)*dx} ${180-v*180/max} ${i*dx} ${180-v*180/max}`:'M0 '+(180-v*180/max)).join(' ')
return `<path d="${d}V180H0Z" fill="${palette[j]}" opacity=".07"/><path d="${d}" stroke="${palette[j]}" fill="none" stroke-width="3"/>`
}).join('')}</svg>${dates.map((d,i)=>`<button style="left:${100*i/(dates.length-1)}%" data-tip="${d} · ورود ${fa(series[0][i])} / خروج ${fa(series[1][i])}">${d}</button>`).join('')}</div></div>`
}
function distribution(category=false){
const list=category?['لوازم جانبی','صوتی','برق','کابل']:depots.map(d=>d[0])
return `<div class="panel"><h4>${category?'ارزش موجودی به تفکیک دسته':'توزیع موجودی انبارها'}</h4><div class="dist"><div class="ring"><b>${category?'۸٫۴':'۱۰٬۰۰۰'}</b>${category?'میلیارد تومان':'عدد کالا'}</div><div>${list.map((name,i)=>`<button data-info="${name} · ${category?fa([4032,2016,1344,1008][i])+' میلیون تومان':depots[i][2]+' عدد'}">${legend(i,name)} <b>${['۴۸','۲۴','۱۶','۱۲'][i]}٪</b></button>`).join('')}</div></div><output></output></div>`
}
const badge=t=>`<mark class="${/انتظار|کمبود|ناموجود|مغایرت/.test(t)?'amber':''}">${t}</mark>`
const link=(text,id)=>`<button class="link" data-detail="${id}">${text}</button>`
const table=(heads,rows)=>`<div class="scroll"><table><thead><tr>${heads.split('|').map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
const docRows=(page,contact)=>docs.flatMap(([id,p,c,a,b,time,status],i)=>page&&p!==page||contact!=null&&(p===5||c!==contact)?[]:[[link(id,'d'+i),screens[p],p===5?'تهران ← '+depots[c][0]:contacts[c][0],fa(a+b),time,badge(status)]])
const docTable=(p,c)=>table('شماره سند|عملیات|طرف حساب / مسیر|تعداد|ساعت|وضعیت',docRows(p,c))
const statusOf=(n,min)=>!n?'ناموجود':n<min?'کمبود':'موجود'
function content(p){
switch(p){
case 0:return metrics()+'<div class="graphs">'+movement()+distribution()+'</div><div class="today">'+[3,4].map((n,i)=>`<button class="panel" data-page="${n}">${icon(keys[n])}${screens[n]} امروز <b>${i?'۱۱۲ عدد · ۱۲ حواله':'۱۸۴ عدد · ۱۸ رسید'}</b></button>`).join('')+'</div><div class="panel"><h4>آخرین فعالیت‌ها</h4>'+docTable()+'</div>'
case 1:return table('نام کالا|شناسه|دسته‌بندی|موجودی|حداقل|وضعیت',products.map(([name,id,n,min,,cat],i)=>[link(name,'p'+i),id,cat,fa(n),fa(min),badge(statusOf(n,min))]))
case 2:return table('انبار|مسئول|موجودی (عدد)|وضعیت',depots.map(([name,m,n],i)=>[link(name,'w'+i),m,n,badge('فعال')]).concat([['مجموع','—','۱۰٬۰۰۰','۴ انبار']]))
case 6:return table('مرجع|ساعت|عملیات|تغییر|مانده|کاربر',[['اصلاح ۱۷','۰۷:۵۰','اصلاح شمارش','۲−','۲۲','علی رضایی'],...[2,1,0].map((i,j)=>[link(docs[i][0],'d'+i),docs[i][5],screens[docs[i][1]],fa(docs[i][3])+(i?'−':'+'),['۱۸','۱۲','۳۲'][j],'علی رضایی'])])
case 7:return table('کالا|سیستم|شمارش|اختلاف|علت|وضعیت',products.slice(0,4).map(([name,,n],i)=>[link(name,'p'+i),fa(n),fa(n-(i===1)),i===1?'۱−':'۰',i===1?'آسیب‌دیدگی':'—',badge(i===1?'مغایرت':'مطابق')]))
case 8:return table('طرف حساب|نوع|تلفن|سوابق',contacts.map(([name,t,tel],i)=>[name,t,tel,link('مشاهده اسناد','c'+i)]))
case 9:return '<div class="report">'+distribution(true)+movement(true)+'</div>'
case 10:return table('نقش|مشاهده|ثبت سند|تأیید|کاربران',['مدیر سیستم','مدیر انبار','اپراتور انبار','مشاهده‌گر'].map((role,i)=>[role,...[0,1,2,3].map(j=>i+j<4?'✓':'—')]))
case 11:return table('تنظیمات نمونه|مقدار',[['واحد پول','تومان'],['تقویم','هجری شمسی'],['موجودی منفی','غیرمجاز'],['انبار پیش‌فرض','مرکزی تهران']])
default:return docTable(p)
}}
function detail(id){
const i=Number(id.slice(1)), [name,sku,n,min,price,cat,variant]=products[i]||[]
switch(id[0]){
case 'p':return '<h3>'+name+'</h3>'+table('مشخصات|اطلاعات کالا',[['شناسه',sku],['بارکد',fa(6261405001010+i).replaceAll('٬','')],['دسته / مدل',cat+' · '+variant],['موجودی / حداقل',fa(n)+' / '+fa(min)+' عدد'],['خرید / فروش (تومان)',fa(price)+' / '+fa(price*1.2)]])+(i===0?'<h4>کاردکس مرکزی تهران · ۷ آذر</h4>'+content(6):'')
case 'w':return '<h3>'+depots[i][0]+'</h3>مسئول انبار · '+depots[i][1]+'<p>بخش الکترونیک · راهرو ۲ · قفسه ۵ · جایگاه ۳</p>موجودی کل '+depots[i][2]+' عدد'
case 'c':return '<h3>'+contacts[i][0]+'</h3>'+docTable(0,i)
case 'd':{
const [ref,p,c,a,b,time,status]=docs[i]
return `<h3>${screens[p]} · ${ref}</h3>${badge(status)}<p>۷ آذر ۱۴۰۵ · ${time} · علی رضایی</p>مرکزی تهران · ${p===5?'مقصد '+depots[c][0]:contacts[c][0]+(p===3?' · فاکتور '+fa(5632+i):c===1?' · فروش':' · مصرف داخلی')}`+table('کالا|تعداد'+(p===3?'|خرید واحد (تومان)':''),[a,b].map((v,j)=>[products[j*2][0],fa(v),...(p===3?[fa(products[j*2][4])]:[])]))
}}}
const filters={1:['موجود','کمبود','ناموجود'],3:['تأیید شده','در انتظار'],4:['تحویل شده','در انتظار'],5:['تحویل شده','در انتظار'],7:['مطابق','مغایرت'],8:['مشتری','تأمین‌کننده','داخلی']}
function render(app,p=0,low=false){
app.innerHTML=`<aside><div class="brand">${logo}</div>${screens.map((s,i)=>`<button data-page="${i}" class="${p===i?'active':''}">${icon(keys[i])}${s}</button>`).join('')}</aside>
<div class="workspace"><div class="toolbar"><h3>${screens[p]}${p===0?' مدیریتی':''}</h3><span>${icon('date')}شنبه، ۷ آذر ۱۴۰۵</span><button aria-label="هشدار موجودی" data-page="1" data-low>${icon('bell')}</button><b>ع‌ر</b> <strong>علی رضایی</strong></div>
<div class="surface">${[0,9].includes(p)?content(p):`<div class="panel"><h4>${({1:'نمونه فهرست کالاها',2:'موجودی به تفکیک انبار',3:'نمونه رسیدهای ورود',4:'نمونه حواله‌های خروج',5:'اسناد انتقال',6:'هدفون بی‌سیم · مرکزی تهران',7:'شمارش شماره ۱۲ · مرکزی تهران',10:'جدول دسترسی نقش‌ها'})[p]||screens[p]}</h4><div class="tools">${['همه',...filters[p]||[]].map((t,i)=>`<button data-filter="${i?t:''}" class="${i===(low?2:0)?'active':''}">${t}</button>`).join('')}<input type="search" placeholder="جستجو در جدول…" aria-label="جستجو در جدول"></div>${content(p)}<p hidden>نتیجه‌ای پیدا نشد.</p></div>`}</div></div>`
if(low)filterRows(app)
const sidebar=app.querySelector('aside'), active=sidebar.querySelector('.active')
if(sidebar.scrollWidth>sidebar.clientWidth) sidebar.scrollLeft=active.offsetLeft-(sidebar.clientWidth-active.offsetWidth)/2
}
function filterRows(app){
const value=app.querySelector('input').value.trim().toLowerCase(), f=app.querySelector('.tools .active').dataset.filter
let count=0
app.querySelectorAll('tbody tr').forEach(row=>{
row.hidden=!row.textContent.toLowerCase().includes(value)||!!f&&![...row.cells].some(c=>c.textContent===f)
if(!row.hidden)count++
})
app.querySelector('.panel p').hidden=!!count
}
document.addEventListener('input',e=>filterRows(e.target.closest('.app')))
document.addEventListener('click',e=>{
const b=e.target.closest('button,a')
$('nav').classList.toggle('open',!!b&&b.id==='menu'&&!$('nav').classList.contains('open'))
if(!b)return
const {page,filter,detail:id,feature}=b.dataset
if(page!=null){
const app=b.closest('.app')
render(app,+page,b.hasAttribute('data-low'))
if(app.getBoundingClientRect().top<0) app.scrollIntoView()
}
if(feature!=null)render($('#demoApp'),+feature)
if(filter!=null){
b.parentNode.querySelector('.active').classList.remove('active')
b.classList.add('active')
filterRows(b.closest('.app'))
}
if(id){
$('article').innerHTML=detail(id)
$('dialog').showModal()
}
if(b.id==='close')$('dialog').close()
})
function inspect(e){
const b=e.target.closest('[data-tip],[data-info]')
if(b)b.closest('.panel').querySelector('output').textContent=b.dataset.tip||b.dataset.info
}
;['pointerover','focusin','click'].forEach(event=>document.addEventListener(event,inspect))
render($('#heroApp'))
render($('#demoApp'))
const blocks=items=>items.map(([t,d])=>'<div><h3>'+t+'</h3>'+d+'</div>').join('')
$('.problems').innerHTML=blocks([['موجودی قابل اتکا','به جای تطبیق دستی فایل‌های اکسل، مانده هر شعبه و مجموع انبارها را کنار هم ببینید.'],['گردش قابل پیگیری','برای هر ورود و خروج، نام مسئول، زمان و شماره سند ثبت می‌شود تا علت اختلاف روشن باشد.'],['گزارش آماده بررسی','شمارش را با مانده سیستم مقایسه کنید و بدون جمع‌زدن دستی، گزارش ارزش و کسری بگیرید.']])
$('#modules').innerHTML=features.map(([t,d,items],i)=>`<section class="feature"><div><small>${fa(i+1)} / ۱۰</small><h3>${t}</h3><p>${d}</p>${items.split('|').map(item=>'<div>✓　'+item+'</div>').join('')}<a href="#demo" class="link" data-feature="${i+1}">بررسی در دمو ←</a></div><div class="sample"><div class="panel"><h4>${icon(keys[i+1])}${screens[i+1]}</h4>${i===8?movement(true):i>=2&&i<=4?detail('d'+(i-2)):content(i+1)}</div></div></section>`).join('')
$('#flows').innerHTML=workflows.map(([title,steps,desc])=>`<div><h3>${title}</h3><div>${steps.split('|').map(t=>'<b>'+t+'</b>').join(' ← ')}</div><p>${desc}</p></div>`).join('')
function bars(low){
return '<div class="panel"><h4>'+(low?'کمبود تا حداقل موجودی':'پرتحرک‌ترین کالاها در آذر')+' (عدد)</h4>'+ (low?[3,1,4,5]:[2,0,3,1]).map((idx,i)=>{
const [name,,n,min]=products[idx],v=low?min-n:[482,390,315,226][i]
return `<button class="bar" data-detail="p${idx}">${name}<span style="width:${v/(low?22:482)*48}%;background:${palette[low?3:0]}"></span>${fa(v)}</button>`
}).join('')+'</div>'
}
$('#charts').innerHTML=distribution(true)+movement()+movement(true)+distribution()+bars(true)+bars(false)
$('#guards').innerHTML=blocks([['اختیارات مشخص','نقش هر کاربر مشخص می‌کند چه کسی حق ثبت یا تأیید اصلاحات موجودی را دارد.'],['کنترل مانده','پیش از خروج، تعداد اعتبارسنجی می‌شود. موجودی منفی به‌صورت پیش‌فرض مجاز نیست.'],['ردپای عملیات','از پیش‌نویس تا تأیید و تحویل، زمان و کاربر هر تغییر در سابقه سند قابل بررسی است.'],['پشتیبان‌گیری خودکار','تهیه نسخه پشتیبان زمان‌بندی‌شده برای آینده محصول برنامه‌ریزی شده است.']])
$('#future').innerHTML='اسکن بارکد|اتصال به حسابداری|اتصال به فروشگاه اینترنتی|ارزش‌گذاری پیشرفته|سری ساخت و شماره سریال|مدیریت تاریخ انقضا|سفارش خرید|اتصال به سفارش فروش|اپلیکیشن موبایل|تولید و فهرست مواد اولیه'.split('|').map(t=>'<span>'+t+'</span>').join('')
$('#faq').insertAdjacentHTML('beforeend',questions.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join(''))