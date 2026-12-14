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
  const tricky={...expected[0],title:'<script>',description:'"quoted" & 普通文字'}
  const card=lib.cards([tricky],[])
  assert.ok(card.includes('download="题 #2 + 100%.PdF"'))
  assert.ok(card.includes('href="'+file.split('/').map(encodeURIComponent).join('/')+'"'))
  assert.ok(card.includes('&lt;script&gt;')&&!card.includes('<script>'))
  console.log('Resource discovery, filtering, index and', files.length, 'downloads passed')
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
