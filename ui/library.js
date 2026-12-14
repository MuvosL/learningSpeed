// Search includes the original filenames, folder names and curated question clues.
const Library = (() => {
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·,，、.。:：\-()（）【】]/g,'')
    .replace(/第([一二三四五六七八九十]|十一)题/g,(_,n)=>'第'+(n==='十一'?11:'〇一二三四五六七八九十'.indexOf(n))+'题')
  const terms=s=>s.trim().split(/\s+/).map(normalize).filter(Boolean).map(t=>t==='计网'?'计算机网络':t)
  function includes(fields,parts){
    const value=normalize(fields.join('\n'))
    return parts.every(t=>value.includes(t))
  }
  const match=parts=>resourceFiles.filter(f=>includes([f.path,f.title,f.description,f.type,...f.tags,...f.keywords],parts))
  const unique=items=>[...new Set(items)]
  const subjects=unique(resourceFiles.map(f=>f.subject))
  const formats=unique(resourceFiles.map(f=>f.type)).sort()
  const tags=unique(resourceFiles.flatMap(f=>f.tags)).slice(0,8)
  const size=n=>n>=1048576?(n/1048576).toFixed(2)+' MB':n>=1024?Math.round(n/1024)+' KB':n+' B'
  const link=path=>path.split('/').map(encodeURIComponent).join('/')
  const localFiles=window.location?.protocol==='file:'
  const target=localFiles?'target="_blank" rel="noopener"':''
  function reading(course,module){
    const files=resourceFiles.filter(f=>f.subject===course.name)
    if(!files.length)return ''
    const hint=course.reading?.[module]
    return `<details class="reading"><summary>配套资料</summary>
      ${hint?'<small>'+esc(course.readingTitle||course.name)+' · '+esc(hint)+'</small>':''}
      ${files.slice(0,3).map(f=>`<a href="${esc(link(f.path))}" ${target} download="${esc(f.name)}" title="${esc(f.name)}">
        ${icon('download',17)}${esc(f.type)} · ${size(f.bytes)}</a>`).join('')}
      ${files.length>3?'<button type="button" data-do="library:course">查看全部资料</button>':''}
    </details>`
  }
  const filters={subject:'',type:''}
  let query=''
  function cards(files,parts){
    return `<div class="files">${files.map(f=>{
      const clues=parts.filter(t=>!includes([f.name,f.subject,f.title,f.type],[t]))
      const snippet=clues.length&&f.keywords.find(k=>includes([k],clues))
      const href=esc(link(f.path)),name=esc(f.name)
      const course=[...courses.values()].find(c=>c.name===f.subject)
      const extra=Object.entries(course?.activities||{}).filter(([,a])=>a.resource===f.name).map(([key,a])=>{
        const n=snippet&&a.questionNumber?.(snippet)
        return `<button class="more" type="button" data-do="hit:${course.id}:${key}${n?':'+n:''}">
          ${icon(a.icon,16)}${n?'练原卷第 '+n+' 题':a.title}</button>`
      }).join('')
      return `<article class="file-row">
        <a href="${href}" class="file-symbol" ${target} download="${name}" data-format="${esc(f.type)}" aria-label="下载 ${name}" title="${name}">
          <svg viewBox="0 0 48 56" aria-hidden="true"><path d="M9 2h19l13 13v34a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z" fill="currentColor" opacity=".12"/><path d="M28 2v9a4 4 0 0 0 4 4h9Z" fill="currentColor" opacity=".48"/><rect y="24" width="41" height="19" rx="4" fill="currentColor"/><text x="20.5" y="37" font-size="11" font-weight="bold" text-anchor="middle" fill="white">${esc(f.type)}</text></svg>
        </a>
        <div class="file-desc"><h2><a href="${href}" ${target} download="${name}" title="${name}">${esc(f.title)}</a></h2>
          <small>${esc(f.subject)}　·　${esc(f.type)}　·　${size(f.bytes)}</small>
          ${f.description?'<p>'+esc(f.description)+'</p>':''}
          ${snippet?'<div class="excerpt">'+icon('search',15)+esc(snippet)+'</div>':''}
          ${course?`<div class="row"><button class="more" data-do="subject:${course.id}" type="button">学习${course.name}${icon('arrow',15)}</button>${extra}</div>`:''}
        </div>
        <a class="download" ${target} download="${name}" aria-label="下载原文件 ${name}" href="${href}" title="下载原文件 · ${name}">${icon('download',22)}</a>
      </article>`
    }).join('')}</div>`
  }
  function results(){
    const parts=terms(query)
    const files=match(parts).filter(f=>Object.keys(filters).every(key=>!filters[key]||f[key]===filters[key]))
    return `<div class="line files-total"><b role="status">共 ${files.length} 份资料</b>
      ${query||filters.subject||filters.type?'<button type="button" class="textbtn" data-do="clearFiles">清空筛选</button>':''}</div>`+
      (files.length?cards(files,parts):`<section class="panel center">${icon('folder',42)}
       <h2>没有匹配的资料</h2><p class="muted">换个题干关键词，或清空筛选查看全部文件。</p></section>`)
  }
  function select(key,name,values){
    return `<select data-library="${key}" aria-label="筛选${name}"><option value="">全部${name}</option>
      ${values.map(x=>`<option ${filters[key]===x?'selected':''} value="${esc(x)}">${esc(x)}</option>`).join('')}</select>`
  }
  function page(){
    return `<section class="library"><h1>题库下载</h1>
      <p class="muted">按科目、文件名或题干关键词查找资料，点击下载图标保存原文件。</p>
      ${localFiles?'<small>当前打开的是本地文件。如果浏览器先预览 PDF，可在预览窗口里另存。</small>':''}
      <div class="file-filters">
        <div class="file-query">${icon('search',22)}<input id="resourceTerm" type="search" aria-label="搜索题库资料" placeholder="搜索试卷、讲义或题目，如候选码、子网划分" autocomplete="off" value="${esc(query)}"></div>
        ${select('subject','学科',subjects)}${select('type','格式',formats)}
      </div>
      ${tags.length?`<div class="suggestions">${tags.map((x,i)=>`<button data-do="fileTag:${i}" type="button">${esc(x)}</button>`).join('')}</div>`:''}
      <div id="fileResults">${results()}</div></section>`
  }
  function reset(subject=''){query='';filters.type='';filters.subject=subject}
  function input(value){query=value;document.querySelector('#fileResults').innerHTML=results()}
  function filter(key,value){filters[key]=value;input(query)}
  function tag(i){input(tags[i]);document.querySelector('#resourceTerm').value=query}
  return {terms,includes,match,cards,page,input,filter,reset,tag,reading}
})()
