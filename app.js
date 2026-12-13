(() => {
const paths={
 home:'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
 edit:'M13 4H4v17h16v-9M8 12l10-10 4 4-10 10-5 1Z M16 4l4 4',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 wrong:'M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 3v18m4-12 5 5m0-5-5 5',
 chart:'M4 20v-7h3v7Zm7 0V4h3v16Zm7 0V9h3v11Z',
 box:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
 window:'M3 4h18v16H3zM3 9h18M7 6.5h.2m.3 6.5 2 2-2 2m5 0h4',
 cpu:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM7 10V7a5 5 0 1 1 10 0v3m-5 5v2',
 ram:'M2 5h20v12H2ZM6 9v4m4-4v4m4-4v4m4-4v4M5 17v3m5-3v3m4-3v3m5-3v3',
 layers:'M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 swap:'M4 10A8 8 0 0 1 18 6l2 3M20 4v5h-5m5 5A8 8 0 0 1 6 18l-2-3m0 5v-5h5',
 disk:'M12 2a10 10 0 1 0 .01 0M12 9a3 3 0 1 0 .01 0M6 11a6 6 0 0 1 5-5m7 7a6 6 0 0 1-5 5',
 search:'M10.5 3a7.5 7.5 0 1 0 .01 0M16 16l5 5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M4 5h1m4 0h12M4 12h1m4 0h12M4 19h1m4 0h12',
 moon:'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
 sun:'M12 7a5 5 0 1 0 .01 0M12 2v1m0 18v1M2 12h1m18 0h1M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 next:'M9 5l7 7-7 7',back:'M15 5l-7 7 7 7',check:'M4 12l5 5L20 6',
 dice:'M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2ZM8 8h.5M16 8h.5M12 12h.5M8 16h.5M16 16h.5'}
const icon=(k,n=19)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const logo=`<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#5942c8" d="M2 24 20 15l18 9v5l-18 9L2 29Z"/><path fill="#9482ff" stroke="white" stroke-width="1.5" d="M1 20 20 10l19 10-19 10Z"/><path fill="#7055ec" stroke="white" stroke-width="1.5" d="M1 12 20 2l19 10-19 10Z"/><path fill="white" d="M13 12l7-3.5 7 3.5-7 3.5Z"/></svg>`
const art=`<svg class="art" viewBox="0 0 530 270" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="case" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e0dbff"/></linearGradient><linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#393379"/><stop offset="1" stop-color="#7264cf"/></linearGradient>
<path id="star" d="M0 -13Q2 -2 12 0Q2 2 0 13Q-2 2 -12 0Q-2 -2 0 -13Z" fill="#ffda64" stroke="#6954b3" stroke-width="2"/>
<g id="book" stroke="#594d9a" stroke-width="3"><rect width="93" height="19" rx="6" fill="currentColor"/><path d="M8 4h84v11H8q-7-5 0-11" fill="#fffffa" stroke-width="1.8"/><path d="M19 9h65" stroke-width="1" opacity=".35"/><path d="M60 4v13l5-3 5 3V4" fill="#ff9d9d" stroke-width="1.3"/></g></defs>
<ellipse cx="286" cy="227" rx="204" ry="17" fill="#b7a8ef" opacity=".42"/>
<use href="#star" x="132" y="44"/><use href="#star" x="451" y="89"/><use href="#star" transform="translate(65 149) scale(.7)"/><use href="#star" transform="translate(375 111) scale(.6)"/>
<path d="M76 52v14m-7-7h14m395 80v12m-6-6h12M368 26v11m-5-5h10" stroke="#a897ee" stroke-width="4" stroke-linecap="round"/>
<g stroke="#584c9c" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">
<g transform="translate(87 82) rotate(-10 35 26)"><rect x="4" y="4" width="68" height="51" rx="9" fill="#ac98ec"/><rect width="68" height="51" rx="9" fill="#fff"/><path d="M1 15h66M10 8h1m7 0h1m7 0h1"/><path d="M23 26l-7 6 7 6m22-12 7 6-7 6m-8-15-6 18" stroke="#8364eb" stroke-width="4"/></g>
<g transform="translate(398 43) rotate(10 18 18)"><rect width="42" height="36" rx="10" fill="#fff"/><path d="M20 29 8 17C3 8 17 5 20 13 25 4 38 9 33 17Z" fill="#ff94ab" stroke-width="2.4"/></g>
<path d="M370 221c48 2 38 29 70 15s-21-33-46-27" stroke="#7063bb"/>
<g transform="translate(380 139)"><path d="M34 46Q5 39 3 10Q25 9 36 38Q20-2 41-17Q58 3 45 35Q58 6 80 10Q76 43 42 48" fill="#75d6aa"/><path d="M41 43 40 2m0 42 24-19m-30 18L17 24" stroke="#479473" stroke-width="2.3"/><path d="M14 47h54l-6 30q-1 6-8 6H28q-7 0-8-6Z" fill="#ffbf8d"/><path d="M56 48h12l-6 30q-1 5-9 5h-7q6-6 10-35" fill="#f39a83" stroke="none"/><rect x="10" y="41" width="62" height="12" rx="5" fill="#ffdaa2"/><path d="M28 61l2 11" stroke="#fff4cd"/></g>
<path d="M211 152h101l9 32H206Z" fill="#a297e6"/>
<g transform="rotate(-3 260 115)"><rect x="188" y="28" width="168" height="142" rx="20" fill="#aa99ef"/><path d="M324 30h10q19 0 20 19v13l-20-1Z" stroke="none" fill="#c9beff"/>
<rect x="168" y="27" width="166" height="144" rx="20" fill="url(#case)"/><rect x="182" y="41" width="138" height="103" rx="18" fill="#aea0f1"/>
<rect x="187" y="47" width="128" height="93" rx="15" fill="url(#glass)"/><path d="M197 75V65q0-8 9-8h25" stroke="#a696fb" stroke-width="5"/>
<path d="M226 82v12m51-12v12m-39 9q13 19 27 0" stroke="#f7fffd" stroke-width="7"/><path d="M210 103h11m62 0h11" stroke="#ff99c6" stroke-width="6"/>
<path d="M190 156h24m86 0h10" stroke-width="5"/><path d="M344 103v26M344 138v5" stroke-width="4"/></g>
<path d="M180 176h174l12 6v24H176v-23Z" fill="#a698e7"/><rect x="160" y="176" width="179" height="32" rx="7" fill="url(#case)"/><path d="M258 190h64" stroke-width="6"/><circle cx="179" cy="192" r="5" fill="#72deb8" stroke-width="2"/><path d="M194 192h12m141-6v12m8-12v12"/>
<path d="M180 212h148l23 22v6H155v-7Z" fill="#aaa0e7"/><path d="M180 211h148l23 22H155Z" fill="#faf9ff"/>
<path d="M181 217h141m-150 7h160" stroke="#9388d8" stroke-dasharray="7 5" stroke-width="3.5"/><path d="M221 229h53" stroke="#9388d8"/>
<path d="M365 217q14-6 23 8t-11 12q-23 0-22-8t10-12" fill="url(#case)"/><path d="m367 219 3 5"/>
</g><use href="#book" x="68" y="204" color="#a296ff"/><use href="#book" x="60" y="185" color="#83dfcf"/><use href="#book" x="72" y="166" color="#ffd17d"/>
</svg>`
const $=s=>document.querySelector(s),root=$('main'),key='learningSpeed:os-study-v1',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let listPage=0,db={done:[],r:{},last:0},local=true,view='home',lid=0,filterM=-1,filterL=-1,statusFilter=0,wrongFilter=0,session=null,step=0,alg=0,seq=0,byte=65,returnView='home',term=''
try{db=JSON.parse(localStorage.getItem(key))||db}catch{local=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(db))}catch{local=false}
}
const qs=l=>bank.filter(q=>q.l===l),ls=m=>lessons.filter(l=>l.m===m),mq=m=>bank.filter(q=>lessons[q.l].m===m),done=q=>!!db.r[q.id],wrong=q=>!!db.r[q.id]?.wrong,miss=q=>!!db.r[q.id]?.count,pct=(a,b)=>Math.round(100*a/b),bar=(a,b)=>`<div class="bar"><i style="width:${pct(a,b)}%"></i></div>`
const button=(action,label,css='btn',ico='')=>`<button type="button" class="${css}" data-do="${action}">${ico?icon(ico):''}${label}</button>`,primary=(a,l,i)=>button(a,l,'btn primary',i),back=(a,l)=>button(a,l,'back','back')
const badge=m=>`<span class="badge ${modules[m][2]}">${icon(modules[m][3])}</span>`
function switcher(labels,active,cmd){return '<div class="segment">'+labels.map((s,i)=>button(cmd+':'+i,s,i===active?'chosen':'')).join('')+'</div>'}
function header(){
 $ ('#study').classList.toggle('dark',!!db.dark)
 const here=view==='quiz'?session.origin:view==='read'?'home':view
 $('header').innerHTML=`<div class="wrap">${button('home',logo+'OS 自习室','brand')}<nav>${['学习首页','解题方法','专项练习','错题本','学习进度'].map((n,i)=>{let v=['home','guide','practice','wrong','progress'][i];return button(v,n,here===v?'active':'',['home','book','edit','wrong','chart'][i])}).join('')}</nav><div class="tools">${button('search','<span>搜索知识点</span><kbd>/</kbd>','search','search')}<button type="button" class="iconbtn" aria-label="切换明暗模式" title="切换明暗模式" data-do="dark">${icon(db.dark?'sun':'moon',22)}</button></div></div>`
 $('.foot').innerHTML=(local?'进度保存在当前浏览器':'当前环境仅临时保存进度，请在「学习进度」复制进度码')+'　·　课堂题、复习讲义与答疑改编'
}
const byMethod = new Map(methods.map(m => [m.id, m]))
for (const q of bank) q.l = byMethod.get(q.method).lesson
const practiceSet = m => bank.filter(q => q.method === m.id)
const methodsOf = id => methods.filter(m => m.lesson === id)
let guideModule = -1, guideTerm = '', openGuide = '', guideReturn = 'home'
function methodMatch(m, term) {
  const lesson = lessons[m.lesson]
  const corpus = [modules[lesson.m][0], lesson.title, m.title, m.cue, ...m.steps,
    m.example, m.solution, m.check, ...practiceSet(m).map(q => q.src)]
  const clean = s => s.toLowerCase().replace(/\s/g, '')
  return clean(corpus.join(' ')).includes(clean(term))
}
function hint(m) {
  return `<p class="cue">${esc(m.cue)}</p><ol>${m.steps.map(s => '<li>'+esc(s)+'</li>').join('')}</ol>`
}
function worked(m) {
  return `<div class="worked"><strong>例题</strong><p>${esc(m.example)}</p>
    ${m.table ? table(m.table.map(row => row.map(esc))) : ''}
    <strong>推演</strong><p>${esc(m.solution)}</p></div>
    <p class="checkline"><strong>检查</strong> ${esc(m.check)}</p>`
}
function methodCard(m, context, expanded=false) {
  const size = practiceSet(m).length
  const fromQuiz = context === 'quiz'
  const inGuide = context === 'guide'
  return `<details class="method" data-method="${m.id}" ${expanded?'open':''}>
    <summary><span>${!fromQuiz?'':('<small>解题提示</small>')}${esc(m.title)}
    ${inGuide?'<small>'+esc(m.cue)+'</small>':''}</span>
    ${fromQuiz?'':'<small>'+size+' 题</small>'}</summary>
    <div class="methodbody">${hint(m)}
    ${fromQuiz ? '<small>提交后可查看完整例题与易错点。</small>' : worked(m)}
    ${fromQuiz?'':`<div class="row">
      ${inGuide?button('fromGuide:'+m.id,'查看知识点','textbtn','book'):''}
      ${session?.ref?'':primary('drill:'+m.id,'练这类题 · '+size,'edit')}
    </div>`}
    </div></details>`
}
function methodResults() {
  const groups = modules.map(([name],i) => {
    if(guideModule!==-1 && guideModule!==i) return ''
    const list = methods.filter(m=>lessons[m.lesson].m===i && methodMatch(m, guideTerm))
    if(!list.length)return ''
    return `<section class="panel"><h2 class="row">${badge(i)}${name}</h2>
      ${list.map(m=>methodCard(m,'guide',openGuide===m.id)).join('')}</section>`
  })
  return groups.join('') || '<p class="panel">没有匹配的题型。试试更短的关键词，或选择全部模块。</p>'
}
function guide() {
  return `<h1>解题方法</h1><p class="muted">共 ${methods.length} 种题型。展开查看步骤与例题，或直接练同一类题。</p>
    <div class="row filters">
    ${select('guideModule',[[-1,'全部模块'],...modules.map((m,i)=>[i,m[0]])],guideModule)}
    <input class="field" id="guideTerm" aria-label="搜索解题方法" placeholder="搜题型、公式或题号，如 OPT、分区 20" value="${esc(guideTerm)}">
    ${button('clearGuide','重置','textbtn')}</div><div id="guideResults">${methodResults()}</div>`
}
function showGuide(id='') {
  openGuide=id
  guideTerm=''
  guideModule=id ? lessons[byMethod.get(id).lesson].m : -1
  go('guide')
}
function quizHelp(q,ans) {
  const m=byMethod.get(q.method)
  if (!ans) return methodCard(m,'quiz')
  return `<details class="method"><summary>复盘解法 · ${esc(m.title)}</summary>
    <div class="methodbody">${hint(m)}${worked(m)}</div></details>`
}

