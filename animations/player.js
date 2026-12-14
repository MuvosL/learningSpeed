// Each lesson produces a deterministic set of frames. Playback never changes quiz progress.
const Lab = (() => {
  let catalog = new Map(), options = {}
  // Each course collects its own registrations, so lesson numbers stay local.
  function collect(){
    const registered = catalog
    catalog = new Map()
    return registered
  }
  function use(course){
    stop()
    catalog = course.labs
    options = course.player || {}
  }
  function register(ids,title,choices,build) {
    for(const id of ids){
      if(catalog.has(id))throw Error('演示编号重复 '+id)
      catalog.set(id,{title,choices,build})
    }
  }
  const chips = (items,active=-1,kind='') => `<div class="tokens ${kind}">${items.map((x,i)=>
    `<span class="${i===active?'current':''}">${x}</span>`).join('')}</div>`
  const stat = pairs => `<div class="metrics">${pairs.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`
  const strip = (parts,total) => `<div class="strip">${parts.map(([amount,label,tone=''])=>
    `<span class="${tone}" style="width:${100*amount/total}%" title="${label}">${label}</span>`).join('')}</div>`
  const frame = (label,visual,note) => ({label,visual,note})
  const action = (name,text,extra='') => `<button type="button" data-lab="${name}" ${extra}>${text}</button>`
  let id,variant,sequence,frames,index,timer=null,duration=1800,byte=65
  const find = selector=>document.querySelector('.lab '+selector)
  function stop(){
    if(timer!==null)clearInterval(timer)
    timer=null
  }
  function buttons(){
    return `${action('reset','重置')}${action('prev','上一步',index?'':'disabled')}
      ${action('play',timer!==null?'Ⅱ 暂停':index===frames.length-1?'↻ 重播':'▶ 播放','class="run"')}
      ${action('next','下一步',index===frames.length-1?'disabled':'')}
      <select aria-label="播放速度" data-lab-input="speed">${[3600,1800,900].map(t=>`<option value="${t}" ${duration===t?'selected':''}>${1800/t}×</option>`).join('')}</select>`
  }
  function build(){
    const model=catalog.get(id)
    frames=model.build(variant,sequence,byte)
    index=Math.min(index,frames.length-1)
  }
  function display(){
    const f=frames[index]
    return `<div class="lablabel"><b>${f.label}</b><small>${index+1} / ${frames.length}</small></div>
      <div class="scene">${f.visual}</div><div class="reason" role="status">${f.note}</div>`
  }
  function panel(){
    const {title,choices}=catalog.get(id)
    return `<div class="labhead"><h3>${title}</h3><span class="tag">互动演示</span></div>
    ${choices.length>1?`<div class="modes">${choices.map((v,i)=>action('mode:'+i,v,'aria-pressed="'+(variant===i)+'"')).join('')}</div>`:''}
    ${options.sequences?.[id]?`<select data-lab-input="seq" aria-label="演示题目">${options.sequences[id].map((s,i)=>`<option value="${i}" ${sequence===i?'selected':''}>${s}</option>`).join('')}</select>`:''}
    <div class="frame">${display()}</div>
    <input type="range" aria-label="演示进度" data-lab-input="seek" value="${index}" min="0" max="${frames.length-1}">
    <div class="transport">${buttons()}</div>`
  }
  function start(lesson,seq=0,initial){
    stop()
    id=lesson
    index=0
    byte=65
    sequence=seq
    variant=initial??options.defaults?.[id]??0
    build()
    return panel()
  }
  function refresh(all=false,animate=true){
    const opened=find('details[open]')
    const offset=find('.scroll')?.scrollLeft||0
    document.querySelector('.lab').classList.toggle('still',!animate)
    if(all) document.querySelector('.lab').innerHTML=panel()
    else {
      find('.frame').innerHTML=display()
      find('[data-lab-input="seek"]').value=index
      find('.transport').innerHTML=buttons()
    }
    if(opened && find('details'))find('details').open=true
    const scroller=find('.scroll'),active=find('.scroll .now')
    if(scroller&&active){
      scroller.scrollLeft=offset
      const column=active.getBoundingClientRect(),box=scroller.getBoundingClientRect()
      if(column.right>box.right-6||column.left<box.left+50){
        scroller.scrollLeft+=column.left-box.left-box.width/2
      }
    }
  }
  function play(){
    if(index===frames.length-1)index=0
    timer=setInterval(()=>{
      if(document.hidden||!document.querySelector('.lab')){stop();if(document.querySelector('.lab'))refresh();return}
      index++
      if(index===frames.length-1)stop()
      refresh()
    },duration)
  }
  function handle(cmd){
    const [key,arg]=cmd.split(':'),v=Number(arg)
    const running=timer!==null
    stop()
    if(key==='play'&&!running)play()
    if(key==='prev')index=Math.max(0,index-1)
    if(key==='next')index=Math.min(frames.length-1,index+1)
    if(key==='seek')index=v
    if(key==='reset'){index=0;byte=65;build()}
    if(key==='speed'){duration=v;if(running)play()}
    if(key==='mode'||key==='seq'||key==='bit'){
      if(key==='mode'){variant=v;if(!options.sequences?.[id])index=0}
      if(key==='seq'){sequence=v;index=0}
      if(key==='bit'){byte^=v;index=0}
      build()
    }
    refresh(key==='mode'||key==='seq',key==='next'||key==='bit')
  }
  document.addEventListener('click',event=>{
    const target=event.target.closest('[data-lab]')
    if(!target||target.disabled)return
    handle(target.dataset.lab)
    const next=find('[data-lab="'+target.dataset.lab+'"]')
    if(event.detail===0 && next)next.focus({preventScroll:true})
  })
  document.addEventListener('input',event=>{
    if(event.target.dataset.labInput==='seek')handle('seek:'+event.target.value)
  })
  document.addEventListener('change',event=>{
    const key=event.target.dataset.labInput
    if(key && key!=='seek')handle(key+':'+event.target.value)
  })
  return {register,collect,use,get catalog(){return catalog},start,stop,action,chips,stat,strip,frame}
})()
