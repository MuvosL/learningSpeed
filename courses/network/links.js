// All frames are independent snapshots. Scrubbing back never changes a later result.
;(() => {
  const {register,frame}=Lab
  const caption=(text)=>`<div class="nl-summary">${text}</div>`
  const board=(label,height,body)=>`<svg class="nl-diagram" viewBox="0 0 384 ${height}" role="img"
    aria-label="${label}" text-anchor="middle" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  const table=(headers,rows,focus=-1)=>`<div class="nl-grid"><table>
    <thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((row,i)=>`<tr class="${i===focus?'nl-active':''}">${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`
  function device(x,y,name,kind='host',tone='') {
    const icons={
      host:'<rect x="-21" y="-17" width="42" height="29" rx="4"/><path d="M-9 18H9M0 12V18M-20 5H20"/>',
      router:'<rect x="-22" y="-17" width="44" height="34" rx="11"/><path d="M-14-5H14L9-10M14 5H-14L-9 10"/>',
      server:'<rect x="-19" y="-19" width="38" height="37" rx="4"/><path d="M-19-7H19M-19 6H19M-13-13H-8M-13 0H-8M-13 12H-8"/>'
    }
    return `<g transform="translate(${x} ${y})" class="nl-device ${tone}">
      <g fill="var(--paper)" stroke="currentColor" stroke-width="2.5">${icons[kind]}</g>
      <text y="40">${name}</text></g>`
  }
  function wire(x,y,x2,y2,tone='') {
    const dx=x2-x,dy=y2-y
    return `<g class="nl-link ${tone}">
      <path stroke="currentColor" stroke-width="3" d="M${x} ${y}L${x2} ${y2}"/>
      ${tone ? `<g transform="translate(${x} ${y})"><circle r="6" class="nl-packet" fill="currentColor"
        stroke="var(--paper)" stroke-width="2" style="--dx:${dx}px;--dy:${dy}px"/></g>` : ''}
    </g>`
  }

  register([0],'首比特到达时，末比特发出了吗？',['100 kbit/s','1 Gbit/s'],v=>{
    // Work in whole microseconds. Time steps sample the two edges of the signal.
    const fast=v===1,send=fast?1:100000000,prop=5000
    const delays=fast?['10³ bit ÷ 10⁹ bit/s','1 μs','5.001 ms']:['10⁷ bit ÷ 10⁵ bit/s','100 s','100.005 s']
    const launch=[send,delays[1],'末比特离开发送端',fast?
      '只用 1 μs，全部数据就送上了链路。此时首比特只走了 200 m，离终点还很远。':
      '用了 100 s 才把全部数据送上链路。现在只需等末比特再走完 1 000 km。']
    const arrive=[prop,'5 ms','首比特到达接收端',fast?
      '虽然早已发完，首比特仍要走满 5 ms。末比特还要再走 1 μs。':
      '传过一个比特所需的传播时间是 10⁶ ÷ (2 × 10⁸) = 0.005 s。此时发送端仍在发送。']
    const mid=[prop/2,'2.5 ms','首比特走到中点',fast?
      '首尾只相距 200 m，图中把这段短脉冲放大了。此时所有数据都在路上。':
      '传播速度决定首比特走多远。走到一半时，发送端还在把后面的比特推上链路。']
    const start=[0,'0 s','整理单位，开始发送','距离 1 000 km = 10⁶ m，传播速度 2 × 10⁸ m/s。发送时延看数据量和发送速率，传播时延看距离和传播速度。']
    const finish=[send+prop,delays[2],'末比特到达，收齐数据',fast?
      '发送只需 1 μs，传播却要 5 000 μs。忽略排队与处理，总时延为 5.001 ms。':
      '发送 100 s，传播 5 ms。忽略排队与处理，总时延为 100.005 s。切换到高速情境再比一比。']
    const events=fast?[start,launch,mid,arrive,finish]:[start,mid,arrive,launch,finish]
    const position=t=>54+276*Math.max(0,Math.min(1,t/prop))
    return events.map(([time,stamp,label,note],i)=>{
      const prev=events[Math.max(0,i-1)][0]
      const pulse=t=>[position(t-send),Math.max(5,position(t)-position(t-send))]
      const [x,w]=pulse(time),[x0,w0]=pulse(prev)
      const lane=board('从发送端到接收端的 1 000 km 链路',93,`
        <path d="M54 44H330" stroke="var(--line)" stroke-width="12"/>
        <rect x="${x}" y="38" width="${w}" height="12" rx="4" fill="var(--v)" class="nl-pulse" style="--x0:${x0}px;--w0:${w0}px"/>
        ${device(30,44,'发送','host',time<send?'nl-from':'')}
        ${device(354,44,'接收','host',time>=prop?'nl-to':'')}
        <text x="192" y="23">1 000 km</text>
        <text x="192" y="80" class="nl-to">t = ${stamp}</text>`)
      const status=time===0?'首比特出发':time===finish[0]?'全部收齐':time<send?'仍在发送':time<prop?'全部在途':'只差尾部'
      const sent=time>=send?delays[1]:'？'
      const received=time>=prop?'5 ms':'？'
      return frame(label,lane+table(['时延','计算','结果'],[
        ['发送',delays[0],sent],['传播','10⁶ m ÷ (2 × 10⁸ m/s)',received]
      ],time===send?0:time===prop?1:-1)+caption(status+' · 事件按先后展示，间隔不等比例'),note)
    })
  })

  // The page 7 drawing and its answer use different port numbers.
  const portMaps=[{R:1,A:2,B:3,C:4,D:5},{R:5,A:1,B:2,C:3,D:4}]
  const hosts=['A','B','C','D']
  function transmit(ports,learned,from,to){
    learned[from]=ports[from]
    const known=learned[to]!==undefined
    const exits=known?[learned[to]]:[1,2,3,4,5].filter(n=>n!==ports[from])
    return {from,to,known,exits}
  }
  function switchGraph(ports,learned,from='',exits=[]){
    const stations=[
      ['R',36,39,103,39],['A',63,138,133,87],['B',192,138,192,88],
      ['C',321,138,251,87],['D',348,39,281,39]
    ]
    const hub=`<rect x="145" y="18" width="94" height="44" rx="10" fill="var(--soft)" stroke="var(--v)" stroke-width="2"/>
      <text x="192" y="46" class="nl-to">交换机</text>`
    const branches=stations.map(([name,x,y,px,py])=>{
      const input=name===from,output=exits.includes(ports[name])
      const tone=input?'nl-from':output?'nl-to':''
      return (input?wire(x,y,192,39,tone):wire(192,39,x,y,tone))+
        device(x,y,name==='R'?'路由器':name,name==='R'?'router':'host',tone)+
        `<g class="${tone}"><circle cx="${px}" cy="${py}" r="13" fill="var(--paper)" stroke="currentColor" stroke-width="1.8"/>
          <text x="${px}" y="${py+6}">${ports[name]}</text></g>`
    })
    const mac=Object.entries(learned).map(([name,port])=>name+'→'+port).join('　')||'空'
    return board('交换机各端口连接关系，蓝色为入端口，绿色为出端口',186,branches.join('')+hub)+caption('交换表　'+mac)
  }
  const switchSummary=event=>event.known?'单播至端口 '+event.exits[0]:'泛洪至端口 '+event.exits.join('、')
  function switchTrial(v,learned){
    const choose=(name,label,initial)=>`<label>${label}<select aria-label="${label}" name="${name}">
      ${hosts.map(h=>`<option ${h===initial?'selected':''}>${h}</option>`).join('')}</select></label>`
    return `<details class="nl-try" data-ports="${v}" data-learned="${Object.keys(learned).join('')}">
      <summary>自己发一帧，验证转发结果</summary>
      <div>${choose('source','源','B')}${choose('target','目的','D')}
      <button type="button" data-transmit="send">发送</button><button type="button" data-transmit="clear">清空表</button></div>
      <output aria-live="polite">从上面三帧结束时的交换表继续，也可以先清空。</output>
    </details>`
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-transmit]')
    if(!button)return
    const area=button.closest('.nl-try'),ports=portMaps[area.dataset.ports]
    const learned={},status=area.querySelector('output'),image=area.parentElement.querySelector('.nl-live')
    let from='',exits=[]
    if(button.dataset.transmit==='clear'){
      status.textContent='交换表已清空。试着让 D 发给 A。'
    }else{
      from=area.querySelector('[name=source]').value
      const to=area.querySelector('[name=target]').value
      if(from===to){status.textContent='请选两台不同的主机。';return}
      for(const h of area.dataset.learned)learned[h]=ports[h]
      const result=transmit(ports,learned,from,to)
      exits=result.exits
      status.textContent=`${from} 发往 ${to}，从端口 ${ports[from]} 进入，${switchSummary(result)}。`
    }
    area.dataset.learned=Object.keys(learned).join('')
    image.innerHTML=switchGraph(ports,learned,from,exits)
  })
  register([1],'先学源地址，再查目的地址',['原图端口','解析假设'],v=>{
    const ports=portMaps[v],learned={},events=[['D','A'],['A','B'],['C','D']]
    const rows=events.map(([a,b])=>[a+' → '+b,'—','—'])
    const view=(i=-1,from='',exits=[])=>switchGraph(ports,learned,from,exits)+table(['动作','学到的映射','转发端口'],rows,i)
    const frames=[frame('先核对端口号',view(),v?
      '此处复现讲义解析另设的端口，A、B、C、D 分别接 1、2、3、4，路由器接 5。请与原图分开计算。':
      '按第 7 页原图，路由器接 1，A、B、C、D 依次接 2、3、4、5。讲义解析另设了端口号，切换模式即可对照。')]
    events.forEach(([from,to],i)=>{
      const event=transmit(ports,learned,from,to)
      rows[i][1]=from+'→'+ports[from]
      frames.push(frame(`${from} → ${to}，学习入端口`,view(i,from),
        `蓝色链路送入这一帧。记下源地址 ${from} 来自端口 ${ports[from]}。查一查当前表里有没有目的地址 ${to}。`))
      rows[i][2]=event.exits.join('、')
      frames.push(frame(switchSummary(event),view(i,from,event.exits),event.known?
        `第一帧已学到 ${to}→${learned[to]}，只向端口 ${learned[to]} 转发。`:
        `表中没有 ${to}。向除入端口 ${ports[from]} 外的其余端口各发一份，包括连着路由器的端口。`))
    })
    frames.push(frame('三帧对照',`<div class="nl-live">${switchGraph(ports,learned)}</div>`+
      table(['动作','学到的映射','转发端口'],rows)+switchTrial(v,learned),
      `B 只收过帧，还没当过源地址。先让 B 给 D 发一帧，再让 A 发给 B，看看结果怎样改变。`))
    return frames
  })

  register([6],'比较每条路由的前缀长度',['192.168.3.10','172.16.5.20','220.18.6.9'],v=>{
    const target=['192.168.3.10','172.16.5.20','220.18.6.9'][v]
    const routes=[
      ['192.168.0.0',20,'10.0.1.1'],
      ['192.168.3.0',24,'10.0.1.2'],
      ['172.16.0.0',16,'10.0.2.1'],
      ['0.0.0.0',0,'202.99.1.1']
    ].map(([network,length,next])=>{
      const mask=Array.from({length:4},(_,i)=>256-2**(8-Math.max(0,Math.min(8,length-8*i))))
      const result=target.split('.').map((n,i)=>Number(n)&mask[i]).join('.')
      return {network,length,next,mask:mask.join('.'),result,match:result===network}
    })
    const hits=routes.filter(r=>r.match).sort((a,b)=>b.length-a.length)
    const best=hits[0]
    function view(step) {
      const focus=step===routes.length?routes.indexOf(best):step
      const rows=routes.map(({network,length,next,match,result},i)=>[
        `<div class="nl-prefix">${length?network+'/'+length:'默认 /0'}<i style="width:${length/32*100}%"></i></div>`,
        step<i?'—':(match?'✓ ':'× ')+(length?result:'任意目标'),next
      ])
      return caption('目的 IP　'+target)+table(['目的网络','按位与','下一跳'],rows,focus)+
        caption(step<0?'先找所有匹配项':step===routes.length?'下一跳　'+best.next:
          `掩码 /${routes[step].length}　${routes[step].mask}`)
    }
    const frames=[frame('先读目的地址',view(-1),'依次用三条具体路由的掩码和目的 IP 做按位与。结果等于该行目的网络时才匹配。')]
    routes.forEach(({length,match,result,network},i)=>{
      frames.push(frame(`/${length}　${match?'匹配':'不匹配'}`,view(i),length?
        `按位与得到 ${result}，与 ${network}${match?' 相同，保留候选。':' 不同，排除这一项。'}`:
        '默认路由的前缀长度为 0，能匹配任意地址。任何匹配的具体路由都比它优先。'))
    })
    return frames.concat(frame('最长匹配前缀为 /'+best.length,view(routes.length),[
      '/20 和 /24 都匹配，/24 固定的位数更多，走 10.0.1.2。',
      '只有 172.16.0.0/16 比默认路由更具体且匹配，走 10.0.2.1。',
      '三条具体路由都不匹配，按默认路由转发给 202.99.1.1。'
    ][v]))
  })

  register([7],'把 B 通告的距离换成 A 的距离',['原题','变式 · 经 B 变远'],v=>{
    const old=[[4,'A'],[6,'C'],null,[8,'B'],[9,'E'],[5,'F']]
    const report=[null,5,6,v?10:4,3,7]
    const rowText=pair=>pair?pair.join(' · '):'—'
    const rows=old.map((entry,i)=>['NET'+(i+1),rowText(entry),report[i]??'—','—',i===0?rowText(entry):'？'])
    const view=(i=-1)=>caption('A　←　1 跳　→　B　←　通告距离　→　目标')+
      table(['网络','原表','B 报','加 1','新表'],rows,i)
    const frames=[frame('把两张表按目的网络对齐',view(),
      (v?'变式把 B 到 NET4 的距离改为 10。':'')+'原表和新表写作“距离 · 下一跳”。本次通告未提到 NET1，先保留 4 · A。')]
    report.forEach((metric,i)=>{
      if(metric===null)return
      const candidate=Math.min(16,metric+1)
      const name=rows[i][0],previous=old[i]
      let chosen=previous,reason,verb
      if(!previous){
        chosen=[candidate,'B'];verb='新增'
        reason='原表没有这一项，新增经 B 的可达路由。'
      }else if(previous[1]==='B'){
        chosen=[candidate,'B'];verb='更新'
        reason=`原下一跳就是 B，跟着它的通告更新。${candidate>previous[0]?'即使变远，也要':'这次距离缩短，'}把 ${previous[0]} 改为 ${candidate}。`
      }else if(candidate<previous[0]){
        chosen=[candidate,'B'];verb='改走 B'
        reason=`候选距离 ${candidate} 小于原距离 ${previous[0]}，改走更近的 B。`
      }else{
        verb='保留'
        reason=`候选距离 ${candidate} ${candidate===previous[0]?'等于':'大于'}原距离 ${previous[0]}，保留原下一跳 ${previous[1]}。`
      }
      rows[i][3]=candidate
      rows[i][4]=rowText(chosen)
      frames.push(frame(name+' · '+verb,view(i),`${metric} + 1 = ${candidate}。${reason}`))
    })
    frames.push(frame('读最右列，写回路由表',view(),
      `NET3 是新条目，NET4 仍经 B，距离为 ${rows[3][3]}。NET5 从 E 改走 B，距离降到 4。NET2 和 NET6 保留原路。`))
    return frames
  })

  register([8],'跟着分组穿过 NAT 路由器',['出网 · 改源地址','回包 · 改目的地址'],v=>{
    // The topology is drawn in the same orientation as the PDF, with H on the right.
    const nodes=[['服务器','server'],['R1','router'],['R2','router'],['H','host']]
    const xs=[35,137,247,349]
    function path(from,to){
      const links=xs.slice(1).map((x,i)=>{
        if(from===i&&to===i+1)return wire(xs[i],30,x,30,'nl-to')
        if(from===i+1&&to===i)return wire(x,30,xs[i],30,'nl-to')
        return wire(x,30,xs[i],30)
      }).join('')
      return board('从左至右为公网服务器、R1、NAT 路由器 R2 和内网主机 H',79,links+
        nodes.map(([name,type],i)=>device(xs[i],30,name,type,i===to?'nl-to':'')).join(''))
    }
    const local='192.168.0.3',outside='195.123.0.33'
    const header=(ip,changed)=>table(['源 IP','目的 IP'],[
      v?['公网服务器',ip]:[ip,'公网服务器']
    ],changed?0:-1)
    if(v){
      const mapping=caption(`R2 的已有映射　${outside} ↔ ${local}`)
      return [
        frame('服务器把回复发往外网地址',path(0,1)+header(outside)+mapping,
          '假设出网时已经建立映射，这里只展示地址。服务器看到的请求来自 195.123.0.33，所以回复发往这个地址。'),
        frame('R2 在外侧收到回复',path(1,2)+header(outside)+mapping,
          'R1 转发分组，R2 根据已有映射找到原来的内网主机 H。'),
        frame('R2 改写目的 IP',path(2,3)+header(local,true)+mapping,
          '把目的地址改回 192.168.0.3，转发给 H。回包的源仍是公网服务器。')
      ]
    }
    const block=table(['网络地址','R2 外侧','R1 接口','广播地址'],[['.32','.33','.34','.35']])
    return [
      frame('H 发往公网',path(3,2)+header(local)+caption('H 的网关　192.168.0.1'),
        '出发时源 IP 是 H 自己的 192.168.0.3。网关地址只负责指向下一跳，不填入源地址栏。'),
      frame('先算 /30 的四个地址',path(-1,2)+block+caption('195.123.0.32/30'),
        '按原题解析，把 195.123.0.34/30 视为 R1 的接口地址。每块有 4 个地址，34 所在的块从 32 开始。'),
      frame('找出 R2 的外网地址',path(-1,2)+block+caption('R2 外网接口　'+outside),
        '去掉网络地址 .32 和广播地址 .35。R1 已占用 .34，留给 R2 的只有 .33。'),
      frame('R2 改写源 IP',path(2,1)+header(outside,true)+caption(`${local} → ${outside}`),
        '假定 R2 用出口接口地址做源 NAT。它把分组源 IP 改成 195.123.0.33，并记录映射。目的 IP 保持不变。'),
      frame('服务器看到谁？',path(1,0)+header(outside)+caption('源 IP　'+outside),
        '源 IP 仍是 195.123.0.33。R1 在本题只转发，不再转换地址。切到回包模式，观察目的地址怎样改回去。')
    ]
  })

  register([9],'按字节编号，找第一个缺口',['原题 · 按序到达','变式 · 第二段先到'],v=>{
    const start=50,next=150,end=260
    const split=(next-start)/(end-start)*100
    function view(first,second,math){
      const ack=first?second?end:next:start
      const at=(ack-start)/(end-start)*100
      const segment=(a,b,received)=>`<div class="${received?'nl-received':''}">${a}–${b-1}<small>${received?'已收到':'待接收'}</small></div>`
      return caption('接收方 B 的字节序号')+`<div class="nl-bytes">
        <div class="nl-ticks"><span>${start}</span><span style="left:${split}%">${next}</span><span>${end}</span></div>
        <div class="nl-segments" style="grid-template-columns:${split}% 1fr">${segment(start,next,first)}${segment(next,end,second)}</div>
        <div class="nl-ack" style="left:${at}%"><b>ACK ${ack}</b></div></div>`+caption(math)
    }
    const initial=frame('标出两个段的起点',view(false,false,'第一段从 50 开始，第二段从 150 开始'),
      '假定两段只携带数据，B 正在等序号 50。已知按序收齐这两段后的累计确认号为 260。')
    if(v)return [
      initial,
      frame('先收到 150–259',view(false,true,'已缓存 110 字节，但序号 50 还没到'),
        '变式假设 B 缓存乱序报文。第二段虽然到了，但前面还有缺口，累计确认号仍为 50。'),
      frame('缺口补齐，直接确认到 260',view(true,true,'连续收到 50–259，下一字节为 260'),
        '第一段补齐后，缓存的第二段也连起来了。累计确认号从 50 跳到 260。')
    ]
    return [
      initial,
      frame('计算第一段长度',view(false,false,'150 − 50 = 100 字节'),
        '第一段从 50 开始，到 149 结束。第二段的起点 150 不属于第一段，用两个起点相减即可。'),
      frame('第一段到达，ACK 为 150',view(true,false,'已收到 50–149，下一字节为 150'),
        '确认号表示下一个期望的字节序号。收到 149 后，B 应回复 ACK 150。'),
      frame('第二段到达，ACK 为 260',view(true,true,'260 − 150 = 110 字节'),
        '第二段从 150 到 259，共 110 字节。检查两段合计为 100 + 110 = 210 字节，恰好等于 260 − 50。')
    ]
  })
})()
