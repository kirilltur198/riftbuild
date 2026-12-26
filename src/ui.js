const $=s=>document.getElementById(s)
const paths={
spark:'m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z',
magic:'m13 2 1.8 6.2L21 10l-6.2 1.8L13 18l-1.8-6.2L5 10l6.2-1.8ZM5 15v6m-3-3h6m11-2v5m-2.5-2.5h5',
blade:'M20 3h-5L5 14l4 4L20 8Zm-16 9 8 8m-5-3-4 4',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
save:'M6 3h12a1 1 0 0 1 1 1v18l-7-5-7 5V4a1 1 0 0 1 1-1Z',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9.1 9a3 3 0 1 1 4.5 2.6C12 12.5 12 13 12 14m0 3v.1',
crown:'m3 6 5 5 4-8 4 8 5-5-2 11H5ZM6 21h12',
swords:'m3 3 4 1 12 13-2 2L4 7Zm12 16 4-4m-1 3 4 4M14.5 7.5 18 4l3-1-1 4-3.5 3.5M9 15l-4 4m-1-4 5 5m-3-2-4 4',
reset:'M3 11a9 9 0 1 1 2.5 7M3 4v7h7',
x:'m6 6 12 12M6 18 18 6',plus:'M4 12h16M12 4v16',edit:'m15 5 4 4M4 16 17 3a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2L8 20l-5 1Z',
down:'m6 9 6 6 6-6',next:'m9 6 6 6-6 6',
T:'M3 20V3h17L16 7H7v9Zm8-9h9v9h-9Z',M:'M3 3h10L9 7H7v2l-4 4ZM21 21H11l4-4h2v-2l4-4ZM3 18 18 3h3v3L6 21H3Z',B:'M21 4v17H4l4-4h9V8ZM4 4h9v9H4Z',S:'m2 6 7 2 3 10 3-10 7-2-4 5M6 11 2 6m8-3 2 2 2-2m-6 16 4 3 4-3',J:'m3 4 6 5 3 12-6-6Zm10 10 2-8 5-4-3 9m-3 9 7-10-2 7ZM9 8 8 2l4 7',
layers:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
copy:'M9 8h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM4 16H3V3h13v1',
analysis:'M4 20v-6h3v6ZM10.5 20V4h3v16ZM17 20V9h3v11Z',
bulb:'M9 18h6M10 21h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7Zm3-5v5',
shield:'m12 2 9 3v6q-1 7-9 11-8-4-9-11V5Z',
health:'M8.5 3h7v5.5H21v7h-5.5V21h-7v-5.5H3v-7h5.5Z',
cc:'M9 7 6 10a5 5 0 0 0 7 7l2-2m0 2 3-3a5 5 0 0 0-7-7L9 9m0 6 6-6',
search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6',
check:'m4 12 5 5L20 6',trash:'M3 6h18M9 3h6M5 6l1 15h12l1-15m-9 4v7m4-7v7'
}
function ico(k){
 if(k==='coins')return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="url(#gold)"><path d="M1 7c0-4.9 16-4.9 16 0S1 11.9 1 7ZM1 9.7c2 2 7.3 2.7 11 1.8a7 7 0 0 0-2 3.2c-4.5.3-9-1.1-9-3Zm0 4.7c2 1.6 5.5 2.1 8.6 2 0 1.2.3 2.2.9 3.2C6 20 1 18.6 1 16.4Z"/><path fill-rule="evenodd" d="M23 16a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-6-4-2.7 4 2.7 4 2.7-4Z"/></svg>'
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-icon]').forEach(x=>x.outerHTML=ico(x.dataset.icon))
const price=n=>'<span class="price" aria-label="'+n+' золота">'+ico('coins')+n.toLocaleString('ru-RU')+'</span>'
const icon=id=>'<img alt="" src="data:image/png;base64,'+I[id].icon+'">'
const avatar=k=>'<img class="thumb" alt="" src="data:image/webp;base64,'+C[k].avatar+'">'
const names=ks=>ks.map(x=>C[x].name).join(', ')
const sample=()=>words('Ahri Aatrox LeeSin Syndra Jinx Thresh')
let picks=sample(),role='M',styleKey='auto',result,toastTimer,book=[]
const db='riftbuild16.24.1'
function valid(x){return x&&['auto','attack','sustain'].includes(x.style??'auto')&&Object.hasOwn(roles,x.role)&&Array.isArray(x.picks)&&x.picks.length===6&&x.picks.every(k=>Object.hasOwn(C,k))&&new Set(x.picks).size===6}
try{book=JSON.parse(localStorage.getItem(db)||'[]').filter(valid)}catch{}
const same=x=>(x.style??'auto')===styleKey&&x.role===role&&x.picks.join()===picks.join()
function toast(text){
 const note=$('toast')
 clearTimeout(toastTimer)
 note.innerHTML=ico('check')+'<span>'+text+'</span>'
 note.classList.add('visible')
 toastTimer=setTimeout(()=>note.classList.remove('visible'),2600)
}
function persist(){try{localStorage.setItem(db,JSON.stringify(book));return true}catch{return false}}

