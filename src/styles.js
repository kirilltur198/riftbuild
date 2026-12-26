// The original matchup plan remains available as "auto". The other two
// options use their own early purchases, then respond to the same threats.
const footwear = [3006,3009,3020,3047,3111,3158]
const questRewards = [3869,3870,3871,3876,3877]
const critItems = [3031,3032,3033,3036,3046,3085,3094,3095,3508,6673,6675,6676]
const primaryItems = ids=>ids.filter(id=>!footwear.includes(id)&&!questRewards.includes(id))

function stylePair(me,role,base){
 const {type,t}=base
 const {magic,armor,dive,hard,auto,crit,anti,heavy,shield,suppress,ad}=t
 const [first]=primaryItems(base.ids)
 const has=names=>words(names).includes(me)
 const kind=types=>words(types).includes(type)
 const support=role==='S'
 const physicalGuard=crit?3143:auto&&C[me].mana?3110:2502
 const magicGuard=has('Shen Maokai Zac TahmKench DrMundo Udyr Volibear')?3065:2504
 const guard=ad>=50?physicalGuard:magicGuard
 const armorHeal=anti&&ad>=40&&3075
 const arPen=anti?3033:3036
 const adGuard=magic?3156:dive||armor?3026:3072
 const apGuard=magic||hard&&!dive&&!armor?3102:3157
 const cleanse=suppress&&3139
 const apHeal=anti&&3165
 const apPen=heavy&&3135
 const tactics=(name,action,build)=>({name,action,build})
 const pair=(group,left,right)=>({group,left,right})

 if(me==='Briar'){
   const resist=magic?3156:6333
   return pair('Боец',
    tactics('Дуэли','Сблизьтесь с помощью W и оглушите цель с Q. Повторное W оставьте для добивания и лечения.',
     [3153,heavy?3071:6692,anti&&6609,resist,hard&&3053,magic&&3065,3071,6610,3026,3161]),
    tactics('Врыв с R','Влетайте с R, когда союзники рядом. Сохраните E, чтобы прервать бешенство и снизить входящий урон.',
     [6610,3073,hard?3053:resist,anti&&6609,crit&&3143,heavy&&3071,magic&&3065,resist,3053,3026,3071]))
 }
 if(me==='Sylas')return pair('Маг',
   tactics('Взрывной урон','Сократите дистанцию ракетным ремнём, попадите цепями E и чередуйте умения с усиленными автоатаками.',
    [3152,3100,apHeal,apPen,(dive||hard)&&apGuard,4645,3089,3135,apGuard,4629]),
   tactics('Бой через W','Используйте W по чемпиону для лечения. Между разменами отойдите с помощью E и дождитесь следующего W.',
    [2510,4633,magic?3065:3157,apHeal,heavy&&8010,4629,apGuard,3089,3135,6653]))

 if(support&&base.tank){
   const interrupt=magic?2504:crit?3143:armorHeal||3109
   return pair('Поддержка',
    tactics('Инициация','Начинайте бой контролем. После сближения замедляйте врагов, пока команда подходит.',
     [3050,2524,armorHeal,guard,3190,3109,3742]),
    tactics('Прикрытие','Оставайтесь рядом с союзником, которого фокусят, и прикрывайте его щитом.',
     [3190,interrupt,3107,armorHeal,hard&&3222,3109,guard,2524]))
 }
 if(kind('enchanter utility')){
   if(type==='utility')return pair('Поддержка',
    tactics('Погоня','Ускорьте команду перед атакой и оглушите цель двумя бомбами.',
     [2065,2524,hard&&3222,4005,3190,4628,3107]),
    tactics('Спасение','Сохраните щит и лечение для союзника, на которого напали.',
     [3190,3107,hard&&3222,4005,2065,3109,2524]))
   return pair('Поддержка',
    tactics('Давление','Чередуйте урон по врагам и помощь союзникам. Ускоряйте команду для продолжения атаки.',
     [6620,2065,hard&&3222,dive&&3190,3504,6616,6621,3107]),
    tactics('Лечение и щиты','Играйте рядом с командой и распределяйте защиту между несколькими союзниками.',
     [6617,hard?3222:3107,(dive||armor)&&3190,3107,6621,3504,6616,3190]))
 }
 if(support&&(kind('assassin marksup crit gun hit wind fight duel'))){
   const ranged=kind('crit gun hit marksup')
   return pair('Поддержка',
    tactics('Поиск целей','Проверяйте кусты на тотемы и заходите с фланга, когда противник отделился от команды.',
     [3179,3142,shield&&6695,hard&&3814,anti&&3033,heavy&&6694,adGuard,3814]),
    tactics('Безопасная игра','Сохраняйте дистанцию до опасных умений и используйте щит от заклинаний перед разменом.',
     [ranged?6676:6692,3814,magic&&3156,anti&&3033,heavy&&6694,ranged?3094:3179,3026,3142]))
 }
 if(support){
   const immobilizes=/[cCk]/.test(C[me].flags)
   return pair('Поддержка',
    tactics('Давление','Постоянно задевайте врагов умениями, чтобы поддерживать горение и мешать им подходить.',
     [6653,3116,apHeal,heavy&&3137,apGuard,4629,4645]),
    tactics('Помощь команде','Помогите союзникам сблизиться или отойти. Берегите групповой щит до ответной атаки.',
     [immobilizes?4005:2065,3190,hard&&3222,apHeal,2065,3107,2524,apGuard]))
 }
 if(base.tank){
   const wave=magic||ad<45?6664:3068
   const opener=type==='aptank'||type==='jug'?first:wave
   return pair('Танк',
    tactics('Врыв','Сократите дистанцию и удерживайте противников рядом, чтобы союзники успели нанести урон.',
     [opener,magic?3050:3742,armorHeal,guard,magic?4401:3143,6665,3050,2502,3083]),
    tactics('Стойкость','Принимайте первый удар на себя. Затягивайте бой, пока союзники атакуют из-за вашей спины.',
     [type==='jug'||type==='aptank'?first:3084,guard,armorHeal,armor?2502:magicGuard,3083,6665,magic?4401:3143,wave,2525]))
 }
 if(type==='apfight'){
   return pair('Боец',
    tactics('Дуэли','Держите соперника в радиусе умений и наращивайте урон в долгом размене.',
     [first,first===4633?3115:4633,heavy&&8010,apHeal,4629,apGuard,6653,3089,3116]),
    tactics('Командный бой','Врывайтесь к нескольким врагам, замедляйте их и пережидайте ответный урон.',
     [has('Gwen Shyvana')?first:3152,apGuard,3116,apHeal,heavy&&8010,6653,4633,4629,3089]))
 }
 if(kind('fight duel wind')||has('Belveth MasterYi Gangplank')){
   const wind=type==='wind'
   const basic=has('Irelia Warwick Jax Trundle Viego Belveth MasterYi Fiora XinZhao Tryndamere Yasuo Yone')
   const duel=basic?3153:has('Camille Darius Gnar Yorick')?3078:first
   const defense=magic?3156:6333
   const skirmish=has('Belveth MasterYi')?3124:wind?6673:has('Fiora Camille Trundle')?3074:duel===6692?3161:6692
   if(me==='Gangplank')return pair('Боец',
    tactics('Взрывной урон','Чередуйте выстрелы с взрывами бочек, чтобы быстро добить уязвимую цель.',
     [3508,6676,3031,arPen,adGuard,3142,3072,3026]),
    tactics('Живучесть','Разменивайтесь усиленными атаками и выдерживайте ответный урон в ближнем бою.',
     [3078,6610,defense,anti&&6609,heavy&&3071,3053,3161,3026,3074]))
   return pair('Боец',
    tactics('Дуэли','Давите на боковой линии. Вступайте в размен один на один после ключевого умения врага.',
     [duel,skirmish,wind&&3031,heavy&&3071,anti&&6609,defense,basic&&hard&&3091,6610,3161,3072,3026]),
    tactics('Командный бой','Входите вместе с командой и выдерживайте ответный урон, пока союзники бьют вашу цель.',
     [wind?6673:basic?first:6610,wind?3031:has('Belveth MasterYi')?3091:3071,defense,anti&&6609,hard&&3053,crit&&3143,6610,3053,3161,3026,3153,2502]))
 }
 if(kind('crit hit gun marksup')){
   if(type==='hit')return pair('Стрелок',
    tactics('Натиск','Сохраняйте серию атак по ближайшей цели, чтобы чаще срабатывали эффекты при попадании.',
     [me==='Kaisa'?3087:6672,3124,heavy&&3153,cleanse,anti&&3033,3302,me==='Kaisa'&&3115,3153,adGuard,3091,3072]),
    tactics('Кайт','Стреляйте на отходе. Замедление от последовательных атак поможет держать дистанцию.',
     [3153,magic||hard?3091:3046,cleanse,anti&&3033,3124,adGuard,3302,3091,3026,3072]))
   if(type==='gun')return pair('Стрелок',
    tactics('Размены','Бейте между применениями умений, затем отходите до следующей комбинации.',
     [first,me==='Smolder'?6676:3004,cleanse,anti&&3033,me==='Ezreal'?6694:3036,me==='Ezreal'?6692:3031,adGuard,3072,3026,3153]),
    tactics('Живучесть','Сохраняйте здоровье в затяжных стычках и продолжайте наносить урон умениями.',
     [first,me==='Smolder'?3161:3072,cleanse,magic?3156:3026,anti&&3033,me==='Smolder'?3072:3004,heavy&&3036,3161,3072,6694,3153]))
   const caster=has('Sivir Xayah Lucian')
   const kite=has('Jhin Caitlyn Quinn')?3094:caster?6675:3046
   return pair('Стрелок',
    tactics('Раннее давление','Ищите короткие размены и добивайте раненых врагов, пока они не собрали защиту.',
     [6676,has('Samira Nilah Draven')?3072:has('Jhin Caitlyn Quinn')?3095:3094,cleanse,anti&&3033,3031,arPen,adGuard,3072,3026,3156,3142]),
    tactics('Долгий бой','Держите дистанцию и атакуйте ближайшую безопасную цель на протяжении всей драки.',
     [caster?3508:has('Jhin Draven Samira Nilah')?3072:3032,kite,cleanse,anti&&3033,3031,heavy&&3036,adGuard,arPen,3072,3026,3156]))
 }
 if(type==='assassin'){
   return pair('Убийца',
    tactics('Охота','Быстро меняйте линию и заходите к изолированным целям с фланга.',
     [3142,6697,shield&&6695,anti&&3033,6694,magic?3156:6698,3814,3026,3179]),
    tactics('Выход из боя','Проведите короткую комбинацию под щитом и отойдите до следующего размена.',
     [6692,3814,shield&&6695,anti&&3033,magic&&3156,6694,armor?6333:3026,6333,6698,3142]))
 }
 if(type==='burst'&&!has('Kennen Vladimir')){
   const core=me==='Kassadin'?3003:first
   return pair('Убийца',
    tactics('Быстрый урон','Дождитесь, пока цель потратит защиту, и нанесите максимум урона за один заход.',
     [core,4646,apHeal,apPen,4645,3089,3135,apGuard,4629]),
    tactics('Повторный вход','Сохраните защитный эффект для ответа врага. После перезарядки умений атакуйте снова.',
     [core,apGuard,apHeal,apPen,4629,3089,3135,4633,4645,3152]))
 }
 const mana=C[me].mana
 const fixed=has('Kayle Azir Teemo')?3115:has('Ryze Anivia Cassiopeia')?3003:null
 return pair('Маг',
  tactics('Комбинация','Ловите уязвимую цель и используйте умения подряд, пока она не вышла из зоны поражения.',
   [fixed||(mana?6655:3152),4646,apHeal,apPen,4645,3089,3135,apGuard,4629]),
  tactics('Затяжной бой','Задевайте несколько целей и повторяйте атаки, чтобы поддерживать горение в долгой драке.',
   [fixed||(mana?2503:6653),mana?6653:4633,apHeal,apPen,dive&&apGuard,3116,4629,3089,3135,apGuard,4645]))
}

