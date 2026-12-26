// Fixed level and item pool make the comparison reproducible for patch 26.24.
const defensivePool = [
  3068,6664,3143,3075,3110,2502,3065,4401,2504,3109,3107,
  3190,3050,3742,6665,3083,2525,3084,6662,2524,3748
]

function compareDefense(me, build, budget, keepCore=false){
  const [baseHP, baseArmor, baseMR] = C[me].base18
  const p = build.t.ad / 100
  // Gift of the Drowned Ones converts bonus health to AD, even on the quest item.
  const healthFactor = me==='Pyke' ? 0 : 1
  function effectiveHealth(hp, armor, mr){
    return hp / (p * 100 / (100 + armor) + (1 - p) * 100 / (100 + mr))
  }
  function evaluate(ids){
    let hp=baseHP, armor=baseArmor, mr=baseMR, cost=0
    for(const id of ids){
      const item=I[id]
      const [health, physical, magic]=item.defense
      hp+=health*healthFactor
      armor+=physical
      mr+=magic
      cost+=item.price
    }
    return {ids, cost, hp, armor, mr, ehp:effectiveHealth(hp,armor,mr)}
  }

  // Buy in the recommended order, without skipping ahead to cheaper items.
  let spent=0
  const prefix=[]
  for(const id of build.ids){
    if(spent + I[id].price > budget)break
    prefix.push(id)
    spent+=I[id].price
  }
  const stock=evaluate(prefix)
  let best=stock, examined=0
  // Keep the quest item for supports. Neither build may exceed its inventory.
  const quest=[3869,3870,3871,3876,3877].includes(prefix[0]) ? prefix[0] : null
  const chosen=quest ? [quest] : []
  const boots=[3006,3009,3020,3047,3111,3158]
  const originalBoot=prefix.find(id=>boots.includes(id))
  const first=prefix.find(id=>id!==quest && !boots.includes(id))
  if(keepCore && first)chosen.push(first)
  const pool=defensivePool.filter(id=>shop.has(id))
  function search(start, cost, hp, armor, mr){
    examined++
    const ehp=effectiveHealth(hp,armor,mr)
    if(ehp>best.ehp+1e-8 || (Math.abs(ehp-best.ehp)<1e-8 && cost<best.cost)){
      best={ids:chosen.slice(),cost,hp,armor,mr,ehp}
    }
    if(chosen.length===build.ids.length)return
    for(let i=start;i<pool.length;i++){
      const id=pool[i], item=I[id], total=cost+item.price
      if(total>stock.cost || !compatible(id,chosen))continue
      const [health,physical,magic]=item.defense
      chosen.push(id)
      search(i+1,total,hp+health*healthFactor,armor+physical,mr+magic)
      chosen.pop()
    }
  }
  // Yuumi's main plan uses all slots for items without boots.
  if(me==='Yuumi' || (keepCore && !originalBoot)){
    const start=evaluate(chosen)
    search(0,start.cost,start.hp,start.armor,start.mr)
  }else for(const boot of keepCore ? [originalBoot] : [3047,3111]){
    if(!compatible(boot,chosen))continue
    chosen.push(boot)
    const start=evaluate(chosen)
    if(start.cost<=stock.cost)search(0,start.cost,start.hp,start.armor,start.mr)
    chosen.pop()
  }
  const gain=100*(best.ehp/stock.ehp-1)
  return {stock,best,examined,gain,extraHP:best.hp-baseHP}
}
