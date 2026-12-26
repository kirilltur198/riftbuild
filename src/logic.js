const roles={T:'Верхняя линия',J:'Лес',M:'Средняя линия',B:'Нижняя линия',S:'Поддержка'}
const words=s=>s.split(' ')
function scan(foes){
  const has=flags=>foes.filter(k=>[...flags].some(f=>C[k].flags.includes(f)))
  const count=flags=>has(flags).length
  const ad=foes.reduce((n,k)=>n+C[k].ad,0)/5
  const heal=count('H')*3+count('h'),cc=count('c')+2*count('C'),hp=count('t')+count('b')*.6
  return {has,count,ad,cc,hp,heal,armor:ad>=66,magic:ad<=34,hard:cc>=4,auto:count('a')>=3,crit:count('r')>=2,dive:count('d')>=2,heavy:hp>=2.4,anti:heal>=3,shield:count('s')>=2,suppress:count('u')>0}
}
function plan(me,role,foes){
 let {type,core:[a,b],mana}=C[me]
 const t=scan(foes),{ad,cc,armor,magic,auto,crit,dive,hard,heavy,anti,shield,suppress,count}=t
 const is=s=>words(s).includes(me),kind=s=>words(s).includes(type),support=role==='S'
 if(!support && type==='guard') {type='tank';a=3068;b=6665}
 if(!support && is('Seraphine Karma')){type='mage';a=me==='Karma'?3118:2503;b=me==='Karma'?4645:3003}
 if(!support && type==='marksup'){type='crit';a=6676;b=3094}
 if(role==='J' && me==='Maokai'){a=6653;b=6665}
 if(role==='J' && me==='Poppy'){a=6610;b=3742}
 if(role==='T' && me==='Gragas'){a=6657;b=4629}
 if(support && me==='Lux'){a=4005;b=4628}
 if(support && me==='Karma'){a=4005;b=2065}
 if(support && is('Poppy Maokai Galio Amumu Malphite Shen Sejuani Zac Gragas')){type='guard';a=3190;b=2524}
 const ap=kind('mage burn burst apfight'),adc=kind('crit gun hit wind'),tank=kind('tank aptank jug guard'),ench=kind('enchanter utility')
 const purchases=[], limit=role==='B'&&me!=='Yuumi'?7:6
 function buy(id){
   if(!id||purchases.includes(id)||purchases.length>=limit)return
   for(const g of [[3071,3036,3033,6694,3302],[3156,6673,3053,3003,2525],[3068,6664],[3074,3748,6631,6698],[3078,3508,6662,2510,3100,3877],[3135,3137,8010],[3003,3004,3119]]){
     if(g.includes(id)&&purchases.some(n=>g.includes(n)))return
   }
   purchases.push(id)

 }
 let boots=ap?3020:adc?3006:3158
 if(is('Jhin Senna Bard Blitzcrank Singed'))boots=3009
 if(is('Ezreal Smolder Lucian Corki Nilah Samira'))boots=3158
 if(tank||kind('fight duel apfight')){
  boots=magic||hard&&!armor?3111:armor||auto||ad>=50?3047:3111
 }else if((magic&&cc>=2||cc>=6)&&!is('Yasuo Yone'))boots=3111
 else if(ad>=78||armor&&(auto||dive)&&!adc)boots=3047
 else if(count('o')>=3)boots=3009
 if(support){
   const quest=ench&&!is('Zilean')?3870:tank||is('Zilean')?3869:ap?3871:[3078,3508,6662].includes(a)?3869:3877
   buy(quest)
 }
 if(tank){
   const wave=magic||ad<45?6664:3068
   const ar=crit?3143:anti&&ad>=40?3075:auto&&mana?3110:2502
   const mr=is('DrMundo Zac Volibear Maokai Warwick Nasus Udyr TahmKench Shen')?3065:magic&&count('o')?4401:2504
   if(a===3068||a===6664||magic&&[3075,6662].includes(a))a=wave
   if(b===3068||b===6664)b=wave
   if(magic&&[6662,3110,2502,3742,3075].includes(b))b=mr
   if(armor&&b===3065)b=ar
   if(armor&&b===6665)b=ar
   if(b===3110&&!mana)b=ar===3110?3143:ar
   if(type==='guard'&&magic&&[3110,3109,3002].includes(b))b=3050
   if(me==='DrMundo'&&ad>=35&&ad<=65)b=3083
   buy(a);buy(boots)
   if(type==='guard'){
     buy(magic?2524:anti&&ad>=42?3075:crit?3143:b)
     buy(armor?3109:b);buy(magic?mr:armor?ar:2524)
     buy(armor?3002:3107);buy(3109);buy(3190);buy(3050)
   }else{
     if(magic)buy(mr)
     if(armor&&auto)buy(ar)
     buy(b)
     if(anti&&ad>=38)buy(3075)
     if(ad>=45)buy(ar)
     if(ad<=64)buy(mr)
     if(ad>=25&&ad<=75)buy(6665)
     if(magic){buy(4401);buy(2504);buy(3065)}
     if(armor){if(mana&&auto)buy(3110);buy(3143);buy(2502);buy(3742)}
     buy(6665);buy(3083);buy(2502);buy(3742);buy(2525)
   }
 }else if(ench){
   buy(a);if(me!=='Yuumi')buy(boots)
   if(cc>=3)buy(3222)
   if(dive||armor)buy(3190)
   buy(b);buy(3107)
   if(type==='utility'){buy(2524);buy(3190);buy(4628)}
   buy(6621);buy(3504);buy(2065);buy(6616)
 }else if(ap){
   if(heavy&&b===4645&&type==='mage')b=6653
   if(heavy&&a===6655&&type==='mage'&&b!==3003)a=2503
   buy(a);buy(boots)
   const urgent=dive||armor||magic||hard
   const protect=magic||hard&&!armor&&!dive?3102:3157
   if(urgent&&b===4645)buy(protect)
   if(!urgent||b!==4645)buy(b)
   if(anti)buy(3165)
   if(heavy&&kind('burn mage'))buy(6653)
   if(urgent)buy(protect)
   if(heavy)buy(type==='apfight'?8010:3135)
   if(type==='apfight'&&!heavy)buy(4633)
   if(!support)buy(3089)
   if(!urgent)buy(protect)
   buy(3135);buy(4645);buy(3089);buy(4629)
 }else if(adc||type==='marksup'){
   buy(a);buy(boots);buy(b)
   if(type==='hit'){
     if(magic||hard)buy(3091)
     if(heavy)buy(3153)
     if(anti)buy(me==="Belveth"?6609:3033)
     if(suppress)buy(3139)
     buy(3302)
     if(me==='Kaisa')buy(3115)
     buy(armor||dive?3026:magic?3156:6672)
     buy(3153);buy(3072);buy(3026);buy(3091)
   }else{
     if(anti)buy(type==='wind'||me==='Senna'?6609:3033)
     if(suppress)buy(3139)
     if(type==='wind'){
       buy(3031);buy(magic?3091:6333);buy(heavy?3036:3072)
     }else{
       if(heavy&&me!=="Ezreal")buy(3036)
       if(me!=='Ezreal')buy(3031)
       if(me==='Ezreal')buy(3161)
       if(dive||armor||magic)buy(magic?3156:3026)
       buy(me==='Ezreal'?6694:3036)
     }
     buy(magic?3156:armor?3026:3072);buy(3072);buy(3026);buy(6673);buy(3094)
   }
 }else if(type==='assassin'){
   if(support&&me!=='Pyke')a=3179
   buy(a);buy(boots)
   if(shield)buy(6695)
   buy(b);if(hard||magic)buy(3814)
   if(anti)buy(3033)
   buy(6694);buy(magic?3156:armor||dive?3026:3814);buy(3142);buy(3026);buy(3814);buy(6697)
 }else{
   buy(a);buy(boots)
   if(magic&&b===3053)b=3156
   if(heavy&&type==='duel')buy(3153)
   buy(b)
   if(armor||dive&&!magic)buy(6333)
   if(magic){buy(3156);if(ad<22)buy(is("Warwick Aatrox Olaf Trundle Briar Zaahen")?3065:2504)}
   if(anti)buy(6609)
   if(heavy)buy(3071)
   if(hard)buy(3053)
   if(crit)buy(3143)
   if(type==='duel'&&ad<=45)buy(3091)
   buy(3053);if(!magic)buy(6333);buy(3161);buy(6610);buy(3026)
 }
 if(purchases.length<limit){
   const late=tank?[6665,3083,2504,2502,3143,3065,3742,2525]:ench?[3107,6616,2065,6621,3190,3222,3504,6617]:ap?[3089,3135,3157,3102,4645,4629,6653,4633]:adc?[3026,3072,3139,3091,6672,3153,6333]:[3026,3814,3161,6610,6333,3072,6697]
   late.forEach(buy)
 }
 return {ids:purchases,t}
}
