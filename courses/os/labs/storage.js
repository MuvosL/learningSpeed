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
;(() => {
  const {register,frame,action,stat,chips}=Lab
  register([16],'选择 5 · 看哪一列决定淘汰？',['NRU','FIFO','LRU'],v=>{
    const data=[[0,126,279,'00'],[1,230,260,'10'],[2,120,272,'11'],[3,160,280,'11']]
    const column=[3,1,2][v],headers=['页号','装入','上次引用','R / M']
    const rule=['按 00、01、10、11 的顺序选首个非空类。','比较装入时间，数值越小表示进来越早。','比较最近访问时间，数值越小表示越久未用。'][v]
    const frames=[]
    for(let i=0;i<=data.length;i++){
      const best=i?data.slice(0,i).reduce((a,b)=>a[column]<=b[column]?a:b):null
      const heading=i===4?'淘汰页 '+best[0]:i?'检查页 '+(i-1):'页框已满，要调入新页'
      const rows=[headers,...data].map((row,j)=>row.map((x,k)=>
        k===column||j===i&&i?'<b class="cue">'+x+'</b>':x))
      frames.push(frame(heading,table(rows)+stat([['比较字段',headers[column]],['当前候选',best?'页 '+best[0]:'—']]),
        i?('已检查前 '+i+' 行，最小值为 '+best[column]+'，对应页 '+best[0]+'。'+(i===4?'切换算法，从相同的原表重新判断。':'')):rule))
    }
    return frames
  })
  register([17,18,19],'页面置换 · 3 个页框',algs,(v,seq)=>{
    const input=sequences[seq]
    const rows=simulate(v,seq)
    const comparison=algs.map((a,j)=>{
      const misses=simulate(j,seq).at(-1).faults
      return [a,misses,input.length-misses,Number((misses*100/input.length).toFixed(2))+'%']
    })
    return rows.map((r,i)=>{
      const cells=input.map((page,j)=>action('seek:'+(j+1),page,`class="${j+1===i?'now':''}"`))
      const history=[['访问',...cells],...[0,1,2].map(k=>['框 '+(k+1),...input.map((_,j)=>j<i?rows[j+1].frame[k]??'–':'·')]),
        ['结果',...input.map((_,j)=>j>=i?'·':rows[j+1].hit?'<span class="good">中</span>':'<span class="bad">缺</span>')]]
      const changed=r.frame.findIndex((p,j)=>i && p!==rows[i-1].frame[j])
      return frame(i?`访问页 ${input[i-1]} · ${r.hit?'命中':'缺页'}`:'点击访问序列跳到任意一步',
        chips(r.frame.map(p=>p===null?'空框':'页 '+p),r.hit?r.frame.indexOf(input[i-1]):changed,'frames')+
        table(history)+stat([['累计缺页',r.faults+' 次'],['缺页率',i?(100*r.faults/i).toFixed(1)+'%':'—']])+
        '<details class="method"><summary>对照三种算法的最终结果</summary>'+
        table([['算法','缺页','命中','缺页率'],...comparison])+'</details>',r.why)
    })
  })
  function table(rows){
    return '<div class="scroll"><table>'+rows.map(row=>'<tr>'+row.map((cell,i)=>i?'<td>'+cell+'</td>':'<th>'+cell+'</th>').join('')+'</tr>').join('')+'</table></div>'
  }
  function platter(order,position,previous){
    const n=order.length,angle=360/n
    const rings=Array.from(order,(c,i)=>{
      const rad=(i+.5)*angle*Math.PI/180
      return `<circle cx="80" cy="80" r="50" fill="none" stroke="${['#9885ef','#66cfbb','#ffc369','#86b9fa','#ef95b1','#79c9ec'][i]}" stroke-width="38" stroke-dasharray="${314.159/n-2} 315" transform="rotate(${i*angle-89} 80 80)"/>
        <text text-anchor="middle" x="${80+50*Math.sin(rad)}" y="${85-50*Math.cos(rad)}">${c}</text>`
    }).join('')
    return `<svg class="platter" viewBox="0 -5 160 165" role="img" aria-label="物理顺序 ${order}，磁头对准 ${order[position%n]} 起点">
      <circle cx="80" cy="80" r="74" fill="var(--soft)"/>
      <g style="--old:${-angle*previous}deg;--new:${-angle*position}deg">${rings}</g>
      <circle cx="80" cy="80" r="18" fill="var(--paper)" stroke="var(--line)"/>
      <path d="M70 -4 L90 -4 L80 15Z" fill="var(--ink)"/></svg>`
  }
  register([20],'一次磁盘访问的耗时',['6000 转/分','7200 转/分','截图 · 4 块'],v=>{
    if(v===2)return [0,1].map(i=>frame(i?'传输一个块':'一圈四块',platter('ABCD',i,0),i?'10 ÷ 4 = 2.5 ms。只算传输，不加寻道和旋转等待。':'磁头已经对准 A。一整圈 10 ms，四块等大。'))
    const period=60000/[6000,7200][v]
    const times=[0,4,4+period/2,4+period*.6]
    return ['起始','寻道','平均旋转等待','传输相邻两块'].map((label,i)=>frame(label,
      chips(['寻道','等半圈','读 2 块'],i-1)+
      stat([['每圈时间',+period.toFixed(3)+' ms'],['累计用时',+times[i].toFixed(3)+' ms']]),
      ['每圈 20 块，随机起点。每圈毫秒数等于 60000 除以每分钟转数。','先花 4 ms 移动到目标磁道。','随机起点平均等待半圈，增加 '+(period/2).toFixed(3)+' ms。','传输 2/20 圈，再加 '+(period/10).toFixed(3)+' ms。'][i]))
  })
  register([21],'旋转磁盘 · 顺排与交叉存放',['ABCD','ACBD','ABCDE','ADBEC','截图 · 顺排','截图 · 优化'],v=>{
    if(v>=4){
      const order=v===4?'012345':'024135'
      let tick=0,wait=0
      const frames=[]
      function step(label,previous,note){
        frames.push(frame(label,`<div class="diskstage">${platter(order,tick,previous)}<div><small>数字代表记录编号 · 每格 2 ms</small>
          ${chips([...order],tick%6)}${stat([['累计',tick*2+' ms'],['等待',wait*2+' ms']])}</div></div>`,note))
      }
      step('对准 R0',0,'请求为 0 → 2 → 4 → 1 → 3 → 5。读完立即读下一条，不计处理时间。')
      for(const r of '024135'){
        const gap=(order.indexOf(r)-tick%6+6)%6
        if(gap){
          tick+=gap
          wait+=gap
          step('等待 R'+r,tick-gap,'还要转 '+gap+' 格，增加 '+gap*2+' ms。')
        }
        tick++
        step('读完 R'+r,tick-1,r==='5'?'共 '+tick*2+' ms，读取 12 ms，额外等待 '+wait*2+' ms。':'读取占一格，磁头现在对准 R'+order[tick%6]+'。')
      }
      return frames
    }
    const order=['ABCD','ACBD','ABCDE','ADBEC'][v],n=order.length,unit=20/n
    let tick=0,wait=0,last=0
    const frames=[]
    function record(label,note){
      frames.push(frame(label,`<div class="diskstage">${platter(order,tick,last)}
        <div><small>固定磁头 ▼　每格 ${unit} ms</small>${chips([...order],tick%n)}${stat([['累计',tick*unit+' ms'],['等待',wait*unit+' ms']])}</div></div>`,note))
      last=tick
    }
    record('磁头对准 A 起点','按字母顺序处理。每条读取一格、处理一格，处理时盘仍在转，不能预读。')
    for(const letter of [...order].sort()){
      const gap=(order.indexOf(letter)-tick%n+n)%n
      if(gap){
        wait+=gap
        tick+=gap
        record('等待 '+letter,`目标起点已错过，需要再转 ${gap} 格，等 ${gap*unit} ms。`)
      }
      tick++
      record('读完 '+letter,`从 ${(tick-1)*unit} 到 ${tick*unit} ms 读取 ${letter}。接下来要处理它。`)
      tick++
      record('处理完 '+letter,letter==='ABCDE'[n-1]?`共 ${tick*unit} ms = 读和处理 ${2*n*unit} ms ＋ 等待 ${wait*unit} ms。`:`又转一格，下一个可读位置为 ${order[tick%n]}。`)
    }
    return frames
  })
})()
