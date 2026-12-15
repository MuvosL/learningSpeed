// Publish only the assets referenced by the app and the public resource tree.
const fs = require('node:fs')
const path = require('node:path')
const { buildResources } = require('./resources.cjs')
const root = path.resolve(__dirname, '..')
if(process.argv.includes('--preview')) fs.mkdirSync(path.join(root,'.qa'),{recursive:true})
const out = process.argv.includes('--preview') ? fs.mkdtempSync(path.join(root,'.qa','preview-')) : path.join(root, '_site')
const vendor = path.join(root, 'vendor')
const read = name => fs.readFileSync(path.join(root, name), 'utf8')
const assets = new Set(['index.html','images/mark.svg','images/lab.png'])

for (const [,file] of read('index.html').matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)){
  if (!/^(?:(?:animations|courses|content|ui)\/(?:[a-z0-9-]+\/)*)?[a-z0-9-]+\.(?:css|js)$/.test(file)){
    throw Error('Unexpected public asset '+file)
  }
  if (file !== 'content/resources.js') assets.add(file)
}

// Package the embedded WebAssembly as a lazy worker source. No CDN, fetch or
// cross-origin Worker URL is needed, even when opening the built file directly.
const engine = read('node_modules/sql.js/dist/sql-wasm-inline.js') + '\n' + read('courses/database/worker.js')
fs.mkdirSync(vendor, {recursive:true})
fs.writeFileSync(path.join(vendor, 'sql-engine.js'), 'const sqlWorkerSource = '+JSON.stringify(engine)+'\n')
fs.copyFileSync(path.join(root,'node_modules/sql.js/LICENSE'),path.join(vendor,'sql-license.txt'))
assets.add('vendor/sql-engine.js')
assets.add('vendor/sql-license.txt')

if (!process.argv.includes('--preview') && fs.existsSync(out)){
  if (fs.lstatSync(out).isSymbolicLink() || fs.realpathSync(out) !== path.join(fs.realpathSync(root),'_site')){
    throw Error('Refusing to clean a linked output directory')
  }
  fs.rmSync(out, {recursive:true})
}
for (const file of assets){
  const destination=path.join(out,file)
  fs.mkdirSync(path.dirname(destination),{recursive:true})
  fs.copyFileSync(path.join(root,file),destination)
}
const resources=buildResources(root,out)
console.log(out,'Staged',assets.size,'static assets and',resources.length,'downloads')