function home(){
 let h=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',hourCycle:'h23'}).format(new Date())),g=h<6?'夜深了':h<12?'上午好':h<14?'中午好':h<18?'下午好':'晚上好'
 let d=db.done.length,n=lessons.length
 return `<section class="hero">${art}<div class="herotext"><h1>${g}，欢迎回来！</h1><div class="meter"><div class="line"><span>已学习 <strong>${d}</strong> / ${n} 个知识点</span><strong>${pct(d,n)}%</strong></div>${bar(d,n)}</div><div class="bannerActions">${primary('continue',d===n?'回顾知识点':db.started?'继续学习':'开始学习','book')}${button('random','随机练习','btn','dice')}</div></div></section>
 <button type="button" class="homeguide" data-do="guide">${icon('book',22)}<b>解题方法</b><small>${methods.length} 种题型 · 分步例题与同类练习</small>${icon('next')}</button>
 <div class="line sectionhead"><div class="row"><h2>知识模块</h2><span class="muted">共 ${modules.length} 个</span></div>${switcher(['<span title="网格视图" aria-label="网格视图">'+icon('grid')+'</span>','<span title="列表视图" aria-label="列表视图">'+icon('list')+'</span>'],db.list||0,'layout')}</div>
 <div class="grid ${db.list?'list':''}">${modules.map(([name,desc,c],i)=>{
 let a=ls(i),b=mq(i),read=a.filter(x=>db.done.includes(x.id)).length,count=b.filter(done).length
 return button('lesson:'+(a.find(x=>!db.done.includes(x.id))||a[0]).id,`${badge(i)}<span class="descbox"><h3>${name}</h3><span class="desc">${desc}</span></span><span class="line meta"><span>${a.length} 个知识点 · ${b.length} 道题</span><span>${pct(read+count,a.length+b.length)}%</span></span>${bar(read+count,a.length+b.length)}<span class="chev">${icon('next',18)}</span>`,'card '+c)
 }).join('')}</div>`
}
function lessonView(){
 const l=lessons[lid],m=l.m
 return back(session?.ref?'resume':guideReturn==='guide'?'backGuide':guideReturn,session?.ref?'返回答题':guideReturn==='guide'?'返回解题方法':guideReturn==='search'?'返回搜索':'学习首页')+`<div class="layout"><aside class="panel side"><h3 class="row">${badge(m)}${modules[m][0]}</h3>${ls(m).map(x=>button('lesson:'+x.id,x.title+icon(db.done.includes(x.id)?'check':'next',16),'lessonItem '+(x.id===lid?'chosen':''))).join('')}</aside><article class="panel"><div class="line responsive"><h1>${l.title}</h1><span class="tag">${db.done.includes(lid)?'已学完':qs(lid).length+' 道配套题'}</span></div><p class="tip">${l.tip}</p><ol>${l.steps.map(x=>'<li>'+x+'</li>').join('')}</ol><div class="example"><b>举个例子</b>${l.example}</div>${l.lab?'<div class="lab" aria-live="polite">'+lab(l.lab)+'</div>':''}<h2>这类题怎么做</h2>${methodsOf(lid).map((m,i)=>methodCard(m,'lesson',i===0)).join('')}<div class="actions">${session&&session.ref?button('resume','返回答题'):''}${button('mark',db.done.includes(lid)?'取消学完':'标记学完','btn','check')}${primary('related','学完，做配套题','edit')}</div></article></div>`
}
function simulate(a,s){
 const input=sequences[s],frame=s===1?[1,2,3]:[null,null,null],stamp=[-3,-2,-1],rows=[{frame:[...frame],why:s===1?'页框预装了 1、2、3，预装不计缺页。':'三个页框都为空。先看第一次访问。',faults:0}]
 input.forEach((v,i)=>{
 let j=frame.indexOf(v),hit=j>=0,why=''
 if(hit){why='命中页 '+v+'。'+['不用查看未来。','装入顺序保持不变。','把页 '+v+' 的最近访问时间更新为第 '+(i+1)+' 步。'][a]}
 else{
 j=frame.indexOf(null)
 if(j>=0)why='还有空框，直接装入页 '+v+'。记一次缺页。'
 else{
 const score=a===0?frame.map(f=>{let t=input.indexOf(f,i+1);return t<0?Infinity:t}):stamp
 j=score.indexOf(a===0?Math.max(...score):Math.min(...score))
 why=(a===0?frame.map((x,k)=>'页 '+x+(score[k]===Infinity?' 不再出现':' 下次在第 '+(score[k]+1)+' 步')).join('，')+'。':a===1?'页 '+frame[j]+' 最早装入。':'页 '+frame[j]+' 最久没有使用。')+'换出页 '+frame[j]+'，装入页 '+v+'。'
 }
 frame[j]=v
 }
 if(!hit||a===2)stamp[j]=i
 rows.push({frame:[...frame],why,hit,faults:rows.at(-1).faults+Number(!hit)})
 })
 return rows
}
function table(rows){return '<div class="scroll"><table>'+rows.map((r,i)=>'<tr>'+r.map((c,j)=>i*j?'<td>'+c+'</td>':'<th>'+c+'</th>').join('')+'</tr>').join('')+'</table></div>'}
function lab(kind){
 if(kind==='bits')return `<h3>动手试试 · 一个字节</h3><div class="bits">${Array.from({length:8},(_,i)=>{let b=1<<(7-i),on=byte&b;return button('bit:'+b,(on?1:0)+'<small>×'+b+'</small>',on?'on':'')}).join('')}</div><div class="line"><b>十进制值　${byte}</b>${button('bit:'+byte,'清零','textbtn')}</div>`
 if(kind==='io')return `<h3>在同一条时间轴上看两台设备</h3>${table([['时段 / ms','0～10','10～25','25～30','30～35'],['CPU','A','B','空闲','A'],['I/O','空闲','A','A','空闲']])}<small>10～25 ms，CPU 和 I/O 同时工作。</small>`
 if(kind==='schedule'){
 let job=[[1,2,3,4,5],[2,4,3,5,1],[1,2,3,4,5,1,3,5,1,5,1,5,1,5,1,1,1,1,1],[2,5,1,3,4]][alg],t=0,ts=[],burst=[10,1,2,1,5]
 let line=job.map(j=>{let b=alg===2?1:burst[j-1];t+=b;ts[j-1]=t;return `<span class="${modules[j-1][2]}" style="flex:${b}">P${j}</span>`}).join('')
 return `<h3>调度 19 · 对比四种算法</h3><p class="muted">五个进程同时到达。RR 时间片为 1，优先级数字小者优先。</p><div class="row">${switcher(['FCFS','SJF','RR','优先级'],alg,'alg')}</div><div class="scroll"><div class="timeline" style="min-width:540px">${line}</div></div>${table([['进程','P1','P2','P3','P4','P5'],['服务时间',...burst],['优先级',3,1,3,4,2],['完成时刻',...ts],['带权周转',...ts.map((v,k)=>v/burst[k])]])}<b>平均周转 ${(ts.reduce((a,b)=>a+b)/5).toFixed(2)}　平均带权周转 ${(ts.reduce((s,x,i)=>s+x/burst[i],0)/5).toFixed(2)}</b>`
 }
 let r=simulate(alg,seq),s=r[step],a=sequences[seq],cols=a.map((v,i)=>button('step:'+(i+1),v,'textbtn '+(step===i+1?'now':'')))
 return `<h3>逐步演示 · 3 个页框</h3><div class="row">${switcher(algs,alg,'alg')}${select('seq',['填空 1 · 空页框','虚存 15 · 预装三页','自测 E3 · 空页框'],seq)}</div><small>点访问序列里的数字跳到那一步，切换算法可对比同一步。</small>
 ${table([['访问',...cols],...[0,1,2,3].map(n=>[n===3?'结果':'框 '+(n+1),...a.map((v,i)=>i>=step?'·':n===3?(r[i+1].hit?'<span class="good">中</span>':'<span class="bad">缺</span>'):r[i+1].frame[n]??'–')])])}
 <div class="row"><b>第 ${step} / ${a.length} 步</b><span class="tag">缺页 ${s.faults} 次${step?' · '+(s.faults/step*100).toFixed(1)+'%':''}</span></div><p>页框　${s.frame.map(v=>v??'空').join('　')} </p><p>${s.why}</p><div class="row">${button('step:0','重置','textbtn')}${step?button('step:'+(step-1),'上一步'):''}${primary('step:'+(step===a.length?0:step+1),step===a.length?'重新演示':'下一步')}</div>
 <details class="method"><summary>同一序列，三种算法对照</summary>
 ${table([['算法','缺页','命中','缺页率'],...algs.map((name,i)=>{
   const n=simulate(i,seq).at(-1).faults
   return [name,n,a.length-n,Number((100*n/a.length).toFixed(2))+'%']
 })])}<small>预装页不计入访问次数。每种算法都从相同的初始状态开始。</small></details>`
}
function select(id,arr,val){
 return `<select aria-label="${({seq:'演示题目',guideModule:'筛选题型模块',module:'模块',topic:'知识点',status:'答题状态'})[id]}" data-select="${id}">${arr.map((x,i)=>{let [v,t]=Array.isArray(x)?x:[i,x];return `<option value="${v}" ${v===val?'selected':''}>${t}</option>`}).join('')}</select>`
}
function filtered(){
 return bank.filter(q=>(filterM<0||lessons[q.l].m===filterM)&&(filterL<0||q.l===filterL)&&(view==='wrong'?(wrongFilter?!wrong(q)&&miss(q):wrong(q)):statusFilter===1?!done(q):statusFilter===2?done(q):true))
}
function entry(q,cmd='single'){
 let r=db.r[q.id]
 return button(cmd+':'+q.id,`<div class="row meta"><span class="tag">${q.src}</span>${lessons[q.l].title} · ${q.opts?(q.opts.length===2?'判断':'选择'):'填空'}${r?(r.wrong?'<span class="bad">待订正 · 错 '+r.count+' 次</span>':'<span class="good">已答对</span>'):''}</div>${esc(q.title)}`,'entry')
}
function collection(){
 let w=view==='wrong',a=filtered()
 listPage=Math.max(0,Math.min(listPage,Math.ceil(a.length/8)-1))
 return `<div class="line responsive"><h1>${w?'错题本':'专项练习'}</h1>${w?switcher(['待订正 '+bank.filter(wrong).length,'已订正 '+bank.filter(q=>miss(q)&&!wrong(q)).length],wrongFilter,'wf'):''}</div><div class="row filters">
 ${select('module',[[-1,'全部模块'],...modules.map((m,i)=>[i,m[0]])],filterM)}
 ${select('topic',[[-1,'全部知识点'],...lessons.filter(l=>filterM<0||l.m===filterM).map(l=>[l.id,l.title])],filterL)}
 ${w?'':select('status',['全部状态','未做过','已作答'],statusFilter)}</div>
 <section class="panel">${a.length?`<div class="line responsive"><b>共 ${a.length} 道题</b><div class="row">${filterL>=0?button('lesson:'+filterL,'先看讲解','textbtn'):''}${button('shuffle','随机练习','btn','dice')}${primary('batch',w?'逐题重练':'顺序练习','edit')}</div></div>${a.slice(listPage*8,listPage*8+8).map(q=>entry(q)).join('')}${a.length>8?`<div class="actions">${listPage>0?button('part:'+(listPage-1),'上一页'):''}<span class="tag">${listPage+1} / ${Math.ceil(a.length/8)}</span>${(listPage+1)*8<a.length?button('part:'+(listPage+1),'下一页'):''}</div>`:''}`:`<div class="center">${icon(w?'wrong':'edit',42)}<h2>${w?(wrongFilter?'还没有已订正的题':'目前没有待订正的题'):'当前筛选下没有题目'}</h2><p class="muted">${w?'答错的题会自动加入错题本，重新答对后移至「已订正」。':'可以切换答题状态，重新练习已做过的题。'}</p>${primary('practice','查看全部练习')}</div>`}</section>`
}
function begin(a,origin=view,lessonId=-1){
 if(!a.length)return
 session={a,pos:0,origin,lessonId,answers:[],ref:false}
 go('quiz')
}
function compare(q,v){
 v=String(v).trim().normalize('NFKC').replaceAll('−','-')
 if(q.opts)return q.answer.normalize('NFKC').replaceAll('−','-')===v
 if(q.format==='hex'){
   const hex=v.toUpperCase().replace(/^0X/,'').replace(/H$/,'')
   return /^[0-9A-F]+$/.test(hex) && hex.replace(/^0+/,'')===q.answer.replace(/^0+/,'')
 }
 if(q.title.includes('百分之'))v=v.replace(/%$/,'')
 return /^[-+]?([0-9]+([.][0-9]*)?|[.][0-9]+)$/.test(v)&&Number(q.answer)===Number(v)
}
function respond(raw){
 let s=session,q=s.a[s.pos]
 if(!q||s.answers[s.pos]||!String(raw).trim())return
 const ok=compare(q,raw),r=db.r[q.id]||{tries:0,count:0}
 s.answers[s.pos]={raw,ok}
 db.r[q.id]={tries:r.tries+1,count:r.count+Number(!ok),wrong:!ok}
 save();render(false)
}
function quiz(){
 let s=session,{a,pos,answers,lessonId,origin}=s,q=a[pos],ans=answers[pos]
 if(!q){
 let bad=a.filter((x,i)=>!answers[i].ok),n=origin==='read'?lessons[lessonId+1]:null
 return `<section class="panel center quiz"><span class="tag">本轮完成</span><h1 style="margin:18px 0">答对 ${a.length-bad.length} / ${a.length} 题</h1><p>${bad.length?'答错的 '+bad.length+' 道题已记录，可立即重练。':'本轮全部答对！'}</p><div class="row">${button('exit',origin==='guide'?'返回解题方法':'结束练习')}${button('wrong','查看错题本') }${button('again','再来一遍')}${bad.length?primary('retry','重练本轮错题'):lessonId>=0&&n?primary('lesson:'+n.id,'下一知识点'):primary('progress','查看进度')}</div></section>`
 }
 let l=lessons[q.l]
 return `<div class="quiz">${back('exit',origin==='guide'?'返回解题方法':origin==='read'?'返回知识点':origin==='wrong'?'返回错题本':origin==='home'?'返回首页':origin==='search'?'返回搜索':'返回题库')}
 <article class="panel"><div class="line responsive" style="margin-bottom:14px"><div class="row"><span class="tag">${q.src}</span><small>${l.title}</small></div><b>${pos+1} / ${a.length}</b></div>${bar(pos+Number(!!ans),a.length)}<h2>${esc(q.title)}</h2>
 ${q.opts?q.opts.map((v,i)=>`<button type="button" data-do="answer:${i}" ${ans?'disabled':''} class="opt ${ans?v===q.answer?'good':ans.raw===v?'bad':'':''}"><span>${'ABCD'[i]}</span>${esc(v)}${ans&&v===q.answer?icon('check'):''}</button>`).join(''):`<form class="row" id="fill"><input aria-label="填写答案" autocomplete="off" maxlength="80" required class="field" id="blank" placeholder="填写答案，无需单位" value="${ans?esc(ans.raw):''}" ${ans?'disabled':''}>${ans?'':'<button class="btn primary">提交答案</button>'}</form>`}
 ${ans?`<div role="status" class="feedback ${ans.ok?'good':'bad'}"><b>${ans.ok?'回答正确':'回答有误，已加入错题本'}</b><p>正确答案　<strong>${esc(q.answer)}</strong></p><p>${esc(q.why)}</p></div>`:''}
 ${quizHelp(q,ans)}
 <div class="line responsive" style="margin-top:24px">${button('ref','查看知识点','textbtn','book')}<div class="row">${pos?button('previous','上一题'):''}${ans?primary('next',pos+1===a.length?'查看结果':'下一题'):''}</div></div></article></div>`
}
function code(){
 return 'OS1.'+[db.done.join('-'),db.last,...Object.entries(db.r).map(([i,r])=>[i,r.tries,r.count,+r.wrong].join(','))].join('|')
}
function restore(v,quiet=false){
 try{
 if(!/^OS1[.][0-9,|-]+$/.test(v))throw 0
 let [a,b,...rows]=v.slice(4).split('|'),d=a?a.split('-').map(Number):[],r={}
 if(!Number.isInteger(+b)||!lessons[+b]||d.some(i=>!lessons[i])||new Set(d).size!==d.length)throw 0
 for(let row of rows){
 let [i,t,n,w]=row.split(',').map(Number)
 if(!Number.isInteger(i)||!bank[i]||!Number.isSafeInteger(t)||t<1||!Number.isInteger(n)||n<0||n>t||![0,1].includes(w)||w>n||(!w&&n===t))throw 0
 r[i]={tries:t,count:n,wrong:!!w}
 }
 Object.assign(db,{done:d,last:+b,r,started:true});if(!quiet){save();render(false);$('#msg').textContent='进度已恢复'}
 }catch{if(!quiet)$('#msg').textContent='进度码无效，请检查是否复制完整。'}
}
function progress(){
 let a=bank.filter(done).length,w=bank.filter(wrong).length
 return `<h1>学习进度</h1><div class="stats">${[['已学知识点',db.done.length+' / '+lessons.length],['已做题目',a+' / '+bank.length],['最近一次答对率',a?pct(a-w,a)+'%':'—'],['待订正',w+' 题']].map(([t,v])=>`<div class="panel"><small>${t}</small><strong>${v}</strong></div>`).join('')}</div>
 <section class="panel"><h2>模块进度</h2><p class="muted">每学完一个知识点或首次作答一道题，模块进度都会增加。答对率按每道已做题的最近一次结果计算。</p>
 ${modules.map(([name,desc,c],i)=>{let a=ls(i),b=mq(i),d=a.filter(l=>db.done.includes(l.id)).length,t=b.filter(done).length,w=b.filter(wrong).length
 return `<div class="entry ${c}"><div class="line responsive"><b>${name}</b><div class="row"><small>已学 ${d}/${a.length}　已做 ${t}/${b.length}　待订正 ${w}</small>${button('practiceM:'+i,'练习','textbtn')}</div></div>${bar(d+t,a.length+b.length)}</div>`}).join('')}</section>
 <section class="panel"><h2>保存与迁移</h2><p>在另一台设备上复习，或当前浏览器无法保存记录时，复制下方进度码。下次粘贴进度码即可恢复。</p><textarea class="searchbox" id="transfer" aria-label="进度码" rows="3">${code()}</textarea><div class="row">${button('copy','复制进度码')}${button('restore','用进度码覆盖当前记录')}<span id="msg" role="status"></span></div></section>`
}
function matches(){
 let t=term.trim().toLowerCase(),results=lessons.filter(l=>[modules[l.m][0],l.title,l.tip,l.steps.join(''),l.example].join(' ').toLowerCase().includes(t)),questions=t?bank.filter(q=>(q.src+q.title).toLowerCase().includes(t)):[]
 const hits=t?methods.filter(m=>methodMatch(m,t)):[]
 return `<section class="panel">${hits.length?'<h3>解题方法 · '+hits.length+'</h3>'+hits.map(m=>button('showMethod:'+m.id,esc(m.title),'entry')).join(''):''}<h3>知识点 · ${results.length}</h3>${results.map(l=>button('lesson:'+l.id,modules[l.m][0]+'　'+l.title,'entry')).join('')}${t?'<h3 style="margin-top:20px">题目 · '+questions.length+'</h3>'+questions.map(q=>entry(q)).join(''):''}${!hits.length&&!results.length&&!questions.length?'<p>没有找到相关内容，试试“缺页”“调度”或题号。</p>':''}</section>`
}
function searchView(){return back('home','学习首页')+'<div class="panel"><h2>搜索知识点、解题方法和题目</h2><input class="field searchbox" id="term" aria-label="搜索" placeholder="输入关键词，如 OPT、字节、调度 19" value="'+esc(term)+'"></div><div id="results">'+matches()+'</div>'}
function go(v){view=v;render(true)}
function render(top){
 header()
 root.innerHTML=({home,guide,read:lessonView,practice:collection,wrong:collection,quiz,progress,search:searchView})[view]()
 if(top)window.scrollTo(0,0)
 if(view==='search')$('#term').focus()
 if(view==='guide' && openGuide && top) $('#guideResults details[open]')?.scrollIntoView({block:'start'})
}
function openLesson(i,sequence=0){
 lid=i;db.last=i;db.started=true;save();step=0;seq=sequence
 let l=lessons[i]
 alg=l.lab==='pages'?Math.max(0,algs.findIndex(a=>l.title.startsWith(a))):l.title.includes('轮转')?2:l.title.includes('分级')?3:0
 go('read')
}
function marked(){if(!db.done.includes(lid))db.done.push(lid);save()}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function act(cmd){
 let [k,v]=cmd.split(':'),i=Number(v),s=session
 if(['home','practice','progress','wrong','search','practiceM'].includes(k)){
 listPage=0;filterL=-1;filterM=k==='practiceM'?i:-1;statusFilter=0;wrongFilter=0;session=null;term='';go(k==='practiceM'?'practice':k);return
 }
 if (k==='guide'||k==='showMethod') {
   session=null
   showGuide(v)
   return
 }
 if (view!=='read' && view!=='quiz') guideReturn=view==='search'?'search':'home'
 switch(k){
 case 'fromGuide':guideReturn='guide';openGuide=v;openLesson(byMethod.get(v).lesson);break
 case 'backGuide':go('guide');break
 case 'clearGuide':showGuide();break
 case 'drill':
   if(view==='guide')openGuide=v
   begin(practiceSet(byMethod.get(v)),view,view==='read'?lid:-1)
   break
 case 'dark':db.dark=!db.dark;save();header();break
 case 'layout':db.list=i;save();render(false);break
 case 'continue':{let l=lessons[db.last];if(db.done.includes(l.id)&&qs(l.id).some(q=>!done(q)))begin(qs(l.id).filter(q=>!done(q)),'read',l.id);else openLesson(!db.done.includes(l.id)?l.id:lessons.find(x=>!db.done.includes(x.id))?.id??0);break}
 case 'lesson':openLesson(i);break
 case 'mark':if(db.done.includes(lid)){db.done=db.done.filter(x=>x!==lid);save()}else marked();render(false);break
 case 'related':marked();begin(qs(lid),'read',lid);break
 case 'random':begin(shuffle(bank).slice(0,10));break
 case 'single':begin([bank[i]]);break
 case 'batch':begin(filtered());break
 case 'shuffle':begin(shuffle(filtered()).slice(0,10));break
 case 'answer':respond(s.a[s.pos].opts[i]);break
 case 'previous':s.pos--;render(true);break
 case 'next':s.pos++;render(true);break
 case 'ref':s.ref=true;openLesson(s.a[s.pos].l,s.a[s.pos].sequence);break
 case 'resume':s.ref=false;go('quiz');break
 case 'exit':session=null;if(s.origin==='read')openLesson(s.lessonId);else go(s.origin);break
 case 'again':begin(s.a,s.origin,s.lessonId);break
 case 'retry':begin(s.a.filter((q,i)=>!s.answers[i].ok),s.origin,s.lessonId);break
 case 'part':listPage=i;render(true);break
 case 'wf':listPage=0;wrongFilter=i;render(false);break
 case 'bit':case 'step':case 'alg':if(k==='step')step=i;else if(k==='alg')alg=i;else byte^=i;$('.lab').innerHTML=lab(lessons[lid].lab);break
 case 'copy':{let el=$('#transfer');el.value=code();el.select();$('#msg').textContent='已选中进度码，请复制';try{navigator.clipboard.writeText(el.value).then(()=>{if($('#msg'))$('#msg').textContent='已复制'}).catch(()=>{})}catch{}break}
 case 'restore':restore($('#transfer').value.trim());break
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-do]');if(b&&!b.disabled)act(b.dataset.do)})
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='fill')respond($('#blank').value)})
document.addEventListener('input',e=>{
 if(e.target.id==='guideTerm'){guideTerm=e.target.value;openGuide='';$('#guideResults').innerHTML=methodResults();return}
 if(e.target.id==='term'){term=e.target.value;$('#results').innerHTML=matches()}})
document.addEventListener('change',e=>{
 let t=e.target.dataset.select,v=Number(e.target.value)
 if(!t)return
 listPage=0
 if(t==='guideModule'){guideModule=v;openGuide='';$('#guideResults').innerHTML=methodResults();return}
 if(t==='seq'){seq=v;step=0;$('.lab').innerHTML=lab('pages');return}
 if(t==='module'){filterM=v;filterL=-1}
 if(t==='topic')filterL=v
 if(t==='status')statusFilter=v
 render(false)
})
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();act('search')}if(e.key==='Escape'&&view==='search')act('home')})
render(false)


})();
