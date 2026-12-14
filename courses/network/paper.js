const NetworkPaper=(()=>{
  // Each field is [label, answer, optional rule]. Points are shared across a question's checks.
  const items=[
    {lesson:0,pages:'1',points:10,title:'发送时延与传播时延',
      prompt:'传输距离 1 000 km，信号传播速率 2 × 10⁸ m/s。第一组发送 10⁷ bit，速率 100 kbit/s。第二组发送 10³ bit，速率 1 Gbit/s。按每个空标注的单位填写数值。',
      fields:[['① 发送时延（s）','100'],['① 传播时延（ms）','5'],['② 发送时延（μs）','1'],['② 传播时延（ms）','5']],
      hint:'想象一列火车。整列车驶出车站需要多久？车头跑完全程又需要多久？先把 km 化为 m。',
      why:'发送看数据量 ÷ 发送速率，两次分别为 10⁷ ÷ 10⁵ = 100 s 和 10³ ÷ 10⁹ = 1 μs。传播看距离 ÷ 传播速率，均为 10⁶ ÷ (2 × 10⁸) = 5 ms。第一组耗时主要在发送，第二组主要在传播。'},
    {lesson:6,pages:'1–2',points:10,title:'从路由表选出下一跳',
      prompt:'路由器依次收到发往下面三个地址的分组。根据路由表，为每个分组填入下一跳的 IP 地址。',
      table:[['目的网络','下一跳'],['192.168.0.0/20','10.0.1.1'],['192.168.3.0/24','10.0.1.2'],['172.16.0.0/16','10.0.2.1'],['默认','202.99.1.1']],
      fields:[['192.168.3.10','10.0.1.2'],['172.16.5.20','10.0.2.1'],['220.18.6.9','202.99.1.1']],
      hint:'每条表项都用自己的掩码与目的 IP 按位与，再从命中项中选出前缀最长的一条。',
      why:'192.168.3.10 同时命中 /20 和 /24，后者更具体。172.16.5.20 的前 16 位匹配 172.16.0.0/16。220.18.6.9 只能走默认路由。'},
    {lesson:4,pages:'2',points:20,title:'给四个部门分配子网',
      prompt:'从 192.168.10.0/24 的起点，按 A、B、C、D 顺序连续分配尽可能小的子网。每行填主机位数、掩码末段、网络地址末段和可用地址的起止末段。例如 /26 的掩码末段填 192。',
      groups:['A · 30 台','B · 20 台','C · 12 台','D · 8 台'],
      fields:[[5,224,0,1,30],[5,224,32,33,62],[4,240,64,65,78],[4,240,80,81,94]].flatMap(row=>
        row.map((v,i)=>[['主机位','掩码末段','网络末段','首个可用','末个可用'][i],String(v)])),
      hint:'找最小 h 使 2ʰ − 2 ≥ 主机数。每块占 2ʰ 个地址，掩码末段为 256 − 块长。',
      why:'A、B 各留 5 个主机位，向 /24 借 3 位得到 /27，每块 32 个地址。C、D 各留 4 位，借 4 位得到 /28，每块 16 个。四块起点为 .0、.32、.64、.80，去掉首尾即得可用范围。'},
    {lesson:8,pages:'3',points:10,title:'经过 NAT 后，源地址变成什么',
      prompt:'H（192.168.0.3）经 R2 上网。R2 内网接口为 192.168.0.1，外网接口与 R1 的 195.123.0.34/30 直连。按题意，R2 用自己的外网接口地址做源 NAT。填写完整 IP。',
      fields:[['进入 R2 前的源地址','192.168.0.3'],['外网链路的网络地址','195.123.0.32'],['外网链路的广播地址','195.123.0.35'],['离开 R2 时的源地址','195.123.0.33']],
      hint:'先求出 /30 这四个地址，去掉首尾，再排除 R1 已占用的地址。',
      why:'195.123.0.32 到 .35 中，只有 .33 和 .34 可供接口使用。R1 占 .34，R2 只能用 .33。H 发出的分组经 R2 转换后，源 IP 改为 195.123.0.33。'},
    {lesson:2,pages:'4',points:10,title:'按位与求网络地址',
      prompt:'一台主机的 IP 是 183.80.72.48，掩码为 255.255.192.0。先把掩码换成前缀，再求网络地址。',
      fields:[['前缀长度','18','prefix'],['网络地址（不带前缀）','183.80.64.0']],
      hint:'掩码第三段 192 写成二进制为 11000000。IP 第三段应该保留哪几位？',
      why:'前两段全保留。第三段 72 为 01001000，与 11000000 相与得到 01000000，即 64。第四段全部清零。'},
    {lesson:3,pages:'4–5',points:10,title:'为主机 H 配置默认网关',
      prompt:'H 的地址为 192.168.1.60。H 与路由器的 192.168.1.62/27 接口经交换机接入同一子网，使用相同前缀。路由器另一侧接口连接外网。填写完整地址。',
      fields:[['H 的子网掩码','255.255.255.224'],['共同的网络地址','192.168.1.32'],['H 的默认网关','192.168.1.62']],
      hint:'网关要能从 H 所在的链路直接到达。先确认 .60 和 .62 对应的网络地址相同。',
      why:'/27 的末段为 11100000，十进制是 224。步长 32，.60 和 .62 都在 .32 到 .63 内。H 把发往其他网络的分组交给本侧接口 .62。'},
    {lesson:5,pages:'5–6',points:10,title:'恰好分成三个子网',
      prompt:'把一个 CIDR 地址块完整、无重叠地分为三个子网，已知一块为 192.168.9.128/26。原题未指定母网。请分两种情况选出不可能成为其余子网的选项，多个编号用逗号分隔。',
      table:[['① 192.168.9.0/25','② 192.168.9.0/26'],['③ 192.168.9.192/26','④ 192.168.9.192/27']],
      fields:[['按解析假设母网为 .0/24','2,4','set'],['不限定母网时，始终不可能的选项','2','set']],
      hint:'先画出 .128 到 .191。剩下两个子网每个都只能占一段连续地址。再试着把母网缩成 .128/25。',
      why:'按 /24，剩下的两块只能是 .0/25 与 .192/26。若母网是 .128/25，则 ④ 能与 .224/27 一起补齐。② 和已知块若共存，母网至少覆盖整个 /24，空出的 .64–.127 和 .192–.255 无法由一块补齐。'},
    {lesson:7,pages:'6–7',points:6,title:'更新 RIP 路由表',
      prompt:'A 收到邻居 B 的通告，到 B 的代价为 1。根据表格填写 A 更新后的六行。假设等距保留原路由。每空填“距离 下一跳”，例如 3 C。',
      table:[['网络','A 原表','B 通告距离'],['NET1','4 A','—'],['NET2','6 C','5'],['NET3','—','6'],['NET4','8 B','4'],['NET5','9 E','3'],['NET6','5 F','7']],
      fields:['4 A','6 C','7 B','5 B','4 B','5 F'].map((v,i)=>['NET'+(i+1),v,'rip']),
      hint:'先让 B 的每行距离加 1。依次判断是否为新网络、是否已经走 B、经 B 是否更短。',
      why:'NET1 未通告，NET2 同距，均保留。NET3 是新项，NET4 本来就走 B，NET5 改走 B 更近。NET6 经 B 要 8 跳，比原来远。'},
    {lesson:1,pages:'7–8',points:6,title:'交换机学习与转发',
      prompt:'按原图，端口 1 接路由器，2 接 A，3 接 B，4 接 C，5 接 D。交换表初始为空，所有端口处于同一 VLAN。按顺序填每次新增的源端口和所有转发端口，多个端口用逗号分隔。原解析另设端口编号，可在动画里对照。',
      groups:['① D → A','② A → B','③ C → D'],
      fields:[['学到 D 在','5'],['转发到','1,2,3,4','set'],['学到 A 在','2'],['转发到','1,3,4,5','set'],['学到 C 在','4'],['转发到','5','set']],
      hint:'每次先记下源主机从哪个端口来，再查询目的主机。保留前一帧学到的表项。',
      why:'D 从 5 进入，A 未知，向其余四口泛洪。A 从 2 进入，B 仍未知，再次泛洪。C 从 4 进入，D 已学到在 5，所以仅发往 5。'},
    {lesson:9,pages:'8',points:4,title:'从 TCP 序号反推字节数',
      prompt:'A 连续发送两个纯数据段，SEQ 分别为 50、150。B 按序完整接收，收到第二段后回 ACK 260。填入十进制数值。',
      fields:[['第一段长度（字节）','100'],['第一段后的 ACK','150'],['第二段长度（字节）','110']],
      hint:'确认号表示下一个期望收到的字节序号。把两个段画成左闭右开的区间。',
      why:'第一段覆盖 50 到 149，共 150 − 50 = 100 字节，此时期待 150。第二段覆盖 150 到 259，共 260 − 150 = 110 字节。'},
    {lesson:10,pages:'8–9',points:4,title:'IPv6 展开与零压缩',
      prompt:'将 110::1:5 展开成八组，每组写满四位。再把 35CE:0000:0000:CD30:61AB:0000:0000:0000 压缩为最简形式。字母大小写均可。',
      fields:[['第一问 · 完整写法','0110:0000:0000:0000:0000:0000:0001:0005'],['第二问 · 最简写法','35ce:0:0:cd30:61ab::']],
      hint:'数出 :: 两侧共有几组，用 8 减去这个数。压缩时先去组内前导零，再找最长的连续全零组。',
      why:'第一问有三个显式组，补入五组 0000。第二问中间有两组零，末尾有三组零，故只把末尾三组写成 ::。'}
  ]

  const key='learningSpeed:network-paper-v1'
  let number=1,saved=true,answers=[]
  const clean=v=>v.normalize('NFKC').trim().toLowerCase()
  function correct([,answer,rule],input){
    const value=clean(input)
    if(!value)return false
    if(rule==='set')return value.replace(/[、,\s]+/g,'').split('').sort().join('')===answer.replaceAll(',','')
    if(rule==='prefix')return value.replace(/^\//,'')===answer
    if(rule==='rip')return value.replace(/[、,\s]+/g,'')===clean(answer).replace(' ','')
    if(/^\d+$/.test(answer))return /^\d+(?:\.0+)?$/.test(value)&&Number(value)===Number(answer)
    return value===clean(answer)
  }
  function select(n){
    if(n!==undefined)number=Number.isInteger(n)&&n>=1&&n<=items.length?n:1
  }
  function load(){
    let source
    try{source=JSON.parse(localStorage.getItem(key))}catch{saved=false}
    select(source?.number)
    answers=items.map((q,i)=>{
      const entry=source?.answers?.[i]
      const values=q.fields.map((_,j)=>{
        const v=entry?.values?.[j]
        return typeof v==='string'?v.slice(0,64):''
      })
      return {values,checked:entry?.checked===true}
    })
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify({number,answers}));saved=true}catch{saved=false}
  }
  load()
  function count(i){
    return items[i].fields.filter((field,j)=>correct(field,answers[i].values[j])).length
  }
  function summary(){
    let complete=0,score=0
    const numbers=items.map((item,i)=>{
      const a=answers[i],hits=a.checked?count(i):0
      score+=hits/item.fields.length*item.points
      const passed=hits===item.fields.length
      if(passed)complete++
      const status=passed?'已全对':a.checked?'待订正':a.values.some(Boolean)?'已填写':'未做'
      return `<button type="button" data-do="paper:${i+1}" data-state="${status}" ${number===i+1?'aria-current="step"':''} title="${item.title} · ${status}" aria-label="第 ${i+1} 题 ${item.title} ${status}">${i+1}${passed?icon('check',14):''}</button>`
    }).join('')
    return `<div class="line"><small>已全对 ${complete} / ${items.length} 题</small><b>自测 ${+score.toFixed(1)} / 100 分</b></div>
      <div class="cn-nos">${numbers}</div>`
  }
  function feedback(){
    const q=items[number-1],a=answers[number-1],hits=count(number-1)
    if(!a.checked)return ''
    return `<b>${hits===q.fields.length?'本题全对！':'已答对 '+hits+' / '+q.fields.length+' 空，可修改后再核对。'}</b>
      <p>${q.why}</p>`
  }
  function fields(q,a){
    const groupSize=q.fields.length/(q.groups?.length||1)
    const labels=q.groups||['']
    return labels.map((label,i)=>`<fieldset class="cn-fields" style="--columns:${Math.min(groupSize,5)}">
      ${label?`<legend>${label}</legend>`:''}
      ${q.fields.slice(i*groupSize,(i+1)*groupSize).map(([title,value],j)=>{
        const id=i*groupSize+j
        const attrs=`data-field="${id}" autocomplete="off" maxlength="64" spellcheck="false"`
        const control=value.includes(':')?`<textarea ${attrs} rows="2">${esc(a.values[id])}</textarea>`:
          `<input ${attrs} ${/^\d+$/.test(value)?'inputmode="numeric"':''} value="${esc(a.values[id])}">`
        return `<label>${title}${control}<small></small></label>`
      }).join('')}</fieldset>`).join('')
  }
  function page(){
    const q=items[number-1],a=answers[number-1]
    const table=q.table?`<div class="scroll"><table>${q.table.map((row,i)=>{
      const tag=i||!q.table[2]?'td':'th'
      return '<tr>'+row.map(cell=>`<${tag}>${cell}</${tag}>`).join('')+'</tr>'
    }).join('')}</table></div>`:''
    return `<section class="cn-paper">
      <div class="line"><button class="back" data-do="home">${icon('back')}计算机网络</button>
        <button class="textbtn" data-do="library:course">${icon('download',17)} 原卷下载</button></div>
      <div class="cn-paper-head"><h1>原卷带练</h1><small>2026 计算机网络 · 共 11 道大题</small></div>
      <div class="cn-index">${summary()}</div>
      <form class="panel">
        <div class="line responsive"><h2>${number}. ${q.title}</h2><small>原卷第 ${q.pages} 页 · ${q.points} 分</small></div>
        <p>${q.prompt}</p>${table}
        <details><summary>先看一点提示</summary><p>${q.hint}</p></details>
        ${fields(q,a)}
        <div class="row cn-check">
          <button type="submit" class="btn primary">${icon('check')}核对本题</button>
          <button type="button" class="textbtn" data-do="lesson:${q.lesson}">${icon('play')} 看动画推导</button>
          <button type="button" class="textbtn" id="cnClear">清空本题</button>
        </div>
        <div class="cn-feedback" role="status"></div>
        <div class="line cn-next">
          <button type="button" data-do="paper:${number-1}" class="btn" ${number===1?'disabled':''}>${icon('back',16)}上一题</button>
          ${number===items.length?'<button type="button" data-do="paper:1" class="btn">回到首题</button>':
            `<button type="button" data-do="paper:${number+1}" class="btn">下一题${icon('next',16)}</button>`}
        </div>
      </form>
      <p class="muted cn-note"></p>
      <small>按原卷各题分值分配，每题各空等权，核对后计分。这里只检查关键结果，考试时还需写出推导过程。</small>
    </section>`
  }
  function mount(){
    const root=document.querySelector('.cn-paper')
    const q=items[number-1],a=answers[number-1]
    const inputs=[...root.querySelectorAll('[data-field]')]
    function update(){
      save()
      root.querySelector('.cn-note').textContent=saved?'草稿保存在当前浏览器，独立于专项练习和进度码。':'当前浏览器仅能临时保存草稿。'
      root.querySelector('.cn-index').innerHTML=summary()
      const output=root.querySelector('.cn-feedback')
      output.innerHTML=feedback()
      inputs.forEach((input,i)=>{
        const field=q.fields[i],ok=correct(field,a.values[i])
        const label=input.parentElement
        label.dataset.mark=a.checked?ok?'pass':'fail':''
        input.setAttribute('aria-invalid',String(a.checked&&!ok))
        label.querySelector('small').textContent=!a.checked?'':ok?'✓ 正确':(a.values[i]?'请订正':'未填')+' · '+field[1]
      })
    }
    root.oninput=e=>{
      if(!e.target.matches('[data-field]'))return
      a.values[Number(e.target.dataset.field)]=e.target.value
      a.checked=false
      update()
    }
    root.querySelector('form').onsubmit=e=>{
      e.preventDefault()
      a.checked=true
      update()
      const first=inputs.find(input=>input.getAttribute('aria-invalid')==='true')
      if(first)first.focus()
      else root.querySelector('.cn-feedback').scrollIntoView({block:'nearest'})
    }
    root.querySelector('#cnClear').onclick=()=>{
      if(!window.confirm('清空这道题的填写内容和核对记录？'))return
      a.checked=false
      inputs.forEach((input,i)=>input.value=a.values[i]='')
      update()
      inputs[0].focus()
    }
    update()
  }
  return {items,correct,select,position:()=>number,page,mount}
})()
