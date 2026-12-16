const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

// Light or dark mode. Light is the default; the choice is remembered.
const root = document.documentElement;
const toggle = document.createElement('button');
toggle.type = 'button';
toggle.className = 'theme-toggle';
toggle.innerHTML = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
  + '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
function setTheme(theme) {
  root.dataset.theme = theme;
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
}
function savedTheme() {
  try { return localStorage.getItem('theme') || 'light'; } catch (e) { return root.dataset.theme || 'light'; }
}
toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
});
setTheme(savedTheme());
// Pages restored by the Back button must pick up a newer choice.
window.addEventListener('pageshow', () => setTheme(savedTheme()));
(document.querySelector('.site-nav .wrap') || document.body).append(toggle);

// Highlight the menu link for the section being read.
const links = [...document.querySelectorAll('.site-nav li a')];
if (links.length) {
  const sections = [...document.querySelectorAll('main > section[id]')];
  const markCurrent = () => {
    const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    const current = atBottom
      ? sections[sections.length - 1]
      : sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.4).pop();
    links.forEach((a) => a.toggleAttribute('aria-current', !!current && a.hash === '#' + current.id));
  };
  window.addEventListener('scroll', markCurrent, { passive: true });
  markCurrent();
}
