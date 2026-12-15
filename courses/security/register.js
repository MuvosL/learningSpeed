registerCourse({
 ...securityCourse,id:'security',prefix:'IS1',name:'信息安全概论',title:'信息安全概论',icon:'shield',
 searchHint:'RSA、等保、STRIDE',labImage:'images/study.svg#security',labAlt:'信息安全学习',
 readingTitle:'期末 A 卷与模拟 AB 卷',reading:['期末第 4 页，模拟 A、B 计算第 1 题','期末第 5 页，模拟 A、B 计算第 2 题','期末第 2、6 页，模拟 A 案例第 1 题','期末第 1～3 页，模拟 A 选择第 2、5 题','期末第 1、6 页，模拟 B 案例第 1 题','模拟 B 选择第 9～11 题、案例第 3 题','期末第 6 页，模拟 A 案例第 2 题、模拟 B 案例第 2 题'],
 activities:{workshop:{...SecurityLab,title:'考前演练',icon:'edit',featured:true,label:'进入演练',
 lessons:{0:5,1:0,2:1,4:3,5:3,9:6,10:2,11:6,12:4,18:4}}}
})
