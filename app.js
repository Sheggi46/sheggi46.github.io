const $=s=>document.querySelector(s)
const icons={
 external:'M6 18 18 6M7 6h11v11',reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 play:'M6 4v16l13-8z',
 github:'M9 22v-3.4c-4 .9-4-1.6-5.5-2.2M15 22v-3.5c0-1-.3-1.7-.8-2.1 3-.4 6.1-1.6 6.1-6.7a5 5 0 0 0-1.4-3.6c.2-.8.6-2.3-.1-4-1.6-.1-3.3.8-4.1 1.4a14 14 0 0 0-5.4 0C8.5 2.9 6.8 2 5.2 2.1c-.7 1.7-.3 3.2-.1 4a5 5 0 0 0-1.4 3.6c0 5.1 3.1 6.3 6.1 6.7-.5.4-.8 1.1-.8 2.1'
}
const icon=k=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const projects=[
 ['BookFlow',3,'#ffb18e','Flask · SQLite','Онлайн-запись в барбершоп с выбором услуги и свободного времени.','Book a service at a barbershop and find an open time slot.'],
 ['NeuroDesk',1,'#caadff','Telegram · Whisper · Ollama','Бот для расшифровки голосовых сообщений и кратких сводок по документам.','Transcribe voice notes and extract key points from documents.'],
 ['DataPulse',2,'#85e8ce','Python · openpyxl','Собирает продажи из CSV в Excel-отчёт по дням и каналам.','Turn CSV sales data into an Excel report by day and channel.'],
 ['LeadForge',1,'#99bfff','Telegram · SQLite','CRM в Telegram для приёма заявок и отслеживания сделок.','Collect requests and track sales stages in a Telegram CRM.'],
 ['PriceHawk',2,'#ffcf80','HTTP · SQLite · Telegram','Следит за ценой товара и сообщает, когда она опускается до заданной суммы.','Follow a product price and get an alert when it reaches your target.'],
 ['ServerEye',2,'#8bd6ff','HTTP · SQLite · Telegram','Отправляет уведомления о сбоях и восстановлении веб-сервиса.','Get notified when a web service goes down or comes back online.'],
 ['Watchpost',1,'#ffabbb','Telegram · GitHub API','Следит за релизами GitHub и присылает ссылку на новую версию.','Follow GitHub releases and get a link when a new version ships.'],
 ['Sortkit',2,'#93e7ca','Python · pathlib','Наводит порядок в загрузках с предпросмотром и отменой переноса.','Preview, sort and undo file moves in your downloads folder.'],
 ['Lumen',2,'#90dcff','C# · WPF · Arduino','Управляет ARGB-подсветкой и выключает компьютер по таймеру.','Control ARGB lighting and schedule shutdown or sleep on Windows.'],
 ['AULA Glass',3,'#83efdf','JavaScript · Node.js · WebHID','Настраивает подсветку, макросы и GIF на экране AULA S75 Pro.','Customize lighting, macros and display GIFs on the AULA S75 Pro.']
]
const projectId=name=>name.toLowerCase().replaceAll(' ','-')
const root='https://github.com/Sheggi46/'
const modal=$('dialog')
let en=new URLSearchParams(location.search).get('lang')==='en',filter=0,active=''
const tr=(a,b)=>en?b:a
function gallery(){
 const list=projects.filter(p=>!filter||p[1]===filter)
 $('#count').textContent=String(list.length).padStart(2,'0')
 $('#catalog').replaceChildren()
 for(const [name,category,color,stack,ru,eng] of list){
  const id=projectId(name),card=document.createElement('article')
  card.className='card';card.style.setProperty('--accent',color)
  card.innerHTML=`<button class="art" aria-label="${name} · ${tr('Демо','Demo')}"><canvas width="208" height="100"></canvas></button><div class="info"><h3>${name}</h3><p>${tr(ru,eng)}</p><div class="meta"><button>${icon('play')}${tr('Открыть демо','Try demo')}</button><a target="_blank" rel="noopener" href="${root+id}">${icon('github')}GitHub</a></div></div>`
  card.querySelectorAll('button').forEach(button=>button.onclick=()=>{
    history.pushState({demo:true},'','#'+id);openProject(id)
  })
  paint(card.querySelector('canvas'),id)
  $('#catalog').append(card)
 }
}
function render(){
 document.documentElement.lang=en?'en':'ru'
 $('#lang span').textContent=tr('EN','RU')
 document.querySelectorAll('[data-ru]').forEach(item=>item.textContent=item.dataset[en?'en':'ru'])
 $('#filter').innerHTML=''
 ;[tr('Все','All'),tr('Боты','Bots'),tr('Автоматизация','Automation'),tr('Веб','Web')].forEach((label,i)=>{
   let btn=document.createElement('button')
   btn.textContent=label;btn.setAttribute('aria-pressed',i===filter)
   btn.onclick=()=>{
    filter=i
    $('#filter').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===btn))
    gallery()
   }
   $('#filter').append(btn)
 })
 gallery()
}
$('#lang').onclick=()=>{
 en=!en
 history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash)
 render()
}
function openProject(id){
 const project=projects.find(p=>projectId(p[0])===id)
 if(!project){modal.close();return}
 active=id
 $('#project-title').textContent=project[0]
 $('#tools').textContent=project[3]
 $('#source').href=root+id
 modal.style.setProperty('--accent',project[2])
 $('#close').ariaLabel=tr('Закрыть','Close')
 demos[id]()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function exit(){
 if(history.state?.demo)history.back()
 else {history.replaceState(null,'',location.pathname+location.search+'#projects');modal.close();$('#projects').scrollIntoView()}
}
$('#close').onclick=exit
modal.oncancel=e=>{e.preventDefault();exit()}
modal.onclick=e=>{
 const b=modal.getBoundingClientRect()
 if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))exit()
}
$('#reset').onclick=()=>openProject(active)
window.addEventListener('hashchange',()=>openProject(location.hash.slice(1)))
render()
window.addEventListener('DOMContentLoaded',()=>openProject(location.hash.slice(1)))
