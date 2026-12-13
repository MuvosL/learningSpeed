// Stage only the referenced scripts, styles and explicitly selected public illustrations.
const fs = require('node:fs')
const path = require('node:path')
const html = fs.readFileSync('index.html','utf8')
const files = ['index.html', 'images/lab.png']
for (const [,asset] of html.matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)){
  if(!/^(?:(?:animations|questions|content)\/)?[a-z0-9-]+\.(?:css|js)$/.test(asset)){
    throw new Error('Unexpected public asset '+asset)
  }
  files.push(asset)
}
for(const file of files){
  const destination=path.join('_site',file)
  fs.mkdirSync(path.dirname(destination),{recursive:true})
  fs.copyFileSync(file,destination)
}
console.log('Staged',files.length,'public files')
