import { lab, github, projects } from './assets/projects.js?v=3'

const paths = {
  arrow: 'M4 12H20M13 5L20 12L13 19',
  out: 'M5 19L19 5M5 5H19V19',
  next: 'M9 5L16 12L9 19',
  prev: 'M15 5L8 12L15 19',
  check: 'M4 12L9.2 17L20 6',
  refresh: 'M3.5 10a8.6 8.6 0 1 1 1 7M3.5 4v6h6',
  mic: 'M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3',
  down: 'M12 3V16M6 10L12 16L18 10M4 17v4h16v-4',
  file: 'M5 3H14L19 8V21H5ZM14 3V8H19M9 12H15M9 16H13',
  book: 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  layer: 'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',
  list: 'M10 6H21M10 12H21M10 18H21M2 5L4 7L7 3.5M2 11L4 13L7 9.5M2 17L4 19L7 15.5',
  bell: 'M5 11Q5 4 12 4T19 11V14L21 17H3L5 14ZM12 2V4M10 20Q12 22 14 20',
  play: 'M7 4L20 12L7 20Z',
  pause: 'M7 5H10V19H7ZM15 5H18V19H15Z',
  wifi: 'M2 8Q12 0 22 8M6 12Q12 7 18 12M10 16Q12 14 14 16M12 19V19.2',
  power: 'M2 6H20V18H2ZM22.5 10V14M5 9H16V15H5Z',
  slide: 'M3 4H21V16H3ZM8 21L12 16L16 21',
  link: 'M9 15L15 9M11 6L13 4A5 5 0 0 1 20 11L18 13M13 18L11 20A5 5 0 0 1 4 13L6 11',
  undo: 'M3 9H15a6 6 0 0 1 0 12H10M8 4L3 9L8 14',
  photo: 'M3 4H21V20H3ZM3 16L9 10L13 14L16 11L21 16M16 8H16.1',
  doc: 'M6 3H18L21 6V21H6ZM3 7H6M3 12H6M3 17H6M10 9H16M10 13H16',
  upload: 'M3 15V20H21V15M12 15V3M6 9L12 3L18 9',
}
export function ico(key) {
  return (
    '<svg viewBox="0 0 24 24" class="ico" fill="' +
    (['play', 'pause'].includes(key) ? 'currentColor' : 'none') +
    '" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="' +
    paths[key] +
    '"/></svg>'
  )
}
export const mark =
  '<svg viewBox="0 0 343 182" class="ink" fill="currentColor" aria-label="Ink" role="img"><path fill="#214bfa" d="M0 0H43V39H0Z"/><path d="M0 51H43V182H0Z M55 51H96V69C105 55 120 47 140 47C171 47 188 66 188 97V182H145V108C145 90 139 81 124 81C109 81 98 91 98 110V182H55Z M200 0H243V97L285 51H337L286 103L343 182H291L256 131L243 144V182H200Z"/></svg>'
const cursor =
  '<svg viewBox="0 0 46 56" class="cursor" aria-hidden="true"><path d="M5 4L41 29L24 32L16 51Z" fill="#0e111a" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/></svg>'
export function mast(isCover = false) {
  return (
    '<a class="logo" href="#top">' +
    mark +
    '<b>行者</b><span>UX 设计师</span></a>' +
    (isCover
      ? '<span class="folio">交互设计　/　创作工具</span>'
      : '<nav><a href="#ink-ux-lab">设计实验</a><a href="#tools">开源工具</a><a href="' +
        github.slice(0, -1) +
        '">GitHub ' +
        ico('out') +
        '</a></nav>')
  )
}
export const num = (n) => String(n).padStart(2, '0')
export const host = (p) => github + p.id
export const dest = (p) => p.href || host(p) + (p.path.startsWith('#') ? '' : '/') + p.path
export const wave = [
  12, 25, 90, 93, 92, 94, 77, 25, 25, 23, 88, 86, 82, 81, 88, 54, 25, 26, 30, 84, 86, 74, 72, 76,
  93, 91, 84, 83, 87, 84, 86, 81, 59, 44, 48, 47, 84, 85, 75, 46, 50, 50, 82, 89, 83, 45, 18, 29,
  81, 87, 87, 77, 25, 16, 34, 30, 68, 86, 93, 95, 50, 50, 48, 66, 79, 73, 64, 55, 36, 14, 3, 0, 0,
  0, 0, 0, 1, 13, 31, 32, 57, 91, 86, 78, 84, 84, 36, 72, 88, 88, 84, 65, 29, 7, 65, 78, 72, 55, 24,
  23, 52, 89, 85, 78, 31, 31, 94, 84, 82, 74, 73, 74, 78, 92, 88, 88, 81, 42, 70, 83, 48, 25, 9, 8,
  19, 19, 36, 89, 87, 76, 31, 76, 86, 81, 80, 79, 81, 69, 67, 61, 49, 22, 1, 0, 0, 0, 0, 0,
]
const amounts = [256, 896, 258, 120, 859, 650, 480, 620, 760, 228, 121, 699]
const pick = (label, name, on) =>
  '<label class="pick"><input aria-label="' +
  label +
  '" type="checkbox" data-order="' +
  name +
  '" ' +
  (on ? 'checked' : '') +
  '><span>' +
  ico('check') +
  '</span></label>'
