const SecurityLab=(()=>{
 const modes=['RSA 签名','DH 协商','DES 查表','权限判定','期末 A 卷复盘','RSA 加解密','DES 一轮']
 const sets=[
   [['期末 A',3,5,7,4],['模拟 A',3,11,7,5],['共享练习',5,7,5,2],['共享测试',5,11,3,7]],
   [['模拟 B',23,5,4,3],['共享例题',23,5,3,4],['专项练习',17,3,4,5]],
   [['共享例题',5,11,3,7],['取余练习',3,11,3,4]]
 ]
 const box=[
   [14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7],
   [0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8],
   [4,1,14,8,13,6,2,11,15,12,9,7,3,10,5,0],
   [15,12,8,2,4,9,1,7,5,11,3,14,10,0,6,13]
 ]
 let mode=0,which=0,bits='101011'
 function select(n){
   if(Number.isInteger(n)&&modes[n]){mode=n;which=0}
 }
 function power(x,e,m){
   let r=1
   for(let k=0;k<e;k++)r=r*x%m
   return r
 }
 function compute(type,index){
   const [,p,q,e,h]=sets[type===5?2:type][index]
   if(type===1){
     const a=power(q,e,p),b=power(q,h,p)
     return [['公开值 A',q+'^'+e,a],['公开值 B',q+'^'+h,b],['甲的共享值',b+'^'+e,power(b,e,p)],['乙的共享值',a+'^'+h,power(a,h,p)]]
   }
   const n=p*q,phi=(p-1)*(q-1)
   let d=1
   while(d<phi&&e*d%phi!==1)d++
   const s=power(h,type===5?e:d,n)
   return [['模数 n',p+' × '+q,n],['φ(n)','(p − 1)(q − 1)',phi],['私钥指数 d',e+'d ≡ 1 (mod '+phi+')',d],
     ...type===5?[['密文 c',h+'^'+e+' mod '+n,s],['还原明文',s+'^'+d+' mod '+n,power(s,d,n)]]:[['签名 s',h+'^'+d+' mod '+n,s],['验签值',s+'^'+e+' mod '+n,power(s,e,n)]]]
 }
 function math(){
   const options=sets[mode===5?2:mode],data=options[which]
   const labels=mode===5?['p','q','e','m']:mode?['p','g','a','b']:['p','q','e','h']
   return `<div class="row">${options.map(([name],j)=>`<button type="button" class="btn" data-set="${j}" aria-pressed="${j===which}">${name}</button>`).join('')}</div>
   <h2>${data.slice(1).map((v,j)=>labels[j]+' = '+v).join('　')}</h2>
   <p>${mode===5?'先用接收者公钥指数 e 加密，再用私钥指数 d 解密。取余练习中，4⁷ mod 33 虽然等于 16，但加密需要算 4³ mod 33。':mode?'所有幂都对 p 取余。先算公开值，再把对方的公开值作为底数。':'用最小正逆元。验签值应与题给摘要 h 比较。'} 填入十进制数，逐项核对。</p>
   <form id="sec-form">${compute(mode,which).map(([label,rule],i)=>`<label>${label}<small>${rule}</small><input name="v${i}" inputmode="numeric" autocomplete="off" maxlength="8"><output></output></label>`).join('')}
   <button class="btn primary">核对计算</button></form>`
 }
 function des(){
   const r=parseInt(bits[0]+bits[5],2),c=parseInt(bits.slice(1,5),2),v=box[r][c]
   return `<h2>标准 S₁ 盒</h2><p>点击任意一位翻转。首尾两位选行，中间四位选列，行列都从 0 开始。</p>
   <div class="sec-bits">${[...bits].map((b,i)=>`<button aria-label="第 ${i+1} 位，当前 ${b}" class="${i===0||i===5?'sec-on':''}" data-bit="${i}">${b}</button>`).join('')}</div>
   <p role="status">行 ${bits[0]+bits[5]} → ${r}　列 ${bits.slice(1,5)} → ${c}　查得 <b>${v} → ${v.toString(2).padStart(4,'0')}</b></p>
   <div class="scroll"><table><tr><th>行／列</th>${box[0].map((_,j)=>`<th>${j}</th>`).join('')}</tr>
   ${box.map((row,i)=>`<tr><th>${i}</th>${row.map((n,j)=>`<td class="${i===r&&j===c?'sec-on':i===r||j===c?'sec-axis':''}">${n}</td>`).join('')}</tr>`).join('')}</table></div>`
 }
 function round(input){
   const take=(v,order)=>[...order].map(k=>v[Number(k)-1]).join('')
   const xor=(a,b)=>[...a].map((v,i)=>v===b[i]?0:1).join('')
   const ip=take(input,'24681357'),l=ip.slice(0,4),r=ip.slice(4)
   const ex=take(r,'412341'),mixed=xor(ex,'101010')
   const row=parseInt(take(mixed,'16'),2),col=parseInt(take(mixed,'2345'),2)
   const sub=box[row][col].toString(2).padStart(4,'0'),f=take(sub,'2431')
   return [['IP 按 24681357 取位',ip],['左半和右半',l+' ｜ '+r],['E 按 412341 扩展右半',ex],
     ['与 101010 异或',mixed],['S₁ 查第 '+row+' 行第 '+col+' 列',sub],['P 按 2431 重排',f],
     ['L₁ 复制 R₀',r],['R₁ 取 L₀ 与 F 的异或',xor(l,f)],['逆 IP 按 51627384 还原最初的 IP 输出',take(ip,'51627384')]]
 }
 let block='11001010'
 function trace(){
   return `<h2>简化的 DES 第一轮</h2><p>共享练习用 8 位数据演示取位，首轮子密钥为 101010。点击任意位，观察后续结果如何变化。</p>
     <div class="sec-bits">${[...block].map((b,i)=>`<button class="sec-on" data-flip="${i}" aria-label="第 ${i+1} 位，当前 ${b}">${b}</button>`).join('')}</div>
     <table>${round(block).map(([k,v])=>`<tr><td>${k}</td><td><b>${v}</b></td></tr>`).join('')}</table>
     <button class="btn" type="button" data-flip="reset">恢复原题</button>`
 }
 function rights(){
   return `<h2>谁能读写这份文件？</h2><p>按模拟 B 卷的简化规则。BLP 看密级和范畴，严格 Biba 只比较完整性等级。</p>
   <div class="row">${[['模型','BLP','严格 Biba'],['主体等级','低','高'],['客体等级','低','高'],['主体范畴','教务','财务','教务与财务'],['客体范畴','教务','财务','教务与财务']].map(([label,...values],j)=>`<label>${label}<select>${values.map((v,i)=>`<option ${i===Number(j===1||j===4)?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}</div><p role="status" id="sec-result"></p>`
 }
 function decide(root){
   const inputs=[...root.querySelectorAll('select')]
   const [b,s,o,x,y]=inputs.map(el=>el.selectedIndex)
   inputs.slice(3).forEach(el=>el.disabled=!!b)
   const read=b?s<=o:s>=o&&(x===2||x===y)
   const write=b?s>=o:s<=o&&(y===2||x===y)
   root.querySelector('#sec-result').textContent=(read?'可读':'不可读')+' · '+(write?'可写':'不可写')+'。'+(b?'严格 Biba 禁止向下读、向上写。':'读要求主体等级不低且范畴包含客体，写要求客体等级不低且范畴包含主体。')
 }
 function review(){
   const rows=[
    ['第 1 页 · 判断','1 对　2 错　3 对　4 对　5 错　6 见下　7 错　8 错　9 对　10 见下','第 6 题按 AS 和 TGS 分工判错。第 10 题按验证码有助于防自动化的教材口径可判对，但验证码本身不能保证限次，需要额外限流。'],
    ['第 2～3 页 · 选择','1 A　2 倾向 D　3 A　4 B　5 B　6 A　7 C　8 B　9 C　10 D　11 A　12 B　13 倾向 AC　14 见下','第 2 题中知道算法不等于可以解密，A 混淆隐写与加密，B 缺少同一算法等前提。第 6 题的完整性验证可以发现改动。第 13 题按课内分类。第 14 题写时间戳、随机挑战、序列号三项及配套去重要求，D 与前三项语义重叠。'],
    ['第 4～5 页 · 两道 20 分题','RSA 写出 n = 15、φ = 8、d = 7、s = 4、验出 4，再解释小模数易分解。','教务题先列主体、客体、策略，按 CIA 逐项说明，再选择 RBAC，写出学生、教师、教务、运维各自的操作与范围。'],
    ['第 6 页 · 案例 20 分','密码体制比较占 10 分，四部法律和常见威胁各 5 分。','按密钥数量、复杂度、速度、分发、用途列对比，说明混合使用。法律写首次施行日期与作用。威胁任选三项，每项写表现、影响与防护。']
   ]
   return `<p>PDF 未附标准答案。以下为结合共享对话整理的参考判断，歧义题请核对课程口径。</p>${rows.map(([t,a,b])=>`<details><summary>${t}</summary><b>${a}</b><p>${b}</p></details>`).join('')}`
 }
 function page(){
   return `<button class="back" data-do="home">${icon('back')}信息安全概论</button><section class="panel sec-tool">
     <div class="line responsive"><h1>考前演练</h1><button class="textbtn" data-do="library:course">${icon('download')}下载试卷</button></div>
     <div class="row">${modes.map((name,j)=>`<button type="button" class="btn" data-do="workshop:${j}" aria-pressed="${mode===j}">${name}</button>`).join('')}</div>
     <div id="sec-panel">${[math,math,des,rights,review,math,trace][mode]()}</div>
     <button class="textbtn" data-do="lesson:${[1,2,10,5,3,0,11][mode]}">${icon('play')}回看相关知识点</button></section>`
 }
 function mount(){
   const root=document.querySelector('#sec-panel')
   if(mode===3){decide(root);root.onchange=()=>decide(root)}
   root.onclick=e=>{
     const {bit,set,flip}=e.target.dataset
     if(flip!==undefined){
       block=flip==='reset'?'11001010':[...block].map((v,j)=>j===Number(flip)?1-v:v).join('')
       root.innerHTML=trace()
       root.querySelector('[data-flip="'+flip+'"]').focus({preventScroll:true})
     }
     if(set!==undefined){which=Number(set);root.innerHTML=math()}
     if(bit!==undefined){
       bits=[...bits].map((v,j)=>j===Number(bit)?1-v:v).join('')
       root.innerHTML=des()
       root.querySelectorAll('[data-bit]')[bit].focus({preventScroll:true})
     }
   }
   root.oninput=e=>{if(e.target.matches('input'))e.target.nextElementSibling.textContent=''}
   root.onsubmit=e=>{
     e.preventDefault()
     compute(mode,which).forEach(([, ,v],i)=>{
       const field=e.target.elements['v'+i],value=field.value.normalize('NFKC').trim()
       const ok=/^\d+$/.test(value)&&Number(value)===v
       field.nextElementSibling.textContent=ok?'✓ 正确':'参考值 '+v
       field.nextElementSibling.className=ok?'good':'bad'
     })
   }
 }
 return {page,mount,select,compute,round,position:()=>mode}
})()
