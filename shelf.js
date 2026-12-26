import { projects, lab } from './assets/projects.js?v=3'
import {
  slides,
  notes,
  chapters,
  excerpts,
  mast,
  feature,
  jump,
  scene,
  host,
  dest,
  choices,
  labels,
  initial,
  ico,
  demos,
  orders,
  audit,
} from './art.js?v=3'
const $ = (s) => document.querySelector(s)
const pageHeader = $('header'),
  gallery = $('#gallery')
pageHeader.innerHTML = mast()
$('#ink-ux-lab').innerHTML = feature()
$('.jump').innerHTML = jump()
$('#index').innerHTML = ['全部', '内容创作', '工作效率']
  .map(
    (name, n) =>
      '<button data-category="' + n + '" aria-pressed="' + (n === 0) + '">' + name + '</button>',
  )
  .join('')
gallery.innerHTML = projects
  .map((p, i) =>
    i
      ? '<article class="project" id="' +
        p.id +
        '" data-group="' +
        p.group +
        '" data-id="' +
        i +
        '">' +
        scene(i) +
        '<div class="cardtop"><h3>' +
        p.title +
        '</h3><a href="' +
        host(p) +
        '">' +
        p.name +
        ico('out') +
        '</a></div><p>' +
        p.desc +
        (i === 1 || i === 3
          ? '<button class="zoom">' + (i === 1 ? '展开讲稿' : '放大试读') + ico('out') + '</button>'
          : '') +
        '</p>' +
        '<div class="tail">' +
        (i === 6
          ? '<button class="export">' + ico('down') + '下载待办</button>'
          : choices(labels[i], initial[i])) +
        '<a href="' +
        dest(p) +
        '" ' +
        (i === 3 || i === 5 ? 'download' : '') +
        '>' +
        p.action +
        ico(i === 3 || i === 5 ? 'down' : 'out') +
        '</a></div></article>'
      : '',
  )
  .join('')

let page = 0,
  scope = 1,
  selected = new Set([0, 1, 2, 3])
const board = $('.orders-wrap')
function visibleOrders() {
  return [0, 1, 2, 3].map((i) => page * 4 + i)
}
function update() {
  const focused = document.activeElement.dataset
  board.innerHTML = orders(selected, page, scope)
  const count = visibleOrders().filter((n) => selected.has(n)).length
  $('[data-order="page"]').indeterminate = count > 0 && count < 4
  if (focused.page || focused.order) {
    const key = focused.page ? 'page' : 'order'
    board.querySelector('[data-' + key + '="' + focused[key] + '"]').focus({ preventScroll: true })
  }
  $('.complete').href = lab + 'lab/selection/' + scope + '/' + scope
}
function pageSelect() {
  const ids = visibleOrders(),
    clear = ids.every((i) => selected.has(i))
  ids.forEach((n) => (clear ? selected.delete(n) : selected.add(n)))
}
board.onchange = (e) => {
  const n = e.target.dataset.order
  if (n === 'page') pageSelect()
  else if (n !== undefined) e.target.checked ? selected.add(+n) : selected.delete(+n)
  update()
}
board.onclick = (e) => {
  const button = e.target.closest('button')
  if (!button) return
  if (button.hasAttribute('data-page')) {
    const n = Number(button.dataset.page)
    if (page !== n && !scope) selected.clear()
    page = n
  } else if (scope)
    selected = selected.size === 12 ? new Set() : new Set(Array.from({ length: 12 }, (_, i) => i))
  else pageSelect()
  update()
}
$('.scope').onclick = (e) => {
  const button = e.target.closest('button')
  if (!button || scope === Number(button.dataset.scope)) return
  scope = Number(button.dataset.scope)
  document
    .querySelectorAll('[data-scope]')
    .forEach((el) => el.setAttribute('aria-pressed', el === button))
  selected = new Set(visibleOrders())
  update()
}
document.body.insertAdjacentHTML(
  'beforeend',
  '<dialog aria-labelledby="batch"><h3 id="batch">批量导入<button aria-label="关闭">×</button></h3><p>1,000 条商品中有 17 条缺少编号。通过校验的商品应该先上线吗？</p>' +
    choices(['独立商品资料', '整批统一调价'], 0, 'batch') +
    '<div class="result" aria-live="polite"></div></dialog>',
)
const dialog = $('dialog')
function batch(n) {
  dialog.querySelectorAll('[data-batch]').forEach((b, i) => b.setAttribute('aria-pressed', i === n))
  $('.result').innerHTML =
    '<div class="stats"><span>导入总数<b>1,000</b></span><span>通过校验<b>983</b></span><span>实际生效<b>' +
    (n ? 0 : 983) +
    '</b></span></div><p>' +
    (n
      ? '整批调价需要同时生效。即使 983 条已经通过，也要等另外 17 条修复，再一起提交。'
      : '每条记录可以独立生效。先发布 983 条，修正后只需要重试另外 17 条。') +
    '</p><a href="' +
    lab +
    'lab/import/' +
    n +
    '/' +
    n +
    '">进入导入实验 ' +
    ico('out') +
    '</a>'
}
$('#more').onclick = () => {
  batch(0)
  dialog.showModal()
}
dialog.querySelector('h3 button').onclick = () => dialog.close()
dialog.querySelectorAll('[data-batch]').forEach((b, i) => (b.onclick = () => batch(i)))

