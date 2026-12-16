const Landing = {
  page(){
    const catalog=[...courses.values()]
    const cards=catalog.map((c,i)=>{
      const number=String(i+1).padStart(2,'0')
      return `<a class="course-leaf" href="#/${c.id}/learn" style="--start:${100*i/catalog.length+8}%">
        <span class="leaf-top">${icon(c.icon,32)}<span>№ ${number}</span></span>
        <strong>${esc(c.name)}</strong>
        <span class="leaf-bottom">${c.modules.length} 个专题　·　${c.bank.length} 道题 ${icon('arrow')}</span>
      </a>`
    }).join('')
    return `<section class="shelf ${catalog.length>=3 && catalog.length<=5?'orbit':''}" aria-label="选择课程">
      <div class="shelf-title">
        <span aria-hidden="true">✦</span>
        <h1>速学自习室</h1>
        <p>选一门课，开始复习</p>
      </div>
      <div class="leaves">${cards}</div>
      <button class="spin-toggle" data-do="spin">暂停旋转</button>
    </section>`
  },
  toggle(){
    const shelf=document.querySelector('.shelf')
    const paused=shelf.classList.toggle('paused')
    shelf.querySelector('.spin-toggle').textContent=paused?'继续旋转':'暂停旋转'
  }
}
