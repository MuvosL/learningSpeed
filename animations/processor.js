;(() => {
  const {register,frame,chips,stat}=Lab
  const tones=['violet','mint','amber','rose','sky']
  function lane(name,segments,total,t){
    return `<div class="lane"><small>${name}</small><div class="track">${segments.map(([start,end,job])=>{
      const width=Math.min(t,end)-start
      return width<=0?'':`<span class="${tones[job]}" style="left:${100*start/total}%;width:${100*width/total}%">${name==='运行'?job+1:'ABC'[job]}</span>`
    }).join('')}<i style="left:${100*t/total}%"></i></div></div>`
  }
  register([4],'第 26 题 · 两台设备如何配合',['抢占','非抢占','单道'],v=>{
    const [cpu,io]=[
      [[[0,30,0],[30,70,1],[70,80,0],[80,100,1],[100,120,2],[130,140,1],[170,190,2]],[[30,70,0],[100,130,1],[130,170,2]]],
      [[[0,30,0],[30,90,1],[90,100,0],[100,120,2],[120,130,1],[160,180,2]],[[30,70,0],[90,120,1],[120,160,2]]],
      [[[0,30,0],[70,80,0],[80,140,1],[170,180,1],[180,200,2],[240,260,2]],[[30,70,0],[140,170,1],[200,240,2]]]
    ][v]
    const times=[...new Set([...cpu,...io].flatMap(s=>s.slice(0,2)))].sort((a,b)=>a-b)
    const total=times.at(-1)
    return times.map((t,i)=>{
      const current=segments=>'ABC'[segments.find(([a,b])=>a<=t&&b>t)?.[2]]||'空闲'
      const detail=t===70&&v<2?(v?'A 已就绪，B 继续到 90。':'A 抢占 B，B 还剩 20 ms。'):
        t===120&&!v?'C 要等 B 释放设备，CPU 也必须等到 130。':''
      return frame(t+' ms · '+(t===total?'全部完成':'按事件推进'),
        '<small>计算 / I/O / 计算（ms）<br>A 30/40/10　B 60/30/10　C 20/40/20</small>'+
        lane('CPU',cpu,total,t)+lane('I/O',io,total,t)+
        stat([['CPU 下一段',current(cpu)],['I/O 下一段',current(io)],['累计耗时',t+' ms']]),
        t===total?`总用时 ${t} ms，CPU 忙 150 ms，空闲 ${t-150} ms。`:`${detail}${t}～${times[i+1]} ms，CPU ${current(cpu)}，I/O ${current(io)}。`)
    })
  })
  register([5,6,7],'调度 19 · 逐步追踪就绪队列',['FCFS','SJF','RR','优先级'],v=>{
    const burst=[10,1,2,1,5], priority=[3,1,3,4,2], left=burst.slice(),queue=[0,1,2,3,4],end=[],segments=[],frames=[]
    if(v===1)queue.sort((a,b)=>burst[a]-burst[b])
    if(v===3)queue.sort((a,b)=>priority[a]-priority[b])
    let time=0
    function record(note){
      const avg=arr=>(arr.reduce((n,x)=>n+x,0)/5).toFixed(2)
      frames.push(frame('时刻 '+time,
        '<small>服务量 10、1、2、1、5　·　'+['按入队顺序','按服务量升序','时间片 1','优先级 3、1、3、4、2，小者优先'][v]+'</small>'+
        lane('运行',segments,19,time)+
        '<small>就绪队列 · 括号内为剩余量</small>'+chips(queue.length?queue.map(j=>'P'+(j+1)+' ('+left[j]+')'):['队列为空'],0)+
        '<small>完成时刻 · 按 P1 至 P5 排列</small>'+chips(burst.map((_,j)=>end[j]||'–'))+
        (!queue.length?stat([['平均周转',avg(end)],['平均带权周转',avg(end.map((t,j)=>t/burst[j]))]]):''),note))
    }
    record('全部在时刻 0 到达，相同条件按编号排序。看队首下一步能运行多久。')
    while(queue.length){
      const j=queue.shift(),delta=v===2?1:left[j]
      segments.push([time,time+delta,j])
      left[j]-=delta
      time+=delta
      if(left[j])queue.push(j)
      else end[j]=time
      record(`P${j+1} 在 ${time-delta}～${time} 运行。`+(left[j]?`还剩 ${left[j]}，回到队尾。`:`已经完成，带权周转为 ${time} ÷ ${burst[j]} = ${time/burst[j]}。`))
    }
    return frames
  })
})()
