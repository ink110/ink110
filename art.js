import { lab, github } from './assets/projects.js?v=5'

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
    '<b>陈浮</b><span>UX 设计师</span></a>' +
    (isCover
      ? '<span class="folio">交互设计　/　创作工具</span>'
      : '<nav><a href="#ink-ux-lab">设计实验</a><a href="#tools">AI 实践</a><a href="' +
        github.slice(0, -1) +
        '">GitHub ' +
        ico('out') +
        '</a></nav>')
  )
}
export const num = (n) => String(n).padStart(2, '0')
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

export function artwork(project) {
  const book = project.id === 'tome'
  const logo = book
    ? '<img class="tome-type" alt="Tome" src="assets/practice/tome.svg?v=ink">'
    : '<img class="neat-type" alt="Neat Freak" src="assets/practice/neat-freak.svg">'
  return `<div class="art ${project.id}-art">
    <div class="signature">${logo}<span class="visit">${ico('out')}</span></div>
    <h3>${project.line}</h3>
    <div class="object"><img src="assets/practice/${book ? 'book.png' : 'folder.webp'}" alt="${book ? '《当 AI 比我快》样书和五章目录' : '蓝色文件夹收起海岛短片的灯塔照片'}"></div>
  </div>`
}

export function projectCard(project) {
  return `<article class="project" id="${project.id}">
    <a href="${github + project.id}" class="cover" aria-label="查看 ${project.name} 项目">${artwork(project)}</a>
    <p>${project.desc}</p>
    <div class="tail">
      <a href="${project.href}">${project.sample} ${ico('arrow')}</a>
      <a href="${github + project.id}">${project.name} ${ico('out')}</a>
    </div>
  </article>`
}
