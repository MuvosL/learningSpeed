const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const vm = require('node:vm')
const { buildResources } = require('../scripts/resources.cjs')

function readIndex(folder) {
  const script = fs.readFileSync(path.join(folder, 'content/resources.js'), 'utf8')
  return JSON.parse(vm.runInNewContext(script + '\nJSON.stringify(resourceFiles)'))
}

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'learningSpeed-resources-'))
try {
  const fixture = path.join(temp, 'fixture')
  const dest = path.join(temp, 'site')
  function write(name, content = 'ignore') {
    const file = path.join(fixture, name)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, content)
  }
  const nested = '2026/题 #2 + 100%.PdF'
  const file = 'resources/数据库/' + nested
  const extra = 'resources/高数/复习.docx'
  const meta = { title: '第二套题', description: '附解析', tags: ['期末'], keywords: ['范式'] }
  write(file, Buffer.from([1, 0, 2, 3]))
  write(extra, '示例')
  write('resources/数据库/catalog.json', JSON.stringify({ [nested]: meta }))
  for (const name of ['~$锁.docx', '.private/1.pdf', 'draft.tmp.pdf', 'file.html', 'test.js', 'unknown']) {
    write('resources/数据库/' + name)
  }
  write('resources/未分类.pdf')
  write('materials/1.pdf')
  // Linux CI covers links. Creating a symlink requires extra privileges on Windows.
  if (process.platform !== 'win32') {
    fs.symlinkSync(path.join(fixture, 'materials'), path.join(fixture, 'resources/数据库/link'))
    fs.symlinkSync(path.join(fixture, 'materials/1.pdf'), path.join(fixture, 'resources/数据库/link.pdf'))
  }

  const expected = [
    { subject: '数据库', path: file, name: path.basename(nested), type: 'PDF', bytes: 4, ...meta },
    { subject: '高数', path: extra, name: '复习.docx', type: 'DOCX', bytes: 6,
      title: '复习', description: '', tags: [], keywords: [] }
  ]
  assert.deepEqual(buildResources(fixture), expected)
  assert.deepEqual(readIndex(fixture), expected)
  assert.deepEqual(buildResources(fixture, dest), expected)
  assert.deepEqual(readIndex(dest), expected)
  assert.deepEqual(fs.readdirSync(path.join(dest, 'resources/数据库')), ['2026'])
  assert.deepEqual(fs.readFileSync(path.join(dest, file)), fs.readFileSync(path.join(fixture, file)))

  write('resources/数据库/catalog.json', JSON.stringify({ [nested]: { tags: 'SQL' } }))
  assert.throws(() => buildResources(fixture), /catalog.json/)

  // Check downloads in a fresh build, even when new files were added without regenerating locally.
  const project = path.resolve(__dirname, '..')
  const site = path.join(temp, 'actual')
  const files = buildResources(project, site)
  assert.deepEqual(readIndex(site), files)
  for (const entry of files) {
    const source = fs.readFileSync(path.join(project, entry.path))
    assert.equal(entry.bytes, source.length)
    assert.deepEqual(fs.readFileSync(path.join(site, entry.path)), source)
  }
  const lib=vm.runInNewContext(['ui/icons.js','ui/library.js'].map(file=>
    fs.readFileSync(path.join(project,file),'utf8')).join('\n')+'\n;Library',
    {window:{}, resourceFiles:files, courses:new Map()})
  const search=text=>lib.match(lib.terms(text))
  for(const name of ['数据库 候选码','车队','检索没有选修 C06 的学生姓名及所在班级']){
    const types=search(name).map(f=>f.type)
    assert.ok(types.includes('PDF')&&types.includes('DOCX'),name)
  }
  const network=files.find(f=>f.path==='resources/计算机网络/2026计算机网络.pdf')
  assert.ok(network,'Missing original network paper in staged downloads')
  assert.equal(network.subject,'计算机网络')
  assert.equal(network.type,'PDF')
  assert.equal(fs.readFileSync(path.join(site,network.path)).toString('ascii',0,5),'%PDF-')
  // A filename, a course alias, and clues from all eleven problems should find the same PDF.
  for(const query of [network.name,'计网 2026','传播时延 100kbit/s','最长前缀 192.168.3.10',
    '第三题 vlsm','NAT 195.123.0.34/30','183.80.72.48','主机 H 的子网掩码与默认网关',
    '第七题 192.168.9.128/26','rip NET6','D 发送帧给 A','TCP 确认号 260','第11题','IPv6 110::1:5']){
    assert.ok(search(query).includes(network),query)
  }
  const row=lib.cards([network],lib.terms('RIP'))
  assert.match(row,/class="excerpt"[^>]*>.*第八题/)
  const href='href="'+network.path.split('/').map(encodeURIComponent).join('/')+'"'
  for(const cls of ['file-symbol','download']){
    const anchor=row.match(new RegExp('<a [^>]*class="'+cls+'"[^>]*>\\s*<svg'))?.[0]
    assert.ok(anchor?.includes(href)&&anchor.includes('download="'+network.name+'"'),cls)
  }
  const tricky={...expected[0],title:'<script>',description:'"quoted" & 普通文字'}
  const card=lib.cards([tricky],[])
  assert.ok(card.includes('download="题 #2 + 100%.PdF"'))
  assert.ok(card.includes('href="'+file.split('/').map(encodeURIComponent).join('/')+'"'))
  assert.ok(card.includes('&lt;script&gt;')&&!card.includes('<script>'))
  console.log('Resource discovery, filtering, index and', files.length, 'downloads passed')
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
