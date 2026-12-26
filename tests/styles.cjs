// Run with node tests/styles.cjs from the repository root.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
const [C,I]=html.match(/const C=(\{[^\n]+?\}), I=(\{[^\n]+?\});/).slice(1).map(JSON.parse)
const src=['logic','styles'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')
const {plan,buildOptions,opening,compatible,footwear,questRewards,critItems}=
 new Function('C','I',src+'\nreturn {plan,buildOptions,opening,compatible,footwear,questRewards,critItems}')(C,I)
const teams=[
 'Aatrox Zed Jinx LeeSin Pyke','Ahri Lux Xerath Syndra Zoe','Gwen Diana Viktor Ziggs Brand',
 'Darius Zac Ornn Shen Soraka','Lulu Milio Sona Janna Karma','Yone Yasuo Caitlyn Ashe Tryndamere',
 'Aatrox LeeSin Syndra Jinx Thresh','Sejuani Malzahar Lissandra Warwick Amumu',
 'Kayn Kayle Yone Vayne Shaco','Soraka DrMundo Nami Vladimir Aatrox','Ekko Talon Naafiri Kled Rengar'
].map(s=>s.split(' '))
const classes=new Set()
let count=0
for(const me in C)for(const role of 'TJMBS'){
 const variants=[new Set(),new Set(),new Set()]
 for(const team of teams){
  const foes=team.map(k=>k===me?'Sion':k)
  const options=buildOptions(me,role,foes)
  const [auto,left,right]=options
  classes.add(auto.group)
  const msg=[me,role,...foes].join(' ')
  assert.deepEqual(options.map(x=>x.key),['auto','attack','sustain'])
  assert.deepEqual(auto.ids,plan(me,role,foes).ids)
  assert.equal(new Set(options.map(x=>x.name)).size,3,msg)
  assert.equal(new Set(options.map(x=>x.ids.join())).size,3,msg)
  assert.notDeepEqual(opening(left).core,opening(right).core,msg)
  assert.notDeepEqual(new Set(left.ids),new Set(right.ids),msg)
  for(const [index,option] of options.entries()){
   const {ids}=option
   variants[index].add(ids.join())
   assert.equal(ids.length,role==='B'&&me!=='Yuumi'?7:6,msg)
   assert.ok(ids.every((id,i)=>I[id]&&compatible(id,ids.slice(0,i))),msg)
   assert.equal(ids.filter(id=>footwear.includes(id)).length,me==='Yuumi'?0:1,msg)
   assert.equal(ids.filter(id=>questRewards.includes(id)).length,role==='S'?1:0,msg)
   if(role==='S')assert.equal(ids[0],auto.ids[0],msg)
   if(index){
    assert.ok(ids.filter(id=>critItems.includes(id)).length<=4,msg)
    assert.ok(ids.filter(id=>[3075,3033,6609,3165].includes(id)).length<=1,msg)
    if(!C[me].mana)assert.ok(!ids.some(id=>[6655,2503,6657,3003,3004,3110,3118].includes(id)),msg)
   }
   const {core,cost,part}=opening(option)
   assert.ok(part?.[0]&&part[1]>0&&core.some(id=>I[id].parts.includes(part)),msg)
   assert.equal(cost,ids.slice(0,ids.indexOf(core[1])+1).reduce((sum,id)=>sum+I[id].price,0),msg)
   count++
  }
 }
 assert.ok(variants.every(s=>s.size>1),me+' '+role)
}
assert.equal(classes.size,6)
const briar=buildOptions('Briar','J',teams[0])
assert.deepEqual(briar.slice(1).map(b=>opening(b).core),[[3153,6692],[6610,3073]])
assert.deepEqual(opening(buildOptions('Briar','J',teams[3])[1]).core,[3153,3071])
const sylas=buildOptions('Sylas','M',teams[0])
assert.deepEqual(sylas.slice(1).map(b=>opening(b).core),[[3152,3100],[2510,4633]])
assert.ok(sylas[2].ids.includes(3157))
assert.ok(buildOptions('Sylas','M',teams[1])[2].ids.includes(3065))
console.log({champions:Object.keys(C).length,classes:[...classes],builds:count})
