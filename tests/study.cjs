const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = path => fs.readFileSync(path, 'utf8')
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
const source = scripts.map(read).join('\n;\n')
const storage = new Map()
function run(test) {
  const nodes = {}
  const document = {
    querySelector(selector) {
      return nodes[selector] ??= {classList:{toggle(){}},focus(){},scrollIntoView(){}}
    },
    addEventListener(){}
  }
  const localStorage = {
    getItem:key=>storage.get(key),
    setItem:(key,value)=>storage.set(key,value)
  }
  const context = {document,localStorage,window:{scrollTo(){}},console,assert}
  assert.match(source, /\}\)\(\);\s*$/)
  vm.runInNewContext(source.replace(/\}\)\(\);\s*$/, ()=>'\n;('+test.toString()+')()\n})();'),context)
}
run(function validate() {
  assert.equal(byMethod.size,methods.length)
  assert.ok(bank.length>=82)
  for(const [i,l] of lessons.entries()){
    assert.equal(l.id,i)
    assert.ok(modules[l.m] && methodsOf(i).length && qs(i).length,l.title)
  }
  for(const m of methods){
    assert.match(m.id,/^[A-Za-z0-9_-]+$/)
    assert.ok(lessons[m.lesson] && practiceSet(m).length,m.id)
    assert.ok(m.steps.length && [m.title,m.cue,...m.steps,m.example,m.solution,m.check].every(x=>x?.trim()),m.id)
    if(m.table)for(const row of m.table)assert.equal(row.length,m.table[0].length,m.id)
  }
  const seen = new Set()
  for(const [i,q] of bank.entries()){
    assert.equal(i,q.id)
    assert.ok(q.src && q.title && q.why && q.answer && byMethod.has(q.method),q.title)
    assert.ok(!seen.has(q.title),q.title)
    seen.add(q.title)
    if(q.sequence!==undefined){
      assert.equal(lessons[q.l].lab,'pages')
      assert.ok(q.title.includes(sequences[q.sequence].join('、')),q.title)
    }
    if(q.format)assert.equal(q.format,'hex')
    if(q.opts){
      assert.ok(q.opts.length>=2 && q.opts.length<=4 && q.opts.includes(q.answer),q.title)
      assert.equal(q.opts.length,new Set(q.opts).size,q.title)
    }
    assert.ok(compare(q,q.answer),q.title)
    assert.ok(!compare(q,'无效输入'),q.title)
  }
  restore('OS1.0-21|21|0,2,1,0|81,1,1,1',true)
  assert.ok(db.done.includes(21) && wrong(bank[81]) && miss(bank[0]))
  assert.equal(bank[81].answer,'ADBEC')
  assert.ok(compare(bank[61],'0xCEBC'))
  assert.ok(compare(bank[63],'0.0061%'))
  assert.deepEqual([0,1,2].map(a=>simulate(a,0).at(-1).faults),[7,9,10])
  assert.deepEqual([0,2].map(a=>simulate(a,1).at(-1).faults),[3,5])
  assert.deepEqual([1,2].map(a=>simulate(a,2).at(-1).faults),[6,7])
  assert.equal(simulate(0,0)[4].frame.join(','),'4,3,1')
  act('single:71')
  act('ref')
  assert.equal(seq,1)
  act('resume')
  act('exit')
  act('guide')
  for(const m of methods){
    act('showMethod:'+m.id)
    assert.ok(root.innerHTML.includes(m.title))
    act('drill:'+m.id)
    assert.ok(session.a.every(q=>q.method===m.id))
    assert.ok(root.innerHTML.includes('解题提示'))
    act('ref')
    assert.equal(lid,m.lesson)
    act('resume')
    act('exit')
    assert.equal(view,'guide')
  }
  act('home')
  act('single:0')
  act('answer:0')
  assert.ok(wrong(bank[0]))
  act('wrong')
  assert.ok(root.innerHTML.includes(bank[0].title))
  act('single:0')
  act('answer:1')
  assert.ok(!wrong(bank[0])&&miss(bank[0]))
  for(const l of lessons) {
    act('lesson:'+l.id)
    assert.ok(root.innerHTML.includes('这类题怎么做'))
    act('related')
    for(const q of session.a) {
      respond(q.answer)
      assert.ok(session.answers[session.pos].ok && root.innerHTML.includes('复盘解法'),q.title)
      act('next')
    }
  }
  assert.ok(bank.every(done))
  console.log(modules.length,'modules,',lessons.length,'lessons,',methods.length,'methods,',bank.length,'questions')
})
run(function reload() {
  assert.equal(db.done.length,lessons.length)
  assert.equal(bank.filter(done).length,bank.length)
  assert.ok(miss(bank[0]) && !wrong(bank[0]))
  console.log('Progress, corrections and all study flows passed')
})
