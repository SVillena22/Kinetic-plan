/* =========================================================
   KINETIC v2.2 — Biblioteca Biomecánica (84 Movimientos)
   4 apoyos calibrados (manos + rodillas en piso), ejercicios
   de calentamiento individuales y mayor precisión articular.
   ========================================================= */

window.KINETIC_POSES = (function () {
  function P(hx, hy, tl, ua1, fa1, th1, sh1, o) {
    const opt = o || {};
    const tu = opt.tu !== undefined ? opt.tu : tl;
    const nk = opt.nk !== undefined ? opt.nk : tu;
    const ua2 = opt.ua2 !== undefined ? opt.ua2 : ua1 + 7;
    const fa2 = opt.fa2 !== undefined ? opt.fa2 : fa1 + 6;
    const th2 = opt.th2 !== undefined ? opt.th2 : th1 + 6;
    const sh2 = opt.sh2 !== undefined ? opt.sh2 : sh1 + 4;
    return {
      hx, hy, tl, tu, nk,
      g: opt.g !== undefined ? opt.g : nk + 90,
      ua1, fa1,
      hd1: opt.hd1 !== undefined ? opt.hd1 : fa1,
      ua2, fa2,
      hd2: opt.hd2 !== undefined ? opt.hd2 : fa2,
      th1, sh1,
      ft1: opt.ft1 !== undefined ? opt.ft1 : sh1 - 85,
      th2, sh2,
      ft2: opt.ft2 !== undefined ? opt.ft2 : sh2 - 85
    };
  }

  return {
    /* ================= ESCALERA 1: MUSCLE UP ================= */
    pullup_strict: {
      env: "bar", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 160, y: 34 },
      active: ["sh", "el"], muscles: ["lats", "biceps"],
      cue: "CODOS 45° ADELANTE · PECHO A LA BARRA",
      phases: ["COLGADO ACTIVO", "TIRÓN AL PECHO"],
      guides: [{ type: "arrow", d: "M124 114 L124 68" }],
      frames: [
        P(160, 122, -90, -90, -90, 92, 95, { tu: -88, ft1: 95, ft2: 95, g: 0 }),
        P(150, 82, -84, 48, -82, 96, 102, { tu: -74, nk: -84, ft1: 102, ft2: 102, g: -15 })
      ]
    },
    pullup_explosive: {
      env: "bar", dur: 1650, dir: 1,
      anchor: { part: "wr1", x: 160, y: 34 },
      active: ["sh", "el"], muscles: ["lats", "biceps", "core"],
      cue: "MÁXIMA ACELERACIÓN EN ARCO",
      phases: ["EXTENSIÓN HOLLOW", "EXPLOSIÓN PECHO ALTO"],
      guides: [{ type: "arrow", d: "M122 118 Q106 86 128 56" }],
      frames: [
        P(156, 122, -94, -86, -90, 84, 86, { tu: -90, ft1: 86, ft2: 86, g: 0 }),
        P(146, 72, -80, 68, -74, 104, 110, { tu: -68, nk: -80, ft1: 110, ft2: 110, g: -10 })
      ]
    },
    pullup_high: {
      env: "bar_mid", dur: 1700, dir: 1,
      anchor: { part: "wr1", x: 160, y: 74 },
      active: ["sh", "el"], muscles: ["lats", "core"],
      cue: "BARRA AL ESTERNÓN / OMBLIGO",
      phases: ["INICIO HOLLOW", "TIRÓN ALTO A CADERA"],
      guides: [{ type: "arrow", d: "M122 146 Q104 106 130 78" }],
      frames: [
        P(154, 152, -94, -86, -90, 108, 134, { tu: -90, ft1: 134, ft2: 134, g: 0 }),
        P(148, 92, -74, 92, -62, 106, 114, { tu: -62, nk: -74, ft1: 114, ft2: 114, g: 0 })
      ]
    },
    mu_negative: {
      env: "bar_mid", dur: 3200, dir: 1, loopMode: "seq",
      anchor: { part: "wr1", x: 160, y: 74 },
      active: ["sh", "el", "wr"], muscles: ["chest", "triceps", "lats"],
      cue: "BAJADA CONTROLADA EN 4 SEGUNDOS",
      phases: ["FONDO ARRIBA", "GIRO DE CODOS (4s)", "COLGADO"],
      guides: [{ type: "arrow", d: "M196 58 Q210 92 192 132" }],
      frames: [
        P(154, 70, -82, 86, 92, 94, 98, { tu: -76, ft1: 98, ft2: 98, g: 12 }),
        P(152, 92, -64, 136, -54, 100, 110, { tu: -52, nk: -65, ft1: 110, ft2: 110, g: 22 }),
        P(158, 152, -90, -90, -90, 104, 128, { tu: -90, ft1: 128, ft2: 128, g: 0 })
      ]
    },
    mu_band: {
      env: "bar_mid", dur: 2400, dir: 1, loopMode: "seq",
      anchor: { part: "wr1", x: 160, y: 74 },
      active: ["sh", "el"], muscles: ["lats", "chest", "triceps"],
      cue: "ARCO EN C · METE EL PECHO ENCIMA",
      phases: ["SWING HOLLOW", "TRANSICIÓN RÁPIDA", "EMPUJE FINAL"],
      guides: [{ type: "arrow", d: "M120 140 Q100 92 146 56" }],
      frames: [
        P(152, 152, -96, -84, -88, 78, 96, { tu: -92, ft1: 96, ft2: 96, g: 0 }),
        P(152, 92, -62, 132, -52, 102, 112, { tu: -48, nk: -64, ft1: 112, ft2: 112, g: 22 }),
        P(156, 68, -86, 88, 92, 92, 94, { tu: -82, ft1: 94, ft2: 94, g: 0 })
      ]
    },
    muscle_up: {
      env: "bar_mid", dur: 2350, dir: 1, loopMode: "seq",
      anchor: { part: "wr1", x: 160, y: 74 },
      active: ["sh", "el", "wr"], muscles: ["lats", "chest", "triceps", "core"],
      cue: "ESTRICTO · AMBOS CODOS A LA VEZ",
      phases: ["COLGADO", "EXPLOSIÓN Y TRANSICIÓN", "BLOQUEO ARRIBA"],
      guides: [{ type: "arrow", d: "M122 142 Q102 90 146 54" }],
      frames: [
        P(158, 152, -92, -88, -90, 98, 122, { tu: -90, ft1: 122, ft2: 122, g: 0 }),
        P(152, 88, -60, 134, -50, 96, 102, { tu: -48, nk: -62, ft1: 102, ft2: 102, g: 20 }),
        P(158, 66, -88, 90, 90, 90, 92, { tu: -86, ft1: 92, ft2: 92, g: 0 })
      ]
    },

    /* ================= ESCALERA 2: L-SIT ================= */
    lsit_support: {
      env: "parallettes", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 160, y: 132 },
      active: ["sh"], muscles: ["delts", "triceps", "core"],
      cue: "CODOS BLOQUEADOS · HOMBROS ABAJO",
      phases: ["EMPUJE ESCAPULAR", "CUELLO LARGO"],
      guides: [{ type: "arrow", d: "M130 82 L130 112" }],
      frames: [
        P(160, 130, -90, 90, 90, 86, 94, { tu: -90, ft1: 94, ft2: 94, g: 0 }),
        P(160, 125, -90, 90, 90, 86, 94, { tu: -90, ft1: 94, ft2: 94, g: 0 })
      ]
    },
    lsit_p_one: {
      env: "parallettes", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 152, y: 132 },
      active: ["sh", "hip"], muscles: ["core", "quads", "delts"],
      cue: "1 PIERNA A 90° · OTRO TALÓN APENAS ROZA",
      phases: ["ELEVAR PIERNA", "MANTENER 90°"],
      guides: [{ type: "line", x1: 150, y1: 128, x2: 226, y2: 128 }],
      frames: [
        P(152, 128, -90, 88, 90, 12, 16, { tu: -86, ft1: 16, th2: 52, sh2: 88, ft2: 2, g: 4 }),
        P(152, 126, -90, 88, 90, -2, -2, { tu: -86, ft1: -2, th2: 52, sh2: 88, ft2: 2, g: 4 })
      ]
    },
    lsit_p_tuck: {
      env: "parallettes", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 156, y: 132 },
      active: ["sh", "hip"], muscles: ["core", "delts", "triceps"],
      cue: "RODILLAS AL PECHO · EMPUJA PARALELAS",
      phases: ["COMPRESIÓN TUCK", "SOSTÉN EN AIRE"],
      guides: [{ type: "arrow", d: "M198 134 L198 106" }],
      frames: [
        P(156, 128, -88, 88, 90, -34, 86, { tu: -82, ft1: 120, th2: -28, sh2: 90, ft2: 124, g: 8 }),
        P(156, 125, -86, 88, 90, -40, 92, { tu: -80, ft1: 126, th2: -34, sh2: 96, ft2: 130, g: 8 })
      ]
    },
    lsit_p_full: {
      env: "parallettes", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 150, y: 132 },
      active: ["sh", "hip"], muscles: ["core", "quads", "delts"],
      cue: "90° EN PARALELAS · PUNTAS EXTENDIDAS",
      phases: ["L-SIT PARALELAS", "EMPUJA Y RESPIRA"],
      guides: [{ type: "line", x1: 148, y1: 126, x2: 228, y2: 126 }],
      frames: [
        P(150, 128, -90, 88, 90, -2, -2, { tu: -88, ft1: -2, th2: 2, sh2: 2, ft2: 2, g: 4 }),
        P(150, 126, -90, 88, 90, -6, -6, { tu: -88, ft1: -6, th2: -2, sh2: -2, ft2: -2, g: 4 })
      ]
    },
    lsit_f_tuck: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 156, y: 154 },
      active: ["sh", "hip"], muscles: ["core", "delts", "triceps"],
      cue: "SUELO · EMPUJE ESCAPULAR MÁXIMO",
      phases: ["DESPEGUE TUCK", "CADERA ALTA"],
      guides: [{ type: "arrow", d: "M124 146 L124 118" }],
      frames: [
        P(156, 148, -86, 88, 90, -34, 88, { tu: -80, hd1: 0, hd2: 0, ft1: 122, th2: -28, sh2: 92, ft2: 126, g: 10 }),
        P(156, 145, -84, 88, 90, -40, 94, { tu: -78, hd1: 0, hd2: 0, ft1: 128, th2: -34, sh2: 98, ft2: 132, g: 10 })
      ]
    },
    lsit_f_one: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 150, y: 154 },
      active: ["sh", "hip"], muscles: ["core", "quads", "delts"],
      cue: "1 PIERNA RECTA · TALÓN NO TOCA SUELO",
      phases: ["EXTENSIÓN 1 PIERNA", "EMPUJE CONSTANTE"],
      guides: [{ type: "line", x1: 146, y1: 144, x2: 224, y2: 144 }],
      frames: [
        P(150, 148, -88, 88, 90, -4, -4, { tu: -84, hd1: 0, hd2: 0, ft1: -4, th2: -38, sh2: 90, ft2: 126, g: 6 }),
        P(150, 146, -88, 88, 90, -8, -8, { tu: -84, hd1: 0, hd2: 0, ft1: -8, th2: -42, sh2: 94, ft2: 130, g: 6 })
      ]
    },
    lsit_f_full: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 148, y: 154 },
      active: ["sh", "hip"], muscles: ["core", "quads", "delts"],
      cue: "L-SIT COMPLETO EN SUELO",
      phases: ["COMPRESIÓN PURA", "SOSTÉN FIRME"],
      guides: [{ type: "line", x1: 146, y1: 145, x2: 226, y2: 145 }],
      frames: [
        P(148, 148, -90, 88, 90, -4, -4, { tu: -86, hd1: 0, hd2: 0, ft1: -4, th2: -1, sh2: -1, ft2: -1, g: 4 }),
        P(148, 146, -90, 88, 90, -8, -8, { tu: -86, hd1: 0, hd2: 0, ft1: -8, th2: -5, sh2: -5, ft2: -5, g: 4 })
      ]
    },

    /* ================= ESCALERA 3: DRAGON FLAG ================= */
    df_legraise: {
      env: "bench", dur: 2600, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["hip"], muscles: ["core", "quads"],
      cue: "LUMBAR 100% PEGADA AL BANCO",
      phases: ["SUBIDA 90°", "BAJADA LENTA 3s"],
      guides: [{ type: "arrow", d: "M176 68 Q206 78 214 108" }],
      frames: [
        P(160, 124, 180, -162, -172, -88, -88, { tu: 180, nk: 180, ft1: -88, ft2: -88, g: -90 }),
        P(160, 124, 180, -162, -172, -16, -16, { tu: 180, nk: 180, ft1: -16, ft2: -16, g: -90 })
      ]
    },
    df_candle: {
      env: "bench", dur: 2600, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["sh", "hip"], muscles: ["core", "lats"],
      cue: "APOYO EN OMÓPLATOS · NUNCA CUELLO",
      phases: ["PIERNAS 90°", "VELA VERTICAL"],
      guides: [{ type: "arrow", d: "M178 106 L160 66" }],
      frames: [
        P(160, 124, 180, -162, -172, -90, -90, { tu: 180, nk: 180, ft1: -90, ft2: -90, g: -90 }),
        P(144, 88, 128, -164, -172, -90, -90, { tu: 136, nk: 175, ft1: -90, ft2: -90, g: -90 })
      ]
    },
    df_tuck: {
      env: "bench", dur: 3000, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["sh", "hip"], muscles: ["core", "lats", "glutes"],
      cue: "BLOQUE RÍGIDO EN TUCK · BAJAR 5s",
      phases: ["VELA TUCK", "NEGATIVA 5s"],
      guides: [{ type: "arrow", d: "M178 72 Q196 86 198 110" }],
      frames: [
        P(146, 90, 130, -164, -172, 16, 138, { tu: 134, nk: 175, ft1: 138, th2: 22, sh2: 142, ft2: 142, g: -85 }),
        P(160, 118, 168, -164, -172, -32, 116, { tu: 170, nk: 178, ft1: 116, th2: -26, sh2: 120, ft2: 120, g: -85 })
      ]
    },
    df_oneleg: {
      env: "bench", dur: 3000, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["sh", "hip"], muscles: ["core", "lats", "glutes"],
      cue: "CADERA RECTA · 1 PIERNA EXTENDIDA",
      phases: ["ARRIBA 1 PIERNA", "BAJADA TABLA 4s"],
      guides: [{ type: "line", x1: 118, y1: 124, x2: 222, y2: 108 }],
      frames: [
        P(146, 90, 132, -164, -172, -48, -48, { tu: 134, nk: 175, ft1: -48, th2: 18, sh2: 138, ft2: 138, g: -85 }),
        P(160, 118, 168, -164, -172, -12, -12, { tu: 170, nk: 178, ft1: -12, th2: -32, sh2: 118, ft2: 118, g: -85 })
      ]
    },
    df_straddle: {
      env: "bench", dur: 3000, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["sh", "hip"], muscles: ["core", "lats", "glutes"],
      cue: "PIERNAS EN V · CUERPO COMO TABLA",
      phases: ["VELA STRADDLE", "BAJADA TABLA 4s"],
      guides: [{ type: "line", x1: 118, y1: 124, x2: 222, y2: 110 }],
      frames: [
        P(146, 90, 132, -164, -172, -44, -44, { tu: 134, nk: 175, ft1: -44, th2: -58, sh2: -58, ft2: -58, g: -85 }),
        P(160, 118, 168, -164, -172, -10, -10, { tu: 170, nk: 178, ft1: -10, th2: -24, sh2: -24, ft2: -24, g: -85 })
      ]
    },
    df_neg: {
      env: "bench", dur: 3200, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["sh", "hip"], muscles: ["core", "lats", "glutes"],
      cue: "LÍNEA RECTA DE HOMBROS A TOBILLOS (5s)",
      phases: ["VELA RECTA", "NEGATIVA 5s"],
      guides: [
        { type: "line", x1: 118, y1: 124, x2: 224, y2: 108 },
        { type: "arrow", d: "M192 64 Q216 78 220 102" }
      ],
      frames: [
        P(146, 90, 132, -164, -172, -48, -48, { tu: 132, nk: 175, ft1: -48, th2: -46, sh2: -46, ft2: -46, g: -85 }),
        P(160, 118, 170, -164, -172, -10, -10, { tu: 170, nk: 178, ft1: -10, th2: -8, sh2: -8, ft2: -8, g: -85 })
      ]
    },
    df_full: {
      env: "bench", dur: 2800, dir: 1,
      anchor: { part: "sh", x: 118, y: 124 },
      active: ["sh", "hip"], muscles: ["core", "lats", "glutes"],
      cue: "SUBIDA Y BAJADA COMPLETAMENTE RECTA",
      phases: ["SUBIDA RECTA", "BAJADA PARALELA"],
      guides: [{ type: "line", x1: 118, y1: 124, x2: 224, y2: 108 }],
      frames: [
        P(160, 118, 170, -164, -172, -10, -10, { tu: 170, nk: 178, ft1: -10, th2: -8, sh2: -8, ft2: -8, g: -85 }),
        P(146, 90, 132, -164, -172, -48, -48, { tu: 132, nk: 175, ft1: -48, th2: -46, sh2: -46, ft2: -46, g: -85 })
      ]
    },

    /* ================= ESCALERA 4: HANDSTAND ================= */
    hs_chestwall: {
      env: "wall", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 204, y: 154 },
      active: ["sh", "wr"], muscles: ["delts", "core", "triceps"],
      cue: "PECHO A PARED · HOLLOW · RESPIRA",
      phases: ["LÍNEA VERTICAL", "EMPUJA PISO"],
      guides: [{ type: "line", x1: 204, y1: 16, x2: 204, y2: 154 }],
      frames: [
        P(204, 68, 84, 88, 90, -82, -82, { tu: 88, nk: 90, hd1: 0, hd2: 0, ft1: -82, ft2: -82, g: 90 }),
        P(204, 66, 86, 89, 90, -84, -84, { tu: 90, nk: 90, hd1: 0, hd2: 0, ft1: -84, ft2: -84, g: 90 })
      ]
    },
    hs_bail: {
      env: "wall", dur: 2600, dir: 1, loopMode: "seq",
      anchor: { part: "floor", y: 154 },
      active: ["sh", "hip"], muscles: ["delts", "core"],
      cue: "BRAZO BLOQUEADO · BAJA DE COSTADO",
      phases: ["EN PARED", "GIRO LATERAL", "ATERRIZAJE PIE POR PIE"],
      guides: [{ type: "arrow", d: "M192 44 Q146 48 128 112" }],
      frames: [
        P(204, 68, 86, 88, 90, -84, -84, { tu: 88, hd1: 0, hd2: 0, ft1: -84, ft2: -84, g: 90 }),
        P(172, 86, 48, 88, 90, -48, -22, { tu: 54, hd1: 0, hd2: 0, th2: -84, sh2: -68, ft1: -22, ft2: -68, g: 65 }),
        P(132, 100, -88, -32, -16, 86, 90, { tu: -86, th2: 112, sh2: 108, ft1: 0, ft2: 180, g: 0 })
      ]
    },
    hs_heelpull: {
      env: "wall", dur: 2600, dir: -1,
      anchor: { part: "wr1", x: 198, y: 154 },
      active: ["wr", "sh"], muscles: ["forearms", "delts", "core"],
      cue: "PRESIONA YEMAS PARA DESPEGAR TALÓN",
      phases: ["TALÓN EN PARED", "FRENO CON DEDOS (LIBRE)"],
      guides: [
        { type: "line", x1: 198, y1: 16, x2: 198, y2: 154 },
        { type: "arrow", d: "M218 32 L188 32" }
      ],
      frames: [
        P(204, 68, 95, 92, 90, -76, -74, { tu: 92, hd1: 180, hd2: 180, ft1: -74, ft2: -74, g: 90 }),
        P(198, 66, 90, 90, 90, -90, -90, { tu: 90, hd1: 180, hd2: 180, ft1: -90, ft2: -90, g: 90 })
      ]
    },
    hs_toepull: {
      env: "wall", dur: 2600, dir: 1,
      anchor: { part: "wr1", x: 202, y: 154 },
      active: ["wr", "sh"], muscles: ["forearms", "delts", "core"],
      cue: "PESO A BASE DE PALMA · LÍNEA RECTA",
      phases: ["PUNTA EN PARED", "FLOTAR EN VERTICAL"],
      guides: [
        { type: "line", x1: 202, y1: 16, x2: 202, y2: 154 },
        { type: "arrow", d: "M218 32 L188 32" }
      ],
      frames: [
        P(206, 68, 84, 88, 90, -80, -80, { tu: 86, hd1: 0, hd2: 0, ft1: -80, ft2: -80, g: 90 }),
        P(202, 66, 90, 90, 90, -90, -90, { tu: 90, hd1: 0, hd2: 0, ft1: -90, ft2: -90, g: 90 })
      ]
    },
    hs_free: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 160, y: 154 },
      active: ["wr", "sh", "hip"], muscles: ["delts", "core", "forearms", "glutes"],
      cue: "MIRADA ENTRE MANOS · EQUILIBRIO CON DEDOS",
      phases: ["VERTICAL LIBRE", "MICRO-AJUSTE DEDOS"],
      guides: [{ type: "line", x1: 160, y1: 14, x2: 160, y2: 154 }],
      frames: [
        P(160, 66, 92, 90, 90, -88, -88, { tu: 90, hd1: 0, hd2: 0, ft1: -88, ft2: -88, g: 90 }),
        P(160, 66, 88, 90, 90, -92, -92, { tu: 90, hd1: 0, hd2: 0, ft1: -92, ft2: -92, g: 90 })
      ]
    },

    /* ================= ESCALERA 5: RANA -> ELBOW LEVER ================= */
    frog_stand: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 168, y: 154 },
      active: ["wr", "el"], muscles: ["delts", "forearms", "core"],
      cue: "RODILLAS SOBRE CODOS · INCLINA SUAVE",
      phases: ["APOYAR RODILLAS", "DESPEGAR PIES"],
      guides: [{ type: "arrow", d: "M154 96 L186 96" }],
      frames: [
        P(134, 126, -18, 124, 82, 42, 138, { tu: -14, hd1: 0, hd2: 0, ft1: 138, ft2: 138, g: 24 }),
        P(144, 120, -6, 130, 86, 26, 148, { tu: -4, hd1: 0, hd2: 0, ft1: 148, ft2: 148, g: 18 })
      ]
    },
    elbow_tuck: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 168, y: 154 },
      active: ["wr", "el", "hip"], muscles: ["core", "delts", "forearms"],
      cue: "CODOS BAJO ABDOMEN · MANOS 45° AFUERA",
      phases: ["CLAVAR CODOS", "FLOTAR EN TUCK"],
      guides: [{ type: "arrow", d: "M124 128 L124 102" }],
      frames: [
        P(144, 128, -4, 144, 86, 34, 148, { tu: -2, hd1: 0, hd2: 0, ft1: 148, ft2: 148, g: 18 }),
        P(148, 124, 0, 148, 90, 16, 156, { tu: 0, hd1: 0, hd2: 0, ft1: 156, ft2: 156, g: 14 })
      ]
    },
    elbow_full: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 170, y: 154 },
      active: ["el", "hip"], muscles: ["core", "glutes", "delts"],
      cue: "CUERPO HORIZONTAL · GLÚTEOS DUROS",
      phases: ["EXTENDER PIERNAS", "SOSTÉN HORIZONTAL"],
      guides: [{ type: "line", x1: 86, y1: 122, x2: 224, y2: 122 }],
      frames: [
        P(150, 124, 2, 148, 90, 176, 176, { tu: 0, hd1: 0, hd2: 0, ft1: 176, th2: 172, sh2: 172, ft2: 172, g: 14 }),
        P(150, 122, 0, 150, 90, 180, 180, { tu: 0, hd1: 0, hd2: 0, ft1: 180, th2: 178, sh2: 178, ft2: 178, g: 14 })
      ]
    },
    tuck_planche: {
      env: "parallettes", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 162, y: 132 },
      active: ["sh", "wr"], muscles: ["delts", "chest", "core"],
      cue: "CODOS 100% RECTOS · HOMBROS MUY ADELANTE",
      phases: ["PROTRACCIÓN", "TUCK PLANCHE"],
      guides: [{ type: "arrow", d: "M162 72 L194 72" }],
      frames: [
        P(136, 90, 6, 106, 106, 56, 152, { tu: -4, ft1: 152, ft2: 152, g: 38 }),
        P(140, 88, 2, 110, 110, 48, 156, { tu: -6, ft1: 156, ft2: 156, g: 38 })
      ]
    },

    /* ================= CALENTAMIENTO & MOVILIDAD (INDIVIDUALES) ================= */
    cardio_jacks: {
      env: "floor", view: "front", dur: 880,
      anchor: { part: "floor", y: 154 },
      active: ["sh", "hip"], muscles: ["calves", "delts"],
      cue: "RITMO LIGERO · ENTRAR EN CALOR",
      phases: ["CERRAR", "ABRIR"],
      frames: [
        P(160, 96, -90, 82, 86, 86, 90, { tu: -90, ua2: 98, fa2: 94, th2: 94, sh2: 90, ft1: 10, ft2: 170, g: 90 }),
        P(160, 86, -90, -56, -74, 66, 70, { tu: -90, ua2: -124, fa2: -106, th2: 114, sh2: 110, ft1: 20, ft2: 160, g: 90 })
      ]
    },
    walk_warmup: {
      env: "floor", dur: 1100, dir: 1, loopMode: "seq",
      anchor: { part: "floor", y: 154 },
      active: ["hip", "kn"], muscles: ["quads", "calves"],
      cue: "5 MIN SUAVES · SUBIR TEMPERATURA SIN FATIGA",
      phases: ["PASO DERECHO", "IMPULSO", "PASO IZQUIERDO", "IMPULSO"],
      guides: [{ type: "arrow", d: "M196 96 L224 96" }],
      frames: [
        P(160, 96, -84, 118, 62, 62, 78, { tu: -84, ua2: 52, fa2: 14, th2: 116, sh2: 132, ft1: -10, ft2: 50, g: 0 }),
        P(160, 94, -84, 92, 42, 88, 92, { tu: -84, ua2: 88, fa2: 40, th2: 92, sh2: 118, ft1: 0, ft2: 34, g: 0 }),
        P(160, 96, -84, 52, 14, 116, 132, { tu: -84, ua2: 118, fa2: 62, th2: 62, sh2: 78, ft1: 50, ft2: -10, g: 0 }),
        P(160, 94, -84, 88, 40, 92, 118, { tu: -84, ua2: 92, fa2: 42, th2: 88, sh2: 92, ft1: 34, ft2: 0, g: 0 })
      ]
    },
    mob_shoulders: {
      env: "floor", dur: 2500, dir: 1, loopMode: "seq",
      anchor: { part: "an1", x: 160, y: 150 },
      active: ["sh"], muscles: ["delts", "chest"],
      cue: "CODOS 100% RECTOS TODO EL ARCO",
      phases: ["ADELANTE", "ARRIBA", "ATRÁS"],
      guides: [{ type: "arrow", d: "M186 44 Q160 18 134 44" }],
      frames: [
        P(160, 96, -90, 56, 56, 90, 90, { tu: -90, ua2: 52, fa2: 52, ft1: 0, ft2: 0, g: 0 }),
        P(160, 96, -90, -90, -90, 90, 90, { tu: -90, ua2: -94, fa2: -94, ft1: 0, ft2: 0, g: 0 }),
        P(160, 96, -90, 142, 142, 90, 90, { tu: -90, ua2: 146, fa2: 146, ft1: 0, ft2: 0, g: 0 })
      ]
    },
    mob_elbows: {
      env: "floor", view: "front", dur: 1700, loopMode: "seq",
      anchor: { part: "floor", y: 154 },
      active: ["el"], muscles: ["forearms", "biceps"],
      cue: "HOMBROS QUIETOS · CÍRCULOS SOLO CON ANTEBRAZOS",
      phases: ["ARRIBA", "AFUERA", "ABAJO", "ADENTRO"],
      guides: [
        { type: "arrow", d: "M118 46 Q104 62 118 78" },
        { type: "arrow", d: "M202 46 Q216 62 202 78" }
      ],
      frames: [
        P(160, 96, -90, 0, -90, 86, 90, { tu: -90, ua2: 180, fa2: -90, th2: 94, sh2: 90, ft1: 12, ft2: 168, g: 90 }),
        P(160, 96, -90, 0, 0, 86, 90, { tu: -90, ua2: 180, fa2: 180, th2: 94, sh2: 90, ft1: 12, ft2: 168, g: 90 }),
        P(160, 96, -90, 0, 90, 86, 90, { tu: -90, ua2: 180, fa2: 90, th2: 94, sh2: 90, ft1: 12, ft2: 168, g: 90 }),
        P(160, 96, -90, 0, 168, 86, 90, { tu: -90, ua2: 180, fa2: 12, th2: 94, sh2: 90, ft1: 12, ft2: 168, g: 90 })
      ]
    },
    scap_pull: {
      env: "bar", dur: 2000, dir: 1,
      anchor: { part: "wr1", x: 160, y: 34 },
      active: ["sh"], muscles: ["lats", "back"],
      cue: "BRAZOS RECTOS · MUEVE SOLO OMÓPLATOS",
      phases: ["SOLTAR HOMBROS", "BAJAR ESCÁPULAS"],
      guides: [{ type: "arrow", d: "M128 96 L128 74" }],
      frames: [
        P(160, 126, -90, -90, -90, 90, 92, { tu: -90, ft1: 92, ft2: 92, g: 0 }),
        P(160, 114, -90, -90, -90, 90, 92, { tu: -86, ft1: 92, ft2: 92, g: 0 })
      ]
    },
    scap_push: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 194, y: 154 },
      active: ["sh"], muscles: ["chest", "delts", "back"],
      cue: "CODOS BLOQUEADOS · HUNDE Y EMPUJA ESCÁPULAS",
      phases: ["RETRACCIÓN (JUNTA OMÓPLATOS)", "PROTRACCIÓN (EMPUJA PISO)"],
      guides: [{ type: "arrow", d: "M172 114 L172 92" }],
      frames: [
        P(156, 122, -16, 86, 86, 152, 154, { tu: -8, nk: -12, hd1: 0, hd2: 0, ft1: 90, ft2: 90, g: 64 }),
        P(156, 122, -14, 92, 92, 152, 154, { tu: -30, nk: -10, hd1: 0, hd2: 0, ft1: 90, ft2: 90, g: 72 })
      ]
    },
    /* 4 apoyos calibrados: wr1=(186,154) => sh=(186,114), kn1 y an1 sobre y=151 */
    cat_camel: {
      env: "floor", dur: 2600, dir: 1,
      anchor: { part: "wr1", x: 186, y: 154 },
      active: ["sh", "hip"], muscles: ["back", "core"],
      cue: "4 APOYOS · REDONDEA (GATO) Y ARQUEA (CAMELLO)",
      phases: ["GATO (REDONDEAR ARRIBA)", "CAMELLO (ARQUEAR ABAJO)"],
      guides: [{ type: "arrow", d: "M168 92 L168 122" }],
      frames: [
        P(152, 126, -45, 90, 90, 88, 180, { tu: 2, nk: 22, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: 112 }),
        P(152, 126, 6, 90, 90, 88, 180, { tu: -44, nk: -22, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: -12 })
      ]
    },
    wrist_rocks: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 186, y: 154 },
      active: ["wr"], muscles: ["forearms"],
      cue: "RODILLAS EN PISO · HOMBROS PASAN MUÑECAS",
      phases: ["PESO ATRÁS", "INCLINAR SOBRE MUÑECAS"],
      guides: [{ type: "arrow", d: "M170 92 L206 92" }],
      frames: [
        P(140, 127, -18, 72, 72, 68, 180, { tu: -18, nk: -12, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: 52 }),
        P(164, 127, -18, 108, 108, 112, 180, { tu: -18, nk: -12, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: 64 })
      ]
    },
    wrist_reverse: {
      env: "floor", dur: 2600, dir: 1,
      anchor: { part: "wr1", x: 186, y: 154 },
      active: ["wr"], muscles: ["forearms"],
      cue: "DEDOS HACIA RODILLAS · LLEVA CADERA ATRÁS",
      phases: ["NEUTRO", "ESTIRAR ANTEBRAZO (25s)"],
      guides: [{ type: "arrow", d: "M154 112 L124 112" }],
      frames: [
        P(150, 127, -18, 86, 86, 86, 180, { tu: -18, nk: -12, hd1: 180, hd2: 180, ft1: 180, ft2: 180, g: 58 }),
        P(132, 128, -18, 66, 66, 60, 180, { tu: -18, nk: -10, hd1: 180, hd2: 180, ft1: 180, ft2: 180, g: 48 })
      ]
    },
    wrist_palmlifts: {
      env: "floor", dur: 1900, dir: 1,
      anchor: { part: "hd1", x: 194, y: 154 },
      active: ["wr"], muscles: ["forearms"],
      cue: "CODOS RECTOS · DESPEGA EL TALÓN DE LA PALMA",
      phases: ["PALMA PLANA", "SUBIR TALÓN (DEDOS FIJOS)"],
      guides: [{ type: "arrow", d: "M182 146 L182 128" }],
      frames: [
        P(152, 127, -19, 90, 90, 90, 180, { tu: -19, nk: -12, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: 60 }),
        P(152, 125, -24, 90, 90, 90, 180, { tu: -24, nk: -14, hd1: 58, hd2: 58, ft1: 180, ft2: 180, g: 62 })
      ]
    },
    wrist_dorsal: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 184, y: 154 },
      active: ["wr"], muscles: ["forearms"],
      cue: "DORSO DE LA MANO SUAVE · SIN DOLOR",
      phases: ["APOYO SUAVE DORSO", "CERRAR PUÑOS SUAVE"],
      guides: [{ type: "arrow", d: "M162 104 L182 104" }],
      frames: [
        P(146, 127, -18, 82, 82, 82, 180, { tu: -18, nk: -12, hd1: 180, hd2: 180, ft1: 180, ft2: 180, g: 58 }),
        P(152, 127, -18, 92, 92, 92, 180, { tu: -18, nk: -12, hd1: 146, hd2: 146, ft1: 180, ft2: 180, g: 62 })
      ]
    },
    mob_ankle: {
      env: "wall", dur: 2200, dir: 1,
      anchor: { part: "an1", x: 196, y: 150 },
      active: ["kn", "an"], muscles: ["calves"],
      cue: "RODILLA A PARED · TALÓN PEGADO AL PISO",
      phases: ["INICIO", "EMPUJAR RODILLA"],
      guides: [{ type: "arrow", d: "M186 116 L216 116" }],
      frames: [
        P(168, 118, -86, 10, 6, 20, 92, { tu: -86, ft1: 0, th2: 108, sh2: 178, ft2: 90, g: 0 }),
        P(182, 120, -82, 4, 0, 14, 72, { tu: -82, ft1: 0, th2: 118, sh2: 178, ft2: 90, g: 0 })
      ]
    },
    mob_hip9090: {
      env: "floor", view: "front", dur: 2600,
      anchor: { part: "hip", x: 160, y: 144 },
      active: ["hip", "kn"], muscles: ["glutes", "quads"],
      cue: "ROTA AMBAS RODILLAS DE LADO A LADO SIN MANOS",
      phases: ["90/90 DERECHA", "90/90 IZQUIERDA"],
      guides: [{ type: "arrow", d: "M126 112 Q160 96 194 112" }],
      frames: [
        P(160, 144, -90, 58, 80, 18, 102, { tu: -90, ua2: 122, fa2: 100, th2: 12, sh2: 94, ft1: 16, ft2: 12, g: 90 }),
        P(160, 144, -90, 58, 80, 168, 86, { tu: -90, ua2: 122, fa2: 100, th2: 162, sh2: 78, ft1: 168, ft2: 164, g: 90 })
      ]
    },

    /* ================= TIRÓN, CORE & ANTEBRAZOS ================= */
    australian_row: {
      env: "lowbar", dur: 2200, dir: 1,
      anchor: { part: "wr1", x: 160, y: 88 },
      active: ["sh", "el"], muscles: ["lats", "back", "biceps"],
      cue: "CUERPO EN TABLA · PECHO A LA BARRA",
      phases: ["EXTENSIÓN", "PECHO A BARRA (1s)"],
      guides: [{ type: "arrow", d: "M184 126 L168 100" }],
      frames: [
        P(176, 140, -148, -86, -86, 30, 30, { tu: -146, ft1: -55, ft2: -55, g: -60 }),
        P(172, 124, -140, 132, -92, 36, 36, { tu: -136, ft1: -50, ft2: -50, g: -55 })
      ]
    },
    hanging_knee: {
      env: "bar", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 160, y: 34 },
      active: ["hip", "sh"], muscles: ["core", "forearms"],
      cue: "ENROLLA PELVIS ARRIBA · CERO PÉNDULO",
      phases: ["COLGADO FIRME", "RODILLAS AL PECHO"],
      guides: [{ type: "arrow", d: "M192 146 Q204 120 184 102" }],
      frames: [
        P(160, 122, -90, -90, -90, 90, 92, { tu: -90, ft1: 92, ft2: 92, g: 0 }),
        P(160, 120, -104, -90, -90, -32, 80, { tu: -88, ft1: 112, th2: -28, sh2: 84, ft2: 116, g: 14 })
      ]
    },
    long_plank: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 214, y: 152 },
      active: ["sh", "hip"], muscles: ["core", "glutes", "delts"],
      cue: "CODOS ADELANTADOS · GLÚTEOS DUROS",
      phases: ["PLANCHA LARGA", "RETROVERSIÓN PÉLVICA"],
      guides: [{ type: "line", x1: 86, y1: 140, x2: 196, y2: 122 }],
      frames: [
        P(136, 134, -10, 44, 0, 168, 168, { tu: -12, hd1: 0, hd2: 0, ft1: 90, ft2: 90, g: 76 }),
        P(136, 132, -14, 42, 0, 168, 168, { tu: -10, hd1: 0, hd2: 0, ft1: 90, ft2: 90, g: 76 })
      ]
    },
    wrist_curl: {
      env: "chair", dur: 1800, dir: 1,
      anchor: { part: "hip", x: 132, y: 110 },
      active: ["wr"], muscles: ["forearms"],
      cue: "PALMA ARRIBA · RODA HASTA DEDOS",
      phases: ["EXTENSIÓN DEDOS", "FLEXIÓN ARRIBA"],
      guides: [{ type: "arrow", d: "M190 120 Q196 106 186 96" }],
      frames: [
        P(132, 110, -80, 74, 6, 4, 92, { tu: -76, hd1: 42, hd2: 42, ft1: 0, ft2: 0, g: 34 }),
        P(132, 110, -80, 74, 4, 4, 92, { tu: -76, hd1: -44, hd2: -44, ft1: 0, ft2: 0, g: 34 })
      ]
    },
    wrist_rev_curl: {
      env: "chair", dur: 1800, dir: 1,
      anchor: { part: "hip", x: 132, y: 110 },
      active: ["wr"], muscles: ["forearms"],
      cue: "PALMA ABAJO · NUDILLOS AL TECHO",
      phases: ["BAJADA LENTA", "ELEVAR NUDILLOS"],
      guides: [{ type: "arrow", d: "M190 120 Q196 106 186 96" }],
      frames: [
        P(132, 110, -80, 74, 6, 4, 92, { tu: -76, hd1: 44, hd2: 44, ft1: 0, ft2: 0, g: 34 }),
        P(132, 110, -80, 74, 4, 4, 92, { tu: -76, hd1: -36, hd2: -36, ft1: 0, ft2: 0, g: 34 })
      ]
    },
    hammer_curl: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "an1", x: 156, y: 150 },
      active: ["el", "wr"], muscles: ["forearms", "biceps"],
      cue: "PULGARES ARRIBA · CODOS FIJOS",
      phases: ["EXTENSIÓN", "FLEXIÓN MARTILLO"],
      guides: [{ type: "arrow", d: "M176 92 Q188 74 176 58" }],
      frames: [
        P(156, 96, -90, 90, 84, 90, 90, { tu: -90, ft1: 0, ft2: 0, g: 0 }),
        P(156, 96, -90, 88, -44, 90, 90, { tu: -90, ft1: 0, ft2: 0, g: 0 })
      ]
    },
    dead_hang: {
      env: "bar", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 160, y: 34 },
      active: ["wr", "sh"], muscles: ["forearms", "lats"],
      cue: "PULGAR CERRADO · RESPIRA TRANQUILO",
      phases: ["CUELGUE ACTIVO", "AGARRE FIRME"],
      frames: [
        P(160, 124, -90, -90, -90, 90, 92, { tu: -90, ft1: 92, ft2: 92, g: 0 }),
        P(160, 121, -90, -90, -90, 90, 92, { tu: -90, ft1: 92, ft2: 92, g: 0 })
      ]
    },

    /* ================= EMPUJE (PECHO & HOMBROS) ================= */
    deficit_pushup: {
      env: "blocks", dur: 2800, dir: 1,
      anchor: { part: "wr1", x: 192, y: 138 },
      active: ["sh", "el"], muscles: ["chest", "triceps", "delts"],
      cue: "PECHO MÁS ABAJO QUE LAS MANOS · PAUSA 1s",
      phases: ["ARRIBA HOLLOW", "DÉFICIT PROFUNDO (1s)"],
      guides: [
        { type: "line", x1: 162, y1: 138, x2: 222, y2: 138 },
        { type: "arrow", d: "M154 96 L154 128" }
      ],
      frames: [
        P(152, 112, -24, 90, 90, 146, 148, { tu: -22, hd1: 0, hd2: 0, ft1: 90, ft2: 90, g: 58 }),
        P(158, 138, -6, -138, 88, 162, 164, { tu: -4, hd1: 0, hd2: 0, ft1: 90, ft2: 90, g: 72 })
      ]
    },
    pseudo_pushup: {
      env: "floor", dur: 2600, dir: 1,
      anchor: { part: "wr1", x: 176, y: 154 },
      active: ["sh", "wr", "el"], muscles: ["chest", "delts", "core"],
      cue: "MANOS ATRÁS · HOMBROS MUY ADELANTADOS",
      phases: ["INCLINACIÓN ADELANTE", "BAJADA SIN ECHARSE ATRÁS"],
      guides: [{ type: "arrow", d: "M186 92 L214 92" }],
      frames: [
        P(144, 120, -18, 108, 108, 148, 150, { tu: -14, hd1: 180, hd2: 180, ft1: 90, ft2: 90, g: 58 }),
        P(150, 140, -6, -142, 106, 162, 164, { tu: -4, hd1: 180, hd2: 180, ft1: 90, ft2: 90, g: 68 })
      ]
    },
    dips_neg: {
      env: "dipbars", dur: 3000, dir: 1,
      anchor: { part: "wr1", x: 160, y: 88 },
      active: ["sh", "el"], muscles: ["chest", "triceps", "delts"],
      cue: "TORSO INCLINADO · BAJADA LENTA 4-5s",
      phases: ["ARRIBA BLOQUEADO", "BAJADA CONTROLADA 4s"],
      guides: [{ type: "arrow", d: "M196 52 L196 86" }],
      frames: [
        P(156, 84, -80, 90, 90, 96, 106, { tu: -76, ft1: 106, ft2: 106, g: 16 }),
        P(150, 112, -64, 154, 88, 106, 118, { tu: -58, ft1: 118, ft2: 118, g: 26 })
      ]
    },
    pike_pushup: {
      env: "floor", dur: 2600, dir: 1,
      anchor: { part: "wr1", x: 186, y: 154 },
      active: ["sh", "el"], muscles: ["delts", "triceps"],
      cue: "CORONILLA ADELANTE FORMANDO TRIÁNGULO",
      phases: ["V INVERTIDA", "BAJAR EN TRIÁNGULO"],
      guides: [{ type: "arrow", d: "M194 114 L214 142" }],
      frames: [
        P(144, 82, 52, 74, 74, 122, 124, { tu: 54, hd1: 0, hd2: 0, ft1: 60, ft2: 60, g: 92 }),
        P(150, 98, 56, -142, 86, 116, 120, { tu: 58, hd1: 0, hd2: 0, ft1: 60, ft2: 60, g: 92 })
      ]
    },

    /* ================= GIMNASIO PIERNA & CORE ================= */
    bulgarian_squat: {
      env: "bulgarian_bench", dur: 2600, dir: 1,
      anchor: { part: "an1", x: 182, y: 150 },
      active: ["hip", "kn"], muscles: ["quads", "glutes"],
      cue: "BAJADA 3s · TALÓN DELANTERO FIRME",
      phases: ["ARRIBA", "BAJADA PROFUNDA"],
      guides: [{ type: "arrow", d: "M154 74 L154 110" }],
      frames: [
        P(154, 94, -84, 92, 92, 72, 88, { tu: -84, ft1: 0, th2: 122, sh2: 154, ft2: 154, g: 0 }),
        P(154, 122, -74, 92, 92, 12, 84, { tu: -74, ft1: 0, th2: 112, sh2: 174, ft2: 174, g: 8 })
      ]
    },
    leg_press: {
      env: "legpress", dur: 2600, dir: 1,
      anchor: { part: "hip", x: 136, y: 128 },
      active: ["hip", "kn"], muscles: ["quads", "glutes"],
      cue: "LUMBAR PEGADA · NO BLOQUEAR RODILLAS",
      phases: ["EMPUJE CONTROLADO", "BAJADA PROFUNDA"],
      guides: [{ type: "arrow", d: "M176 92 L202 68" }],
      frames: [
        P(136, 128, -144, 18, 6, -34, -44, { tu: -144, ft1: -124, th2: -30, sh2: -40, ft2: -120, g: -35 }),
        P(136, 128, -144, 18, 6, -84, 20, { tu: -144, ft1: -65, th2: -78, sh2: 24, ft2: -60, g: -35 })
      ]
    },
    leg_ext: {
      env: "machine", dur: 2400, dir: 1,
      anchor: { part: "hip", x: 134, y: 114 },
      active: ["kn"], muscles: ["quads"],
      cue: "PAUSA 1s ARRIBA APRETANDO CUÁDRICEPS",
      phases: ["FLEXIÓN", "EXTENSIÓN (PAUSA 1s)"],
      guides: [{ type: "arrow", d: "M186 142 Q204 134 208 112" }],
      frames: [
        P(134, 114, -94, 82, 16, 0, 88, { tu: -94, ft1: 0, th2: 4, sh2: 92, ft2: 4, g: 0 }),
        P(134, 114, -94, 82, 16, 0, -4, { tu: -94, ft1: -88, th2: 4, sh2: 0, ft2: -84, g: 0 })
      ]
    },
    leg_curl: {
      env: "machine", dur: 2400, dir: 1,
      anchor: { part: "hip", x: 134, y: 114 },
      active: ["kn"], muscles: ["hams"],
      cue: "EXCÉNTRICA LENTA 3s · CADERA PEGADA",
      phases: ["EXTENDIDO", "FLEXIÓN FEMORAL"],
      guides: [{ type: "arrow", d: "M202 128 Q192 146 168 148" }],
      frames: [
        P(134, 114, -92, 78, 12, 0, 12, { tu: -92, ft1: -72, th2: 4, sh2: 16, ft2: -68, g: 0 }),
        P(134, 114, -92, 78, 12, 0, 108, { tu: -92, ft1: 24, th2: 4, sh2: 112, ft2: 28, g: 0 })
      ]
    },
    abductor: {
      env: "chair", view: "front", dur: 2000,
      anchor: { part: "hip", x: 160, y: 108 },
      active: ["hip"], muscles: ["glutes", "quads"],
      cue: "SUPERSERIE · CONTROLADO SIN REBOTE",
      phases: ["ADUCTORES (CERRAR)", "ABDUCTORES (ABRIR)"],
      guides: [{ type: "arrow", d: "M128 128 L104 128" }, { type: "arrow", d: "M192 128 L216 128" }],
      frames: [
        P(160, 108, -90, 74, 86, 84, 90, { tu: -90, ua2: 106, fa2: 94, th2: 96, sh2: 90, ft1: 10, ft2: 170, g: 90 }),
        P(160, 108, -90, 74, 86, 42, 86, { tu: -90, ua2: 106, fa2: 94, th2: 138, sh2: 94, ft1: 20, ft2: 160, g: 90 })
      ]
    },
    calf_raise: {
      env: "step", dur: 2600, dir: 1,
      anchor: { part: "an1", x: 158, y: 134 },
      active: ["an"], muscles: ["calves"],
      cue: "PAUSA 2s ABAJO ESTIRANDO · CERO REBOTE",
      phases: ["ESTIRAR ABAJO (2s)", "MÁXIMA PUNTA ARRIBA"],
      guides: [{ type: "arrow", d: "M192 126 L192 96" }],
      frames: [
        P(160, 84, -90, 92, 92, 90, 90, { tu: -90, ft1: -22, ft2: -22, g: 0 }),
        P(160, 72, -90, 92, 92, 90, 90, { tu: -90, ft1: 52, ft2: 52, g: 0 })
      ]
    },
    reverse_plank: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "wr1", x: 112, y: 154 },
      active: ["hip", "sh"], muscles: ["glutes", "hams", "back"],
      cue: "GLÚTEOS APRETADOS · CADERA ARRIBA",
      phases: ["LÍNEA RECTA", "ABRIR PECHO"],
      guides: [
        { type: "line", x1: 110, y1: 108, x2: 214, y2: 150 },
        { type: "arrow", d: "M156 144 L156 118" }
      ],
      frames: [
        P(156, 128, -162, 88, 88, 22, 22, { tu: -160, hd1: 0, hd2: 0, ft1: 22, ft2: 22, g: -55 }),
        P(156, 124, -158, 90, 90, 26, 26, { tu: -156, hd1: 0, hd2: 0, ft1: 26, ft2: 26, g: -55 })
      ]
    },
    hollow_hold: {
      env: "floor", dur: 2400, dir: 1,
      anchor: { part: "hip", x: 154, y: 148 },
      active: ["hip", "sh"], muscles: ["core", "quads"],
      cue: "ESPALDA BAJA 100% APLASTADA AL PISO",
      phases: ["LUMBAR PEGADA", "TENSIÓN TOTAL"],
      guides: [{ type: "arrow", d: "M154 128 L154 146" }],
      frames: [
        P(154, 148, -174, -152, -156, -18, -18, { tu: -154, nk: -136, ft1: -18, th2: -15, sh2: -15, ft2: -15, g: -65 }),
        P(154, 148, -172, -148, -152, -22, -22, { tu: -150, nk: -132, ft1: -22, th2: -19, sh2: -19, ft2: -19, g: -65 })
      ]
    },

    /* ================= NATACIÓN (CROL & MARIPOSA) ================= */
    swim_crol: {
      env: "water", dur: 1850, dir: 1, loopMode: "seq",
      active: ["sh", "el", "hip"], muscles: ["lats", "delts", "core"],
      cue: "MIRA AL FONDO · EXHALA BURBUJAS CONTINUO",
      phases: ["ENTRADA Y AGARRE", "EMPUJE AL MUSLO", "RECOBRO CODO ALTO", "DESLIZAMIENTO"],
      guides: [{ type: "arrow", d: "M212 106 Q180 124 146 106" }],
      frames: [
        P(144, 92, -4, 4, 8, 174, 168, { tu: -4, ft1: 168, ua2: 162, fa2: 158, th2: 188, sh2: 194, ft2: 194, g: 90 }),
        P(144, 92, -4, 82, 116, 186, 194, { tu: -4, ft1: 194, ua2: -135, fa2: -74, th2: 172, sh2: 166, ft2: 166, g: 90 }),
        P(144, 92, -4, 166, 160, 174, 168, { tu: -4, ft1: 168, ua2: 2, fa2: 6, th2: 188, sh2: 194, ft2: 194, g: 90 }),
        P(144, 92, -4, -125, -62, 186, 194, { tu: -4, ft1: 194, ua2: 88, fa2: 118, th2: 172, sh2: 166, ft2: 166, g: 90 })
      ]
    },
    swim_arrow: {
      env: "water", dur: 1050, dir: 1,
      active: ["hip", "an"], muscles: ["core", "quads", "glutes"],
      cue: "FLECHA RECTA · PATADA DESDE CADERA",
      phases: ["PATADA ARRIBA", "PATADA ABAJO"],
      guides: [{ type: "line", x1: 76, y1: 96, x2: 244, y2: 96 }],
      frames: [
        P(144, 96, 0, -2, -2, 172, 166, { tu: 0, ft1: 166, ua2: 2, fa2: 2, th2: 188, sh2: 194, ft2: 194, g: 90 }),
        P(144, 96, 0, -2, -2, 188, 194, { tu: 0, ft1: 194, ua2: 2, fa2: 2, th2: 172, sh2: 166, ft2: 166, g: 90 })
      ]
    },
    swim_side: {
      env: "water", dur: 1850, dir: 1,
      active: ["sh", "hip"], muscles: ["core", "lats"],
      cue: "CUERPO ROTADO 45° · GIRA CARA SIN LEVANTAR",
      phases: ["MIRADA AL FONDO", "GIRO LATERAL RESPIRAR"],
      frames: [
        P(144, 94, 0, 2, 2, 174, 170, { tu: 0, ft1: 170, ua2: 178, fa2: 178, th2: 186, sh2: 190, ft2: 190, g: 90 }),
        P(144, 94, 0, 2, 2, 186, 190, { tu: 0, ft1: 190, ua2: 178, fa2: 178, th2: 174, sh2: 170, ft2: 170, g: -75 })
      ]
    },
    swim_catchup: {
      env: "water", dur: 2200, dir: 1, loopMode: "seq",
      active: ["sh", "el"], muscles: ["lats", "delts"],
      cue: "MANO ESPERA ADELANTE HASTA TOCAR",
      phases: ["ESPERA LARGA", "JALÓN COMPLETO", "TOQUE ADELANTE"],
      frames: [
        P(144, 92, -2, 2, 2, 176, 172, { tu: -2, ft1: 172, ua2: 4, fa2: 4, th2: 184, sh2: 188, ft2: 188, g: 90 }),
        P(144, 92, -2, 96, 126, 184, 188, { tu: -2, ft1: 188, ua2: 2, fa2: 2, th2: 176, sh2: 172, ft2: 172, g: 90 }),
        P(144, 92, -2, -110, -45, 176, 172, { tu: -2, ft1: 172, ua2: 2, fa2: 2, th2: 184, sh2: 188, ft2: 188, g: 90 })
      ]
    },
    swim_fists: {
      env: "water", dur: 1800, dir: 1,
      active: ["el", "wr"], muscles: ["lats", "forearms"],
      cue: "PUÑOS CERRADOS · EMPUJA CON ANTEBRAZO",
      phases: ["CODO ALTO", "EMPUJE ANTEBRAZO"],
      frames: [
        P(144, 92, -4, 32, 94, 174, 168, { tu: -4, ft1: 168, ua2: 165, fa2: 162, th2: 186, sh2: 192, ft2: 192, g: 90 }),
        P(144, 92, -4, 122, 146, 186, 192, { tu: -4, ft1: 192, ua2: 10, fa2: 22, th2: 174, sh2: 168, ft2: 168, g: 90 })
      ]
    },
    swim_dolphin: {
      env: "water", dur: 1350, dir: 1,
      active: ["sh", "hip"], muscles: ["core", "glutes", "back"],
      cue: "LA OLA NACE EN EL PECHO · PIES JUNTOS",
      phases: ["HUNDIR PECHO (CADERA SUBE)", "ELEVAR PECHO (LATIGAZO)"],
      guides: [{ type: "arrow", d: "M186 112 Q144 92 92 112" }],
      frames: [
        P(144, 88, 12, 14, 10, 162, 180, { tu: 22, nk: 18, ft1: 184, ua2: 14, fa2: 10, th2: 164, sh2: 182, ft2: 186, g: 96 }),
        P(144, 104, -14, -10, -4, 198, 174, { tu: -22, nk: -12, ft1: 170, ua2: -10, fa2: -4, th2: 196, sh2: 172, ft2: 168, g: 76 })
      ]
    },
    swim_fly_one: {
      env: "water", dur: 2000, dir: 1, loopMode: "seq",
      active: ["sh", "hip"], muscles: ["lats", "core", "delts"],
      cue: "1 BRAZO · 2 PATADAS POR BRAZADA",
      phases: ["ENTRADA + PATADA 1", "EMPUJE + PATADA 2", "RECOBRO"],
      frames: [
        P(144, 90, 10, 8, 10, 166, 180, { tu: 18, ft1: 182, ua2: 2, fa2: 2, th2: 168, sh2: 182, ft2: 184, g: 90 }),
        P(144, 100, -12, 138, 152, 196, 174, { tu: -20, nk: -22, ft1: 170, ua2: 2, fa2: 2, th2: 194, sh2: 172, ft2: 168, g: 12 }),
        P(144, 94, 4, -120, -55, 176, 184, { tu: 8, ft1: 186, ua2: 2, fa2: 2, th2: 178, sh2: 186, ft2: 188, g: 85 })
      ]
    },
    swim_fly: {
      env: "water", dur: 2000, dir: 1, loopMode: "seq",
      active: ["sh", "hip"], muscles: ["lats", "chest", "core", "delts"],
      cue: "CABEZA ENTRA ANTES QUE LAS MANOS",
      phases: ["ENTRADA + PATADA 1", "RESPIRA Y EMPUJA + PATADA 2", "VUELO (CABEZA BAJA)"],
      guides: [{ type: "arrow", d: "M204 70 Q168 48 134 72" }],
      frames: [
        P(144, 88, 12, 10, 12, 162, 180, { tu: 22, nk: 20, ft1: 184, ua2: 14, fa2: 16, th2: 164, sh2: 182, ft2: 186, g: 96 }),
        P(144, 102, -14, 146, 162, 198, 174, { tu: -24, nk: -28, ft1: 170, ua2: 140, fa2: 156, th2: 196, sh2: 172, ft2: 168, g: -8 }),
        P(144, 94, 6, -110, -44, 172, 182, { tu: 14, nk: 18, ft1: 184, ua2: -104, fa2: -38, th2: 174, sh2: 184, ft2: 186, g: 92 })
      ]
    },

    /* ================= ACROBACIAS & HUMAN FLAG ================= */
    bridge_hold: {
      env: "floor", dur: 2400, dir: -1,
      anchor: { part: "wr1", x: 118, y: 154 },
      active: ["sh", "hip"], muscles: ["back", "glutes", "delts"],
      cue: "EMPUJA EL PECHO ATRÁS ABRIENDO AXILAS",
      phases: ["ARCO DE PUENTE", "EMPUJE TORÁCICO"],
      guides: [{ type: "arrow", d: "M144 92 L110 92" }],
      frames: [
        P(168, 102, -164, 100, 92, 54, 96, { tu: 146, nk: 118, hd1: 0, hd2: 0, ft1: 0, ft2: 0, g: 168 }),
        P(164, 98, -162, 92, 90, 50, 94, { tu: 140, nk: 114, hd1: 0, hd2: 0, ft1: 0, ft2: 0, g: 172 })
      ]
    },
    cartwheel: {
      env: "floor", view: "front", dur: 2100, loopMode: "seq",
      anchor: { part: "floor", y: 154 },
      active: ["sh", "hip"], muscles: ["delts", "core", "quads"],
      cue: "PIERNAS RECTAS · PASA POR LA VERTICAL",
      phases: ["ENTRADA", "VERTICAL EN V", "ATERRIZAJE"],
      guides: [{ type: "arrow", d: "M108 58 Q160 22 212 58" }],
      frames: [
        P(108, 100, -35, 34, 34, 124, 128, { tu: -35, ua2: -45, fa2: -45, th2: 150, sh2: 154, ft1: 128, ft2: 154, g: 30 }),
        P(160, 66, 90, 90, 90, -124, -124, { tu: 90, ua2: 90, fa2: 90, th2: -56, sh2: -56, ft1: -124, ft2: -56, g: 90 }),
        P(212, 100, -138, -145, -145, 58, 62, { tu: -138, ua2: 145, fa2: 145, th2: 96, sh2: 96, ft1: 62, ft2: 96, g: 180 })
      ]
    },
    macaco: {
      env: "floor", dur: 2400, dir: 1, loopMode: "seq",
      anchor: { part: "floor", y: 154 },
      active: ["sh", "hip"], muscles: ["delts", "core", "quads"],
      cue: "MIRA TU MANO DE APOYO · EN CÉSPED",
      phases: ["CUCLILLAS + 1 MANO", "ARCO ATRÁS", "CAÍDA SUAVE"],
      guides: [{ type: "arrow", d: "M130 98 Q168 42 208 98" }],
      frames: [
        P(132, 128, -58, 138, 122, 18, 118, { tu: -48, hd1: 180, ua2: -32, fa2: -18, ft1: 0, ft2: 0, g: 152 }),
        P(166, 84, 146, 90, 90, -48, -32, { tu: 118, hd1: 180, ua2: -120, fa2: -110, th2: -72, sh2: -54, ft1: -32, ft2: -54, g: 108 }),
        P(204, 122, -75, 45, 50, 48, 108, { tu: -72, th2: 72, sh2: 116, ft1: 180, ft2: 180, g: 180 })
      ]
    },
    tuck_jump: {
      env: "floor", dur: 1550, dir: 1, loopMode: "seq",
      active: ["hip", "kn"], muscles: ["quads", "glutes", "calves", "core"],
      cue: "RODILLAS AL PECHO · NO AGACHES TORSO",
      phases: ["IMPULSO", "TUCK MÁXIMO EN AIRE", "AMORTIGUAR"],
      guides: [{ type: "arrow", d: "M196 126 L196 64" }],
      frames: [
        P(160, 112, -74, 126, 118, 52, 116, { tu: -72, ft1: 0, ft2: 0, g: 0 }),
        P(160, 60, -88, -38, 18, -30, 108, { tu: -88, th2: -24, sh2: 112, ft1: 118, ft2: 122, g: 0 }),
        P(160, 108, -78, 65, 45, 62, 112, { tu: -76, ft1: 0, ft2: 0, g: 0 })
      ]
    },
    side_plank: {
      env: "floor", view: "front", dur: 2200,
      anchor: { part: "floor", y: 154 },
      active: ["sh", "hip"], muscles: ["core", "delts", "glutes"],
      cue: "CADERA ALTA · LÍNEA LATERAL RECTA",
      phases: ["PLANCHA LATERAL", "CADERA FIRME"],
      guides: [
        { type: "line", x1: 114, y1: 110, x2: 214, y2: 150 },
        { type: "arrow", d: "M158 144 L158 118" }
      ],
      frames: [
        P(158, 126, -162, 86, 14, 18, 18, { tu: -162, ua2: -90, fa2: -90, th2: 22, sh2: 22, ft1: -72, ft2: -72, g: 0 }),
        P(158, 121, -158, 88, 14, 22, 22, { tu: -158, ua2: -90, fa2: -90, th2: 26, sh2: 26, ft1: -68, ft2: -68, g: 0 })
      ]
    },
    flag_vert: {
      env: "pole", view: "front", dur: 2400,
      anchor: { part: "wr2", x: 116, y: 112 },
      active: ["sh", "hip"], muscles: ["delts", "lats", "core"],
      cue: "ARRIBA JALA · ABAJO EMPUJA (RECTOS)",
      phases: ["AGARRE EN POSTE", "DESPEGUE VERTICAL"],
      guides: [{ type: "arrow", d: "M186 124 L208 98" }],
      frames: [
        P(160, 106, -104, -152, -152, 84, 88, { tu: -104, ua2: 164, fa2: 164, th2: 90, sh2: 92, ft1: 88, ft2: 92, g: 180 }),
        P(170, 92, -124, -164, -164, 60, 66, { tu: -124, ua2: 174, fa2: 174, th2: 68, sh2: 72, ft1: 66, ft2: 72, g: 180 })
      ]
    },

    /* ================= FLEXIBILIDAD ================= */
    flex_chest: {
      env: "doorframe", dur: 2600, dir: 1,
      anchor: { part: "an1", x: 158, y: 150 },
      active: ["sh"], muscles: ["chest", "delts"],
      cue: "45s/LADO · EXHALA Y GIRA SUAVE",
      phases: ["APOYO EN MARCO", "ABRIR PECTORAL"],
      guides: [{ type: "arrow", d: "M172 62 L194 62" }],
      frames: [
        P(158, 96, -90, -10, -88, 84, 90, { tu: -90, ua2: 96, fa2: 96, ft1: 0, ft2: 0, g: 0 }),
        P(164, 96, -86, -18, -94, 80, 90, { tu: -84, ua2: 100, fa2: 100, ft1: 0, ft2: 0, g: 0 })
      ]
    },
    /* Calibrado: kn1 en (122,151) y manos deslizándose en el suelo */
    flex_puppy: {
      env: "floor", dur: 2800, dir: 1,
      anchor: { part: "kn1", x: 124, y: 151 },
      active: ["sh"], muscles: ["lats", "delts", "chest"],
      cue: "60s · HUNDE PECHO Y AXILAS AL SUELO",
      phases: ["CADERA SOBRE RODILLAS", "HUNDIR PECHO"],
      guides: [{ type: "arrow", d: "M162 114 L162 142" }],
      frames: [
        P(124, 126, 16, 18, 16, 90, 180, { tu: 22, nk: 18, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: 82 }),
        P(124, 126, 26, 10, 8, 90, 180, { tu: 34, nk: 22, hd1: 0, hd2: 0, ft1: 180, ft2: 180, g: 88 })
      ]
    },
    flex_lat: {
      env: "doorframe", dur: 2600, dir: 1,
      anchor: { part: "wr1", x: 196, y: 78 },
      active: ["sh"], muscles: ["lats", "back"],
      cue: "45s · CADERA ATRÁS, TORSO SE HUNDE",
      phases: ["SUJETAR POSTE", "ESTIRAR DORSAL"],
      guides: [{ type: "arrow", d: "M138 106 L112 118" }],
      frames: [
        P(136, 102, -26, -12, -10, 92, 92, { tu: -22, ft1: 0, ft2: 0, g: 75 }),
        P(128, 108, -14, -16, -14, 98, 96, { tu: -8, ft1: 0, ft2: 0, g: 85 })
      ]
    },
    flex_wrist: {
      env: "floor", dur: 2200, dir: 1,
      anchor: { part: "an1", x: 154, y: 150 },
      active: ["wr"], muscles: ["forearms"],
      cue: "30s PALMA ARRIBA + 30s PALMA ABAJO",
      phases: ["ESTIRAR FLEXORES", "ESTIRAR EXTENSORES"],
      frames: [
        P(154, 96, -90, 0, -2, 90, 90, { tu: -90, hd1: 58, ua2: 24, fa2: -24, ft1: 0, ft2: 0, g: 0 }),
        P(154, 96, -90, 0, 2, 90, 90, { tu: -90, hd1: -58, ua2: 26, fa2: -14, ft1: 0, ft2: 0, g: 0 })
      ]
    },
    flex_psoas: {
      env: "floor", dur: 2600, dir: 1,
      anchor: { part: "an1", x: 188, y: 150 },
      active: ["hip"], muscles: ["quads", "glutes"],
      cue: "60s/LADO · APRIETA EL GLÚTEO TRASERO",
      phases: ["ZANCADA BAJA", "CADERA AL FRENTE"],
      guides: [{ type: "arrow", d: "M142 122 L174 122" }],
      frames: [
        P(154, 120, -90, 82, 74, 18, 92, { tu: -90, ft1: 0, th2: 112, sh2: 178, ft2: 178, g: 0 }),
        P(168, 124, -90, 82, 74, 8, 86, { tu: -90, ft1: 0, th2: 126, sh2: 178, ft2: 178, g: 0 })
      ]
    },
    flex_pike: {
      env: "floor", dur: 2800, dir: 1,
      anchor: { part: "hip", x: 126, y: 148 },
      active: ["hip"], muscles: ["hams", "back"],
      cue: "60s · ABDOMEN A MUSLOS (CLAVE L-SIT)",
      phases: ["ESPALDA LARGA", "PLEGADO AL FRENTE"],
      guides: [{ type: "arrow", d: "M154 102 Q178 108 188 130" }],
      frames: [
        P(126, 148, -56, -8, 2, 0, 0, { tu: -52, ft1: -88, th2: 2, sh2: 2, ft2: -86, g: 28 }),
        P(126, 148, -26, 4, 2, 0, 0, { tu: -22, ft1: -88, th2: 2, sh2: 2, ft2: -86, g: 42 })
      ]
    },
    flex_butterfly: {
      env: "floor", view: "front", dur: 2600,
      anchor: { part: "hip", x: 160, y: 144 },
      active: ["hip"], muscles: ["quads", "glutes"],
      cue: "60s · PLANTAS JUNTAS · ESPALDA RECTA",
      phases: ["APERTURA", "CEDER AL EXHALAR"],
      guides: [{ type: "arrow", d: "M118 124 L118 144" }, { type: "arrow", d: "M202 124 L202 144" }],
      frames: [
        P(160, 144, -90, 62, 118, -14, 154, { tu: -90, ua2: 118, fa2: 62, th2: 194, sh2: 26, ft1: 160, ft2: 20, g: 90 }),
        P(160, 144, -90, 62, 118, 4, 170, { tu: -90, ua2: 118, fa2: 62, th2: 176, sh2: 10, ft1: 170, ft2: 10, g: 90 })
      ]
    },
    flex_pancake: {
      env: "floor", view: "front", dur: 2800,
      anchor: { part: "hip", x: 160, y: 144 },
      active: ["hip"], muscles: ["hams", "back"],
      cue: "60s · PIERNAS EN V · PELVIS ADELANTE",
      phases: ["ESPALDA ALTA", "PLEGADO AL CENTRO"],
      guides: [{ type: "arrow", d: "M160 88 L160 122" }],
      frames: [
        P(160, 144, -90, 66, 82, 16, 16, { tu: -82, ua2: 114, fa2: 98, th2: 164, sh2: 164, ft1: -70, ft2: -110, g: 90 }),
        P(160, 144, -90, 74, 88, 12, 12, { tu: -58, ua2: 106, fa2: 92, th2: 168, sh2: 168, ft1: -70, ft2: -110, g: 90 })
      ]
    },
    flex_cobra: {
      env: "floor", dur: 2800, dir: 1,
      anchor: { part: "wr1", x: 186, y: 154 },
      active: ["sh", "hip"], muscles: ["back", "core", "chest"],
      cue: "45s · ABRE PECHO, HOMBROS LEJOS DE OREJAS",
      phases: ["ESFINGE SUAVE", "EXTENSIÓN COBRA"],
      guides: [{ type: "arrow", d: "M192 126 Q204 108 194 92" }],
      frames: [
        P(142, 150, -14, 66, 8, 178, 178, { tu: -28, nk: -20, hd1: 0, hd2: 0, ft1: 178, ft2: 178, g: 0 }),
        P(142, 150, -24, 88, 88, 178, 178, { tu: -56, nk: -44, hd1: 0, hd2: 0, ft1: 178, ft2: 178, g: -16 })
      ]
    }
  };
})();
