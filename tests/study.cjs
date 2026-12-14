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
  // Put shared checks in the same closure as the app, with access to the active subject.
  const checks = [validateContent, checkMethods, completeLessons].join('\n')
  vm.runInNewContext(source.replace(/\}\)\(\);\s*$/, ()=>'\n'+checks+'\n;('+test.toString()+')()\n})();'),context)
}
function validateContent() {
  assert.equal(byMethod.size,methods.length)
  assert.equal(Lab.catalog.size,lessons.length)
  assert.equal(Lab.catalog,course.labs)
  act('labs')
  assert.ok(root.innerHTML.includes(course.labImage))
  for(const [i,m] of modules.entries())assert.ok(ls(i).length,m[0])
  for(const [i,l] of lessons.entries()){
    assert.equal(l.id,i)
    assert.ok(modules[l.m] && methodsOf(i).length && qs(i).length,l.title)
    const lab=Lab.catalog.get(i)
    assert.ok(lab,l.title)
    for(let v=0;v<Math.max(1,lab.choices.length);v++){
      const frames=lab.build(v,0,65)
      assert.ok(frames.length>1,lab.title)
      for(const f of frames){
        assert.ok(f.label&&f.note&&f.visual,lab.title)
        assert.doesNotMatch(JSON.stringify(f),/NaN|undefined|Infinity/,lab.title)
      }
    }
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
    assert.equal(q.l,byMethod.get(q.method).lesson,q.title)
    assert.ok(!seen.has(q.title),q.title)
    seen.add(q.title)
    if(q.sequence!==undefined){
      assert.equal(lessons[q.l].lab,'pages')
      assert.ok(q.title.includes(sequences[q.sequence].join('、')),q.title)
    }
    if(q.format)assert.equal(q.format,'hex')
    if(q.demo!==undefined)assert.ok(Lab.catalog.get(q.l).choices[q.demo],q.title)
    if(q.opts){
      assert.ok(q.opts.length>=2 && q.opts.length<=4 && q.opts.includes(q.answer),q.title)
      assert.equal(q.opts.length,new Set(q.opts).size,q.title)
      for(const choice of q.opts)assert.equal(compare(q,choice),choice===q.answer,q.title)
    }
    assert.ok(compare(q,q.answer),q.title)
    assert.ok(!compare(q,'无效输入'),q.title)
  }
}
run(function validateOS() {
  assert.equal(course.id,'database')
  act('subject:os')
  assert.equal(course.id,'os')
  assert.equal(course.key,'learningSpeed:os-study-v1')
  assert.ok(bank.length>=82)
  validateContent()
  assert.ok(root.innerHTML.includes('images/lab.png'))
  restore('OS1.0-21|21|0,2,1,0|81,1,1,1',true)
  assert.ok(db.done.includes(21) && wrong(bank[81]) && miss(bank[0]))
  assert.equal(bank[81].answer,'ADBEC')
  assert.ok(compare(bank[61],'0xCEBC'))
  assert.ok(compare(bank[63],'0.0061%'))
  assert.deepEqual([0,1,2].map(a=>simulate(a,0).at(-1).faults),[7,9,10])
  assert.deepEqual([0,2].map(a=>simulate(a,1).at(-1).faults),[3,5])
  assert.deepEqual([1,2].map(a=>simulate(a,2).at(-1).faults),[6,7])
  assert.equal(simulate(0,0)[4].frame.join(','),'4,3,1')
  const last=(id,v)=>Lab.catalog.get(id).build(v,0,65).at(-1)
  for(const [v,t] of [190,180,260].entries())assert.ok(last(4,v).note.includes(t+' ms'))
  for(const [v,t] of [85,45,104,40].entries())assert.ok(last(21,v).note.includes('共 '+t+' ms'))
  for(const [v,t] of ['13.40','7.00','9.20','12.00'].entries())assert.ok(last(5,v).visual.includes(t))
  assert.match(last(9,0).label,/死锁/)
  assert.match(last(9,1).label,/完成/)
  assert.match(last(11,0).label,/失败/)
  assert.match(last(11,1).note,/420 K/)
  assert.match(last(14,3).note,/0CEBC/)
  assert.match(last(15,0).note,/401\.2/)
  for(const [v,page] of [0,2,1].entries())assert.equal(last(16,v).label,'淘汰页 '+page)
  act('labs')
  act('watch:21')
  act('quick')
  assert.equal(session.a.length,3)
  assert.equal(session.a[0].id,81)
  act('exit')
  act('home')
  act('single:71')
  act('ref')
  assert.equal(seq,1)
  act('resume')
  act('exit')
  checkMethods()
  act('home')
  act('single:0')
  act('answer:0')
  assert.ok(wrong(bank[0]))
  act('wrong')
  assert.ok(root.innerHTML.includes(bank[0].title))
  act('single:0')
  act('answer:1')
  assert.ok(!wrong(bank[0])&&miss(bank[0]))
  completeLessons()
})
function checkMethods() {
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
}
function completeLessons() {
  for(const l of lessons) {
    act('lesson:'+l.id)
    assert.ok(root.innerHTML.includes('这类题怎么做'))
    act('related')
    assert.deepEqual(session.a,qs(l.id))
    for(const q of session.a) {
      respond(q.answer)
      assert.ok(session.answers[session.pos].ok && root.innerHTML.includes('复盘解法'),q.title)
      act('next')
    }
  }
  assert.ok(bank.every(done))
  assert.equal(bank.filter(wrong).length,0)
  console.log(course.id,modules.length,'modules,',lessons.length,'lessons,',methods.length,'methods,',bank.length,'questions')
}
run(function reload() {
  assert.equal(course.id,'os')
  act('subject:os')
  assert.equal(db.done.length,lessons.length)
  assert.equal(bank.filter(done).length,bank.length)
  assert.ok(miss(bank[0]) && !wrong(bank[0]))
})
run(function validateDatabase() {
  act('subject:os')
  const osProgress=code(),osQuestion=bank[0]
  assert.match(osProgress,/^OS1\./)
  act('subject:database')
  assert.equal(course.id,'database')
  assert.notEqual(bank[0].title,osQuestion.title)
  assert.equal(code(),'DB1.|0')
  assert.ok(modules.length>=5 && lessons.length>=12 && methods.length>=20 && bank.length>=60)
  validateContent()
  const last=(id,v)=>Lab.catalog.get(id).build(v).at(-1)
  assert.match(last(8,0).visual,/ACDEG/)
  for(const key of ['ABDF','BCDF','BDEF'])assert.ok(last(8,1).visual.includes(key))
  for(const [v,expected] of [['C→A','CG→D','CD→B'],['B→C','B→E','C→B','AB→D','E→F']].entries()){
    assert.deepEqual(last(9,v).visual.match(/[A-Z]+→[A-Z]+/g)?.sort(),expected.sort())
  }
  for(const [v,level] of ['3NF','1NF','2NF','BCNF'].entries())assert.ok(last(10,v).label.endsWith(level))
  assert.match(last(11,0).visual,/3 行/)
  assert.match(last(11,1).visual,/5 行/)
  checkMethods()

  act('home')
  act('single:0')
  act('answer:0')
  assert.ok(wrong(bank[0]))
  act('wrong')
  assert.ok(root.innerHTML.includes(bank[0].title))
  const failed=code()
  assert.match(failed,/^DB1\./)
  act('subject:os')
  assert.equal(view,'wrong')
  assert.equal(bank[0],osQuestion)
  assert.equal(code(),osProgress)
  assert.ok(!wrong(bank[0]) && miss(bank[0]))
  // Both payloads use only IDs present in both subjects. Only the prefix should reject them.
  restore(failed,true)
  assert.equal(code(),osProgress)
  act('subject:database')
  restore('OS1.0|0|0,1,0,0',true)
  assert.equal(code(),failed)
  assert.ok(wrong(bank[0]))
  act('watch:0')
  act('quick')
  assert.equal(session.a[0].id,0)
  act('answer:2')
  assert.ok(!wrong(bank[0]) && miss(bank[0]))
  act('wrong')
  act('wf:1')
  assert.ok(root.innerHTML.includes(bank[0].title))
  act('progress')
  $('#transfer').value=failed
  act('restore')
  assert.equal(code(),failed)
  assert.ok(wrong(bank[0]))
  completeLessons()
  const completed=code()
  act('progress')
  restore(failed)
  assert.equal(code(),failed)
  restore(completed)
  assert.equal(code(),completed)
  assert.ok(!wrong(bank[0]) && miss(bank[0]))
  act('subject:os')
  assert.equal(code(),osProgress)
  act('subject:database')
  assert.equal(code(),completed)
})
run(function reloadDatabase() {
  assert.equal(course.id,'database')
  assert.equal(db.done.length,lessons.length)
  assert.ok(bank.every(done))
  assert.ok(!wrong(bank[0]) && miss(bank[0]))
  act('subject:os')
  assert.equal(db.done.length,lessons.length)
  assert.ok(bank.every(done))
  console.log('Progress, corrections, subject isolation and all study flows passed')
})
