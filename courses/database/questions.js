// 题源沿用讲义编号。模拟题拆为独立小问，变式在题干中补全所需条件。
databaseCourse.bank.push(
  // 实体与联系
  {
    id: 0, method: 'er-card', src: '模拟卷单选 3 · 改编',
    title: '一个部门可有多名职员，每名职员只属于一个部门。从职员到部门是什么联系？',
    opts: ['一对一', '一对多', '多对一', '多对多'], answer: '多对一',
    why: '固定一个部门，可找到多名职员。按「职员到部门」读，职员在多端，部门在一端。'
  },
  {
    id: 1, method: 'er-card', src: 'E1',
    title: '每门课只在一个教室上课，一个教室可以安排多门课。教室到课程是一对多联系。',
    opts: ['正确', '错误'], answer: '正确',
    why: '固定一个教室能关联多门课，固定一门课只对应一个教室，故教室为 1 端。'
  },
  {
    id: 2, demo: 2, method: 'er-card', src: 'E4',
    title: '每个司机可以开多辆车，每辆车也可由多名司机使用。司机和车辆之间的联系类型是什么？',
    opts: ['1∶1', '1∶n', 'n∶1', 'm∶n'], answer: 'm∶n',
    why: '两个方向的最大关联数都可以大于 1，属于多对多。'
  },
  {
    id: 3, method: 'er-property', src: 'E1',
    title: '在「学生—选修—课程」的 E-R 图中，期末成绩应连到哪里？',
    opts: ['学生', '选修', '课程', '教室'], answer: '选修',
    why: '同一学生不同课的成绩会不同，同一门课不同学生的成绩也会不同。成绩描述这次选修。'
  },
  {
    id: 4, demo: 1, method: 'er-property', src: 'E3',
    title: '仓库聘用职工时约定聘期和工资。概念设计阶段，这两个属性共同描述什么？',
    opts: ['仓库的位置', '职工的身份', '聘用联系'], answer: '聘用联系',
    why: '聘期与工资来自这次聘用约定。若只记录当前聘用关系且每人只在一个仓库工作，转表后可随仓库编号一起并入职工表。'
  },
  {
    id: 5, method: 'er-property', src: '模拟卷综合题 1 · 改编',
    title: '一个仓库可存多种零件，一种零件可存在多个仓库。哪一项应作为「库存」联系的属性？',
    opts: ['库存量', '仓库面积', '零件规格', '仓库名称'], answer: '库存量',
    why: '面积和名称只描述仓库，规格只描述零件。某种零件在某个仓库里有多少，需要两者一起确定。'
  },
  {
    id: 6, demo: 1, method: 'er-map', src: '模拟卷填空 7 · 改编',
    title: '只含学生、课程两类实体和一个多对多选修联系。按每个实体各建一表、多对多联系独立建表的规则，共建几张表？',
    answer: '3', why: '共建学生表、课程表和选课表。选课表记录每对学号与课程号，还能保存成绩。'
  },
  {
    id: 7, demo: 2, method: 'er-map', src: 'E2 · 变式',
    title: '同一顾客一天内能在同一家店交易多次，日期只精确到天。哪项能唯一标识每一次购物？',
    opts: ['顾客号与商店号', '顾客号、商店号与日期', '顾客号与消费金额', '全局唯一的交易号'], answer: '全局唯一的交易号',
    why: '即使顾客、商店、日期、金额都相同，也可能有两笔不同的交易。单独分配交易号就能区分。'
  },
  {
    id: 8, method: 'er-map', src: 'E5',
    title: '医生可负责多名病人，病人只对应一名主管医生。按一对多合并联系，外码应放在哪里？',
    opts: ['医生表保存一个病历号', '病人表保存主管医生工作证号', '科室表保存一个病历号'], answer: '病人表保存主管医生工作证号',
    why: '病人为多端。多条病人记录可以引用同一个医生工作证号，医生表无需重复登记。'
  },

  // 关系代数
  {
    id: 9, method: 'ra-plan', src: '模拟卷单选 5 · 改编',
    title: '并、差、选择、投影之外，关系代数五种基本运算还缺哪一种？',
    opts: ['连接 ⋈', '除 ÷', '笛卡儿积 ×', '交 ∩'], answer: '笛卡儿积 ×',
    why: '笛卡儿积把两边的行逐一配对。连接可通过笛卡儿积和选择等基本运算表示。'
  },
  {
    id: 10, method: 'ra-plan', src: '模拟卷单选 15 · 改编',
    title: '给 R(A,B,C)、S(C,D)。按集合语义求满足 R.C = S.C 的 A、B、D，哪个顺序可行？',
    opts: ['先做 R×S，按两列 C 相等筛行，最后投影 A、B、D', '先投影 A、B、D，再按两列 C 相等筛行', '先从两表中去掉 C，再做笛卡儿积'], answer: '先做 R×S，按两列 C 相等筛行，最后投影 A、B、D',
    why: '两列 C 是配对条件，比较之前必须保留。先去掉它们就无法判断两条记录是否匹配。'
  },
  {
    id: 11, demo: 1, method: 'ra-plan', src: 'B2 · 变式',
    title: '学生表有三行（编号，姓名，年龄）为 (1,王华,20)、(2,王华,21)、(3,陈晓,19)。经典关系代数 π姓名(σ年龄≥20(学生)) 有几行？',
    answer: '1', why: '先选出前两行，再投影姓名。两人同名，关系代数按集合去重，结果只留一个「王华」。'
  },
  {
    id: 12, demo: 2, method: 'ra-sets', src: 'A3',
    title: 'U 是所有学生学号，T 是至少选过一门课的学号，X 是选过 C2 的学号。怎样找出没选 C2 的全部学生学号？',
    opts: ['T − X', 'U − X', 'X − U', 'U ∩ X'], answer: 'U − X',
    why: '从所有学生中扣掉选 C2 的人。若从 T 开始，一门课都没选的人已经被遗漏。'
  },
  {
    id: 13, demo: 1, method: 'ra-sets', src: 'A4 · 变式',
    title: '选 C2 的学号有 1、2、4，选 C3 的学号有 2、3、4。两门都选的学生有几人？',
    answer: '2', why: '对两个学号集合取交集，得到 {2,4}，共 2 人。若取并集则会多算 1 和 3。'
  },
  {
    id: 14, demo: 2, method: 'ra-sets', src: '模拟卷设计题 1 · 变式',
    title: '课程号为 C1、C2、C3。有两名张三，一名只选 C1，另一名只选 C2。用全部课程号减去所有张三选过的课程号，剩下什么？',
    opts: ['C1、C2', 'C1、C2、C3', 'C3', '空集'], answer: 'C3',
    why: '所有张三的选课集合合并后是 {C1,C2}。任何一个张三选过的课都会被排除。'
  },
  {
    id: 15, method: 'ra-divide', src: 'A5 · 变式',
    title: '目标课程为数据库、网络。甲选数据库、网络和英语，乙只选网络，丙恰好选数据库和网络。选课关系除以目标课程，得到谁？',
    opts: ['只有丙', '甲、丙', '甲、乙、丙', '只有甲'], answer: '甲、丙',
    why: '除法要求覆盖所有目标项，甲多选英语仍满足。乙缺数据库。'
  },
  {
    id: 16, method: 'ra-divide', src: 'B8',
    title: 'T(学号,课程号) 是全部选课对，K 是 S4 选过的非空课程号集合。T ÷ K 必然包含 S4 本人。',
    opts: ['正确', '错误'], answer: '正确',
    why: 'K 来自 S4 自己的记录，S4 自然覆盖 K。若题目限定「其他学生」，还要显式排除本人。'
  },
  {
    id: 17, method: 'ra-divide', src: 'A6 · 变式',
    title: 'U 含全体 5 个学号，目标课程集合 K 为空，T 为选课对。U − π学号((U × K) − T) 有几个学号？',
    answer: '5', why: 'U × K 为空，缺课记录也为空。没有人因缺课被扣除，因此保留所有学生，包括从未选课者。'
  },

  // SQL 语句
  {
    id: 18, demo: 3, method: 'sql-filter', src: '模拟卷多选 2 · 改编',
    title: "以下哪一个姓名符合 LIKE '%田_'？",
    opts: ['张田', '田明华', '陈力田', '刘田耕'], answer: '刘田耕',
    why: '% 可以匹配任意长度的前缀，_ 恰好匹配一个字符，因此「田」必须位于倒数第二位。'
  },
  {
    id: 19, demo: 3, method: 'sql-filter', src: '模拟卷单选 7 · 改编',
    title: '要找出年龄 AGE 尚未填写、值为 NULL 的记录，使用哪个条件？',
    opts: ['AGE = NULL', 'AGE IS NULL', 'AGE IS NOT NULL', 'AGE = 0'], answer: 'AGE IS NULL',
    why: '普通等号与 NULL 比较的结果为未知，WHERE 只保留条件为真的行。0 又是一个具体数值。'
  },
  {
    id: 20, demo: 3, method: 'sql-filter', src: 'S3',
    title: '成绩 G 从高到低，成绩相同时学号 Sno 从小到大，如何排序？',
    opts: ['ORDER BY Sno ASC, G DESC', 'ORDER BY G ASC, Sno DESC', 'ORDER BY G DESC, Sno ASC'], answer: 'ORDER BY G DESC, Sno ASC',
    why: '主要排序列放在前面。先按成绩降序，再在同分记录中按学号升序。'
  },
  {
    id: 21, method: 'sql-edit', src: 'S1 · 变式',
    title: "student 表中有两个陈晓，主码 id 分别为 4 和 9。只想把 4 号的年龄改为 45，该写哪条语句？",
    opts: ["UPDATE student SET age = 45 WHERE name = '陈晓'", 'UPDATE student SET age = 45 WHERE id = 4', 'UPDATE student SET age = 45'], answer: 'UPDATE student SET age = 45 WHERE id = 4',
    why: '用主码只命中一行。按姓名会同时修改两个陈晓，省略 WHERE 会修改全表。'
  },
  {
    id: 22, method: 'sql-edit', src: 'S3 · 变式',
    title: 'Student 表只有三名学生，SA 分别为 19、20、18。执行 UPDATE Student SET SA = SA + 1 后，三人的年龄总和为多少？',
    answer: '60', why: '没有 WHERE，三行都更新。年龄变为 20、21、19，总和 60。'
  },
  {
    id: 23, demo: 1, method: 'sql-edit', src: 'S5',
    title: 'SC 外码引用课程表 C，禁止删除仍被引用的课程，且没有其他引用。要删除一门课和相关选课记录，在同一事务中先做什么？',
    opts: ['先删除 C 中的目标课程', '先删除整张 SC 表', '先删除 SC 中该课程的记录'], answer: '先删除 SC 中该课程的记录',
    why: '先解除相关行的外码引用，再删除课程。只删目标记录，其他课程的选课信息要保留。'
  },
  {
    id: 24, method: 'sql-ddl', src: '模拟卷多选 3 · 改编',
    title: '只声明 TeacherNO INT NOT NULL UNIQUE，能确定哪件事？',
    opts: ['这一列已声明为主码', '允许多个空值', '这一列为非空且唯一的整数', '允许存姓名'], answer: '这一列为非空且唯一的整数',
    why: 'INT、NOT NULL、UNIQUE 分别限制类型、非空和唯一性。并未显式声明 PRIMARY KEY。'
  },
  {
    id: 25, method: 'sql-ddl', src: 'S2 · 变式',
    title: 'SC(sno,cno) 只有联合主码 (sno,cno)，已存 (S1,C1)。假定学生、课程均存在，哪一行可以再插入？',
    opts: ['(S1,C2)', '(S1,C1)', '(NULL,C2)', '(S2,NULL)'], answer: '(S1,C2)',
    why: '联合主码要求组合唯一、组成列均非空。只重复其中的学号没有问题。'
  },
  {
    id: 26, method: 'sql-ddl', src: '模拟卷综合题 2',
    title: '库存表 Storage(wno,mno,storenumber) 同时引用仓库和零件各自的主码。按两个实体分别建立引用，需要几条外码约束？',
    answer: '2', why: 'wno 引用 Warehouse，mno 引用 Material。两列共同组成一个主码，但分别承担两条引用约束。'
  },
  {
    id: 27, demo: 1, method: 'sql-access', src: 'S8',
    title: '把社团表的插入、删除权限授给李平，还允许他转授这两项权限。GRANT 末尾应补什么？',
    opts: ['WITH CHECK OPTION', 'WITH GRANT OPTION', 'GROUP BY', 'PRIMARY KEY'], answer: 'WITH GRANT OPTION',
    why: 'GRANT INSERT, DELETE ON 社团 TO 李平 WITH GRANT OPTION 同时授予操作和转授权限。'
  },
  {
    id: 28, demo: 2, method: 'sql-access', src: 'S7',
    title: '已经写好查询 DB 课程学生学号和姓名的 SELECT 语句。要把查询定义保存为普通视图 SDB，在它之前加什么？',
    opts: ['CREATE INDEX SDB ON', 'CREATE TABLE SDB AS', 'CREATE VIEW SDB AS'], answer: 'CREATE VIEW SDB AS',
    why: 'CREATE VIEW 用于给查询定义命名，之后可以在查询中引用 SDB。'
  },
  {
    id: 29, demo: 1, method: 'sql-access', src: 'S3',
    title: '仅授予赵华向 Student 表插入和修改记录的权限，应使用哪组权限？',
    opts: ['INSERT, UPDATE', 'SELECT, DELETE', 'INSERT, ALTER', 'UPDATE, DELETE'], answer: 'INSERT, UPDATE',
    why: '插入新行对应 INSERT，改已有行对应 UPDATE。ALTER 用于改变对象定义。'
  },
  {
    id: 30, demo: 1, method: 'sql-join', src: '模拟卷单选 11 · 改编',
    title: 'S 存学号、姓名、性别，C 存课程号与课程名，SC 存学号与课程号。求选过 COMPUTER 课程的女生姓名，需要哪些表？',
    opts: ['只需 S', 'S 和 C', 'SC 和 C', 'S、SC 和 C'], answer: 'S、SC 和 C',
    why: 'S 提供姓名与性别，C 提供课程名。还需要 SC 才能知道哪个学生实际选了哪门课。'
  },
  {
    id: 31, method: 'sql-join', src: 'S8',
    title: '统计每个社团人数，必须保留没有成员的社团。以社团 t 为左表，参加 j 为右表，怎样连接？',
    opts: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN'], answer: 'LEFT JOIN',
    why: 'LEFT JOIN 保留左表的未匹配行。按社团分组并数右侧非空学号，空社团才能得到 0。'
  },
  {
    id: 32, demo: 1, method: 'sql-join', src: '模拟卷综合题 4 · 改编',
    title: '视图需要仓库名、零件名与库存量。Warehouse 为仓库，Material 为零件，Storage 记录 wno、mno 和库存量。正确的配对方式是哪一种？',
    opts: ['按 wno 连接库存与仓库，按 mno 连接库存与零件', '按 wno 连接仓库与零件', '把仓库与零件所有行两两组合'], answer: '按 wno 连接库存与仓库，按 mno 连接库存与零件',
    why: '库存行持有两个外码。沿每个外码分别取名称，才能保留真实存在的仓库与零件组合。'
  },
  {
    id: 33, demo: 1, method: 'sql-group', src: '模拟卷单选 8 · 改编',
    title: '高于 60 分的记录对应学号 S1、S1、S3。执行 SELECT COUNT(DISTINCT 学号) FROM 成绩 WHERE 分数 > 60，结果有几行，行内的值是多少？',
    opts: ['2 行，值均为 1', '1 行，值为 3', '1 行，值为 2', '3 行，值均为 1'], answer: '1 行，值为 2',
    why: '没有 GROUP BY，所有筛出的记录作为一组，聚合只返回一行。S1、S3 去重后有两个学号，所以值为 2。'
  },
  {
    id: 34, method: 'sql-group', src: 'S8 · 变式',
    title: '社团与参加记录左连接后，某空社团只对应一行，右表学号为 NULL。该组 COUNT(右表学号) 等于多少？',
    answer: '0', why: 'COUNT(列) 忽略空值。若写 COUNT(*)，左连接补出的这一行也会被计入，结果就成了 1。'
  },
  {
    id: 35, demo: 1, method: 'sql-group', src: 'S5',
    title: 'SC 已经按 sno 分组，要求只留下选修超过三门不同课程的学生。应加哪一项？',
    opts: ['WHERE COUNT(*) > 3', 'HAVING COUNT(DISTINCT cno) > 3', 'HAVING COUNT(DISTINCT cno) >= 3'], answer: 'HAVING COUNT(DISTINCT cno) > 3',
    why: '分组后用 HAVING 筛组。「超过」排除刚好三门，DISTINCT 防止同一课程重复计数。'
  },
  {
    id: 36, method: 'sql-pair', src: 'S4',
    title: "每行选课记录只有一个课程号。WHERE cno = 'C02' AND cno = 'C06' 能筛出同时选了两门课的学生。",
    opts: ['正确', '错误'], answer: '错误',
    why: '一行的同一列无法同时等于两个不同课程号。要把同一个学生的多行合起来检验。'
  },
  {
    id: 37, method: 'sql-pair', src: 'S6 · 变式',
    title: '销售明细中，甲店售出 P1 两次，乙店售出 P1、P2、P3，丙店只售出 P2。先筛 P1、P2，再按店检查 COUNT(DISTINCT PNO) = 2，留下几家店？',
    answer: '1', why: '甲店重复销售 P1，去重后只有一种。乙店两种齐全，额外的 P3 无影响。丙店缺 P1。'
  },
  {
    id: 38, method: 'sql-pair', src: 'S4 · 变式',
    title: "已用 WHERE cno IN ('C02','C06') 筛选。要求同一学生两门都选，应按哪一列分组计不同课程号？",
    opts: ['成绩 grade', '课程号 cno', '学号 sno'], answer: '学号 sno',
    why: '每组要对应一个学生，因此按 sno 分组。同一人组内有两个不同的目标课程号才算选齐。'
  },
  {
    id: 39, demo: 1, method: 'sql-all', src: 'S4',
    title: '从 student s 中查没有选 C06 的学生，子查询别名为 elective e。NOT EXISTS 里要写什么条件？',
    opts: ["e.cno = 'C06'", "e.sno = s.sno AND e.cno = 'C06'", "e.sno = s.sno AND e.cno <> 'C06'"], answer: "e.sno = s.sno AND e.cno = 'C06'",
    why: '检查的是当前学生是否有 C06 记录。只检查课程号会把所有学生放在一起判断。'
  },
  {
    id: 40, demo: 2, method: 'sql-all', src: 'S7',
    title: '用双层 NOT EXISTS 查所有学生都选了的课程名。外层、中层、最内层应依次遍历什么？',
    opts: ['课程、学生、选课记录', '学生、课程、选课记录', '选课记录、课程、学生'], answer: '课程、学生、选课记录',
    why: '先拿一门课，检查是否有学生没选它。若找不到这样的学生，就输出这门课的名称。'
  },
  {
    id: 41, demo: 2, method: 'sql-all', src: 'S6',
    title: '查询卖齐所有商品的商店。对某家店而言，存在一件商品在该店没有任何销售记录，应当保留该店。',
    opts: ['正确', '错误'], answer: '错误',
    why: '这件商品就是反例。双层 NOT EXISTS 只保留找不到任何缺失商品的商店。'
  },

  // 函数依赖
  {
    id: 42, method: 'fd-closure', src: '模拟卷单选 14',
    title: '全集 ABCDEF，依赖 A→C、BC→DE、D→E、CF→B。求 (AB)⁺。',
    opts: ['AB', 'ABC', 'ABCDE', 'ABCDEF'], answer: 'ABCDE',
    why: 'AB 由 A→C 得到 ABC，接着由 BC→DE 得到 ABCDE。没有依赖能推出 F，至此停止。'
  },
  {
    id: 43, method: 'fd-closure', src: 'F1 · 改编',
    title: '给定 D→HG、GP→B、HB→P、AB→CE、A→C、EP→A、CDE→P、ABC→PG。D⁺ 中共有几个属性？',
    answer: '3', why: '由 D 得 H 和 G，此时有 D、H、G。GP 缺 P，HB 缺 B，其余规则也不能触发，闭包共 3 个属性。'
  },
  {
    id: 44, method: 'fd-closure', src: 'F2 · 变式',
    title: '依赖为 B→CE、GC→A、A→P、ABCP→H。从 BG 开始，最终能否推出 H？',
    opts: ['能', '不能'], answer: '能',
    why: 'B 先给出 C、E，已有 G 就能用 GC→A。由 A 得 P，ABCP 此时齐全，可以推出 H。'
  },
  {
    id: 45, demo: 1, method: 'fd-keys', src: 'F4',
    title: '全集 ABCDEFG，依赖 AB→C、CD→E、E→A、A→G。所有候选码共同包含的属性集是什么？',
    opts: ['BD', 'BDF', 'BDFG', 'AE'], answer: 'BDF',
    why: 'B、D、F 从未出现在右部。分别补 A、C 或 E 都可推出全集，故三个候选码的交集恰好是 BDF。'
  },
  {
    id: 46, demo: 2, method: 'fd-keys', src: 'F5',
    title: 'R(A,B,C,D) 的依赖为 A→C、C→A、B→AC、D→AC。哪个是候选码？',
    opts: ['B', 'D', 'ABD', 'BD'], answer: 'BD',
    why: 'B 和 D 都不能被推出，必须同时保留。BD 足以推出 AC，ABD 还能删去 A，只是超码。'
  },
  {
    id: 47, demo: 1, method: 'fd-keys', src: 'N1',
    title: '给定 R(A,B,C,D)，依赖 B→D、D→B、AB→C。一共有几个候选码？',
    answer: '2', why: 'A 必选。补 B 可推出 D 和 C，补 D 可先推出 B 再推出 C。只补 C 无法得到 B、D，所以只有 AB、AD。'
  },
  {
    id: 48, demo: 1, method: 'fd-min', src: 'F7',
    title: 'AC→EF、B→CE、C→B、AB→D、E→F。仅将右部拆成单属性，尚未精简时共有几条依赖？',
    answer: '7', why: '前两条各拆成两条，后面三条不变，2 + 2 + 3 = 7。不能把左部 AC 拆开。'
  },
  {
    id: 49, method: 'fd-min', src: 'F6',
    title: '给 C→A、CG→D、CG→B、CE→A、ACD→B。检查 ACD→B 左部的 A 是否多余，应怎样做？',
    opts: ['在当前依赖集下计算 (CD)⁺', '先删除 ACD→B，再计算 (CD)⁺', '仅计算 A⁺'], answer: '在当前依赖集下计算 (CD)⁺',
    why: '从 CD 出发，可由 C→A 补齐 A，再用 ACD→B。因此左部可缩为 CD。若先删整条就丢掉了关键一步。'
  },
  {
    id: 50, method: 'fd-min', src: 'F6 · 变式',
    title: '给 C→A、CG→D、CD→B、CG→B。移除哪一条仍能推出原来的全部依赖？',
    opts: ['C→A', 'CG→D', 'CD→B', 'CG→B'], answer: 'CG→B',
    why: '移除 CG→B 后，CG 先得 D，再由 CD 得 B。其他三条若移除，都无法从各自左部重新推出右部。'
  },

  // 关系规范化
  {
    id: 51, demo: 1, method: 'nf-level', src: 'N2',
    title: '已满足 1NF 的 R(A,B,C,D,E)，依赖为 A→B、CE→A、E→D。最高满足哪一范式？',
    opts: ['1NF', '2NF', '3NF', 'BCNF'], answer: '1NF',
    why: '唯一候选码是 CE。非主属性 D 只依赖码的一部分 E，存在部分依赖，达不到 2NF。'
  },
  {
    id: 52, method: 'nf-level', src: 'N1',
    title: '已满足 1NF 的 R(A,B,C,D)，依赖为 B→D、D→B、AB→C，候选码为 AB 和 AD。最高属于哪一范式？',
    opts: ['1NF', '2NF', '3NF', 'BCNF'], answer: '3NF',
    why: 'B、D 都是主属性，B→D 与 D→B 符合 3NF。B 不能决定 A，不是超码，故 B→D 违反 BCNF。'
  },
  {
    id: 53, demo: 2, method: 'nf-level', src: '模拟卷填空 4 · 变式',
    title: 'R(A,B,C) 满足 1NF，依赖只有 A→B、B→C 及其推论。最高属于哪一范式？',
    opts: ['1NF', '2NF', '3NF', 'BCNF'], answer: '2NF',
    why: '唯一候选码 A 无部分依赖。B→C 的左部不是超码，右部 C 又是非主属性，因此达不到 3NF。'
  },
  {
    id: 54, demo: 2, method: 'nf-split', src: '模拟卷设计题 2',
    title: 'R(A,B,C,D,E) 中有 ABC→DE、BC→D、D→E。为先消除非主属性对候选码 ABC 的部分依赖，应怎样分成两张表？',
    opts: ['ABC 与 BCDE', 'ABCD 与 DE', 'AB 与 CDE'], answer: 'ABC 与 BCDE',
    why: 'BC 能决定 D，也能经 D 决定 E。把 D 和 E 随 BC 一起提出。若只拆出 DE，ABCD 中仍有 BC→D。'
  },
  {
    id: 55, demo: 2, method: 'nf-split', src: 'N3',
    title: '队员资料表含队员编号、球队名、队长名。每个队员属于一队，每队一名队长，队内有多名队员。怎样消除队长名对队员编号的传递依赖？',
    opts: ['把队长名设为主码', '仅删除球队名', '拆为队员（队员编号，球队名）和球队（球队名，队长名）'], answer: '拆为队员（队员编号，球队名）和球队（球队名，队长名）',
    why: '队员编号决定球队名，球队名决定队长名。拆表后每支球队只需保存一次队长信息。'
  },
  {
    id: 56, demo: 2, method: 'nf-split', src: '模拟卷单选 12 · 变式',
    title: '选课表把课程信息和选课记录混在一起。最后一名学生退课后，删除记录也丢失了仍需保留的课程名称。这是哪种异常？',
    opts: ['插入异常', '删除异常', '修改异常'], answer: '删除异常',
    why: '删除选课事实时连带丢掉了课程事实。将课程资料独立建表，退课只删除选课行就能保留课程。'
  },
  {
    id: 57, method: 'nf-lossless', src: '模拟卷设计题 2 · 改编',
    title: 'BCDE 的依赖为 BC→D、D→E。拆成 BCD 和 DE，哪条依赖直接证明这次连接无损？',
    opts: ['BC→D', 'D→E', 'BC→E'], answer: 'D→E',
    why: '两表的公共属性为 D，由 D→E 得 D⁺ 包含 DE，覆盖整张子表 DE。'
  },
  {
    id: 58, demo: 1, method: 'nf-lossless', src: '无损连接 · 变式',
    title: 'R(A,B,C) 只给出 A→B 及其推论。分解为 AB、BC 后能在 AB 内检查 A→B，所以一定可以无损连接。',
    opts: ['正确', '错误'], answer: '错误',
    why: '公共属性 B 的闭包只有 B，不能决定任一子表。可以在局部检查原依赖，仍可能在连接时产生多余组合。'
  },
  {
    id: 59, demo: 1, method: 'nf-lossless', src: '无损连接 · 变式',
    title: 'R(A,B,C) 仅有 (1,x,甲)、(2,x,乙) 两行。分别投影成 AB 与 BC，再按 B 自然连接，比原来多几行？',
    answer: '2', why: '两边各有两行 B 都等于 x，重连得 2 × 2 = 4 行。额外出现 (1,x,乙) 与 (2,x,甲)，多了 2 行。'
  }
)
