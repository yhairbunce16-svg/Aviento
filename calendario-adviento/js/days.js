/* ============================================================
   CONFIGURACIÓN PERSONAL
   ------------------------------------------------------------
   Edita SOLO esta sección para personalizarlo. Busca cualquier
   texto entre dobles corchetes [[ASÍ]] en todo el archivo: son
   los huecos pensados para que los rellenes tú.
   ============================================================ */

const CONFIG = {
  // Su nombre (se usa en varias cartas, puedes dejarlo o quitarlo)
  herName: "[[NOMBRE]]",

  // Cómo firmas tú las cartas (tu nombre, un apodo, "Tu persona", etc.)
  signOff: "[[TU FIRMA]]",

  // Amigas para "La Caja de Voces" (18 de diciembre).
  // Añade o quita objetos según cuántos audios vayas a tener.
  // Coloca cada archivo de audio dentro de la carpeta /audios/
  friends: [
    { name: "[[AMIGA 1]]", audio: "audios/amiga1.mp3" },
    { name: "[[AMIGA 2]]", audio: "audios/amiga2.mp3" },
    { name: "[[AMIGA 3]]", audio: "audios/amiga3.mp3" },
    { name: "[[AMIGA 4]]", audio: "audios/amiga4.mp3" }
  ]
};

/* ============================================================
   LOS 24 DÍAS
   ------------------------------------------------------------
   type: "bloqueo" | "pista" | "dinamica" | "encuentro" | "especial" | "intriga" | "final"
   dynamicType (solo si type === "dinamica"): "carta" | "versiculo" | "cancion" | "rasca" | "trivia" | "voz"
   ============================================================ */

