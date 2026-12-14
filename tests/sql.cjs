const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const read = file => fs.readFileSync(file, 'utf8')
const sqlWorkerSource = read('node_modules/sql.js/dist/sql-wasm-inline.js') + '\n' + read('courses/database/worker.js')

// Run the same inlined WASM and entry point as the browser, without staging or a server.
const self = { location: { href: 'blob:test' } }
vm.runInNewContext(sqlWorkerSource, {
  self, performance, console, URL, setTimeout, clearTimeout, TextEncoder, TextDecoder, atob, btoa, importScripts() {}
})
let pending
class Worker {
  postMessage(data) {
    pending = new Promise(resolve => {
      self.postMessage = result => {
        this.onmessage({ data: result })
        resolve(result)
      }
      self.onmessage({ data })
    })
  }
  terminate() {}
}
const nodes = {}
const root = { querySelector: key => nodes[key] ??= { focus() {} } }
const ui = vm.runInNewContext(read('ui/icons.js') + '\n' + read('courses/database/sql.js') + '\n;SqlPractice', {
  sqlWorkerSource, Blob, URL, Worker, setTimeout, clearTimeout, document: { querySelector: () => root }
})

async function run(sql) {
  if (sql) nodes.textarea.value = sql
  await nodes['.sql-run'].onclick()
  return pending
}
async function test() {
  for (let i = 0; i < 5; i++) {
    ui.select(i)
    assert.match(ui.page(), /SQL 编辑器/)
    ui.mount()
    nodes['.sql-reset'].onclick()
    const start = await run()
    assert.ok(!start.error, start.error)
    assert.match(nodes['.sql-output'].innerHTML, /与样例不同/)
    nodes['.sql-use'].onclick()
    const answer = await run()
    assert.ok(!answer.error, answer.error)
    assert.match(nodes['.sql-output'].innerHTML, /与样例一致/)
  }
  assert.match((await run('SELECT bad_column FROM elective')).error, /no such column/)
  assert.match((await run('SELECT 1; SELECT 2')).error, /一条查询/)
  assert.ok((await run('DROP TABLE student')).error)
  assert.equal((await run('SELECT COUNT(*) FROM student')).rows[0][0], 5)
  const many = await run('SELECT * FROM elective a, elective b')
  assert.ok(many.clipped && many.rows.length === 50)
  await run("SELECT '<b>student</b>'")
  assert.match(nodes['.sql-output'].innerHTML, /&lt;b&gt;student/)
  ui.stop()
  console.log('All 5 SQL exercises, SQLite worker, errors and result limits passed')
}
test().catch(error => { console.error(error); process.exitCode = 1 })
