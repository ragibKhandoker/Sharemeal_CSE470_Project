// ===== Light / dark theme (remembered between visits) =====
const themeBtn = document.getElementById('themeBtn');
function applyTheme(theme) {
  document.body.classList.toggle('light', theme === 'light');
  themeBtn.textContent = theme === 'light' ? '☀️' : '🌙';
}
applyTheme(localStorage.getItem('theme') || 'dark');
themeBtn.addEventListener('click', () => {
  const next = document.body.classList.contains('light') ? 'dark' : 'light';
  localStorage.setItem('theme', next);
  applyTheme(next);
});

// ===== Mobile menu =====
const navLinks = document.getElementById('navLinks');
document.getElementById('menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Reveal sections on scroll =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Highlight the current section in the nav =====
const sections = document.querySelectorAll('main section[id]');
const navAnchors = navLinks.querySelectorAll('a');
const toTop = document.getElementById('toTop');
function onScroll() {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  toTop.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

// ===== Count-up numbers in the hero =====
document.querySelectorAll('[data-count]').forEach(el => {
  const target = Number(el.dataset.count);
  let n = 0;
  const timer = setInterval(() => {
    n++;
    el.textContent = n;
    if (n >= target) clearInterval(timer);
  }, 900 / target);
});

// ===== Feature tabs =====
document.querySelectorAll('[data-tabs]').forEach(tabs => {
  const buttons = tabs.querySelectorAll('.tab-buttons button');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    tabs.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  }));
});

// ===== Keyboard demo: highlight the control the user presses =====
const keyCards = document.querySelectorAll('#keys .key');
function findKeyCard(key) {
  key = key.toLowerCase();
  return [...keyCards].find(card =>
    card.dataset.keys === ' ' ? key === ' ' : card.dataset.keys.split(' ').includes(key));
}
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  const card = findKeyCard(e.key);
  if (!card) return;
  if (e.key === ' ' || e.key.startsWith('Arrow')) e.preventDefault();
  card.classList.add('pressed');
});
document.addEventListener('keyup', e => {
  const card = findKeyCard(e.key);
  if (card) card.classList.remove('pressed');
});
keyCards.forEach(card => {
  card.addEventListener('mousedown', () => card.classList.add('pressed'));
  ['mouseup', 'mouseleave'].forEach(ev => card.addEventListener(ev, () => card.classList.remove('pressed')));
});

// ===== Difficulty comparison bars =====
const difficulty = {
  easy:   { interval: 5,   perWave: 1, maxOnScreen: 6,  speed: 80 },
  medium: { interval: 3,   perWave: 1, maxOnScreen: 15, speed: 100 },
  hard:   { interval: 1.5, perWave: 2, maxOnScreen: 30, speed: 125 }
};
const diffBars = document.getElementById('diffBars');
function bar(label, valueText, percent) {
  return `<div class="bar">
      <div class="bar-label"><span>${label}</span><span>${valueText}</span></div>
      <div class="bar-track"><div class="bar-fill" data-w="${percent}"></div></div>
    </div>`;
}
function showDifficulty(level) {
  const d = difficulty[level];
  diffBars.innerHTML =
    bar('New aliens every', d.interval + ' s', (1.5 / d.interval) * 100) +
    bar('Aliens per wave', d.perWave, (d.perWave / 2) * 100) +
    bar('Max on screen', d.maxOnScreen, (d.maxOnScreen / 30) * 100) +
    bar('Alien speed', d.speed + ' %', (d.speed / 125) * 100);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    diffBars.querySelectorAll('.bar-fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
  }));
}
document.querySelectorAll('.diff-buttons button').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.diff-buttons button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showDifficulty(btn.dataset.diff);
}));
showDifficulty('easy');

// ===== Copy buttons on code blocks =====
document.querySelectorAll('pre').forEach(pre => {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.textContent = 'Copy';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code').innerText);
      btn.textContent = 'Copied!';
    } catch {
      btn.textContent = 'Failed';
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
  });
  pre.appendChild(btn);
});

// ===== Folder tree: click to open / close =====
document.querySelectorAll('.tree .folder > span').forEach(span =>
  span.addEventListener('click', () => span.parentElement.classList.toggle('open')));

// ===== API table filter =====
const apiRows = document.querySelectorAll('#apiTable tr:not(:first-child)');
document.getElementById('apiSearch').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  apiRows.forEach(row => { row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none'; });
});