function buildOptions(me,role,foes){
 const base=plan(me,role,foes)
 const {group,left,right}=stylePair(me,role,base)
 const quest=base.ids.find(id=>questRewards.includes(id))
 const boots=base.ids.find(id=>footwear.includes(id))
 function styled(choice,key){
   const ids=[]
   function buy(id){
     if(!id||ids.length>=base.ids.length||!compatible(id,ids))return
     if(critItems.includes(id)&&ids.filter(x=>critItems.includes(x)).length>=4)return
     ids.push(id)
   }
   const [first,second,...rest]=choice.build
   const shoes=me==='Sylas'&&key==='sustain'
     ? base.t.armor?3047:base.t.magic||base.t.hard?3111:3158
     : boots
   const priorities=[quest,first,shoes,second,...rest,...base.ids.filter(id=>!footwear.includes(id))]
   priorities.forEach(buy)
   // Auto may already favor this style. Keep its opening and counters, and
   // use the next compatible option for one flexible slot if the sets match.
   if(ids.length===base.ids.length && ids.every(id=>base.ids.includes(id))){
     const counters=[3033,3075,3165,6609,3139,6695,3222]
     const opening=quest?boots?4:3:3
     for(let i=ids.length-1;i>=opening;i--){
       if(counters.includes(ids[i]))continue
       const previous=ids.splice(i,1)[0]
       for(const id of rest)if(!base.ids.includes(id))buy(id)
       if(ids.length===base.ids.length)break
       ids.splice(i,0,previous)
     }
   }
   return {...base,ids,group,key,name:choice.name,action:choice.action}
 }
 return [
   {...base,group,key:'auto',name:'Авто',action:'Сборка учитывает обычный стиль чемпиона и главные угрозы в этом матче.'},
   styled(left,'attack'),styled(right,'sustain')
 ]
}

// Prices stop at the second main purchase. Include any boots and quest cost
// already paid by that point, and never charge twice for a component.
function opening(option){
 const core=primaryItems(option.ids).slice(0,2)
 const end=option.ids.indexOf(core[1])
 const cost=option.ids.slice(0,end+1).reduce((sum,id)=>sum+I[id].price,0)
 const first=I[core[0]]
 const tear=core.find(id=>id===3003||id===3004)
 const part=tear?I[tear].parts[0]:first.parts[{6676:1,6653:1,6657:1,4005:1,3072:2}[core[0]]||0]
 return {core,cost,part}
}
