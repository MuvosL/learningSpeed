const Dashboard = {
  home({course,db,index,learning,button,done,bar}) {
    const {modules,topics,activities}=course
    const {points,types,questions}=topics[index]
    const number=i=>String(i+1).padStart(2,'0')
    const directory=modules.map(([name],i)=>
      `<button data-do="topic:${i}" aria-pressed="${i===index}"><span>${number(i)}</span>${esc(name)}</button>`).join('')
    const row=(action,label,cta)=>button(action,
      `<span>${esc(label)}</span><i></i><span>${cta} →</span>`,'index-row')
    const extras=Object.entries(activities||{}).map(([key,a])=>button(key,a.name||a.title,'utility',a.icon)).join('')
    const current=types.find(t=>t.id===db.lastMethod && t.items.some(q=>!done(q))) ||
      types.find(t=>t.items.some(q=>!done(q))) || types[0]
    const completed=current?.items.filter(done).length
    const focus=current && !learning ? `<section class="resume">
      <div><small>${completed?'上次练到':'推荐练习'}</small><h2>${esc(current.title)}</h2>
      <small>已完成 ${completed} / ${current.items.length} 题</small>${bar(completed,current.items.length)}</div>
      ${button('drill:'+current.id,(completed===current.items.length?'重新':completed?'继续':'开始')+'练习 →','btn primary')}</section>`:''
    const rows=learning ? points.map(l=>row('lesson:'+l.id,l.title,db.done.includes(l.id)?'回顾':'学习')) :
      types.map(t=>row('drill:'+t.id,t.title,t.items.every(done)?'重新练习':t.items.some(done)?'继续练习':'开始练习'))
    return `<div class="desk">
      <aside><h2>专题目录</h2><div class="directory">${directory}</div>
        <div class="row">${button('random','随机练习','utility','shuffle')}${button('practice','全部题库','utility','layers')}</div>
      </aside>
      <section class="chapter">
        <small>专题 ${number(index)}　──</small><h1>${esc(modules[index][0])}</h1>
        <div class="row links">
          ${button(learning?'home':'learn',learning?'专题练习':'知识点','utility','book')}
          ${button('topicGuide','题型带练','utility','layers')}
          ${button('labs','互动演示','utility','play')}${extras}
        </div>
        ${focus}
        <div class="line"><h2>${learning?'知识点':'按题型练习'}</h2>
        ${learning?button('continue','继续学习 →','textbtn'):questions.length?button('practiceM:'+index,'专题题库 →','textbtn'):''}</div>
        ${rows.join('')||'<p>此专题暂无练习题</p>'}
      </section></div>`
  }
}
