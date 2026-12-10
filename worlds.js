// Los mundos de la historia: textos, colores, paisaje, decoración del mapa e hito final.
// Una sola lista (no listas paralelas) para que nunca se desalineen. El último es el cielo infinito.
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const TREE = c => `<rect x="-3" y="2" width="6" height="14" rx="2" fill="#8B5A2B"/><circle cy="-6" r="13" fill="${c}"/><circle cx="-5" cy="-10" r="4" fill="#fff" opacity=".25"/>`;
const PINE = (c, snow) => `<rect x="-2.5" y="7" width="5" height="8" fill="#6B4430"/><path d="M0 -18 l13 26 h-26z" fill="${c}"/>${snow ? '<path d="M0 -18 l5 10 l-5 -2 l-5 2z" fill="#fff"/>' : ''}`;
const CLOUD = c => `<g fill="${c}"><circle cx="-8" r="8"/><circle cx="4" cy="-4" r="10"/><circle cx="12" cy="2" r="7"/><rect x="-8" y="0" width="20" height="8" rx="4"/></g>`;
const STAR = c => `<path d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4z" fill="${c}"/>`;
const MILL = s => `<g transform="scale(${s})"><path d="M-7 18 L-4 -6 H4 L7 18z" fill="#FFF3E0"/><path d="M-6 -6 L0 -13 L6 -6z" fill="var(--t2)"/><g stroke="#8B5A2B" stroke-width="2.5"><path d="M0 -8 L-13 -21 M0 -8 L13 -21 M0 -8 L-13 5 M0 -8 L13 5"/></g><rect x="-2" y="8" width="4" height="10" fill="#8B5A2B"/></g>`;
const BOLT = `<path d="M2 -14 L-6 2 H0 L-3 14 L7 -4 H1z" fill="#FFE066" stroke="#E8A400" stroke-width="1"/>`;

