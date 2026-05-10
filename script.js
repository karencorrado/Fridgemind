let cur = 'v-splash';
function go(id) {
  const prev = document.getElementById(cur);
  const next = document.getElementById(id);
  if (!next || id === cur) return;
  prev.classList.remove('active');
  prev.classList.add('exit');
  setTimeout(() => prev.classList.remove('exit'), 300);
  next.classList.add('active');
  next.scrollTop = 0;
  cur = id;
}
function toggleMethod(el) {
  document.querySelectorAll('.add-method').forEach(m => m.classList.remove('active'));
  el.classList.add('active');
}
function selCat(el) {
  el.parentElement.querySelectorAll('.af-cat').forEach(s => s.classList.remove('sel'));
  el.classList.add('sel');
}
function toggleCheck(el) {
  const item = el.parentElement;
  const name = item.querySelector('.sh-name');
  el.classList.toggle('done');
  name.classList.toggle('done');
  el.textContent = el.classList.contains('done') ? '✓' : '';
  updateProgress();
}
function updateProgress() {
  const all = document.querySelectorAll('.sh-check');
  const done = document.querySelectorAll('.sh-check.done');
  const pct = Math.round(done.length / all.length * 100);
  document.getElementById('sp-fill').style.width = pct + '%';
  document.querySelector('.shopping-header .sub').textContent = done.length + ' de ' + all.length + ' itens marcados';
  document.querySelector('.sp-val').textContent = pct + '%';
}
function selectPlan(el) {
  document.querySelectorAll('.plan-card').forEach(p => p.classList.remove('sel'));
  el.classList.add('sel');
}