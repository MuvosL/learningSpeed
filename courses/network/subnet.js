const SubnetLab=(()=>{
  const presets=[
    ['按位与','183.80.72.48',18,2],['网关','192.168.1.60',27,3],
    ['VLSM','192.168.10.64',28,4],['完整覆盖','192.168.9.128',26,5],
    ['NAT','195.123.0.34',30,8]
  ]
  let selected=0,ip=presets[0][1],prefix=presets[0][2]
  function select(i){
    if(!presets[i])return
    selected=i
    ;[,ip,prefix]=presets[i]
  }
  // Use exact integer arithmetic up to 2^32 so /0 and the top half of IPv4 work alike.
  const dotted=n=>[24,16,8,0].map(k=>Math.floor(n/2**k)%256).join('.')
  function calculate(address,p){
    const parts=address.trim().split('.')
    if(parts.length!==4||parts.some(v=>!/^(?:0|[1-9]\d{0,2})$/.test(v)||Number(v)>255)
       ||!Number.isInteger(p)||p<0||p>30)return null
    const n=parts.reduce((a,b)=>a*256+Number(b),0)
    const size=2**(32-p),start=Math.floor(n/size)*size,end=start+size-1
    return {mask:dotted(2**32-size),network:dotted(start),broadcast:dotted(end),
      first:dotted(start+1),last:dotted(end-1),size,role:n===start?'网络地址':n===end?'广播地址':'主机地址'}
  }
  function result(){
    const data=calculate(ip,prefix)
    if(!data)return '<p class="cn-error">请输入四段十进制数，每段 0 到 255，不加前导零。例如 192.168.1.60</p>'
    const rows=[['IP',ip.trim()],['掩码',data.mask],['网络',data.network]]
    const octets=[0,1,2,3].map(i=>`<div class="cn-octet"><small>第 ${i+1} 段</small>
      ${rows.map(([name,value])=>{
        const number=value.split('.')[i]
        const bits=Number(number).toString(2).padStart(8,'0')
        return `<div><small>${name}</small>${[...bits].map((b,j)=>
          `<span class="${i*8+j<prefix?'cn-net':'cn-host'}">${b}</span>`).join('')}<b>${number}</b></div>`
      }).join('')}</div>`).join('')
    const facts=[['网络地址',data.network+'/'+prefix],['子网掩码',data.mask],['广播地址',data.broadcast],
      ['首个可用地址',data.first],['末个可用地址',data.last],['可用主机数',(data.size-2).toLocaleString('zh-CN')]]
    const i=Math.floor(prefix/8),step=256-Number(data.mask.split('.')[i])
    const value=Number(ip.split('.')[i]),low=Math.floor(value/step)*step
    return `<div class="row cn-legend"><span class="cn-net">网络位 ${prefix}</span><span class="cn-host">主机位 ${32-prefix}</span>
      <small>掩码为 1 就保留原位，为 0 就清零。</small></div>
      <div class="cn-bits">${octets}</div>
      <p class="cn-sum">第 ${i+1} 段的步长为 256 − ${256-step} = ${step}。${value} 落在 ${low} 到 ${low+step-1} 之间，网络地址的这一段取 <b>${low}</b>，后面各段清零。</p>
      <div class="cn-facts">${facts.map(([name,value])=>`<div><small>${name}</small><b>${value}</b></div>`).join('')}</div>
      <p>在 /${prefix} 下，<b>${esc(ip.trim())}</b> 是${data.role}。按普通子网的计算规则，共 2<sup>${32-prefix}</sup> 个地址，预留网络和广播两个地址。</p>`
  }
  function page(){
    return `<button type="button" class="back" data-do="home">${icon('back')}计算机网络</button>
      <section class="panel cn-subnet">
        <div class="line responsive"><h1>子网实验室</h1><button class="textbtn" data-do="lesson:${presets[selected][3]}">${icon('play')} 回看${presets[selected][0]}动画</button></div>
        <p class="muted">选取原卷里的地址，拖动前缀，观察哪几位被保留。这里按普通 IPv4 子网计算，范围为 /0 到 /30。</p>
        <div class="row cn-presets">${presets.map(([name],i)=>`<button class="btn" data-do="subnet:${i}" aria-pressed="${i===selected}">${name}</button>`).join('')}</div>
        <div class="cn-controls">
          <label>IPv4 地址<input id="cnIp" value="${esc(ip)}" maxlength="24" autocomplete="off" spellcheck="false"></label>
          <label>前缀长度 <output for="cnPrefix">/${prefix}</output><input id="cnPrefix" type="range" min="0" max="30" value="${prefix}"></label>
        </div>
        <div id="cnResult" aria-live="polite">${result()}</div>
      </section>`
  }
  function mount(){
    const root=document.querySelector('.cn-subnet')
    root.oninput=()=>{
      ip=root.querySelector('#cnIp').value
      prefix=Number(root.querySelector('#cnPrefix').value)
      root.querySelector('output').value='/'+prefix
      root.querySelector('#cnResult').innerHTML=result()
    }
  }
  return {select,page,mount,calculate}
})()