const WORLD_DATA = [
  { name: 'El Huerto de la Abuela', c: '#51CF66', theme: ['#51CF66', '#FFD43B', '#A0522D'],
    intro: 'Una ráfaga de viento traviesa ha enredado todas las veletas del huerto. Las flechas apuntan a todas partes y nadie sabe por dónde sopla el aire. Desenrédalas una a una: toca una flecha y sale volando si nada le tapa el camino. Si choca con otra, pierdes una vida.',
    mid: 'La abuela se asoma a la ventana: «¡Esa ráfaga no para quieta! Ayer me despeinó las lechugas». A lo lejos, una nubecilla con ojos se ríe y se esconde detrás del pajar.',
    outro: 'Las veletas giran tranquilas otra vez. Pero la ráfaga se ha escapado silbando hacia el mar…',
    scene: () => `<circle cx="335" cy="42" r="24" fill="var(--t2)"/><path d="M0 118 Q100 78 200 112 T400 100 V160 H0Z" fill="var(--t1)"/><path d="M0 138 Q120 110 260 132 T400 128 V160 H0Z" fill="color-mix(in srgb, var(--t1) 70%, #1b4d1b)"/>` +
      range(9, i => `<rect x="${18 + i * 22}" y="${100 - Math.sin(i) * 4}" width="6" height="26" rx="2" fill="var(--t3)"/>`) + `<rect x="14" y="106" width="196" height="5" rx="2" fill="var(--t3)"/>` +
      range(6, i => `<circle cx="${250 + i * 24}" cy="${128 + (i % 2) * 6}" r="7" fill="#FF6B6B"/>`),
    decos: [TREE('var(--t1)'), `<path d="M0 14 V2" stroke="#2F9E44" stroke-width="2.5"/>${range(5, i => `<circle cx="${(Math.cos(i * 1.26) * 5).toFixed(1)}" cy="${(Math.sin(i * 1.26) * 5 - 2).toFixed(1)}" r="4" fill="#FF8FAB"/>`)}<circle cy="-2" r="3" fill="#FFD43B"/>`,
      `<circle r="8" fill="#FF6B6B"/><path d="M-4 -8 l4 3 l4 -3" stroke="#2F9E44" stroke-width="2.5" fill="none"/>`, `<circle cx="-8" r="8" fill="var(--t1)"/><circle cx="6" cy="-3" r="10" fill="var(--t1)"/>`],
    landmark: ['Casa de la abuela', `<rect x="-16" y="-6" width="32" height="24" fill="#FFF3E0"/><path d="M-21 -4 L0 -23 L21 -4z" fill="#FF6B6B"/><rect x="-4" y="6" width="8" height="12" fill="#8B5A2B"/><rect x="7" y="0" width="6" height="6" fill="#74C0FC"/><rect x="-13" y="0" width="6" height="6" fill="#74C0FC"/>`] },

  { name: 'El Puerto', c: '#22B8CF', theme: ['#22B8CF', '#4C8DFF', '#FF6B6B'],
    intro: 'En el puerto los barcos no pueden zarpar: la ráfaga ha amontonado las flechas de los muelles. Novedad: las flechas redondas giran 90° cada vez que las tocas, y salen en cuanto apuntan a un camino libre.',
    mid: 'Un viejo marinero te guiña un ojo: «La ráfaga pasó por aquí dando vueltas como una peonza. Por eso las boyas giran solas».',
    outro: 'Los barcos salen en fila, uno detrás de otro. La ráfaga se cuela entre los árboles del bosque.',
    tip: 'Las flechas redondas giran al tocarlas y salen cuando apuntan a un camino libre.',
    scene: () => `<circle cx="70" cy="40" r="20" fill="#FFD43B"/><rect x="320" y="40" width="22" height="80" fill="#fff"/>` + range(3, i => `<rect x="320" y="${52 + i * 24}" width="22" height="10" fill="var(--t3)"/>`) +
      `<path d="M150 104 h80 l-12 18 h-56z" fill="var(--t3)"/><path d="M190 100 v-50 l32 46z" fill="#fff"/>` +
      `<path d="M0 115 ${range(10, () => 'q20 -12 40 0 ')} V160 H0Z" fill="var(--t1)"/><path d="M0 132 ${range(10, () => 'q20 -10 40 0 ')} V160 H0Z" fill="var(--t2)"/>`,
    decos: [`<path d="M-16 0 q8 -8 16 0 t16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`, `<path d="M-14 4 h28 l-5 8 h-18z" fill="var(--t3)"/><path d="M0 3 v-20 l12 18z" fill="#fff"/>`,
      `<path d="M-10 0 q10 -9 18 0 q-8 9 -18 0z" fill="#FFA94D"/><path d="M8 0 l7 -6 v12z" fill="#FFA94D"/><circle cx="-4" cy="-1" r="1.6" fill="#333"/>`, `<circle r="8" fill="#fff"/><path d="M-8 0 a8 8 0 0 1 16 0z" fill="var(--t3)"/>`],
    landmark: ['El faro', `<path d="M-8 18 L-5 -14 H5 L8 18z" fill="#fff"/><rect x="-6" y="-3" width="12" height="5" fill="var(--t3)"/><rect x="-7" y="8" width="14" height="5" fill="var(--t3)"/><rect x="-6" y="-21" width="12" height="7" fill="#FFD43B"/><path d="M-8 -21 L0 -28 L8 -21z" fill="var(--t3)"/>`] },

  { name: 'El Bosque de los Ecos', c: '#2F9E44', theme: ['#2F9E44', '#845EF7', '#6B4430'],
    intro: 'Entre los árboles, las flechas se retuercen como raíces. Novedad: hay rocas cubiertas de musgo que no se mueven nunca. Ninguna flecha puede atravesarlas, así que fíjate bien hacia dónde apunta cada una.',
    mid: 'Un eco repite tus pasos: «…pasos… pasos…». Entre las setas encuentras una pluma de nube. La ráfaga ha descansado aquí.',
    outro: 'Los senderos vuelven a llevar a algún sitio. La ráfaga sube, cada vez más alto, hacia la montaña.',
    tip: 'Las rocas grises no se mueven: ninguna flecha puede pasar a través de ellas.',
    scene: () => `<path d="M0 128 Q200 108 400 128 V160 H0Z" fill="color-mix(in srgb, var(--t1) 60%, #10301a)"/>` +
      range(9, i => { const x = 20 + i * 46, h = 60 + (i * 37 % 35); return `<rect x="${x - 4}" y="116" width="8" height="18" fill="var(--t3)"/><path d="M${x} ${118 - h} l26 ${h} h-52z" fill="${i % 2 ? 'var(--t1)' : 'color-mix(in srgb, var(--t1) 70%, #0b2a14)'}"/>` }) +
      range(7, i => `<circle cx="${40 + i * 55}" cy="${30 + (i * 23 % 40)}" r="3" fill="var(--t2)"/>`),
    decos: [PINE('var(--t1)'), PINE('color-mix(in srgb, var(--t1) 70%, #0b2a14)'), `<rect x="-3" y="0" width="6" height="9" rx="2" fill="#FFF3E0"/><path d="M-11 1 a11 10 0 0 1 22 0z" fill="#FF6B6B"/><circle cx="-4" cy="-4" r="2" fill="#fff"/>`,
      `<circle r="7" fill="#FFE066" opacity=".3"/><circle r="2.6" fill="#FFE066"/>`],
    landmark: ['El roble de los ecos', `<rect x="-4" y="0" width="8" height="18" fill="#6B4430"/><circle cy="-8" r="15" fill="var(--t1)"/><circle cx="-11" cy="-1" r="9" fill="var(--t1)"/><circle cx="11" cy="-1" r="9" fill="var(--t1)"/><circle cx="4" cy="-12" r="3" fill="var(--t2)"/>`] },

  { name: 'La Montaña Nevada', c: '#4C8DFF', theme: ['#74C0FC', '#4C6EF5', '#FFFFFF'],
    intro: 'Hace tanto frío que algunas flechas se han congelado. Novedad: las flechas de hielo necesitan dos toques. El primero rompe el hielo (sin gastar vida) y el segundo la hace salir, si tiene el camino libre.',
    mid: 'Un pastor de cabras te cuenta que la ráfaga estornudó sobre la cumbre y lo dejó todo helado. «Parece asustada», dice. «Como si huyera de algo».',
    outro: 'Desde la cima se ve un desierto dorado… y un remolino de arena que baila sobre las dunas.',
    tip: 'Las flechas con hielo necesitan dos toques: el primero solo rompe el hielo.',
    scene: () => `<path d="M-20 140 L80 40 L150 110 L230 20 L330 120 L380 70 L440 140 V160 H-20Z" fill="var(--t2)"/>` +
      `<path d="M60 60 L80 40 L100 60 L90 56 L80 64 L70 56Z M208 42 L230 20 L252 42 L240 38 L230 48 L220 38Z" fill="var(--t3)"/>` +
      `<path d="M0 135 Q200 115 400 135 V160 H0Z" fill="#fff"/>` + range(14, i => `<circle cx="${(i * 71) % 400}" cy="${(i * 37) % 90 + 10}" r="2.5" fill="#fff"/>`),
    decos: [`<path d="M-18 12 L0 -14 L18 12z" fill="var(--t2)"/><path d="M-6 -5 L0 -14 L6 -5 L2 -7 L0 -4 L-2 -7z" fill="#fff"/>`, PINE('#2F9E44', true),
      `<path d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`, `<ellipse rx="11" ry="7" fill="#ADB5BD"/>`],
    landmark: ['La cumbre', `<path d="M-22 16 L0 -16 L22 16z" fill="var(--t2)"/><path d="M-7 -5 L0 -16 L7 -5 L3 -7 L0 -3 L-3 -7z" fill="#fff"/><path d="M0 -16 V-31" stroke="#333" stroke-width="2"/><path d="M0 -31 h11 l-3 4 l3 4 h-11z" fill="#FF6B6B"/>`] },

  { name: 'El Desierto de Ámbar', c: '#FF9F43', theme: ['#FFA94D', '#FFD43B', '#2F9E44'],
    intro: 'En el desierto las flechas viajan en caravana. Novedad: las flechas unidas por una cuerda salen juntas, así que las dos necesitan tener el camino libre a la vez.',
    mid: 'Un camello muy sabio mastica despacio: «La ráfaga no es mala. Lleva días huyendo de una nube negra que se lo traga todo».',
    outro: 'El remolino se deshace. La ráfaga, agotada, sube hasta un mar de nubes para esconderse.',
    tip: 'Las flechas unidas por una cuerda salen juntas: las dos necesitan el camino libre.',
    scene: () => `<circle cx="300" cy="50" r="30" fill="var(--t2)"/><path d="M0 120 Q90 90 180 118 T400 108 V160 H0Z" fill="var(--t1)"/><path d="M0 140 Q150 118 300 138 T400 136 V160 H0Z" fill="color-mix(in srgb, var(--t1) 75%, #7a3b00)"/>` +
      `<g fill="var(--t3)"><rect x="80" y="78" width="14" height="44" rx="7"/><rect x="66" y="88" width="10" height="20" rx="5"/><rect x="96" y="84" width="10" height="18" rx="5"/></g>`,
    decos: [`<g fill="var(--t3)"><rect x="-4" y="-14" width="8" height="28" rx="4"/><rect x="-12" y="-6" width="6" height="12" rx="3"/><rect x="6" y="-10" width="6" height="10" rx="3"/></g>`,
      `<path d="M-18 8 q18 -18 36 0z" fill="var(--t2)"/>`, `<ellipse rx="9" ry="6" fill="#C9A27A"/>`, `<path d="M0 12 V-6" stroke="#8B5A2B" stroke-width="3"/><path d="M0 -6 q-12 -2 -16 6 M0 -6 q12 -2 16 6 M0 -6 q-4 -10 -12 -10 M0 -6 q4 -10 12 -10" stroke="#2F9E44" stroke-width="3.5" fill="none" stroke-linecap="round"/>`],
    landmark: ['La gran duna', `<path d="M-24 16 L0 -16 L24 16z" fill="#E8B96A"/><path d="M0 -16 L24 16 H6z" fill="#C9954A"/>`] },

  { name: 'El Mar de Nubes', c: '#B197FC', theme: ['#99E9F2', '#B197FC', '#FFFFFF'],
    intro: 'Por encima del desierto flota un mar de nubes blandas. Novedad: algunas flechas están escondidas bajo la niebla. Se descubren en cuanto queda un hueco a su lado. Hasta entonces no se pueden tocar: saca primero las de alrededor.',
    mid: 'Entre la niebla oyes un hipo: ¡hip! Es la ráfaga, temblando. «No me riñas», susurra. «La Gran Tormenta viene detrás de mí».',
    outro: 'La ráfaga se atreve a hablarte: «Ayúdame a llegar a casa. Antes de mi castillo están los molinos… y el volcán».',
    tip: 'Las flechas bajo la niebla aparecen cuando se vacía una casilla a su lado.',
    scene: () => `<path d="M20 120 a120 120 0 0 1 240 0" fill="none" stroke="#FF8787" stroke-width="8" opacity=".6"/><path d="M32 120 a108 108 0 0 1 216 0" fill="none" stroke="#FFD43B" stroke-width="8" opacity=".6"/><path d="M44 120 a96 96 0 0 1 192 0" fill="none" stroke="#69DB7C" stroke-width="8" opacity=".6"/>` +
      range(7, i => `<g fill="#fff"><circle cx="${i * 66 - 10}" cy="${130 - (i % 2) * 10}" r="28"/><circle cx="${i * 66 + 22}" cy="${136 - (i % 2) * 6}" r="22"/></g>`) + `<rect x="0" y="138" width="400" height="30" fill="#fff"/>`,
    decos: [CLOUD('#fff'), CLOUD('#fff'), `<path d="M-14 6 a14 14 0 0 1 28 0" fill="none" stroke="#FF8787" stroke-width="3"/><path d="M-10 6 a10 10 0 0 1 20 0" fill="none" stroke="#FFD43B" stroke-width="3"/>`,
      `<path d="M-8 0 q4 -6 8 0 q4 -6 8 0" stroke="#495057" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    landmark: ['El arcoíris', `<path d="M-22 12 a22 22 0 0 1 44 0" fill="none" stroke="#FF8787" stroke-width="5"/><path d="M-16 12 a16 16 0 0 1 32 0" fill="none" stroke="#FFD43B" stroke-width="5"/><path d="M-10 12 a10 10 0 0 1 20 0" fill="none" stroke="#69DB7C" stroke-width="5"/>${CLOUD('#fff')}`] },

  { name: 'La Ciudad de los Molinos', c: '#F59F00', theme: ['#FFD43B', '#FF8787', '#8B5A2B'],
    intro: 'Los molineros guardan el viento en sacos y lo cuentan soplo a soplo. Novedad: aquí los toques están contados. Romper hielo y girar flechas también gasta toques. Si se acaban antes de vaciar el tablero, hay que repetir el nivel. Piensa antes de tocar.',
    mid: 'El alcalde de los molinos anota cada soplo en un libro enorme. «La Tormenta pasó anoche y nos robó cien vientos», protesta. «¡Cien!».',
    outro: 'Los molinos vuelven a girar. Al fondo, una montaña echa humo: el volcán. La ráfaga traga saliva.',
    tip: 'Toques contados (la manita de arriba). Romper hielo y girar también cuentan.',
    scene: () => `<path d="M0 120 Q100 96 200 118 T400 110 V160 H0Z" fill="var(--t1)"/>` + range(4, i => `<g transform="translate(${60 + i * 95} ${92 - (i % 2) * 8}) scale(2)">${MILL(1)}</g>`) +
      `<path d="M0 140 Q200 124 400 140 V160 H0Z" fill="color-mix(in srgb, var(--t1) 70%, #8B5A2B)"/>`,
    decos: [MILL(.9), `<path d="M0 12 V0" stroke="#2F9E44" stroke-width="2.5"/><path d="M-6 -2 q6 -12 12 0 q-6 6 -12 0z" fill="var(--t2)"/>`, `<path d="M-12 10 q12 -26 24 0z" fill="#E8B96A"/>`, `<circle r="7" fill="#FFD43B"/><circle r="3" fill="#8B5A2B"/>`],
    landmark: ['El gran molino', MILL(1.4)] },

  { name: 'El Volcán Dormilón', c: '#FA5252', theme: ['#FF6B35', '#C92A2A', '#495057'],
    intro: 'El volcán ronca y la lava avanza despacio. Novedad: cada nivel tiene una cuenta atrás (el reloj de arriba). Vacía el tablero antes de que llegue a cero. El reloj se para mientras lees o miras el mapa.',
    mid: 'El volcán bosteza y suelta un anillo de humo. «Tranquila, ráfaga», retumba. «La Tormenta no se atreve a acercarse al fuego».',
    outro: 'La lava se enfría en rocas brillantes. Al otro lado aparece, por fin, el castillo de la ráfaga.',
    tip: 'Hay cuenta atrás: vacía el tablero antes de que llegue a cero.',
    scene: () => `<path d="M60 160 L170 40 H230 L340 160z" fill="var(--t3)"/><path d="M170 40 Q200 70 230 40" fill="var(--t1)"/><path d="M188 48 Q196 100 180 160 H220 Q206 100 214 48z" fill="var(--t1)" opacity=".85"/>` +
      range(3, i => `<circle cx="${200 + i * 14}" cy="${26 - i * 12}" r="${10 + i * 4}" fill="#ADB5BD" opacity=".7"/>`) + `<path d="M0 145 Q200 132 400 145 V160 H0Z" fill="var(--t2)"/>`,
    decos: [`<ellipse rx="11" ry="7" fill="var(--t3)"/><ellipse cx="2" cy="-2" rx="4" ry="2" fill="var(--t1)"/>`, `<circle r="6" fill="#ADB5BD" opacity=".7"/><circle cx="7" cy="-6" r="8" fill="#ADB5BD" opacity=".6"/>`,
      `<path d="M-5 8 L0 -10 L5 8z" fill="#E599F7"/><path d="M0 -10 L5 8 H2z" fill="#BE4BDB"/>`, `<ellipse rx="12" ry="5" fill="var(--t1)"/>`],
    landmark: ['El cráter', `<path d="M-24 16 L-8 -12 H8 L24 16z" fill="var(--t3)"/><path d="M-8 -12 Q0 -4 8 -12" fill="var(--t1)"/><circle cy="-22" r="7" fill="#ADB5BD" opacity=".8"/>`] },

  { name: 'El Castillo de la Ráfaga', c: '#F06595', theme: ['#F06595', '#B197FC', '#FFFFFF'],
    intro: 'Esta es la casa de la ráfaga, pero la Tormenta la ha llenado de nudos. Aquí aparecen todas las reglas a la vez: giros, rocas, hielo, cuerdas, niebla, toques contados y reloj.',
    mid: 'En la torre más alta hay un retrato: la ráfaga de pequeña, jugando con cometas. «Antes todo era un juego», suspira. «Quiero que vuelva a serlo».',
    outro: 'El castillo queda en calma. Pero el cielo se oscurece: la Gran Tormenta ha venido a buscaros.',
    scene: () => `<g fill="var(--t1)"><rect x="160" y="60" width="80" height="60"/><rect x="146" y="40" width="22" height="80"/><rect x="232" y="40" width="22" height="80"/></g>` +
      `<path d="M144 42 l13 -24 l13 24z M230 42 l13 -24 l13 24z" fill="var(--t2)"/><rect x="190" y="90" width="20" height="30" rx="10" fill="var(--t2)"/>` +
      range(6, i => `<g fill="var(--t3)"><circle cx="${i * 80 - 10}" cy="${128 - (i % 2) * 8}" r="26"/><circle cx="${i * 80 + 22}" cy="${132 - (i % 2) * 8}" r="22"/></g>`) + `<rect x="0" y="136" width="400" height="30" fill="var(--t3)"/>`,
    decos: [CLOUD('#fff'), STAR('#FFD43B'), `<path d="M0 12 V-10" stroke="#495057" stroke-width="2"/><path d="M0 -10 h12 l-3 4 l3 4 h-12z" fill="var(--t1)"/>`, `<path d="M0 10 v8" stroke="#fff" stroke-width="1.5"/><ellipse rx="8" ry="10" fill="var(--t2)"/>`],
    landmark: ['Castillo de la ráfaga', `<rect x="-16" y="-4" width="32" height="22" fill="var(--t1)"/><rect x="-21" y="-14" width="10" height="32" fill="var(--t1)"/><rect x="11" y="-14" width="10" height="32" fill="var(--t1)"/><path d="M-22 -14 l6 -11 l6 11z M10 -14 l6 -11 l6 11z" fill="var(--t2)"/><rect x="-4" y="6" width="8" height="12" rx="4" fill="var(--t2)"/>`] },

  { name: 'El Ojo de la Tormenta', c: '#5C7CFA', theme: ['#5C7CFA', '#343A40', '#FFE066'],
    intro: 'Dentro de la Gran Tormenta todo da vueltas. Es el último viaje. La ráfaga te coge de la mano: «Juntas podemos desenredarla».',
    mid: 'En el centro de la Tormenta no hay maldad, solo un nudo enorme de vientos perdidos que no saben volver a casa.',
    outro: 'El último nudo se suelta. La Tormenta se deshace en mil brisas que vuelven a sus huertos, puertos y molinos. La ráfaga sonríe: «Gracias. ¿Seguimos jugando?». ¡Fin de la historia!',
    scene: () => range(5, i => `<g fill="var(--t2)" opacity="${.5 + i * .1}">${CLOUD('var(--t2)').replace('<g fill="var(--t2)">', `<g transform="translate(${i * 90 + 20} ${30 + (i % 2) * 20}) scale(3)">`)}</g>`) +
      `<g transform="translate(150 70) scale(2.2)">${BOLT}</g><g transform="translate(300 90) scale(1.6)">${BOLT}</g>` +
      `<path d="M200 140 m-60 0 a60 22 0 1 0 120 0 a44 16 0 1 0 -88 0 a28 10 0 1 0 56 0" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/><path d="M0 150 H400 V160 H0z" fill="var(--t2)"/>`,
    decos: [CLOUD('#495057'), BOLT, `<path d="M0 -8 q6 8 0 12 q-6 -4 0 -12z" fill="#74C0FC"/>`, `<path d="M-10 0 a10 4 0 1 0 20 0 a7 3 0 1 0 -14 0" fill="none" stroke="#fff" stroke-width="2.5"/>`],
    landmark: ['El ojo', `<circle r="18" fill="var(--t2)"/><path d="M-14 0 a14 6 0 1 0 28 0 a10 4 0 1 0 -20 0 a6 2 0 1 0 12 0" fill="none" stroke="#fff" stroke-width="3"/>${BOLT}`] },

  { name: 'El Cielo Infinito', c: '#F7B500', theme: ['#F7B500', '#364FC7', '#FFF3BF'],
    intro: 'Ya no queda nada enredado… salvo para quien quiera más. Te damos la bienvenida al cielo infinito: niveles sin fin, cada vez más grandes y con todas las reglas mezcladas.',
    scene: () => range(30, i => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 110 + 6}" r="${1.5 + i % 3}" fill="var(--t1)"/>`) +
      `<circle cx="320" cy="44" r="24" fill="var(--t3)"/><circle cx="332" cy="38" r="22" fill="var(--t2)"/><path d="M0 130 Q200 100 400 130 V160 H0Z" fill="var(--t2)"/>`,
    decos: [STAR('var(--t1)'), STAR('#fff'), `<circle r="9" fill="#B197FC"/><ellipse rx="15" ry="4" fill="none" stroke="#FFD43B" stroke-width="2.2"/>`, `<circle r="2" fill="#fff"/>`],
    landmark: ['', ''] },
];
const sceneSVG = (w, extra = '') => `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">${WORLD_DATA[w].scene()}${extra}</svg>`;
// la ráfaga: una nubecilla con ojos y estela
const GUST = away => `<g class="gust${away ? ' away' : ''}"><g><path class="tail" d="M-18 -6 q-30 -14 -62 -2 M-20 8 q-28 10 -54 0"/>` +
  `<circle cx="0" cy="0" r="20" fill="#fff"/><circle cx="18" cy="4" r="14" fill="#fff"/><circle cx="-14" cy="6" r="13" fill="#fff"/>` +
  `<circle cx="6" cy="-2" r="3.2" fill="#3B1F3F"/><circle cx="17" cy="-2" r="3.2" fill="#3B1F3F"/><path d="M7 7 q5 5 10 0" stroke="#3B1F3F" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
  `<circle cx="1" cy="5" r="3" fill="#FF8FAB" opacity=".7"/><circle cx="23" cy="5" r="3" fill="#FF8FAB" opacity=".7"/></g></g>`;

if (typeof module !== 'undefined') module.exports = { WORLD_DATA, sceneSVG, GUST };