const sound = new Audio('assets/review.mp3')
sound.preload = 'metadata'
function drawAudio() {
  const button = $('.listen')
  if (!button) return
  const time = sound.ended ? 0 : sound.currentTime
  const t = Math.min(time / 4.742, 1)
  const bars = document.querySelectorAll('.track rect')
  bars.forEach((el, i) => el.classList.toggle('played', i / bars.length < t))
  $('.elapsed').textContent = '00:0' + time.toFixed(2)
  button.setAttribute('aria-label', sound.paused ? '播放合成样音' : '暂停合成样音')
  button.innerHTML = ico(sound.paused ? 'play' : 'pause')
}
;['play', 'pause', 'timeupdate', 'ended'].forEach((ev) => sound.addEventListener(ev, drawAudio))
function filter(group) {
  for (const card of gallery.children) card.hidden = !!group && Number(card.dataset.group) !== group
  if ($('#voice-to-text').hidden) sound.pause()
  for (const b of $('#index').children)
    b.setAttribute('aria-pressed', +b.dataset.category === group)
}
$('#index').onclick = (e) => {
  const b = e.target.closest('button')
  if (b) filter(+b.dataset.category)
}
const inputs = [...gallery.querySelectorAll('.checklist input')]
gallery.onchange = () =>
  ($('#progress').textContent = '已核对 ' + inputs.filter((el) => el.checked).length + ' / 3')
$('.export').onclick = () => {
  const text = audit.map((s, i) => '- [' + (inputs[i].checked ? 'x' : ' ') + '] ' + s).join('\n')
  const url = URL.createObjectURL(
    new Blob(['# 知识库检查 · 示例待办\n\n' + text + '\n'], {
      type: 'text/markdown;charset=utf-8',
    }),
  )
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'ink-checklist.md'
  anchor.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
gallery.addEventListener('click', async (e) => {
  const b = e.target.closest('button')
  if (!b) return
  const card = b.closest('.project'),
    i = +card.dataset.id
  if (b.classList.contains('zoom')) {
    openRead(card, i)
    return
  }
  if (b.classList.contains('listen')) {
    if (!sound.paused) {
      sound.pause()
      return
    }
    try {
      await sound.play()
    } catch {
      card.querySelector('p').innerHTML =
        '浏览器无法播放。<a href="assets/review.mp3" download>下载合成样音</a>'
    }
    return
  }
  const n = Number(b.dataset.mode ?? b.dataset.chapter)
  if (!Number.isInteger(n)) return
  card
    .querySelectorAll('[data-mode]')
    .forEach((btn, k) => btn.setAttribute('aria-pressed', k === n))
  card.querySelector('.content').innerHTML = demos[i](n)
  if (b.hasAttribute('data-chapter'))
    card.querySelectorAll('[data-chapter]')[n].focus({ preventScroll: true })
  if (i === 2) drawAudio()
})
function reveal() {
  const id = location.hash.slice(1)
  if (!id) return
  const target = document.getElementById(id)
  if (!target) return
  if (target.hidden) filter(0)
  target.scrollIntoView({ block: 'start' })
}
addEventListener('hashchange', reveal)
requestAnimationFrame(reveal)
const fullNotes = [
  '大家好，今天演示的是 HTML 随动手机提词方案。\n\n' + notes[0],
  notes[1] +
    '\n\n［停顿约 3 秒，用鼠标点击电脑右下角翻到下一页。］\n\n你可以选择同 Wi-Fi 直连，或者在不方便连同一个网络时切换到加密的公网中转。',
  '平时准备上台前，只需要双击生成好的启动文件，' + notes[2],
]
const reader = document.createElement('dialog')
reader.setAttribute('aria-labelledby', 'readtitle')
reader.className = 'reader'
document.body.append(reader)
function openRead(card, i) {
  let n = +card.querySelector('[data-mode][aria-pressed=true]').dataset.mode
  reader.innerHTML =
    '<h3 id="readtitle">' +
    (i === 1 ? '演讲稿' : '示例书稿') +
    '<button aria-label="关闭" class="close">×</button></h3><section aria-live="polite"></section>' +
    choices(labels[i], n, 'read')
  const present = () => {
    reader.querySelector('section').innerHTML =
      '<h4>' +
      (i === 1 ? slides[n].replace('<br>', '') : chapters[n]) +
      '</h4><p>' +
      (i === 1 ? fullNotes[n] : excerpts[n]) +
      '</p>'
    reader
      .querySelectorAll('[data-read]')
      .forEach((b, k) => b.setAttribute('aria-pressed', k === n))
  }
  present()
  reader.querySelector('.close').onclick = () => reader.close()
  reader.querySelectorAll('[data-read]').forEach(
    (b, k) =>
      (b.onclick = () => {
        n = k
        card.querySelectorAll('[data-mode]')[n].click()
        present()
      }),
  )
  reader.showModal()
}
