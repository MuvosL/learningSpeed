;(() => {
  const {register,frame,chips,stat,strip}=Lab
  register([10],'同一个作业，空间浪费在哪里？',['固定分区','分页','连续空闲区'],v=>{
    if(v===2)return [0,1,2].map(i=>frame(['两块空闲区','尝试申请 60 KB','允许紧凑后'][i],
      strip(i===2?[[20,'占用','rose'],[60,'新作业','violet'],[20,'空闲','mint']]:[[30,'30 KB','mint'],[20,'占用','rose'],[50,'50 KB','mint']],100),
      ['两块合计 80 KB，但中间隔着已分配区域。','最大连续块 50 KB，无法放入 60 KB。分散的小块形成外部碎片。','若允许移动已有作业，合并空闲区后可成功分配。'][i]))
    const size=v?8:10
    return [0,1,2].map(i=>frame(['分配给 7 KB 作业','标出实际占用','计算内部碎片'][i],
      strip(i?[[7,'已用 7 KB','violet'],[size-7,i===2?(size-7)+'K':'','amber']]:v?[[4,'页 1','mint'],[4,'页 2','mint']]:[[10,'分区 10 KB','mint']],size),
      [v?'每页 4 KB，7 KB 向上取整，需要两页。':'预先划出的 10 KB 分区整块交给作业。','黄色部分也归作业占有，其他作业无法使用。',`实际分配 ${size} KB，内部浪费 ${size} − 7 = ${size-7} KB。`][i]))
  })
  register([11],'分区 20 · 逐次切分空闲块',['FF','BF','WF','NF'],v=>{
    const initial=[32,10,5,218,96],sizes=initial.slice(),start=[100,150,200,220,530]
    const frames=[]
    let cursor=0
    function record(label,pick,note){
      const visual=`<small>起址 K　·　剩余 KB，浅色表示已分配</small>`+
        sizes.map((size,i)=>`<div class="hole ${i===pick?'picked':''}"><b>${i+1} 号</b>
        ${strip([[size,'','mint']],218)}<span>${size?start[i]+' K · '+size:'已用尽'}</span></div>`).join('')+
        stat([['总空闲',sizes.reduce((n,x)=>n+x)+' KB'],['最大连续块',Math.max(...sizes)+' KB']])
      frames.push(frame(label,visual,note))
    }
    record('依次申请 96、20、200 KB',-1,['每次从头找第一块够用的。','挑够用的最小块。','挑最大的块。','从上次分配结束处循环查找。'][v])
    for(const n of [96,20,200]){
      const candidates=sizes.map((_,i)=>(i+(v===3?cursor:0))%sizes.length).filter(i=>sizes[i]>=n)
      if(v===1||v===2)candidates.sort((a,b)=>(sizes[a]-sizes[b])*(v===1?1:-1))
      if(!candidates.length){
        record('申请 '+n+' KB 失败',-1,'没有连续块能放下这次申请。换一种算法，观察第一步选中的块。')
        break
      }
      const j=candidates[0],before=sizes[j]
      record('找能放下 '+n+' KB 的分区',j,'候选分区为 '+candidates.map(k=>(k+1)+' 号').join('、')+'。选中 '+(j+1)+' 号。')
      sizes[j]-=n
      start[j]+=n
      cursor=j
      record('切出 '+n+' KB',j,`${before} − ${n} = ${sizes[j]} KB。`+(sizes[j]?'新起址为 '+start[j]+' K。':'恰好用完，删除这条空闲记录。'))
    }
    return frames
  })
  register([12],'查段表的两道关口',['(0,137)','(1,4000)','(2,3600)','(5,230)'],v=>{
    const [s,d]=[[0,137],[1,4000],[2,3600],[5,230]][v],base=[50,60,70,120,150][s],limit=[10,3,5,8,4][s]
    const rows=[['检查段号','段表有 5 行，合法段号为 0～4。']]
    if(!base)rows.push(['段号越界','无法查到段表项，计算到这里停止。'])
    else{
      rows.push(['统一单位',`段 ${s} 的基址为 ${base} K，段长为 ${limit} K。偏移已是字节，无需再乘 1024。`])
      if(d>=limit*1024)rows.push(['段长越界',`${d} ≥ ${limit*1024}，合法偏移最多为 ${limit*1024-1} B。`])
      else rows.push(['偏移合法',`${d} ＜ ${limit*1024}，可以相加。`],['得到物理地址',`${base} × 1024 ＋ ${d} = ${base*1024+d} B。`])
    }
    return rows.map(([title,note],i)=>frame(title,chips(['段号','段长','相加'],!base?0:i===3?2:i?1:0)+
      stat([['段号',s],['段内偏移',d+' B'],['段长',base&&i?limit*1024+' B':'—']]),note))
  })
  register([13],'滑动窗口中的工作集',['窗口 3','窗口 5'],v=>{
    const input=[1,4,2,3,2,5,3],size=v?5:3
    return Array.from({length:input.length+1},(_,i)=>{
      const slice=input.slice(Math.max(i-size,0),i),set=[...new Set(slice)]
      return frame('已访问 '+i+' 次',chips(input.map((n,j)=>j>=i||j<i-size?`<small>${n}</small>`:`<b>${n}</b>`),i-1,'windowed')+
        stat([['最近访问',slice.join(' ')||'—'],['不同页数',set.length]]),
        i?'工作集 { '+set.join(', ')+' }。窗口外的访问不计，重复页只记一次。':'依次访问 1、4、2、3、2、5、3。观察第 5 步的重复页。')
    })
  })
  register([14],'分页地址拆分与查表',['0A5C','103C','1A5C','0BEBC'],v=>{
    const hex=['0A5C','103C','1A5C','0BEBC'][v]
    const addr=parseInt(hex,16),size=v===3?4096:1024,page=Math.floor(addr/size),offset=addr%size
    const block=v===3?12:[5,10,4,7][page]
    const rows=[['读逻辑地址',`${hex} 是十六进制，换成十进制为 ${addr}。本题每页 ${size} B。`],
      ['拆为页号和偏移',`${addr} = ${page} × ${size} ＋ ${offset}。`+(v===3?'低 12 位正好是末三位 EBC。':'低 10 位不能按三个十六进制位切。')]]
    if(page>=6 && v!==3)rows.push(['越界','本作业只有页 0～5，不能继续查页表。'])
    else if(block===undefined)rows.push(['缺页','页 4 属于作业，但尚未装入。调页前物理块未知。'])
    else rows.push(['查页表',`页 ${page} 在块 ${block}，偏移保持不变。`],['得到物理地址',`${block} × ${size} ＋ ${offset} = ${block*size+offset}，转为十六进制得到 ${(block*size+offset).toString(16).toUpperCase().padStart(hex.length,'0')}。`])
    return rows.map(([title,note],i)=>frame(title,
      strip([[1,i?'页 '+page:hex,'violet'],[1,i?'偏移 '+offset:'待拆分','mint']],2)+
      `<div class="mapping">↓　${i<2?'查表':title}</div>`+
      strip([[1,i<2?'块 ?':block===undefined?'无映射':'块 '+block,'sky'],[1,i>=2&&block!==undefined?'偏移 '+offset:'—','mint']],2),note))
  })
  register([15],'快表命中与缺页的概率树',['命中 80%','命中 90%'],v=>{
    const h=v?90:80,d=v?10000:20000,n=100-h-2
    return [
      ['拆成 100 次访问','先看第一层概率。命中只访问一次内存，未命中还要查页表。'],
      ['再拆未命中分支',`未命中 ${100-h} 次，其中 ${v?20:10}% 缺页，即 2 次。`],
      ['换算耗时',`每次访存 1 μs。磁盘额外开销 ${d/1000} ms，乘 1000 得 ${d} μs。`],
      ['加权求和',`(${h} × 1 ＋ ${n} × 2 ＋ 2 × ${d+2}) ÷ 100 = ${(h+n*2+2*(d+2))/100} μs。`]
    ].map(([title,note],i)=>frame(title,
      strip([[h,h+'% 命中','mint'],[100-h,(100-h)+'%','amber']],100)+
      (i?stat([['命中',h+' 次'],['查表成功',n+' 次'],['缺页','2 次']]):'')+
      (i>=2?chips(['1 μs','2 μs',(d+2)+' μs'],2):''),note))
  })
})()
