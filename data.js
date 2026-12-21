/* =========================================================
   KINETIC v2.2 — Base de Datos (Rutina, Escaleras, Guías y Videos)
   Todos los ejercicios de calentamiento y flexibilidad separados
   individualmente con su animación y guía técnica propia.
   ========================================================= */

window.KINETIC_DATA = (function () {
  const VIDEOS = {
    warmup_mob: {
      url: "https://www.youtube.com/watch?v=6meub2M2GZo",
      title: "Rutina de Movilidad Articular (10 min)",
      channel: "Nachogst",
      duration: "12:40"
    },
    warmup_wrists: {
      url: "https://www.youtube.com/watch?v=MXDcqlJnXGM",
      title: "Evita el dolor de muñecas: Calentamiento",
      channel: "Jéssica Martín Moreno",
      duration: "22:05"
    },
    muscle_up: {
      url: "https://www.youtube.com/watch?v=MRKJuouogIA",
      title: "Guía definitiva del Muscle Up",
      channel: "Alex Belt - Calistenia",
      duration: "11:26"
    },
    l_sit: {
      url: "https://www.youtube.com/watch?v=LlySIS0nJCE",
      title: "Cómo conseguir el L-Sit paso a paso",
      channel: "Nachogst",
      duration: "7:49"
    },
    dragon_flag: {
      url: "https://www.youtube.com/watch?v=M7K8PD-YKb8",
      title: "Cómo hacer Dragon Flag en 5 progresiones",
      channel: "GIMENOF",
      duration: "6:15"
    },
    handstand: {
      url: "https://www.youtube.com/watch?v=hdQRNuZs-HA",
      title: "Cómo hacer el Pino para principiantes",
      channel: "Mikel Akagami",
      duration: "4:24"
    },
    elbow_lever: {
      url: "https://www.youtube.com/watch?v=sv3gfTPMow0",
      title: "Tutorial Frog Stand a Elbow Lever",
      channel: "RahFitz",
      duration: "0:40"
    },
    pullup: {
      url: "https://www.youtube.com/watch?v=hU4I7v2k6Jc",
      title: "Técnica y progresión de Dominadas",
      channel: "Lara Ibarra",
      duration: "1:50"
    },
    australian_row: {
      url: "https://www.youtube.com/watch?v=Cotfl1DsVU0",
      title: "Cómo hacer Dominadas Australianas",
      channel: "Mas Barras",
      duration: "0:20"
    },
    hanging_leg: {
      url: "https://www.youtube.com/watch?v=OtP14FBny08",
      title: "Técnica correcta en elevaciones colgado",
      channel: "BejaranoFit",
      duration: "0:21"
    },
    hollow_body: {
      url: "https://www.youtube.com/watch?v=E58napCEGEw",
      title: "Cómo hacer bien el Hollow Body",
      channel: "Domein",
      duration: "2:28"
    },
    reverse_plank: {
      url: "https://www.youtube.com/watch?v=SWlYRZ9LDjI",
      title: "Plancha Invertida — Técnica",
      channel: "Sara Tatay Pilates",
      duration: "0:52"
    },
    forearms_curl: {
      url: "https://www.youtube.com/watch?v=bDNgWASfKjM",
      title: "Así crece tu antebrazo (Flexores)",
      channel: "BlueGym Animation",
      duration: "0:51"
    },
    forearms_rev: {
      url: "https://www.youtube.com/watch?v=OO6UEVoZ7EM",
      title: "Curl inverso con mancuerna",
      channel: "DrVíctorLópez",
      duration: "0:54"
    },
    forearms_hammer: {
      url: "https://www.youtube.com/watch?v=3Lc2U_LSjZo",
      title: "Ejercicios clave para antebrazos",
      channel: "Coach Madroking",
      duration: "1:09"
    },
    pushup_chest: {
      url: "https://www.youtube.com/watch?v=xTHo77KJVy0",
      title: "3 claves para crecer pecho en flexiones",
      channel: "Alberto Tuya",
      duration: "0:56"
    },
    pseudo_pushup: {
      url: "https://www.youtube.com/watch?v=1m0_TkzV36g",
      title: "Cómo hacer Pseudo Push-Ups correctamente",
      channel: "Paulo Iracheta",
      duration: "0:18"
    },
    dips: {
      url: "https://www.youtube.com/watch?v=cvyZAIa7heU",
      title: "Técnica correcta de Fondos en paralelas",
      channel: "Jéssica Martín Moreno",
      duration: "0:58"
    },
    pike_pushup: {
      url: "https://www.youtube.com/watch?v=If2jAXhKKtY",
      title: "Pike Push-Ups con técnica perfecta",
      channel: "Paulo Iracheta",
      duration: "0:18"
    },
    bulgarian: {
      url: "https://www.youtube.com/watch?v=t4-_udCqwqI",
      title: "Truco para Sentadilla Búlgara perfecta",
      channel: "Myprotein España",
      duration: "0:15"
    },
    leg_press: {
      url: "https://www.youtube.com/watch?v=99kqP5JXhm4",
      title: "Colocación de pies en Prensa 45°",
      channel: "Kelly Murillo",
      duration: "0:11"
    },
    swim_crol: {
      url: "https://www.youtube.com/watch?v=GyJDIe1goMw",
      title: "Cómo nadar Crol sin cansarse + Drills",
      channel: "Martí Comas - FxNt",
      duration: "24:53"
    },
    swim_crol_hands: {
      url: "https://www.youtube.com/watch?v=u5ZWVginAXQ",
      title: "Técnica de manos y brazada en Crol",
      channel: "Natación SkillsNT",
      duration: "2:19"
    },
    swim_fly_zero: {
      url: "https://www.youtube.com/watch?v=RiDgFXyoKRg",
      title: "Cómo nadar Mariposa desde cero",
      channel: "Martí Comas - FxNt",
      duration: "12:01"
    },
    swim_fly_timing: {
      url: "https://www.youtube.com/watch?v=YlhXuC25_L4",
      title: "¿Cómo nadar Mariposa? 4 habilidades",
      channel: "Natación SkillsNT",
      duration: "2:50"
    },
    bridge: {
      url: "https://www.youtube.com/watch?v=NHlP40JwgAc",
      title: "Cómo hacer el Puente (Principiantes)",
      channel: "Sabrina Acosta",
      duration: "14:24"
    },
    cartwheel: {
      url: "https://www.youtube.com/watch?v=jKMOOqU6Ai0",
      title: "La Rueda / Medialuna paso a paso",
      channel: "DeportesUncomo",
      duration: "2:24"
    },
    macaco: {
      url: "https://www.youtube.com/watch?v=BC_dwCRqbvs",
      title: "Macaco y Chapéu de Couro",
      channel: "Mestre Mola",
      duration: "6:48"
    },
    handspring: {
      url: "https://www.youtube.com/watch?v=qlvZe0wFnW8",
      title: "Resorte hacia adelante paso a paso",
      channel: "Sport Ranger Moves",
      duration: "3:01"
    },
    human_flag: {
      url: "https://www.youtube.com/watch?v=HlD2UmOIokA",
      title: "Human Flag para principiantes",
      channel: "FitnessFAQs",
      duration: "0:53"
    },
    flex_upper: {
      url: "https://www.youtube.com/watch?v=8vttXe3joZ4",
      title: "Flexibilidad de hombros, cadera e isquios",
      channel: "Lucca Short",
      duration: "32:56"
    },
    flex_lower: {
      url: "https://www.youtube.com/watch?v=DOE1Jwfc6jA",
      title: "Flexibilidad de isquios, aductores y Pancake",
      channel: "Nachogst",
      duration: "12:22"
    }
  };

  /* ---------- 5 ESCALERAS SINCRONIZADAS ---------- */
  const LADDERS = {
    muscle_up: {
      id: "muscle_up",
      name: "Muscle Up (Barra fija)",
      subtitle: "Fuerza explosiva de tirón + transición limpia",
      videoId: "muscle_up",
      levels: [
        {
          level: 1,
          name: "Dominadas estrictas al pecho",
          sets: 4,
          target: "6-10 reps",
          unit: "reps",
          goal: "4 × 10 reps limpias",
          goalNum: 10,
          rest: 150,
          isometric: false,
          anim: "pullup_strict",
          why: "Sin una base sólida de dominadas estrictas, intentar el Muscle Up solo fuerza los hombros y genera balanceos feos.",
          steps: [
            "Cuelga con agarre prono al ancho de los hombros.",
            "Activa las escápulas bajando los hombros lejos de las orejas.",
            "Sube llevando el pecho hacia la barra con los codos a 45° hacia el frente.",
            "Baja controlado hasta estirar los codos por completo."
          ],
          do: ["Codos a 45° adelante", "Pecho hacia la barra", "Bajada completa sin rebote"],
          dont: ["Abrir codos a 90°", "Balancear piernas", "Encoger hombros"],
          failTip: "Si no llegas a 6 reps limpias, completa las que falten con bajadas negativas lentas de 4 segundos."
        },
        {
          level: 2,
          name: "Dominadas explosivas al pecho alto",
          sets: 5,
          target: "4-6 reps",
          unit: "reps",
          goal: "4 × 6 reps tocando pecho",
          goalNum: 6,
          rest: 180,
          isometric: false,
          anim: "pullup_explosive",
          why: "El Muscle Up requiere velocidad de subida, no solo fuerza lenta. Aquí entrenas tu sistema nervioso para acelerar desde abajo.",
          steps: [
            "Arranca desde brazos estirados y abdomen en Hollow.",
            "Tira con máxima intención de velocidad hacia abajo y ligeramente atrás (en forma de C).",
            "Toca el pecho alto con la barra y baja con control.",
            "Pausa 1 segundo abajo entre cada repetición."
          ],
          do: ["Máxima velocidad en cada rep", "Descanso real de 3 min", "Tira ligeramente hacia atrás"],
          dont: ["Entrenar fatigado hasta el fallo", "Subir recto pegando la cara en la barra"],
          failTip: "Si en la rep 4 pierdes explosividad, para la serie. Aquí importa la velocidad, no morir por volumen."
        },
        {
          level: 3,
          name: "Dominadas explosivas altas (esternón/ombligo)",
          sets: 5,
          target: "3-5 reps",
          unit: "reps",
          goal: "4 × 5 reps al esternón",
          goalNum: 5,
          rest: 180,
          isometric: false,
          anim: "pullup_high",
          why: "Si logras subir la barra hasta las costillas bajas, ya tienes altura de sobra para pasar el pecho por encima.",
          steps: [
            "Agarre firme un poco más arriba sobre la barra (sin llegar a false grip doloroso).",
            "Inicia un leve péndulo controlado llevando pies apenas adelante.",
            "Acelera tirando fuerte hacia tu cadera/esternón.",
            "Controla la bajada sin desplomarte."
          ],
          do: ["Empujar la barra hacia la cadera", "Codos rápidos atrás", "Descansar 3 minutos"],
          dont: ["Doblar rodillas para patear", "Hacer más de 5 reps lentas"],
          failTip: "Grábate de lado con el celular para ver realmente hasta qué altura llega la barra."
        },
        {
          level: 4,
          name: "Transición negativa controlada",
          sets: 4,
          target: "4-5 reps",
          unit: "reps",
          goal: "4 × 5 bajadas de 4 s",
          goalNum: 5,
          rest: 180,
          isometric: false,
          anim: "mu_negative",
          why: "Enseña a tus muñecas, codos y hombros exactamente cómo girar sobre la barra durante el paso más difícil del truco.",
          steps: [
            "Sube arriba de la barra usando un banco o salto.",
            "Baja el fondo hasta que el pecho roce la barra.",
            "Inclina ligeramente el pecho adelante mientras giras los codos hacia abajo y atrás en 4 segundos.",
            "Termina colgado en dominada controlada."
          ],
          do: ["Bajar en 4 segundos reales", "Pegar el pecho a la barra al girar"],
          dont: ["Dejarte caer de golpe en la transición", "Separar los codos hacia afuera"],
          failTip: "Si te desplomas al girar, hazlo en una barra más baja apoyando ligeramente la punta de un pie."
        },
        {
          level: 5,
          name: "Muscle Up asistido (banda o kip suave)",
          sets: 4,
          target: "2-3 reps",
          unit: "reps",
          goal: "3 × 3 reps limpias",
          goalNum: 3,
          rest: 180,
          isometric: false,
          anim: "mu_band",
          why: "Une por primera vez el tirón explosivo, la transición y el fondo en un solo gesto continuo.",
          steps: [
            "Coloca una banda elástica o haz un balanceo corto con cuerpo recto.",
            "En el punto máximo adelante, tira fuerte hacia el abdomen.",
            "Apenas el pecho pase la altura de la barra, mete cabeza y hombros hacia adelante rápido.",
            "Empuja el fondo hasta bloquear brazos arriba."
          ],
          do: ["Meter el pecho rápido sobre la barra", "Subir con ambos brazos a la vez"],
          dont: ["Subir un codo primero (chicken wing)", "Patear con rodillas dobladas"],
          failTip: "Evita el 'chicken wing' (subir un brazo antes que el otro): lastima el hombro. Mejor usa banda un poco más fuerte."
        },
        {
          level: 6,
          name: "Muscle Up estricto en barra",
          sets: 4,
          target: "2-4 reps",
          unit: "reps",
          goal: "Dominado",
          goalNum: 4,
          rest: 180,
          isometric: false,
          anim: "muscle_up",
          why: "Objetivo cumplido: control total de subida explosiva, transición simétrica y empuje limpio.",
          steps: [
            "Cuerpo en línea recta con piernas juntas.",
            "Tirón explosivo en arco alrededor de la barra.",
            "Transición fluida metiendo el pecho encima y empuje limpio a bloqueo."
          ],
          do: ["Piernas juntas y rectas", "Transición simultánea"],
          dont: ["Golpear las costillas contra la barra"],
          failTip: "Mantén la calidad técnica: 2 repeticiones limpias valen más que 5 con trampa."
        }
      ]
    },

    l_sit: {
      id: "l_sit",
      name: "L-Sit (Paralelas → Suelo)",
      subtitle: "Empuje escapular hacia abajo + compresión de core",
      videoId: "l_sit",
      levels: [
        {
          level: 1,
          name: "Soporte elevado en paralelas/sillas",
          sets: 3,
          target: "25-30 s",
          unit: "seg",
          goal: "3 × 30 s",
          goalNum: 30,
          rest: 90,
          isometric: true,
          defaultTimer: 30,
          anim: "lsit_support",
          why: "Construye la fuerza de depresión escapular (empujar el suelo fuerte hacia abajo) sin la cual tus pies nunca despegan.",
          steps: [
            "Apoya tus manos en paralelas bajas o dos sillas muy firmes.",
            "Bloquea los codos al 100% y empuja tus hombros hacia abajo, lejos de las orejas.",
            "Sostén el cuerpo firme con abdomen apretado."
          ],
          do: ["Codos 100% rectos", "Cuello largo (hombros abajo)"],
          dont: ["Hundirte entre los hombros", "Doblar codos"],
          failTip: "Si tiemblas rápido, haz series de 15 s perfectas y suma 5 s cada semana."
        },
        {
          level: 2,
          name: "En paralelas: 1 pie arriba",
          sets: 4,
          target: "12-15 s/lado",
          unit: "seg",
          goal: "4 × 15 s por pierna",
          goalNum: 15,
          rest: 90,
          isometric: true,
          defaultTimer: 15,
          anim: "lsit_p_one",
          why: "Enseña a tus flexores de cadera y abdomen a comprimir una pierna estirada mientras el otro pie te da mínima asistencia.",
          steps: [
            "En paralelas, empuja hombros hacia abajo.",
            "Estira una pierna al frente y súbela paralela al suelo; el otro talón roza el piso apenas.",
            "Cambia de pierna en cada mitad o serie."
          ],
          do: ["Rodilla estirada y punta del pie extendida", "Hombros empujando abajo"],
          dont: ["Echar el torso muy atrás", "Apoyar todo el peso en el pie del piso"],
          failTip: "Si te acalambra el cuádriceps, es normalísimo al inicio: estira pica al final de la sesión."
        },
        {
          level: 3,
          name: "En paralelas: Tuck L-Sit (rodillas al pecho)",
          sets: 4,
          target: "15-20 s",
          unit: "seg",
          goal: "4 × 20 s",
          goalNum: 20,
          rest: 90,
          isometric: true,
          defaultTimer: 20,
          anim: "lsit_p_tuck",
          why: "Primera suspensión completa de tu peso en el aire con brazos rectos.",
          steps: [
            "Apoya manos en paralelas, bloquea codos y baja hombros.",
            "Sube ambas rodillas pegadas al pecho.",
            "Mantén la cadera ligeramente hacia atrás entre tus manos."
          ],
          do: ["Rodillas bien arriba", "Brazos totalmente bloqueados"],
          dont: ["Dejar caer la cadera abajo", "Aguantar la respiración"],
          failTip: "Concéntrate en empujar las paralelas hacia el piso como si quisieras hundirlas."
        },
        {
          level: 4,
          name: "L-Sit completo en paralelas",
          sets: 4,
          target: "10-15 s",
          unit: "seg",
          goal: "4 × 15 s",
          goalNum: 15,
          rest: 90,
          isometric: true,
          defaultTimer: 15,
          anim: "lsit_p_full",
          why: "Dominas el L-Sit elevado antes de pasar a la exigencia extra del suelo plano.",
          steps: [
            "Desde Tuck L-Sit, estira ambas piernas juntas al frente.",
            "Mantén pies a la altura de la cadera (90° reales).",
            "Aprieta cuádriceps y abdomen continuamente."
          ],
          do: ["Piernas juntas y totalmente estiradas", "Hombros deprimidos"],
          dont: ["Doblar rodillas para aguantar más", "Hundir hombros"],
          failTip: "Si las piernas bajan por debajo de la horizontal, estira una pierna y deja la otra recogida como puente."
        },
        {
          level: 5,
          name: "En el suelo: Tuck L-Sit",
          sets: 4,
          target: "10-15 s",
          unit: "seg",
          goal: "4 × 15 s",
          goalNum: 15,
          rest: 90,
          isometric: true,
          defaultTimer: 15,
          anim: "lsit_f_tuck",
          why: "En el piso no hay margen debajo de tus pies: obliga a un empuje escapular máximo.",
          steps: [
            "Sentado en el piso, coloca palmas a los lados de los muslos (dedos al frente o 30° afuera).",
            "Empuja el piso tan fuerte que despeguen glúteos y pies con rodillas recogidas."
          ],
          do: ["Empujar fuerte con palmas planas", "Cadera lo más alta posible"],
          dont: ["Poner manos demasiado atrás de los glúteos"],
          failTip: "Practica 2 minutos de estiramiento Pike antes si sientes que tus piernas chocan con el piso."
        },
        {
          level: 6,
          name: "En el suelo: 1 pierna estirada",
          sets: 4,
          target: "10-12 s/lado",
          unit: "seg",
          goal: "4 × 12 s por lado",
          goalNum: 12,
          rest: 90,
          isometric: true,
          defaultTimer: 12,
          anim: "lsit_f_one",
          why: "Último puente hacia el L-Sit plano en suelo.",
          steps: [
            "Despega en Tuck en el suelo y extiende una sola pierna al frente.",
            "Evita que el talón toque el piso."
          ],
          do: ["Alternar lados por igual", "Empuje constante de hombros"],
          dont: ["Inclinar el torso hacia un costado"],
          failTip: "Si roza el talón, coloca manos un par de centímetros más adelante hacia tus rodillas."
        },
        {
          level: 7,
          name: "L-Sit completo en el suelo",
          sets: 3,
          target: "10-15 s",
          unit: "seg",
          goal: "Dominado (3 × 15 s)",
          goalNum: 15,
          rest: 90,
          isometric: true,
          defaultTimer: 15,
          anim: "lsit_f_full",
          why: "Objetivo cumplido: compresión pura y empuje escapular sólido sobre el piso.",
          steps: [
            "Palmas firmes a los lados de los muslos.",
            "Empuja el piso, despega glúteos y mantén ambas piernas estiradas en el aire."
          ],
          do: ["Pies juntos y en punta", "Brazos rectos"],
          dont: ["Encorvar el cuello hacia los hombros"],
          failTip: "Mantén 2 sesiones semanales de mantenimiento para no perder flexibilidad activa."
        }
      ]
    },

    dragon_flag: {
      id: "dragon_flag",
      name: "Dragon Flag",
      subtitle: "Fuerza anti-extensión brutal de abdomen y dorsales",
      videoId: "dragon_flag",
      levels: [
        {
          level: 1,
          name: "Elevaciones de piernas acostado",
          sets: 3,
          target: "12-15 reps",
          unit: "reps",
          goal: "3 × 15 reps lentas",
          goalNum: 15,
          rest: 90,
          isometric: false,
          anim: "df_legraise",
          why: "Aprende a mantener la espalda baja 100% pegada al banco/piso mientras las piernas hacen palanca.",
          steps: [
            "Acostado boca arriba en un banco o colchoneta, agárrate fuerte detrás de tu cabeza.",
            "Sube las piernas estiradas a 90° y bájalas despacio en 3 segundos.",
            "Detén la bajada justo antes de que tu espalda baja quiera despegarse."
          ],
          do: ["Lumbar siempre pegada al banco", "Bajada lenta y controlada"],
          dont: ["Arquear la espalda baja al bajar", "Dejar caer los talones de golpe"],
          failTip: "Si se arquea la lumbar, flexiona un poco las rodillas hasta ganar fuerza."
        },
        {
          level: 2,
          name: "Vela / Elevación de cadera vertical",
          sets: 3,
          target: "10-12 reps",
          unit: "reps",
          goal: "3 × 12 reps controladas",
          goalNum: 12,
          rest: 120,
          isometric: false,
          anim: "df_candle",
          why: "Enseña a apoyar el peso en los omóplatos (nunca en el cuello) y a activar los dorsales sujetando el banco.",
          steps: [
            "Con piernas verticales hacia el techo, empuja los pies recto hacia arriba despegando cadera y espalda media.",
            "Queda apoyado únicamente sobre la parte alta de tus omóplatos.",
            "Baja vértebra por vértebra manteniendo las piernas siempre verticales."
          ],
          do: ["Apoyo en omóplatos/hombros", "Piernas rectas al techo"],
          dont: ["Cargar peso en el cuello", "Lanzar las piernas hacia tu cara"],
          failTip: "Aprieta fuerte el banco con las manos: los dorsales hacen la mitad del trabajo."
        },
        {
          level: 3,
          name: "Negativa en Tuck (rodillas recogidas)",
          sets: 4,
          target: "5-6 reps",
          unit: "reps",
          goal: "4 × 6 bajadas de 5 s",
          goalNum: 6,
          rest: 120,
          isometric: false,
          anim: "df_tuck",
          why: "Primera palanca real de Dragon Flag en versión corta y segura para tu espalda.",
          steps: [
            "Sube a posición de vela apoyado en omóplatos.",
            "Recoge rodillas al pecho, aprieta glúteos y baja el torso como un bloque rígido en 5 segundos.",
            "Cuando la lumbar roce el banco, vuelve a recoger y sube."
          ],
          do: ["Contar 5 segundos reales bajando", "Tensión total de brazos y abdomen"],
          dont: ["Doblar la cadera dejando caer la cola primero"],
          failTip: "Si caes rápido, acerca todavía más las rodillas a tu pecho para acortar la palanca."
        },
        {
          level: 4,
          name: "Negativa a 1 pierna",
          sets: 4,
          target: "4-5 reps/lado",
          unit: "reps",
          goal: "4 × 5 por lado (4 s)",
          goalNum: 5,
          rest: 120,
          isometric: false,
          anim: "df_oneleg",
          why: "Aumenta la palanca de forma gradual sin exigir todavía el peso completo de ambas piernas.",
          steps: [
            "Sube a vela, deja una rodilla recogida y estira la otra pierna completamente.",
            "Baja cuerpo y pierna estirada en línea recta en 4 segundos.",
            "Alterna pierna en cada serie o repetición."
          ],
          do: ["Cadera 100% extendida (aprieta glúteos)", "Bajada uniforme"],
          dont: ["Hacer 'banana' arqueando la espalda baja"],
          failTip: "Graba de costado: si tu cadera se dobla, vuelve 1 semana más al Nivel 3."
        },
        {
          level: 5,
          name: "Negativa Straddle (piernas abiertas en V)",
          sets: 4,
          target: "4-5 reps",
          unit: "reps",
          goal: "4 × 5 bajadas de 4 s",
          goalNum: 5,
          rest: 120,
          isometric: false,
          anim: "df_straddle",
          why: "Abrir las piernas en V acerca el centro de gravedad a los hombros y te prepara directo para el cuerpo recto.",
          steps: [
            "Sube a vela y abre ambas piernas estiradas en una V amplia.",
            "Bloquea glúteos y abdomen, y baja todo el cuerpo recto en 4 segundos hasta casi rozar el banco."
          ],
          do: ["Piernas bien abiertas y rectas", "Cuerpo en tabla"],
          dont: ["Perder la tensión al llegar abajo"],
          failTip: "Cuanto más amplia la V, más manejable la palanca; ciérrala de a poco cada semana."
        },
        {
          level: 6,
          name: "Negativa completa cuerpo recto",
          sets: 4,
          target: "4-5 reps",
          unit: "reps",
          goal: "4 × 5 bajadas de 5 s",
          goalNum: 5,
          rest: 150,
          isometric: false,
          anim: "df_neg",
          why: "Tienes ya la fuerza excéntrica de la Dragon Flag real; solo falta consolidar control abajo.",
          steps: [
            "Sube a vela con piernas juntas y estiradas.",
            "Aprieta glúteos, abdomen y dorsales al máximo.",
            "Desciende como una tabla recta en 5 segundos hasta quedar paralelo al banco."
          ],
          do: ["Línea recta de hombros a tobillos", "Control total en los últimos 20 cm"],
          dont: ["Quebrar la cadera a mitad de bajada"],
          failTip: "Haz pausas de 2 segundos a 45° para destrozar el punto de estancamiento."
        },
        {
          level: 7,
          name: "Dragon Flag completa (subida y bajada)",
          sets: 4,
          target: "3-6 reps",
          unit: "reps",
          goal: "Dominado",
          goalNum: 5,
          rest: 150,
          isometric: false,
          anim: "df_full",
          why: "Objetivo cumplido: control concéntrico y excéntrico de cuerpo completo.",
          steps: [
            "Baja en tabla recta hasta casi tocar el banco sin perder tensión.",
            "Sube de nuevo en línea recta tirando fuerte con dorsales y abdomen."
          ],
          do: ["Cuerpo completamente recto al subir y bajar"],
          dont: ["Apoyar la espalda baja para rebotar"],
          failTip: "Calienta siempre con 1 serie corta de Nivel 3 antes de tirar completas."
        }
      ]
    },

    handstand: {
      id: "handstand",
      name: "Parada de Manos (Handstand)",
      subtitle: "Línea vertical, respiración continua y balance con dedos",
      videoId: "handstand",
      levels: [
        {
          level: 1,
          name: "Pecho a la pared (línea recta)",
          sets: 4,
          target: "20-30 s",
          unit: "seg",
          goal: "4 × 30 s respirando",
          goalNum: 30,
          rest: 90,
          isometric: true,
          defaultTimer: 25,
          anim: "hs_chestwall",
          why: "Pecho a la pared evita el error clásico de arquear la espalda y te enseña la línea real del Handstand.",
          steps: [
            "Coloca manos en el piso dando la espalda a la pared y camina con los pies hacia arriba.",
            "Acerca tus manos hasta quedar a unos 15–20 cm de la pared (nariz y puntas de pies casi la rozan).",
            "Empuja el piso con los hombros, mete el abdomen en Hollow y RESPIRA continuo."
          ],
          do: ["Respirar suave por nariz/boca (evita presión en la cabeza)", "Empujar piso con hombros", "Mirar entre las manos"],
          dont: ["Aguantar el aire", "Arquear la espalda baja"],
          failTip: "Si sientes presión en la cabeza, baja a los 15 s, respira 60 s y asegúrate de NO bloquear la respiración invertido."
        },
        {
          level: 2,
          name: "Salidas de seguridad (Pirouette Bail)",
          sets: 4,
          target: "5 reps limpias",
          unit: "reps",
          goal: "5 salidas seguidas sin miedo",
          goalNum: 5,
          rest: 60,
          isometric: false,
          anim: "hs_bail",
          why: "Quita el miedo a caerte de espalda: sin esto nunca te atreverás a soltar la pared.",
          steps: [
            "Desde pecho a la pared, da un pequeño paso lateral con una mano girando la cadera.",
            "Baja un pie y luego el otro de costado, como el final de una medialuna.",
            "Practica siempre hacia tu lado más cómodo."
          ],
          do: ["Mantener brazo de apoyo bloqueado al girar", "Bajar controlado pie por pie"],
          dont: ["Doblar los codos y desplomarte de panza/espalda"],
          failTip: "Hazlo primero subiendo solo a media altura en la pared hasta automatizar el giro."
        },
        {
          level: 3,
          name: "Heel Pulls (espalda a la pared)",
          sets: 5,
          target: "5-8 s libre",
          unit: "seg",
          goal: "Despegar 8 s presionando dedos",
          goalNum: 8,
          rest: 75,
          isometric: true,
          defaultTimer: 15,
          anim: "hs_heelpull",
          why: "Te enseña el freno principal del equilibrio: presionar el piso con las yemas de los dedos cuando caes hacia la espalda.",
          steps: [
            "Sube dando la espalda a la pared (manos a 15 cm), talones apenas tocando.",
            "En vez de patear, presiona fuerte el piso con las yemas de los dedos (como garras).",
            "Tus talones se despegarán solos; busca quedarte flotando."
          ],
          do: ["Dedos abiertos en garra", "Codos bloqueados", "Corregir desde las manos"],
          dont: ["Patear la pared con fuerza para despegar"],
          failTip: "Si tus talones no despegan, tus hombros están muy atrás: adelántalos apenas sobre tus dedos."
        },
        {
          level: 4,
          name: "Toe Pulls (pecho a la pared)",
          sets: 5,
          target: "5-8 s libre",
          unit: "seg",
          goal: "Despegar 8 s en línea",
          goalNum: 8,
          rest: 75,
          isometric: true,
          defaultTimer: 15,
          anim: "hs_toepull",
          why: "Entrena el otro freno: cuando te caes hacia el lado del abdomen, aflojas dedos y pasas peso a la base de la palma.",
          steps: [
            "Sube pecho a la pared con línea Hollow.",
            "Despega suavemente una punta del pie y luego la otra transfiriendo el peso a las palmas.",
            "Si te pasas hacia atrás, usa tu Pirouette Bail."
          ],
          do: ["Línea recta con glúteos apretados", "Micro-ajustes con dedos y palma"],
          dont: ["Doblar rodillas para buscar equilibrio"],
          failTip: "Entrena siempre fresco al inicio de la sesión: 15 minutos enfocados rinden más que 1 hora cansado."
        },
        {
          level: 5,
          name: "Handstand libre",
          sets: 6,
          target: "15-30 s",
          unit: "seg",
          goal: "Dominado (15-30 s consistentes)",
          goalNum: 20,
          rest: 90,
          isometric: true,
          defaultTimer: 20,
          anim: "hs_free",
          why: "Objetivo cumplido: equilibrio real en el espacio sin apoyos.",
          steps: [
            "Patea suave buscando juntar piernas arriba sin golpear.",
            "Aprieta glúteos, empuja piso con hombros y corrige solo con yemas de dedos y palmas."
          ],
          do: ["Mirada fija en un punto entre tus manos", "Respiración fluida"],
          dont: ["Mirar hacia adelante levantando la barbilla"],
          failTip: "Si en una serie fallas 3 intentos seguidos, descansa 90 segundos completos antes de volver."
        }
      ]
    },

    elbow_lever: {
      id: "elbow_lever",
      name: "Rana → Elbow Lever",
      subtitle: "Equilibrio sobre manos y base de empuje inclinado",
      videoId: "elbow_lever",
      levels: [
        {
          level: 1,
          name: "Postura de la Rana (Frog Stand)",
          sets: 4,
          target: "15-30 s",
          unit: "seg",
          goal: "4 × 25 s estables",
          goalNum: 25,
          rest: 90,
          isometric: true,
          defaultTimer: 25,
          anim: "frog_stand",
          why: "Aprende a inclinar tu centro de gravedad hacia adelante sobre las manos y frenar con los dedos.",
          steps: [
            "En cuclillas, apoya manos en el suelo al ancho de hombros con dedos abiertos.",
            "Apoya la parte interna de tus rodillas sobre la parte externa/trasera de tus codos.",
            "Inclínate lentamente hacia adelante mirando un poco al frente hasta que los pies floten."
          ],
          do: ["Dedos activos frenando hacia adelante", "Inclinación suave y progresiva"],
          dont: ["Saltar con los pies para despegar", "Mirar abajo entre tus rodillas"],
          failTip: "Pon un cojín delante de tu cara los primeros días para inclinarte sin miedo."
        },
        {
          level: 2,
          name: "Elbow Lever en Tuck",
          sets: 4,
          target: "12-15 s",
          unit: "seg",
          goal: "4 × 15 s",
          goalNum: 15,
          rest: 90,
          isometric: true,
          defaultTimer: 15,
          anim: "elbow_tuck",
          why: "Encuentra el punto exacto donde tus codos se clavan bajo el abdomen/costillas sosteniendo todo tu peso.",
          steps: [
            "Gira las manos 45°–90° hacia afuera (dedos apuntando a los lados/atrás para cuidar muñecas).",
            "Dobla codos y mételos pegados al centro de tu abdomen (junto al ombligo).",
            "Inclínate adelante y despega las rodillas recogidas."
          ],
          do: ["Manos giradas hacia afuera", "Codos bien metidos bajo el torso"],
          dont: ["Apoyar codos en las costillas flotantes si duele", "Dejar los codos abiertos afuera"],
          failTip: "Si molesta el abdomen, prueba ajustar los codos 2 cm más arriba o más abajo hasta encontrar el 'estante' firme."
        },
        {
          level: 3,
          name: "Elbow Lever completo (piernas estiradas)",
          sets: 4,
          target: "10-15 s",
          unit: "seg",
          goal: "4 × 15 s horizontales",
          goalNum: 15,
          rest: 90,
          isometric: true,
          defaultTimer: 15,
          anim: "elbow_full",
          why: "El truco completo: cuerpo horizontal suspendido sobre las manos con piernas extendidas.",
          steps: [
            "Coloca los codos firmes bajo el abdomen como en Nivel 2.",
            "Inclina cabeza/pecho ligeramente adelante mientras extiendes ambas piernas atrás juntas.",
            "Aprieta glúteos y lumbar para mantener el cuerpo horizontal."
          ],
          do: ["Glúteos y piernas tensas", "Cuerpo paralelo al piso"],
          dont: ["Dejar caer los pies al piso por falta de inclinación"],
          failTip: "Al principio extiende las piernas abiertas en V (straddle); es más fácil de equilibrar antes de juntarlas."
        },
        {
          level: 4,
          name: "Bonus: Tuck Planche (brazos rectos)",
          sets: 4,
          target: "8-10 s",
          unit: "seg",
          goal: "4 × 10 s brazos bloqueados",
          goalNum: 10,
          rest: 120,
          isometric: true,
          defaultTimer: 10,
          anim: "tuck_planche",
          why: "Siguiente frontera a largo plazo: suspensión pura con codos 100% bloqueados y escápulas protraídas.",
          steps: [
            "Manos en paralelas o suelo (dedos 45° afuera), codos bloqueados al 100%.",
            "Empuja el piso redondeando la espalda alta (protracción).",
            "Inclina hombros bien por delante de las manos hasta despegar rodillas al pecho."
          ],
          do: ["Codos totalmente rectos", "Hombros muy adelantados"],
          dont: ["Doblar codos para facilitar la subida"],
          failTip: "Si no despegas aún, haz inclinaciones de planche (Planche Leans) aguantando 20 s."
        }
      ]
    }
  };

  /* ---------- BLOQUES DE CALENTAMIENTO Y FLEXIBILIDAD (EJERCICIOS INDIVIDUALES) ---------- */
  const WARMUP_UPPER = {
    id: "warmup_upper",
    phase: "Calentamiento",
    name: "Calentamiento General y Muñecas (15 min)",
    mode: "checklist",
    duration: "15 min",
    defaultTimer: 25,
    anim: "cardio_jacks",
    videoId: "warmup_wrists",
    why: "Sube temperatura, lubrica hombros/codos y blinda tus muñecas antes de cargar peso corporal. Cada ejercicio tiene su propia animación y guía.",
    items: [
      {
        id: "wu_cardio",
        name: "Jumping Jacks o cuerda suave",
        cue: "3 min suaves hasta entrar en calor",
        defaultTimer: 60,
        anim: "cardio_jacks",
        videoId: "warmup_mob",
        why: "Eleva la temperatura corporal y el flujo sanguíneo a músculos y tendones sin cansarte.",
        steps: [
          "Salta suave abriendo piernas y llevando brazos sobre la cabeza.",
          "Mantén un ritmo fluido donde puedas hablar sin ahogarte durante 3 minutos."
        ],
        do: ["Aterrizaje suave en puntas", "Respiración fluida"],
        dont: ["Cansarte antes de empezar fuerza"]
      },
      {
        id: "wu_shoulders",
        name: "Dislocaciones de hombro (palo o banda)",
        cue: "10 reps adelante + 10 atrás · codos rectos",
        defaultTimer: 30,
        anim: "mob_shoulders",
        videoId: "warmup_mob",
        why: "Abre pecho y cápsula del hombro para dominadas, fondos y Handstand.",
        steps: [
          "Sujeta un palo de escoba o banda elástica con agarre bien amplio.",
          "Sube los brazos por encima de la cabeza hasta tocar la espalda baja SIN doblar codos y regresa al frente."
        ],
        do: ["Codos 100% rectos todo el recorrido", "Agarre cómodo sin dolor"],
        dont: ["Doblar un codo para pasar atrás", "Arquear la espalda baja"]
      },
      {
        id: "wu_elbows",
        name: "Círculos de codos",
        cue: "10 hacia adentro + 10 hacia afuera",
        defaultTimer: 20,
        anim: "mob_elbows",
        videoId: "warmup_mob",
        why: "Lubrica el tendón del bíceps y la articulación del codo antes de tirar y empujar.",
        steps: [
          "Eleva los brazos en cruz (hombros quietos a 90°).",
          "Dibuja círculos amplios y lentos únicamente con los antebrazos hacia adentro y luego hacia afuera."
        ],
        do: ["Hombros fijos", "Movimiento amplio y lento"],
        dont: ["Sacudir los brazos rápido sin control"]
      },
      {
        id: "wu_scap_pull",
        name: "Scapular Pull-Ups (Colgado en barra)",
        cue: "10 reps lentas · brazos 100% estirados",
        defaultTimer: 30,
        anim: "scap_pull",
        videoId: "warmup_mob",
        why: "Despierta el trapecio inferior y enseña a iniciar toda dominada desde los omóplatos.",
        steps: [
          "Cuélgate de la barra dejando subir los hombros hacia las orejas.",
          "Sin doblar los codos, baja los hombros separándolos de las orejas, aguanta 1 s arriba y vuelve a soltar."
        ],
        do: ["Codos completamente bloqueados", "Pausa de 1 s con pecho abierto"],
        dont: ["Flexionar los brazos como media dominada"]
      },
      {
        id: "wu_scap_push",
        name: "Scapular Push-Ups (En plancha)",
        cue: "10 reps lentas · empuja y junta omóplatos",
        defaultTimer: 30,
        anim: "scap_push",
        videoId: "warmup_mob",
        why: "Activa el serrato anterior (vital para Handstand, Planche y cuidar hombros en flexiones).",
        steps: [
          "En posición de plancha con brazos rectos y abdomen firme.",
          "Hunde el pecho juntando los omóplatos atrás, y luego empuja fuerte el piso separándolos (redondea espalda alta)."
        ],
        do: ["Codos 100% rectos todo el tiempo", "Abdomen estable"],
        dont: ["Dejar caer la cadera", "Doblar los codos"]
      },
      {
        id: "wu_catcamel",
        name: "Gato-Camello (Movilidad de columna)",
        cue: "10 ciclos lentos en 4 apoyos",
        defaultTimer: 30,
        anim: "cat_camel",
        videoId: "warmup_mob",
        why: "Desbloquea vértebra por vértebra la columna lumbar y dorsal antes de Hollow, Puente o cargas.",
        steps: [
          "En 4 apoyos (manos bajo hombros, rodillas bajo cadera).",
          "Exhala empujando el piso y redondeando toda la espalda hacia el techo (Gato).",
          "Inhala hundiendo el abdomen y abriendo el pecho hacia adelante (Camello)."
        ],
        do: ["Coordinar con la respiración", "Mover lumbar y dorsal suave"],
        dont: ["Rebotar rápido", "Forzar el cuello hacia atrás"]
      },
      {
        id: "wu_ankle",
        name: "Movilidad de tobillos contra pared",
        cue: "10 reps por pie · talón siempre pegado",
        defaultTimer: 30,
        anim: "mob_ankle",
        videoId: "warmup_mob",
        why: "Mantiene tobillos flexibles para sentadillas, saltos y caídas acrobáticas limpias.",
        steps: [
          "Coloca la punta de un pie a unos 8–10 cm de una pared.",
          "Lleva la rodilla hacia adelante intentando tocar la pared SIN que el talón se despegue del piso."
        ],
        do: ["Talón 100% pegado al suelo", "Rodilla alineada con el segundo dedo"],
        dont: ["Levantar el talón para llegar a la pared"]
      },
      {
        id: "wu_wrist_rocks",
        name: "Muñecas 1: Balanceos y círculos en 4 apoyos",
        cue: "15 balanceos adelante/atrás + 10 círculos/lado",
        defaultTimer: 30,
        anim: "wrist_rocks",
        videoId: "warmup_wrists",
        why: "Prepara la extensión de muñeca con carga progresiva controlada por tus rodillas.",
        steps: [
          "En 4 apoyos con palmas planas y dedos bien abiertos (codos rectos).",
          "Lleva tus hombros adelante superando la línea de tus muñecas y vuelve atrás (15 reps), luego haz círculos amplios (10 por lado)."
        ],
        do: ["Regular el peso acercando o alejando rodillas", "Codos bloqueados"],
        dont: ["Despegar la base de la palma al ir adelante"]
      },
      {
        id: "wu_wrist_rev",
        name: "Muñecas 2: Estiramiento inverso (dedos atrás)",
        cue: "25 s sostenidos · dedos mirando a tus rodillas",
        defaultTimer: 25,
        anim: "wrist_reverse",
        videoId: "warmup_wrists",
        why: "Estira flexores de antebrazo y previene sobrecarga en Handstand y Pseudo-Planche.",
        steps: [
          "En 4 apoyos, gira las manos para que los dedos apunten hacia tus rodillas.",
          "Con codos rectos, lleva la cadera hacia atrás lentamente hasta sentir tensión suave en el antebrazo y sostén 25 s."
        ],
        do: ["Tensión suave y progresiva", "Respirar tranquilo"],
        dont: ["Despegar el talón de la palma", "Forzar hasta sentir dolor agudo"]
      },
      {
        id: "wu_wrist_palm",
        name: "Muñecas 3: Palm Lifts (Despegar palmas)",
        cue: "15 reps controladas · fortalece flexores",
        defaultTimer: 25,
        anim: "wrist_palmlifts",
        videoId: "warmup_wrists",
        why: "Fortalece directamente los dedos y muñecas para frenar caídas en Handstand y Rana.",
        steps: [
          "En 4 apoyos con codos rectos y nudillos pegados al suelo.",
          "Eleva la base de las palmas dejando dedos y nudillos firmes en el piso, y baja lento sin golpear."
        ],
        do: ["Subir y bajar con control", "Codos totalmente rectos"],
        dont: ["Doblar codos para facilitar la subida"]
      },
      {
        id: "wu_wrist_dorsal",
        name: "Muñecas 4: Apoyo dorsal suave",
        cue: "10 reps muy suaves · intenta cerrar puños",
        defaultTimer: 20,
        anim: "wrist_dorsal",
        videoId: "warmup_wrists",
        why: "Acondiciona la cara posterior de la muñeca (extensores) de forma segura sin sobrecarga.",
        steps: [
          "Arrodillado con poco peso adelante, apoya suavemente el DORSO de las manos en el suelo (dedos hacia ti).",
          "Con codos rectos, intenta cerrar y abrir los puños lentamente 10 veces."
        ],
        do: ["Cargar muy poco peso (rodillas cerca)", "Cero dolor articular"],
        dont: ["Hacer esto en plancha completa cargando todo tu cuerpo"]
      },
      {
        id: "wu_hollow",
        name: "Activación Core 1: Hollow Body",
        cue: "1 × 20 s · lumbar 100% aplastada al piso",
        defaultTimer: 20,
        anim: "hollow_hold",
        videoId: "hollow_body",
        why: "Conecta el abdomen con la pelvis para que todo tu cuerpo actúe como un bloque firme.",
        steps: [
          "Boca arriba, aplasta la espalda baja contra el suelo.",
          "Eleva omóplatos y pies estirados sosteniendo 20 s sin fatigarte."
        ],
        do: ["Lumbar totalmente pegada al suelo"],
        dont: ["Llegar al fallo antes de entrenar"]
      },
      {
        id: "wu_revplank",
        name: "Activación Core 2: Plancha Invertida",
        cue: "1 × 20 s · glúteos apretados y pecho abierto",
        defaultTimer: 20,
        anim: "reverse_plank",
        videoId: "reverse_plank",
        why: "Despierta glúteos, espalda baja y abre hombros antes de tirar o empujar.",
        steps: [
          "Sentado con piernas estiradas, manos bajo hombros.",
          "Sube la cadera en línea recta apretando glúteos durante 20 s."
        ],
        do: ["Cuerpo recto y glúteos activos"],
        dont: ["Dejar caer la cabeza totalmente atrás"]
      }
    ]
  };

  const FLEX_UPPER = {
    id: "flex_upper",
    phase: "Flexibilidad",
    name: "Flexibilidad de Tren Superior y Hombros (15 min)",
    mode: "checklist",
    duration: "15 min",
    defaultTimer: 45,
    anim: "flex_chest",
    videoId: "flex_upper",
    why: "Abrir pecho, dorsales y hombros desbloquea tu línea de Handstand, protege el manguito rotador y facilita la ondulación de Mariposa.",
    items: [
      {
        id: "fu_chest",
        name: "Estiramiento de pecho en marco de puerta",
        cue: "45 s por lado · gira el torso al lado opuesto",
        defaultTimer: 45,
        anim: "flex_chest",
        videoId: "flex_upper",
        why: "Libera el pectoral acortado por flexiones, fondos y estar sentado.",
        steps: [
          "Apoya el antebrazo en un marco de puerta o pared a 90°.",
          "Da un paso suave hacia adelante y gira el pecho ligeramente al lado contrario."
        ],
        do: ["Respirar profundo y exhalar lento"],
        dont: ["Forzar hasta sentir hormigueo en los dedos"]
      },
      {
        id: "fu_puppy",
        name: "Postura del Cachorro (Puppy Pose)",
        cue: "60 s · clave para Handstand y Mariposa",
        defaultTimer: 60,
        anim: "flex_puppy",
        videoId: "flex_upper",
        why: "Abre flexión de hombros y extensión torácica a la vez, exactamente lo que exige un Handstand recto.",
        steps: [
          "De rodillas, deja la cadera justo encima de las rodillas (sin sentarte atrás).",
          "Camina con las manos bien al frente y deja que tu pecho y axilas se hundan hacia el suelo."
        ],
        do: ["Relajar axilas hacia el suelo", "Exhalar para ceder 1 cm más"],
        dont: ["Sentarte sobre los talones"]
      },
      {
        id: "fu_lats",
        name: "Estiramiento de dorsales en poste/marco",
        cue: "45 s · cadera atrás, torso se hunde",
        defaultTimer: 45,
        anim: "flex_lat",
        videoId: "flex_upper",
        why: "Suelta la tensión de los dorsales tras dominadas, Muscle Up o natación.",
        steps: [
          "Sujeta un poste o marco a la altura del pecho.",
          "Lleva la cadera hacia atrás dejando caer el torso entre tus brazos estirados."
        ],
        do: ["Sentir el estiramiento a lo largo del costado"],
        dont: ["Tensar el cuello"]
      },
      {
        id: "fu_wrists",
        name: "Estiramiento de antebrazos y muñecas",
        cue: "30 s palmas arriba + 30 s palmas abajo",
        defaultTimer: 30,
        anim: "flex_wrist",
        videoId: "warmup_wrists",
        why: "Descarga los flexores y extensores del antebrazo después del trabajo de agarre y curls.",
        steps: [
          "Extiende un brazo al frente con codo recto.",
          "Con la otra mano jala suavemente los dedos hacia ti 30 s con palma arriba y 30 s con palma abajo."
        ],
        do: ["Tensión suave y sostenida"],
        dont: ["Tirar bruscamente de los dedos"]
      }
    ]
  };

  const FLEX_LOWER = {
    id: "flex_lower",
    phase: "Flexibilidad",
    name: "Flexibilidad de Tren Inferior y Espalda (15 min)",
    mode: "checklist",
    duration: "15 min",
    defaultTimer: 60,
    anim: "flex_psoas",
    videoId: "flex_lower",
    why: "Ganar flexibilidad en isquiotibiales y cadera hace el L-Sit muchísimo más fácil y cuida tu espalda baja en piernas y puente.",
    items: [
      {
        id: "fl_psoas",
        name: "Zancada baja de Psoas (Couch Stretch)",
        cue: "60 s por lado · aprieta el glúteo de atrás",
        defaultTimer: 60,
        anim: "flex_psoas",
        videoId: "flex_lower",
        why: "Libera flexores de cadera acortados y mejora la extensión para Puente y Dragon Flag.",
        steps: [
          "Apoya la rodilla trasera en colchoneta y pie delantero firme al frente.",
          "Aprieta el glúteo de atrás y empuja suavemente la cadera hacia adelante manteniendo el torso erguido."
        ],
        do: ["Torso erguido y glúteo trasero apretado"],
        dont: ["Arquear la espalda baja en exceso"]
      },
      {
        id: "fl_pike",
        name: "Pica sentado (Pike Stretch)",
        cue: "60 s · indispensable para el L-Sit",
        defaultTimer: 60,
        anim: "flex_pike",
        videoId: "flex_lower",
        why: "Alarga isquiotibiales para que puedas subir las piernas en el L-Sit sin que tire la parte trasera del muslo.",
        steps: [
          "Sentado con piernas estiradas juntas al frente.",
          "Inclínate desde la cadera buscando acercar el abdomen a los muslos, no la frente a las rodillas."
        ],
        do: ["Espalda lo más larga posible", "Puntas de pies activas"],
        dont: ["Encorvar solo la espalda alta"]
      },
      {
        id: "fl_butterfly",
        name: "Mariposa (Aductores)",
        cue: "60 s · plantas juntas, rodillas hacia el piso",
        defaultTimer: 60,
        anim: "flex_butterfly",
        videoId: "flex_lower",
        why: "Abre la ingle y mejora la movilidad lateral de cadera.",
        steps: [
          "Junta las plantas de los pies cerca de la cadera.",
          "Con la espalda recta, deja bajar las rodillas hacia el suelo ayudándote con la exhalación."
        ],
        do: ["Respiración lenta para soltar tensión"],
        dont: ["Rebotar fuerte con las rodillas"]
      },
      {
        id: "fl_pancake",
        name: "Pancake (Piernas abiertas en V)",
        cue: "60 s · camina con manos al frente",
        defaultTimer: 60,
        anim: "flex_pancake",
        videoId: "flex_lower",
        why: "Movilidad combinada de aductores e isquiotibiales (clave para Straddle Dragon Flag y prensa en Handstand).",
        steps: [
          "Sentado con las piernas abiertas lo más amplio que puedas cómodamente.",
          "Rota la pelvis hacia adelante y camina con las manos al frente manteniendo la espalda larga."
        ],
        do: ["Rotar pelvis adelante", "Rodillas mirando al techo"],
        dont: ["Dejar caer las rodillas hacia adentro"]
      },
      {
        id: "fl_cobra",
        name: "Cobra / Esfinge (Extensión de espalda)",
        cue: "45 s · prepara hombros y columna para el Puente",
        defaultTimer: 45,
        anim: "flex_cobra",
        videoId: "bridge",
        why: "Abre abdomen y columna torácica preparando el arco de espalda de forma segura.",
        steps: [
          "Boca abajo, apoya antebrazos (Esfinge) o palmas (Cobra) y eleva el pecho.",
          "Aleja los hombros de las orejas y respira profundo."
        ],
        do: ["Abrir el pecho, hombros abajo"],
        dont: ["Pellizcar la zona lumbar"]
      }
    ]
  };

  /* ---------- LOS 7 DÍAS DE LA SEMANA ---------- */
  const DAYS = [
    {
      id: "lunes",
      short: "LUN",
      name: "Lunes",
      focus: "Calistenia Tirón + Muscle Up + L-Sit + Antebrazos",
      duration: "1h 50m",
      type: "workout",
      summary: "Arrancas fresco con explosividad para Muscle Up y L-Sit, luego fuerza pura de espalda y cierre brutal de antebrazos.",
      steps: [
        WARMUP_UPPER,
        {
          id: "lun_mu",
          phase: "Habilidad · Escalera",
          mode: "ladder",
          ladderId: "muscle_up"
        },
        {
          id: "lun_lsit",
          phase: "Habilidad · Escalera",
          mode: "ladder",
          ladderId: "l_sit"
        },
        {
          id: "lun_pullups",
          phase: "Fuerza Principal",
          name: "Dominadas Estrictas (Agarre prono)",
          mode: "strength",
          sets: 4,
          target: "6-10 reps",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 150,
          anim: "pullup_strict",
          videoId: "pullup",
          why: "Base de fuerza y volumen para espalda, bíceps y transferencia directa a cualquier truco en barra.",
          steps: [
            "Agarre prono (palmas mirando al frente) al ancho de tus hombros.",
            "Sube llevando el pecho a la barra con codos a 45° adelante.",
            "Baja lento hasta estirar brazos por completo sin perder tensión en los hombros."
          ],
          do: ["Rango completo abajo y arriba", "Codos a 45°", "Cuerpo estable"],
          dont: ["Hacer medias repeticiones", "Impulsarte con las piernas"],
          failTip: "Si en la serie 3 o 4 ya no pasas de 5 reps, descansa 15 s y completa con 2 negativas lentas."
        },
        {
          id: "lun_rows",
          phase: "Fuerza Principal",
          name: "Remos Invertidos (Australian Pull-ups)",
          mode: "strength",
          sets: 4,
          target: "10-12 reps",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 120,
          anim: "australian_row",
          videoId: "australian_row",
          why: "Equilibra la postura de los hombros trabajando espalda media y trapecio inferior (antídoto contra dolor de hombro).",
          steps: [
            "Colócate debajo de una barra baja o mesa muy firme, cuerpo recto como tabla.",
            "Jala llevando el pecho a tocar la barra y aprieta omóplatos 1 segundo arriba.",
            "Baja controlado sin dejar caer la cadera."
          ],
          do: ["Cuerpo totalmente recto", "Pausa de 1 s arriba tocando pecho"],
          dont: ["Doblar la cadera dejando caer los glúteos", "Adelantar la cabeza"],
          failTip: "Si te resulta muy fácil, sube los pies sobre una silla para quedar horizontal."
        },
        {
          id: "lun_hangleg",
          phase: "Core + Agarre",
          name: "Elevaciones de rodillas/piernas colgado",
          mode: "strength",
          sets: 3,
          target: "8-12 reps",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 90,
          anim: "hanging_knee",
          videoId: "hanging_leg",
          why: "Fortalece abdomen inferior, flexores de cadera para el L-Sit y resistencia de agarre al mismo tiempo.",
          steps: [
            "Cuelga firme sin balancearte.",
            "Sube rodillas al pecho (o piernas rectas) enrollando la pelvis hacia arriba al final.",
            "Baja despacio frenando el balanceo antes de la siguiente repetición."
          ],
          do: ["Enrollar la pelvis arriba", "Frenar el péndulo abajo"],
          dont: ["Columpiarte usando inercia"],
          failTip: "Si tu agarre falla antes que el abdomen, suéltate 10 segundos, sacude manos y termina las reps."
        },
        {
          id: "lun_longplank",
          phase: "Core",
          name: "Plancha con brazos adelantados (Long Lever)",
          mode: "strength",
          sets: 3,
          target: "30-45 s",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 35,
          rest: 60,
          anim: "long_plank",
          videoId: "hollow_body",
          why: "Multiplica la intensidad de la plancha clásica sin necesidad de aguantar 3 minutos aburridos.",
          steps: [
            "Apoya antebrazos más adelante que tus hombros (casi a la altura de tu frente).",
            "Mete la cola apretando glúteos y abdomen fuerte (retroversión pélvica).",
            "Empuja el suelo con codos intentando 'jalarlos' hacia tus pies sin moverlos."
          ],
          do: ["Glúteos apretados al máximo", "Espalda plana sin hundir lumbar"],
          dont: ["Dejar caer la cadera", "Subir la cola como carpa"],
          failTip: "Si duele la espalda baja, acerca los codos un poco más hacia los hombros."
        },
        {
          id: "lun_wristcurl",
          phase: "Antebrazos · Bloque A",
          name: "Curl de muñeca sentado (palmas arriba)",
          mode: "strength",
          sets: 3,
          target: "15-20 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 60,
          anim: "wrist_curl",
          videoId: "forearms_curl",
          why: "Hipertrofia directa de los flexores del antebrazo (la cara interna gruesa).",
          steps: [
            "Sentado, apoya todo el antebrazo sobre el muslo dejando la muñeca colgando libre.",
            "Deja rodar la mancuerna hasta la punta de los dedos al bajar.",
            "Cierra los dedos y flexiona la muñeca arriba apretando 1 segundo."
          ],
          do: ["Rango completo hasta abrir dedos abajo", "Control lento"],
          dont: ["Despegar el antebrazo del muslo", "Usar peso tan alto que acorte el rango"],
          failTip: "Si no tienes mancuerna a mano, usa una mochila o botella grande sujeta de la manija."
        },
        {
          id: "lun_revcurl",
          phase: "Antebrazos · Bloque A",
          name: "Curl de muñeca inverso (palmas abajo)",
          mode: "strength",
          sets: 3,
          target: "15-20 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 60,
          anim: "wrist_rev_curl",
          videoId: "forearms_rev",
          why: "Desarrolla los extensores (cara superior del antebrazo) y equilibra la articulación de la muñeca para evitar tendinitis.",
          steps: [
            "Antebrazos apoyados en los muslos con palmas mirando al suelo.",
            "Usa peso liviano y eleva los nudillos hacia el techo sin mover el antebrazo.",
            "Baja lento en 2 segundos."
          ],
          do: ["Peso ligero y control estricto", "Subida completa de nudillos"],
          dont: ["Usar demasiado peso y tirar con los hombros"],
          failTip: "Este músculo quema rápido: prioriza llegar a 15 reps limpias antes de subir kilos."
        },
        {
          id: "lun_deadhang",
          phase: "Antebrazos · Bloque A",
          name: "Dead Hang (Cuelgue en barra)",
          mode: "strength",
          sets: 3,
          target: "80% de tu máx",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 45,
          rest: 90,
          anim: "dead_hang",
          videoId: "forearms_hammer",
          why: "Dispara tu fuerza de agarre isométrico y descomprime la columna después del entrenamiento.",
          steps: [
            "Cuélgate con las manos firmes rodeando la barra (pulgar por debajo).",
            "Aguanta hasta sentir que falta poco para soltarte (80% del máximo).",
            "Cuando pases 60 s fácil, cuelga una toalla de la barra y agárrate de la toalla."
          ],
          do: ["Agarre firme con pulgar cerrado", "Respirar tranquilo"],
          dont: ["Soltarte cayendo brusco si tienes los pies muy altos"],
          failTip: "Registra tus segundos exactos cada lunes: en 3 semanas notarás el salto."
        },
        FLEX_UPPER
      ]
    },

    {
      id: "martes",
      short: "MAR",
      name: "Martes",
      focus: "Natación 1 — Técnica de Crol desde 0 + Ritmo",
      duration: "1h 30m",
      type: "pool",
      summary: "Lee o saca captura en Modo Captura antes de entrar al agua. Enfócate primero en deslizar sin freno y luego mete ritmo en series de 50 m.",
      videoId: "swim_crol",
      poolBlocks: [
        {
          id: "mar_b0",
          title: "Calentamiento en seco (5 min)",
          total: "5 min",
          items: [
            {
              id: "mar_dry",
              name: "Círculos de hombros, rotaciones de tronco y tobillos",
              spec: "5 min afuera de la piscina",
              anim: "mob_shoulders",
              videoId: "warmup_mob",
              why: "Prepara hombros y relaja tobillos (en natación los tobillos flojos actúan como aletas).",
              steps: ["15 círculos amplios de brazos.", "15 rotaciones suaves de cintura.", "20 círculos de tobillo por pie."],
              do: ["Movimientos sueltos sin fatiga"],
              dont: ["Entrar frío directo a nadar rápido"]
            }
          ]
        },
        {
          id: "mar_b1",
          title: "Bloque 1 — Soltura y Respiración (10 min)",
          total: "200 m",
          items: [
            {
              id: "mar_soltura",
              name: "Crol suave — Foco 100% en exhalar bajo el agua",
              spec: "4 × 50 m (8 largos de 25 m) · Descanso 25 s",
              anim: "swim_crol",
              videoId: "swim_crol",
              why: "El ahogo en crol casi nunca es falta de aire, sino acumular CO₂ por aguantar la respiración bajo el agua.",
              steps: [
                "Mira directo al fondo de la piscina.",
                "Suelta burbujas constantemente por nariz/boca mientras tu cara está sumergida.",
                "Al girar la cabeza al costado, tu boca solo inhala rápido y vuelve al agua."
              ],
              do: ["Exhalación continua bajo el agua", "Un ojo sumergido al respirar"],
              dont: ["Aguantar el aire dentro del agua", "Levantar la cabeza al frente"]
            }
          ]
        },
        {
          id: "mar_b2",
          title: "Bloque 2 — Drills de Crol sin tabla (25 min)",
          total: "400 m",
          items: [
            {
              id: "mar_flecha",
              name: "Patada en Flecha",
              spec: "4 × 25 m · Descanso 30 s",
              anim: "swim_arrow",
              videoId: "swim_crol",
              why: "Te obliga a flotar horizontal desde el core y patear desde la cadera sin depender de una tabla.",
              steps: [
                "Empújate de la pared con brazos estirados pegados a las orejas, una mano encima de la otra.",
                "Patea corto y rápido desde la cadera con tobillos sueltos.",
                "Levanta o gira rápido para respirar solo cuando lo necesites y vuelve a flecha."
              ],
              do: ["Tobillos sueltos en punta", "Abdomen ligeramente apretado (Hollow)"],
              dont: ["Doblar mucho las rodillas ('pedalear bicicleta')"]
            },
            {
              id: "mar_lateral",
              name: "Patada Lateral (Equilibrio y Rolido)",
              spec: "4 × 25 m (2 por lado) · Descanso 30 s",
              anim: "swim_side",
              videoId: "swim_crol",
              why: "Enseña la rotación natural del cuerpo y a respirar girando la cabeza sin levantarla.",
              steps: [
                "Colócate de costado: brazo de abajo estirado al frente, brazo de arriba pegado al muslo.",
                "Mira al fondo y patea continuo; cuando necesites aire, solo gira la cara al techo y vuelve abajo."
              ],
              do: ["Cuerpo rotado a 45°–60°", "Cabeza apoyada sobre el brazo estirado"],
              dont: ["Hundir el brazo delantero al respirar"]
            },
            {
              id: "mar_catchup",
              name: "Drill Catch-Up (Alcanzar)",
              spec: "4 × 25 m · Descanso 30 s",
              anim: "swim_catchup",
              videoId: "swim_crol_hands",
              why: "Frena la desesperación de mover los brazos muy rápido y mejora el deslizamiento largo.",
              steps: [
                "Deja un brazo extendido esperando adelante.",
                "El otro brazo hace toda la brazada completa y toca la mano delantera antes de relevarla."
              ],
              do: ["Estirar bien al frente sin cruzar la línea media", "Terminar empuje hasta el muslo"],
              dont: ["Cruzar la mano delante de la cabeza"]
            },
            {
              id: "mar_fists",
              name: "Nado con Puños Cerrados",
              spec: "4 × 25 m · Descanso 30 s",
              anim: "swim_fists",
              videoId: "swim_crol_hands",
              why: "Al cerrar los puños, tu cerebro se ve obligado a usar el antebrazo y mantener el codo alto para avanzar.",
              steps: [
                "Nada crol normal pero con ambos puños cerrados.",
                "Siente cómo apoyas todo el antebrazo en el agua para empujar hacia atrás."
              ],
              do: ["Codo alto durante el jalón", "Notar la diferencia cuando luego abras las manos"],
              dont: ["Acelerar desesperado porque sientes menos avance"]
            }
          ]
        },
        {
          id: "mar_b3",
          title: "Bloque 3 — Series de Ritmo (25 min)",
          total: "300-400 m",
          items: [
            {
              id: "mar_series",
              name: "Series de 50 m a ritmo fuerte (8/10)",
              spec: "6 a 8 × 50 m · Descanso 45 s exactos",
              anim: "swim_crol",
              videoId: "swim_crol",
              why: "Aquí conviertes la técnica en acondicionamiento real sin que la fatiga destruya tu brazada.",
              steps: [
                "Nada cada 50 m con intensidad alta pero manteniendo entrada limpia y exhalación continua.",
                "Usa el reloj de la pared o cuenta tus respiraciones para respetar los 45 s de descanso."
              ],
              do: ["Mantener la técnica de los drills bajo cansancio"],
              dont: ["Nadar sin parar a ritmo lento todo el rato"]
            }
          ]
        },
        {
          id: "mar_b4",
          title: "Enfriamiento (5 min)",
          total: "100 m",
          items: [
            {
              id: "mar_cool",
              name: "Nado súper suave + estiramiento de hombros afuera",
              spec: "100 m crol lento o espalda",
              anim: "flex_chest",
              videoId: "flex_upper",
              steps: ["4 largos muy suaves soltando brazos.", "Al salir, estira pecho y dorsales 45 s."],
              do: ["Bajar pulsaciones progresivamente"],
              dont: ["Salir directo de la serie más fuerte sin aflojar"]
            }
          ]
        }
      ],
      pillars: [
        "1. Cabeza mirando al fondo (si miras adelante, las piernas se hunden).",
        "2. Exhala burbujas TODO el tiempo bajo el agua; afuera solo inhalas rápido.",
        "3. Patada corta desde la cadera con tobillos relajados (sin pedalear).",
        "4. Mano entra frente al hombro (no cruza), codo alto y empuja hasta tocar el muslo.",
        "5. Rota hombros y cadera 30°–45° en cada brazada (no nades plano)."
      ]
    },

    {
      id: "miercoles",
      short: "MIE",
      name: "Miércoles",
      focus: "Gimnasio Pierna + Dragon Flag + Plancha Invertida",
      duration: "1h 50m",
      type: "workout",
      summary: "Tu rutina base de pierna en máquinas para fuerza y volumen sin castigar la espalda baja, cerrando con Dragon Flag y cadena posterior.",
      steps: [
        {
          id: "mie_warmup",
          phase: "Calentamiento",
          name: "Calentamiento de Tren Inferior (10 min)",
          mode: "checklist",
          duration: "10 min",
          defaultTimer: 30,
          anim: "walk_warmup",
          videoId: "warmup_mob",
          why: "Prepara rodillas, cadera y tobillos paso a paso antes de cargar máquinas pesadas.",
          items: [
            {
              id: "mw_bike",
              name: "Bici estática o caminata inclinada",
              cue: "5 min suaves para subir temperatura",
              defaultTimer: 60,
              anim: "walk_warmup",
              videoId: "warmup_mob",
              why: "Lubrica rodillas y sube el pulso sin fatigar los cuádriceps.",
              steps: ["5 minutos a intensidad muy cómoda en caminadora o bicicleta."],
              do: ["Entrar en calor sin fatigar piernas"],
              dont: ["Hacer cardio intenso antes de fuerza"]
            },
            {
              id: "mw_ankle",
              name: "Movilidad de tobillos contra pared",
              cue: "12 reps por pie · talón siempre pegado",
              defaultTimer: 30,
              anim: "mob_ankle",
              videoId: "warmup_mob",
              why: "Permite bajar más profundo en Búlgara y Prensa sin levantar el talón.",
              steps: ["Punta del pie cerca de la pared; empuja la rodilla hacia adelante sin despegar el talón."],
              do: ["Talón 100% pegado al piso"],
              dont: ["Forzar dolor en el empeine"]
            },
            {
              id: "mw_hip9090",
              name: "Rotaciones de cadera 90/90",
              cue: "10 cambios lentos de lado a lado",
              defaultTimer: 30,
              anim: "mob_hip9090",
              videoId: "warmup_mob",
              why: "Abre rotación interna y externa de cadera para proteger rodillas y lumbar.",
              steps: [
                "Sentado en el piso con ambas rodillas dobladas a 90° hacia un costado.",
                "Gira ambas rodillas suavemente hacia el lado contrario manteniendo el pecho alto."
              ],
              do: ["Movimiento fluido y controlado"],
              dont: ["Encorvar la espalda"]
            },
            {
              id: "mw_approx",
              name: "Aproximación: Sentadilla Búlgara sin peso",
              cue: "2 × 8 reps por pierna solo peso corporal",
              defaultTimer: 30,
              anim: "bulgarian_squat",
              videoId: "bulgarian",
              why: "Encuentra la distancia exacta al banco y activa glúteo antes de agarrar mancuernas.",
              steps: ["Ajusta la distancia al banco y haz 2 series suaves de 8 reps por pierna."],
              do: ["Encontrar tu postura exacta sin perder equilibrio"],
              dont: ["Saltar directo a las mancuernas pesadas"]
            }
          ]
        },
        {
          id: "mie_bulgarian",
          phase: "Fuerza Pierna",
          name: "Sentadilla Búlgara con mancuernas",
          mode: "strength",
          sets: 4,
          target: "8-10 reps/lado",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 120,
          anim: "bulgarian_squat",
          videoId: "bulgarian",
          why: "Construye fuerza unilateral brutal en cuádriceps y glúteos protegiendo tu espalda baja.",
          steps: [
            "Apoya el empeine trasero en un banco y da un paso cómodo al frente.",
            "Baja controlado en 2–3 segundos llevando la rodilla trasera hacia el piso.",
            "Empuja fuerte con todo el pie delantero (sin despegar el talón)."
          ],
          do: ["Bajada controlada en 2–3 s", "Ligera inclinación adelante si buscas más glúteo"],
          dont: ["Dejar que la rodilla delantera colapse hacia adentro", "Rebotar abajo"],
          failTip: "Empieza siempre por tu pierna más débil y haz exactamente las mismas reps con la fuerte."
        },
        {
          id: "mie_press",
          phase: "Fuerza Pierna",
          name: "Prensa de piernas (45°)",
          mode: "strength",
          sets: 4,
          target: "10-12 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 150,
          anim: "leg_press",
          videoId: "leg_press",
          why: "Permite mover cargas altas con total estabilidad lumbar para ganar masa y fuerza real.",
          steps: [
            "Coloca los pies firmes al ancho de hombros en el centro/parte media-baja de la plataforma.",
            "Baja lento hasta donde tu espalda baja siga 100% pegada al respaldo.",
            "Empuja fuerte deteniéndote justo antes de bloquear las rodillas al 100%."
          ],
          do: ["Lumbar y glúteos pegados al asiento todo el tiempo", "Control en bajada"],
          dont: ["Bloquear las rodillas hiperextendidas arriba", "Despegar la cola del respaldo al bajar"],
          failTip: "Si notas presión en la espalda baja, reduce 5 cm la profundidad o sube un poco los pies."
        },
        {
          id: "mie_ext",
          phase: "Aislamiento Pierna",
          name: "Extensiones de cuádriceps en máquina",
          mode: "strength",
          sets: 3,
          target: "12-15 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 90,
          anim: "leg_ext",
          videoId: "leg_press",
          why: "Aísla por completo el recto femoral (que también trabaja en el L-Sit y patada de natación).",
          steps: [
            "Alinea el eje de la máquina con tu rodilla y sujétate firme de las asas.",
            "Extiende arriba y haz una pausa de 1 segundo apretando el cuádriceps.",
            "Baja en 2–3 segundos sin que choquen las placas."
          ],
          do: ["Pausa de 1 segundo arriba", "Bajada controlada"],
          dont: ["Patear con impulso despegando la cadera"],
          failTip: "Si molesta la rodilla, usa un peso apenas menor y sube suave el primer tercio."
        },
        {
          id: "mie_curl",
          phase: "Aislamiento Pierna",
          name: "Curl femoral en máquina",
          mode: "strength",
          sets: 3,
          target: "10-12 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 90,
          anim: "leg_curl",
          videoId: "leg_press",
          why: "Fortalece la parte trasera del muslo y blinda las rodillas frente a saltos y acrobacias.",
          steps: [
            "Pega la cadera al banco (o respaldo si es sentado).",
            "Flexiona llevando talones atrás y controla la vuelta en 3 segundos."
          ],
          do: ["Excéntrica lenta de 3 s", "Cadera pegada al asiento"],
          dont: ["Levantar la cola al jalar el peso"],
          failTip: "Aprieta los dedos de los pies hacia tu espinilla (dorsiflexión) para sentir mejor el femoral."
        },
        {
          id: "mie_abadd",
          phase: "Aislamiento Pierna",
          name: "Superserie: Abductores + Aductores",
          mode: "strength",
          sets: 3,
          target: "15 + 15 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 60,
          anim: "abductor",
          videoId: "leg_press",
          why: "Estabilidad lateral de cadera (vital para búlgaras, medialuna y pancake).",
          steps: [
            "Haz 15 reps controladas de abductores (abrir) e inmediatamente pasa a 15 de aductores (cerrar).",
            "Descansa 60 s al terminar ambas."
          ],
          do: ["Movimiento fluido sin golpear placas"],
          dont: ["Balancear el torso para ayudar"],
          failTip: "Si una máquina está ocupada, haz las 3 series seguidas de la disponible y luego cambia."
        },
        {
          id: "mie_calves",
          phase: "Aislamiento Pierna",
          name: "Elevación de pantorrillas (de pie o en prensa)",
          mode: "strength",
          sets: 4,
          target: "12-15 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 60,
          anim: "calf_raise",
          videoId: "leg_press",
          why: "Las pantorrillas solo crecen si eliminas el rebote del tendón de Aquiles con una pausa real abajo.",
          steps: [
            "Apoya la punta de los pies y baja el talón al máximo estirando 2 segundos abajo.",
            "Sube fuerte hasta la máxima punta y aguanta 1 segundo arriba."
          ],
          do: ["Pausa de 2 s abajo estirando", "Rango completo"],
          dont: ["Rebotar rápido arriba y abajo"],
          failTip: "Bajar 15% el peso para respetar la pausa de 2 segundos te dará el doble de estímulo."
        },
        {
          id: "mie_df",
          phase: "Core · Escalera",
          mode: "ladder",
          ladderId: "dragon_flag"
        },
        {
          id: "mie_revplank",
          phase: "Cadena Posterior",
          name: "Plancha Invertida (Reverse Plank)",
          mode: "strength",
          sets: 3,
          target: "30-45 s",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 35,
          rest: 60,
          anim: "reverse_plank",
          videoId: "reverse_plank",
          why: "Fortalece glúteos, isquios y espalda baja mientras abre hombros (corrige postura pélvica y ayuda al Puente).",
          steps: [
            "Sentado con piernas estiradas, apoya palmas debajo de hombros (dedos hacia tus pies o ligeramente afuera).",
            "Empuja la cadera al techo apretando glúteos hasta formar una línea recta de hombros a talones.",
            "Abre el pecho y mantén la cabeza neutra."
          ],
          do: ["Glúteos contraídos todo el tiempo", "Cuerpo recto sin hundir cadera"],
          dont: ["Dejar caer la cabeza totalmente hacia atrás", "Doblar codos"],
          failTip: "Si tira mucho el hombro, gira ligeramente los dedos hacia afuera o hazla apoyado en antebrazos."
        },
        FLEX_LOWER
      ]
    },

    {
      id: "jueves",
      short: "JUE",
      name: "Jueves",
      focus: "Calistenia Empuje (Pecho) + Handstand + Rana/Elbow + Antebrazos",
      duration: "1h 50m",
      type: "workout",
      summary: "Habilidades de equilibrio primero (Handstand y Rana/Elbow Lever), luego bloque pesado para crecer pecho sin gym y remate de antebrazos.",
      steps: [
        WARMUP_UPPER,
        {
          id: "jue_hs",
          phase: "Habilidad · Escalera",
          mode: "ladder",
          ladderId: "handstand"
        },
        {
          id: "jue_elbow",
          phase: "Habilidad · Escalera",
          mode: "ladder",
          ladderId: "elbow_lever"
        },
        {
          id: "jue_deficit",
          phase: "Pecho #1 · Hipertrofia",
          name: "Flexiones con Déficit Profundo",
          mode: "strength",
          sets: 4,
          target: "8-12 reps",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 150,
          anim: "deficit_pushup",
          videoId: "pushup_chest",
          why: "El estiramiento profundo del pectoral bajo carga es el estímulo más potente para hacer crecer el pecho en calistenia.",
          steps: [
            "Apoya las manos sobre paralelas bajas, bloques o pilas firmes de libros (10–15 cm de altura).",
            "Baja lento en 3 segundos metiendo el pecho más abajo que tus manos (codos a 45°).",
            "Haz pausa de 1 segundo abajo estirando bien el pecho y empuja explosivo arriba."
          ],
          do: ["Bajada de 3 s + pausa 1 s abajo", "Codos a 45° (flecha, no T)", "Abdomen en Hollow"],
          dont: ["Abrir codos a 90°", "Hundir la espalda baja"],
          failTip: "Cuando hagas 4 × 12 limpias con pausa, sube tus pies a una silla o ponte una mochila con peso."
        },
        {
          id: "jue_pseudo",
          phase: "Pecho #2 · Fuerza y Planche",
          name: "Flexiones Pseudo-Planche",
          mode: "strength",
          sets: 4,
          target: "6-10 reps",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 150,
          anim: "pseudo_pushup",
          videoId: "pseudo_pushup",
          why: "Sobrecarga brutalmente pectoral superior y deltoides anterior sin necesitar pesas, y construye base real de Planche.",
          steps: [
            "Coloca las manos más atrás de lo normal (a la altura de tus costillas/abdomen), dedos girados 45° hacia afuera.",
            "Inclina todo tu cuerpo hacia adelante de modo que tus hombros queden por delante de las muñecas.",
            "Haz la flexión manteniendo esa inclinación tanto al bajar como al subir."
          ],
          do: ["Mantener hombros adelantados en todo el recorrido", "Codos pegados al torso", "Empujar redondeando espalda alta arriba"],
          dont: ["Echar el cuerpo hacia atrás al subir para hacer trampa"],
          failTip: "Ajusta la dificultad con la inclinación: 2 cm más adelante hacen el ejercicio el doble de duro."
        },
        {
          id: "jue_dips",
          phase: "Pecho #3 · Transición",
          name: "Fondos Asistidos o Excéntricos Lentos",
          mode: "strength",
          sets: 3,
          target: "5-6 reps (4 s bajada)",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 120,
          anim: "dips_neg",
          videoId: "dips",
          why: "Desbloquea el empuje alto del Muscle Up y construye pectoral inferior aunque hoy todavía te cuesten.",
          steps: [
            "Usa tu barra multiusos. Sube con un pequeño salto o apoyando puntas de pies en una silla.",
            "Inclina ligeramente el torso hacia adelante (enfoca más pecho y menos tríceps).",
            "Baja lo más lento posible (4 a 5 segundos) hasta que el hombro quede a la altura del codo."
          ],
          do: ["Inclinación ligera adelante", "Bajada controlada de 4–5 s", "Hombros estables"],
          dont: ["Dejarte caer de golpe al fondo", "Bajar más allá de tu movilidad si duele el hombro"],
          failTip: "En cuanto puedas hacer 3 × 6 completas sin salto, pasa a fondos estrictos completos."
        },
        {
          id: "jue_pike",
          phase: "Hombro · Handstand",
          name: "Flexiones en Pica corregidas (o Wall HSPU)",
          mode: "strength",
          sets: 3,
          target: "6-8 reps",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 120,
          anim: "pike_pushup",
          videoId: "pike_pushup",
          why: "Fuerza vertical de hombros que se transfiere directo a tus flexiones en parada de manos.",
          steps: [
            "Colócate en V invertida. Si tiran los isquios, flexiona un poco las rodillas para mantener la espalda recta.",
            "Al bajar, lleva la coronilla POR DELANTE de tus manos formando un triángulo (manos = base, cabeza = punta).",
            "Empuja arriba y atrás volviendo a meter la cabeza entre los brazos."
          ],
          do: ["Formar un triángulo con manos y cabeza", "Codos apuntando atrás, no hacia afuera"],
          dont: ["Bajar la cabeza directo en línea entre las dos manos"],
          failTip: "Si ya haces 3+ Wall HSPU limpias contra la pared, haz 3 × 3–5 de Wall HSPU en lugar de Pike."
        },
        {
          id: "jue_hammer",
          phase: "Antebrazos · Bloque B",
          name: "Curl Martillo (Hammer Curl)",
          mode: "strength",
          sets: 3,
          target: "10-12 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 90,
          anim: "hammer_curl",
          videoId: "forearms_hammer",
          why: "Ataca el braquiorradial, el músculo más grande del antebrazo cerca del codo que da grosor real.",
          steps: [
            "De pie con mancuernas (o mochila cargada), palmas enfrentadas (pulgares apuntando arriba).",
            "Flexiona los codos pegados a las costillas sin balancear la espalda.",
            "Baja lento en 2–3 segundos."
          ],
          do: ["Codos fijos a los costados", "Agarre neutro (pulgares arriba)"],
          dont: ["Balancear el torso para subir peso"],
          failTip: "Sube 1 segundo más lento en el último tramo para maximizar tensión en el braquiorradial."
        },
        {
          id: "jue_wristcurl",
          phase: "Antebrazos · Bloque B",
          name: "Curl de muñeca sentado (palmas arriba)",
          mode: "strength",
          sets: 3,
          target: "15-20 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 60,
          anim: "wrist_curl",
          videoId: "forearms_curl",
          why: "Segunda dosis semanal de flexores (el antebrazo aguanta y necesita frecuencia 2 para crecer de verdad).",
          steps: [
            "Antebrazo apoyado en el muslo, muñeca libre.",
            "Deja rodar hasta los dedos y sube apretando 1 segundo."
          ],
          do: ["Rango completo y quemazón controlada"],
          dont: ["Mover el codo o el hombro"],
          failTip: "Intenta superar en 1 o 2 reps tu marca del lunes."
        },
        {
          id: "jue_revcurl",
          phase: "Antebrazos · Bloque B",
          name: "Curl de muñeca inverso (palmas abajo)",
          mode: "strength",
          sets: 3,
          target: "15-20 reps",
          unit: "reps",
          trackWeight: true,
          isometric: false,
          rest: 60,
          anim: "wrist_rev_curl",
          videoId: "forearms_rev",
          why: "Cierre de extensores para grosor completo y muñecas blindadas.",
          steps: [
            "Palmas abajo sobre muslos, peso liviano.",
            "Sube nudillos al techo y baja en 2 segundos."
          ],
          do: ["Control estricto sin tirones"],
          dont: ["Cargar peso excesivo"],
          failTip: "Si sientes los antebrazos cargados al terminar, estira 30 s cada cara."
        },
        FLEX_UPPER
      ]
    },

    {
      id: "viernes",
      short: "VIE",
      name: "Viernes",
      focus: "Natación 2 — Mariposa desde 0 + Pirámide Intensa Crol",
      duration: "1h 30m",
      type: "pool",
      summary: "Arrancas fresco aprendiendo ondulación y coordinación de Mariposa en tramos cortos, y luego pasas a la pirámide intensa de Crol.",
      videoId: "swim_fly_zero",
      poolBlocks: [
        {
          id: "vie_b1",
          title: "Calentamiento en agua (10 min)",
          total: "200 m",
          items: [
            {
              id: "vie_warm",
              name: "Crol suave respirando cada 3 brazadas",
              spec: "4 × 50 m · Descanso 20 s",
              anim: "swim_crol",
              videoId: "swim_crol",
              why: "Activa el cuerpo y equilibra el rolido hacia ambos lados antes de exigir coordinación en Mariposa.",
              steps: ["Nada relajado contando 1-2-3-respiro (alternas lado derecho e izquierdo)."],
              do: ["Exhalar continuo bajo el agua"],
              dont: ["Arrancar rápido en frío"]
            }
          ]
        },
        {
          id: "vie_b2",
          title: "Bloque 1 — Aprender Mariposa desde 0 (25 min)",
          total: "300 m",
          items: [
            {
              id: "vie_dolphin",
              name: "Ondulación en Flecha (Patada Delfín)",
              spec: "4 × 25 m · Descanso 40 s",
              anim: "swim_dolphin",
              videoId: "swim_fly_zero",
              why: "La mariposa NO es fuerza de brazos: es una ola que nace en el pecho y termina en un latigazo de pies juntos.",
              steps: [
                "Empújate en flecha boca abajo (brazos al frente).",
                "Presiona tu PECHO hacia el fondo y luego relájalo hacia arriba.",
                "Deja que esa ola viaje por abdomen, cadera y salga por ambos pies juntos."
              ],
              do: ["Iniciar la ola desde el esternón/pecho", "Pies juntos y tobillos sueltos"],
              dont: ["Intentar hacer la ola solo doblando las rodillas"]
            },
            {
              id: "vie_flyone",
              name: "Mariposa a 1 brazo",
              spec: "4 × 25 m · Descanso 45 s",
              anim: "swim_fly_one",
              videoId: "swim_fly_timing",
              why: "Permite aprender el ritmo de las 2 patadas por brazada sin ahogarte ni reventarte los hombros.",
              steps: [
                "Deja el brazo izquierdo quieto estirado adelante.",
                "Haz 3 brazadas solo con el derecho (puedes respirar de lado) coordinando: patada al entrar la mano + patada al empujar atrás.",
                "Cambia de brazo cada 3 brazadas."
              ],
              do: ["2 patadas delfín claras por cada brazada", "Brazo relajado al salir por fuera"],
              dont: ["Hacer la brazada sin ondulación del torso"]
            },
            {
              id: "vie_flycombo",
              name: "Combo: 2–3 brazadas Mariposa + Crol suave",
              spec: "4 × 25 m · Descanso 60 s",
              anim: "swim_fly",
              videoId: "swim_fly_timing",
              why: "Enseña a tu cerebro el patrón perfecto cuando estás fresco, cortando antes de que la fatiga rompa la técnica.",
              steps: [
                "Sal de la pared con 2 ondas delfín y haz SOLO 2 o 3 brazadas completas de mariposa.",
                "Saca la barbilla rozando el agua para inhalar y METE la cabeza antes de que entren las manos.",
                "Termina el resto del largo en crol suave."
              ],
              do: ["Cabeza baja ANTES de que caigan las manos", "Descanso completo de 60 s"],
              dont: ["Forzar 25 m completos de mariposa si a los 10 m ya te hundes"]
            }
          ]
        },
        {
          id: "vie_b3",
          title: "Bloque 2 — Pirámide Intensa de Crol (25 min)",
          total: "400 m (o 225 m)",
          items: [
            {
              id: "vie_pyramid",
              name: "Pirámide: 25 → 50 → 75 → 100 → 75 → 50 → 25 m",
              spec: "Descansos: 20s · 30s · 45s · 60s · 45s · 30s · Sprint final",
              anim: "swim_crol",
              videoId: "swim_crol",
              why: "Acondicionamiento intenso de verdad: sube progresivamente la carga aeróbica y remata con velocidad.",
              steps: [
                "Mantén ritmo fuerte y estable en la subida (25, 50, 75, 100 m).",
                "En la bajada intenta igualar o mejorar tu ritmo y termina el último 25 m a máxima velocidad.",
                "Ajuste inicial: las primeras 2 semanas haz pirámide corta (25-50-75-50-25 m)."
              ],
              do: ["Respetar los tiempos de descanso", "Cuidar brazada larga en el 100 m"],
              dont: ["Quemarte en el primer 25 m"]
            }
          ]
        },
        {
          id: "vie_b4",
          title: "Enfriamiento (10 min)",
          total: "150 m",
          items: [
            {
              id: "vie_cool",
              name: "Nado ultra suave + estiramiento de espalda y pecho",
              spec: "150 m suaves",
              anim: "flex_puppy",
              videoId: "flex_upper",
              steps: ["6 largos muy relajados.", "Afuera: Puppy Pose + estiramiento de pecho 45 s."],
              do: ["Soltar hombros completamente"],
              dont: ["Saltarte el enfriamiento después de Mariposa"]
            }
          ]
        }
      ],
      pillars: [
        "1. La ola empieza hundiendo el PECHO hacia el fondo, nunca doblando las rodillas.",
        "2. Ritmo 2x1: Patada #1 fuerte cuando entran manos · Patada #2 al empujar atrás junto a muslos.",
        "3. Respiración: saca la barbilla rozando el agua y METE la cabeza antes de que caigan tus manos.",
        "4. Mejor 3 brazadas limpias + crol que 25 m peleando contra el agua."
      ]
    },

    {
      id: "sabado",
      short: "SAB",
      name: "Sábado",
      focus: "Acrobacias + Base Human Flag + Core + Flexibilidad Profunda",
      duration: "1h 45m",
      type: "workout",
      summary: "Practica acrobacias SIEMPRE en césped, colchoneta o piso blando. Construyes base segura para flips, Bandera Humana y flexibilidad total.",
      steps: [
        WARMUP_UPPER,
        {
          id: "sab_bridge",
          phase: "Acrobacia · Arco",
          name: "Puente (Bridge)",
          mode: "strength",
          sets: 4,
          target: "15-25 s",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 20,
          rest: 90,
          anim: "bridge_hold",
          videoId: "bridge",
          why: "Abre hombros y columna torácica, requisito indispensable para resorte y cualquier acrobacia hacia atrás.",
          steps: [
            "Acostado boca arriba, pies cerca de glúteos y manos junto a las orejas (dedos hacia tus hombros).",
            "Empuja primero con piernas y luego extiende brazos despegando cabeza.",
            "Empuja tu PECHO hacia la pared detrás de ti para repartir el arco en los hombros y no solo en la lumbar."
          ],
          do: ["Empujar pecho hacia atrás abriendo axilas", "Respirar tranquilo arriba"],
          dont: ["Doblar únicamente la zona lumbar dejando brazos doblados"],
          failTip: "Si no puedes despegar la cabeza aún, apoya las manos sobre una superficie elevada (colchón o escalón)."
        },
        {
          id: "sab_cartwheel",
          phase: "Acrobacia · Dinámica",
          name: "Medialuna (Cartwheel) ambos lados",
          mode: "strength",
          sets: 4,
          target: "4 reps limpias",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 60,
          anim: "cartwheel",
          videoId: "cartwheel",
          why: "Enseña orientación espacial invertida en movimiento y control de brazos bloqueados.",
          steps: [
            "Da un paso largo adelante, apoya mano 1, mano 2 en línea recta y patea pasando vertical arriba.",
            "Estira piernas y puntas de pies todo el recorrido.",
            "Practica 3 series de tu lado fuerte y 1 de tu lado débil."
          ],
          do: ["Piernas totalmente estiradas", "Pasar lo más vertical posible arriba"],
          dont: ["Doblar las rodillas o pasar agachado de costado"],
          failTip: "Dibuja una línea recta imaginaria en el piso y busca que pies y manos pisen siempre sobre esa línea."
        },
        {
          id: "sab_macaco",
          phase: "Acrobacia · Inversión Trasera",
          name: "Chapéu de Couro / Macaco",
          mode: "strength",
          sets: 5,
          target: "3-4 intentos limpios",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 75,
          anim: "macaco",
          videoId: "macaco",
          why: "Elimina el miedo a invertirte hacia atrás de forma segura antes de pensar en backflip o flic-flac.",
          steps: [
            "En cuclillas sobre césped/colchoneta, apoya 1 mano atrás en el piso (dedos mirando atrás/afuera).",
            "Lanza el otro brazo por encima de tu cabeza dibujando un arco mientras pateas con las piernas arriba y al costado.",
            "Poco a poco haz el salto más alto y recto hacia atrás."
          ],
          do: ["Mirar la mano de apoyo mientras giras", "Empujar fuerte con piernas"],
          dont: ["Practicar sobre cemento duro mientras aprendes"],
          failTip: "Al principio pásalo bajito de lado como una medialuna en cuclillas; la altura llega con la confianza."
        },
        {
          id: "sab_handspring",
          phase: "Acrobacia · Explosiva",
          name: "Progresión Resorte + Saltos Verticales (Tuck Jumps)",
          mode: "strength",
          sets: 4,
          target: "5 saltos máx",
          unit: "reps",
          trackWeight: false,
          isometric: false,
          rest: 120,
          anim: "tuck_jump",
          videoId: "handspring",
          why: "Construye el rechazo de hombros del resorte y la altura explosiva necesaria para Front/Back Flip sin arriesgarte en seco.",
          steps: [
            "5 min de Handstand Hops contra la pared (pequeños saltitos bloqueando codos y empujando desde hombros).",
            "Luego 4 × 5 Tuck Jumps: salta lo más alto posible llevando rodillas al pecho SIN agachar el pecho hacia las rodillas."
          ],
          do: ["Aterrizar suave amortiguando con rodillas", "Máxima altura en cada salto"],
          dont: ["Lanzar backflip/frontflip sin colchón ni cuidador (spotter)"],
          failTip: "Descansa 2 minutos entre series de saltos para que cada salto sea verdaderamente explosivo."
        },
        {
          id: "sab_sideplank",
          phase: "Base Human Flag",
          name: "Plancha Lateral (Side Plank)",
          mode: "strength",
          sets: 3,
          target: "40-60 s/lado",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 45,
          rest: 45,
          anim: "side_plank",
          videoId: "human_flag",
          why: "Fortalece oblicuos y cuadrado lumbar, el cinturón lateral que sostiene tu cuerpo horizontal en la Bandera Humana.",
          steps: [
            "Apoya antebrazo debajo del hombro y eleva la cadera formando una línea recta lateral.",
            "Cuando llegues a 60 s fácil, hazla levantando la pierna de arriba."
          ],
          do: ["Cadera bien arriba", "Hombro estable lejos de la oreja"],
          dont: ["Rotar el pecho hacia el piso"],
          failTip: "Haz primero tu lado menos dominante."
        },
        {
          id: "sab_flagvert",
          phase: "Base Human Flag",
          name: "Agarre Vertical de Bandera (en poste/barra)",
          mode: "strength",
          sets: 3,
          target: "10-15 s/lado",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 15,
          anim: "flag_vert",
          videoId: "human_flag",
          why: "Aprende la mecánica única de la Human Flag: brazo de arriba JALA recto, brazo de abajo EMPUJA recto.",
          steps: [
            "En un poste vertical o barra lateral de tu rack: mano de arriba jala, mano de abajo empuja (dedos apuntando abajo).",
            "Bloquea ambos codos al 100% y despega los pies unos centímetros (o en tuck) manteniendo el torso casi vertical."
          ],
          do: ["Ambos brazos totalmente rectos", "Trabajar ambos lados por igual"],
          dont: ["Doblar el brazo de abajo"],
          failTip: "Si no tienes poste vertical, entrena empujes laterales contra un marco y domina primero la Plancha Lateral."
        },
        {
          id: "sab_hollow",
          phase: "Core Base",
          name: "Posición Hollow Body",
          mode: "strength",
          sets: 4,
          target: "25-40 s",
          unit: "seg",
          trackWeight: false,
          isometric: true,
          defaultTimer: 30,
          rest: 60,
          anim: "hollow_hold",
          videoId: "hollow_body",
          why: "La postura reina de toda la calistenia: conecta Handstand, Muscle Up, Dragon Flag y Natación.",
          steps: [
            "Acostado boca arriba, APLASTA la espalda baja contra el suelo (no debe caber ni una mano debajo).",
            "Levanta omóplatos y piernas estiradas manteniendo esa presión lumbar.",
            "Brazos al frente o extendidos atrás pegados a las orejas para más dificultad."
          ],
          do: ["Espalda baja 100% pegada al piso", "Respiración corta sin soltar tensión"],
          dont: ["Arquear la lumbar para bajar más los pies"],
          failTip: "Si se despega la lumbar, dobla una o ambas rodillas al instante: la forma manda."
        },
        {
          id: "sab_flex_full",
          phase: "Flexibilidad Profunda",
          name: "Sesión Completa de Flexibilidad (20 min)",
          mode: "checklist",
          duration: "20 min",
          defaultTimer: 60,
          anim: "flex_chest",
          videoId: "flex_lower",
          why: "Cierre de semana combinando hombros, espalda y tren inferior para consolidar ganancias reales de rango.",
          items: [
            ...FLEX_UPPER.items.slice(0, 3),
            ...FLEX_LOWER.items
          ]
        }
      ]
    },

    {
      id: "domingo",
      short: "DOM",
      name: "Domingo",
      focus: "Descanso Total y Recuperación",
      duration: "Libre",
      type: "rest",
      summary: "El músculo y los tendones crecen cuando descansas, no mientras entrenas. Aprovecha para caminar suave, dormir bien y exportar tu respaldo JSON.",
      tips: [
        "Cero carga en hombros, codos y muñecas hoy.",
        "Opcional: 20–30 min de caminata relajada o movilidad muy suave.",
        "Entra a Ajustes (⚙) → Exportar JSON para guardar copia de tu semana."
      ]
    }
  ];

  return {
    STORAGE_KEY: "kinetic_vacaciones_v1",
    VIDEOS,
    LADDERS,
    DAYS
  };
})();
