{
  const examples = ['填空 1 · 空页框','虚存 15 · 预装三页','自测 E3 · 空页框']
  registerCourse({
    ...osCourse,
    id:'os', prefix:'OS1', name:'操作系统', title:'操作系统原理', icon:'cpu',
    searchHint:'OPT、字节、调度 19',
    player:{defaults:{6:2,7:3,18:1,19:2,21:1}, sequences:{17:examples,18:examples,19:examples}},
    labImage:'images/lab.png', labAlt:'处理器、内存条与机械硬盘'
  })
}
