// BOBBY CELL POINT PROMO: the shot list for the promotional video.
// A shot: { id, at, cam: [cx, cy], zoom, note, draw(lt, d, t) }  · lt = time in shot, d = shot length, t = film time.
// It runs until the next shot's `at`; the last one ends at T.dur. Cut = L(i) - 0.08 (picture changes just before the line).
// Sound: cue(t, type, { gain, dur }): types tools/mix.py knows are listed in STYLE.md.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // ── 1 · HOOK: shop assistant greets with phone in hand ─────────────────────
  {
    const st = cut(0), show = Wd('Vetlapalem', 0) - st;
    add({ id: 'S01', at: st, cam: [540, 800], zoom: 0.06, note: 'shop interior, assistant holds phone',
      draw(lt) {
        K.shop();
        const wave = Math.sin(lt * 10) * 0.08;
        K.man({ x: 540, y: 1180, s: 1.6, arm: K.armPose(K.ARM.down, K.ARM.wave, wave), mouth: 'smile', brow: 0.2, smirk: true });
        ctx.font = 'bold 110px Inter-Black';
        ctx.fillStyle = C.white;
        ctx.textAlign = 'center';
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 30;
        ctx.strokeText('VETLAPALEM', 540, 700);
        ctx.fillText('VETLAPALEM', 540, 700);
      } });
    cue(st, 'whoosh');
  }

  // ── 2 · MAIN ROAD sign appears ───────────────────────────────────────────
  {
    const st = cut(1), show = Wd('Main', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 900], zoom: 0.12, note: 'main road sign appears',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show);
        const signY = lerp(-300, 850, eo(p));
        const scale = lerp(0, 1.4, eo(p));
        ctx.save();
        ctx.translate(540, signY);
        ctx.scale(scale, scale);
        ctx.fillStyle = C.ink;
        ctx.fillRect(-200, -80, 400, 160);
        ctx.fillStyle = C.yellow;
        ctx.font = 'bold 60px Inter-Black';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAIN ROAD', 0, 0);
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + show, 'pop', { gain: 0.5 });
  }

  // ── 3 · we fix all mobile problems (phone repair icon) ───────────────────
  {
    const st = cut(2), show2 = Wd('fix', 2) - st;
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.15, note: 'phone with crack, repair symbol',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show2);
        const phoneY = lerp(-200, 780, eo(p));
        const crackScale = lerp(0, 1.3, eo(p));
        K.phone(540, phoneY, crackScale);
        if (lt > show2) {
          const crackP = clamp((lt - show2) * 3);
          ctx.strokeStyle = C.red;
          ctx.lineWidth = 15;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(480, 700);
          ctx.lineTo(540, 760);
          ctx.lineTo(600, 680);
          ctx.stroke();
          ctx.font = 'bold 70px Inter-Black';
          ctx.fillStyle = C.yellow;
          ctx.textAlign = 'center';
          ctx.fillText('FIXED!', 540, 500);
        }
      } });
    cue(st, 'whoosh'); cue(st + show2, 'pop', { gain: 0.6 });
  }

  // ── 4 · screen cracks, battery, software (icon line) ─────────────────────
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 800], zoom: 0.08, note: 'list of services with icons',
      draw(lt) {
        K.shop();
        const t = lt;
        K.phone(540, 950, 1.2);
        ctx.fillStyle = C.ink;
        ctx.font = 'bold 50px Inter-Black';
        ctx.textAlign = 'center';
        const services = [
          { x: 300, y: 600, text: 'SCREEN CRACKS', icon: '✓' },
          { x: 540, y: 550, text: 'BATTERY ISSUES', icon: '⚡' },
          { x: 780, y: 600, text: 'SOFTWARE', icon: '💻' }
        ];
        services.forEach((s, i) => {
          const show = eio(seg(t, 0.1 + i * 0.3, 0.5 + i * 0.3));
          const bounce = Math.sin(t * 8 + i) * 8;
          ctx.save();
          ctx.globalAlpha = show;
          ctx.translate(s.x, s.y + bounce);
          ctx.fillStyle = C.yellow;
          ctx.font = 'bold 48px Inter-Black';
          ctx.fillText(s.icon, 0, 0);
          ctx.fillStyle = C.white;
          ctx.fillText(s.text, 30, 5);
          ctx.restore();
        });
      } });
    cue(st, 'whoosh');
  }

  // ── 5 · swap old phone for new (phone exchange) ─────────────────────────
  {
    const st = cut(4), show3 = Wd('Swap', 4) - st;
    add({ id: 'S05', at: st, cam: [540, 800], zoom: 0.12, note: 'old phone and new phone side by side',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show3);
        const oldX = lerp(200, 380, eo(p));
        const newX = lerp(700, 700, eo(p));
        const oldScale = lerp(0, 1.2, eo(p));
        const newScale = lerp(0, 1.4, eo(p));
        ctx.save();
        ctx.translate(oldX, 850);
        ctx.scale(oldScale, oldScale);
        K.phone(0, 0, 1, '#E57A8A');
        ctx.fillStyle = C.ink;
        ctx.font = 'bold 42px Inter-Black';
        ctx.textAlign = 'center';
        ctx.fillText('OLD', 0, -120);
        ctx.restore();
        ctx.save();
        ctx.translate(newX, 850);
        ctx.scale(newScale, newScale);
        K.phone(0, 0, 1, '#4FD1E8');
        ctx.fillStyle = C.yellow;
        ctx.font = 'bold 42px Inter-Black';
        ctx.textAlign = 'center';
        ctx.fillText('NEW', 0, -120);
        ctx.fillStyle = C.ink;
        ctx.font = 'bold 56px Inter-Black';
        ctx.fillText('↔', 0, -200);
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + show3, 'pop', { gain: 0.6 });
  }

  // ── 6 · second-hand phones at great prices ───────────────────────────────
  {
    const st = cut(4), show4 = Wd('second-hand', 4) - st;
    add({ id: 'S06', at: st, cam: [540, 800], zoom: 0.15, note: 'stack of phones with price tag',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show4);
        const phoneY = lerp(-300, 820, eo(p));
        const stack = Math.floor(lt * 2);
        for (let i = 0; i < 4; i++) {
          const y = phoneY - i * 60;
          const scale = lerp(0, 1.2 - i * 0.15, eo(p));
          ctx.save();
          ctx.translate(540, y);
          ctx.scale(scale, scale);
          K.phone(0, 0, 1, i === 0 ? '#4FD1E8' : '#E8B89A');
          ctx.restore();
        }
        if (lt > show4) {
          const priceP = clamp((lt - show4) * 2);
          ctx.fillStyle = C.yellow;
          ctx.font = 'bold 70px Inter-Black';
          ctx.textAlign = 'center';
          ctx.fillText('GREAT PRICES!', 540, 500);
        }
      } });
    cue(st, 'whoosh'); cue(st + show4, 'pop', { gain: 0.6 });
  }

  // ── 7 · phone accessories (accessory icons line) ────────────────────────
  {
    const st = cut(5);
    add({ id: 'S07', at: st, cam: [540, 800], zoom: 0.08, note: 'accessories displayed',
      draw(lt) {
        K.shop();
        const t = lt;
        const accessories = [
          { x: 300, y: 650, icon: '🎧', label: 'CHARGERS' },
          { x: 540, y: 600, icon: '🧽', label: 'CASES' },
          { x: 780, y: 650, icon: '💾', label: 'STICKERS' }
        ];
        accessories.forEach((a, i) => {
          const show = eio(seg(t, 0.1 + i * 0.3, 0.5 + i * 0.3));
          const bounce = Math.sin(t * 8 + i) * 8;
          ctx.save();
          ctx.globalAlpha = show;
          ctx.translate(a.x, a.y + bounce);
          ctx.font = 'bold 70px Inter-Black';
          ctx.textAlign = 'center';
          ctx.fillText(a.icon, 0, 0);
          ctx.fillStyle = C.white;
          ctx.font = 'bold 42px Inter-Black';
          ctx.fillText(a.label, 0, 70);
          ctx.restore();
        });
      } });
    cue(st, 'whoosh');
  }

  // ── 8 · follow us on Instagram, YouTube, Facebook ───────────────────────
  {
    const st = cut(6), show5 = Wd('Instagram', 6) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.12, note: 'social media icons appear',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show5);
        const icons = [
          { x: 300, y: 800, icon: '📱', label: 'INSTAGRAM', color: '#E1306C' },
          { x: 540, y: 720, icon: '▶️', label: 'YOUTUBE', color: '#FF0000' },
          { x: 780, y: 800, icon: '📘', label: 'FACEBOOK', color: '#1877F2' }
        ];
        icons.forEach((icon, i) => {
          const show = eio(seg(p, 0.1 + i * 0.25, 0.5 + i * 0.25));
          const bounce = Math.sin(lt * 10 + i) * 10;
          ctx.save();
          ctx.globalAlpha = show;
          ctx.translate(icon.x, icon.y + bounce);
          ctx.font = 'bold 60px Inter-Black';
          ctx.textAlign = 'center';
          ctx.fillText(icon.icon, 0, 0);
          ctx.fillStyle = C.white;
          ctx.font = 'bold 36px Inter-Black';
          ctx.fillText(icon.label, 0, 60);
          ctx.restore();
        });
      } });
    cue(st, 'whoosh'); cue(st + show5, 'pop', { gain: 0.5 });
  }

  // ── 9 · share to 3 friends, discount & gifts ─────────────────────────────
  {
    const st = cut(7), show6 = Wd('discount', 7) - st;
    add({ id: 'S09', at: st, cam: [540, 800], zoom: 0.15, note: 'gift box and discount tag',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show6);
        const boxY = lerp(-400, 820, eo(p));
        const boxScale = lerp(0, 1.5, eo(p));
        ctx.save();
        ctx.translate(540, boxY);
        ctx.scale(boxScale, boxScale);
        // Gift box
        ctx.fillStyle = C.yellow;
        ctx.fillRect(-80, -60, 160, 120);
        ctx.fillStyle = C.ink;
        ctx.fillRect(-60, -50, 120, 100);
        ctx.fillStyle = C.yellow;
        ctx.fillRect(-40, -70, 80, 40);
        ctx.fillStyle = C.red;
        ctx.font = 'bold 50px Inter-Black';
        ctx.textAlign = 'center';
        ctx.fillText('🎁', 0, 0);
        ctx.restore();
        if (lt > show6) {
          const textP = clamp((lt - show6) * 2);
          ctx.fillStyle = C.red;
          ctx.font = 'bold 60px Inter-Black';
          ctx.textAlign = 'center';
          ctx.fillText('DISCOUNT!', 540, 500);
          ctx.fillStyle = C.yellow;
          ctx.font = 'bold 50px Inter-Black';
          ctx.fillText('BEST GIFTS!', 540, 580);
        }
      } });
    cue(st, 'whoosh'); cue(st + show6, 'pop', { gain: 0.6 });
  }

  // ── 10 · visit us at Bobby Cell Point, Vetlapalem Main Road ──────────────
  {
    const st = cut(8), show7 = Wd('Visit', 8) - st;
    add({ id: 'S10', at: st, cam: [540, 800], zoom: 0.12, note: 'shop name and address on sign',
      draw(lt) {
        K.shop();
        const p = seg(lt, 0, show7);
        const signY = lerp(-400, 900, eo(p));
        const scale = lerp(0, 1.5, eo(p));
        ctx.save();
        ctx.translate(540, signY);
        ctx.scale(scale, scale);
        // Sign board
        ctx.fillStyle = C.ink;
        ctx.fillRect(-220, -100, 440, 200);
        ctx.fillStyle = C.yellow;
        ctx.font = 'bold 70px Inter-Black';
        ctx.textAlign = 'center';
        ctx.fillText('BOBBY CELL POINT', 0, -30);
        ctx.fillStyle = C.white;
        ctx.font = 'bold 42px Inter-Black';
        ctx.fillText('VETLAPALEM MAIN ROAD', 0, 40);
        ctx.fillStyle = C.cyan;
        ctx.font = 'bold 36px Inter-Black';
        ctx.fillText('SAMALKOT MANDAL', 0, 95);
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + show7, 'pop', { gain: 0.6 });
  }

  // ── 11 · your phone problems? we solve them (final punchline) ───────────
  {
    const st = cut(9);
    add({ id: 'S11', at: st, cam: [540, 800], zoom: 0.08, note: 'assistant with phone, confident look',
      draw(lt) {
        K.shop();
        const t = lt;
        K.phone(540, 950, 1.2);
        const wave = Math.sin(t * 10) * 0.08;
        K.man({ x: 540, y: 1180, s: 1.8, arm: K.armPose(K.ARM.down, K.ARM.wave, wave), mouth: 'smile', brow: 0.3, smirk: true });
        ctx.fillStyle = C.yellow;
        ctx.font = 'bold 90px Inter-Black';
        ctx.textAlign = 'center';
        ctx.fillText('WE SOLVE THEM!', 540, 680);
      } });
    cue(st, 'whoosh');
  }

  return { shots: S, cues: CUES };
}
