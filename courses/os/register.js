{
  const examples = ['填空 1 · 空页框','虚存 15 · 预装三页','自测 E3 · 空页框']
  registerCourse({
    ...osCourse,
    id:'os', prefix:'OS1', name:'操作系统', title:'操作系统原理', icon:'cpu',
    searchHint:'位示图、SCAN、DMA',
    readingTitle:'增补版讲义',
    reading:['学习路线与考前速查','第 1 章 · 课堂 26、27','第 2 章 · 调度 19、22、23','第 3 章 · 信号量与死锁','第 4 章 · 动态分区','第 5 章 · 虚存 11～14','第 5 章 · 虚存 15、17','第 6 章 · 磁盘记录优化，调度与位示图为截图补充','本站截图补充内容，讲义未单列本章'],
    activities:{diskQuiz:{...DiskQuiz,title:'截图带练',icon:'disk',featured:true,label:'做截图填空',
      questions:q=>q.src.startsWith('截图 · 单选'),lessonMode:id=>id===21?4:id===23?1:0,
      lessons:{20:2,21:2,22:0,23:1}}},
    player:{defaults:{6:2,7:3,18:1,19:2,21:1}, sequences:{17:examples,18:examples,19:examples}},
    labImage:'images/lab.png', labAlt:'处理器、内存条与机械硬盘'
  })
}
