export const projects = [
  {
    id: "ink-ux-lab", name: "Ink UX Lab", tag: "UX DESIGN", title: "设计决策实验室",
    task: "比较两种交互方案", color: "#1a49bb", paper: "#e9f0ff",
    desc: "同样是 1,000 条商品数据，17 条出错。换一个业务条件，看看有多少条可以立即生效。",
    action: "进入完整实验", href: "https://ink110.github.io/ink-ux-lab/?lang=zh#lab/import",
  },
  {
    id: "html-teleprompter", name: "HTML Teleprompter", tag: "PRESENTATION", title: "随动提词器",
    task: "让手机跟着幻灯片翻页", color:"#085e6b", paper:"#e0f2f0",
    desc: "用电脑演示 HTML 幻灯片，手机只显示口播稿。试着翻一页，看看两块屏幕分别显示什么。",
    action:"查看示例文件", path:"tree/main/examples",
  },
  {
    id: "tome", name: "tome", tag: "PUBLISHING", title: "从资料到书",
    task:"把三次分享编成一本书", color:"#934023", paper:"#faeadc",
    desc:"用虚构讲者林舟的三篇分享试读成书效果。这里摘录自项目示例的合并稿，完整的 Markdown 可以直接下载。",
    action:"下载示例书稿", href:"./assets/mini-demo.md",
  },
  {
    id: "voice-to-text", name: "Voice to Text", tag: "SPEECH", title: "本地语音转写",
    task:"对照两个模型的转写结果", color:"#423898", paper:"#eceafd",
    desc:"同一段合成语音，给两个本地模型相同的项目词表。切换查看实际输出，留意标点和专名。网页不录音。",
    action:"查看安装说明", path:"#安装",
  },
  {
    id: "claude-dispatch", name:"Claude Dispatch", tag:"MACOS", title:"菜单栏任务台",
    task:"找出哪项任务在等你", color:"#ad371d", paper:"#fbe7de",
    desc:"同时开着几个 Claude Code 会话，菜单栏该显示什么？切换模拟状态，看看最需要处理的会话如何排在前面。",
    action:"下载 macOS 版", path:"releases/latest",
  },
  {
    id:"enex-to-obsidian",name:"ENEX to Obsidian",tag:"MIGRATION",title:"印象笔记迁移",
    task:"让图片回到笔记原位",color:"#2f4b89",paper:"#e7edf9",
    desc:"示例文件里，附件按 GIF、PNG 存放，正文却先引用 PNG。切换查看转换结果，第三处引用会复用第一张图片。",
    action:"查看 ENEX 示例",path:"blob/main/examples/demo.enex",
  },
  {
    id:"neat-freak", name:"neat-freak", tag:"KNOWLEDGE", title:"知识库体检",
    task:"把检查报告变成待办",color:"#276345",paper:"#e5f2e7",
    desc:"从检查结果中提取错误和警告，逐项核对。试着整理这份模拟清单，勾选只影响本页。",
    action:"查看检查规则",path:"tree/main/references/kb",
  },
]
