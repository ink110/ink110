import { projects, lab } from './assets/projects.js?v=5'
import { mast, feature, jump, projectCard, choices, ico, orders } from './art.js?v=6'
const $ = (s) => document.querySelector(s)
const pageHeader = $('header'),
  gallery = $('#gallery')
pageHeader.innerHTML = mast()
$('#ink-ux-lab').innerHTML = feature()
$('.jump').innerHTML = jump()
gallery.innerHTML = projects.map(projectCard).join('')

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

// Module content can arrive after the browser has tried to follow a fragment.
const fragment = location.hash.slice(1)
if (fragment === 'tools' || projects.some(({ id }) => id === fragment)) {
  document.getElementById(fragment).scrollIntoView({ block: 'start' })
}
