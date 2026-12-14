;(() => {
  const {register,frame}=Lab
  const caption=text=>`<div class="na-caption">${text}</div>`
  const result=text=>`<div class="na-result">${text}</div>`
  const binary=n=>n.toString(2).padStart(8,'0')
  function bits(label,n,tone,until=8){
    return `<div class="na-bits"><b>${label}</b>${[...binary(n)].map((value,i)=>
      `<span class="na-${i<until?tone(i):'off'}">${i<until?value:'·'}</span>`).join('')}</div>`
  }
  // Each colored slice is as wide as its address range. Ranges include both ends.
  function strip(blocks,total=256) {
    return `<div class="na-strip">${blocks.map(([size,label,tone='free'])=>
      `<span class="na-${tone}" style="width:${size*100/total}%">${label}</span>`).join('')}</div>`
  }

  register([2],'第三个字节里的 72 去了哪里？',['按位与','步长法'],mode=>{
    const given=caption('183.80.72.48　∧　255.255.192.0')
    if(mode===1){
      const start=Math.floor(72/64)*64
      const blocks=[0,64,128,192].map(n=>[64,`${n}–${n+63}`])
      return [
        frame('找不满 255 的首个字节',given+result('256 − 192 = 64'),
          '前两段都被 255 原样保留。第三段的掩码是 192，所以每隔 64 开始一个新地址块。'),
        frame('从 0 起，每 64 个值一组',given+strip(blocks),
          '每块的起点都是 64 的整数倍。找小于或等于 72 的最大起点。'),
        frame('72 落在 64 到 127 之间',given+strip(blocks.map(([size,label],i)=>[size,label,i===1?'mint':'free']))+
          result(`183.80.${start}.0/18`),
          '第三段取本块起点 64，第四段清零。广播地址要取本块终点并把主机位填满，得到 183.80.127.255。')
      ]
    }
    const focus=(i,step)=>step===0?'off':i<2?'keep':step>=3?'clear':'off'
    return [
      ['找出需要展开的字节','前两段的掩码是 255，保留 183.80。末段的掩码是 0，清零。只需细看 72 和 192。','183.80.？.0'],
      ['划出网络位','192 = 128 + 64，写成二进制是 11000000。加上前两段的 16 位，前缀就是 /18。','16 + 2 = 18 个网络位'],
      ['前 2 位照抄','掩码为 1 的位置保留原值，所以第三段开头仍为 01。','保留 01'],
      ['后 6 位归零','72 = 64 + 8。8 对应的位置被 0 遮住，只剩权值 64 的那一位。','72 ∧ 192 = 64'],
      ['拼回网络地址','把第三段换成 64，第四段已归零。切换到步长法，可以从地址块起点复核。','183.80.64.0/18']
    ].map(([label,note,out],i)=>frame(label,given+
      bits('IP 72',72,j=>focus(j,i))+bits('掩码',192,j=>focus(j,i))+
      bits('结果',72&192,j=>focus(j,i),i<2?0:i===2?2:8)+result(out),note))
  })

  function topology(host,step) {
    const show=step===4&&host===60
    const device=(x,svg,name,active)=>`<g transform="translate(${x} 40)" class="na-${active?'on':'idle'}">
      ${svg}<text y="37">${name}</text></g>`
    return `<svg viewBox="0 0 340 88" class="na-topology" role="img" aria-label="主机 H 经交换机连接路由器的 .62 接口，另一条链路连接上游路由器">
      <path d="M41 40H301" class="na-link"/>
      ${show?'<path d="M301 40H121" class="na-flow" pathLength="100"/>':''}
      <text x="80" y="13">.1/30</text><text x="164" y="13">.62/27</text>
      ${[37,121].map((x,i)=>device(x,
        '<circle r="18"/><path d="M-10 0h20m-4-4 4 4-4 4m-12-8-4 4 4 4M0-10v20m-4-16 4-4 4 4M-4 6l4 4 4-4"/>',
        i?'路由器':'上游路由器',i&&step!==2)).join('')}
      ${device(211,'<rect x="-22" y="-12" width="44" height="24" rx="5"/><path d="M-13-2v5m8-5v5m8-5v5m8-5v5"/>','交换机',show)}
      ${device(301,'<rect x="-19" y="-14" width="38" height="24" rx="4"/><path d="M0 10v6m-11 0h22"/>','H · .'+host,step===2||show)}
    </svg>`
  }
  register([3],'网关要选哪一侧的接口？',['原图 · .60','变式 · .65'],mode=>{
    const host=mode===1?65:60,net=host&224
    const local=net===(62&224)
    const colors=i=>i<3?'keep':'off'
    const outline=caption('图中各地址的前三段均为 192.168.1')
    return [
      ['沿着交换机找接口','图中假定主机和本地路由器接口按同一子网配置。.1/30 标在上游链路上，先看连接交换机的 .62/27。',result('192.168.1.62/27')],
      ['把 /27 译成掩码','前三段共有 24 位，最后一段还需 3 个 1。128 + 64 + 32 = 224。',bits('掩码',224,colors)+result('255.255.255.224')],
      ['算主机所在网络',`保留 ${host} 的高 3 位，把低 5 位清零，得到 ${net}。每个子网含 32 个地址。`,
        bits('主机',host,colors)+bits('掩码',224,colors)+bits('网络',net,colors)+result(`192.168.1.${net}/27`)],
      ['核对路由器的网络号','同样保留 62 的高 3 位，得到 32。看两行着色的三位是否完全一致。',
        bits('主机',host,colors)+bits('接口',62,colors)+result(`主机网络 .${net}　${local?'＝':'≠'}　接口网络 .32`)],
      local?['默认网关是本地接口','两个网络号都为 .32。H 要发往其他网络时，帧经交换机送到该接口，IP 目的地址仍指向最终主机。',result('掩码 255.255.255.224 · 网关 192.168.1.62')]:
        ['换到 .65 后无法直接使用 .62','按 /27 配置时，.65 属于 .64–.95，.62 属于 .32–.63。此时要另找 .64/27 子网内提供转发的路由器接口。',result('192.168.1.64/27 ≠ 192.168.1.32/27')]
    ].map(([label,note,diagram],i)=>frame(label,outline+topology(host,i)+diagram,note))
  })

  // For the /24 exercise the four blocks lie wholly within one last octet.
  register([4],'用同一个 /24 试两种分法',['按需分配 VLSM','等分四块'],mode=>{
    const equal=mode===1
    let end=0
    const plans=[30,20,12,8].map((need,i)=>{
      const h=equal?6:Math.ceil(Math.log2(need+2))
      const size=2**h, start=end
      end+=size
      return {name:'ABCD'[i],tone:['mint','blue','amber','lilac'][i],need,h,size,start,prefix:32-h,last:end-1}
    })
    function diagram(count,active=count-1){
      const allocated=plans.slice(0,count)
      const used=count?allocated.at(-1).last+1:0
      const segments=allocated.map(p=>[p.size,p.name,p.tone])
      if(used<256)segments.push([256-used,'余 '+(256-used)])
      const rows=plans.map(({name,need,start,prefix,last},i)=>
        `<tr class="${i===active?'na-current':''}"><td>${name} · ${need} 台</td>${i<count?
          `<td>.${start}/${prefix}</td><td>.${start+1}–.${last-1}</td><td>.${last}</td>`:
          '<td>—</td><td>—</td><td>—</td>'}</tr>`).join('')
      return caption('192.168.10.0/24 · 下表省略前三段')+strip(segments)+
        `<div class="na-scroll"><table class="na-plan"><thead><tr><th>需求</th><th>网络</th><th>可用范围</th><th>广播</th></tr></thead><tbody>${rows}</tbody></table></div>`
    }
    const frames=[frame('确定分配条件',diagram(0)+result(equal?'256 ÷ 4 = 64':'2ʰ − 2 ≥ 主机数'),
      equal?'如果要求四个子网等大并覆盖整个 /24，就借 2 位，得到四个 /26。每块 64 个地址，可用 62 个。':
      '原卷解析采用可变长掩码。先分主机最多的 A，再分 B、C、D。每块都要为网络地址和广播地址各留一个位置。')]
    plans.forEach(({name,h,size,start,last,need,prefix},i)=>{
      const mask='255.255.255.'+(256-size)
      frames.push(frame(`${name} · 192.168.10.${start}/${prefix}`,diagram(i+1)+result(`借 ${prefix-24} 位 · 掩码 ${mask}`),
        `留 ${h} 位主机位，${size} − 2 = ${size-2} 个可用地址，满足 ${need} 台。起点 ${start} 是 ${size} 的倍数。广播地址的末段为 ${start} + ${size} − 1 = ${last}。`))
    })
    frames.push(frame('检查是否重叠或越界',diagram(plans.length,-1)+result(`已划分 ${end} 个地址 · 剩余 ${256-end} 个`),
      equal?'四块都用 255.255.255.192，最后一块恰好到 .255。等分适用于要求覆盖整个地址块且子网大小相同的情形。':
      'A、B 为 /27，C、D 为 /28。相邻块首尾相接，.96–.255 留待后续分配。若另有完整覆盖的要求，可对照等分方案。'))
    return frames
  })

  register([5],'三块子网能否拼满原网络？',['母网 /24','母网 /25','未给母网'],(mode=0)=>{
    const fixed=[64,'已知','blue'], outside=[128,'母网之外','outside']
    const left=[128,'① /25','mint'],right=[64,'③ /26','mint']
    const opt2=[64,'②','amber'],opt4=[32,'④','lilac']
    const gap=size=>[size,'缺','gap']
    const scale='<div class="na-scale"><span>.0</span><span>.64</span><span>.128</span><span>.192</span><span>.255</span></div>'
    const choices='<div class="na-choices"><span>① .0/25</span><span>② .0/26</span><span>③ .192/26</span><span>④ .192/27</span></div>'
    const initial=[[128,'待分'],fixed,[64,'待分']]
    const smaller=[outside,fixed,opt4,[32,'/27','mint']]
    const fails=[opt2,gap(64),fixed,gap(64)]
    const scenarios=[
      [
        ['先假定母网为 .0/24',initial,'已知 .128/26 占 64 个地址，覆盖 .128–.191。还要用两块子网恰好填满左右两段。'],
        ['试放 ② .0/26',fails,'② 只覆盖 .0–.63。剩下的 .64–.127 和 .192–.255 被已知子网隔开，最后一块无法同时覆盖。'],
        ['试放 ④ .192/27',[gap(128),fixed,opt4,gap(32)],'④ 占 .192–.223，还缺 .0–.127 和 .224–.255。两段不相邻，一块仍然填不满。'],
        ['母网为 /24 时，② 和 ④ 都不行',[left,fixed,right],'左边 128 个地址正好是 ① .0/25，右边 64 个地址正好是 ③ .192/26。原卷解析采用了这个前提。']
      ],[
        ['改用母网 .128/25',[outside,fixed,[64,'待分']],'母网只含 .128–.255，所以 .0–.127 不在分配范围内。右侧还剩 64 个地址。'],
        ['试放 ③ .192/26',[outside,fixed,right],'③ 一次就填完右边。连同已知子网只有两块，没留下第三块的位置。'],
        ['把右边平分成两块',[outside,fixed,opt4,[32,'待分']],'④ .192/27 覆盖 .192–.223，给最后一个子网留下 .224–.255。'],
        ['母网为 /25 时，④ 可以成立',smaller,'取 .128/26、.192/27、.224/27 共三块。64 + 32 + 32 = 128，刚好覆盖该母网。']
      ],[
        ['先找 ①、③ 成立的例子',[left,fixed,right],'原题没有写出母网前缀。只要能找到一种完整划分，就能说明该选项有可能。这里采用 .0/24。'],
        ['再找 ④ 成立的例子',smaller,'把母网设为 .128/25。④ 配上 .224/27，再加已知的 .128/26 就能拼满。'],
        ['② 要求母网至少包含整个 /24',[opt2,[64,'？'],fixed,[64,'？']],'若同时容纳 .0/26 和 .128/26，母网必须覆盖它们最小的公共地址块 .0/24，因为两者末字节第一位已经不同。'],
        ['未限定母网时，只有 ② 必不可能',fails,'即使母网更大，图中的两段空隙依然存在。最后一块子网必须连续且不能与已知子网重叠，因此无法填完两段。']
      ]
    ]
    return scenarios[mode].map(([label,blocks,note])=>frame(label,
      caption('192.168.9.128/26 · 已知 .128–.191')+scale+strip(blocks)+choices,note))
  })

  // Show how selecting a different run affects the canonical form (RFC 5952 §4).
  function groups(values,tone){
    return `<div class="na-groups">${values.map((text,i)=>
      `<span class="na-${tone(i)}" style="--na-i:${i}"><small>第 ${i+1} 组</small>${text}</span>`).join('')}</div>`
  }
  function zeroRuns(groups){
    const runs=[]
    for(let i=0;i<groups.length;){
      if(groups[i]!=='0'){i++;continue}
      const start=i
      while(groups[i]==='0')i++
      runs.push({start,end:i,length:i-start})
    }
    return runs
  }
  function tryCompression(values,runs,best){
    const option=(run,label)=>{
      const ok=run===best
      const answer=run?values.slice(0,run.start).join(':')+'::'+values.slice(run.end).join(':'):values.join(':')
      const hint=ok?'符合规范。':!run?'还可以用 :: 缩短。':run.length===1?'单个零组应写成 0。':
        run.length===best.length?'一样长时优先压缩左边。':'应压缩更长的连续零组。'
      return `<label><input type="radio" name="na-run">${label}
        <span class="na-feedback ${ok?'good':'bad'}">${answer} · ${hint}</span></label>`
    }
    return `<fieldset class="na-trial"><legend>选一段试用 :: 压缩</legend>
      ${runs.map(r=>option(r,r.length===1?`第 ${r.end} 组`:`第 ${r.start+1}–${r.end} 组`)).join('')}${option(null,'保留所有组')}</fieldset>`
  }
  register([10],'IPv6 的双冒号占几组？',['还原','压缩','并列最长','孤立零组'],(mode=0)=>{
    if(mode===0){
      const source='110::1:5'
      const [left,right]=source.split('::').map(part=>part.split(':'))
      const missing=8-left.length-right.length
      const filled=[...left,...Array(missing).fill('0'),...right]
      const full=filled.map(n=>n.padStart(4,'0'))
      const gap=i=>i>=left.length&&i<left.length+missing
      return [
        ['把两端对齐到 8 个位置',filled.map((n,i)=>gap(i)?'？':n),'110::1:5','IPv6 共 128 位，分成 8 组，每组 16 位。双冒号左边有一组，右边有两组。'],
        ['算出省掉了几组',filled.map((n,i)=>gap(i)?'·':n),'8 − 1 − 2 = 5 组','双冒号代表的零组数由两边剩下的组数决定。这里从第 2 组到第 6 组都要补零。'],
        ['把 5 个空位填上 0',filled,filled.join(':'),'现在有 8 组、7 个分隔冒号。每组可继续补足四位十六进制数字。'],
        ['每组补足四位',full,full.join(':'),'只往左边补零。110 变为 0110，1 和 5 分别补成 0001 和 0005。']
      ].map(([label,values,out,note],step)=>frame(label,caption('原题　'+source)+
        groups(values,i=>gap(i)?step?'keep':'off':step===3?'blue':'off')+result(out),note))
    }
    const source=[
      '35CE:0000:0000:CD30:61AB:0000:0000:0000',
      '2001:0DB8:0000:0000:0001:0000:0000:0001',
      '2001:0DB8:0000:000A:0001:0002:0003:0004'
    ][mode-1]
    const full=source.split(':'), short=full.map(n=>parseInt(n,16).toString(16))
    const runs=zeroRuns(short)
    // Retain the first longest run, and never shorten an isolated zero.
    const best=runs.reduce((winner,r)=>r.length>(winner?.length??1)?r:winner,null)
    const candidate=i=>runs.find(r=>i>=r.start&&i<r.end)
    const final=best?short.slice(0,best.start).join(':')+'::'+short.slice(best.end).join(':'):short.join(':')
    const explanation=[
      '前一段长 2 组，末尾长 3 组。只把末尾三组压成 ::，保留前面两个单独写出的 0。',
      '两段都是 2 组。并列时取靠左的一段，右边仍写成 0:0。',
      '唯一的零组在第 3 组。规范简写不能用 :: 代替单独一组 0，保留这个 0。'
    ][mode-1]
    return [
      frame('确认有 8 组',groups(full,()=> 'off')+result(source),'先按冒号把地址分成八组。每组单独去掉前导零，组内和末尾有意义的零不能删。'),
      frame('去前导零，字母改小写',groups(short,i=>short[i]===full[i]?'off':'keep')+result(short.join(':')),
        '每个 0000 先缩成 0。十六进制字母按 RFC 5952 写成小写，大小写不会改变地址的数值。'),
      frame('标出连续的零组',groups(short,i=>candidate(i)?'blue':'off')+tryCompression(short,runs,best),
        '一个地址最多使用一次 ::。选出最长的连续零段，如果并列就选最靠左的一段。只有单个零组时保留 0。'),
      frame(best?`压缩第 ${best.start+1}–${best.end} 组`:'无需使用双冒号',
        groups(short,i=>best&&candidate(i)===best?'keep':'off')+result(final),explanation)
    ]
  })
})()
