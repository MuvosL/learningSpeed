;(() => {
  const {register,action,chips,stat,strip,frame}=Lab
  register([0],'把 8 个开关拼成一个字节',[],(_,seq,value)=>{
    const weights=Array.from({length:8},(_,i)=>128>>i)
    return Array.from({length:9},(_,i)=>{
      const sum=weights.slice(0,i).reduce((n,w)=>n+(value&w),0)
      const visual=`<div class="bits">${weights.map((w,j)=>action('bit:'+w,
        `${value&w?1:0}<small>×${w}</small>`,`class="${value&w?'on':''} ${j===i-1?'lit':''}" aria-label="切换权值 ${w}"`)).join('')}</div>`
      return frame(i?'读取第 '+i+' 位':'点任意一位改变数值',visual+
        stat([['累计值',sum],['十进制',value],['十六进制',value.toString(16).toUpperCase().padStart(2,'0')]]),
        i?`权值 ${weights[i-1]} × ${value&weights[i-1]?1:0}，累计得到 ${sum}。`:'从左到右读，只有值为 1 的位才累加对应权值。')
    })
  })
  register([1],'地址线每增加一根会怎样？',['1 KB','4 KB','1 MB'],v=>{
    const target=[10,12,20][v]
    return Array.from({length:target+1},(_,i)=>{
      const n=2**i
      return frame(i+' 位地址',strip(i?[[n/2,'原有','mint'],[n/2,'新增','violet']]:[[1,'唯一地址','mint']],n)+
        stat([['可编址字节',n.toLocaleString('en-US')],['最大地址',n-1]]),
        i===target?`2 的 ${i} 次方为 ${n}，所以按字节编址需要 ${i} 位。`:
        i?`最高位为 0 或 1，原来的 ${n/2} 种组合各有两个版本，容量翻倍。`:'按字节编址。从只有一个位置开始，每一步增加一根地址线。')
    })
  })
  function flow(id,title,nodes,events){
    register([id],title,[],()=>events.map(([j,label,why],i)=>{
      const visual=`<div class="routeflow">${nodes.map((n,k)=>`<div class="${k===j?'here':''}">${n}</div>`).join('')}
        <span style="left:${(j+.5)*100/nodes.length}%;--from:${(events[Math.max(0,i-1)][0]-j)*100/nodes.length}cqw"></span></div>`
      return frame(label,visual,why)
    }))
  }
  flow(2,'跟着一次文件读取走',['应用程序','内核','磁盘'],[
    [0,'用户态发出请求','应用想读文件，库中没有缓存的数据，需要向内核请求。'],
    [1,'通过系统调用进入内核','内核检查权限和参数。本例文件内容不在内存缓存中。'],
    [2,'设备开始读取','内核交给驱动发起 I/O，请求进程等待，CPU 可调度别的进程。'],
    [1,'设备报告完成','设备完成时通知内核，内核处理结果并唤醒等待者。'],
    [0,'应用拿到数据','进程重新得到 CPU，系统调用返回读取结果。']
  ])
  flow(3,'追踪进程 A 的状态',['就绪','运行','阻塞'],[
    [0,'进入就绪队列','A 所需资源已齐，只差 CPU。'],
    [1,'调度器选中 A','A 得到 CPU 开始计算。'],
    [0,'时间片耗尽','A 还想继续算，回到就绪队列。'],
    [1,'再次上机','A 被调度，接着执行。'],
    [2,'发起阻塞式读盘','现在缺的是数据，给它 CPU 也不能继续。'],
    [0,'I/O 完成','阻塞解除后先回到就绪队列，此时 CPU 可能仍在运行 B。'],
    [1,'重新调度','A 得到 CPU，开始处理读到的数据。']
  ])
  register([8],'申请、阻塞与唤醒',['3 个名额','互斥访问'],v=>{
    const k=v?1:3
    const running=[],queue=[]
    return ['初始','P1','P2','P3','P4','P5','V','V','V','V','V'].map((op,i)=>{
      let note='名额共 '+k+' 个。先让 5 个进程依次申请，再逐一释放。'
      if(i&&i<=5){
        const blocked=running.length===k
        ;(blocked?queue:running).push(op)
        note=op+' 执行 P，S 减 1。'+(blocked?'结果为负，进程排队等待。':'仍有资格进入，直接占用一个名额。')
      }else if(i>5){
        note=running.shift()+' 执行 V，S 加 1。'
        if(queue.length){const next=queue.shift();running.push(next);note+='唤醒 '+next+'，它接手这个名额。'}
        else note+='没有等待者，空出一个名额。'
      }
      return frame(i?i<=5?op+' 申请':'释放一次':'初始状态',
        '已获名额'+chips([...running,...Array(k-running.length).fill('空')],running.length-1)+
        '等待队列'+chips(queue.length?queue:['无人等待'])+
        stat([['信号量 S',k-running.length-queue.length],['等待人数',queue.length]]),note)
    })
  })
  register([9],'多一个资源，谁能先完成？',['3 个资源','4 个资源'],v=>{
    const states=[[0,0,0],[1,0,0],[1,1,0],[1,1,1]]
    if(v)states.push([2,1,1],[-1,1,1],[-1,2,1],[-1,-1,1],[-1,-1,2],[-1,-1,-1])
    return states.map((a,i)=>{
      const free=3+v-a.reduce((n,x)=>n+Math.max(x,0),0)
      const stuck=!free && !a.includes(2)
      return frame(stuck?'发生死锁':a.every(x=>x<0)?'全部完成':'每人拿到 2 个就能完成',
        stat(a.map((x,j)=>['P'+(j+1),x<0?'已完成':x+' / 2']))+chips(Array.from({length:3+v},(_,j)=>j<free?'空闲':'占用'),free-1),
        stuck?'无人愿意释放，3 个进程都在请求第 2 个资源。切换到 4 个资源再看。':
        a.includes(2)?'有进程拿齐，可以完成后归还两个资源。':
        i<=3?`先让每人各持有一个。剩余 ${free} 个资源。`:`释放后有 ${free} 个空闲资源，其他进程可继续执行。`)
    })
  })
})()
