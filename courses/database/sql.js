const SqlPractice = (() => {
  // S4 uses three tables. Keep only the student attributes used by these queries.
  const tables = [
    {
      name: 'student', label: '学生', note: '学号 · 姓名 · 班级',
      schema: 'sno TEXT PRIMARY KEY, sname TEXT, class TEXT',
      rows: [['S01','陈星','一班'], ['S02','林川','二班'], ['S03','余夏','一班'],
        ['S04','江宁','二班'], ['S05','周悦','一班']]
    },
    {
      name: 'course', label: '课程', note: '课程号 · 课程名 · 学分',
      schema: 'cno TEXT PRIMARY KEY, cname TEXT, credit INTEGER',
      rows: [['C02','数据库',3], ['C03','数据结构',4], ['C06','操作系统',4]]
    },
    {
      name: 'elective', label: '选课', note: '学号 · 课程号 · 成绩',
      schema: 'sno TEXT, cno TEXT, grade INTEGER, PRIMARY KEY(sno,cno)',
      rows: [['S01','C02',95], ['S01','C03',83], ['S01','C06',87],
        ['S02','C02',90], ['S02','C06',94], ['S03','C02',82], ['S03','C03',91], ['S04','C06',79]]
    }
  ]

  const tasks = [
    {
      title: '单表筛选', lesson: 4, sample: 2,
      prompt: '找出 C02 课程中成绩至少为 90 分的同学，返回学号和成绩。',
      hint: '同一条选课记录要同时满足两个条件。用 AND 接上分数限制，别漏掉刚好 90 分的同学。',
      start: "SELECT sno, grade\nFROM elective\nWHERE cno = 'C02';",
      answer: "SELECT sno, grade\nFROM elective\nWHERE cno = 'C02' AND grade >= 90;",
      columns: ['sno', 'grade'], rows: [['S01',95], ['S02',90]]
    },
    {
      title: '分组统计', lesson: 6, sample: 1,
      prompt: '按课程统计选课人数。只保留至少 3 人选修的课程，返回课程号、课程名和人数。',
      hint: '用 cno 连接课程和选课记录。按课程分组后，使用 HAVING 判断每组的行数。',
      start: 'SELECT c.cno, c.cname, e.sno\nFROM course c\nJOIN elective e ON e.cno = c.cno;',
      answer: 'SELECT c.cno, c.cname, COUNT(*) AS total\nFROM course c\nJOIN elective e ON e.cno = c.cno\nGROUP BY c.cno, c.cname\nHAVING COUNT(*) >= 3;',
      columns: ['cno','cname','total'], rows: [['C02','数据库',3], ['C06','操作系统',3]]
    },
    {
      title: '同时选两门', lesson: 7, sample: 2,
      prompt: '找出同时选了 C02 和 C06 的学生，只返回学号。多选了其他课程也算。',
      hint: '一行只代表一门课。先筛出这两门课的记录，再按学号分组，检查每人是否有两种不同的课程号。',
      start: "SELECT sno\nFROM elective\nWHERE cno IN ('C02', 'C06');",
      answer: "SELECT sno\nFROM elective\nWHERE cno IN ('C02', 'C06')\nGROUP BY sno\nHAVING COUNT(DISTINCT cno) = 2;",
      columns: ['sno'], rows: [['S01'], ['S02']]
    },
    {
      title: '没有选 C06', lesson: 7, sample: 0,
      prompt: '找出没选 C06 的学生，返回姓名和班级。完全没选课的人也要列出。',
      hint: '从 student 逐人检查。若 elective 中找不到这名学生选 C06 的记录，就保留他。周悦一门课都没选。',
      start: 'SELECT s.sname, s.class\nFROM student s;',
      answer: "SELECT s.sname, s.class\nFROM student s\nWHERE NOT EXISTS (\n  SELECT 1 FROM elective e\n  WHERE e.sno = s.sno AND e.cno = 'C06'\n);",
      columns: ['sname','class'], rows: [['余夏','一班'], ['周悦','一班']]
    },
    {
      title: '选修全部课程', lesson: 7, sample: 1,
      prompt: '找出选修了课程表中全部课程的学生，只返回姓名。课程增加后，查询也应适用。',
      hint: '把“每一门都选了”改写成“不存在一门课他没选”。内层检查选课记录，外层寻找漏选的课程。',
      start: 'SELECT s.sname\nFROM student s;',
      answer: 'SELECT s.sname\nFROM student s\nWHERE NOT EXISTS (\n  SELECT 1 FROM course c\n  WHERE NOT EXISTS (\n    SELECT 1 FROM elective e\n    WHERE e.sno = s.sno AND e.cno = c.cno\n  )\n);',
      columns: ['sname'], rows: [['陈星']]
    }
  ]
  let index = 0, loading, active
  const drafts = []
  function stop() {
    if (!active) return
    clearTimeout(active.timer)
    active.worker?.terminate()
    active = null
  }
  function select(number) {
    stop()
    index = Number.isInteger(number) && tasks[number] ? number : 0
  }
  function engine() {
    if (typeof sqlWorkerSource === 'string') return Promise.resolve()
    if (!loading) {
      loading = new Promise((resolve, reject) => {
        const script = document.createElement('script')
        script.src = 'vendor/sql-engine.js'
        script.onload = resolve
        script.onerror = () => {
          loading = null
          reject(new Error('无法加载 SQL 引擎。请检查本地构建文件或刷新后重试。'))
        }
        document.head.append(script)
      })
    }
    return loading
  }
  function grid({ columns, rows }, label) {
    const heads = columns.map(c => `<th scope="col">${esc(c)}</th>`).join('')
    const body = rows.map(row => '<tr>' + row.map(v => `<td>${esc(v ?? 'NULL')}</td>`).join('') + '</tr>').join('')
    return `<div class="sql-grid"><table aria-label="${label}"><thead><tr>${heads}</tr></thead><tbody>${body}</tbody></table></div>`
  }
  function fields(table) {
    return table.schema.split(', ').slice(0, table.rows[0].length).map(col => col.split(' ')[0])
  }
  function sample(i) {
    const t = tables[i]
    return `<div class="sql-tables">${tables.map(({label}, n) =>
      `<button data-sample="${n}" aria-pressed="${i === n}">${label}</button>`).join('')}</div>
      <div class="sql-caption"><b>${t.name}</b> <small>${t.note}</small></div>
      ${grid({columns:fields(t),rows:t.rows}, t.label+'表')}`
  }
  function page() {
    const task = tasks[index]
    return `<button class="back" data-do="home">${icon('back')} 学习首页</button>
      <section class="sql-page">
        <div class="row"><h1>SQL 实验室</h1><span class="tag">S4 · 学生选课</span></div>
        <div class="sql-tabs">${tasks.map((t, n) =>
          `<button data-do="sql:${n}" aria-pressed="${index === n}"><span>0${n+1}</span> ${t.title}</button>`).join('')}</div>
        <div class="sql-layout">
          <section class="panel sql-main">
            <h2>${task.prompt}</h2>
            <div class="sql-schema">${tables.map(t =>
              `<code>${t.name}(${fields(t).join(', ')})</code>`).join('')}</div>
            <textarea aria-label="SQL 编辑器" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="10000" rows="8">${esc(drafts[index] ?? task.start)}</textarea>
            <div class="row">
              <button class="btn primary sql-run">${icon('play')}运行 SQL</button>
              <button class="btn sql-reset">重置</button>
              <small class="sql-shortcut">Ctrl / ⌘ + Enter</small>
            </div>
            <div class="sql-output" role="status">在浏览器中运行 SQLite，每次查询都从原始样例开始。</div>
            <details><summary>解题提示</summary><p>${task.hint}</p>
              <button class="textbtn" data-do="lesson:${task.lesson}">${icon('book',17)} 回看互动讲解</button></details>
            <details><summary>参考答案</summary><pre>${esc(task.answer)}</pre>
              <button class="textbtn sql-use">将参考答案填入编辑器</button></details>
          </section>
          <div class="sql-side">
            <section class="panel"><h3>预期结果</h3>${grid(task, '预期结果')}
              <small>只对照样例数据，忽略行序和列名。请按题目顺序选列。</small>
            </section>
            <section class="panel"><h3>样例数据</h3><div class="sql-sample">${sample(task.sample)}</div></section>
          </div>
        </div>
      </section>`
  }
  function result(task, {error, columns, rows, clipped}) {
    if (error) return `<b class="bad">查询未完成</b><div>${esc(error)}</div>`
    // Sorting serialized rows keeps duplicate counts and ignores row order.
    const values = data => JSON.stringify(data.map(row => JSON.stringify(row)).sort())
    const ok = !clipped && values(task.rows) === values(rows)
    const message = clipped ? '结果过长，最多显示 50 行，每个值最多 120 个字符。'
      : ok ? '与样例一致' : '与样例不同，请核对选列、筛选条件和重复行。'
    return `<b class="${ok ? 'good' : 'bad'}">${message}</b> · ${rows.length} 行
      ${grid({columns, rows},'运行结果')}${ok && index < tasks.length - 1
        ? `<button class="textbtn" data-do="sql:${index + 1}">下一题 ${icon('arrow',16)}</button>` : ''}`
  }
  function mount() {
    stop()
    const root = document.querySelector('.sql-page')
    const find = name => root.querySelector(name)
    const editor = find('textarea'), output = find('.sql-output'), run = find('.sql-run')
    const task = tasks[index]
    function changed() {
      stop()
      drafts[index] = editor.value
      run.disabled = false
      output.textContent = '点击运行，查看查询结果。'
    }
    function replace(value) {
      editor.value = value
      changed()
      editor.focus()
    }
    editor.oninput = changed
    editor.onkeydown = event => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        run.click()
      }
    }
    find('.sql-reset').onclick = () => replace(task.start)
    find('.sql-use').onclick = () => replace(task.answer)
    find('.sql-sample').onclick = event => {
      const button = event.target.closest('[data-sample]')
      if (button) {
        find('.sql-sample').innerHTML = sample(Number(button.dataset.sample))
        find('[data-sample][aria-pressed="true"]').focus({preventScroll:true})
      }
    }
    run.onclick = async () => {
      const sql = editor.value.trim()
      if (!sql) {
        output.textContent = '请先输入一条查询语句。'
        editor.focus()
        return
      }
      const job = active = {}
      run.disabled = true
      output.textContent = '正在运行查询…'
      function finish(data) {
        if (active !== job) return
        stop()
        run.disabled = false
        output.innerHTML = result(task, data)
      }
      job.timer = setTimeout(() => finish({error:'运行超时，请缩小查询范围后重试。'}), 5000)
      try {
        await engine()
        if (active !== job) return
        const url = URL.createObjectURL(new Blob([sqlWorkerSource], {type:'text/javascript'}))
        try { job.worker = new Worker(url) } finally { URL.revokeObjectURL(url) }
        job.worker.onmessage = event => finish(event.data)
        job.worker.onerror = () => finish({error:'引擎启动失败，请刷新页面后重试。'})
        job.worker.postMessage({tables, sql})
      } catch (error) {
        finish({error:error.message})
      }
    }
  }
  return { select, page, mount, stop }
})()
