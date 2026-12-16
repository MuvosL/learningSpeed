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
  assert.equal(bank.filter(course.activities.diskQuiz.questions).length,9)
  for(const [v,t] of [202,504,226,280].entries()){
    assert.equal(DiskQuiz.distance(DiskQuiz.path(v)),t)
    assert.ok(last(22,v).note.includes(t+' 个柱面'))
    if(v<3)assert.equal(DiskQuiz.path(v).join('-'),bank[127+2*v].answer)
  }
  assert.match(last(21,4).note,/共 24 ms/)
  assert.match(last(21,5).note,/共 12 ms/)
  assert.match(last(23,1).note,/140/)
  assert.match(last(23,2).note,/第 10 行第 0 列/)
  assert.ok(Library.match(Library.terms('操作系统 增补版 交叉存放')).some(f=>f.type==='DOCX'))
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
    const lastRead=db.last
    act('ref')
    assert.equal(db.last,lastRead)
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
    assert.ok(root.innerHTML.includes(plan.leads[l.id]))
    assert.doesNotMatch(root.innerHTML,/data-do="(drill:|related|quick|library)|download=|原卷|原题|第[一二三四五六七八九十 0-9]+题|模拟 [AB] 卷|讲义|课件|截图|(?:填空|分区|调度|虚存|选择) \d+ ·|(?:填空|分区|调度|虚存|选择) \d+，/)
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
})
run(function validateNetwork() {
  const previous=new Map()
  for(const id of ['database','os']){
    act('subject:'+id)
    previous.set(id,code())
  }
  act('search')
  term='计算机网络 183.80.72.48'
  const results=matches()
  assert.match(results,/download="2026计算机网络\.pdf"/)
  assert.ok(results.includes('data-do="subject:network"'))
  assert.ok(results.includes('data-do="hit:network:lesson:2"'))
  for(const [query,number] of [['计网 第11题',11],['第九题',9],['RIP',8],['TCP',10],['子网划分',3]]){
    term=query
    assert.ok(matches().includes('data-do="hit:network:paper:'+number+'"'),query)
  }
  act('subject:network')
  assert.equal(course.key,'learningSpeed:network-study-v1')
  assert.equal(code(),'CN1.|0')
  assert.ok(modules.length>=6 && lessons.length>=11 && methods.length>=19 && bank.length>=57)
  act('library:course')
  assert.match(root.innerHTML,/download="2026计算机网络\.pdf"/)
  assert.doesNotMatch(root.innerHTML,/data-do="subject:database"/)
  validateContent()
  const last=(id,v=0)=>Lab.catalog.get(id).build(v).at(-1)
  for(const [v,t] of ['100.005 s','5.001 ms'].entries())assert.ok(last(0,v).visual.includes(t))
  assert.match(last(1).visual,/D→5.*A→2.*C→4/s)
  assert.match(last(1,1).visual,/D→4.*A→1.*C→3/s)
  for(const v of [0,1])assert.ok(last(2,v).visual.includes('183.80.64.0/18'))
  assert.match(last(3).visual,/255\.255\.255\.224.*192\.168\.1\.62/)
  assert.match(last(4).visual,/\.0\/27.*\.32\/27.*\.64\/28.*\.80\/28.*\.95.*160/s)
  assert.match(last(5).label,/②.*④.*不行/)
  assert.match(last(5,1).label,/④.*可以/)
  assert.match(last(5,2).label,/只有.*②/)
  for(const [v,hop] of ['10.0.1.2','10.0.2.1','202.99.1.1'].entries())assert.ok(last(6,v).note.includes(hop))
  assert.match(last(7).visual,/NET3.*7 · B.*NET4.*5 · B.*NET5.*4 · B/s)
  assert.match(last(8).note,/195\.123\.0\.33/)
  assert.match(last(8,1).note,/192\.168\.0\.3/)
  for(const v of [0,1])assert.match(last(9,v).label,/260/)
  const ipv6=['0110:0000:0000:0000:0000:0000:0001:0005','35ce:0:0:cd30:61ab::','2001:db8::1:0:0:1','2001:db8:0:a:1:2:3:4']
  for(const [v,address] of ipv6.entries())assert.ok(last(10,v).visual.includes(address))
  checkMethods()

  act('practice')
  act('single:0')
  respond('0')
  act('wrong')
  assert.ok(wrong(bank[0]) && root.innerHTML.includes(bank[0].title))
  const failed=code()
  assert.match(failed,/^CN1\./)
  // A failed question with the same numeric ID must stay in this course alone.
  for(const [id,progress] of previous){
    act('subject:'+id)
    assert.equal(code(),progress)
    restore(failed,true)
    assert.equal(code(),progress)
    assert.ok(!wrong(bank[0]))
    const foreign=course.prefix+'.0|0|0,1,0,0'
    act('subject:network')
    restore(foreign,true)
    assert.equal(code(),failed)
    assert.ok(wrong(bank[0]))
  }
  act('watch:0')
  act('quick')
  assert.equal(session.a[0],bank[0])
  act('ref')
  assert.equal(lid,0)
  act('resume')
  respond('100')
  assert.ok(!wrong(bank[0]) && miss(bank[0]))
  completeLessons()
  const completed=code()
  act('progress')
  restore(failed)
  assert.equal(code(),failed)
  restore(completed)
  assert.equal(code(),completed)
})
run(function reloadNetwork() {
  assert.equal(course.id,'network')
  for(const id of ['network','database','os']){
    act('subject:'+id)
    assert.equal(db.done.length,lessons.length)
    assert.ok(bank.every(done) && !bank.some(wrong) && miss(bank[0]),id)
  }
  console.log('Progress, corrections, subject isolation and all study flows passed')
})
run(function security(){
  act('subject:security')
  assert.equal(code(),'IS1.|3')
  restore('IS1.|0',true)
  assert.equal(code(),'IS1.|0')
  validateContent()
  assert.equal(bank.length,69)
  assert.equal(bank.filter(q=>q.multi).length,4)
  for(const q of bank.filter(q=>q.multi)){
    assert.equal(q.multi.length,4)
    assert.ok(compare(q,[...q.answer].reverse().join('')))
    assert.ok(!compare(q,q.answer.slice(1)))
  }
  for(const [i,expected] of ['15,8,7,4,4','33,20,3,26,5','35,24,5,32,2','55,40,27,28,7'].entries()){
    assert.equal(SecurityLab.compute(0,i).map(x=>x[2]).join(','),expected)
  }
  assert.equal(SecurityLab.compute(1,0).map(x=>x[2]).join(','),'4,10,18,18')
  assert.equal(SecurityLab.compute(5,1).map(x=>x[2]).join(','),'33,20,7,31,4')
  assert.equal(SecurityLab.round('11001010').map(x=>x[1]).join(','),'10001011,1000 ｜ 1011,110111,011101,0011,0110,1011,1110,11001010')
  assert.equal(Library.match(Library.terms('信息安全概论 RSA')).length,2)
  checkMethods()
  completeLessons()
})

