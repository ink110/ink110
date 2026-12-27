const chapters = [...document.querySelectorAll('.paper [data-label],#handoff')];
const current = document.getElementById('position');
function showChapter() {
  const active = chapters.filter(el => el.getBoundingClientRect().top <= 120).pop();
  const text = !active ? '当 AI 比我快' : active.dataset.label || '交接单';
  if (current.textContent !== text) current.textContent = text;
}
window.addEventListener('scroll', showChapter, { passive:true });
window.addEventListener('pageshow', showChapter);
showChapter();

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    const feedback = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(target.innerText.trim());
      feedback.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      feedback.textContent = '请复制选中的文字';
    }
  });
}
