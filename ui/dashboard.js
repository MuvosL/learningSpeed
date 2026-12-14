const Dashboard = (() => {
  function tabs(course){
    return `<div class="subjects" role="group" aria-label="切换学科">${[...courses.values()].map(c=>
      `<button type="button" data-do="subject:${c.id}" aria-pressed="${course.id===c.id}">${icon(c.icon,17)}${c.name}</button>`
    ).join('')}</div>`
  }
  function home(course,db,done,wrong,qs,ls,mq,button,badge,bar,pct){
    const {lessons,modules,methods,bank}=course
    const learned=db.done.length,answered=bank.filter(done).length,mistakes=bank.filter(wrong).length
    const progress=pct(learned+answered,lessons.length+bank.length)
    const files=resourceFiles.filter(f=>f.subject===course.name)
    const actions=Object.entries(course.activities||{})
    const featured=actions.find(([,a])=>a.featured)
    const start=learned===lessons.length?'回顾知识点':db.started?'继续学习':'开始学习'
    const quickLink=(cmd,name,desc,tone,symbol)=>button(cmd,`<span class="badge ${tone}">${icon(symbol)}</span>
      <span><b>${name}</b><small>${desc}</small></span>${icon('next',17)}`,'shortcut')
    const summary=(type,n,text)=>`<span>${icon(type,17)}${n} ${text}</span>`
    return `<section class="course-banner">
      <div class="course-text">
        ${tabs(course)}
        <h1>${course.title}</h1>
        <div class="counts">${summary('book',lessons.length,'个知识点')}${summary('layers',methods.length,'种题型')}${summary('edit',bank.length,'道练习')}</div>
        <div class="course-actions">
          ${button('continue',start+icon('arrow',18),'btn primary')}
          ${featured?button(featured[0],featured[1].title,'btn',featured[1].icon):button('random','随机练习','btn','shuffle')}
        </div>
      </div>
      <img class="illustration" src="images/study.svg#${course.id}" alt="" fetchpriority="high">
    </section>
    <div class="dashboard">
      <section>
        <div class="section-title">
          <h2>知识专题 <small>${modules.length}</small></h2>
          <div class="layout-buttons" role="group" aria-label="专题布局">${['网格','列表'].map((t,i)=>
            `<button type="button" aria-label="${t}视图" aria-pressed="${Number(!!db.list)===i}" title="${t}视图" data-do="layout:${i}">${icon(i?'list':'grid',18)}</button>`
          ).join('')}</div>
        </div>
        <div class="topics ${db.list?'compact':''}">
        ${modules.map(([name,desc,color],i)=>{
          const points=ls(i),questions=mq(i),read=l=>db.done.includes(l.id)
          const a=points.filter(read).length+questions.filter(done).length,b=points.length+questions.length
          const target=points.find(l=>!read(l))||points.find(l=>qs(l.id).some(q=>!done(q)))||points[0]
          return button('lesson:'+target.id,`<span class="topic-title">${badge(i)}<span><b>${name}</b>
              <small>${desc}</small></span>${icon('next',17)}</span>
            <span class="topic-progress"><span>${points.length} 个知识点<span class="dot">·</span>${questions.length} 道题</span>
            <span>${pct(a,b)}%</span></span>${bar(a,b)}`,'topic '+color)
        }).join('')}</div>
      </section>
      <aside class="dashboard-side">
        <section class="overview">
          <div class="section-title"><h2>学习概览</h2>${button('progress','查看详情'+icon('next',15),'more')}</div>
          <div class="overview-details">
            <div class="ring" style="--progress:${progress}%"><span><b>${progress}<em>%</em></b>总进度</span></div>
            <div class="numbers">
              <div>已学知识点 <span><b>${learned}</b> / ${lessons.length}</span></div>
              <div>已做练习 <span><b>${answered}</b> / ${bank.length}</span></div>
              <button type="button" data-do="wrong">待订正 <span><b>${mistakes}</b> 题</span></button>
            </div>
          </div>
        </section>
        <section class="shortcuts">
          <div class="section-title"><h2>快捷入口</h2></div>
          <div>
            ${quickLink('labs','互动实验室',course.labs.size+' 个知识点的动画演示','green','play')}
            ${actions.filter(([,a])=>!a.featured).map(([key,a])=>quickLink(key,a.name||a.title,a.desc,a.tone,a.icon)).join('')}
            ${featured?quickLink('random','随机练习','抽取 10 道题检验掌握情况','blue','shuffle'):''}
            ${files.length?quickLink('library:course','配套资料下载',files.length+' 份讲义与试题','orange','download'):quickLink('guide','题型带练',methods.length+' 种题型的分步解法','blue','book')}
          </div>
        </section>
      </aside>
    </div>`
  }
  return {home,tabs}
})()
