# Calendario de Adviento — "Mírate desde mis ojos"

## 1. Qué tienes aquí

```
calendario-adviento/
├── index.html        → la página
├── css/style.css      → todo el estilo (colores, tipografía)
├── js/days.js         → EL ARCHIVO QUE VAS A EDITAR: los 24 días + tu configuración
├── js/script.js       → la lógica (bloqueo por fecha, modo admin, interacciones)
└── audios/            → aquí van los .mp3 de la Caja de Voces y la nota de voz
```

No necesitas tocar `script.js` ni `style.css` para personalizarlo. El 95% de los
cambios se hacen en **`js/days.js`**.

## 2. Antes de subirlo: busca `[[ASÍ ENTRE CORCHETES]]`

Abre `js/days.js` y rellena, al principio del archivo, dentro de `CONFIG`:

- `herName` → su nombre.
- `signOff` → cómo firmas tú.
- `friends` → los nombres de las 4 amigas de "La Caja de Voces" (día 18).

Luego baja por los 24 días y sustituye los corchetes que encuentres:

- **Día 4, 11 y 17** (canción): título de la canción, artista, minuto exacto y tu
  propia frase (no hace falta citar la letra, basta con lo que sientes al oírla).
- **Día 10** (trivia): las 3 preguntas, las opciones y cuál es la correcta
  (`correct: 0` significa que la primera opción es la correcta, `correct: 1` la
  segunda, etc.).

Todo lo demás (las cartas, los versículos, el billete dorado de cada domingo,
la intriga del 23, el cierre del 24) ya está escrito y listo para usar tal cual,
aunque por supuesto puedes editarlo si quieres darle tu toque.

## 3. Sube los audios

Antes del **18 de diciembre**, coloca dentro de `/audios` los archivos que
nombraste en `CONFIG.friends` (por ejemplo `amiga1.mp3`, `amiga2.mp3`...) y,
si quieres la nota de voz del día 12, un archivo llamado
`dia12-radio-nocturna.mp3`.

Formato recomendado: `.mp3`, pesando lo menos posible (un audio de WhatsApp
exportado normalmente ya sirve).

## 4. Pruébalo tú antes de que lo vea ella

Abre `index.html` con doble clic — funciona directamente en tu navegador sin
necesitar internet ni instalar nada.

Para ver **todos los días desbloqueados** (sin esperar a cada fecha), tienes
dos formas, pensadas para que solo tú las conozcas:

1. Añade `?admin=1` al final de la URL (por ejemplo, una vez subido a Netlify:
   `https://tu-calendario.netlify.app/?admin=1`).
2. O, directamente en la página, haz clic 5 veces seguidas sobre el título
   "Mírate desde mis ojos".

Verás una franja arriba del todo que dice "MODO ADMIN" con un botón para
salir. Mientras estás en modo admin puedes abrir cualquier día para revisarlo
o probar una interacción (el rasca y gana, la trivia, etc.) sin que cuente
como que ella ya lo vio — eso solo lo controla el propio bloqueo por fecha.

## 5. Subirlo a Netlify (gratis, en 5 minutos)

**Opción A — arrastrar y soltar (la más rápida, sin cuenta de GitHub):**

1. Entra en [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta **`calendario-adviento`** completa (la carpeta, no el
   zip) a esa página.
3. En unos segundos te da una URL fija tipo `https://nombre-al-azar.netlify.app`.
4. Puedes cambiar ese nombre por uno tuyo en *Site settings → Change site name*
   (por ejemplo `vuestro-adviento.netlify.app`).
5. Guarda esa URL — es la que compartes con ella. Si vuelves a arrastrar la
   carpeta después de editar algo (por ejemplo, para subir los audios de la
   Caja de Voces antes del 18), la URL no cambia.

**Opción B — con una cuenta de Netlify conectada a GitHub (más cómoda a
largo plazo, permite editar desde el navegador):**

1. Sube esta carpeta a un repositorio de GitHub (puede ser privado).
2. En Netlify, *Add new site → Import an existing project → GitHub* y elige
   el repositorio.
3. Déjalo todo por defecto (no hay build command, es HTML puro) y pulsa
   *Deploy*.
4. Cada vez que cambies algo en GitHub (por ejemplo, subir un audio), Netlify
   vuelve a publicar solo en unos segundos, con la misma URL.

## 6. El bloqueo por fecha, en corto

El sitio usa la fecha real del visitante en la zona horaria de Madrid. El
día *N* se desbloquea exactamente el *N* de diciembre de 2026 y se queda
desbloqueado para siempre después (puede volver a leer cartas pasadas). Antes
de su fecha, la casilla se ve atenuada con un candado y no se puede abrir —
ni para ti, a menos que actives el modo admin.

Si algún año quisieras reutilizar el calendario, solo cambia la constante
`YEAR` al principio de `js/script.js`.
