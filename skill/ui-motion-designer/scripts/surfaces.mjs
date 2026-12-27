// Design Studio · MIT
const cases={
 nav:'Switch unequal-width links. Header and labels stay stationary.',
 filter:'Toggle categories, confirm count and selected state.',
 shine:'Focus and hover once. Never sweep while idle.',
 save:'Toggle twice, confirm pressed state with reduced motion.',
 float:'Focus with keyboard and check touch targets without hover.',
 search:'Focus, type and clear. Keep the surrounding controls stationary.',
 theme:'Try opposite corners and keyboard activation. Cover the entire viewport.'
}
const [id,flag,input]=process.argv.slice(2)
const url='https://ggbond2424648901.github.io/design-studio/#lab/interactions/'
if(!id||id==='--help')console.log('node scripts/surfaces.mjs <id> [--time 100..950]\n'+Object.keys(cases).join(' | '))
else{
 if(!Object.hasOwn(cases,id))throw Error('Unknown interaction')
 const time=flag?Number(input):id==='theme'?580:320
 if((flag&&flag!=='--time')||!Number.isInteger(time)||time<100||time>950||time%10)throw Error('Use --time in 10 ms steps from 100 to 950')
 const tokens={'--ds-time':time+'ms'}
 if(id==='theme')Object.assign(tokens,{'--duration':time+'ms','--day':'96%'})
 else{
  Object.assign(tokens,{'--ds-gloss':.23,'--ds-blur':'14px'})
  if(['nav','filter','search'].includes(id))tokens['--ds-lens']='17%'
  if(['save','float','shine','search'].includes(id))tokens['--ds-rise']='3px'
 }
 console.log(JSON.stringify({id,author:'Design Studio',license:'MIT',reference:url+id,source:'https://github.com/GGBond2424648901/design-studio/tree/main/public/lab',tokens,verify:cases[id],fallback:'Disable motion and preserve selected state. Replace backdrop blur with solid fills.'},null,2))
}
