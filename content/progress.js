// Keep the portable progress format independent of UI and local navigation.
const ProgressCode = (() => {
  function encode(course,db){
    return course.prefix+'.'+[db.done.join('-'),db.last,...Object.entries(db.r).map(([i,r])=>[i,r.tries,r.count,+r.wrong].join(','))].join('|')
  }
  function decode(course,v){
    const {lessons,bank}=course
    const prefix=course.prefix+'.'
    if(!v.startsWith(prefix)||!/^[0-9,|-]+$/.test(v.slice(prefix.length)))return null
    let [a,b,...rows]=v.slice(prefix.length).split('|'),d=a?a.split('-').map(Number):[],r={}
    if(!/^[0-9]+$/.test(b)||!Number.isInteger(+b)||!lessons[+b]||d.some(i=>!lessons[i])||new Set(d).size!==d.length)return null
    for(let row of rows){
      let [i,t,n,w]=row.split(',').map(Number)
      if(!/^[0-9]+,[0-9]+,[0-9]+,[01]$/.test(row)||r[i]||!Number.isInteger(i)||!bank[i]||!Number.isSafeInteger(t)||t<1||!Number.isInteger(n)||n<0||n>t||![0,1].includes(w)||w>n||(!w&&n===t))return null
      r[i]={tries:t,count:n,wrong:!!w}
    }
    return {done:d,last:+b,r,started:true,topic:lessons[+b].m,lastMethod:null}
  }
  return {encode,decode}
})()
