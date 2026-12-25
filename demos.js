// Browser-only simulations. No user data leaves the page.
const escapeText=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch])
const button=(id,label,cls='run')=>'<button class="'+cls+'" id="'+id+'">'+label+'</button>'
const row=(text,value)=>'<div class="row"><span>'+text+'</span><strong>'+value+'</strong></div>'
function frame(hint,body){
 $('#content').innerHTML=`<div class="tabs"><button class="selected" id="live">${tr('Попробовать','Try it')}</button><button id="gif">${tr('Смотреть GIF','Watch GIF')}</button></div>
 <div id="playground"><p class="hint">${hint}</p>${body}</div><div id="movie" hidden></div>
 <small class="note">${tr('Локальное демо в браузере. Данные не отправляются и не сохраняются.','Local browser demo. Your data is neither sent nor saved.')}</small>`
 function switchView(movie){
  $('#movie').hidden=!movie
  $('#playground').hidden=movie
  $('#movie').innerHTML=movie?'<img alt="'+active+' demo" src="assets/'+active+'.gif">':''
  $('#live').classList.toggle('selected',!movie)
  $('#gif').classList.toggle('selected',movie)
 }
 $('#gif').onclick=()=>switchView(true)
 $('#live').onclick=()=>switchView(false)
}
const result='<div id="result" aria-live="polite"></div>'
const demos={
 'aula-glass'(){
  frame(tr('Выбери цвет и нажми на клавиши, чтобы изменить их подсветку.','Pick a color and click keys to paint their backlight.'),`
   <div id="aula-board"></div>
   <div class="row"><label for="aula-color">${tr('Цвет клавиши','Key color')}</label>
   <input type="color" id="aula-color" value="#ff9a87">
   ${button('aula-fill',tr('Залить все','Fill all'),'soft')}</div>
   <label>${tr('Яркость','Brightness')} <output id="aula-value" for="aula-level">5 / 5</output>
   <input type="range" id="aula-level" min="0" max="5" value="5"></label>`)
  const board=$('#aula-board'),color=$('#aula-color'),level=$('#aula-level')
  for(const letters of ['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM']){
   const row=document.createElement('div')
   board.append(row)
   for(const letter of letters){
    const key=document.createElement('button')
    key.textContent=letter
    key.style.background='hsl('+(172+row.childElementCount*11)+' 85% 77%)'
    key.onclick=()=>key.style.background=color.value
    row.append(key)
   }
  }
  $('#aula-fill').onclick=()=>board.querySelectorAll('button').forEach(key=>key.click())
  level.oninput=()=>{
   board.style.setProperty('--level',level.value/5)
   $('#aula-value').textContent=level.value+' / 5'
  }
 },
 lumen(){
  frame(tr('Настрой подсветку виртуального вентилятора.','Adjust the lighting on a virtual fan.'),`
   <div class="lum-fan" aria-hidden="true"><div id="lum-ring"></div></div>
   <label>${tr('Эффект','Effect')}<select id="lum-mode">
    <option value="rainbow">${tr('Радуга','Rainbow')}</option>
    <option value="solid">${tr('Статичный','Static')}</option>
    <option value="pulse">${tr('Дыхание','Breathe')}</option>
   </select></label>
   <label class="row">${tr('Цвет','Color')}<input type="color" id="lum-color" value="#81dfff"></label>
   <label>${tr('Яркость','Brightness')} <output id="lum-value" for="lum-level"></output>
    <input id="lum-level" type="range" value="80" min="0" max="100"></label>`)
  const mode=$('#lum-mode'),color=$('#lum-color'),level=$('#lum-level'),ring=$('#lum-ring')
  function update(){
   ring.className=mode.value
   ring.style.background=mode.value==='rainbow'?'':color.value
   ring.style.opacity=level.value/100
   $('#lum-value').textContent=level.value+'%'
  }
  color.oninput=()=>{if(mode.value==='rainbow')mode.value='solid';update()}
  mode.onchange=level.oninput=update
  update()
 },
 bookflow(){
  const services=tr(['Стрижка','Борода','Смена образа'],['Haircut','Beard trim','Restyle'])
  const days=Array.from({length:7},(_,i)=>{
    const date=new Date()
    date.setDate(date.getDate()+1+i)
    return date.toLocaleDateString(en?'en-US':'ru-RU',{weekday:'short',day:'numeric',month:'short'})
  })
  frame(tr('Выбери услугу и свободный час в барбершопе Cut Club.','Choose a service and a free hour at Cut Club.'),
    `<div class="formrow"><label>${tr('Услуга','Service')}<select id="service">${services.map(s=>'<option>'+s+'</option>').join('')}</select></label>
    <label>${tr('Дата','Date')}<select id="day">${days.map(s=>'<option>'+s+'</option>').join('')}</select></label></div>
    <div class="slots"></div>${button('book',tr('Забронировать','Book appointment'))}${result}`)
  let time
  function slots(){
   time=null
   $('#book').disabled=true
   $('.slots').innerHTML=[10,11,12,13,15,16,17,18].map(h=>'<button '+((h+$('#day').selectedIndex)%5===1?'disabled':'')+'>'+h+':00</button>').join('')
   $('.slots').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    $('.slots .selected')?.classList.remove('selected')
    b.classList.add('selected');time=b.textContent;$('#book').disabled=false
   })
  }
  slots();$('#day').onchange=slots
  $('#book').onclick=()=>{
   $('#playground').innerHTML='<div class="success">✓ '+tr('Запись подтверждена','Appointment booked')+'</div>'+
    row('Cut Club',$('#service').value)+row($('#day').value,time)+button('cancel',tr('Отменить запись','Cancel booking'),'soft')
   $('#cancel').onclick=()=>{demos.bookflow();$('#result').textContent=tr('Запись отменена. Время снова свободно.','Booking cancelled. The slot is free again.')}
  }
 },
 leadforge(){
  const stages=tr(['Новая','В работе','Успех','Отказ'],['New','Contacted','Won','Lost'])
  const leads=[[tr('Лендинг для цветочного магазина','Florist website'),1],[tr('Обновить интернет-магазин','Online store redesign'),0]]
  frame(tr('Оставь тестовую заявку и измени её статус в списке владельца.','Add a sample request, then change its stage in the owner’s queue.'),
  `<form><input required maxlength="70" id="lead" aria-label="Lead" placeholder="${tr('Название заявки','Request title')}">${button('add',tr('Добавить','Add'))}</form>${result}`)
  function update(){
   $('#result').innerHTML=leads.map(([name,stage],i)=>row('#'+(i+1)+' · '+escapeText(name),'<select data-index="'+i+'" aria-label="'+tr('Статус','Stage')+' '+(i+1)+'">'+stages.map((s,k)=>'<option '+(stage===k?'selected':'')+'>'+s+'</option>').join('')+'</select>')).reverse().join('')+row(tr('Выиграно','Won'),leads.filter(a=>a[1]===2).length+' / '+leads.length)
   $('#result').querySelectorAll('select').forEach(s=>s.onchange=()=>{leads[s.dataset.index][1]=s.selectedIndex;update()})
  }
  update()
  $('#playground form').onsubmit=e=>{
   e.preventDefault()
   if(!$('#lead').value.trim())return
   leads.push([$('#lead').value.trim(),0]);$('#lead').value='';update()
  }
 },
 neurodesk(){
  frame(tr('Вставь заметку. Демо выбирает до трёх ключевых предложений по частоте слов, без нейросети.','Paste a note. This demo selects up to three sentences by word frequency, without a model.'),
  `<textarea maxlength="12000" rows="5" aria-label="Text" id="note">${tr('Бета-версия выйдет в пятницу. Для бета-версии нужно описание. В полдень обед. Проверьте бета-версию сегодня.','Ship the beta on Friday. The beta needs a release note. Lunch at noon. Review the beta today.')}</textarea>${button('summarize',tr('Выделить главное','Summarize'))}${result}`)
  $('#summarize').onclick=()=>{
    const parts=$('#note').value.trim().split(/(?<=[.!?])\s+|\n+/).filter(Boolean)
    const words=parts.map(p=>p.toLowerCase().match(/[\p{L}\p{N}_]{4,}/gu)||[])
    let counts=new Map()
    for(const sentence of words)for(const word of new Set(sentence))counts.set(word,(counts.get(word)||0)+1)
    const best=words.map((s,i)=>({i,score:[...new Set(s)].reduce((a,w)=>a+counts.get(w),0)/Math.max(s.length,1)})).sort((a,b)=>b.score-a.score).slice(0,3).sort((a,b)=>a.i-b.i)
    $('#result').innerHTML=best.map(({i})=>'<p class="quote">'+escapeText(parts[i])+'</p>').join('')||tr('Добавь текст.','Enter some text.')
  }
 },
 datapulse(){
  frame(tr('Измени CSV со столбцами «дата, канал, сумма» и выбери группировку.','Edit the CSV (date, channel, amount) and choose a grouping.'),
  `<textarea id="csv" rows="6" aria-label="CSV" maxlength="8000">2026-03-01,Store,480
2026-03-01,Telegram,320
2026-03-02,Store,265.50
2026-03-02,Partners,510
2026-03-03,Telegram,270
2026-03-03,Store,310</textarea>
<div class="inline">${button('channel',tr('По каналам','By channel'))}${button('date',tr('По дням','By day'),'soft')}</div>${result}
<a download href="assets/example.xlsx">${tr('Скачать исходный пример Excel','Download original Excel sample')} ↓</a>`)
  let key=1
  function update(k){
   key=k
   $('#channel').className=k?'run':'soft';$('#date').className=k?'soft':'run'
   let totals=new Map(),sum=0
   for(let line of $('#csv').value.trim().split('\n')){
     let data=line.split(',').map(s=>s.trim())
     if(data.length!==3||!data[1]||!/^\d{4}-\d{2}-\d{2}$/.test(data[0])||!Number.isFinite(Date.parse(data[0]))||new Date(data[0]).toISOString().slice(0,10)!==data[0]||!/^[-+]?\d{1,9}(\.\d{1,2})?$/.test(data[2])){
      $('#result').textContent=tr('Проверь формат строки, например 2026-03-01,Store,480','Check the format. Example: 2026-03-01,Store,480');return
     }
     let value=Math.round(Number(data[2])*100)
     sum+=value;totals.set(data[k],(totals.get(data[k])||0)+value)
   }
   const max=Math.max(1,...Array.from(totals.values(),Math.abs))
   $('#result').innerHTML=[...totals].sort().map(([name,value])=>row(escapeText(name),(value/100).toFixed(2))+'<div class="bar" style="width:'+Math.abs(value/max)*100+'%"></div>').join('')+row(tr('Итого','Total'),(sum/100).toFixed(2))
  }
  $('#channel').onclick=()=>update(1);$('#date').onclick=()=>update(0);$('#csv').oninput=()=>update(key);update(1)
 },
 pricehawk(){
  frame(tr('Задай порог для товара K-46 и двигай ползунок цены. Сигнал приходит только при смене состояния.','Set a target for K-46 and move the price slider. Alerts appear only on state changes.'),
  `<label>${tr('Цель, $','Target, $')}<input type="number" id="target" min="0" max="200" value="90"></label>
  <div class="row"><label for="price">${tr('Цена','Price')}</label><strong id="value"></strong></div>
  <input id="price" type="range" min="0" max="200" value="105">
  <div class="inline">${[89,84,112].map(x=>button('p'+x,'$'+x,'soft')).join('')}</div>${result}`)
  let last,log=[]
  function check(){
    const price=$('#price').valueAsNumber
    $('#value').textContent='$'+price
    if(!$('#target').value||!$('#target').checkValidity()){$('#result').textContent=tr('Укажи цель от 0 до 200.','Enter a target between 0 and 200.');return}
    const low=price<=$('#target').valueAsNumber
    if(last!==low){
     log.unshift(row('$'+price,low?tr('Цель достигнута','Target reached'):tr('Выше порога','Above target')))
    }
    last=low
    $('#result').innerHTML=log.slice(0,4).join('')
  }
  $('#target').oninput=()=>{last=undefined;log=[];check()}
  $('#price').oninput=check
  for(let x of [89,84,112])$('#p'+x).onclick=()=>{$('#price').value=x;check()}
  check()
 },
 servereye(){
  frame(tr('Смоделируй ответы сервера. Два сбоя подряд создают одно уведомление.','Simulate server responses. Consecutive failures generate just one alert.'),
   `<div class="inline">${button('down','Timeout','soft')}${button('error','HTTP 503','soft')}${button('up','HTTP 200')}</div>${result}`)
  let ok=true,alerts=0,log=[]
  function probe(status){
    const healthy=status==='HTTP 200',changed=healthy!==ok
    if(changed)alerts++
    ok=healthy
    log.unshift(row(status,changed?(ok?tr('Восстановлен','Recovered'):tr('Сбой','Outage')):tr('Без оповещения','No alert')))
    $('#result').innerHTML='<div class="success">'+(ok?'● Online':'○ Offline')+' · '+tr('Уведомления','Alerts')+' '+alerts+'</div>'+log.slice(0,5).join('')
  }
  ;['down','error','up'].forEach(id=>$('#'+id).onclick=()=>probe($('#'+id).textContent));probe('HTTP 200')
 },
 watchpost(){
  frame(tr('Подпишись на тестовые релизы репозитория и проверь, что повторная проверка не дублирует уведомление.','Subscribe to simulated releases. Check twice to see how duplicate alerts are suppressed.'),
  `<form><input id="repo" required maxlength="60" aria-label="Repository" value="studio/atlas">${button('watch',tr('Подписаться','Watch'))}</form>
  <div class="inline">${button('publish',tr('Новый релиз','New release'))}${button('check',tr('Проверить','Check'),'soft')}</div>${result}`)
  let name='',version=0,last=0
  $('#publish').disabled=$('#check').disabled=true
  $('#playground form').onsubmit=e=>{
   e.preventDefault()
   if(name){demos.watchpost();return}
   const value=$('#repo').value.trim()
   if(!/^[a-z0-9-]+\/[a-z0-9_-][a-z0-9_.-]*$/i.test(value)){$('#result').textContent=tr('Формат: автор/проект','Use owner/repo');return}
   name=value
   $('#repo').disabled=true;$('#watch').textContent=tr('Отписаться','Unwatch')
   $('#publish').disabled=$('#check').disabled=false
   $('#result').innerHTML=row(name,'v1.0')
  }
  $('#publish').onclick=()=>{version++;$('#result').innerHTML=row(name,'v1.'+version)+tr('Запусти проверку.','Run a check.')}
  $('#check').onclick=()=>{
   $('#result').innerHTML=row(name,'v1.'+version)+(version===last?tr('Новых релизов нет.','No new releases.'):tr('Уведомление о релизе','Release notification')+' · '+name+' v1.'+version)
   last=version
  }
 },
 sortkit(){
  frame(tr('Введи по одному имени файла на строку. Сортировка виртуальная, файлы на устройстве не затрагиваются.','Enter one filename per line. This virtual folder never touches your files.'),
  `<textarea id="files" rows="5" maxlength="1000" aria-label="Files">notes.pdf
photo.JPG
beat.mp3
movie.mp4
archive.zip</textarea><div class="inline">${button('preview',tr('План','Preview'),'soft')}${button('apply',tr('Перенести','Move'))}${button('undo',tr('Отменить','Undo'),'soft')}</div>${result}`)
  const groups={Images:'png jpg jpeg webp gif heic svg',Documents:'pdf docx txt md xlsx csv pptx',Archives:'zip rar 7z tar gz',Audio:'mp3 flac wav m4a',Video:'mp4 mov mkv webm'}
  function sort(mode){
    const lines=$('#files').value.split('\n').map(s=>s.trim()).filter(Boolean)
    const moved=mode==='apply'
    $('#files').disabled=$('#preview').disabled=moved
    $('#apply').disabled=moved||!lines.length
    $('#undo').disabled=!moved
    $('#result').innerHTML=lines.map(file=>{
     const ext=file.slice(file.lastIndexOf('.')+1).toLowerCase()
     const group=!file.startsWith('.')&&file.includes('.')&&Object.keys(groups).find(k=>groups[k].split(' ').includes(ext))
     return row(escapeText(file),!group?tr('Пропуск','Skip'):mode==='undo'?tr('Возвращён','Restored'):(moved?'✓ ':'→ ')+group+'/')
    }).join('')
  }
  for(const key of ['preview','apply','undo'])$('#'+key).onclick=()=>sort(key)
  $('#files').oninput=()=>{$('#result').textContent='';$('#apply').disabled=!$('#files').value.trim()}
  sort('preview')
 }
}


