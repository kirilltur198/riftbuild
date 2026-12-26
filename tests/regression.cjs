// Run from the repository root with Node.js. Uses the same embedded data as the site.
const fs=require('node:fs')
const assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
const [C,I]=html.match(/const C=(\{[^\n]+?\}), I=(\{[^\n]+?\});/).slice(1).map(JSON.parse)
const source=['logic','defense'].map(key=>{
  const js=fs.readFileSync('src/'+key+'.js','utf8')
  assert.ok(html.includes(js),key+' is stale in index.html')
  return js
}).join('\n')
const {plan,compareDefense,compatible,shop}=new Function('C','I',source+'\nreturn {plan,compareDefense,compatible,shop}')(C,I)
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
let builds=0,comparisons=0
for(const me of Object.keys(C))for(const role of 'TJMBS')for(const enemies of scenarios){
  const foes=enemies.map(k=>k===me?'Alistar':k)
  const build=plan(me,role,foes)
  const ids=build.ids
  builds++
  assert.equal(ids.length,role==='B'&&me!=='Yuumi'?7:6)
  assert.ok(ids.every((id,i)=>I[id] && compatible(id,ids.slice(0,i))))
  if(!build.tank)continue
  for(const cap of [10000,Infinity]){
    const {stock,best}=compareDefense(me,build,cap)
    assert.ok(best.cost<=stock.cost && stock.cost<=cap)
    assert.ok(Number.isFinite(best.ehp)&&best.ehp>=stock.ehp-1e-8)
    assert.ok(best.ids.length<=ids.length)
    assert.ok(best.ids.every((id,i)=>compatible(id,best.ids.slice(0,i))))
    if(role==='S')assert.ok(best.ids.includes(ids[0]))
    comparisons++
  }
}
console.log({builds,comparisons,leona:leona.ids,stock,best,gain})