const modal=$('modal'),content=$('content')
function openBox(title,html,picker=false){
 $('modalTitle').textContent=title
 $('filters').hidden=!picker
 modal.className=picker?'picker':''
 content.innerHTML=html
 content.scrollTop=0
 if(!modal.open)modal.showModal()
}
$('close').onclick=()=>modal.close()
modal.onclick=e=>{
 if(e.target!==modal)return
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
}
function focusControl(selector){
 document.querySelector(selector)?.focus({preventScroll:true})
}
// Supply break points for narrow slots even without a Russian hyphenation dictionary.
// Keep the original names for search and the clipboard.
const breaks=['Блиц-кранк','Касси-опея','Фиддл-стикс','Ганг-планк','Хеймер-дингер',
 'Лис-сандра','Маль-захар','Морде-кайзер','Трин-дамир','Вла-димир',
 'Прото-плазменная','стреми-тельности','Беско-нечности','Брони-рованные',
 'Эксперимен-тальная','Скоро-стрельная','Морелло-номикон','Благо-словение',
 'противо-стояние','солнце-стояния','Хладо-рожденная','Электри-ческий','крово-пускателя']
const hyphens=new Map(breaks.map(word=>[word.replace('-',''),word.replace('-','&shy;')]))
const wrapName=name=>name.split(' ').map(word=>hyphens.get(word)||word).join(' ')
function card(k,i){
 const label=i?'Противник '+i:'Ваш чемпион'
 if(!k)return `<div class="card empty"><button data-pick="${i}" aria-label="${label}. Выбрать" aria-haspopup="dialog">
  ${ico('plus')}<span>Выбрать</span></button></div>`
 const n=C[k].name
 const options=i?'':Object.keys(roles).map(r=>`<option value="${r}" ${r===role?'selected':''}>${roles[r]}</option>`).join('')
 const control=i
  ? `<button class="x" aria-label="Убрать · ${n}" data-remove="${i}">${ico('x')}</button>`
  : `<label class="role"><span id="lane">${ico(role)+roles[role]}</span>${ico('down')}
    <select id="role" aria-label="Ваша роль">${options}</select></label>`
 return `<div class="card" data-champ="${k}">
   <button class="choose" data-pick="${i}" aria-label="${label} · ${wrapName(n)}. Заменить" aria-haspopup="dialog">
    <img class="art" alt="" src="data:image/webp;base64,${C[k].portrait}">
    <span class="name ${n.length>10?'long':''}">${wrapName(n)}</span>
    ${i?'':'<span class="edit">'+ico('edit')+'</span>'}
   </button>${control}
  </div>`
}
// Keep unchanged controls in place, including the focused role and style.
function updateSlot(parent,index,html){
 const previous=parent.children[index]
 if(previous)previous.outerHTML=html
 else parent.insertAdjacentHTML('beforeend',html)
}
function renderDraft(){
 const n=picks.slice(1).filter(Boolean).length
 picks.forEach((k,i)=>{
  const parent=i?$('foes'):$('player'),index=i?i-1:0
  const old=parent.children[index]
  if(!old||(old.dataset.champ||null)!==k)updateSlot(parent,index,card(k,i))
 })
 if(picks[0]){
  $('role').value=role
  if($('lane').textContent!==roles[role])$('lane').innerHTML=ico(role)+roles[role]
 }
 $('count').textContent=n+' / 5'
 $('clear').disabled=!picks.some(Boolean)
 return picks.every(Boolean)
}
$('player').onchange=e=>{
 role=e.target.value
 styleKey='auto'
 render()
}
function emptyBuild(){
 const i=picks.indexOf(null)
 const hint=!i?'Выберите своего чемпиона':picks.filter(Boolean).length===5?'Выберите последнего противника':'Заполните оставшиеся места в команде противника'
 $('incomplete').innerHTML=`<section class="panel blank">
   ${ico('layers')}<h2>Сборка появится автоматически</h2><p>${hint}</p>
   <button class="btn gold" data-pick="${i}">${ico('plus')}${!i?'Выбрать чемпиона':'Добавить противника'}</button>
   ${picks.some(Boolean)?'':'<button id="sample" class="action">Показать пример</button>'}
  </section>`
 $('announcement').textContent=hint
}
function stylePicker(options){
 const boots=picks[0]!=='Yuumi'
 const contains=role==='S'?(boots?'с обувью и заданием':'с заданием'):(boots?'с обувью':'')
 const buttons=options.map(option=>{
  const {core,cost}=opening(option)
  return `<button class="styleChoice" data-style="${option.key}" aria-pressed="${option===result}" title="${namesOfItems(core)}">
    <span class="styleIcons">${core.map(icon).join('')}</span>
    <span class="styleName">${option.name}</span>${price(cost)}
    <span class="tick">${ico('check')}</span>
   </button>`
 }).join('')
 return `<div class="styleHeading row"><h3>Стиль игры <span>${result.group}</span></h3><span>Два основных предмета ${contains}</span></div>
  <div class="stylePicker" role="group" aria-label="Стиль игры">${buttons}</div>`
}
function namesOfItems(ids){return ids.map(id=>I[id].name).join(' + ')}
function tile(id,i){
 return `<button class="item" data-item="${id}" aria-haspopup="dialog" title="Подробнее · ${I[id].name}">
   <span class="box"><span class="aura">${icon(id)}</span>${icon(id)}<b>${i+1}</b></span>
   <span class="itemname">${wrapName(I[id].name)}</span>${price(I[id].price)}
   ${i<5?'<span class="next">'+ico('next')+'</span>':''}
  </button>`
}
function updateLibrary(){
 $('bookCount').hidden=!book.length
 $('bookCount').textContent=book.length
 if(!result)return
 const saved=book.some(same)
 const button=$('save')
 const label=saved?'Сохранено':'Сохранить'
 button.classList.toggle('savedState',saved)
 button.title=saved?'Открыть мои сборки':label
 button.setAttribute('aria-label',saved?'Сохранено. Открыть мои сборки':label)
 button.innerHTML=ico(saved?'check':'save')+'<span>'+label+'</span>'
}
function total(){return result.ids.reduce((v,id)=>v+I[id].price,0)}
function render(changeStyle=false){
 const complete=changeStyle||renderDraft()
 $('result').hidden=!complete
 $('incomplete').hidden=complete
 resetCopy()
 if(!complete){
  result=null
  emptyBuild()
  return
 }
 const [me,...foes]=picks
 const options=buildOptions(me,role,foes)
 result=options.find(option=>option.key===styleKey)||options[0]
 const {ids,t}=result, seventh=ids[6]
 const {part}=opening(result)
 const sum=total()
 if($('total').dataset.gold!==String(sum)){
  $('total').dataset.gold=sum
  $('total').innerHTML=price(sum)
 }
 ids.slice(0,6).forEach((id,i)=>{
  if($('items').children[i]?.dataset.item!==String(id))updateSlot($('items'),i,tile(id,i))
 })
 $('extra').innerHTML=seventh?`<button class="tip extra" data-item="${seventh}">${icon(seventh)}
  <span><strong>7. ${I[seventh].name}</strong><br>После задания нижней линии обувь освободит дополнительную ячейку.</span>${price(I[seventh].price)}</button>`:''
 if(changeStyle){
  document.querySelectorAll('[data-style]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.style===styleKey))
 }else $('styles').innerHTML=stylePicker(options)
 $('plan').innerHTML=`<p>${ico('spark')}${result.action}</p>
   <div class="recall"><span>Первый возврат</span><strong>${part[0]}</strong>${price(part[1])}</div>`
 // Only the tips depend on the style. Keep the damage chart still while comparing builds.
 const [chart,tips]=insights(t,ids)
 if(!changeStyle)updateSlot($('insights'),0,chart)
 updateSlot($('insights'),1,tips)
 $('announcement').textContent=`${C[me].name}, ${roles[role]}. ${result.name}. ${sum} золота. ${namesOfItems(ids)}`
 updateLibrary()
}
$('save').onclick=()=>{
 if(book.some(same)){library();return}
 book.unshift({picks:picks.slice(),role,style:styleKey})
 toast(persist()?'Сборка сохранена в этом браузере':'Сборка сохранена до закрытия страницы')
 updateLibrary()
}
let copyTimer
function resetCopy(){
 clearTimeout(copyTimer)
 $('copy').classList.remove('copied')
 $('copy').innerHTML=ico('copy')
}
$('copy').onclick=async()=>{
 const [me,...foes]=picks
 const {part}=opening(result)
 const current=result
 const txt=C[me].name+' · '+roles[role]+' · '+result.name+'\nПервый возврат — '+part[0]+' ('+part[1]+')\nПротивники — '+names(foes)+'\n'+result.ids.map((id,i)=>(i+1)+'. '+I[id].name+' ('+I[id].price+')').join('\n')+'\nВсего '+total()+' золота'
 try{await navigator.clipboard.writeText(txt)}
 catch{
  const box=document.createElement('textarea')
  box.className='sr-only'
  box.value=txt
  document.body.append(box)
  box.select()
  let ok=false
  try{ok=document.execCommand('copy')}catch{}
  box.remove()
  $('copy').focus({preventScroll:true})
  if(!ok){openBox('Скопируйте сборку','<p style="white-space:pre-line;user-select:all">'+txt+'</p>');return}
 }
 if(current!==result)return
 clearTimeout(copyTimer)
 $('copy').innerHTML=ico('check')
 $('copy').classList.add('copied')
 toast('Сборка скопирована')
 copyTimer=setTimeout(resetCopy,2000)
}
function insights(t,ids){
 const {ad,has,count,crit,anti,hard,shield,dive,heavy,auto}=t
 let traits=''
 function add(b,cl,i,text){if(b)traits+='<span class="trait '+cl+'">'+ico(i)+text+'</span>'}
 add(hard||count('cCku')>=3,'','cc','Много контроля')
 add(anti,'heal','health','Лечение')
 add(heavy,'armor','shield','Много здоровья')
 add(crit,'danger','swords','Критические удары')
 add(shield,'armor','shield','Щиты')
 add(dive,'danger','swords','Рывки')
 add(auto,'danger','swords','Автоатаки')
 add(!traits,'armor','analysis',t.magic?'Преобладает магия':t.armor?'Преобладает физический урон':'Смешанный урон')
 const physical=Math.round(ad),desc='<div class="row"><span class="stat">'+ico('blade')+'Физический <b>'+physical+'%</b></span><span class="stat">'+ico('magic')+'Магический <b>'+(100-physical)+'%</b></span></div><div class="bars" title="Приблизительное соотношение типов урона"><span style="width:'+physical+'%"></span></div>'
 const tips=[]
 function tip(id,text){if(id&&tips.length<2&&!tips.some(x=>x.id===id))tips.push({id,text})}
 const find=(...ids0)=>ids0.find(id=>ids.includes(id))
 const who=flags=>names(has(flags).slice(0,3))
 if(picks[0]==='Briar'){
   if(ids.includes(3073)&&ids.includes(6610))tip(3073,'После R броня ускоряет атаки. Сразу ударьте цель, чтобы получить лечение от «Расколотого неба».')
   else tip(find(3153),'В начале дуэли клинок снимает долю текущего здоровья. Когда враг ослабнет, повторно нажмите W для усиленного укуса.')
 }
 if(picks[0]==='Sylas'){
   tip(find(2510),'После W ударьте цель усиленной автоатакой. Здоровье и ускорение умений помогут дожить до следующего лечения.')
   tip(find(3100),'После попадания цепями E проведите автоатаку. Так сработают и пассивное умение, и «Гроза Личей».')
 }
 const antiItem=find(3165,3033,6609,3075)
 if(anti&&antiItem){
  const part=I[antiItem===3165?3916:antiItem===3075?3076:3123]
  tip(antiItem,'Если '+(who('H')||who('h'))+(has('H').length===1?' восстанавливает':' восстанавливают')+' слишком много здоровья, начните с компонента «'+part.name+'» за '+part.price+' золота.'+(antiItem===3075?' Раны действуют только на тех, кто вас атакует.':''))
 }
 if(anti&&!antiItem&&role==='S'&&['enchanter','guard'].includes(C[picks[0]].type))tip(ids[0],'Попросите союзника с массовым уроном наложить Раны. Вражеское лечение особенно опасно в долгих боях.')
 if(t.suppress)tip(find(3139),'Сохраните активный эффект для снятия подавления. Источники угрозы — '+who('u')+'.')
 if(crit)tip(find(3143),'Снижает урон от критических ударов на 30%. Особенно опасны '+who('r')+'.')
 if(heavy)tip(find(6653,3153,3036),'Урон зависит от запаса здоровья цели. Это пригодится в бою с такими чемпионами, как '+who('tb')+'.')
 if(shield)tip(find(6695),'Сокращает прочность щитов. В этом составе их используют '+who('s')+'.')
 if(t.magic||hard)tip(find(3111,3102,3156,3091,2504,4401,3222),why(find(3111,3102,3156,3091,2504,4401,3222),t))
 if(dive||ad>=50)tip(find(3157,3026,3047,6333,3110),why(find(3157,3026,3047,6333,3110),t))
 for(const id of [ids[0],ids[2],ids[3]])tip(id,why(id,t))
 return ['<section class="panel"><h2>'+ico('analysis')+'Анализ противников</h2>'+desc+'<div class="traits">'+traits+'</div></section>',
  '<section class="panel"><h2>'+ico('bulb')+'Почему эта сборка?</h2>'+tips.map(({id,text})=>'<button class="tip" data-item="'+id+'">'+icon(id)+'<span><strong>'+I[id].name+'.</strong> '+text+'</span></button>').join('')+'</section>']
}
function why(id,t){
 const adNames=names(picks.slice(1).filter(k=>C[k].ad>=65).slice(0,3))
 const apNames=names(picks.slice(1).filter(k=>C[k].ad<=35).slice(0,3))
 const ad=adNames?' Источники физического урона — '+adNames+'.':''
 const ap=apNames?' Источники магического урона — '+apNames+'.':''
 const wounds='Снижает лечение врагов на 40% на 3 секунды. Не дублируйте эффект, если союзники уже регулярно накладывают Раны.'
 return ({
2065:'Ускоряет всю группу для начала боя или отхода после неудачной атаки.',
2502:'Даёт броню и восстанавливает здоровье, пока вы сражаетесь вплотную к противникам.',
2503:'Запас маны и продолжительное горение помогают наносить урон сразу нескольким целям.',
2504:'Даёт щит от магического урона. Между боями дайте щиту восстановиться.'+ap,
2510:'Усиливает автоатаку после умения. Чередуйте атаки с заклинаниями в ближнем бою.',
2517:'Даёт стойкость и ускорение умений, а после участия в убийстве помогает пережить ответный урон.',
2524:'Замедляйте и обездвиживайте противников, чтобы ускорять союзников рядом с вами.',
2525:'Помогает выдержать взрывной урон, увеличивая запас здоровья в критический момент.',
3003:'Купите «Слезу богини» пораньше. Накопив ману, вы получите «Объятья серафима» и защитный щит.',
3004:'Начните копить заряды «Слезы богини» при первом возвращении на базу. При полной зарядке предмет превратится в «Мураману».',
3006:'Увеличивают частоту автоатак, чтобы чаще наносить урон и активировать эффекты при попадании.',
3009:'Помогают сохранять дистанцию и снижают силу замедлений.',
3020:'Магическое пробивание усиливает урон заклинаний по целям с низким сопротивлением магии.',
3026:'Даёт броню и вторую жизнь. Вступайте в бой рядом с союзниками, чтобы они прикрыли воскрешение.'+ad,
3031:'Увеличивает урон критических ударов. Особенно полезна после накопления шанса критического удара.',
3032:'Соберите рано, чтобы успеть накопить шанс критического удара за счёт автоатак.',
3033:wounds+' Пробивание помогает против брони.',
3036:'Пробивает броню и увеличивает урон по врагам с дополнительным здоровьем.',
3046:'Скорость атаки и передвижения помогают продолжать стрелять на отходе.',
3047:'Снижают урон входящих автоатак и дают броню.'+ad,
3050:'Замедляйте ближайших противников после применения абсолютного умения, чтобы союзники могли продолжить атаку.',
3053:'Щит при низком здоровье и стойкость помогают выжить в центре боя.',
3065:'Усиливает получаемые лечение и щиты, одновременно защищая от магии.',
3068:'Броня помогает выдержать физические атаки, а огненная аура ускоряет зачистку волн и лагерей.',
3071:'Серия попаданий физическим уроном снижает броню цели для всей команды.',
3072:'Вампиризм восстанавливает здоровье между боями. Перед важной битвой накопите щит на миньонах.',
3073:'Позволяет чаще применять абсолютное умение и ускоряет атаки после его активации.',
3074:'Ускоряет зачистку волн и восстанавливает здоровье за счёт вампиризма.',
3075:'Даёт броню и накладывает Раны на тех, кто попадает по вам автоатаками. Для борьбы с лечением на расстоянии попросите помощи союзника.',
3078:'Чередуйте автоатаки и умения, чтобы регулярно наносить усиленный удар.',
3083:'Восстанавливает здоровье вне боя после накопления 2000 дополнительного здоровья. Проверьте порог перед покупкой.',
3084:'Соберите рано и бейте ближайших чемпионов после зарядки, чтобы накапливать здоровье до конца игры.',
3085:'Дополнительные снаряды наносят урон сразу нескольким целям и переносят эффекты при попадании.',
3087:'Сочетает обе атакующие характеристики и ускоряет зачистку волн цепной молнией.',
3089:'Увеличивает общую силу умений на 30%. Особенно выгодна после нескольких покупок на силу умений.',
3091:'Даёт стойкость и сопротивление магии без потери скорости атаки.'+ap,
3094:'Используйте заряженную атаку, чтобы безопаснее начать размен с увеличенной дистанции.',
3095:'Зарядите атаку движением. После усиленного удара ускорение поможет сменить позицию.',
3100:'Усиливает автоатаку после заклинания. Добавляйте её в комбинацию, когда можете безопасно сблизиться.',
3102:'Блокирует одно вражеское умение. Берегите щит для опасного контроля.'+ap,
3107:'Заранее выберите область боя для лечения союзников. Эффект срабатывает с задержкой.',
3109:'Свяжитесь с союзником, которого чаще всего атакуют, и держитесь рядом, чтобы принять часть урона на себя.',
3110:'Снижает скорость атаки противников рядом с вами. Старайтесь держать их стрелка в радиусе ауры.',
3111:'Сокращает длительность оглушений и обездвиживания. Не помогает от подбрасывания и подавления.'+ap,
3115:'Автоатаки получают дополнительный магический урон от силы умений. Особенно хорошо работает в длинных разменах.',
3116:'Замедляет цели при уроне от умений, позволяя дольше держать их в зоне действия заклинаний.',
3118:picks[0]==='Ahri'?'Позволяет Ари чаще использовать рывки абсолютного умения. Попадания абсолютным умением снижают сопротивление магии в зоне горения.':'Ускоряет перезарядку абсолютного умения и создаёт область горения при нанесении им урона чемпиону.',
3124:'Чем дольше вы атакуете, тем чаще срабатывают эффекты при попадании.',
3135:'Игнорирует 40% сопротивления магии. Поднимите предмет выше в очереди, если враги рано собирают магическую защиту.',
3137:'Магическое пробивание помогает против защиты. После участия в убийстве лечение по области поддержит союзников.',
3139:'Активируйте против подавления или длительного контроля. Подбрасывание снять нельзя.',
3142:'Используйте ускорение, чтобы обойти переднюю линию и выйти к уязвимой цели.',
3143:'Снижает входящий критический урон на 30%. Активное замедление помогает удерживать противника рядом.',
3146:'Замедление помогает завершить комбинацию, а вытягивание жизни восстанавливает здоровье в бою.',
3152:'Короткий рывок помогает сократить дистанцию перед ключевым умением.',
3153:'Автоатаки наносят урон от текущего здоровья цели. Начинайте размен с нескольких быстрых ударов.',
3156:'Защищает щитом от магического урона при низком здоровье.'+ap,
3157:'Включите стазис перед опасной комбинацией врага.'+ad,
3158:'Позволяют чаще применять базовые умения и заклинания призывателя.',
3161:'Ускоряет базовые умения и повышает их урон в продолжительном бою.',
3165:wounds+' Наносите магический урон по нескольким целям.',
3179:'Помогает находить и уничтожать вражеские тотемы перед выходом на линию или важным боем.',
3181:'Усиливает давление на боковой линии и помогает быстрее разрушать башни.',
3190:'Держитесь рядом с союзниками и активируйте групповой щит до основного урона соперника.',
3222:'Снимайте оглушение или обездвиживание с союзника. Подбрасывание и подавление снять нельзя.',
3302:'Чередуя удары, вы накапливаете защиту и пробивание. Старайтесь не прерывать серию автоатак.',
3504:'Лечение и щиты ускоряют автоатаки союзника. Применяйте их на основном стрелке перед разменом.',
3508:'После умения используйте усиленную автоатаку, чтобы восстановить ману и нанести дополнительный урон.',
3742:'Помогает догнать цель и выдержать физический урон при сближении.',
3748:'Добавляет урон по площади и здоровье. Активируйте для усиления следующей атаки.',
3814:'Щит от заклинаний помогает добраться до ключевой цели, не попав под первый эффект контроля.',
3869:'Начните с «Атласа мира». После задания выбирайте это улучшение для защиты при входе в бой.',
3870:'Начните с «Атласа мира». После задания выберите это улучшение, чтобы усилить защиту союзника при лечении или наложении щита.',
3871:'Начните с «Атласа мира». Это улучшение добавляет взрыв при попадании умением по чемпиону.',
3877:'Начните с «Атласа мира». После улучшения добавляйте автоатаку после умения, чтобы сделать цель уязвимее.',
4005:'Обездвиживайте цель перед атакой союзников, чтобы она получала больше урона.',
4401:'Сопротивление магии помогает пережить продолжительный обстрел заклинаниями.'+ap,
4628:'Дальние попадания умениями раскрывают позицию врага и помогают продолжить обстрел.',
4629:'Ускорение умений и подвижность помогают держать дистанцию между комбинациями.',
4633:'Подходит для долгих разменов. С каждой секундой боя ваш урон увеличивается до предела.',
4645:'Магическое пробивание и усиление урона по целям ниже 40% здоровья помогают завершить комбинацию.',
4646:'Быстро нанесите четверть максимального здоровья цели за 2,5 секунды, чтобы вызвать дополнительный взрыв.',
6333:'Распределяет часть урона во времени. Участие в убийстве помогает пережить оставшийся урон.'+ad,
6609:wounds+' Эффект накладывается физическим уроном.',
6610:'Первая атака по чемпиону лечит вас. Переключайте цели в командном бою.',
6616:'Применяйте щиты и лечение на союзном маге, чтобы временно повысить силу умений обоих чемпионов.',
6617:'Лечение и щиты распространяются на дополнительного союзника. Держитесь рядом с командой.',
6620:'Чередуйте урон по врагам с лечением и щитами союзников, чтобы расходовать заряды.',
6621:'Усиливает лечение и щиты за счёт уже накопленного восстановления маны.',
6631:'Замедляйте противников вокруг себя, чтобы удержать их в радиусе ближнего боя.',
6653:'Поджигает цель, нанося урон от её максимального здоровья. Поддерживайте горение повторными попаданиями.',
6655:'Даёт ману и повышает урон первой комбинации, особенно по изолированной цели.',
6657:'Покупайте первым, чтобы предмет успел накопить здоровье, ману и силу умений.',
6662:'Удар после применения умения создаёт замедляющее поле и мешает врагу отступить.',
6664:'Помогает зачищать волны или лагеря и добавляет сопротивление магии.',
6665:'Усиливает оба вида защиты после нескольких секунд сражения с чемпионами.',
6672:'Каждая третья атака наносит дополнительный урон. Старайтесь завершить серию до отхода.',
6673:'Даёт шанс критического удара и щит при низком здоровье для защиты от резкого урона.',
6675:'Автоатаки ускоряют восстановление базовых умений. Успевайте атаковать между применениями.',
6676:'Сочетает смертоносность и критический шанс, помогает добивать цели с низким здоровьем.',
6692:'Два быстрых попадания дают щит для коротких разменов.',
6694:'Пробивает броню и замедляет раненые цели при попадании умением.',
6695:'Урон по чемпиону ослабляет его щиты. Старайтесь задеть защищённую цель перед основной комбинацией.',
6697:'Даёт временную силу атаки после участия в убийстве, позволяя продолжить давление.',
6698:'Ускоряет зачистку миньонов и добавляет активный урон в ближнем бою.',
8010:'Последовательные попадания умениями снижают сопротивление магии цели для всей команды.'
 })[id]
}
function detail(id){
 const ids=result.ids
 const slot=ids.indexOf(id)
 const prev=ids[(slot+ids.length-1)%ids.length],next=ids[(slot+1)%ids.length]
 const isPaging=modal.open
 const source=document.activeElement
 const focus=source.closest('.steps')?'.steps [aria-pressed=true]':source.classList.contains('back')?'.back':'.forward'
 const steps=ids.map((item,i)=>`<button data-item="${item}" aria-label="${i+1}. ${I[item].name}" title="${I[item].name}" aria-pressed="${id===item}">${icon(item)}</button>`).join('')
 openBox('Покупка '+(slot+1)+' из '+ids.length,`
  <div class="description"><div class="detail"><div class="box">${icon(id)}</div><div><h2>${I[id].name}</h2>${price(I[id].price)}</div></div>
  <div class="traits">${I[id].stats.map(s=>'<span class="trait">'+s+'</span>').join('')}</div>
  <h3>Как использовать</h3><div class="notes"><p>${why(id,result.t)}</p></div></div>
  <div class="steps">${steps}</div>
  <div class="row"><button class="btn back" data-item="${prev}">${ico('next')}Назад</button>
  <button class="btn forward" data-item="${next}">Далее ${ico('next')}</button></div>`)
 if(isPaging)focusControl(focus)
}
modal.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!content.querySelector('.steps'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  content.querySelector(e.key==='ArrowRight'?'.forward':'.back').click()
 }
})
const aliases={Briar:'браер бриар',Sylas:'силас сайлос',Ahri:'ахри',Aatrox:'аатрокс атрокс',Yone:'йоне ене',MonkeyKing:'вуконг wukong',LeeSin:'лисин',MissFortune:'мф mf',JarvanIV:'джарван4 jarvan4',DrMundo:'мундо mundo',MasterYi:'мастерии майстер йи',Nunu:'нуну',Belveth:'бельвет',Kayn:'кейн',Kaisa:'кайса',KSante:'ксанте',TwistedFate:'tf тф',Leblanc:'лебланк',TahmKench:'тамкенч томкенч',Malphite:'малфит',Vayne:'вейн вэйн',Blitzcrank:'блиц',Zed:'зэд',Lux:'лакс'}
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'')
const sorted=Object.keys(C).sort((a,b)=>C[a].name.localeCompare(C[b].name,'ru'))
function picker(i){
 const f=$('filters')
 f.innerHTML='<label class="search">'+ico('search')+'<input id="query" type="search" autocomplete="off" placeholder="Имя чемпиона (RU / EN)" aria-label="Поиск чемпиона"></label><div class="filters">'+['Все','Топ','Лес','Мид','Бот','Поддержка'].map((name,j)=>'<button data-r="'+('ATJMBS'[j])+'">'+ico(['grid','T','J','M','B','S'][j])+'<span>'+name+'</span></button>').join('')+'</div>'
 openBox(i?'Противник '+i+' из 5':'Ваш чемпион','',true)
 let r='A'
 const query=$('query')
 function matches(){
  const q=norm(query.value)
  f.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.r===r))
  let keys=sorted.filter(k=>(r==='A'||C[k].role===r)&&[k,C[k].name,C[k].en,...(aliases[k]||'').split(' ')].some(v=>norm(v).includes(q)))
  if(q)keys.sort((k,l)=>Number([C[l].name,l].some(v=>norm(v).startsWith(q)))-Number([C[k].name,k].some(v=>norm(v).startsWith(q))))
  const person=k=>'<button class="person" aria-pressed="'+(k===picks[i])+'" data-key="'+k+'" '+(picks.includes(k)&&picks[i]!==k?'disabled title="Уже выбран"':'title="'+C[k].en+' · '+roles[C[k].role]+'"')+'>'+avatar(k)+'<span>'+wrapName(C[k].name)+'</span></button>'
  const quick=!i&&r==='A'&&!q?['Briar','Sylas']:[]
  const shortcuts=quick.length?'<div class="quick"><b>Быстрый выбор</b>'+quick.map(person).join('')+'</div>':''
  content.innerHTML=keys.length?shortcuts+'<div class="people">'+keys.filter(k=>!quick.includes(k)).map(person).join('')+'</div>':'<div class="blank">Нет совпадений. Проверьте имя или выберите «Все».</div>'
  content.scrollTop=0
 }
 const choose=k=>{picks[i]=k;if(i===0){role=C[k].role;styleKey='auto'}modal.close();render();focusControl('[data-pick="'+i+'"]')}
 content.onclick=e=>{let b=e.target.closest('[data-key]:not(:disabled)');if(b&&modal.classList.contains('picker'))choose(b.dataset.key)}
 query.oninput=matches
 query.onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing)return
  e.preventDefault()
  const b=content.querySelector('[data-key]:not(:disabled)')
  if(b)choose(b.dataset.key)
 }
 f.onclick=e=>{const button=e.target.closest('[data-r]');if(button){r=button.dataset.r;matches()}}
 matches()
 if(!matchMedia('(pointer:coarse)').matches)query.focus()
}
function library(){
 openBox('Мои сборки',book.length?book.map(({picks:[me,...foes],role,style},j)=>'<div class="saved"><button data-open="'+j+'">'+avatar(me)+'<div><b>'+C[me].name+' · '+roles[role]+'</b><div class="savedStyle">'+(buildOptions(me,role,foes).find(x=>x.key===(style??'auto')).name)+'</div><p>'+names(foes)+'</p></div></button><button class="btn iconbtn" data-del="'+j+'" aria-label="Удалить сборку">'+ico('trash')+'</button></div>').join(''):'<div class="blank">'+ico('save')+'<h2>Пока нет сохранённых сборок</h2>Нажмите «Сохранить» рядом с готовой сборкой.</div>')
}
function help(){
 openBox('Как рассчитывается сборка?','<div class="notes"><p>При первом открытии показан пример за Ари. Нажмите на портрет, чтобы заменить чемпиона. Под своим именем выберите роль. «Сбросить» очищает весь состав.</p><h3>Стили игры</h3><p>«Авто» оставляет базовую рекомендацию. Два соседних варианта задают разные способы вести бой. Значки показывают первые два основных предмета, сумма включает обувь и предмет поддержки, если они уже в очереди. Компонент первого возврата входит в цену предмета. Сохраните варианты отдельно и сравните их в «Моих сборках».</p><p>При замене противника вы сохраняете стиль. При смене своего чемпиона или роли возвращается «Авто».</p><h3>Порядок покупок</h3><p>Заполните все шесть мест. Номера предметов показывают порядок покупки. Нажмите на предмет, чтобы узнать его характеристики и назначение. В открытом окне переключайтесь между покупками по иконкам или стрелками ← и →. Для поддержки первой указана награда за задание «Атласа мира». Для нижней линии седьмая покупка доступна после переноса обуви в ячейку задания и входит в общую стоимость.</p><h3>Откуда берутся рекомендации</h3><p>У каждого чемпиона есть базовые предметы, основная роль и профиль угроз. Правила подбора учитывают типичный урон соперников, контроль, лечение, щиты, запас здоровья и автоатаки. Смена роли особенно важна для поддержки. Для необычных ролей основа может остаться прежней.</p><p>Диаграмма показывает примерный баланс физического и магического урона по профилям пяти чемпионов с одинаковым весом. Чистый урон и фактический вклад каждого игрока в матче не учитываются.</p><p>Это ориентир для Ущелья призывателей. Учитывайте, кто из врагов вырвался вперёд и какие предметы уже собраны. Программа не использует статистику побед и не подключается к игре.</p><h3>Данные и сохранение</h3><p>Названия, цены, изображения чемпионов и предметов — Riot Games, <a href="https://developer.riotgames.com/docs/lol#data-dragon" target="_blank" rel="noopener">Data Dragon 16.24.1</a>. Данные встроены в файл и не обновляются автоматически. Сборки хранятся только в этом браузере, если он разрешает локальное хранение.</p><p class="small">RiftBuild — неофициальный фанатский проект. Riot Games не поддерживает и не спонсирует его. League of Legends и связанные материалы принадлежат Riot Games, Inc.</p></div>')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 const d=b.dataset
 if('pick'in d)picker(+d.pick)
 else if('remove'in d){picks[+d.remove]=null;render();focusControl('.draft [data-pick="'+d.remove+'"]')}
 else if('style'in d){
   if(d.style===styleKey)return
   styleKey=d.style
   render(true)
 }
 else if('item'in d)detail(+d.item)
 else if('open'in d){let x=book[+d.open];picks=x.picks.slice();role=x.role;styleKey=x.style??'auto';modal.close();render()}
 else if('del'in d){
   if(b.dataset.confirm){
    book.splice(+d.del,1)
    persist()
    library()
    updateLibrary()
    focusControl(book.length?'[data-del]':'#close')
   }
   else{b.dataset.confirm='1';b.textContent='Удалить?';b.classList.remove('iconbtn');b.setAttribute('aria-label','Подтвердить удаление')}
 }
 else if(b.id==='sample'){picks=sample();role='M';styleKey='auto';render();focusControl('#player button')}
})
$('clear').onclick=()=>{picks=Array(6).fill(null);role='M';styleKey='auto';render();focusControl('#player button')}
$('help').onclick=$('about').onclick=help
$('library').onclick=library
render()