export function orders(ids = new Set([0, 1, 2, 3]), page = 0, scope = 1) {
  const rows = Array.from({ length: 4 }, (_, n) => page * 4 + n)
  const count = rows.filter((n) => ids.has(n)).length
  return (
    '<div class="orders"><div class="o-title">订单列表 <strong aria-live="polite">已选 <b>' +
    ids.size +
    '</b> / 12</strong></div>' +
    '<div class="o-row o-head">' +
    pick('选择本页', 'page', count === 4) +
    '<span>订单号</span><span>金额</span><span>状态</span></div>' +
    rows
      .map(
        (i) =>
          '<div class="o-row">' +
          pick('选择订单 IN-' + (1852 + i), i, ids.has(i)) +
          '<span>#IN-' +
          (1852 + i) +
          '</span><span>¥' +
          amounts[i] +
          '</span><span class="pending">待处理</span></div>',
      )
      .join('') +
    '<div class="o-end"><button data-order="all">' +
    (scope
      ? ids.size === 12
        ? '清空选择'
        : '选中全部 12 条'
      : count === 4
        ? '取消本页全选'
        : '选中本页 4 条') +
    '</button><div class="paging">' +
    [0, 1, 2]
      .map(
        (n) =>
          '<button data-page="' +
          n +
          '" aria-label="订单第 ' +
          (n + 1) +
          ' 页" ' +
          (page === n ? 'aria-current="page"' : '') +
          '>' +
          (n + 1) +
          '</button>',
      )
      .join('') +
    '</div></div></div>'
  )
}
export function choices(arr, n, prefix = 'mode') {
  return (
    '<div class="choices">' +
    arr
      .map(
        (v, i) =>
          '<button type="button" data-' +
          prefix +
          '="' +
          i +
          '" aria-pressed="' +
          (i === n) +
          '">' +
          v +
          '</button>',
      )
      .join('') +
    '</div>'
  )
}
export function feature(print = false) {
  return (
    '<div class="hero"><div class="pitch">' +
    '<div class="eyebrow"><span class="lablogo">' +
    ico('layer') +
    '</span> Ink UX Lab <i></i> 交互实验 01</div>' +
    '<h1>点击<span class="select-word">全选<i></i><i></i><i></i><i></i>' +
    cursor +
    '</span><br>会选中几条？</h1>' +
    '<p>12 条订单，每页显示 4 条。<br>翻到下一页，勾选还在吗？</p>' +
    (print
      ? '<span class="primary">动手试试 ' + ico('arrow') + '</span>'
      : '<div class="experiment"><div class="scope">' +
        choices(['仅选本页', '跨页保留'], 1, 'scope') +
        '</div><a class="complete" href="' +
        lab +
        'lab/selection/1/1">进入完整实验 ' +
        ico('out') +
        '</a></div>') +
    '</div><div class="board"><div class="orders-wrap">' +
    orders() +
    '</div></div></div>'
  )
}
export function jump() {
  return (
    '<a href="' +
    lab +
    'library">' +
    ico('layer') +
    '全部 30 个实验</a><a href="' +
    lab +
    'work">' +
    ico('slide') +
    '20 个设计工具</a><a href="' +
    lab +
    'work/compare">' +
    ico('list') +
    '设计走查</a><button id="more">' +
    ico('upload') +
    '试试批量导入</button>'
  )
}
export const chapters = ['用户说的需求不是真需求', '把复杂留给系统', '一次失败的改版复盘']
export const excerpts = [
  '她真正想完成的是「把三份数据合成一张表」，导出慢只是这个动作里最扎眼的一环。如果只加按钮，她还是要复制三次。',
  '我们做一个审批流，最省事的做法是让用户自己选审批人、自己填流程。系统很简单，但每个新用户都要学一遍组织架构。',
  '第一，原假设是什么？我们假设用户希望集中。但访谈里没人说他们希望「同时」处理这五件事。',
]
export const slides = [
  '共享屏幕时，<br>讲稿只留在手机里',
  '改讲稿，<br>不用动幻灯片',
  '双击启动，<br>扫码即可开讲',
]
export const notes = [
  '共享屏幕的时候，电脑上只显示干净的幻灯片画面，而我们的口播台词只出现在自己的手机上。',
  '这套工具把口播拆成了一份纯 Markdown 文档，改动文字时完全不会破坏 HTML 里的排版和动效。',
  '电脑自动弹出演示页，手机打开链接就能跟着翻页了，谢谢大家。',
]
const topIcons = '<span class="os">' + ico('wifi') + ico('power') + '</span>'
export const audit = [
  '修复「评审记录」里的失效链接',
  '补齐「交互规范」中的缺失图片',
  '把遗漏的两篇笔记加入索引',
]
export const demos = [
  null,
  (n = 0) =>
    '<div class="laptop"><div class="lid"><div class="slide"><small>演示画面　' +
    num(n + 1) +
    ' / 03</small><b>' +
    slides[n] +
    '</b><div class="sline"><i style="width:' +
    ((n + 1) * 100) / 3 +
    '%"></i></div></div></div><div class="base"></div></div><div class="phone"><div class="glass"><div class="speaking"><span>口播稿</span><span>' +
    num(n + 1) +
    ' / 03</span></div><p>' +
    notes[n] +
    '</p><b>建议用时　' +
    (n === 1 ? '00:45' : '00:30') +
    '</b></div></div>',
  (n = 0) =>
    '<div class="recorder"><div class="rec-title">' +
    ico('mic') +
    ' 设计评审.wav <span>本地转写</span></div><div class="audio-controls"><button class="listen" aria-label="播放合成样音">' +
    ico('play') +
    '</button><div class="track"><svg viewBox="0 0 444 100" preserveAspectRatio="none" aria-hidden="true">' +
    wave
      .map(
        (v, i) =>
          '<rect x="' +
          i * 3 +
          '" y="' +
          (49 - v / 2) +
          '" width="1.85" rx=".85" height="' +
          (v + 2) +
          '"/>',
      )
      .join('') +
    '</svg><div class="ruler"><span class="elapsed">00:00</span><span>00:04.74</span></div></div></div><div class="transcription"><small>' +
    (n ? 'Whisper' : 'Qwen3-ASR') +
    '</small>今天讨论的是设计评审<mark>' +
    (n ? ',' : '。') +
    '</mark>先把笔记导入<span>Obsidian</span>。</div></div>',
  (n = 0) =>
    '<div class="binding"><div class="leaf toc"><small>林舟 · 思维操作系统</small><strong>目录</strong>' +
    chapters
      .map(
        (c, k) =>
          '<button data-chapter="' +
          k +
          '" aria-pressed="' +
          (k === n) +
          '"><b>' +
          num(k + 1) +
          '</b><span>' +
          c +
          '</span></button>',
      )
      .join('') +
    '</div><div class="leaf excerpt"><small>第' +
    ['一', '二', '三'][n] +
    '章</small><h4>' +
    chapters[n] +
    '</h4><p>' +
    excerpts[n] +
    '</p><em>' +
    num(n + 1) +
    '</em></div></div>',
  (n = 0) =>
    '<div class="menubar"><strong>' +
    ico('bell') +
    ' ' +
    ['1 个等你处理', '1 个等待输入', '暂无活跃任务'][n] +
    '</strong>' +
    topIcons +
    ' 10:24</div><div class="tray"><b>Claude Dispatch</b>' +
    [
      ['首页改版', '等你处理', '等待输入', '已完成'],
      ['生成预览', '运行中', '运行中', '已完成'],
      ['整理设计规范', '已完成', '已完成', '已完成'],
    ]
      .map(
        (row) =>
          '<div><i class="led s' +
          ['等你处理', '等待输入', '运行中', '已完成'].indexOf(row[1 + n]) +
          '"></i>' +
          row[0] +
          '<span>' +
          row[1 + n] +
          '</span></div>',
      )
      .join('') +
    '</div>',
  (n = 0) =>
    '<div class="note"><div class="note-heading">' +
    ico('doc') +
    ' ' +
    (n ? 'Obsidian · 正文顺序' : 'ENEX · 附件顺序') +
    '</div><div class="noteimgs">' +
    (n ? ['presenter', 'reader', 'presenter'] : ['reader', 'presenter'])
      .map(
        (s, k) =>
          '<div><img class="thumb" alt="' +
          (s === 'reader' ? '电子书' : '演示现场') +
          '" src="assets/' +
          s +
          '.jpg"><small>' +
          (k === 2 ? '复用第 1 张' : s === 'reader' ? '电子书' : '演示现场') +
          '</small></div>',
      )
      .join('') +
    '</div><p>' +
    (n ? '三处插图，只需保存两张图片。' : '附件顺序和正文顺序不同。') +
    '</p></div>',
  (n = 0) =>
    '<div class="checklist"><div class="check-heading">' +
    ico('list') +
    ' 知识库检查 <span id="progress">已核对 ' +
    n +
    ' / 3</span></div>' +
    audit
      .map(
        (s, j) =>
          '<label><input type="checkbox" ' +
          (j < n ? 'checked' : '') +
          '><span>' +
          s +
          '</span>' +
          ico(['link', 'photo', 'doc'][j]) +
          '</label>',
      )
      .join('') +
    '</div>',
]
export const initial = [0, 0, 0, 0, 0, 1, 0]
export const labels = [
  [],
  ['第 1 页', '第 2 页', '第 3 页'],
  ['Qwen3-ASR', 'Whisper'],
  ['需求', '系统', '复盘'],
  ['需要确认', '等待输入', '全部完成'],
  ['附件顺序', '正文顺序'],
  [],
]
export function scene(i, n = initial[i]) {
  return '<div class="scene sc' + i + '"><div class="content">' + demos[i](n) + '</div></div>'
}
