const DiskQuiz=(()=>{
 const {register,frame,stat,chips}=Lab
 const input=[88,58,93,18,90,160,110,48,146]
 const names=['截图 SCAN / LOOK','FCFS','SSTF','SCAN 到 199']
 function path(mode){
   if(mode===1)return input.slice()
   if(mode===2){
     const pending=input.slice(),out=[]
     let at=100
     while(pending.length){
       pending.sort((a,b)=>Math.abs(a-at)-Math.abs(b-at))
       at=pending.shift()
       out.push(at)
     }
     return out
   }
   return [...input.filter(x=>x>100).sort((a,b)=>a-b),...mode===3?[199]:[],...input.filter(x=>x<100).sort((a,b)=>b-a)]
 }
 const distance=route=>route.reduce((d,x,i)=>d+Math.abs(x-(i?route[i-1]:100)),0)
 register([22],'同一队列，四条磁头路线',names,mode=>{
   const route=path(mode)
   return [100,...route].map((at,i)=>{
     const visited=route.slice(0,i),before=i<2?100:route[i-2]
     const total=distance(visited)
     const track=`<div class="os-rail" style="--from:${before/199*100}%;--to:${at/199*100}%">
       ${input.map(n=>`<i style="left:${n/199*100}%" class="${visited.includes(n)?'past':''}"></i>`).join('')}
       <b>${at}</b><small>0</small><small>199</small></div>`
     const service=visited.filter(n=>n!==199)
     const note=i===0?'起点 100，上次在 80。请求依次为 '+input.join('、')+'。':
       '从 '+before+' 到 '+at+'，增加 '+Math.abs(at-before)+'。'+(at===199?'到端点折返，没有服务新请求。':
        i===route.length?'总移动量 '+total+' 个柱面。':['该方向没有更大请求就折返。','按到达次序取下一个。','以当前磁头为起点，重算剩余距离。','先向 199 移动，再向下扫描。'][mode])
     return frame(i?'磁头移到 '+at:'从 100 向大号方向出发',track+
       stat([['累计移动',total],['已服务',service.length+' / 9']])+chips(service,service.length-1),note)
   })
 })
 register([23],'位示图 · 一个位置代表一个块',['500 块','行列 → 块号','块号 → 行列'],v=>{
   if(!v)return [0,1,2].map(i=>frame(['每个盘块占一位','先装满 15 个字','余下 20 位再占一字'][i],
     `<div class="os-words">${Array.from({length:16},(_,j)=>`<span style="--fill:${i===0?0:j<15?100:i===2?62.5:0}%">${j+1}</span>`).join('')}</div>`+
     stat([['已存位数',[0,480,500][i]],['剩余位数',[500,20,0][i]]]),
     ['每格代表一个 32 位字，编号 0 到 499 共 500 块。','15 × 32 = 480，还差 20 位。','需要 16 个字。最后一个字空出 12 位。'][i]))
   const row=v===1?4:10,col=v===1?19:0
   return [0,1,2].map(i=>frame((v===1?['定位第 4 行','右移到第 19 列','加首块号 1']:['301 先减去 1','商决定行','余数决定列'])[i],
    `<div class="os-grid">${Array.from({length:600},(_,n)=>`<i class="${Math.floor(n/30)===row&&(v===1||i)?n%30===col&&i>=(v===1?1:2)?'pin':'lineup':''}"></i>`).join('')}</div>`+
    stat([['行',v===1||i?row:'?'],['列',v===1||i===2?col:'?'],['块号',v===2?301:i===2?140:'?']]),
    (v===1?['前四行占 120 位，行号从 0 开始。','从本行首位再走 19 格，偏移 139。','139 + 1 = 140。']:['首块号为 1，偏移 300。','300 ÷ 30 的商为 10。','余数为 0，对应第 10 行第 0 列（本行第一格）。'])[i]))
 })
 function flow(id,title,variants){
   register([id],title,variants.map(x=>x[0]),v=>{
     const [,labels,notes]=variants[v]
     return labels.map((label,i)=>frame(label,chips(labels,i)+`<div class="os-hop">${labels.map((_,j)=>`<i class="${j<=i?'lit':''}"></i>`).join('')}</div>`,notes[i]))
   })
 }
 flow(24,'从名字找到文件',[
   ['硬链接',['甲/报告','inode 42','数据块 9','乙/副本'],['在甲目录找到报告对应的编号 42。','查 i 节点，得到权限和块地址。','到数据块中读取正文。','乙目录的副本也是指向 42 的硬链接。删除甲目录项后仍可从乙访问。']],
   ['权限检查',['查找文件','核对身份','请求写入','拒绝写入'],['目录项可见。','当前用户只被授予读权限。','写请求必须重新判断。','调度优先级不改变文件权限。']]
 ])
 flow(25,'随机读第四块',[
   ['块内链接',['块 9','块 31','块 7','块 22'],['读第一块，取下一块号。','读第二块，沿链继续。','读第三块，得到目标 22。','第四次读盘才读到目标。']],
   ['单级索引',['读索引块','定位第 4 项','读块 22'],['索引不在内存，先读一次。','索引为 9、31、7、22，查到第 4 项。','再读目标块，共读两次盘。']],
   ['索引已缓存',['查内存索引','读块 22'],['直接从内存取第四项。','只需一次读盘。']]
 ])
 flow(26,'一次设备读取',[
   ['软件分层',['用户层','设备独立层','驱动程序','中断处理'],['提交读取请求。','检查通用条件，管理缓冲。','向具体设备发出命令。','完成时硬件转入操作系统的中断处理程序。']],
   ['DMA',['CPU 配置','设备 → 内存','CPU 运行其他任务','完成中断'],['准备地址与长度。','DMA 控制器成批搬运数据。','传输期间 CPU 不必逐字搬运。','传送结束后，系统处理完成事件。']]
 ])
 const groups=[
   ['磁头调度',22,'柱面 0～199，磁头从 80 到达 100，请求依次为 '+input.join('、')+'。按截图口径在 160 折返。服务序列用短横线分隔，不写起点。',
     names.slice(0,3).flatMap((name,i)=>[[name+' · 总移动量',distance(path(i))],[name+' · 服务序列',path(i).join('-')]])],
   ['位示图',23,'位示图共 20 行 30 列，行列从 0 开始，盘块从 1 编号。',[['第 4 行第 19 列对应盘块号',140],['释放 301 号盘块 · 行',10],['释放 301 号盘块 · 列',0]]],
   ['扇区布局',21,'同一磁道 6 个扇区各放一条记录，12 ms 一周。从 R0 起依次读 0、2、4、1、3、5，不预读，不计处理时间。',[['顺排 0～5 耗时（ms）',24],['优化布局耗时（ms）',12]]]
 ]
 const drafts=groups.map(g=>g[3].map(()=>''))
 let current=0
 function select(n){if(groups[n])current=n}
 function page(){
   const [,id,prompt,fields]=groups[current]
   return `<button class="back" data-do="home">${icon('back')}操作系统</button><section class="panel os-fill">
    <div class="line responsive"><h1>磁盘填空带练</h1><button class="textbtn" data-do="activityQuiz">${icon('edit')}练截图单选 · 去重后 9 题</button></div>
    <div class="row">${groups.map(([name],i)=>`<button data-do="diskQuiz:${i}" class="btn ${i===current?'primary':''}">${name}</button>`).join('')}</div>
    <p>${prompt}</p><form>${fields.map(([name],j)=>`<label>${name}<input class="field" autocomplete="off" maxlength="90" value="${esc(drafts[current][j])}"><small></small></label>`).join('')}
    <div class="row"><button class="btn primary">核对本组</button><button type="button" class="textbtn" data-do="lesson:${id}">${icon('play')}看分步推演</button></div>
    <small>草稿仅在本次打开网页期间保留。核对结果不计入专项练习。</small></form></section>`
 }
 function mount(){
   const form=document.querySelector('.os-fill form')
   const inputs=[...form.querySelectorAll('input')]
   inputs.forEach((el,j)=>el.oninput=()=>{drafts[current][j]=el.value;el.nextElementSibling.textContent=''})
   form.onsubmit=e=>{
     e.preventDefault()
     inputs.forEach((el,j)=>{
       const answer=String(groups[current][3][j][1])
       const ok=el.value.normalize('NFKC').trim().replace(/\s*[-—–、,→]\s*|\s+/g,'-')===answer
       el.nextElementSibling.className=ok?'good':'bad'
       el.nextElementSibling.textContent=ok?'✓ 正确':'参考答案 '+answer
     })
   }
 }
 return {page,mount,select,position:()=>current,path,distance}
})()