run(()=>{
  for(const [id,c] of courses){
    act('subject:'+id)
    act('home')
    assert.equal(c.topics.flatMap(t=>t.questions).length,c.bank.length)
    for(const [i,t] of c.topics.entries()){
      act('topic:'+i)
      assert.equal(topicIndex(),i)
      act('learn')
      act('topic:'+i)
      assert.ok(root.innerHTML.includes('data-do="lesson:'+t.points[0].id+'"'))
      act('topicGuide')
      assert.equal(guideModule,i)
      act('home')
      assert.ok(root.innerHTML.includes('data-do="drill:'+t.types[0].id+'"'))
    }
  }
  act('subject:os')
  act('topic:6')
  db.r={}
  act('drill:lru')
  const first=session.a[0]
  respond(first.answer)
  act('exit')
  act('drill:lru')
  assert.ok(!session.a.includes(first))
  act('exit')
  act('subject:network')
  act('subject:os')
  assert.equal(topicIndex(),6)
  console.log('Topic navigation and practice continuation passed')
})

run(()=>{
  assert.equal(view,'landing')
  assert.equal(route(),'#/')
  for(const id of courses.keys()){
    assert.ok(root.innerHTML.includes('href="#/'+id+'/learn"'))
    window.location={hash:'#/'+id+'/home'}
    loadRoute()
    assert.equal(course.id,id)
    assert.equal(view,'home')
    act('landing')
    assert.equal(view,'landing')
  }
  window.location.hash='#/os/read/2'
  loadRoute()
  assert.equal(view,'read')
  assert.equal(lid,2)
  console.log('Landing page, course links and lesson deep links passed')
})

run(()=>{
  for(const [id,c] of courses){
    act('subject:'+id)
    db.done=[]
    db.last=plan.path[0].id
    db.started=false
    delete db.chapter
    assert.equal(plan.path.length,c.lessons.length)
    assert.equal(new Set(plan.path).size,c.lessons.length)
    assert.equal(plan.leads.length,c.lessons.length)
    act('learn')
    assert.equal(topicIndex(),id==='security'?1:0)
    act('continue')
    for(const l of plan.path){
      assert.equal(view,'read')
      assert.equal(lid,l.id)
      act('advance')
      assert.ok(db.done.includes(l.id))
      if(view==='read'){
        act('learn')
        act('continue')
      }
    }
    assert.equal(view,'practice')
    db.done.shift()
    act('lesson:'+plan.path.at(-1).id)
    act('advance')
    assert.equal(lid,plan.path[0].id)
    assert.equal(view,'read')
  }
  console.log('Sequential learning, resume and skipped lessons passed')
})
