// Run from the repository root with Node.js. Uses the same embedded data as the site.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
const [C,I]=html.match(/const C=(\{[^\n]+?\}), I=(\{[^\n]+?\});/).slice(1).map(JSON.parse)
const source=['logic','styles'].map(key=>{
  const js=fs.readFileSync('src/'+key+'.js','utf8')
  assert.ok(html.includes(js),key+' is stale in index.html')
  return js
}).join('\n')
// Keep the audit calculator offline, outside the shipped app.
const audit=fs.readFileSync('src/defense.js','utf8')
assert.ok(!html.includes('compareDefense') && !html.includes('Сравнение защиты'))
const {plan,compareDefense,compatible,shop,roles}=new Function('C','I',source+'\n'+audit+'\nreturn {plan,compareDefense,compatible,shop,roles}')(C,I)
assert.deepEqual(new Set(Object.keys(I).map(Number)),shop)
assert.ok(!compatible(3002,[]) && !I[3002])
assert.ok(!compatible(6664,[3068]))
assert.ok(!compatible(3143,[3143]))
const physical=['Aatrox','Zed','Jinx','LeeSin','Pyke']
const mixed=['Aatrox','LeeSin','Syndra','Jinx','Thresh']
const magic=['Gwen','Diana','Viktor','Ziggs','Brand']
const scenarios=[physical,mixed,magic]
const leona=plan('Leona','S',physical)
assert.deepEqual(leona.ids,[3869,3190,3047,3075,3109,3050])
assert.ok(compareDefense('Leona',leona,10000).best.ids.includes(3869))
const expected=[
  [[4200,3900,7628.31],[9950,9800,13315.51],[12650,12650,16462.69]],
  [[4200,4200,6405.22],[9950,9900,11301.86],[12650,12600,13418.2]],
  [[6950,6950,9574.83],[6950,6950,9574.83],[13050,12750,15810.36]]
]
for(const [i,foes] of scenarios.entries()){
  const build=plan('Shen','T',foes)
  for(const [j,gold] of [7000,10000,15000].entries()){
    const {stock,best}=compareDefense('Shen',build,gold)
    assert.deepEqual([stock.cost,best.cost,+best.ehp.toFixed(2)],expected[i][j])
  }
}
const shen=plan('Shen','T',physical)
const {stock,best,gain}=compareDefense('Shen',shen,10000)
assert.equal(+stock.ehp.toFixed(2),11380.41)
assert.equal(+gain.toFixed(2),17)
assert.deepEqual(best.ids,[3047,3143,2502,3083])
// A nonbinding cost limit reaches all legal subsets from the 21-item pool.
const full={...shen,ids:[3083,6665,3748,3084,2504,3111]}
assert.equal(compareDefense('Shen',full,Infinity).examined,53472)
const bootIds=[3006,3009,3020,3047,3111,3158]
const questIds=[3869,3870,3871,3876,3877]
const isBoot=id=>bootIds.includes(id)
const core=ids=>ids.find(id=>!isBoot(id)&&!questIds.includes(id))
const budgets=[7000,10000,15000,Infinity]
const exportPath=process.argv[2]
const csv=[]
function row(fields){
  csv.push(fields.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';'))
}
if(exportPath)row(['Чемпион','Роль','Противники','Физический урон, %','Бюджет','Сохранить основу','Цена основной','Цена альтернативы','Эфф. здоровье основной','Эфф. здоровье альтернативы','Изменение, %','Основные покупки','Защитный набор'])
const decimal=x=>x.toFixed(2).replace('.',',')
const names=ids=>ids.map(id=>I[id].name).join(', ')
let builds=0,comparisons=0
assert.equal(Object.keys(C).length,173)
for(const me of Object.keys(C))for(const role of 'TJMBS')for(const enemies of scenarios){
  const foes=enemies.map(k=>k===me?'Alistar':k)
  const build=plan(me,role,foes)
  const ids=build.ids
  builds++
  assert.equal(ids.length,role==='B'&&me!=='Yuumi'?7:6)
  assert.ok(ids.every((id,i)=>I[id] && compatible(id,ids.slice(0,i))))
  for(const cap of budgets)for(const keepCore of [false,true]){
    const {stock,best,gain,examined}=compareDefense(me,build,cap,keepCore)
    assert.ok(examined>0, [me,role,cap,keepCore].join(' '))
    assert.ok(best.cost<=stock.cost && stock.cost<=cap)
    assert.ok(Number.isFinite(best.ehp)&&best.ehp>=stock.ehp-1e-8)
    assert.ok(best.ids.length<=ids.length)
    assert.ok(best.ids.every((id,i)=>compatible(id,best.ids.slice(0,i))))
    assert.equal(best.ids.filter(isBoot).length,me==='Yuumi'?0:1)
    if(role==='S')assert.ok(best.ids.includes(ids[0]))
    if(keepCore){
      assert.ok(best.ids.includes(core(stock.ids)))
      assert.equal(best.ids.find(isBoot),stock.ids.find(isBoot))
    }
    for(const choice of [stock,best]){
      const [hp,ar,mr]=C[me].base18
      const bonus=i=>choice.ids.reduce((sum,id)=>sum+I[id].defense[i],0)
      const health=hp+(me==='Pyke'?0:bonus(0))
      const weight=build.t.ad
      const expected=health/(weight/(100+ar+bonus(1))+(100-weight)/(100+mr+bonus(2)))
      assert.ok(Math.abs(choice.ehp-expected)<1e-6)
      assert.equal(choice.cost,choice.ids.reduce((sum,id)=>sum+I[id].price,0))
    }
    if(exportPath)row([C[me].name,roles[role],foes.map(k=>C[k].name).join(', '),decimal(build.t.ad),
      isFinite(cap)?cap:'Вся сборка',keepCore?'Да':'Нет',stock.cost,best.cost,
      decimal(stock.ehp),decimal(best.ehp),decimal(gain),names(stock.ids),names(best.ids)])
    comparisons++
  }
}
assert.equal(comparisons,20760)
if(exportPath)fs.writeFileSync(exportPath,'\uFEFF'+csv.join('\r\n')+'\r\n')
console.log({champions:Object.keys(C).length,builds,comparisons,leona:leona.ids,stock,best,gain})
