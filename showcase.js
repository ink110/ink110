// Keep in-page navigation current even when a visitor opens a project permalink.
const categories = document.querySelectorAll('nav a[href^="#"]')
const tools = document.getElementById('tools')

let current
function highlightCategory() {
  const reachedEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  const active = reachedEnd || tools.getBoundingClientRect().top <= window.innerHeight * .4 ? '#tools' : '#design'
  if (active === current) return
  current = active
  for (const link of categories) {
    if (link.hash === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}

highlightCategory()
window.addEventListener('scroll', highlightCategory, { passive: true })
window.addEventListener('resize', highlightCategory)
window.addEventListener('pageshow', highlightCategory)
