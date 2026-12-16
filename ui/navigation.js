const Navigation = {
  render({course,view,dark,button}) {
    const logo=button('landing','<img src="images/mark.svg" width="62" height="46" alt="速学自习室首页">','brand')
    const theme='<button class="iconbtn" aria-label="切换明暗模式" data-do="dark">'+icon(dark?'sun':'moon',19)+'</button>'
    if(view==='landing')return logo+'<div class="tools">'+button('search','搜索','utility','search')+button('library','资料','utility','book')+theme+'</div>'
    if(view==='quiz')return logo+'<strong>'+course.name+'　/　练习</strong><div class="tools">'+theme+'</div>'
    const options=[...courses.values()].map(c=>
      `<option value="${c.id}" ${course===c?'selected':''}>${esc(c.name)}</option>`).join('')
    const active=['home','practice','guide'].includes(view)?'home':
      ['wrong','library','progress','search'].includes(view)?view:'learn'
    const links=[['learn','学习'],['home','题库'],['wrong','错题本']].map(([id,label])=>
      `<button data-do="${id}" ${id===active?'class="active" aria-current="page"':''}>${label}</button>`).join('')
    return `<div class="identity">${logo}<select aria-label="切换学科" id="subject">${options}</select></div>
      <nav aria-label="主导航">${links}</nav>
      <div class="tools">${button('search','搜索','utility','search')}
      ${button('library','资料','utility','book')}${button('progress','进度','utility','layers')}${theme}</div>`
  }
}
