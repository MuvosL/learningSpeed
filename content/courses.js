// 课程内的编号互相独立。每科的 register.js 在该科所有内容和演示之后加载。
const courses = new Map()
function registerCourse(course) {
  const {id, methods, bank, prefix} = course
  if (!/^[a-z][a-z0-9-]*$/.test(id) || ['search','library'].includes(id) || courses.has(id) ||
      !/^[A-Z]+[0-9]+$/.test(prefix) || [...courses.values()].some(c=>c.prefix===prefix)) {
    throw new Error('科目标识或进度码前缀无效、重复 '+id)
  }
  const byMethod = new Map(methods.map(m => [m.id, m]))
  const topics=course.modules.map(()=>({points:[],types:[],questions:[]}))
  const invalid=message=>{throw Error(id+' / '+message)}
  for(const [i,l] of course.lessons.entries()){
    if(l.id!==i || !topics[l.m])invalid('lesson '+i)
    topics[l.m].points.push(l)
  }
  if(byMethod.size!==methods.length)invalid('duplicate method')
  for(const m of methods){
    if(!course.lessons[m.lesson])invalid('method '+m.id)
    m.items=[]
  }
  bank.sort((a,b)=>a.id-b.id)
  for(const [i,q] of bank.entries()){
    const method=byMethod.get(q.method)
    if(!method || q.id!==i)invalid('question '+q.id)
    q.l=method.lesson
    method.items.push(q)
    topics[course.lessons[q.l].m].questions.push(q)
  }
  for(const m of methods)if(m.items.length)topics[course.lessons[m.lesson].m].types.push(m)
  courses.set(id, {...course, topics, byMethod, labs: Lab.collect(), key: 'learningSpeed:'+id+'-study-v1'})
}
