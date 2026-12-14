// 课程内的编号互相独立。每科的 register.js 在该科所有内容和演示之后加载。
const courses = new Map()
function registerCourse(course) {
  const {id, methods, bank, prefix} = course
  if (!/^[a-z][a-z0-9-]*$/.test(id) || courses.has(id) ||
      !/^[A-Z]+[0-9]+$/.test(prefix) || [...courses.values()].some(c=>c.prefix===prefix)) {
    throw new Error('科目标识或进度码前缀无效、重复 '+id)
  }
  const byMethod = new Map(methods.map(m => [m.id, m]))
  bank.sort((a,b)=>a.id-b.id)
  for (const q of bank) q.l = byMethod.get(q.method).lesson
  courses.set(id, {...course, byMethod, labs: Lab.collect(), key: 'learningSpeed:'+id+'-study-v1'})
}
