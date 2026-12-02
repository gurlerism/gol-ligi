/*
 * GOL LİGİ — Kontroller
 * Klavye:  Yön = Ok tuşları veya WASD | Pas = Boşluk / J / Z | Şut = K / X | Koş = Shift / L | Duraklat = Esc / P
 * Gamepad: Sol çubuk = yön | A = pas | B/X = şut | RB/RT = koş | Start = duraklat
 * Dokunmatik: sol yarıda sanal joystick, sağda PAS / ŞUT / KOŞ butonları
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});
  const keys = Object.create(null);
  const touch = { mx: 0, my: 0, pass: false, shoot: false, sprint: false };
  const latch = { pass: false, shoot: false, pause: false };
  let prev = { pass: false, shoot: false, pause: false };
  let active = false;

  const PASS = ['Space', 'KeyJ', 'KeyZ'], SHOOT = ['KeyK', 'KeyX'], PAUSE = ['Escape', 'KeyP'];
  const GAME_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyJ', 'KeyK', 'KeyL', 'KeyZ', 'KeyX', 'ShiftLeft', 'ShiftRight']);

  addEventListener('keydown', (e) => {
    if (active && GAME_KEYS.has(e.code)) e.preventDefault();
    if (e.repeat) return;
    keys[e.code] = true;
    if (PASS.includes(e.code)) latch.pass = true;
    if (SHOOT.includes(e.code)) latch.shoot = true;
    if (PAUSE.includes(e.code)) latch.pause = true;
  });
  addEventListener('keyup', (e) => { keys[e.code] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

  function pad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const g of pads) if (g && g.connected) return g;
    return null;
  }

  function poll() {
    let mx = 0, my = 0;
    if (keys.ArrowLeft || keys.KeyA) mx -= 1;
    if (keys.ArrowRight || keys.KeyD) mx += 1;
    if (keys.ArrowUp || keys.KeyW) my -= 1;
    if (keys.ArrowDown || keys.KeyS) my += 1;
    let pass = PASS.some((k) => keys[k]) || touch.pass || latch.pass;
    let shoot = SHOOT.some((k) => keys[k]) || touch.shoot || latch.shoot;
    let sprint = !!(keys.ShiftLeft || keys.ShiftRight || keys.KeyL) || touch.sprint;
    let pause = PAUSE.some((k) => keys[k]) || latch.pause;
    const g = pad();
    if (g) {
      const ax = g.axes[0] || 0, ay = g.axes[1] || 0;
      if (Math.hypot(ax, ay) > 0.2) { mx += ax; my += ay; }
      const bt = (i) => g.buttons[i] && g.buttons[i].pressed;
      pass = pass || bt(0); shoot = shoot || bt(1) || bt(2); sprint = sprint || bt(5) || bt(7); pause = pause || bt(9);
      if (bt(14)) mx -= 1; if (bt(15)) mx += 1; if (bt(12)) my -= 1; if (bt(13)) my += 1;
    }
    if (Math.hypot(touch.mx, touch.my) > 0.1) { mx += touch.mx; my += touch.my; }
    const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    latch.pass = latch.shoot = latch.pause = false;
    const out = {
      mx, my, sprint,
      passPressed: pass && !prev.pass,
      shootPressed: shoot && !prev.shoot,
      shootHeld: shoot,
      pause: pause && !prev.pause,
    };
    prev = { pass, shoot, pause };
    return out;
  }

  function bindTouch() {
    const zone = document.getElementById('joy-zone'), base = document.getElementById('joy-base'), knob = document.getElementById('joy-knob');
    const R = 55; let jid = null, cx = 0, cy = 0;
    const setKnob = (dx, dy) => { knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`; };
    zone.addEventListener('pointerdown', (e) => {
      if (jid !== null) return;
      jid = e.pointerId; try { zone.setPointerCapture(jid); } catch (err) {}
      cx = e.clientX; cy = e.clientY;
      base.style.left = cx + 'px'; base.style.top = cy + 'px'; base.classList.add('on'); setKnob(0, 0);
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== jid) return;
      let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy);
      if (d > R) { dx *= R / d; dy *= R / d; }
      setKnob(dx, dy);
      if (d < 8) { touch.mx = touch.my = 0; } else { touch.mx = dx / R; touch.my = dy / R; }
    });
    const end = (e) => {
      if (e.pointerId !== jid) return;
      jid = null; touch.mx = touch.my = 0; base.classList.remove('on'); setKnob(0, 0);
      base.style.left = ''; base.style.top = '';
    };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);

    document.querySelectorAll('[data-btn]').forEach((b) => {
      const k = b.dataset.btn;
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (err) {}
        touch[k] = true; if (k in latch) latch[k] = true; b.classList.add('down');
        if (navigator.vibrate && k === 'shoot') navigator.vibrate(15);
      });
      const up = () => { touch[k] = false; b.classList.remove('down'); };
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up);
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }

  GOL.Input = {
    poll, bindTouch,
    setActive(v) { active = v; if (!v) { touch.mx = touch.my = 0; touch.pass = touch.shoot = touch.sprint = false; } },
    requestPause() { latch.pause = true; },
    isTouch: () => (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window,
  };
})();
