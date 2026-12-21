/* =========================================================
   KINETIC v2 — Motor Cinemático de Stickman Animado (SVG)
   ========================================================= */

window.KINETIC_STICKMAN = (function () {
  const DEG = Math.PI / 180;
  const L = {
    torso: 42,
    neck: 9,
    head: 8.5,
    ua: 24,
    fa: 23,
    th: 29,
    sh: 28
  };

  /* Helper para definir una pose compacta:
     hx, hy = cadera | t = ángulo torso (0=der, 90=abajo, -90=arriba, 180=izq)
     ua1, fa1 = brazo delantero | ua2, fa2 = brazo trasero
     th1, sh1 = pierna delantera | th2, sh2 = pierna trasera
     g = ángulo de mirada (opcional) */
  function P(hx, hy, t, ua1, fa1, th1, sh1, opt) {
    const o = opt || {};
    return {
      hx, hy, t,
      ua1, fa1,
      ua2: o.ua2 !== undefined ? o.ua2 : ua1 + 10,
      fa2: o.fa2 !== undefined ? o.fa2 : fa1 + 8,
      th1, sh1,
      th2: o.th2 !== undefined ? o.th2 : th1 + 8,
      sh2: o.sh2 !== undefined ? o.sh2 : sh1 + 6,
      g: o.g !== undefined ? o.g : t + 90
    };
  }

  /* Interpolación lineal y angular por camino más corto */
  function lerp(a, b, k) {
    return a + (b - a) * k;
  }

  function lerpAngle(a, b, k) {
    let d = ((b - a + 540) % 360) - 180;
    return a + d * k;
  }

  function ease(t) {
    return 0.5 - 0.5 * Math.cos(Math.PI * t);
  }

  function interpPose(a, b, k) {
    return {
      hx: lerp(a.hx, b.hx, k),
      hy: lerp(a.hy, b.hy, k),
      t: lerpAngle(a.t, b.t, k),
      ua1: lerpAngle(a.ua1, b.ua1, k),
      fa1: lerpAngle(a.fa1, b.fa1, k),
      ua2: lerpAngle(a.ua2, b.ua2, k),
      fa2: lerpAngle(a.fa2, b.fa2, k),
      th1: lerpAngle(a.th1, b.th1, k),
      sh1: lerpAngle(a.sh1, b.sh1, k),
      th2: lerpAngle(a.th2, b.th2, k),
      sh2: lerpAngle(a.sh2, b.sh2, k),
      g: lerpAngle(a.g, b.g, k)
    };
  }

  function pt(x, y, ang, len) {
    return [x + Math.cos(ang * DEG) * len, y + Math.sin(ang * DEG) * len];
  }

  /* ---------- ENTORNOS / APARATOS ---------- */
  function renderEnv(env, tNorm) {
    const grid = `<g stroke="#1b1c22" stroke-width="1">
      <line x1="0" y1="45" x2="320" y2="45" stroke-dasharray="3 6"/>
      <line x1="0" y1="98" x2="320" y2="98" stroke-dasharray="3 6"/>
      <line x1="160" y1="0" x2="160" y2="180" stroke-dasharray="3 6"/>
    </g>`;

    const floor = `<line x1="20" y1="154" x2="300" y2="154" stroke="#3f3f46" stroke-width="2" stroke-linecap="round"/>`;

    switch (env) {
      case "bar":
        return `${grid}
          <line x1="110" y1="30" x2="210" y2="30" stroke="#71717a" stroke-width="4" stroke-linecap="round"/>
          <line x1="110" y1="30" x2="110" y2="164" stroke="#27272a" stroke-width="2.5"/>
          <line x1="210" y1="30" x2="210" y2="164" stroke="#27272a" stroke-width="2.5"/>
          <circle cx="160" cy="30" r="3" fill="#10b981"/>`;

      case "lowbar":
        return `${grid}${floor}
          <line x1="145" y1="88" x2="175" y2="88" stroke="#71717a" stroke-width="4" stroke-linecap="round"/>
          <line x1="160" y1="88" x2="160" y2="154" stroke="#27272a" stroke-width="3"/>`;

      case "parallettes":
        return `${grid}${floor}
          <path d="M132 154 V134 H188 V154" fill="none" stroke="#71717a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;

      case "blocks":
        return `${grid}${floor}
          <rect x="178" y="138" width="26" height="16" rx="2" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>`;

      case "dipbars":
        return `${grid}${floor}
          <path d="M130 154 V88 H190 V154" fill="none" stroke="#71717a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;

      case "wall":
        return `${grid}${floor}
          <line x1="226" y1="18" x2="226" y2="154" stroke="#52525b" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="232" y1="28" x2="232" y2="148" stroke="#27272a" stroke-width="1.5" stroke-dasharray="4 6"/>`;

      case "bench":
        return `${grid}${floor}
          <rect x="86" y="128" width="144" height="8" rx="3" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>
          <line x1="102" y1="136" x2="102" y2="154" stroke="#52525b" stroke-width="3"/>
          <line x1="214" y1="136" x2="214" y2="154" stroke="#52525b" stroke-width="3"/>`;

      case "chair":
        return `${grid}${floor}
          <rect x="106" y="114" width="52" height="7" rx="2" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>
          <line x1="112" y1="121" x2="112" y2="154" stroke="#52525b" stroke-width="2.5"/>
          <line x1="152" y1="121" x2="152" y2="154" stroke="#52525b" stroke-width="2.5"/>`;

      case "bulgarian_bench":
        return `${grid}${floor}
          <rect x="82" y="122" width="44" height="8" rx="2" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>
          <line x1="90" y1="130" x2="90" y2="154" stroke="#52525b" stroke-width="2.5"/>
          <line x1="118" y1="130" x2="118" y2="154" stroke="#52525b" stroke-width="2.5"/>`;

      case "legpress":
        return `${grid}${floor}
          <line x1="92" y1="146" x2="142" y2="118" stroke="#52525b" stroke-width="5" stroke-linecap="round"/>
          <line x1="184" y1="112" x2="238" y2="62" stroke="#3f3f46" stroke-width="3"/>
          <line x1="192" y1="74" x2="218" y2="104" stroke="#71717a" stroke-width="5" stroke-linecap="round"/>`;

      case "machine":
        return `${grid}${floor}
          <path d="M116 86 V122 H166" fill="none" stroke="#52525b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="138" y1="122" x2="138" y2="154" stroke="#3f3f46" stroke-width="3"/>`;

      case "step":
        return `${grid}${floor}
          <rect x="136" y="138" width="48" height="16" rx="2" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>`;

      case "pole":
        return `${grid}${floor}
          <line x1="116" y1="20" x2="116" y2="154" stroke="#71717a" stroke-width="4.5" stroke-linecap="round"/>`;

      case "doorframe":
        return `${grid}${floor}
          <line x1="196" y1="22" x2="196" y2="154" stroke="#52525b" stroke-width="4" stroke-linecap="round"/>`;

      case "water": {
        const shift = (tNorm * 28) % 28;
        return `${grid}
          <rect x="0" y="76" width="320" height="104" fill="rgba(56,189,248,0.08)"/>
          <path d="M${-28 + shift} 76 Q${-14 + shift} 71 ${0 + shift} 76 T${28 + shift} 76 T${56 + shift} 76 T${84 + shift} 76 T${112 + shift} 76 T${140 + shift} 76 T${168 + shift} 76 T${196 + shift} 76 T${224 + shift} 76 T${252 + shift} 76 T${280 + shift} 76 T${308 + shift} 76 T${336 + shift} 76"
                fill="none" stroke="#38bdf8" stroke-width="2" opacity="0.65"/>
          <line x1="20" y1="158" x2="300" y2="158" stroke="#1e3a5f" stroke-width="2" stroke-dasharray="6 6"/>`;
      }

      default:
        return `${grid}${floor}`;
    }
  }

  /* ---------- BIBLIOTECA COMPLETA DE LOS 77 MOVIMIENTOS ---------- */
  const ANIMS = {
    /* === ESCALERA 1: MUSCLE UP & DOMINADAS === */
    pullup_strict: {
      env: "bar", dur: 2400, active: ["sh", "el"], cue: "CODOS 45° · PECHO A BARRA",
      phases: ["COLGADO ACTIVO", "TIRÓN AL PECHO"],
      frames: [
        P(160, 114, -90, -90, -90, 92, 95, { ua2: -86, fa2: -92, g: 0 }),
        P(160, 74, -84, 52, -78, 95, 100, { ua2: 44, fa2: -84, g: -15 })
      ]
    },
    pullup_explosive: {
      env: "bar", dur: 1700, active: ["sh", "el"], cue: "MÁXIMA VELOCIDAD EN ARCO",
      phases: ["EXTENSIÓN", "EXPLOSIÓN PECHO ALTO"],
      frames: [
        P(160, 114, -92, -88, -90, 88, 92, { g: 0 }),
        P(164, 62, -78, 65, -72, 102, 108, { g: -10 })
      ]
    },
    pullup_high: {
      env: "bar", dur: 1700, active: ["sh", "el"], cue: "BARRA AL ESTERNÓN / OMBLIGO",
      phases: ["INICIO HOLLOW", "TIRÓN ALTO A CADERA"],
      frames: [
        P(156, 114, -94, -84, -88, 82, 86, { g: 0 }),
        P(166, 52, -74, 88, -62, 106, 112, { g: 0 })
      ]
    },
    mu_negative: {
      env: "bar", dur: 3200, active: ["sh", "el", "wr"], cue: "BAJADA LENTA 4 SEG",
      phases: ["ARRIBA EN FONDO", "GIRO DE CODOS (4s)", "COLGADO"],
      loopMode: "seq",
      frames: [
        P(160, 44, -76, 86, 94, 96, 100, { g: 15 }),
        P(158, 66, -68, 128, -58, 102, 108, { g: 20 }),
        P(160, 112, -90, -90, -90, 92, 95, { g: 0 })
      ]
    },
    mu_band: {
      env: "bar", dur: 2400, active: ["sh", "el"], cue: "PECHO RÁPIDO ENCIMA",
      phases: ["SWING SUAVE", "TRANSICIÓN", "BLOQUEO ARRIBA"],
      frames: [
        P(154, 112, -95, -82, -88, 76, 80, { g: 0 }),
        P(162, 60, -64, 118, -54, 100, 106, { g: 20 }),
        P(160, 44, -84, 88, 92, 92, 95, { g: 0 })
      ]
    },
    muscle_up: {
      env: "bar", dur: 2400, active: ["sh", "el", "hip"], cue: "ESTRICTO · AMBOS BRAZOS A LA VEZ",
      phases: ["COLGADO", "EXPLOSIÓN Y GIRO", "EMPUJE FINAL"],
      frames: [
        P(160, 114, -90, -90, -90, 90, 92, { g: 0 }),
        P(162, 58, -62, 122, -55, 96, 100, { g: 15 }),
        P(160, 40, -86, 88, 92, 90, 92, { g: 0 })
      ]
    },

    /* === ESCALERA 2: L-SIT === */
    lsit_support: {
      env: "parallettes", dur: 2200, active: ["sh"], cue: "HOMBROS LEJOS DE OREJAS",
      phases: ["EMPUJE ESCAPULAR", "SOSTÉN FIRME"],
      frames: [
        P(160, 128, -90, 90, 90, 88, 94, { g: 0 }),
        P(160, 122, -90, 90, 90, 86, 92, { g: 0 })
      ]
    },
    lsit_p_one: {
      env: "parallettes", dur: 2400, active: ["sh", "hip"], cue: "1 PIERNA RECTA · OTRA ROZA PISO",
      phases: ["ELEVAR PIERNA", "MANTENER 90°"],
      frames: [
        P(154, 124, -88, 86, 90, 12, 18, { th2: 64, sh2: 96, g: 5 }),
        P(154, 122, -88, 86, 90, -4, -4, { th2: 64, sh2: 96, g: 5 })
      ]
    },
    lsit_p_tuck: {
      env: "parallettes", dur: 2200, active: ["sh", "hip"], cue: "RODILLAS AL PECHO · CODOS RECTOS",
      phases: ["COMPRESIÓN TUCK", "SOSTÉN EN AIRE"],
      frames: [
        P(154, 124, -86, 86, 90, -28, 82, { th2: -22, sh2: 86, g: 8 }),
        P(154, 120, -84, 86, 90, -34, 86, { th2: -28, sh2: 90, g: 8 })
      ]
    },
    lsit_p_full: {
      env: "parallettes", dur: 2200, active: ["sh", "hip"], cue: "90° EN PARALELAS · PUNTAS ESTIRADAS",
      phases: ["L-SIT PARALELAS", "RESPIRA Y EMPUJA"],
      frames: [
        P(152, 123, -88, 86, 90, -2, -2, { th2: 2, sh2: 2, g: 5 }),
        P(152, 120, -88, 86, 90, -6, -6, { th2: -2, sh2: -2, g: 5 })
      ]
    },
    lsit_f_tuck: {
      env: "floor", dur: 2200, active: ["sh", "hip"], cue: "SUELO · EMPUJE MÁXIMO ABAJO",
      phases: ["DESPEGUE TUCK", "CADERA ALTA"],
      frames: [
        P(154, 142, -84, 86, 90, -32, 82, { th2: -26, sh2: 86, g: 8 }),
        P(154, 138, -82, 86, 90, -38, 88, { th2: -32, sh2: 92, g: 8 })
      ]
    },
    lsit_f_one: {
      env: "floor", dur: 2400, active: ["sh", "hip"], cue: "1 PIERNA ESTIRADA SIN TOCAR PISO",
      phases: ["EXTENSIÓN 1 PIERNA", "EMPUJE CONSTANTE"],
      frames: [
        P(152, 140, -86, 86, 90, -4, -4, { th2: -34, sh2: 86, g: 5 }),
        P(152, 137, -86, 86, 90, -8, -8, { th2: -38, sh2: 90, g: 5 })
      ]
    },
    lsit_f_full: {
      env: "floor", dur: 2200, active: ["sh", "hip"], cue: "L-SIT COMPLETO EN SUELO",
      phases: ["COMPRESIÓN PURA", "SOSTÉN"],
      frames: [
        P(150, 140, -88, 86, 90, -4, -4, { th2: -2, sh2: -2, g: 4 }),
        P(150, 137, -88, 86, 90, -8, -8, { th2: -5, sh2: -5, g: 4 })
      ]
    },

    /* === ESCALERA 3: DRAGON FLAG === */
    df_legraise: {
      env: "bench", dur: 2600, active: ["hip"], cue: "LUMBAR 100% PEGADA AL BANCO",
      phases: ["SUBIDA 90°", "BAJADA CONTROLADA"],
      frames: [
        P(156, 122, 180, -162, -168, -88, -88, { g: -90 }),
        P(156, 122, 180, -162, -168, -16, -16, { g: -90 })
      ]
    },
    df_candle: {
      env: "bench", dur: 2600, active: ["sh", "hip"], cue: "APOYO EN OMÓPLATOS · NUNCA CUELLO",
      phases: ["PIERNAS VERTICALES", "ELEVAR CADERA AL TECHO"],
      frames: [
        P(154, 122, 180, -165, -172, -90, -90, { g: -90 }),
        P(132, 84, 132, -165, -172, -90, -90, { g: -90 })
      ]
    },
    df_tuck: {
      env: "bench", dur: 3000, active: ["sh", "hip"], cue: "BAJAR BLOQUE RIGIDO EN 5s",
      phases: ["VELA EN TUCK", "BAJADA LENTA 5s"],
      frames: [
        P(136, 86, 132, -165, -172, 14, 138, { th2: 20, sh2: 142, g: -85 }),
        P(154, 114, 168, -165, -172, -32, 115, { th2: -26, sh2: 120, g: -85 })
      ]
    },
    df_oneleg: {
      env: "bench", dur: 3000, active: ["sh", "hip"], cue: "CADERA RECTA · 1 PIERNA EXTENDIDA",
      phases: ["ARRIBA 1 PIERNA", "BAJADA RECTA 4s"],
      frames: [
        P(138, 86, 134, -165, -172, -46, -46, { th2: 16, sh2: 140, g: -85 }),
        P(156, 115, 168, -165, -172, -12, -12, { th2: -32, sh2: 118, g: -85 })
      ]
    },
    df_straddle: {
      env: "bench", dur: 3000, active: ["sh", "hip"], cue: "PIERNAS EN V · CUERPO EN TABLA",
      phases: ["VELA STRADDLE", "BAJADA TABLA 4s"],
      frames: [
        P(138, 86, 134, -165, -172, -44, -44, { th2: -56, sh2: -56, g: -85 }),
        P(156, 114, 168, -165, -172, -10, -10, { th2: -22, sh2: -22, g: -85 })
      ]
    },
    df_neg: {
      env: "bench", dur: 3200, active: ["sh", "hip"], cue: "TABLA RECTA DE HOMBROS A PIES",
      phases: ["INICIO VELA", "NEGATIVA 5s"],
      frames: [
        P(138, 84, 130, -165, -172, -50, -50, { th2: -48, sh2: -48, g: -85 }),
        P(156, 116, 170, -165, -172, -10, -10, { th2: -8, sh2: -8, g: -85 })
      ]
    },
    df_full: {
      env: "bench", dur: 2800, active: ["sh", "hip"], cue: "SUBIDA Y BAJADA COMPLETAMENTE RECTA",
      phases: ["SUBIDA RECTA", "BAJADA PARALELA"],
      frames: [
        P(156, 116, 170, -165, -172, -10, -10, { th2: -8, sh2: -8, g: -85 }),
        P(140, 86, 134, -165, -172, -46, -46, { th2: -44, sh2: -44, g: -85 })
      ]
    },

    /* === ESCALERA 4: HANDSTAND === */
    hs_chestwall: {
      env: "wall", dur: 2400, active: ["sh", "wr"], cue: "RESPIRA CONTINUO · ABDOMEN HOLLOW",
      phases: ["PECHO A PARED", "EMPUJA PISO"],
      frames: [
        P(204, 66, 84, 88, 92, -82, -80, { g: 90 }),
        P(206, 63, 86, 88, 92, -84, -82, { g: 90 })
      ]
    },
    hs_bail: {
      env: "wall", dur: 2600, active: ["sh", "hip"], cue: "GIRO LATERAL CONTROLADO",
      phases: ["EN PARED", "PASO LATERAL", "ATERRIZAJE SUAVE"],
      frames: [
        P(204, 66, 86, 88, 92, -82, -82, { g: 90 }),
        P(176, 84, 48, 88, 92, -45, -15, { th2: -80, sh2: -60, g: 60 }),
        P(140, 102, -88, -30, -10, 92, 92, { th2: 112, sh2: 105, g: 0 })
      ]
    },
    hs_heelpull: {
      env: "wall", dur: 2600, active: ["wr", "sh"], cue: "PRESIONA YEMAS PARA DESPEGAR TALONES",
      phases: ["TALÓN EN PARED", "DESPEGUE CON DEDOS"],
      frames: [
        P(202, 66, 94, 92, 90, -76, -74, { g: 90 }),
        P(194, 64, 90, 90, 90, -90, -90, { g: 90 })
      ]
    },
    hs_toepull: {
      env: "wall", dur: 2600, active: ["wr", "sh"], cue: "PESO A BASE DE PALMA · LÍNEA RECTA",
      phases: ["PUNTA EN PARED", "FLOTAR LIBRE"],
      frames: [
        P(206, 65, 84, 88, 90, -80, -80, { g: 90 }),
        P(196, 64, 90, 90, 90, -90, -90, { g: 90 })
      ]
    },
    hs_free: {
      env: "floor", dur: 2400, active: ["wr", "sh", "hip"], cue: "MIRADA ENTRE MANOS · FRENA CON DEDOS",
      phases: ["EQUILIBRIO LIBRE", "MICRO-AJUSTE DEDOS"],
      frames: [
        P(160, 64, 92, 90, 90, -88, -88, { g: 90 }),
        P(162, 64, 88, 90, 90, -92, -92, { g: 90 })
      ]
    },

    /* === ESCALERA 5: RANA -> ELBOW LEVER === */
    frog_stand: {
      env: "floor", dur: 2400, active: ["wr", "el"], cue: "INCLINA ADELANTE · DEDOS FRENAN",
      phases: ["RODILLAS EN CODOS", "DESPEGAR PIES"],
      frames: [
        P(134, 124, -18, 122, 82, 42, 138, { g: 25 }),
        P(144, 118, -8, 128, 86, 26, 146, { g: 20 })
      ]
    },
    elbow_tuck: {
      env: "floor", dur: 2400, active: ["wr", "el", "hip"], cue: "CODOS BAJO ABDOMEN · MANOS 45° AFUERA",
      phases: ["APOYO DE CODOS", "FLOTAR EN TUCK"],
      frames: [
        P(144, 126, -6, 142, 86, 36, 148, { g: 20 }),
        P(148, 122, 0, 148, 90, 18, 154, { g: 15 })
      ]
    },
    elbow_full: {
      env: "floor", dur: 2400, active: ["el", "hip"], cue: "CUERPO HORIZONTAL · GLÚTEOS DUROS",
      phases: ["ESTIRAR PIERNAS", "SOSTÉN HORIZONTAL"],
      frames: [
        P(148, 122, 2, 148, 90, 178, 178, { th2: 174, sh2: 174, g: 15 }),
        P(150, 120, 0, 150, 90, 180, 180, { th2: 178, sh2: 178, g: 15 })
      ]
    },
    tuck_planche: {
      env: "parallettes", dur: 2200, active: ["sh", "wr"], cue: "CODOS 100% RECTOS · HOMBROS ADELANTE",
      phases: ["PROTRACCIÓN", "TUCK PLANCHE"],
      frames: [
        P(140, 108, 2, 102, 102, 54, 152, { g: 35 }),
        P(144, 104, 0, 106, 106, 46, 156, { g: 35 })
      ]
    },

    /* === CALENTAMIENTO & MOVILIDAD === */
    cardio_jacks: {
      env: "floor", dur: 900, active: ["sh", "hip"], cue: "RITMO SUAVE · SUBIR PULSO",
      phases: ["CERRAR", "ABRIR"],
      frames: [
        P(160, 96, -90, 82, 85, 88, 90, { ua2: 98, fa2: 95, th2: 92, sh2: 90, g: 0 }),
        P(160, 86, -90, -52, -72, 68, 72, { ua2: -128, fa2: -108, th2: 112, sh2: 108, g: 0 })
      ]
    },
    mob_shoulders: {
      env: "floor", dur: 2400, active: ["sh"], cue: "CODOS RECTOS TODO EL ARCO",
      phases: ["ADELANTE", "ARRIBA", "ATRÁS"],
      frames: [
        P(160, 98, -90, 55, 55, 90, 90, { ua2: 50, fa2: 50, g: 0 }),
        P(160, 98, -90, -90, -90, 90, 90, { ua2: -94, fa2: -94, g: 0 }),
        P(160, 98, -90, 145, 145, 90, 90, { ua2: 150, fa2: 150, g: 0 })
      ]
    },
    scap_pull: {
      env: "bar", dur: 2000, active: ["sh"], cue: "BRAZOS RECTOS · SOLO OMÓPLATOS",
      phases: ["SOLTAR HOMBROS", "BAJAR ESCÁPULAS"],
      frames: [
        P(160, 118, -90, -90, -90, 90, 92, { g: 0 }),
        P(160, 107, -90, -90, -90, 90, 92, { g: 0 })
      ]
    },
    cat_camel: {
      env: "floor", dur: 2600, active: ["sh", "hip"], cue: "COLUMNA LENTA Y FLUIDA",
      phases: ["REDONDEAR (GATO)", "ARQUEAR (CAMELLO)"],
      frames: [
        P(132, 120, -14, 92, 92, 96, 178, { g: 95 }),
        P(132, 124, 12, 86, 86, 88, 178, { g: -15 })
      ]
    },
    wrist_rocks: {
      env: "floor", dur: 2200, active: ["wr"], cue: "RODILLAS EN PISO · REGULA PESO",
      phases: ["ATRÁS", "INCLINAR SOBRE MUÑECAS"],
      frames: [
        P(122, 124, -12, 74, 74, 106, 178, { g: 45 }),
        P(138, 122, -6, 106, 106, 84, 178, { g: 60 })
      ]
    },
    mob_ankle: {
      env: "wall", dur: 2200, active: ["kn", "an"], cue: "RODILLA A PARED · TALÓN PEGADO",
      phases: ["INICIO", "EMPUJAR RODILLA ADELANTE"],
      frames: [
        P(168, 118, -86, 12, 8, 22, 92, { th2: 102, sh2: 178, g: 0 }),
        P(182, 120, -82, 4, 2, 16, 72, { th2: 112, sh2: 178, g: 0 })
      ]
    },

    /* === CALISTENIA TIRÓN, CORE & ANTEBRAZOS === */
    australian_row: {
      env: "lowbar", dur: 2200, active: ["sh", "el"], cue: "CUERPO EN TABLA · PECHO A BARRA",
      phases: ["BRAZOS EXTENDIDOS", "PECHO A LA BARRA"],
      frames: [
        P(176, 134, -146, -86, -86, 30, 32, { g: -60 }),
        P(166, 116, -138, 128, -94, 38, 40, { g: -55 })
      ]
    },
    hanging_knee: {
      env: "bar", dur: 2400, active: ["hip", "sh"], cue: "ENROLLA PELVIS · CERO BALANCEO",
      phases: ["COLGADO ESTABLE", "RODILLAS AL PECHO"],
      frames: [
        P(160, 112, -90, -90, -90, 90, 92, { g: 0 }),
        P(160, 110, -92, -90, -90, -28, 78, { th2: -24, sh2: 82, g: 15 })
      ]
    },
    long_plank: {
      env: "floor", dur: 2400, active: ["sh", "hip"], cue: "CODOS ADELANTADOS · GLÚTEOS DUROS",
      phases: ["PLANCHA LARGA", "RETROVERSIÓN PÉLVICA"],
      frames: [
        P(134, 132, 12, 42, 2, 166, 168, { g: 75 }),
        P(134, 130, 10, 40, 2, 168, 170, { g: 75 })
      ]
    },
    wrist_curl: {
      env: "chair", dur: 1800, active: ["wr"], cue: "PALMA ARRIBA · RODA HASTA DEDOS",
      phases: ["EXTENSIÓN DEDOS", "FLEXIÓN ARRIBA"],
      frames: [
        P(132, 108, -78, 72, 12, 4, 92, { g: 35 }),
        P(132, 108, -78, 72, -16, 4, 92, { g: 35 })
      ]
    },
    wrist_rev_curl: {
      env: "chair", dur: 1800, active: ["wr"], cue: "PALMA ABAJO · NUDILLOS AL TECHO",
      phases: ["BAJADA LENTA", "ELEVAR NUDILLOS"],
      frames: [
        P(132, 108, -78, 72, 18, 4, 92, { g: 35 }),
        P(132, 108, -78, 72, -14, 4, 92, { g: 35 })
      ]
    },
    hammer_curl: {
      env: "floor", dur: 2200, active: ["el", "wr"], cue: "PULGARES ARRIBA · CODOS FIJOS",
      phases: ["EXTENSIÓN", "FLEXIÓN MARTILLO"],
      frames: [
        P(156, 96, -90, 92, 86, 90, 90, { g: 0 }),
        P(156, 96, -90, 88, -42, 90, 90, { g: 0 })
      ]
    },
    dead_hang: {
      env: "bar", dur: 2400, active: ["wr", "sh"], cue: "PULGAR CERRADO · RESPIRA TRANQUILO",
      phases: ["CUELGUE ACTIVO", "AGARRE FIRME"],
      frames: [
        P(160, 114, -90, -90, -90, 90, 92, { g: 0 }),
        P(160, 112, -90, -90, -90, 90, 92, { g: 0 })
      ]
    },

    /* === CALISTENIA EMPUJE (PECHO & HOMBROS) === */
    deficit_pushup: {
      env: "blocks", dur: 2800, active: ["sh", "el"], cue: "BAJA MÁS QUE TUS MANOS · PAUSA 1s",
      phases: ["ARRIBA EN HOLLOW", "DÉFICIT PROFUNDO (PAUSA)"],
      frames: [
        P(134, 122, -12, 86, 86, 152, 154, { g: 55 }),
        P(134, 144, 2, -152, 92, 168, 170, { g: 70 })
      ]
    },
    pseudo_pushup: {
      env: "floor", dur: 2600, active: ["sh", "wr", "el"], cue: "MANOS ATRÁS · HOMBROS ADELANTADOS",
      phases: ["INCLINACIÓN ADELANTE", "BAJADA MANTENIENDO INCLINACIÓN"],
      frames: [
        P(134, 118, -8, 108, 108, 148, 150, { g: 55 }),
        P(140, 138, 0, -142, 108, 162, 164, { g: 65 })
      ]
    },
    dips_neg: {
      env: "dipbars", dur: 3000, active: ["sh", "el"], cue: "TORSO INCLINADO · BAJADA 4-5 SEG",
      phases: ["ARRIBA BLOQUEADO", "BAJADA LENTA 4s"],
      frames: [
        P(156, 82, -80, 90, 90, 98, 106, { g: 15 }),
        P(152, 106, -68, 158, 86, 106, 116, { g: 25 })
      ]
    },
    pike_pushup: {
      env: "floor", dur: 2600, active: ["sh", "el"], cue: "MANOS Y CABEZA FORMAN TRIÁNGULO",
      phases: ["V INVERTIDA", "CABEZA ADELANTE (TRIÁNGULO)"],
      frames: [
        P(144, 78, 52, 74, 74, 122, 124, { g: 95 }),
        P(152, 94, 58, -142, 88, 114, 118, { g: 95 })
      ]
    },

    /* === GIMNASIO PIERNA & CORE === */
    bulgarian_squat: {
      env: "bulgarian_bench", dur: 2600, active: ["hip", "kn"], cue: "BAJADA 3s · TALÓN DELANTERO FIRME",
      phases: ["ARRIBA", "BAJADA PROFUNDA"],
      frames: [
        P(154, 92, -84, 92, 92, 74, 90, { th2: 122, sh2: 154, g: 0 }),
        P(158, 122, -76, 92, 92, 12, 88, { th2: 112, sh2: 176, g: 5 })
      ]
    },
    leg_press: {
      env: "legpress", dur: 2600, active: ["hip", "kn"], cue: "LUMBAR PEGADA · NO BLOQUEAR RODILLAS",
      phases: ["EMPUJE (SIN BLOQUEO)", "BAJADA CONTROLADA"],
      frames: [
        P(136, 128, -144, 18, 6, -34, -46, { th2: -30, sh2: -42, g: -35 }),
        P(136, 128, -144, 18, 6, -82, 22, { th2: -76, sh2: 26, g: -35 })
      ]
    },
    leg_ext: {
      env: "machine", dur: 2400, active: ["kn"], cue: "PAUSA 1s ARRIBA APRETANDO",
      phases: ["FLEXIÓN", "EXTENSIÓN (PAUSA 1s)"],
      frames: [
        P(134, 112, -94, 82, 15, 0, 88, { th2: 4, sh2: 92, g: 0 }),
        P(134, 112, -94, 82, 15, 0, -4, { th2: 4, sh2: 0, g: 0 })
      ]
    },
    leg_curl: {
      env: "machine", dur: 2400, active: ["kn"], cue: "EXCÉNTRICA LENTA 3s · CADERA FIJA",
      phases: ["ESTIRADO", "FLEXIÓN FEMORAL"],
      frames: [
        P(134, 112, -92, 78, 12, 0, 12, { th2: 4, sh2: 16, g: 0 }),
        P(134, 112, -92, 78, 12, 0, 108, { th2: 4, sh2: 112, g: 0 })
      ]
    },
    abductor: {
      env: "machine", dur: 2000, active: ["hip"], cue: "CONTROLADO SIN GOLPEAR PLACAS",
      phases: ["CERRAR (ADUCTORES)", "ABRIR (ABDUCTORES)"],
      frames: [
        P(142, 112, -90, 75, 25, 16, 92, { th2: 10, sh2: 90, g: 0 }),
        P(142, 112, -90, 75, 25, -8, 86, { th2: 34, sh2: 98, g: 0 })
      ]
    },
    calf_raise: {
      env: "step", dur: 2600, active: ["an"], cue: "ESTIRA 2s ABAJO · CERO REBOTE",
      phases: ["ESTIRAMIENTO ABAJO (2s)", "MÁXIMA PUNTA ARRIBA"],
      frames: [
        P(160, 88, -90, 92, 92, 90, 90, { g: 0 }),
        P(160, 76, -90, 92, 92, 90, 90, { g: 0 })
      ]
    },
    reverse_plank: {
      env: "floor", dur: 2400, active: ["hip", "sh"], cue: "CADERA ALTA · GLÚTEOS APRETADOS",
      phases: ["CADENA POSTERIOR", "EMPUJAR CADERA ARRIBA"],
      frames: [
        P(154, 128, -162, 86, 86, 22, 22, { g: -55 }),
        P(154, 123, -158, 88, 88, 26, 26, { g: -55 })
      ]
    },
    hollow_hold: {
      env: "floor", dur: 2400, active: ["hip", "sh"], cue: "ESPALDA BAJA 100% PEGADA AL PISO",
      phases: ["LUMBAR APLASTADA", "RESPIRACIÓN CORTA"],
      frames: [
        P(156, 146, -168, -156, -158, -16, -16, { th2: -14, sh2: -14, g: -75 }),
        P(156, 146, -165, -152, -154, -20, -20, { th2: -18, sh2: -18, g: -75 })
      ]
    },

    /* === NATACIÓN (CROL & MARIPOSA) === */
    swim_crol: {
      env: "water", dur: 1800, active: ["sh", "el", "hip"], cue: "MIRA AL FONDO · EXHALA BURBUJAS",
      phases: ["ENTRADA Y AGARRE", "EMPUJE AL MUSLO", "RECOBRO CODO ALTO", "DESLIZAMIENTO"],
      loopMode: "seq",
      frames: [
        P(144, 92, -4, 4, 8, 174, 168, { ua2: 162, fa2: 158, th2: 188, sh2: 194, g: 90 }),
        P(144, 92, -4, 82, 118, 186, 194, { ua2: -135, fa2: -75, th2: 172, sh2: 166, g: 90 }),
        P(144, 92, -4, 166, 160, 174, 168, { ua2: 2, fa2: 6, th2: 188, sh2: 194, g: 90 }),
        P(144, 92, -4, -125, -62, 186, 194, { ua2: 88, fa2: 120, th2: 172, sh2: 166, g: 90 })
      ]
    },
    swim_arrow: {
      env: "water", dur: 1100, active: ["hip", "an"], cue: "FLECHA RECTA · PATADA DESDE CADERA",
      phases: ["PATADA ARRIBA", "PATADA ABAJO"],
      frames: [
        P(144, 96, 0, -2, -2, 172, 166, { ua2: 2, fa2: 2, th2: 188, sh2: 194, g: 90 }),
        P(144, 96, 0, -2, -2, 188, 194, { ua2: 2, fa2: 2, th2: 172, sh2: 166, g: 90 })
      ]
    },
    swim_side: {
      env: "water", dur: 1800, active: ["sh", "hip"], cue: "ROTA 45° · GIRA CARA SIN LEVANTAR",
      phases: ["MIRADA AL FONDO", "GIRO LATERAL RESPIRAR"],
      frames: [
        P(144, 94, 0, 2, 2, 174, 170, { ua2: 178, fa2: 178, th2: 186, sh2: 190, g: 90 }),
        P(144, 94, 0, 2, 2, 186, 190, { ua2: 178, fa2: 178, th2: 174, sh2: 170, g: -75 })
      ]
    },
    swim_catchup: {
      env: "water", dur: 2200, active: ["sh", "el"], cue: "MANO ESPERA ADELANTE HASTA TOCAR",
      phases: ["ESPERA LARGA", "JALÓN COMPLETO", "TOQUE ADELANTE"],
      loopMode: "seq",
      frames: [
        P(144, 92, -2, 2, 2, 176, 172, { ua2: 4, fa2: 4, th2: 184, sh2: 188, g: 90 }),
        P(144, 92, -2, 96, 128, 184, 188, { ua2: 2, fa2: 2, th2: 176, sh2: 172, g: 90 }),
        P(144, 92, -2, -110, -45, 176, 172, { ua2: 2, fa2: 2, th2: 184, sh2: 188, g: 90 })
      ]
    },
    swim_fists: {
      env: "water", dur: 1800, active: ["el", "wr"], cue: "PUÑOS CERRADOS · EMPUJA CON ANTEBRAZO",
      phases: ["CODO ALTO", "EMPUJE ANTEBRAZO"],
      frames: [
        P(144, 92, -4, 32, 94, 174, 168, { ua2: 165, fa2: 162, th2: 186, sh2: 192, g: 90 }),
        P(144, 92, -4, 122, 146, 186, 192, { ua2: 10, fa2: 22, th2: 174, sh2: 168, g: 90 })
      ]
    },
    swim_dolphin: {
      env: "water", dur: 1400, active: ["sh", "hip"], cue: "OLA NACE EN EL PECHO · PIES JUNTOS",
      phases: ["HUNDIR PECHO (CADERA SUBE)", "ELEVAR PECHO (LATIGAZO PIES)"],
      frames: [
        P(144, 90, 14, 12, 8, 164, 178, { ua2: 12, fa2: 8, th2: 166, sh2: 180, g: 95 }),
        P(144, 102, -14, -8, -4, 196, 178, { ua2: -8, fa2: -4, th2: 194, sh2: 176, g: 80 })
      ]
    },
    swim_fly_one: {
      env: "water", dur: 2000, active: ["sh", "hip"], cue: "1 BRAZO · 2 PATADAS POR BRAZADA",
      phases: ["ENTRADA + PATADA 1", "EMPUJE + PATADA 2", "RECOBRO"],
      loopMode: "seq",
      frames: [
        P(144, 92, 12, 8, 10, 168, 180, { ua2: 2, fa2: 2, th2: 170, sh2: 182, g: 90 }),
        P(144, 98, -12, 138, 152, 194, 178, { ua2: 2, fa2: 2, th2: 192, sh2: 176, g: 15 }),
        P(144, 94, 4, -120, -55, 176, 184, { ua2: 2, fa2: 2, th2: 178, sh2: 186, g: 85 })
      ]
    },
    swim_fly: {
      env: "water", dur: 2000, active: ["sh", "hip"], cue: "CABEZA ENTRA ANTES QUE LAS MANOS",
      phases: ["ENTRADA + PATADA 1", "RESPIRA Y EMPUJA + PATADA 2", "VUELO BRAZOS (CABEZA BAJA)"],
      loopMode: "seq",
      frames: [
        P(144, 92, 14, 10, 12, 164, 178, { ua2: 14, fa2: 16, th2: 166, sh2: 180, g: 95 }),
        P(144, 98, -18, 146, 162, 196, 176, { ua2: 140, fa2: 156, th2: 194, sh2: 174, g: -10 }),
        P(144, 94, 8, -110, -45, 172, 182, { ua2: -104, fa2: -40, th2: 174, sh2: 184, g: 90 })
      ]
    },

    /* === ACROBACIAS & HUMAN FLAG === */
    bridge_hold: {
      env: "floor", dur: 2400, active: ["sh", "hip"], cue: "EMPUJA EL PECHO HACIA ATRÁS",
      phases: ["ARCO DE PUENTE", "ABRIR HOMBROS"],
      frames: [
        P(162, 104, -150, 102, 92, 56, 98, { g: 165 }),
        P(156, 100, -148, 92, 90, 52, 96, { g: 170 })
      ]
    },
    cartwheel: {
      env: "floor", dur: 2200, active: ["sh", "hip"], cue: "PIERNAS ESTIRADAS · PASA VERTICAL",
      phases: ["ENTRADA", "VERTICAL EN V", "ATERRIZAJE"],
      loopMode: "seq",
      frames: [
        P(108, 100, -35, 35, 35, 125, 128, { th2: 152, sh2: 154, g: 30 }),
        P(160, 68, 90, 90, 90, -122, -122, { th2: -58, sh2: -58, g: 90 }),
        P(212, 100, -138, -145, -145, 58, 62, { th2: 96, sh2: 96, g: 180 })
      ]
    },
    macaco: {
      env: "floor", dur: 2400, active: ["sh", "hip"], cue: "MIRA TU MANO DE APOYO · EN CÉSPED",
      phases: ["CUCLILLAS + 1 MANO", "ARCO HACIA ATRÁS", "CAÍDA SUAVE"],
      loopMode: "seq",
      frames: [
        P(132, 128, -58, 138, 122, 18, 118, { ua2: -32, fa2: -18, g: 150 }),
        P(166, 86, 135, 92, 92, -48, -32, { ua2: -120, fa2: -110, th2: -72, sh2: -54, g: 110 }),
        P(204, 122, -75, 45, 50, 48, 108, { th2: 72, sh2: 116, g: 180 })
      ]
    },
    tuck_jump: {
      env: "floor", dur: 1600, active: ["hip", "kn"], cue: "RODILLAS AL PECHO · NO BAJES TORSO",
      phases: ["IMPULSO", "TUCK MÁXIMO EN AIRE", "AMORTIGUAR"],
      loopMode: "seq",
      frames: [
        P(160, 110, -76, 128, 118, 52, 118, { g: 0 }),
        P(160, 62, -88, -42, 18, -28, 108, { th2: -22, sh2: 112, g: 0 }),
        P(160, 106, -80, 65, 45, 62, 112, { g: 0 })
      ]
    },
    side_plank: {
      env: "floor", dur: 2200, active: ["sh", "hip"], cue: "CADERA ALTA · LÍNEA LATERAL RECTA",
      phases: ["PLANCHA LATERAL", "CADERA FIRME"],
      frames: [
        P(156, 124, -162, 86, 18, 18, 18, { ua2: -90, fa2: -90, g: 0 }),
        P(156, 119, -158, 88, 18, 22, 22, { ua2: -90, fa2: -90, g: 0 })
      ]
    },
    flag_vert: {
      env: "pole", dur: 2400, active: ["sh", "hip"], cue: "ARRIBA JALA · ABAJO EMPUJA (RECTOS)",
      phases: ["AGARRE EN POSTE", "DESPEGUE VERTICAL"],
      frames: [
        P(156, 104, -104, -154, -154, 86, 90, { ua2: 162, fa2: 162, g: 180 }),
        P(168, 92, -124, -166, -166, 62, 68, { ua2: 174, fa2: 174, g: 180 })
      ]
    },

    /* === FLEXIBILIDAD === */
    flex_chest: {
      env: "doorframe", dur: 2600, active: ["sh"], cue: "45s/LADO · EXHALA PROFUNDO",
      phases: ["APOYO EN MARCO", "ABRIR PECTORAL"],
      frames: [
        P(164, 96, -90, -12, -88, 86, 92, { ua2: 96, fa2: 96, g: 180 }),
        P(168, 96, -86, -18, -92, 82, 92, { ua2: 100, fa2: 100, g: 180 })
      ]
    },
    flex_puppy: {
      env: "floor", dur: 2800, active: ["sh"], cue: "60s · HUNDE PECHO Y AXILAS",
      phases: ["CADERA SOBRE RODILLAS", "HUNDIR PECHO AL SUELO"],
      frames: [
        P(122, 112, 20, 8, 4, 92, 178, { g: 85 }),
        P(122, 112, 32, 4, 2, 92, 178, { g: 90 })
      ]
    },
    flex_lat: {
      env: "doorframe", dur: 2600, active: ["sh"], cue: "45s · CADERA ATRÁS, TORSO HUNDE",
      phases: ["SUJETAR POSTE", "ESTIRAR DORSAL"],
      frames: [
        P(136, 102, -28, -10, -8, 92, 92, { g: 80 }),
        P(130, 106, -14, -14, -12, 96, 96, { g: 85 })
      ]
    },
    flex_wrist: {
      env: "floor", dur: 2200, active: ["wr"], cue: "30s ARRIBA + 30s ABAJO · SUAVE",
      phases: ["FLEXORES", "EXTENSORES"],
      frames: [
        P(154, 98, -90, 0, -4, 90, 90, { ua2: 24, fa2: -22, g: 0 }),
        P(154, 98, -90, 0, 8, 90, 90, { ua2: 26, fa2: -12, g: 0 })
      ]
    },
    flex_psoas: {
      env: "floor", dur: 2600, active: ["hip"], cue: "60s/LADO · APRIETA GLÚTEO TRASERO",
      phases: ["ZANCADA BAJA", "EMPUJAR CADERA ADELANTE"],
      frames: [
        P(156, 120, -90, 82, 74, 18, 92, { th2: 112, sh2: 178, g: 0 }),
        P(168, 124, -90, 82, 74, 8, 86, { th2: 126, sh2: 178, g: 0 })
      ]
    },
    flex_pike: {
      env: "floor", dur: 2800, active: ["hip"], cue: "60s · ABDOMEN A MUSLOS (L-SIT)",
      phases: ["ESPALDA LARGA", "PLEGADO AL FRENTE"],
      frames: [
        P(132, 148, -56, -12, 2, 0, 0, { th2: 2, sh2: 2, g: 30 }),
        P(132, 148, -28, 4, 2, 0, 0, { th2: 2, sh2: 2, g: 45 })
      ]
    },
    flex_butterfly: {
      env: "floor", dur: 2600, active: ["hip"], cue: "60s · PLANTAS JUNTAS, ESPALDA RECTA",
      phases: ["APERTURA", "CEDER AL EXHALAR"],
      frames: [
        P(156, 146, -86, 56, 36, -18, 152, { th2: 198, sh2: 28, g: 10 }),
        P(156, 146, -74, 48, 28, -4, 168, { th2: 184, sh2: 12, g: 18 })
      ]
    },
    flex_pancake: {
      env: "floor", dur: 2800, active: ["hip"], cue: "60s · PELVIS ADELANTE EN V",
      phases: ["PIERNAS EN V", "CAMINAR MANOS AL FRENTE"],
      frames: [
        P(160, 146, -68, 32, 18, 18, 18, { th2: 162, sh2: 162, g: 25 }),
        P(160, 146, -34, 18, 8, 14, 14, { th2: 166, sh2: 166, g: 45 })
      ]
    },
    flex_cobra: {
      env: "floor", dur: 2800, active: ["sh", "hip"], cue: "45s · ABRE PECHO, HOMBROS ABAJO",
      phases: ["APOYO SUAVE", "EXTENSIÓN TORÁCICA"],
      frames: [
        P(144, 148, -22, 64, 10, 178, 178, { g: 0 }),
        P(144, 148, -46, 86, 86, 178, 178, { g: -15 })
      ]
    }
  };

  /* ---------- RENDER DE UNA POSE EN SVG ---------- */
  function buildSVG(animDef, pose, tNorm) {
    const hip = [pose.hx, pose.hy];
    const sh = pt(hip[0], hip[1], pose.t, L.torso);
    const neck = pt(sh[0], sh[1], pose.t, L.neck);
    const head = pt(neck[0], neck[1], pose.t, L.head * 0.72);
    const eye = pt(head[0], head[1], pose.g, L.head * 0.58);

    const el1 = pt(sh[0], sh[1], pose.ua1, L.ua);
    const wr1 = pt(el1[0], el1[1], pose.fa1, L.fa);
    const el2 = pt(sh[0], sh[1], pose.ua2, L.ua);
    const wr2 = pt(el2[0], el2[1], pose.fa2, L.fa);

    const kn1 = pt(hip[0], hip[1], pose.th1, L.th);
    const an1 = pt(kn1[0], kn1[1], pose.sh1, L.sh);
    const kn2 = pt(hip[0], hip[1], pose.th2, L.th);
    const an2 = pt(kn2[0], kn2[1], pose.sh2, L.sh);

    const act = animDef.active || [];
    const jColor = (k) => (act.includes(k) ? "#10b981" : "#fafafa");
    const jRad = (k) => (act.includes(k) ? 3.8 : 2.6);

    const f = (n) => n.toFixed(1);
    const seg = (a, b, col, w) =>
      `<line x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;

    const cueMarkup = animDef.cue
      ? `<text x="10" y="170" fill="#71717a" font-family="ui-monospace, monospace" font-size="9.5" font-weight="600" letter-spacing="0.06em">${animDef.cue}</text>`
      : "";

    return `
      ${renderEnv(animDef.env || "floor", tNorm)}
      <!-- Capa trasera (profundidad) -->
      <g opacity="0.42">
        ${seg(hip, kn2, "#a1a1aa", 4.2)}
        ${seg(kn2, an2, "#a1a1aa", 3.8)}
        ${seg(sh, el2, "#a1a1aa", 3.8)}
        ${seg(el2, wr2, "#a1a1aa", 3.4)}
      </g>
      <!-- Torso y Cabeza -->
      ${seg(hip, sh, "#fafafa", 5.2)}
      <circle cx="${f(head[0])}" cy="${f(head[1])}" r="${L.head}" fill="#0c0d10" stroke="#fafafa" stroke-width="2.6"/>
      <circle cx="${f(eye[0])}" cy="${f(eye[1])}" r="2.1" fill="#10b981"/>
      <!-- Capa delantera -->
      ${seg(hip, kn1, "#fafafa", 4.6)}
      ${seg(kn1, an1, "#fafafa", 4.2)}
      ${seg(sh, el1, "#fafafa", 4.2)}
      ${seg(el1, wr1, "#fafafa", 3.8)}
      <!-- Articulaciones -->
      <circle cx="${f(hip[0])}" cy="${f(hip[1])}" r="${jRad("hip")}" fill="${jColor("hip")}"/>
      <circle cx="${f(sh[0])}" cy="${f(sh[1])}" r="${jRad("sh")}" fill="${jColor("sh")}"/>
      <circle cx="${f(el1[0])}" cy="${f(el1[1])}" r="${jRad("el")}" fill="${jColor("el")}"/>
      <circle cx="${f(wr1[0])}" cy="${f(wr1[1])}" r="${jRad("wr")}" fill="${jColor("wr")}"/>
      <circle cx="${f(kn1[0])}" cy="${f(kn1[1])}" r="${jRad("kn")}" fill="${jColor("kn")}"/>
      <circle cx="${f(an1[0])}" cy="${f(an1[1])}" r="${jRad("an")}" fill="${jColor("an")}"/>
      ${cueMarkup}
    `;
  }

  /* ---------- GESTOR DE INSTANCIAS ANIMADAS ---------- */
  const instances = new Set();
  let rafId = null;
  let lastTs = 0;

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

    let pose, phaseIdx = 0;
    if (n === 2 && def.loopMode !== "seq") {
      // Ida y vuelta suave: 0->1 en primera mitad, 1->0 en segunda mitad
      if (raw < 0.5) {
        pose = interpPose(frames[0], frames[1], ease(raw * 2));
        phaseIdx = 0;
      } else {
        pose = interpPose(frames[1], frames[0], ease((raw - 0.5) * 2));
        phaseIdx = 1;
      }
    } else {
      // Secuencia cíclica por todos los frames
      const segLen = 1 / n;
      const idx = Math.floor(raw / segLen) % n;
      const nextIdx = (idx + 1) % n;
      const localK = ease((raw - idx * segLen) / segLen);
      pose = interpPose(frames[idx], frames[nextIdx], localK);
      phaseIdx = idx;
    }

    inst.svg.innerHTML = buildSVG(def, pose, raw);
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
    const def = ANIMS[animKey] || ANIMS.hollow_hold;
    const large = opts && opts.large;

    container.innerHTML = `
      <div class="stage-wrap ${large ? "is-large" : ""}">
        <span class="stage-phase">${(def.phases && def.phases[0]) || "TÉCNICA"}</span>
        <svg class="stage-svg" viewBox="0 0 320 180" aria-label="Animación de técnica"></svg>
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
      def,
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
    ANIMS,
    mount,
    mountAll,
    clearDisconnected
  };
})();
