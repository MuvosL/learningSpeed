// Each run gets a fresh in-memory SQLite database in its own disposable worker.
self.onmessage = ({ data: { tables, sql } }) => {
  initSqlJs().then(SQL => {
    const db = new SQL.Database()
    try {
      for (const { name, schema, rows } of tables) {
        db.run(`CREATE TABLE ${name} (${schema})`)
        const params = rows[0].map(() => '?').join(', ')
        for (const row of rows) db.run(`INSERT INTO ${name} VALUES (${params})`, row)
      }
      db.run('PRAGMA query_only = ON')
      let columns, clipped = false
      const rows = []
      for (const stmt of db.iterateStatements(sql)) {
        if (columns) throw new Error('每次运行一条查询，请先删掉多余的语句。')
        columns = stmt.getColumnNames()
        if (!columns.length) throw new Error('这组练习只需查询数据，请使用 SELECT。')
        if (columns.length > 16) throw new Error('结果超过 16 列，请只选取题目需要的字段。')
        while (stmt.step()) {
          if (rows.length === 50) {
            clipped = true
            break
          }
          rows.push(stmt.get().map(value => {
            if (typeof value === 'object' && value !== null) return '[二进制数据]'
            if (typeof value !== 'string' || value.length <= 120) return value
            clipped = true
            return value.slice(0, 120) + '…'
          }))
        }
      }
      if (!columns) throw new Error('请先输入一条查询语句。')
      return { columns: columns.map(c => c.slice(0, 120)), rows, clipped }
    } finally {
      db.close()
    }
  }).then(result => self.postMessage(result), error => {
    self.postMessage({ error: String(error.message || error).slice(0, 300) })
  })
}
