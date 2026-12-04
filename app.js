'use strict';
const $ = id => document.getElementById(id);
const modal = document.querySelector('dialog');
const objects = ['scroll','book','board','beads','bell'];
const values = ['18','50','7'];
let en = 0, paused = false;
try { en = Number(localStorage.getItem('taverne.lang') === 'en'); } catch {}
const t = key => words[key][en];

function button(parent, key, destination = key) {
  const b = document.createElement('button');
  b.textContent = t(key);
  b.onclick = () => openPage(destination);
  parent.append(b);
  return b;
}
for (const key of objects) {
  const b = button($('scene'), key);
  b.id = key;
  b.innerHTML = '<i aria-hidden="true">✦</i><span></span>';
  b.lastChild.dataset.i = key;
}
function render() {
  document.documentElement.lang = en ? 'en' : 'fr';
  document.title = t('title') + ' · ' + t('inn');
  document.querySelectorAll('[data-i]').forEach(e => e.textContent = t(e.dataset.i));
  $('language').innerHTML = en ? 'FR / <b>EN</b>' : '<b>FR</b> / EN';
  $('language').ariaLabel = en ? 'FR / EN · Français' : 'FR / EN · English';
  $('motion').textContent = paused ? '▶' : 'Ⅱ';
  $('motion').ariaLabel = $('motion').title = t(paused ? 'play' : 'pause');
}
$('language').onclick = () => {
  en = 1-en;
  render();
  try { localStorage.setItem('taverne.lang', document.documentElement.lang); } catch {}
};
$('motion').onclick = () => {
  paused = document.body.classList.toggle('paused');
  render();
};
$('menu').onclick = () => openPage('list');
$('close').onclick = () => modal.close();
render();

function openPage(key) {
  const box = $('content');
  box.replaceChildren();
  $('heading').textContent = key === 'answer' ? t('book')+' · 2/2' : t(key)+(key==='book'?' · 1/2':'');
  if (pages[key]) {
    const p = document.createElement('p');
    p.textContent = pages[key][en];
    box.append(p);
  }
  if (key === 'list') objects.forEach(k => button(box,k));
  if (['scroll','board'].includes(key)) button(box,'book');
  if (key === 'bell') button(box,'list');
  if (key === 'book') button(box,'next','answer');
  if (key === 'answer') {
    button(box,'beads');
    button(box,'back','book');
  }
  if (key === 'beads') calculator(box);
  if (!modal.open) modal.showModal();
  $('heading').focus();
  modal.scrollTop = 0;
}

function calculator(box) {
  const result = document.createElement('output');
  const format = n => n.toLocaleString(en?'en-US':'fr-FR');
  function update() {
    const [stock,goal,gain] = values.map(Number);
    if (!values.every(v => /^\d{1,12}$/.test(v))) result.value = t('invalid');
    else if (goal <= stock) result.value = t('done');
    else if (!gain) result.value = t('zero');
    else {
      const days = Math.ceil((goal-stock)/gain);
      result.value = format(days)+' '+t(days===1?'day':'days')+' · '+t('total')+' '+format(stock+days*gain);
    }
  }
  ['stock','goal','gain'].forEach((key,i) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    label.textContent = t(key);
    input.inputMode = 'numeric';
    input.value = values[i];
    input.oninput = () => { values[i] = input.value; update(); };
    label.append(input);
    box.append(label);
  });
  box.append(result);
  update();
}
