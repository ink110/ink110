import { projects } from './assets/projects.js'
import { plate } from './assets/plates.js'

const index = document.querySelector('#index')
const detail = document.querySelector('#detail')
const number = i => String(i + 1).padStart(2, '0')
const demos = [
  {
    choices: ['独立商品资料', '整批统一调价'],
    view: i => `<div class="stat"><strong>${i ? 0 : 983}</strong><b> / 1,000 条已生效</b></div>
        <div class="meter"><div style="width:${i ? 0 : 98.3}%"></div></div>
        <p>${i ? '通过校验的 983 条也要等。整批调价需要同时生效，否则同一组商品会出现两套价格。' : '每条资料可以独立生效。只需修正出错的 17 条，重试时也只提交这 17 条。'}</p>`,
  },
  {
    choices: ['第 1 页', '第 2 页', '第 3 页'],
    view: i => `<div class="sync"><div class="screen"><small>电脑 · 0${i + 1} / 03</small><b>${['共享屏幕时，让讲稿只留在手机里','口播存在 Markdown 里','双击启动文件，扫码即可开讲'][i]}</b></div>
      <div class="phone"><small>手机 0${i + 1}</small>${['大家好，今天演示的是 HTML 随动手机提词方案。','改动文字时完全不会破坏 HTML 里的排版和动效。','手机打开链接就能跟着翻页了，谢谢大家。'][i]}</div></div>`,
  },
  {
    choices: ['需求', '系统', '复盘'],
    view: i => `<div class="reading"><small>林舟 · 思维操作系统 &nbsp; / &nbsp; 0${number(i)}</small>
      <h4>${['用户说的需求不是真需求','把复杂留给系统','一次失败的改版复盘'][i]}</h4>
      <p>${['她真正想完成的是「把三份数据合成一张表」，导出慢只是这个动作里最扎眼的一环。如果只加按钮，她还是要复制三次。','我们做一个审批流，最省事的做法是让用户自己选审批人、自己填流程。系统很简单，但每个新用户都要学一遍组织架构。','第一，原假设是什么？我们假设用户希望集中。但访谈里没人说他们希望「同时」处理这五件事。'][i]}</p></div>`,
  },
  {
    choices: ['Qwen3-ASR', 'Whisper'],
    view: i => `<div class="speech"><div aria-hidden="true" class="wave">${Array.from({length:54},(_,j)=>`<i style="height:${5 + 34 * Math.abs(Math.sin(j*.84)*Math.cos(j*.21))}px"></i>`).join('')}</div>
      <p>今天讨论的是设计评审<mark>${i?',':'。'}</mark>先把笔记导入<strong>Obsidian</strong>。</p>
      <small>本地测试 · 合成语音 · 项目词表含 Obsidian</small></div>`,
  },
  {
    choices: ['需要确认', '等待输入', '全部完成'],
    view: i => `<div class="tasks"><small>菜单栏预览 &nbsp; · &nbsp; ${['1 个等你处理 · 1 个运行中','1 个等待输入 · 1 个运行中','暂无活跃任务'][i]}</small>
      <p><i class="signal" data-s="${i}"></i>整理讲稿 <b>${['等你处理','等待输入','已完成'][i]}</b></p>
      <p><i class="signal" data-s="${i===2 ? 2 : 1}"></i>生成预览 <b>${i===2?'已完成':'运行中'}</b></p></div>`,
  },
  {
    choices: ['附件存储顺序', '正文引用顺序'],
    view: i => `<div class="images">${(i?['PNG','GIF','PNG']:['GIF','PNG']).map((s,n)=>`<div><span class="pic ${s}">${s}</span><small>${n===2?'复用第 1 张':(i?'引用 ':'附件 ')+(n+1)}</small></div>`).join('')}</div><p>${i?'按正文引用标识找到文件，三处引用只需要两个附件。':'如果只看附件顺序，第一张就会放错。'}</p>`,
  },
  {
    choices: [],
    view: () => `<div class="audit"><small id="progress">已核对 0 / 3</small>${['修复目录里失效的笔记链接','补齐第 3 篇文章的图片','把遗漏的两篇笔记加入索引'].map(x=>`<label><input type="checkbox"><span>${x}</span></label>`).join('')}</div>`,
  }
]

index.innerHTML = projects.map((p,i)=>`<a href="#${p.id}" style="--ink:${p.color};--paper:${p.paper}"><small>${number(i)}</small>
  <div><b>${p.title}</b><span>${p.name}</span></div><em>↗</em></a>`).join('')

function render() {
  const i = Math.max(0, projects.findIndex(p => p.id === location.hash.slice(1)))
  const p = projects[i], demo = demos[i]
  const repo = 'https://github.com/ink110/' + p.id
  const target = p.href || repo + (p.path.startsWith('#') ? '' : '/') + p.path
  document.querySelector('#next').href = '#' + projects[(i+1)%projects.length].id
  document.title = p.name + ' · Ink 作品索引'
  Array.from(index.children).forEach((link,j) => {
    if (i===j) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  })
  detail.style = '--ink:'+p.color+';--paper:'+p.paper
  detail.innerHTML = `<div class="lead"><div><small>${number(i)} &nbsp; / &nbsp; ${p.tag}</small><h3>${p.task}</h3><p>${p.desc}</p></div>${plate(i,p.color,p.paper)}</div>
    <section>
      ${demo.choices.length?`<div class="choices" role="group" aria-label="选择演示状态">${demo.choices.map((x,n)=>`<button type="button" data-mode="${n}">${x}</button>`).join('')}</div>`:''}
      <div id="sample" aria-live="polite"></div>
    </section>
    <div class="actions"><a class="cta" href="${target}" ${i===2?'download':''}>${p.action} ${i===2?'↓':'↗'}</a><a href="${repo}">GitHub 源码 ↗</a></div>`
  const buttons = detail.querySelectorAll('[data-mode]')
  function show(n) {
    buttons.forEach((button,k)=>button.setAttribute('aria-pressed', String(k===n)))
    detail.querySelector('#sample').innerHTML = demo.view(n)
    if(i===0) detail.querySelector('.cta').href = target+'/'+n+'/'+n
  }
  buttons.forEach((btn,n)=>btn.onclick=()=>show(n))
  show(0)
  if(location.hash) {
    const mobile = matchMedia('(max-width: 760px)').matches
    const top = document.querySelector('#projects')
    if(mobile || top.getBoundingClientRect().top<0 || detail.getBoundingClientRect().bottom>innerHeight)
      top.scrollIntoView({block:'start'})
    if(mobile) index.children[i].scrollIntoView({inline:'center',block:'nearest'})
  }
}
detail.addEventListener('change', () => {
  const progress = document.querySelector('#progress')
  if(progress) progress.textContent = '已核对 '+detail.querySelectorAll('input:checked').length+' / 3'
})
addEventListener('hashchange',render)
render()
