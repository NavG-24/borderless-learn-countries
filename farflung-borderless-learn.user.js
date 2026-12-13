// ==UserScript==
// @name         Borderless Learn Countries (Farflung)
// @namespace    borderless-learn
// @version      1.0
// @description  Hides country borders (and the hover outline) in farflung.game/learn-countries, like the daily game's "Borders off" option. Press B to toggle.
// @match        https://farflung.game/*
// @run-at       document-idle
// @grant        none
// @homepageURL  https://github.com/NavG-24/borderless-learn-countries
// @updateURL    https://raw.githubusercontent.com/NavG-24/borderless-learn-countries/main/farflung-borderless-learn.user.js
// @downloadURL  https://raw.githubusercontent.com/NavG-24/borderless-learn-countries/main/farflung-borderless-learn.user.js
// ==/UserScript==

(function () {
  'use strict';
  const KEY = 'borderlessLearn:on';
  let on = localStorage.getItem(KEY) !== '0'; // default ON
  const patched = new WeakSet();
  let current = null;

  // Find the site's map renderer by walking the React tree for the object
  // that owns `bordersShown` and `hoverEnabled`.
  function findMap() {
    const el = document.querySelector('.stage') || document.getElementById('root') || document.body;
    const key = el && Object.keys(el).find(k => k.startsWith('__reactFiber'));
    if (!key) return null;
    let root = el[key];
    while (root.return) root = root.return;
    const stack = [root], seen = new Set();
    let n = 0;
    while (stack.length && n++ < 200000) {
      const f = stack.pop();
      if (!f || seen.has(f)) continue;
      seen.add(f);
      let h = f.memoizedState, k = 0;
      while (h && k++ < 60) {
        const v = h.memoizedState;
        for (const c of [v, v && v.current, Array.isArray(v) ? v[0] : null]) {
          if (c && typeof c === 'object' && 'bordersShown' in c && 'hoverEnabled' in c && typeof c.requestRender === 'function') return c;
        }
        h = h.next;
      }
      if (f.child) stack.push(f.child);
      if (f.sibling) stack.push(f.sibling);
    }
    return null;
  }

  // Wrap both flags: the site keeps setting them, we decide what the renderer reads.
  function patch(m) {
    if (patched.has(m)) return;
    for (const prop of ['bordersShown', 'hoverEnabled']) {
      let real = m[prop];
      Object.defineProperty(m, prop, {
        configurable: true,
        get: () => (on && learning() ? false : real),
        set: v => { real = v; },
      });
    }
    patched.add(m);
  }

  const learning = () => location.pathname.startsWith('/learn-countries');

  function tick() {
    if (!learning()) return;
    if (!current || !document.querySelector('.pm-canvas')) current = null;
    if (!current) {
      current = findMap();
      if (current) { patch(current); current.requestRender(); }
    }
    badge();
  }

  function rerender() { if (current) current.requestRender(); }

  // Small on-screen toggle
  let btn;
  function badge() {
    if (!btn) {
      btn = document.createElement('button');
      btn.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483647;padding:6px 10px;font:600 12px/1 system-ui,sans-serif;border-radius:6px;border:1px solid #333;background:#fff;color:#222;cursor:pointer;opacity:.85';
      btn.title = 'Toggle country borders (B)';
      btn.addEventListener('click', toggle);
      document.body.appendChild(btn);
    }
    btn.style.display = learning() ? '' : 'none';
    btn.textContent = on ? 'Borders: off' : 'Borders: on';
  }

  function toggle() {
    on = !on;
    localStorage.setItem(KEY, on ? '1' : '0');
    badge();
    rerender();
  }

  document.addEventListener('keydown', e => {
    if ((e.key === 'b' || e.key === 'B') && !e.ctrlKey && !e.metaKey && !e.altKey &&
        !/input|textarea|select/i.test(e.target.tagName) && learning()) toggle();
  });

  setInterval(tick, 1000);
  tick();
})();
