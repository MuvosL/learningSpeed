const Dashboard = {
  home({course,plan,next,db,index,learning,button,done,bar}) {
    const {modules,topics,activities}=course
    const {points,types,questions}=topics[index]
    const number=i=>String(i+1).padStart(2,'0')
    const directory=plan.order.map((i,pos)=>
      `<button data-do="topic:${i}" aria-pressed="${i===index}"><span>${number(pos)}</span>${esc(modules[i][0])}</button>`).join('')
    const row=(action,label,cta)=>button(action,
      `<span>${esc(label)}</span><i></i><span>${cta} →</span>`,'index-row')
    const chapter=number(plan.order.indexOf(index))
    if(learning){
      const count=plan.path.filter(l=>db.done.includes(l.id)).length
      const rows=points.map(l=>row('lesson:'+l.id,number(plan.path.indexOf(l))+'　'+l.title,
        db.done.includes(l.id)?'回顾':l===next&&db.started?'接着学':'学习'))
      return `<div class="desk">
        <aside><h2>学习路线</h2><div class="directory">${directory}</div>
          ${button('labs','互动演示','utility','play')}</aside>
        <section class="chapter">
          <small>${esc(course.name)}　·　已学 ${count} / ${plan.path.length} 节</small>
          <p>${esc(plan.overview||course.name)}</p>
          <section class="resume">
            <div><small>${next?'第 '+(plan.path.indexOf(next)+1)+' 节':'已学完全课'}</small>
            <h2>${next?esc(next.title):'按题型巩固所学'}</h2>${bar(count,plan.path.length)}</div>
            ${button(next?'continue':'practice',next?(db.started?'继续学习 →':'开始学习 →'):'进入题库 →','btn primary')}
          </section>
          <div class="line"><h2>第 ${chapter} 章　${esc(modules[index][0])}</h2></div>
          <p class="muted">本章考点　${esc(modules[index][1])}</p>
          ${rows.join('')}
        </section></div>`
    }
    const extras=Object.entries(activities||{}).map(([key,a])=>button(key,a.name||a.title,'utility',a.icon)).join('')
    const current=types.find(t=>t.id===db.lastMethod && t.items.some(q=>!done(q))) ||
      types.find(t=>t.items.some(q=>!done(q))) || types[0]
    const completed=current?.items.filter(done).length
    const focus=current ? `<section class="resume">
      <div><small>${completed?'上次练到':'推荐练习'}</small><h2>${esc(current.title)}</h2>
      <small>已完成 ${completed} / ${current.items.length} 题</small>${bar(completed,current.items.length)}</div>
      ${button('drill:'+current.id,(completed===current.items.length?'重新':completed?'继续':'开始')+'练习 →','btn primary')}</section>`:''
    const rows=types.map(t=>row('drill:'+t.id,t.title,t.items.every(done)?'重新练习':t.items.some(done)?'继续练习':'开始练习'))
    return `<div class="desk">
      <aside><h2>专题目录</h2><div class="directory">${directory}</div>
        <div class="row">${button('random','随机练习','utility','shuffle')}${button('practice','全部题库','utility','layers')}</div>
      </aside>
      <section class="chapter">
        <small>专题 ${chapter}　──</small><h1>${esc(modules[index][0])}</h1>
        <div class="row links">
          ${button('learn','学习路线','utility','book')}
          ${button('topicGuide','题型带练','utility','layers')}
          ${button('labs','互动演示','utility','play')}${extras}
        </div>
        ${focus}
        <div class="line"><h2>按题型练习</h2>
        ${questions.length?button('practiceM:'+index,'专题题库 →','textbtn'):''}</div>
        ${rows.join('')||'<p>此专题暂无练习题</p>'}
      </section></div>`
  }
}
