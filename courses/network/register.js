registerCourse({
  ...networkCourse,
  id:'network', prefix:'CN1', name:'计算机网络', title:'计算机网络', icon:'network',
  searchHint:'子网划分、RIP、第九题', labImage:'images/study.svg#network', labAlt:'小猫在电脑上观察网络连接',
  readingTitle:'2026 计算机网络',
  reading:['第 1、9 题 · 第 1、7–8 页','第 5、6 题 · 第 4–5 页','第 3、7 题 · 第 2、5–6 页',
    '第 2、8 题 · 第 1–2、6–7 页','第 4、10 题 · 第 3、8 页','第 11 题 · 第 8–9 页'],
  activities:{
    paper:{...NetworkPaper,title:'原卷带练',icon:'file',label:'做原卷题',featured:true,
      resource:'2026计算机网络.pdf',
      questionNumber:clue=>['一','二','三','四','五','六','七','八','九','十','十一']
        .findIndex(n=>clue.startsWith('第'+n+'题'))+1,
      lessons:Object.fromEntries(NetworkPaper.items.map((q,i)=>[q.lesson,i+1]))},
    subnet:{...SubnetLab,title:'子网实验室',icon:'split',label:'试算子网',tone:'purple',
      desc:'拖动前缀，观察地址边界',lessons:{2:0,3:1,4:2,5:3,8:4}}
  }
})
