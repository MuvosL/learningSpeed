# 课程维护指南

## 从哪里改起

| 变更 | 入口 |
| --- | --- |
| 新增一科 | 新建 courses/<id>/manifest.json 和课程文件，参考 database 或 os |
| 增加一组题 | 在课程目录中按专题分文件，追加到该科 bank，更新本地清单 |
| 只增加讲义 | 放在 resources/学科名 下，运行 `npm run index` |
| 新增 SQL、原卷等专属工具 | 在该科 register.js 的 activities 注册，提供 title、icon、page，按需提供 mount、stop、select 和 position |
| 调整公共入口 | ui/navigation.js 管顶栏，ui/dashboard.js 管专题页，app.js 处理路由、事件和练习会话 |

## 接入一门课

1. 用小写字母开头的英文短名作为目录名和课程 id，可包含数字和连字符。避开全局路径 library 和 search。给进度码分配唯一前缀，例如 MA1。课程名与资料目录名保持一致。
2. 在 manifest.json 写入加载顺序和文件列表。order 越小越靠前，第一门课是新用户的默认科目。文件路径相对当前目录。示例如下。

```json
{
  "order": 40,
  "files": ["content.js", "questions.js", "labs.js", "register.js"]
}
```

3. 参考已有课程准备 modules、lessons、methods、bank。每个专题包含知识点，知识点用 m 引用专题下标，题型用 lesson 引用知识点，题目用 method 引用题型字符串 id。给知识点配置对应的 Lab 演示。脚本共享全局作用域，使用科目专属变量名或闭包。样式限定在课程根元素内。
4. 在最后的 register.js 调用 registerCourse。注册时收集当前科目的演示，建立 topics 和 byMethod 索引。不要把不同科目的演示脚本交错加载。工具名避免与 app.js 中已有动作和页面重名。
5. 运行 `npm run courses` 更新 index.html，提交清单和生成后的入口。仅编辑已有内容无需重新生成。运行 `npm test` 和 `npm run build -- --preview`。后者输出到 .qa 下的新目录，正常发布仍用 `npm run build`。额外图片或 worker 等非清单资源需在 scripts/stage.cjs 中加入发布列表。

## 进度兼容

知识点和题目编号分别从 0 连续递增。只在末尾分配新编号，保留原有编号和专题顺序。题目文件可重新分组，运行时会按编号排序。不要复用旧题号或修改已发布的课程 id 和前缀。

本地记录沿用 learningSpeed:<id>-study-v1。专题和最近题型只保存在本机。content/progress.js 的进度码保留旧格式，恢复后根据上次学习的知识点定位专题。续练按该题型尚未作答的题生成新一轮，错题单独去错题本订正。

## 规模边界

当前仍使用静态脚本，支持直接打开 index.html 和跨科全文搜索。所有科目在启动时加载。若首屏加载成本明显上升，可先为搜索构建单独的轻量索引，再按科目异步加载正文与演示。

学习页的课程简介和每节导入在 `content/study.js` 中维护。导入按原课节编号索引，`order` 可单独指定专题的学习顺序。讲解、方法和演示应给全例子所需条件，卷名、页码和题号留在题库或资料页。
