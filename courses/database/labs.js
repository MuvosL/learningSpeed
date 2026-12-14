;(() => {
  const { register, frame } = Lab
  const chip = (text, tone='') => `<span class="db-chip${tone?` db-${tone}`:''}">${text}</span>`
  const tags = (...items) => `<div class="db-tags">${items.join('')}</div>`
  const row = (label, ...items) => `<div class="db-row"><strong>${label}</strong>${items.join('')}</div>`
  const caption = text => `<div class="db-caption">${text}</div>`
  const pair = (left, right) => `<div class="db-pair">${left}${right}</div>`
  const sql = (lines, active) => `<code class="db-sql">${lines.map((line,i)=>
    `<span class="${i===active?'db-hot':''}">${line}</span>`).join('')}</code>`
  const grid = (name, columns, rows, tone=()=> '') => `<div class="db-grid"><table>
    <caption>${name}</caption><thead><tr>${columns.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((record,r)=>`<tr>${record.map((val,c)=>
      `<td class="db-${tone(r,c,val)||'cell'}">${val}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

  // A rectangle is an entity, a diamond is a relationship. Multiplicity is
  // shown at the *opposite* end of the edge from the entity we hold fixed.
  function diagram([left, verb, right, a, b, attr], step) {
    const node = (n, shape, x, y, text) => `<g class="${n===step?'db-node':''}">${shape}<text x="${x}" y="${y+6}">${text}</text></g>`
    const line = (path,n) => `<path d="${path}" class="${n===step?'db-wire':''}" pathLength="100"/>`
    const mark = (x,text) => `<text x="${x}" y="35" class="db-many">${text}</text>`
    const attributes=attr.split('和').map((text,j)=>{
      const x=attr===text?200:100+j*200
      return line(`M200 84L${x} 105`,4)+node(4,`<ellipse cx="${x}" cy="125" rx="64" ry="21"/>`,x,125,text)
    }).join('')
    return `<svg viewBox="0 0 400 149" class="db-er" text-anchor="middle" role="img" aria-label="${left}与${right}的${verb}联系">
      ${node(0,'<rect x="4" y="23" width="92" height="48" rx="3"/>',50,47,left)}
      ${node(0,'<rect x="304" y="23" width="92" height="48" rx="3"/>',350,47,right)}
      ${step>0 ? line('M96 47H144M256 47H304',1)+node(1,'<path d="M144 47L200 10 256 47 200 84Z"/>',200,47,verb) : ''}
      ${step>1 ? mark(280,b) : ''}
      ${step>2 ? mark(120,a) : ''}
      ${step>3 ? attributes : ''}
    </svg>`
  }
  const entities = [
    ['学生','选修','课程','m','n','成绩','一名学生可以选多门课。','一门课也能被多名学生选修。','同一个人选不同的课会有不同的分数。'],
    ['仓库','聘用','职工','1','n','聘期和工资','一个仓库可以聘用多名职工。','每名职工只能在一个仓库工作。','这份合同约定了聘期和工资。'],
    ['司机','使用','车辆','m','n','日期和公里数','同一个司机可以开多辆车。','每辆车也可以由多名司机使用。','日期和里程随每次出车而变化。']
  ]
  register([0],'先读一个方向，再反过来读',['学生选课','仓库聘用','司机用车'],v=>{
    const model=entities[v]
    const [left, verb, right, a, b, attr, forward, backward, reason]=model
    return [
      ['圈出两个实体',`${left}和${right}都要独立建档，用两个矩形表示。`],
      ['把动词放进菱形',`连起来读一遍，${left}${verb}${right}。`],
      [`从${left}看${right}`,`${forward}所以在${right}这一端标 ${b}。`],
      [`从${right}看${left}`,`${backward}在${left}端标 ${a}，得到 ${a}∶${b}。`],
      [`${attr}描述谁？`,`${reason}每个属性各画一个椭圆，接在“${verb}”这个联系上。`]
    ].map(([label,note],i)=>frame(label,diagram(model,i)+caption(i<3?'先固定左边，数一数右边能有几个':'两个方向合起来读作 '+a+' ∶ '+b),note))
  })

  register([1],'把图上的联系放到正确的表里',['一对多','多对多','多次使用'],v=>{
    const diagramData=entities[[1,0,2][v]]
    const [l,rel,r,,,attr]=diagramData
    const [lk,rk]=[['仓库号','职工号'],['学号','课程号'],['司机号','牌照号']][v]
    const pk=k=>`<u>${k}</u>`
    const stages=[
      ['先建两张实体表','下划线标主码。先只画最重要的字段，接着考虑这两张表怎样关联。'],
      v ? ['新建联系表',`${l}可以对应多个${r}，反过来也一样。把两个主码复制到新表中作外码。`] :
        ['一端的码进入多端',`每名职工只在一个仓库工作，在职工表加入仓库号作外码，就能查出他在哪工作。`],
      v ? ['补入联系属性',`把${attr}写进${rel}表，这些字段描述一次${rel}。`] :
        ['补上聘用条件','假设只保留当前合同，把聘期和工资一起放入职工表。多个职工的仓库号可以相同。'],
      [
        ['核对主码','职工号唯一，仓库号可以重复。如果反过来保存，每个仓库就得填一串职工号。'],
        ['两个外码合成主码','假定不能重修。同一学生和课程只能对应一条成绩记录，联合主码为（学号，课程号）。'],
        ['还要区分哪一天','同一司机可以多次使用同一辆车。假定同一组合每天至多一次，把日期也划为主码的一部分。若同日多次出车，可另加流水号。']
      ][v]
    ]
    return stages.map(([label,note],i)=>{
      const key=k=>chip(i===3?pk(k):k,i===1?'hot':i===3?'yes':'')
      const info=i<2 ? '' : attr.split('和').map(item=>chip(i===3&&item==='日期'?pk(item):item,i===2?'hot':'')).join('')
      const first=row(l,chip(pk(lk)))
      const second=row(r,chip(pk(rk)),!v&&i ? chip(lk,i===1?'hot':'')+info:'')
      const third=v&&i ? row(rel,key(lk),key(rk),info) : ''
      return frame(label,diagram(diagramData,5)+first+second+third,note)
    })
  })

  const enrollments=[['S1','C2',90],['S1','C3',85],['S2','C3',78],['S3','C2',91]]
  const students=[['S1','张三'],['S2','李四'],['S3','王五'],['S4','赵六']]
  const sc=(rows,tone)=>grid('选课 SC',['学号','课程号','成绩'],rows,tone)
  register([2],'从选课记录找到学生姓名',['选了 C2 的学生','投影去重'],v=>{
    const picked=enrollments.filter(x=>x[1]==='C2')
    const joined=picked.map(([sno,cno,g])=>[...students.find(s=>s[0]===sno),cno,g])
    if(v) return [
      frame('先看记录数',sc(enrollments),'求有选课记录的学生学号。这里有 4 行，S1 选了两门课。'),
      frame('投影到学号列',sc(enrollments,(_,c)=>c?'dim':'hot')+caption('π 学号 (SC)'),'只看学号，S1、S1、S2、S3。投影会把其他列去掉。'),
      frame('合并相同的值',tags(chip('S1','yes'),chip('S1','cut'),chip('S2','yes'),chip('S3','yes'))+
        grid('π 学号 (SC)',['学号'],[...new Set(enrollments.map(x=>x[0]))].map(x=>[x])),'关系代数按集合处理，结果只有 3 行。用 SQL 想得到相同效果，可以写 SELECT DISTINCT sno FROM SC。')
    ]
    return [
      frame('目标列在哪张表？',pair(sc(enrollments),grid('学生 S',['学号','姓名'],students)),
        '要查选了 C2 的学生学号和姓名。课程号在选课表，姓名在学生表，两表共用学号。'),
      frame('σ 选择满足条件的行',sc(enrollments,r=>enrollments[r][1]==='C2'?'hot':'dim')+
        caption("σ 课程号='C2' (SC)"),'先筛选 C2，只留下 S1 和 S3 对应的记录。'),
      frame('⋈ 对齐同名列',pair(sc(picked,(_,c)=>!c?'hot':''),grid('学生 S',['学号','姓名'],students,
        (r,c)=>picked.some(e=>e[0]===students[r][0]) ? c?'yes':'hot' : 'dim')),
        '拿每一行的学号在学生表中找相等的值。S1 找到张三，S3 找到王五。'),
      frame('π 投影保留两列',grid('自然连接的中间结果',['学号','姓名','课程号','成绩'],joined,
        (_,c)=>c<2?'hot':'dim'),'合并同名的学号列。题目只要学号、姓名，圈出前两列。'),
      frame('从里向外检查',grid('最终结果',['学号','姓名'],joined.map(r=>r.slice(0,2)),()=>'yes')+
        caption("π 学号,姓名 (S ⋈ σ 课程号='C2' (SC))"),'先选行，再连接，最后取列。若一开始就丢掉学号，后面就无法匹配姓名。')
    ]
  })

  register([3],'谁选齐了指定课程？',['除法 ÷','交集 ∩','差集 −'],v=>{
    const names=students.map(x=>x[1])
    const courses=['数据库','网络','计算机']
    const chosen=[[1,1,1],[0,1,1],[1,1,0],[0,0,0]]
    const count=v===2 ? 4 : 3
    const passes=v===2 ? a=>!a[0] : a=>a[0]&&a[1]
    const target=['R ÷ {数据库，网络}','选数据库的人 ∩ 选网络的人','全部学生 − 选数据库的人'][v]
    const final=names.slice(0,count).filter((_,r)=>passes(chosen[r]))
    return Array.from({length:count+2},(_,i)=>{
      const result=i===count+1
      const r=i-1
      const rows=chosen.slice(0,count).map((values,j)=>[names[j],...values.map(n=>n?'✓':'—'),
        j<i ? passes(values)?'保留':'排除' : '？'])
      const visual=caption(target)+grid('每行代表一名学生',['姓名',...courses,'结果'],rows,(j,c)=>{
        if(c===4 && j<i)return passes(chosen[j])?'yes':'no'
        if(j!==r)return ''
        if(!c)return 'hot'
        if(c>(v===2?1:2))return 'dim'
        return 'hot'
      })
      if(!i)return frame('圈定检查范围',visual,[
        'R 记录选课情况。除数有数据库和网络两项，每个人都要逐项核对，多选不扣分。',
        '把选了数据库和选了网络的两组姓名求交集。这里假设学生姓名唯一。',
        '从全部学生出发，连一门课也没选的赵六也要参与检查。'
      ][v])
      if(result)return frame('读出结果',visual+tags(...final.map(x=>chip(x,'yes'))),[
        '张三多选了一门，王五正好选齐。两人都覆盖了除数中的每一门课程。',
        '两列都有勾的姓名才在交集内。要求哪两门，就检查哪两个集合。',
        '李四选了其他课，赵六没有选课。他们都没有选数据库，差集里应当保留两人。'
      ][v])
      const why=v===2 ? (chosen[r][0]?'选了数据库，扣除。':'没有选数据库，保留。') :
        ['两项都有，多选计算机不影响结果。','缺了数据库这一项，排除。','两项刚好都满足，保留。'][r]
      return frame('检查'+names[r],visual,names[r]+why)
    })
  })

  register([4],'一条 SQL 会改变哪些行？',['修改','删除','插入','查询排序'],v=>{
    const people=[[1,'徐洪国',37],[2,'王芳芳',26],[3,'徐晓盛',24],[4,'陈晓',30],[5,'郑凯',27]]
    const target=[4,2,6,null][v]
    const lines=[
      ['UPDATE student SET age = 45','WHERE id = 4;'],
      ['DELETE FROM student','WHERE id = 2;'],
      ['INSERT INTO student (id, name, age)',"VALUES (6, '张三', 18);"],
      ['SELECT id, name, age FROM student','ORDER BY age ASC;']
    ][v]
    const after=[
      people.map(p=>p[0]===target ? [target,p[1],45] : p),
      people.filter(p=>p[0]!==target),
      [...people,[6,'张三',18]],
      [...people].sort((a,b)=>a[2]-b[2])
    ][v]
    const view=(rows,tone)=>grid(v===3 && rows===after?'查询结果':'student · 示例字段',['id','name','age'],rows,tone)
    return [
      frame('观察原表',view(people)+sql(lines,0),[
        '把陈晓的年龄改成 45。姓名可能重名，先确认陈晓的编号是 4。',
        '删除王芳芳的记录。她的编号是 2，用唯一的 id 可以精确定位。',
        '插入一名学生。先看列的顺序，再按顺序填入编号、姓名和年龄。',
        '按年龄从小到大输出三列。观察 age 这一列的原始顺序。'
      ][v]),
      frame(['定位要修改的行','预览即将删除的行','核对主码','找最小值'][v],
        view(people,(r,c)=>v===2 ? c===0?'hot':'' : v===3 ? c===2?r===2?'yes':'hot':'' :
            people[r][0]===target ? v?'cut':'hot' : 'dim')+sql(lines,1),[
          'WHERE id = 4 只命中一行。若省略条件，表中所有人的年龄都会被改为 45。',
          '用相同条件执行 SELECT 可以提前核对范围。删除时，这一行的所有字段都将一起消失。',
          '编号 6 没有被占用。假设未列出的字段可以省略，按列名顺序写入新值。',
          'ASC 表示升序，最小的年龄是 24 岁，所以编号 3 排到最前。'
        ][v]),
      frame(['修改了 1 个字段','余下 4 行','追加了 1 行','结果按年龄升序'][v],view(after,(r,c)=>
        v===3 ? c===2?'yes':'' : v===1 ? c===0?'hot':'' :
        after[r][0]===target && (v===2 || c===2) ? 'yes':'')+sql(lines),[
          '陈晓从 30 岁变成 45 岁，其余字段和其他行保持原样。',
          '编号 2 已经删除。其余学生的 id 保持原值，不需要连续编号。',
          '示例中新增一行张三，表里现在有 6 行。查询时若要保证顺序，还需指定 ORDER BY。',
          '编号依次为 3、2、5、4、1。ORDER BY 只改变查询结果的顺序，原表数据保持原样。'
        ][v])
    ]
  })

  register([5],'跟踪一条约束、一次授权和一个视图',['主码和外码','授权','创建视图'],v=>{
    if(v===1){
      const grant=['GRANT INSERT, DELETE','ON 社团 TO 李平','WITH GRANT OPTION;']
      return [
        ['圈出操作','用户需要插入和删除记录两种权限。'],
        ['指定表与接收者','ON 后写操作对象，TO 后写用户名。此处假设用户李平已存在。'],
        ['允许转授','题目还要求能够把这两项权限再授予别人，所以在末尾添加 WITH GRANT OPTION。']
      ].map(([label,note],i)=>frame(label,row('权限',chip('INSERT','hot'),chip('DELETE','hot'))+
        row('对象',chip(i?'社团':'？',i===1?'hot':''),'→',chip(i?'李平':'？',i===1?'hot':''))+
        row('可转授',chip(i===2?'允许':'尚未指定',i===2?'yes':''))+sql(grant,i),note))
    }
    if(v===2){
      const view=['CREATE VIEW SDB AS','SELECT DISTINCT s.SNO, s.SN FROM S s',
        'JOIN SC x ON s.SNO = x.SNO','JOIN C c ON c.CNO = x.CNO',"WHERE c.CN = 'DB';"]
      const joined=[['S1','张三','DB'],['S1','张三','OS'],['S2','李四','OS'],['S3','王五','DB']]
      return [
        frame('用两次连接找到课名',grid('学生、选课、课程连接后节选',['SNO','SN','CN'],joined)+sql(view,3),
          '建一个视图，列出选修 DB 课的学生。学号连学生和选课，课程号连选课和课程。'),
        frame('只要 DB 课',grid('按课程名过滤',['SNO','SN','CN'],joined,r=>joined[r][2]==='DB'?'hot':'dim')+
          sql(view,4),'WHERE 限定课程名称。张三选 OS 的那行被排除，但他选 DB 的记录还在。'),
        frame('取学生学号、姓名',grid('视图 SDB',['SNO','SN'],joined.filter(t=>t[2]==='DB').map(t=>t.slice(0,2)),()=>'yes')+
          sql(view,0),'用 DISTINCT 去重，再用 CREATE VIEW … AS 给查询命名。普通视图保存的是查询定义，之后可以从 SDB 查询。')
      ]
    }
    const ddl=['CREATE TABLE SC (','  Sno CHAR(5), Cno CHAR(4), G INT,','  PRIMARY KEY (Sno, Cno),',
      '  FOREIGN KEY (Sno) REFERENCES Student(Sno),','  FOREIGN KEY (Cno) REFERENCES Course(Cno)',');']
    const parents=tags(chip('Student · S1 / S2'),chip('Course · C2 / C3'))
    const rows=[['S1','C2',90],['S1','C3',85]]
    const proposals=[['S1','C2',80],['S9','C2',80],['S2','C3',80]]
    return [
      frame('主码由两列一起组成',parents+sc(rows,(_,c)=>c<2?'hot':'')+sql(ddl,2),
        '简化为整数成绩。学号 S1 可以重复，但同一个学号和课程号的组合必须唯一。'),
      ...proposals.map((p,i)=>frame(['相同组合被拒绝','找不到被引用的学生','允许写入'][i],
        parents+sc([...rows,p],(r,c)=>r<2 ? '' : i===2?'yes':c<2-i?'no':'')+sql(ddl,[2,3,4][i]),[
          '试插入（S1，C2，80）。即使成绩不同，主码也与第一行重复，无法插入。',
          '改成（S9，C2，80）。组合虽然新，但学生表里没有 S9，违反学号外码约束。',
          '改成（S2，C3，80）。学号、课程号分别存在，二者的组合也没有重复，检查通过。'
        ][i]))
    ]
  })

  register([6],'先连接，再统计每组有几行',['社团人数','选课数与均分'],v=>{
    if(v){
      const groups=[['S1',[80,90,86,84]],['S2',[90,87,84]],['S3',[88,92]]]
      const query=['SELECT sno, COUNT(DISTINCT cno), AVG(g)','FROM SC GROUP BY sno','HAVING COUNT(DISTINCT cno) > 3;']
      const results=groups.map(([id,scores])=>[id,scores.length,scores.reduce((a,b)=>a+b,0)/scores.length])
      const table=(rows,tone)=>grid('分组统计',['学号','课程数','均分'],rows,tone)
      return [
        frame('把同一学生的成绩放到一起',groups.map(([id,scores])=>row(id,...scores.map((g,j)=>chip(`C${j+1} · ${g}`,'hot')))).join('')+sql(query,1),
          '假设每人每门课只有一条成绩。按 sno 分组，每个学号对应一组课程。'),
        frame('逐组计算',table(results,(_,c)=>c?'hot':'')+sql(query,0),
          '用 COUNT(DISTINCT cno) 数不同课程。S1 有 4 门，均分为 (80 + 90 + 86 + 84) ÷ 4 = 85。'),
        frame('筛掉未超过 3 门的组',table(results,r=>results[r][1]>3?'yes':'dim')+sql(query,2),
          'HAVING 在分组后筛选。S2 恰好 3 门，条件是大于 3，所以只保留 S1。')
      ]
    }
    const clubs=[['01','棋社'],['02','乐社'],['03','书社']]
    const members=[['01','S1'],['01','S2'],['02','S2']]
    const joined=clubs.flatMap(([id,name])=>{
      const found=members.filter(m=>m[0]===id)
      return found.length?found.map(m=>[id,name,m[1]]):[[id,name,'NULL']]
    })
    const query=['SELECT t.编号, t.名称, COUNT(DISTINCT j.学号)','FROM 社团 t LEFT JOIN 参加 j ON t.编号 = j.编号','GROUP BY t.编号, t.名称;']
    const show=tone=>grid('左连接后',['编号','名称','学号'],joined,tone)
    return [
      frame('书社还没有招到人',pair(grid('社团 t',['编号','名称'],clubs,r=>r===2?'hot':''),
        grid('参加 j',['编号','学号'],members)),'题目要求列出每个社团。观察两张表，书社的编号 03 在参加表中找不到。'),
      frame('LEFT JOIN 保留左边的所有社团',show(r=>r===3?'hot':'')+sql(query,1),
        '按编号相等连接。棋社匹配两行，乐社匹配一行。书社没有匹配项，右侧用 NULL 补齐。'),
      frame('按社团分组',show(r=>r<2?'hot':r===2?'yes':'')+sql(query,2),
        '棋社的两条参加记录同属一组。乐社和书社各自成组。'),
      frame('只数有学号的成员',grid('对比两种计数',['名称','COUNT(*)','去重学号'],
        clubs.map(([id,name])=>{
          const matches=joined.filter(r=>r[0]===id)
          return [name,matches.length,new Set(matches.map(r=>r[2]).filter(x=>x!=='NULL')).size]
        }),(r,c)=>r===2 && c===1?'no':c===2?'yes':'')+sql(query,0),
        'COUNT(*) 会把补齐的一行也算进去。COUNT(DISTINCT j.学号) 忽略 NULL 并去重，所以书社是 0 人。')
    ]
  })

  register([7],'同一份选课记录，换三个问法',['同时选两门','未选 C06','全部选修'],v=>{
    const courses=['C02','C06','C08']
    const records=[[1,1,0],[1,0,1],[1,1,1],[0,0,0]]
    const query=[
      ['SELECT sno FROM elective',"WHERE cno IN ('C02', 'C06')",'GROUP BY sno HAVING COUNT(DISTINCT cno) = 2;'],
      ['SELECT s.sno FROM student s','WHERE NOT EXISTS (SELECT 1 FROM elective e',"  WHERE e.sno = s.sno AND e.cno = 'C06');"],
      ['SELECT s.sno FROM student s WHERE NOT EXISTS (','  SELECT 1 FROM course c WHERE NOT EXISTS (',
        '    SELECT 1 FROM elective e','    WHERE e.sno = s.sno AND e.cno = c.cno));']
    ][v]
    const keep=[a=>a[0]&&a[1],a=>!a[1],a=>a.every(Boolean)][v]
    const target=['至少有 C02 和 C06','找不到 C06 记录','找不到缺选的课程'][v]
    return Array.from({length:6},(_,i)=>{
      const r=i-1
      const visual=grid(target,['学号',...courses,'返回'],records.map((a,j)=>
        [students[j][0],...a.map(x=>x?'✓':'—'),j<i ? keep(a)?'是':'否':'？']),(j,c)=>{
        if(c===4&&j<i)return keep(records[j])?'yes':'no'
        if(j!==r||c===4)return ''
        if(!v&&c===3 || v===1&&c!==0&&c!==2)return 'dim'
        return 'hot'
      })+sql(query,!i?0:i===5?[2,1,0][v]:[1,2,3][v])
      if(!i)return frame('先把条件翻译成检查规则',visual,[
        '一行只有一个课程号。先筛出指定课程，再数每个学号对应多少个不同的课程号。',
        '从学生表逐人出发，在选课表里找此人选 C06 的记录。完全没选课的人也要检查。',
        '课程表一共三门。固定一个学生，逐门找他的选课记录。只要有一门缺失，外层 NOT EXISTS 就不成立。'
      ][v])
      if(i===5)return frame('返回 '+students.filter((_,j)=>keep(records[j])).map(x=>x[0]).join('、'),visual,[
        'S1 缺 C08 也可以入选。要求同时选两门，并未要求只有这两门。',
        'S4 没有任何选课记录。如果查询从 elective 出发，会漏掉这个同学。',
        '只有 S3 没有缺选课程。内层 NOT EXISTS 找缺课，外层 NOT EXISTS 排除有缺课的学生。'
      ][v])
      const a=records[r],missing=courses.filter((_,j)=>!a[j])
      return frame('固定学号 '+students[r][0],visual,[
        `指定课程共选了 ${a[0]+a[1]} 门，`,`${a[1]?'能':'不能'}找到 C06 记录，`,
        missing.length?`缺少 ${missing.join('、')}，`:'没有缺课，'
      ][v]+(keep(a)?'保留。':'排除。'))
    })
  })

  // Compute closures one rule at a time. The same calculation checks whether
  // removing a dependency (or one of its left-hand attributes) is sound.
  const covers=(known,wanted)=>[...wanted].every(x=>known.includes(x))
  function closure(seed,rules,onAdd=()=>{}){
    let known=seed
    while(true){
      const next=rules.find(rule=>{
        const [lhs,rhs]=rule.split('→')
        return covers(known,lhs)&&!covers(known,rhs)
      })
      if(!next)return known
      const added=[...next.split('→')[1]].filter(x=>!known.includes(x)).join('')
      known=[...(known+added)].sort().join('')
      onAdd(known,next,added)
    }
  }
  const ruleSet=(rules,active,tone='hot')=>tags(...rules.map(x=>chip(x,x===active?tone:'')))
  const closureCases=[
      ['ABCDEG',['A→D','AB→E','BG→E','CD→G','E→C'],'AE'],
      ['ABCDEFG',['AB→C','CD→E','E→A','A→G'],'BDF'],
      ['ABCD',['A→C','C→A','B→AC','D→AC'],'BD']
  ]
  function closureResult(v,chosen) {
    const [universe,rules]=closureCases[v]
    const seed=[...universe].filter(x=>chosen.includes(x)).join('')
    const path=[]
    const known=closure(seed,rules,(_,rule)=>path.push(rule))
    const isKey=covers(known,universe)
    const redundant=isKey && [...seed].find(x=>covers(closure(seed.replace(x,''),rules),universe))
    const verdict=redundant ? '是超码，删去 '+redundant+' 仍能覆盖全集' :
      isKey ? '是候选码，删去任何一个属性都不再覆盖全集' : '未覆盖全集，还缺 '+[...universe].filter(x=>!known.includes(x)).join('、')
    return `(${seed||'∅'})⁺ = ${known||'∅'}。${verdict}。`+(path.length?'推导顺序为 '+path.join('，')+'。':'')
  }
  function sandbox(v,initial){
    const [universe]=closureCases[v]
    return `<details class="db-try" data-closure="${v}"><summary>自己选属性，试算闭包</summary>
      ${tags(...[...universe].map(x=>`<label><input type="checkbox" value="${x}" ${initial.includes(x)?'checked':''}> ${x}</label>`))}
      <output aria-live="polite">${closureResult(v,initial)}</output></details>`
  }
  document.addEventListener('change',e=>{
    const box=e.target.closest?.('.db-try')
    if(!box)return
    const inputs=Array.from(box.querySelectorAll('input:checked'),x=>x.value)
    box.querySelector('output').textContent=closureResult(Number(box.dataset.closure),inputs)
  })
  register([8],'点亮闭包能推出的属性',['F3 · 求闭包','F4 · 找全候选码','F5 · 唯一候选码'],v=>{
    const [universe,rules,seed]=closureCases[v]
    const frames=[]
    function snapshot(label,note,trial,known,rule='',added=''){
      const slots=tags(...[...universe].map(x=>chip(x,added.includes(x)?'hot':known.includes(x)?'yes':'dim')))
      frames.push(frame(label,ruleSet(rules,rule)+slots+caption(`(${trial})⁺ = { ${[...known].join(', ')} }`),note))
    }
    const trial=(key)=>closure(key,rules,(known,rule,added)=>{
      snapshot('使用 '+rule,`左边的 ${rule.split('→')[0]} 已经凑齐，加入 ${added}。接着重新检查有没有能用的依赖。`,key,known,rule,added)
    })
    snapshot('放入初始属性',[
      '求 (AE)⁺。先把 A 和 E 放进去。只有一条依赖的左边凑齐了，才可以用它。',
      'B、D 只在左边出现，F 从未出现。任何候选码都要带上 BDF，因为没有别的规则能推出它们。',
      'B、D 都没有出现在右部，两个都不能省。先检查 BD 能否决定全体属性。'
    ][v],seed,seed)
    const known=trial(seed)
    if(v===1){
      snapshot('还缺 A、C、E、G','仅有 BDF 推不动。G 只出现在右边，不能帮忙推出其他属性。分别试着补 A、C、E。',seed,known)
      const keys=[]
      for(const x of ['A','C','E']){
        const key=[...seed+x].sort().join('')
        snapshot('从 BDF 重新补入 '+x,`清空上一轮的结果，单独看看 ${key} 能不能推出全集。`,key,key,'',x)
        const reach=trial(key)
        if(covers(reach,universe))keys.push(key)
        snapshot(key+' 是候选码',`覆盖全集。BDF 缺一不可，删掉刚补入的 ${x} 又会回到 BDF，因此已经最小。`,key,reach)
      }
      frames.push(frame('三个候选码',ruleSet(rules)+tags(...keys.map(k=>chip(k,'yes'))),
        '同时补两个或三个会包含已找到的候选码，失去最小性。只补 G 又无法推出 A、C、E，枚举结束。'))
    } else snapshot(v?'BD 是唯一候选码':'不再增加，闭包确定',v?
      'BD 已经覆盖全部属性。每个码都必须包含 B 和 D，任何额外属性都多余。':
      '闭包中没有 B。B 从未出现在右部，无法继续添加。AE 不能决定全部属性。',seed,known)
    frames.at(-1).visual+=sandbox(v,seed)
    return frames
  })

  register([9],'每删一步，都用闭包重新验算',['F6 · 缩左部','F7 · 拆右部'],v=>{
    let rules=v?['AC→EF','B→CE','C→B','AB→D','E→F']:['C→A','CG→D','CG→B','CE→A','ACD→B']
    const frames=[frame('读出原依赖集',ruleSet(rules),v?
      '先找右部包含多个属性的依赖。同一左部能分别推出每个右部属性。':
      '右边都只有一个属性。若想删除整条依赖，要先把它从集合里拿掉，再计算闭包。')]
    function remove(rule,reason){
      const [x,y]=rule.split('→')
      const rest=rules.filter(r=>r!==rule)
      const reach=closure(x,rest)
      const canRemove=covers(reach,y)
      frames.push(frame('试着拿掉 '+rule,ruleSet(rules,rule,'cut')+
        caption(`其余依赖下 (${x})⁺ = { ${[...reach].join(', ')} }`)+tags(chip(canRemove?'可以删除':'必须保留',canRemove?'yes':'no')),reason))
      if(canRemove)rules=rest
    }
    if(v){
      rules=rules.flatMap(rule=>{
        const [x,y]=rule.split('→')
        return [...y].map(a=>x+'→'+a)
      })
      frames.push(frame('右部逐一拆开',ruleSet(rules),'AC→EF 拆成 AC→E、AC→F，B→CE 拆成 B→C、B→E。'))
      remove('AC→E','由 C→B、B→E 可推出 E，不需要 AC→E。')
      remove('AC→F','使用删过的集合。C 推出 B，B 推出 E，最后用 E→F 推出 F。')
      remove('AB→D','拿掉后，没有任何规则能产生 D。保留这一条。')
    }else{
      remove('CE→A','即使暂时拿掉 CE→A，单靠 C→A 就能得到 A。')
      const reach=closure('CD',rules)
      frames.push(frame('ACD→B 中的 A 能省吗？',ruleSet(rules,'ACD→B')+
        caption(`(CD)⁺ = { ${[...reach].join(', ')} }`)+tags(chip('ACD→B','cut'),'→',chip('CD→B','yes')),
        '这次只试着遮住左部的 A，计算闭包时保留原依赖。C 可先得到 A，再由 ACD 推出 B，所以左部只需 CD。'))
      rules=rules.map(rule=>rule==='ACD→B'?'CD→B':rule)
      remove('CG→B','刚得到的 CD→B 派上用场。CG→D 先得到 D，再由 CD→B 推出 B，因此可以删掉 CG→B。')
      remove('CG→D','拿掉 CG→D 后，剩下的规则无法从 CG 推出 D，所以要保留。')
    }
    const lhs=v?'AB':'CD'
    frames.push(frame('再检查左部',ruleSet(rules,v?'AB→D':'CD→B')+
      tags(...[...lhs].map(a=>chip(`${a}⁺ = ${closure(a,rules)}`))),v?
      'A 和 B 各自都推不出 D，所以 AB→D 左部不再缩短。':
      'C 和 D 单独都推不出 B。类似地，C 和 G 单独也推不出 D。两条复合左部都不能再缩短。'))
    frames.push(frame('得到一个最小依赖集',tags(...rules.map(x=>chip(x,'yes'))),
      '右部都是单个属性，左边不能再缩短，整条也不能删除。验算时，原集合与新集合应能互相推出。'))
    return frames
  })

  register([10],'逐关判断最高范式',['N1 · 双候选码','N2 · 部分依赖','传递依赖','BCNF'],v=>{
    const [rules,keys,nonprime,why,steps]=[
      [['B→D','D→B','AB→C'],['AB','AD'],'C','A 必选。加 B 或 D 都能推出剩余属性，单独 A 推不动。',[
        [true,'AB→C','B 和 D 可互推，单独 A、B、D 都推不出 C。C 对两个候选码都是完全依赖。'],
        [true,'B→D','B→D、D→B 的右边都是主属性。AB→C 左边是超码，满足 3NF。'],
        [false,'B→D','B⁺ = BD，得不到 A 和 C。B 是非平凡依赖的决定因素，却不是超码。']
      ]],
      [['A→B','CE→A','E→D'],['CE'],'A、B、D','C 和 E 没出现在右边。CE 可以推出 A、B、D，因而是唯一候选码。',[
        [false,'E→D','E 只是 CE 的真子集，已经能决定非主属性 D，违反 2NF。']
      ]],
      [['B→A','A→C'],['B'],'A、C','B 通过 A 推出 C，是唯一候选码。',[
        [true,'B→A','候选码只有一个属性，本例没有非主属性的部分依赖。'],
        [false,'A→C','A 推不出 B，C 又是非主属性。B 通过 A 传递决定 C，违反 3NF。']
      ]],
      [['A→B','B→A','A→C'],['A','B'],'C','A 和 B 互相决定，且都能推出 C，因此有两个单属性候选码。',[
        [true,'A→C','两个候选码都是单属性，本例没有部分依赖。'],
        [true,'B→A','所列非平凡依赖的每个左部都能决定全部属性，满足 3NF。'],
        [true,'A→B','A⁺、B⁺ 都是 ABC，所有决定因素都是超码，满足 BCNF。']
      ]]
    ][v]
    const levels=['1NF','2NF','3NF','BCNF']
    const view=(n,active)=>ruleSet(rules,active)+row('候选码',...keys.map(k=>chip(k,'hot')))+
      row('非主属性',chip(nonprime))+tags(...levels.map((level,j)=>{
        const status=j>n ? '' : j===0||steps[j-1][0] ? 'yes':'no'
        return chip(level+(status?status==='yes'?' ✓':' ×':''),status)
      }))
    return [frame('已满足 1NF，先找候选码',view(0),why),
      ...steps.map(([pass,rule,note],j)=>frame(
        !pass?'止于 '+levels[j]:j===2?'达到 BCNF':'通过 '+levels[j+1],view(j+1,rule),note))]
  })

  register([11],'把表拆开，还能原样拼回去吗？',['无损连接','产生伪元组','N2 · 逐步分解'],v=>{
    if(v===2){
      const rules=['A→B','CE→A','E→D']
      const schema=(name,key,attrs)=>row(name,chip(`<u>${key}</u>`,'hot'),...[...attrs].map(a=>chip(a)))
      const end=schema('R₁','CE','A')+schema('R₂','A','B')+schema('R₃','E','D')
      return [
        frame('先求候选码',ruleSet(rules)+schema('R','CE','ABD'),'C 和 E 必选，CE 推出全部属性。下划线标出每张表的码。'),
        frame('先把 E→D 拆走',ruleSet(rules,'E→D')+schema('剩余表','CE','AB')+schema('R₃','E','D'),
          'D 只靠 E 就能确定。提取 ED，剩余表保留 E。公共属性 E 决定整张 R₃，这一步无损。'),
        frame('再把 A→B 拆走',ruleSet(rules,'A→B')+end,
          '剩下的表里，CE 通过 A 决定 B。提取 AB，公共属性 A 决定整张 R₂，这一步也无损。'),
        frame('检查分解结果',ruleSet(rules,'CE→A')+end,
          '三条依赖分别在一张子表内就能检查。决定因素 CE、A、E 都是对应表的码，各表满足 BCNF，整个分解无损且保持依赖。')
      ]
    }
    const original=[['S1','C1','刘'],['S1','C2','王'],['S2','C1','刘']]
    const columns=['学生','课程','教师']
    const shared=v?0:1
    const left=original.map(r=>r.slice(0,2))
    const right=[...new Map(original.map(r=>[r[shared]+r[2],[r[shared],r[2]]])).values()]
    const joined=left.flatMap(r=>right.filter(t=>t[0]===r[shared]).map(t=>[...r,t[1]]))
    const phantom=r=>!original.some(old=>old.every((x,j)=>x===r[j]))
    const split=(highlight)=>pair(
      grid('R₁',columns.slice(0,2),left,(_,c,x)=>c===shared && x===highlight?'hot':''),
      grid('R₂',[columns[shared],columns[2]],right,(_,c,x)=>!c && x===highlight?'hot':''))
    return [
      frame('原表有 3 行',grid('每门课只由一位教师讲授',columns,original,(_,c)=>c===1?'hot':''),
        '只给出一条依赖，课程→教师。同一学生可以选多门课，同一门课始终对应同一位教师。'),
      frame('投影成两张表',split()+caption('公共属性为'+columns[shared]),v?
        '第二张表只留下学生和教师，原来是哪门课把他俩联系在一起的信息丢失了。':
        '第二张表只保留课程和教师。重复的 C1 和刘老师组合只保留一次。'),
      frame('按公共属性相等配对',split(v?'S1':'C1')+caption(v?'S1 匹配 2 × 2 = 4 行':'C1 匹配 2 × 1 = 2 行'),v?
        'S1 在两侧各有两行。按学生连接时，每门课都会分别和两位教师配对。':
        'C1 在左边有两人选，在右边只找到刘老师。两人都能准确地找回原来的教师。'),
      frame(v?'连接后多出 2 行':'恰好恢复原表',grid('R₁ ⋈ R₂ · '+joined.length+' 行',columns,joined,r=>
        phantom(joined[r])?'no':v?'':'yes'),v?
        'S1 的 C1 配王老师、C2 配刘老师都是凭空拼出的伪元组。学生不能决定任一子表，分解有损。':
        '二元分解中，公共属性能决定至少一张子表的全部属性，就能保证无损。这里课程决定整个 R₂。')
    ]
  })
})()
