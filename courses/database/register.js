registerCourse({
  ...databaseCourse,
  id:'database', prefix:'DB1', name:'数据库', title:'数据库系统原理', icon:'database',
  searchHint:'候选码、SQL、S4', labImage:'images/study.svg', labAlt:'小猫用电脑练习 SQL',
  readingTitle:'知识点整理版',
  activities:{
    sql:{...SqlPractice,title:'SQL 实验室',name:'SQL 实战',desc:'写查询，查看运行结果',
      icon:'window',tone:'purple',label:'动手写 SQL',lessons:{4:0,6:1,7:2}}
  },
  reading:['第 2–4 页，E1 至 E5','第 5–6 页，A 组与 B 组','第 7–10 页，S1 至 S8',
    '第 11–12 页，F1 至 F7','第 13–14 页，N1 至 N3']
})