const DAYS = [

  // ---------------------------------------------------------
  { day: 1, type: "bloqueo", pillar: "apertura",
    eyebrow: "Carta de bienvenida · 1 de diciembre",
    title: "Bienvenida a tu refugio",
    bodyHTML: `
      <p>Hola, ${CONFIG.herName}.</p>
      <p>Esto que acabas de abrir no es un calendario de adviento cualquiera. Es un sitio pequeño, hecho solo para ti, al que puedes volver cada día de diciembre cuando lo necesites. Aquí no hay prisa, ni comparaciones, ni nadie pidiéndote nada: solo alguien recordándote, un día a la vez, quién eres cuando nadie más está mirando.</p>
      <p>Sé que estos últimos meses han pesado más de la cuenta. Así que piensa en esto como tu terapia gratis diaria: un ratito tuyo, cada día, hasta Nochebuena.</p>
      <p>Algunos días habrá solo palabras. Otros, una pista. Y algunos domingos, algo que se puede tocar con las manos. Todo a su tiempo.</p>
    `,
    extra: {
      blockTitle: "Aviso oficial",
      blockBody: "Antes de nada: no le pidas a tu padre el Calendario de Adviento de Glucody. Ya tiene dueño. No preguntes más, solo confía — esta Navidad ese antojo está cubierto."
    }
  },

  // ---------------------------------------------------------
  { day: 2, type: "dinamica", dynamicType: "versiculo", pillar: "comparaciones",
    eyebrow: "Desarmar comparaciones",
    title: "No eres una versión de nadie",
    bodyHTML: `
      <p>Hoy quiero que leas algo despacio: <em class="versicle">"No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios." (Isaías 41:10)</em></p>
      <p>Lo escribo porque sé que estos meses las comparaciones han pesado: con otras, con un estándar que nadie firmó contigo. Pero tu cara cuando te ríes sin pensarlo, tu forma de fruncir el ceño cuando te concentras, ese gesto tuyo de morderte el labio cuando dudas... eso no lo tiene nadie más. No se puede comparar lo que es único.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 3, type: "dinamica", dynamicType: "carta", pillar: "mochilas",
    eyebrow: "Soltar mochilas ajenas",
    title: "Ábreme cuando sientas que cargas con algo que no es tuyo",
    bodyHTML: `
      <p class="pocket-tag">Carta de bolsillo</p>
      <p>Si hoy el ambiente en casa pesa, si una conversación de tus padres se te quedó enredada en el pecho: eso no es tuyo para arreglar. Tú no rompiste nada de eso, y no te toca a ti sostenerlo.</p>
      <p>Puedes quererlos a los dos y, aun así, no cargar con sus conflictos. Suelta el peso que no firmaste. Respira. Hoy solo tienes que ser tú.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 4, type: "dinamica", dynamicType: "cancion", pillar: "vocacion",
    eyebrow: "Validar tu vocación",
    title: "La canción de hoy",
    bodyHTML: `
      <p>Hoy no hay carta larga, solo una canción.</p>
      <p>Escúchala desde el minuto <strong>[[MINUTO EXACTO]]</strong> — esa parte, en concreto, es la que me recuerda a ti cuando te veo volver cansada de prácticas y aun así con ganas de cuidar a alguien más.</p>
      <p><strong>[[TÍTULO DE LA CANCIÓN — ARTISTA]]</strong></p>
      <p class="hint-box">✏️ Edita este bloque con tu canción real y, si quieres, añade aquí tu propia frase sobre por qué la elegiste — no hace falta citar la letra, basta con lo que tú sientes al escucharla.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 5, type: "dinamica", dynamicType: "rasca", pillar: "huella",
    eyebrow: "La huella que dejas",
    title: "Rasca y gana de verdades",
    bodyHTML: `<p>Desliza el dedo (o el ratón) sobre el recuadro gris para descubrir una verdad de hoy.</p>`,
    extra: {
      scratchText: "Hay personas que, sin que tú lo sepas, piensan en ti con cariño ahora mismo. Dejas huella aunque no la veas."
    }
  },

  // ---------------------------------------------------------
  { day: 6, type: "encuentro", pillar: "encuentro",
    eyebrow: "Domingo de encuentro · Billete Dorado #1",
    title: "Hoy nos vemos",
    bodyHTML: `<p>Guarda este billete y enséñamelo en persona hoy. Es tuyo.</p>`,
    extra: {
      giftTitle: "Calendario de Adviento Glucody",
      giftSub: "El que no debías pedirle a tu padre, porque ya era mío regalártelo a ti."
    }
  },

  // ---------------------------------------------------------
  { day: 7, type: "pista", pillar: "pista",
    eyebrow: "Dosis de terapia gratis + pista",
    title: "Un lunes más suave",
    bodyHTML: `
      <p>Lunes. Lo sé: el peor día para que todo pese un poco más. Así que aquí va tu dosis: eres mucho más fuerte de lo que esta semana te está pidiendo que seas, y aun así sigues levantándote. Eso no es poco, es todo.</p>
      <p class="hint-box">🕯 Pista para el domingo que viene: el domingo que viene la mesa de tu casa va a oler a canela, leche condensada y a ese antojo que llevas meses pidiendo sin que nadie te haga caso. Esta vez sí te van a hacer caso.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 8, type: "dinamica", dynamicType: "carta", pillar: "comparaciones",
    eyebrow: "Desarmar comparaciones",
    title: "Ábreme cuando te sientas insuficiente",
    bodyHTML: `
      <p class="pocket-tag">Carta de bolsillo</p>
      <p>Si hoy alguien dijo algo, o simplemente el espejo dijo algo, y sentiste que no llegas: no es verdad. Insuficiente es una palabra que no te queda, nunca te quedó.</p>
      <p>Lo que a otros les parece "demasiado" en ti — tu forma de sentir fuerte, de cuidar fuerte, de querer fuerte — es exactamente lo que a mí me sostiene. No le bajes el volumen a eso por nadie.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 9, type: "dinamica", dynamicType: "versiculo", pillar: "mochilas",
    eyebrow: "Soltar mochilas ajenas",
    title: "El descanso también es tuyo",
    bodyHTML: `
      <p><em class="versicle">"Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar." (Mateo 11:28)</em></p>
      <p>No naciste para arbitrar los conflictos de los demás ni para sostener la economía emocional de toda una casa. Hoy, si puedes, suelta un poco esa cuerda. El descanso no hay que ganárselo, ya es tuyo.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 10, type: "dinamica", dynamicType: "trivia", pillar: "vocacion",
    eyebrow: "Validar tu vocación",
    title: "Trivia de pareja",
    bodyHTML: `<p>Tres preguntas nuestras. ✏️ Edita las preguntas, opciones y la respuesta correcta en <code>days.js</code> para que sean 100% vuestras.</p>`,
    extra: {
      questions: [
        {
          q: "[[¿En qué lugar nos dimos cuenta de que esto iba en serio?]]",
          options: ["[[Opción A]]", "[[Opción B]]", "[[Opción C]]"],
          correct: 0
        },
        {
          q: "[[¿Cuál es la comida que siempre pides cuando sales de prácticas agotada?]]",
          options: ["[[Opción A]]", "[[Opción B]]", "[[Opción C]]"],
          correct: 0
        },
        {
          q: "[[¿Qué es lo primero que hago yo cuando te veo triste?]]",
          options: ["[[Opción A]]", "[[Opción B]]", "[[Opción C]]"],
          correct: 0
        }
      ]
    }
  },

  // ---------------------------------------------------------
  { day: 11, type: "dinamica", dynamicType: "cancion", pillar: "huella",
    eyebrow: "La huella que dejas",
    title: "La canción de hoy",
    bodyHTML: `
      <p>Escúchala desde el minuto <strong>[[MINUTO EXACTO]]</strong>.</p>
      <p><strong>[[TÍTULO DE LA CANCIÓN — ARTISTA]]</strong></p>
      <p class="hint-box">✏️ Cuéntale aquí, con tus palabras, por qué esa parte te recuerda a la huella que deja en los demás.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 12, type: "dinamica", dynamicType: "voz", pillar: "comparaciones",
    eyebrow: "Desarmar comparaciones",
    title: "Radio nocturna",
    bodyHTML: `<p>Hoy no hay carta, hay una nota de voz. Ponla cuando estés tranquila, a solas, con auriculares si puedes.</p>`,
    extra: { audio: "audios/dia12-radio-nocturna.mp3" }
  },

  // ---------------------------------------------------------
  { day: 13, type: "encuentro", pillar: "encuentro",
    eyebrow: "Domingo de encuentro · Billete Dorado #2",
    title: "Hoy nos vemos",
    bodyHTML: `<p>Guarda este billete y enséñamelo en persona hoy. Es tuyo.</p>`,
    extra: {
      giftTitle: "Tarta de 3 leches",
      giftSub: "El antojo que llevas meses pidiendo en casa. Hoy sí te hacen caso."
    }
  },

  // ---------------------------------------------------------
  { day: 14, type: "pista", pillar: "pista",
    eyebrow: "Dosis de terapia gratis + pista",
    title: "Otro lunes, otra dosis",
    bodyHTML: `
      <p>Hoy quiero recordarte que lo que haces en tus prácticas no es pequeño. Cada persona a la que cuidas con esas manos tuyas se lleva algo contigo, aunque tú no te des cuenta. Eso también es una huella.</p>
      <p class="hint-box">🕯 Pista para el domingo que viene: va a acompañarte en silencio, en las mañanas difíciles, justo al lado de las palabras en las que más confías.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 15, type: "dinamica", dynamicType: "carta", pillar: "mochilas",
    eyebrow: "Soltar mochilas ajenas",
    title: "Ábreme cuando el ambiente en casa pese demasiado",
    bodyHTML: `
      <p class="pocket-tag">Carta de bolsillo</p>
      <p>Si hoy la casa se siente tensa, respira hondo y recuerda: tú eres de paso por ese conflicto, no eres su dueña. No tienes que arreglarlo, mediarlo ni sentirlo como propio.</p>
      <p>Cuando salgas de ahí, aquí sigo yo. Escríbeme, o simplemente ven. No hace falta explicar nada para que te abrace.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 16, type: "dinamica", dynamicType: "versiculo", pillar: "vocacion",
    eyebrow: "Validar tu vocación",
    title: "Hecha con un propósito",
    bodyHTML: `
      <p><em class="versicle">"Te alabaré; porque formidables, maravillosas son tus obras." (Salmos 139:14)</em></p>
      <p>Lo que estás estudiando no es casualidad. Tu empatía, tu paciencia con quien sufre, tu manera de no rendirte en medio del cansancio: eso es vocación de verdad, y va a llevarte a tu primer trabajo con la cabeza bien alta.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 17, type: "dinamica", dynamicType: "cancion", pillar: "huella",
    eyebrow: "La huella que dejas",
    title: "La canción de hoy",
    bodyHTML: `
      <p>Escúchala desde el minuto <strong>[[MINUTO EXACTO]]</strong>.</p>
      <p><strong>[[TÍTULO DE LA CANCIÓN — ARTISTA]]</strong></p>
      <p class="hint-box">✏️ Tu reflexión aquí.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 18, type: "especial", pillar: "voces",
    eyebrow: "Especial digital · 18 de diciembre",
    title: "La Caja de Voces",
    bodyHTML: `
      <p>Les pedí a algunas personas que te quieren que te dijeran, con su propia voz, lo que significas para ellas. Toca un nombre para escuchar.</p>
      <p class="hint-box">✏️ Sustituye los nombres y sube cada audio a la carpeta <code>/audios</code> antes del 18 de diciembre.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 19, type: "dinamica", dynamicType: "rasca", pillar: "comparaciones",
    eyebrow: "Desarmar comparaciones",
    title: "Rasca y gana de verdades",
    bodyHTML: `<p>Desliza el dedo sobre el recuadro gris.</p>`,
    extra: {
      scratchText: "No estás compitiendo con nadie. No hay ranking de belleza, de paciencia ni de amor. Solo hay una versión de ti, y es la que yo elijo cada día."
    }
  },

  // ---------------------------------------------------------
  { day: 20, type: "encuentro", pillar: "encuentro",
    eyebrow: "Domingo de encuentro · Billete Dorado #3",
    title: "Hoy nos vemos",
    bodyHTML: `<p>Guarda este billete y enséñamelo en persona hoy. Es tuyo.</p>`,
    extra: {
      giftTitle: "Para acompañar tu Biblia",
      giftSub: "Algo pequeño para las páginas que más subrayas."
    }
  },

  // ---------------------------------------------------------
  { day: 21, type: "pista", pillar: "pista",
    eyebrow: "Dosis de terapia gratis + pista",
    title: "Ya casi, ya casi",
    bodyHTML: `
      <p>Quedan pocos días. Mira atrás un segundo: todo lo que has cargado este año — el divorcio de tus padres, el estrés, las críticas, el cansancio de las prácticas — y aun así sigues aquí, sigues cuidando, sigues siendo tú. Eso se llama fortaleza, aunque tú no lo llames así.</p>
      <p class="hint-box">🕯 Pista: esta semana el calendario va a parar un momento antes de abrir su último regalo. Presta atención a dos números.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 22, type: "dinamica", dynamicType: "carta", pillar: "mochilas",
    eyebrow: "Soltar mochilas ajenas",
    title: "Ábreme cuando tengas un día largo",
    bodyHTML: `
      <p class="pocket-tag">Carta de bolsillo</p>
      <p>Si hoy el día se hizo eterno, si llegaste a casa sin fuerzas para nada más: ya hiciste suficiente. No se te exige más por hoy.</p>
      <p>Dos días más y cerramos diciembre juntos. Aguanta un poco, que lo que viene merece la pena.</p>
    `
  },

  // ---------------------------------------------------------
  { day: 23, type: "intriga", pillar: "intriga",
    eyebrow: "Antesala del cierre",
    title: "",
    bodyHTML: `<p class="intriga-sub">Mañana lo entenderás. Guarda estos dos números.</p>`,
    extra: { numbers: "100 / 75" }
  },

  // ---------------------------------------------------------
  { day: 24, type: "final", pillar: "final",
    eyebrow: "Nochebuena · Billete Dorado Final",
    title: "La Joya de la Corona",
    bodyHTML: `
      <p>100 / 75. Tu primera toma de tensión manual perfecta en prácticas. El día que, sin que nadie te ayudara, demostraste que vas a ser excelente en lo tuyo. Por eso esos dos números van grabados en lo que te doy hoy.</p>
      <p class="pocket-tag">Carta de Año Nuevo</p>
      <p>${CONFIG.herName}, este diciembre quise recordarte cada día quién eres de verdad: alguien que carga menos culpa de la que cree, que vale más de lo que las comparaciones le dicen, y que está a punto de empezar su primer trabajo — el principio de todo lo que has estado construyendo.</p>
      <p>Que el año que entra te encuentre más ligera, más segura, y sabiendo que aquí, a tu lado, siempre vas a tener un lugar sin exigencias donde simplemente ser tú.</p>
      <p class="modal-signature">— ${CONFIG.signOff}</p>
    `,
    extra: {
      giftTitle: "Pulsera 100/75",
      giftSub: "Grabada con los números de tu primer gran logro en prácticas."
    }
  }

];
