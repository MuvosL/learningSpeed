# 速学自习室

**一个帮大家在期末复习时快速抓住重点的学习站点，附有部分课程讲义、专题训练和试卷。**

[进入自习室](https://muvosl.github.io/learningSpeed/) · [查找复习资料](https://muvosl.github.io/learningSpeed/#/library)

期末周，几门课挤在一起，翻开几百页课件，最难的常常是决定先看哪一页。有时明明记得公式，换个问法就不知道从哪一步开始。做这个站点，就是希望大家带着一道不会的题进来，能找到对应的知识点，看懂解题过程，再独立做出一道同类题。

选课后先进入「学习」。每节课会交代背景、讲清知识点，再用例子演示解题步骤和检查方法。直接点「学完，下一节」就能跨章学习，不需要对照讲义。中途离开后，「继续学习」会回到未学完的课节。

学完后进入「题库」，按题型练习或打开全部题目。想跳过熟悉的内容，可以从章节目录选课，也可以按 `/` 搜索关键词。

## 今天想复习哪门课？

| 课程 | 可以从这些重点开始 | 动手练一练 |
| --- | --- | --- |
| [数据库](https://muvosl.github.io/learningSpeed/#/database/learn) | E-R 图、关系代数、SQL、函数依赖与规范化 | [写一条 SQL，运行后核对结果](https://muvosl.github.io/learningSpeed/#/database/sql) |
| [操作系统](https://muvosl.github.io/learningSpeed/#/os/learn) | 进程调度、同步与死锁、页面置换、磁盘与文件管理 | [跟着演示推一遍算法](https://muvosl.github.io/learningSpeed/#/os/labs) |
| [计算机网络](https://muvosl.github.io/learningSpeed/#/network/learn) | 交换机转发、子网划分、路由更新 | [从 2026 年原卷第 1 题开始](https://muvosl.github.io/learningSpeed/#/network/paper/1) |
| [信息安全概论](https://muvosl.github.io/learningSpeed/#/security/learn) | 密码体制、密钥交换、访问控制与案例分析 | [进入考前演练](https://muvosl.github.io/learningSpeed/#/security/workshop/0) |

## 如果只剩半小时

1. **用 5 分钟找薄弱点。** 对照考试范围选一个专题，先做两道题。记下自己卡在了读题、选方法还是计算。
2. **用 10 分钟弄懂关键一步。** 打开「学习」，先看本章考点，再顺着例子推一遍。遇到算法题，先暂停演示，自己猜下一步，再播放核对。
3. **用 10 分钟独立做同类题。** 切到「题库」，换一道题从头做。能说清为什么选这个方法，再往下走。
4. **留 5 分钟订正。** 打开「错题本」，遮住答案重新推一遍。下次复习可以直接从还没订正的题开始。

比如复习页面置换时，可以把同一串页面访问序列分别用 FIFO 和 LRU 算一遍。每次命中时停一下，想想这次访问会不会改变下一次被换出的页面。弄清两种算法分别看的是「什么时候装入」和「最近什么时候用过」，再做变式题就有了判断依据。

## 讲义、试卷和进度

- **找资料**　打开[资料库](https://muvosl.github.io/learningSpeed/#/library)，按学科筛选或搜索关键词。这里收录了数据库专题训练与模拟试卷、操作系统增补讲义、计算机网络原卷和信息安全概论模拟卷等资料。
- **换设备**　学习记录保存在当前浏览器。换设备或清理浏览器数据前，请在「进度」里分别复制各科进度码。恢复时会覆盖该科已有记录。
- **核对范围**　题解供复习参考。不同课程的考试范围和解题约定可能不同，请优先对照本学期的教学要求。发现题目或解析有误，欢迎[反馈学科、题号和推导过程](https://github.com/MuvosL/learningSpeed/issues)。

## 课程详情与参考来源

<details>
<summary>展开查看题量、专项工具和部分题目的解题约定</summary>

| 学科 | 专题 | 知识点 | 解题方法 | 练习题 |
| --- | ---: | ---: | ---: | ---: |
| [数据库](courses/database/) | 5 | 12 | 20 | 60 |
| [操作系统](courses/os/) | 9 | 27 | 44 | 143 |
| [计算机网络](courses/network/) | 6 | 11 | 19 | 57 |
| [信息安全概论](courses/security/) | 7 | 21 | 21 | 69 |

在[信息安全概论](https://muvosl.github.io/learningSpeed/#/security/home)里，建议先做两道 20 分题，再复习密码体制和案例。课程配有 21 道自测和模拟 A、B 卷的 48 道客观题。多选题需选全选对。[考前演练](https://muvosl.github.io/learningSpeed/#/security/workshop/0)提供 RSA、DH 计算核对，S₁ 查表和权限判定。[期末卷复盘](https://muvosl.github.io/learningSpeed/#/security/workshop/4)中的答案为复习参考。课程进度码为 `IS1.`。

法规时间可核对[网络安全法](https://www.miit.gov.cn/jgsj/zfs/fl/art/2020/art_85f74fb2531449ddbe0d14b0484d2507.html)、[修改决定](https://www.cac.gov.cn/2025-10/29/c_1763461514706581.htm)、[密码法](https://www.nca.gov.cn/sca/xxgk/2023-06/04/content_1057225.shtml)、[数据安全法](https://www.cac.gov.cn/2021-06/11/c_1624994109921955.htm)和[个人信息保护法](https://www.cac.gov.cn/2021-08/20/c_1631050018956556.htm)。另见[等级保护管理办法](https://www.miit.gov.cn/jgsj/xxjsfzs/xxgk/art/2020/art_a981907528694176a61b5b52c2d19895.html)与[英国审计署 WannaCry 报告](https://www.nao.org.uk/reports/investigation-wannacry-cyber%20attack-and-the-nhs/)。

- 数据库涵盖 E-R 图、关系代数、SQL、函数依赖和规范化。[属性闭包](https://muvosl.github.io/learningSpeed/#/database/read/8) 演示的最后一帧允许自选属性，检查推导和候选码。SQL 实验室另有 5 道可执行查询题。
- 操作系统的[截图带练](https://muvosl.github.io/learningSpeed/#/os/diskQuiz/0)包含去重后的 9 道单选与三组填空。单选进入错题本，填空独立核对。磁头调度并列演示截图的最远请求折返口径和走到物理端点的 SCAN。增补讲义原件可在题库按学科下载。原有题号、`learningSpeed:os-study-v1` 和 `OS1.` 进度码继续生效。数据库用单独的 `DB1.` 进度码。

### 用 2026 计算机网络原卷复习

- 从[原卷带练](https://muvosl.github.io/learningSpeed/#/network/paper/1)逐题做起，或在题库下载页搜索「计网 第9题」「RIP」「子网划分」。点击文件图标保存原版 PDF，点击对应的练习入口可直接填答案。
- 11 道大题都能跳到[互动实验室](https://muvosl.github.io/learningSpeed/#/network/labs)看推导。交换机演示结束后可继续发帧，测试何时泛洪、何时单播。[子网实验室](https://muvosl.github.io/learningSpeed/#/network/subnet)可以更换 IP，拖动前缀查看按位与、地址范围和容量。普通子网按 /0 到 /30 进行算术演示，不处理点对点 /31 和单地址 /32。
- 第 1 题按原解的公式还原指数。[第 7 题](https://muvosl.github.io/learningSpeed/#/network/paper/7)分别考虑参考解析假定的 /24 和未指定母网的情形。[第 9 题](https://muvosl.github.io/learningSpeed/#/network/paper/9)按拓扑图核对，另可切换到解析假定的端口编号。IPv6 规范写法参见 [RFC 5952 `4](https://www.rfc-editor.org/rfc/rfc5952.html#section-4)，路由更新规则参见 [RFC 2453 `3.9.2](https://www.rfc-editor.org/rfc/rfc2453.html#section-3.9.2)。
- 计网进度码为 `CN1.`。原卷草稿和核对结果单独保存在本机浏览器，不包含在进度码中。自测按各大题原分值、题内各空等权计分，考试还应写出理由。课程练习与动画均在本地计算。

</details>

## 维护站点

[课程维护与新增科目指南](courses/README.md) · [查看部署记录](https://github.com/MuvosL/learningSpeed/actions)

### 添加可下载的题目或资料

把可以公开的原件放进 [resources](resources/)，第一层目录名就是学科名。下级目录可按年份、题型等自行组织。只添加下载资料时，无需编写课程代码。

```text
resources/
  数据库/
    catalog.json
    …原版讲义.pdf
    …知识点整理版.docx
  计算机网络/
    catalog.json
    2026计算机网络.pdf
  高等数学/
    期末试卷/
      2026 年模拟卷.pdf
```

[索引脚本](scripts/resources.cjs) 按路径递归收录 PDF、Word、PowerPoint、Excel、ZIP、7Z、RAR、TXT、Markdown 和常见图片。仅放文件即可按学科、路径和原文件名搜索。支持多个关键词，以空格分隔。图片型试卷的题干也可手动补进检索词。

每个学科可选一个 `catalog.json`。键为学科目录内的相对路径，用 `/` 分隔。值可包含显示标题、介绍、标签和题干关键词。参考 [数据库目录](resources/数据库/catalog.json)。文件名保留不变，点击文件图标、标题或下载按钮都能取回原件。

```json
{
  "期末试卷/2026 年模拟卷.pdf": {
    "title": "高等数学期末模拟试卷",
    "description": "含试题与参考解答。",
    "tags": ["模拟试卷", "参考答案"],
    "keywords": ["求函数的极限", "分部积分", "泰勒公式"]
  }
}
```

推送到 `main` 后会重新生成索引。本地预览前运行 `npm run index`，可同步更新 [content/resources.js](content/resources.js)。搜索只使用这些索引字段，不会逐份下载文件或自动识别扫描图上的文字。

`resources/` 的内容会随仓库公开。个人讲义、截图、分享记录继续留在 Git 忽略的 `materials/` 中。构建只打包应用引用的静态文件、指定配图、SQL 引擎和可下载资源。数据库原版讲义署名编程张无忌，保留原件署名和禁止倒卖的说明。网站例题和练习按两份资料整理、拆分及改编，题源标记便于回查。

## 预览、测试与部署

使用 Node.js 24 和 npm。在项目根目录运行以下命令。

```sh
npm ci --ignore-scripts
npm run index
npm test
npm run build
```

构建会重建 `_site/`，同时为项目根目录的预览生成 `vendor/sql-engine.js`。双击 `_site/index.html` 可以学习和运行 SQL。浏览器可能直接预览本地 PDF。要检查线上同款下载行为，可用任意静态服务器托管 `_site/`。装有 Python 时可运行 `python -m http.server 8080 --bind 127.0.0.1 --directory _site`，再访问 [本地预览](http://127.0.0.1:8080/)。

[GitHub Actions](.github/workflows/pages.yml) 在 `main` 推送或手动触发时按锁文件安装依赖，生成索引，运行测试，最后按 [GitHub Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) 发布 `_site/`。仓库 Pages 发布源选择 GitHub Actions。所有路径均相对站点根目录，使用哈希路由，刷新子页无需重写规则。

[sql.js](https://github.com/sql-js/sql.js) 的内嵌 WebAssembly 在首次运行查询时按需加载。每次运行都在独立的 Web Worker 里新建内存库，使用同一份学生选课样例。浏览器只比较样例结果，忽略行序和列名，保留重复行和列顺序。查询不会上传。练习仅需单条查询，运行时间上限 5 秒，最多展示 50 行。

## 扩展课程

1. 在 `courses/<课程 ID>/` 定义 `modules`、`lessons`、`methods` 和 `bank`。参考 [数据库课程](courses/database/content.js)、[练习](courses/database/questions.js) 和 [操作系统分模块题库](courses/os/questions/)。知识点和练习题在各自科目内分别从 0 连续编号，新增时追加，已发布的编号保持不变。
2. 每个题型有唯一的英文 `id`，通过 `lesson` 对应知识点。填写识别线索、分步方法、例题、推演与检查方法。每道练习用 `method` 关联解法，`src` 写来源，`why` 写解释。选择或判断题列 2～4 个不同的 `opts`，`answer` 为选项原文。数字填空题省略 `opts`，十六进制题加 `format: 'hex'`。
3. 用 [Lab.register](animations/player.js) 为各知识点注册演示。每种模式返回由 `Lab.frame(步骤名, 图形 HTML, 解说)` 构成的帧数组。题目的 `demo` 可指定关联演示的起始模式，从 0 开始。
4. 在该课所有脚本之后调用 [registerCourse](content/courses.js)，填写唯一的课程 ID、进度码前缀、学科名、图标及实验室配图。学科名与资料目录一致时会自动关联下载。参考 [注册示例](courses/database/register.js)。在课程目录的 `manifest.json` 中列出加载顺序，以注册脚本收尾，再运行 `npm run courses` 更新入口。在 [发布脚本](scripts/stage.cjs) 中列出新增的公开配图。
5. 学科专用工具可在 `activities` 中注册。`page()` 返回页面，`mount()` 绑定交互，`stop()` 清理后台任务。`lessons` 把知识点编号映射到工具的初始参数。可以用 `select()` 和 `position()` 处理分享链接中的题号，或用 `resource` 和 `questionNumber` 关联原件与对应题目。参考[计算机网络注册示例](courses/network/register.js)。
6. 用 [测试](tests/) 检查题型、演示、旧进度兼容和学习流程。新增课程时复用 `validateContent()`、`checkMethods()` 和 `completeLessons()` 补上覆盖。
