// Generate static tags so the site also works directly over file://.
const fs = require('node:fs')
const read = file => fs.readFileSync(file,'utf8').replaceAll('\r','')
const manifests = fs.readdirSync('courses')
  .filter(id => fs.existsSync('courses/'+id+'/manifest.json'))
  .map(id => ({...JSON.parse(read('courses/'+id+'/manifest.json')),id}))
  .sort((a,b)=>a.order-b.order || a.id.localeCompare(b.id))
const scripts=[], styles=[]
for(const {id,files,order} of manifests){
  if(!/^[a-z][a-z0-9-]*$/.test(id) || !Number.isInteger(order) ||
     files.at(-1)!=='register.js' || new Set(files).size!==files.length)
    throw Error('Invalid manifest: '+id)
  for(const file of files){
    const src='courses/'+id+'/'+file
    if(!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(css|js)$/.test(file)||!fs.statSync(src).isFile()) throw Error(src)
    if(file.endsWith('.css')) styles.push('<link rel="stylesheet" href="'+src+'">')
    else scripts.push('<script src="'+src+'"></script>')
  }
}
const original=read('index.html')
let html=original
for(const [name,tags] of Object.entries({styles,scripts})){
  const start='<!-- courses:'+name+' -->', end='<!-- /courses:'+name+' -->'
  const a=html.indexOf(start), b=html.indexOf(end)
  if(a<0 || b<a)throw Error('Missing markers: '+name)
  html=html.slice(0,a)+[start,...tags,end].join('\n')+html.slice(b+end.length)
}
if(html!==original){
  if(process.argv.includes('--check'))throw Error('Run npm run courses to refresh index.html')
  fs.writeFileSync('index.html',html)
}
