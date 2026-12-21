/* =========================================================
   KINETIC v2.1 — Motor Biomecánico SVG
   Silueta anatómica, columna 2 segmentos, manos/pies reales,
   anclaje físico, sombreado muscular y flechas de fuerza.
   ========================================================= */

window.KINETIC_STICKMAN = (function () {
  "use strict";

  const DEG = Math.PI / 180;
  const BASE_L = {
    torsoL: 17.5,
    torsoU: 19.5,
    neck: 5.5,
    head: 7.5,
    ua: 20.5,
    fa: 19.5,
    hand: 6.5,
    th: 24.5,
    sh: 23.5,
    foot: 9.5
  };

  const FALLBACK_ANIM = {
    env: "floor", dur: 2400, dir: 1,
    active: ["hip", "sh"], muscles: ["core"],
    cue: "ESPALDA BAJA PEGADA AL SUELO",
    phases: ["HOLLOW BODY", "TENSIÓN TOTAL"],
    frames: [
      {
        hx: 154, hy: 148, tl: -174, tu: -154, nk: -136, g: -65,
        ua1: -152, fa1: -156, hd1: -156, ua2: -145, fa2: -150, hd2: -150,
        th1: -18, sh1: -18, ft1: -18, th2: -15, sh2: -15, ft2: -15
      },
      {
        hx: 154, hy: 148, tl: -172, tu: -150, nk: -132, g: -65,
        ua1: -148, fa1: -152, hd1: -152, ua2: -141, fa2: -146, hd2: -146,
        th1: -22, sh1: -22, ft1: -22, th2: -19, sh2: -19, ft2: -19
      }
    ]
  };

  function getPoses() {
    return window.KINETIC_POSES || { hollow_hold: FALLBACK_ANIM };
  }

  /* ---------- MATEMÁTICA & INTERPOLACIÓN ---------- */
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }

  function lerpAngle(a, b, k) {
    const d = ((b - a + 540) % 360) - 180;
    return a + d * k;
  }

  function ease(t) {
    return 0.5 - 0.5 * Math.cos(Math.PI * t);
  }

  function pt(x, y, ang, len) {
    return [x + Math.cos(ang * DEG) * len, y + Math.sin(ang * DEG) * len];
  }

  function f(n) {
    return n.toFixed(1);
  }

  function interpPose(a, b, k) {
    return {
      hx: lerp(a.hx, b.hx, k),
      hy: lerp(a.hy, b.hy, k),
      tl: lerpAngle(a.tl, b.tl, k),
      tu: lerpAngle(a.tu, b.tu, k),
      nk: lerpAngle(a.nk, b.nk, k),
      g: lerpAngle(a.g, b.g, k),
      ua1: lerpAngle(a.ua1, b.ua1, k),
      fa1: lerpAngle(a.fa1, b.fa1, k),
      hd1: lerpAngle(a.hd1, b.hd1, k),
      ua2: lerpAngle(a.ua2, b.ua2, k),
      fa2: lerpAngle(a.fa2, b.fa2, k),
      hd2: lerpAngle(a.hd2, b.hd2, k),
      th1: lerpAngle(a.th1, b.th1, k),
      sh1: lerpAngle(a.sh1, b.sh1, k),
      ft1: lerpAngle(a.ft1, b.ft1, k),
      th2: lerpAngle(a.th2, b.th2, k),
      sh2: lerpAngle(a.sh2, b.sh2, k),
      ft2: lerpAngle(a.ft2, b.ft2, k)
    };
  }

  /* Cápsula anatómica perfilada con extremos semicirculares exactos */
  function capsule(a, b, r1, r2, fill, extra) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    const attrs = extra || "";
    if (len < 0.6) {
      return `<circle cx="${f(a[0])}" cy="${f(a[1])}" r="${f(r1)}" fill="${fill}" ${attrs}/>`;
    }
    const nx = -dy / len;
    const ny = dx / len;
    const p1x = a[0] + nx * r1, p1y = a[1] + ny * r1;
    const p2x = b[0] + nx * r2, p2y = b[1] + ny * r2;
    const p3x = b[0] - nx * r2, p3y = b[1] - ny * r2;
    const p4x = a[0] - nx * r1, p4y = a[1] - ny * r1;
    return `<path d="M${f(p1x)} ${f(p1y)} L${f(p2x)} ${f(p2y)} A${f(r2)} ${f(r2)} 0 0 0 ${f(p3x)} ${f(p3y)} L${f(p4x)} ${f(p4y)} A${f(r1)} ${f(r1)} 0 0 0 ${f(p1x)} ${f(p1y)} Z" fill="${fill}" ${attrs}/>`;
  }

  /* ---------- CINEMÁTICA & ANCLAJE FÍSICO ---------- */
  function shouldSwapFrontSockets(def) {
    if (def.view !== "front" || !def.frames || !def.frames.length) return false;
    const fr = def.frames[0];
    const px = -Math.sin(fr.tu * DEG);
    const py = Math.cos(fr.tu * DEG);
    const dot1 = Math.cos(fr.ua1 * DEG) * px + Math.sin(fr.ua1 * DEG) * py;
    const dot2 = Math.cos(fr.ua2 * DEG) * px + Math.sin(fr.ua2 * DEG) * py;
    return dot1 < dot2;
  }

  function solveSkeleton(def, key, pose, swapFront) {
    const sc = def.env === "bar_mid" ? 0.82 : 1;
    const L = {
      torsoL: BASE_L.torsoL * sc,
      torsoU: BASE_L.torsoU * sc,
      neck: BASE_L.neck * sc,
      head: BASE_L.head * sc,
      ua: BASE_L.ua * sc,
      fa: BASE_L.fa * sc,
      hand: BASE_L.hand * sc,
      th: BASE_L.th * sc,
      sh: BASE_L.sh * sc,
      foot: BASE_L.foot * sc
    };

    const hip = [pose.hx, pose.hy];
    const mid = pt(hip[0], hip[1], pose.tl, L.torsoL);
    const sh = pt(mid[0], mid[1], pose.tu, L.torsoU);
    const neck = pt(sh[0], sh[1], pose.nk, L.neck);
    const head = pt(neck[0], neck[1], pose.nk, L.head * 0.78);
    const eye = pt(head[0], head[1], pose.g, L.head * 0.62);

    let sh1 = sh, sh2 = sh, hip1 = hip, hip2 = hip;
    if (def.view === "front") {
      const sgn = swapFront ? -1 : 1;
      const spx = -Math.sin(pose.tu * DEG) * 8.5 * sc * sgn;
      const spy = Math.cos(pose.tu * DEG) * 8.5 * sc * sgn;
      const hpx = -Math.sin(pose.tl * DEG) * 5.8 * sc * sgn;
      const hpy = Math.cos(pose.tl * DEG) * 5.8 * sc * sgn;
      sh1 = [sh[0] + spx, sh[1] + spy];
      sh2 = [sh[0] - spx, sh[1] - spy];
      hip1 = [hip[0] + hpx, hip[1] + hpy];
      hip2 = [hip[0] - hpx, hip[1] - hpy];
    }

    const el1 = pt(sh1[0], sh1[1], pose.ua1, L.ua);
    const wr1 = pt(el1[0], el1[1], pose.fa1, L.fa);
    const hd1 = pt(wr1[0], wr1[1], pose.hd1, L.hand);

    const el2 = pt(sh2[0], sh2[1], pose.ua2, L.ua);
    const wr2 = pt(el2[0], el2[1], pose.fa2, L.fa);
    const hd2 = pt(wr2[0], wr2[1], pose.hd2, L.hand);

    const kn1 = pt(hip1[0], hip1[1], pose.th1, L.th);
    const an1 = pt(kn1[0], kn1[1], pose.sh1, L.sh);
    const ft1 = pt(an1[0], an1[1], pose.ft1, L.foot);

    const kn2 = pt(hip2[0], hip2[1], pose.th2, L.th);
    const an2 = pt(kn2[0], kn2[1], pose.sh2, L.sh);
    const ft2 = pt(an2[0], an2[1], pose.ft2, L.foot);

    const pts = {
      hip, mid, sh, neck, head, eye,
      sh1, sh2, hip1, hip2,
      el1, wr1, hd1, el2, wr2, hd2,
      kn1, an1, ft1, kn2, an2, ft2
    };

    /* Anclaje físico: cero flotar ni patinar sobre el aparato */
    let dx = 0, dy = 0;
    if (key === "calf_raise") {
      // Anclar la punta del pie en el borde del escalón para ver subir y bajar el talón
      dx = 166 - ft1[0];
      dy = 138 - ft1[1];
    } else if (def.anchor) {
      const anc = def.anchor;
      if (anc.part === "floor") {
        const contactY = Math.max(wr1[1], wr2[1], hd1[1], hd2[1], an1[1], an2[1], ft1[1], ft2[1]);
        if (key === "cardio_jacks") {
          if (contactY > anc.y) dy = anc.y - contactY;
        } else {
          dy = anc.y - contactY;
        }
      } else if (pts[anc.part]) {
        const ref = pts[anc.part];
        if (anc.x !== undefined) dx = anc.x - ref[0];
        if (anc.y !== undefined) dy = anc.y - ref[1];
      }
    }

    if (dx !== 0 || dy !== 0) {
      Object.keys(pts).forEach((k) => {
        pts[k] = [pts[k][0] + dx, pts[k][1] + dy];
      });
    }

    return { pts, sc, headR: L.head };
  }

  /* ---------- ENTORNOS / APARATOS ARQUITECTÓNICOS ---------- */
  function renderEnv(env, view, tNorm) {
    const grid = `<g stroke="#1b1d24" stroke-width="1">
      <line x1="0" y1="45" x2="320" y2="45" stroke-dasharray="2 7"/>
      <line x1="0" y1="98" x2="320" y2="98" stroke-dasharray="2 7"/>
      <line x1="160" y1="0" x2="160" y2="180" stroke-dasharray="2 7"/>
    </g>`;

    const floor = `
      <rect x="20" y="154" width="280" height="4" fill="#141418"/>
      <line x1="20" y1="154" x2="300" y2="154" stroke="#3f3f46" stroke-width="2" stroke-linecap="round"/>`;

    switch (env) {
      case "bar":
        return `${grid}
          <line x1="104" y1="34" x2="216" y2="34" stroke="#a1a1aa" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="108" y1="34" x2="108" y2="164" stroke="#27272a" stroke-width="2.5"/>
          <line x1="212" y1="34" x2="212" y2="164" stroke="#27272a" stroke-width="2.5"/>`;

      case "bar_mid":
        return `${grid}
          <line x1="100" y1="74" x2="220" y2="74" stroke="#a1a1aa" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="104" y1="74" x2="104" y2="168" stroke="#27272a" stroke-width="2.5"/>
          <line x1="216" y1="74" x2="216" y2="168" stroke="#27272a" stroke-width="2.5"/>`;

      case "lowbar":
        return `${grid}${floor}
          <line x1="142" y1="88" x2="178" y2="88" stroke="#a1a1aa" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="160" y1="88" x2="160" y2="154" stroke="#27272a" stroke-width="3"/>`;

      case "parallettes":
        return `${grid}${floor}
          <path d="M120 154 V132 H200 V154" fill="none" stroke="#a1a1aa" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;

      case "blocks":
        return `${grid}${floor}
          <rect x="176" y="138" width="32" height="16" rx="2.5" fill="#202026" stroke="#71717a" stroke-width="1.6"/>`;

      case "dipbars":
        return `${grid}${floor}
          <path d="M126 154 V88 H194 V154" fill="none" stroke="#a1a1aa" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;

      case "wall":
        return `${grid}${floor}
          <rect x="226" y="16" width="10" height="138" fill="#18181c"/>
          <line x1="226" y1="16" x2="226" y2="154" stroke="#71717a" stroke-width="3" stroke-linecap="round"/>`;

      case "bench":
        return `${grid}${floor}
          <rect x="82" y="128" width="152" height="9" rx="3" fill="#202026" stroke="#71717a" stroke-width="1.5"/>
          <line x1="98" y1="137" x2="98" y2="154" stroke="#52525b" stroke-width="3"/>
          <line x1="218" y1="137" x2="218" y2="154" stroke="#52525b" stroke-width="3"/>`;

      case "chair":
        if (view === "front") {
          return `${grid}${floor}
            <rect x="128" y="112" width="64" height="8" rx="2.5" fill="#202026" stroke="#71717a" stroke-width="1.5"/>
            <line x1="136" y1="120" x2="136" y2="154" stroke="#52525b" stroke-width="2.5"/>
            <line x1="184" y1="120" x2="184" y2="154" stroke="#52525b" stroke-width="2.5"/>`;
        }
        return `${grid}${floor}
          <rect x="108" y="114" width="52" height="8" rx="2.5" fill="#202026" stroke="#71717a" stroke-width="1.5"/>
          <line x1="114" y1="122" x2="114" y2="154" stroke="#52525b" stroke-width="2.5"/>
          <line x1="154" y1="122" x2="154" y2="154" stroke="#52525b" stroke-width="2.5"/>`;

      case "bulgarian_bench":
        return `${grid}${floor}
          <rect x="84" y="122" width="44" height="9" rx="2.5" fill="#202026" stroke="#71717a" stroke-width="1.5"/>
          <line x1="92" y1="131" x2="92" y2="154" stroke="#52525b" stroke-width="2.5"/>
          <line x1="120" y1="131" x2="120" y2="154" stroke="#52525b" stroke-width="2.5"/>`;

      case "legpress":
        return `${grid}${floor}
          <line x1="92" y1="146" x2="144" y2="118" stroke="#71717a" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="184" y1="114" x2="240" y2="60" stroke="#3f3f46" stroke-width="3"/>
          <line x1="192" y1="72" x2="220" y2="104" stroke="#a1a1aa" stroke-width="5.5" stroke-linecap="round"/>`;

      case "machine":
        return `${grid}${floor}
          <path d="M118 84 V120 H168" fill="none" stroke="#71717a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="140" y1="120" x2="140" y2="154" stroke="#3f3f46" stroke-width="3"/>`;

      case "step":
        return `${grid}${floor}
          <rect x="154" y="138" width="54" height="16" rx="2" fill="#202026" stroke="#71717a" stroke-width="1.6"/>`;

      case "pole":
        return `${grid}${floor}
          <line x1="116" y1="18" x2="116" y2="154" stroke="#a1a1aa" stroke-width="5" stroke-linecap="round"/>`;

      case "doorframe":
        return `${grid}${floor}
          <rect x="196" y="20" width="8" height="134" fill="#202026"/>
          <line x1="196" y1="20" x2="196" y2="154" stroke="#71717a" stroke-width="3" stroke-linecap="round"/>`;

      case "water": {
        const shift = (tNorm * 32) % 32;
        const b1x = 128 - ((tNorm * 36) % 36);
        const b2x = 176 - (((tNorm + 0.45) * 42) % 42);
        return `${grid}
          <rect x="0" y="76" width="320" height="104" fill="rgba(56,189,248,0.085)"/>
          <path d="M${-32 + shift} 76 Q${-16 + shift} 71 ${0 + shift} 76 T${32 + shift} 76 T${64 + shift} 76 T${96 + shift} 76 T${128 + shift} 76 T${160 + shift} 76 T${192 + shift} 76 T${224 + shift} 76 T${256 + shift} 76 T${288 + shift} 76 T${320 + shift} 76 T${352 + shift} 76"
                fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.7"/>
          <circle cx="${f(b1x)}" cy="108" r="1.8" fill="#38bdf8" opacity="0.45"/>
          <circle cx="${f(b2x)}" cy="118" r="1.4" fill="#38bdf8" opacity="0.35"/>
          <line x1="20" y1="158" x2="300" y2="158" stroke="#1e3a5f" stroke-width="2" stroke-dasharray="6 6"/>`;
      }

      default:
        return `${grid}${floor}`;
    }
  }

  /* ---------- GUÍAS TÉCNICAS (LÍNEAS Y FLECHAS ANIMADAS) ---------- */
  function renderGuides(def, markerId, tNorm) {
    if (!def.guides || !def.guides.length) return "";
    const dashOffset = -(tNorm * 28);
    return def.guides.map((g) => {
      if (g.type === "line") {
        return `<line x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.45"/>`;
      }
      if (g.type === "arrow") {
        return `<path d="${g.d}" fill="none" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="5 4" stroke-dashoffset="${f(dashOffset)}" opacity="0.72" marker-end="url(#${markerId})"/>`;
      }
      return "";
    }).join("");
  }

  /* ---------- SOMBREADO MUSCULAR ACTIVO ---------- */
  function renderMuscles(def, sk, pulse) {
    const ms = def.muscles;
    if (!ms || !ms.length) return "";
    const { pts, sc } = sk;
    const op = f(0.36 + 0.24 * pulse);
    const out = [];

    if (ms.includes("core")) {
      out.push(capsule(pts.hip, pts.mid, 4.8 * sc, 4.4 * sc, "#10b981", `opacity="${op}"`));
    }
    if (ms.includes("chest") || ms.includes("lats") || ms.includes("back")) {
      out.push(capsule(pts.mid, pts.sh, 4.6 * sc, 6.2 * sc, "#10b981", `opacity="${op}"`));
    }
    if (ms.includes("delts")) {
      out.push(`<circle cx="${f(pts.sh1[0])}" cy="${f(pts.sh1[1])}" r="${f(5.4 * sc)}" fill="#10b981" opacity="${op}"/>`);
    }
    if (ms.includes("biceps") || ms.includes("triceps")) {
      out.push(capsule(pts.sh1, pts.el1, 4.3 * sc, 3.1 * sc, "#10b981", `opacity="${op}"`));
    }
    if (ms.includes("forearms")) {
      out.push(capsule(pts.el1, pts.wr1, 3.3 * sc, 2.2 * sc, "#10b981", `opacity="${op}"`));
    }
    if (ms.includes("glutes")) {
      out.push(`<circle cx="${f(pts.hip1[0])}" cy="${f(pts.hip1[1])}" r="${f(5.8 * sc)}" fill="#10b981" opacity="${op}"/>`);
    }
    if (ms.includes("quads") || ms.includes("hams")) {
      out.push(capsule(pts.hip1, pts.kn1, 5.2 * sc, 3.6 * sc, "#10b981", `opacity="${op}"`));
    }
    if (ms.includes("calves")) {
      out.push(capsule(pts.kn1, pts.an1, 3.8 * sc, 2.3 * sc, "#10b981", `opacity="${op}"`));
    }

    return out.join("");
  }

  /* ---------- RENDER COMPLETO DEL MANIQUÍ BIOMECÁNICO ---------- */
  function buildSVG(def, key, pose, tNorm, markerId, swapFront) {
    const sk = solveSkeleton(def, key, pose, swapFront);
    const { pts, sc, headR } = sk;
    const isFront = def.view === "front";
    const pulse = 0.5 - 0.5 * Math.cos(tNorm * Math.PI * 2);

    const backCol = isFront ? "#d4d4d8" : "#52525b";
    const frontCol = "#f4f4f5";
    const backOpacity = isFront ? "0.9" : "0.62";

    /* Torso anatómico (V-taper en vista frontal, columna 2 segmentos en perfil) */
    let torsoMarkup = "";
    if (isFront) {
      const sgn = swapFront ? -1 : 1;
      const wpx = -Math.sin(pose.tl * DEG) * 5.2 * sc * sgn;
      const wpy = Math.cos(pose.tl * DEG) * 5.2 * sc * sgn;
      const w1 = [pts.mid[0] + wpx, pts.mid[1] + wpy];
      const w2 = [pts.mid[0] - wpx, pts.mid[1] - wpy];
      torsoMarkup = `
        <path d="M${f(pts.sh1[0])} ${f(pts.sh1[1])} L${f(pts.sh2[0])} ${f(pts.sh2[1])} Q${f(w2[0])} ${f(w2[1])} ${f(pts.hip2[0])} ${f(pts.hip2[1])} L${f(pts.hip1[0])} ${f(pts.hip1[1])} Q${f(w1[0])} ${f(w1[1])} ${f(pts.sh1[0])} ${f(pts.sh1[1])} Z"
              fill="${frontCol}" stroke="${frontCol}" stroke-width="${f(4.2 * sc)}" stroke-linejoin="round"/>`;
    } else {
      torsoMarkup = `
        ${capsule(pts.hip, pts.mid, 5.2 * sc, 4.5 * sc, frontCol)}
        ${capsule(pts.mid, pts.sh, 4.7 * sc, 6.2 * sc, frontCol)}`;
    }

    const act = def.active || [];
    const jointDot = (p, k) => {
      const isAct = act.includes(k);
      if (isAct) {
        return `
          <circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(5.6 * sc)}" fill="#10b981" opacity="${f(0.2 + 0.18 * pulse)}"/>
          <circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(2.9 * sc)}" fill="#10b981" stroke="#09090b" stroke-width="1"/>`;
      }
      return `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(1.8 * sc)}" fill="#09090b" opacity="0.65"/>`;
    };

    const cueMarkup = def.cue
      ? `<text x="10" y="172" fill="#71717a" font-family="ui-monospace, monospace" font-size="9" font-weight="600" letter-spacing="0.06em">${def.cue}</text>`
      : "";

    return `
      <defs>
        <marker id="${markerId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#10b981"/>
        </marker>
      </defs>

      ${renderEnv(def.env || "floor", def.view, tNorm)}
      ${renderGuides(def, markerId, tNorm)}

      <!-- Extremidades traseras / lado izquierdo -->
      <g opacity="${backOpacity}">
        ${capsule(pts.hip2, pts.kn2, 4.8 * sc, 3.3 * sc, backCol)}
        ${capsule(pts.kn2, pts.an2, 3.4 * sc, 2.0 * sc, backCol)}
        ${capsule(pts.an2, pts.ft2, 2.2 * sc, 1.4 * sc, backCol)}
        ${capsule(pts.sh2, pts.el2, 3.8 * sc, 2.7 * sc, backCol)}
        ${capsule(pts.el2, pts.wr2, 2.8 * sc, 1.8 * sc, backCol)}
        ${capsule(pts.wr2, pts.hd2, 2.0 * sc, 1.3 * sc, backCol)}
      </g>

      <!-- Torso, Cuello y Cabeza -->
      ${torsoMarkup}
      ${capsule(pts.sh, pts.neck, 2.6 * sc, 2.3 * sc, frontCol)}
      <circle cx="${f(pts.head[0])}" cy="${f(pts.head[1])}" r="${f(headR)}" fill="#111114" stroke="${frontCol}" stroke-width="${f(2.4 * sc)}"/>
      <circle cx="${f(pts.eye[0])}" cy="${f(pts.eye[1])}" r="${f(2.0 * sc)}" fill="#10b981"/>

      <!-- Extremidades delanteras / lado derecho -->
      ${capsule(pts.hip1, pts.kn1, 5.1 * sc, 3.5 * sc, frontCol)}
      ${capsule(pts.kn1, pts.an1, 3.6 * sc, 2.1 * sc, frontCol)}
      ${capsule(pts.an1, pts.ft1, 2.3 * sc, 1.5 * sc, frontCol)}
      ${capsule(pts.sh1, pts.el1, 4.1 * sc, 2.9 * sc, frontCol)}
      ${capsule(pts.el1, pts.wr1, 3.0 * sc, 1.9 * sc, frontCol)}
      ${capsule(pts.wr1, pts.hd1, 2.1 * sc, 1.4 * sc, frontCol)}

      <!-- Sombreado muscular activo -->
      ${renderMuscles(def, sk, pulse)}

      <!-- Puntos articulares -->
      ${jointDot(pts.hip1, "hip")}
      ${jointDot(pts.sh1, "sh")}
      ${jointDot(pts.el1, "el")}
      ${jointDot(pts.wr1, "wr")}
      ${jointDot(pts.kn1, "kn")}
      ${jointDot(pts.an1, "an")}

      ${cueMarkup}
    `;
  }

  /* ---------- GESTOR DE ANIMACIONES (requestAnimationFrame) ---------- */
  const instances = new Set();
  let rafId = null;
  let lastTs = 0;
  let uidCounter = 1;

  function stepInstance(inst, dt) {
    if (!inst.el.isConnected) {
      instances.delete(inst);
      return;
    }
    if (!inst.paused) {
      inst.elapsed += dt * inst.speed;
    }
    const def = inst.def;
    const frames = def.frames;
    const n = frames.length;
    const dur = def.dur || 2400;
    const raw = (inst.elapsed % dur) / dur;

    let pose;
    let phaseIdx = 0;
    if (n === 2 && def.loopMode !== "seq") {
      if (raw < 0.5) {
        pose = interpPose(frames[0], frames[1], ease(raw * 2));
        phaseIdx = 0;
      } else {
        pose = interpPose(frames[1], frames[0], ease((raw - 0.5) * 2));
        phaseIdx = 1;
      }
    } else {
      const segLen = 1 / n;
      const idx = Math.floor(raw / segLen) % n;
      const nextIdx = (idx + 1) % n;
      const localK = ease((raw - idx * segLen) / segLen);
      pose = interpPose(frames[idx], frames[nextIdx], localK);
      phaseIdx = idx;
    }

    inst.svg.innerHTML = buildSVG(def, inst.key, pose, raw, inst.markerId, inst.swapFront);

    if (inst.phaseEl && def.phases && def.phases.length) {
      const label = def.phases[phaseIdx % def.phases.length];
      if (inst.lastPhase !== label) {
        inst.phaseEl.textContent = label;
        inst.lastPhase = label;
      }
    }
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(ts - lastTs, 64);
    lastTs = ts;

    instances.forEach((inst) => stepInstance(inst, dt));

    if (instances.size > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
      lastTs = 0;
    }
  }

  function startLoop() {
    if (!rafId && instances.size > 0) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function mount(container, animKey, opts) {
    if (!container) return null;
    const poses = getPoses();
    const def = poses[animKey] || poses.hollow_hold || FALLBACK_ANIM;
    const large = opts && opts.large;
    const markerId = `k-arr-${uidCounter++}`;

    container.innerHTML = `
      <div class="stage-wrap ${large ? "is-large" : ""}">
        <span class="stage-phase">${(def.phases && def.phases[0]) || "TÉCNICA"}</span>
        <svg class="stage-svg" viewBox="0 0 320 180" aria-label="Animación biomecánica"></svg>
        <div class="stage-controls">
          <button type="button" class="stage-btn" data-st="speed" title="Cámara lenta">1×</button>
          <button type="button" class="stage-btn" data-st="pause" title="Pausar o reanudar">⏸</button>
        </div>
      </div>
    `;

    const wrap = container.firstElementChild;
    const svg = wrap.querySelector(".stage-svg");
    const phaseEl = wrap.querySelector(".stage-phase");
    const btnSpeed = wrap.querySelector('[data-st="speed"]');
    const btnPause = wrap.querySelector('[data-st="pause"]');

    const inst = {
      el: wrap,
      svg,
      phaseEl,
      key: animKey,
      def,
      markerId,
      swapFront: shouldSwapFrontSockets(def),
      elapsed: 0,
      paused: false,
      speed: 1,
      lastPhase: ""
    };

    btnSpeed.addEventListener("click", (e) => {
      e.stopPropagation();
      inst.speed = inst.speed === 1 ? 0.5 : 1;
      btnSpeed.textContent = inst.speed === 0.5 ? "0.5×" : "1×";
      btnSpeed.classList.toggle("active", inst.speed === 0.5);
    });

    btnPause.addEventListener("click", (e) => {
      e.stopPropagation();
      inst.paused = !inst.paused;
      btnPause.textContent = inst.paused ? "▶" : "⏸";
      btnPause.classList.toggle("active", inst.paused);
    });

    stepInstance(inst, 0);
    instances.add(inst);
    startLoop();
    return inst;
  }

  function mountAll(root) {
    const scope = root || document;
    const nodes = scope.querySelectorAll("[data-stickman]");
    nodes.forEach((node) => {
      const key = node.getAttribute("data-stickman");
      const large = node.getAttribute("data-stickman-large") === "1";
      mount(node, key, { large });
    });
  }

  function clearDisconnected() {
    instances.forEach((inst) => {
      if (!inst.el.isConnected) instances.delete(inst);
    });
  }

  return {
    mount,
    mountAll,
    clearDisconnected
  };
})();
