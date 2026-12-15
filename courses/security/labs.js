// A board keeps past steps visible and lets the learner predict the next result.
;(()=>{
 const boards=[
 ['26','16','25','5'],['3 × 5','7 × 7','4⁷','4 = 4'],['甲 4','乙 10','甲 18','乙 18'],
 ['泄露 C','篡改 I','中断 A'],['学生','教师','教务','运维'],['能力表','ACL','BLP','Biba'],
 ['M → C','DEF','CAB'],['文件','密钥','签名'],['摘要','认证','去重','填充'],
 ['IP','E','逆 IP'],['行 3','列 5','1001','扩散'],['分半','换半','异或','逆置换'],
 ['AS','TGS','服务端'],['防护','检测','响应','恢复'],['假冒','恶意程序','服务中断','分区'],
 ['需求','设计','验证','响应'],['S · T','R · I','D · E','风险'],['高校','保密性','医院','可用性'],
 ['2017','2020','2021.09','2021.11'],['目的','范围','敏感性'],['一级二级','三级四级','五级','工作环节']
 ]
 function diagram(id,i){
   if(id===5&&i<2){
     const rows=[['主体','报告 X','登记 Y','日志 Z'],['学生','R','—','—'],['助教','R','RW','—'],['审计员','—','R','R']]
     return '<table>'+rows.map((r,y)=>'<tr>'+r.map((c,x)=>`<td class="${(i?x:y)===2?'sec-on':''}">${c}</td>`).join('')+'</tr>').join('')+'</table>'
   }
   if(id===9||id===10||id===11){
     const [bits,focus]=[
       [['1011',[3]],['110111',[0,5]],['1011',[0,1,2,3]]],
       [['101011',[0,5]],['101011',[1,2,3,4]],['1001',[0,1,2,3]],['1001',[1,3]]],
       [['10101100',[0,1,2,3]],['1100',[0,1,2,3]],['1101',[0,1,2,3]],['11011100',[0,1,2,3]]]
     ][id-9][i]
     return `<div class="sec-bits">${[...bits].map((bit,k)=>`<b class="${focus.includes(k)?'sec-on':''}">${bit}</b>`).join('')}</div><small>${id===9?'四位示例 · E 按 4 1 2 3 4 1 取位，逆置换只还原 IP':id===10?['首尾定行','中间定列','S₁ 查表结果','位置重排示意'][i]:'第一轮缩小示例 · F = 0111'}</small>`
   }
   const pairs={
    1:[['p、q','n、φ'],['e','d'],['私钥','签名'],['公钥','验签']],
    2:[['甲 · 5⁴','4'],['乙 · 5³','10'],['乙的 10','甲 · 10⁴'],['甲的 4','乙 · 4³']],
    4:[['学生','本人记录'],['教师','任课班'],['教务','课程安排'],['运维','系统账号']],
    7:[['作品包','密文'],['会话密钥','密钥密文'],['作品摘要','签名']],
    12:[['AS','客户端'],['TGS','客户端'],['客户端','服务端']]
   }
   const pair=pairs[id]?.[i]
   return pair?`<div class="sec-flow"><b>${pair[0]}</b><i></i><b>${pair[1]}</b></div>`:''
 }
 securityCourse.scenes.forEach((steps,id)=>{
   Lab.register([id],securityCourse.methods[id].title,[],()=>steps.map(([label,note],i)=>{
     const trail=boards[id].map((name,k)=>`<span class="${i===k?'sec-on':''}">${k>i?'？':name}</span>`).join('')
     const next=steps[i+1]
     return Lab.frame('第 '+(i+1)+' 步',`<div class="sec-board">
       <div class="sec-trail">${trail}</div>${diagram(id,i)}
       <h3>${label}</h3><details><summary>${next?'预测下一步':'检查易错点'}</summary>
       ${next?.[0]||securityCourse.methods[id].check}</details></div>`,note)
   }))
 })
})()
