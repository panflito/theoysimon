// Formato: { fecha: 'AAAA-MM-DD', hora: '21 h', lugar: 'Nombre del lugar', ciudad: 'Ciudad', entradas: 'https://link-de-entradas' }
// Las fechas que ya pasaron se ocultan solas. Si la lista queda vacía, se ve "Sin fechas próximas".
const FECHAS = [
];

(function fechas() {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const prox = FECHAS.filter(f => new Date(f.fecha + 'T23:59') >= hoy);
  if (!prox.length) return;
  const D = ['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'], M = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
  document.getElementById('lista-fechas').innerHTML = prox.map(f => {
    const d = new Date(f.fecha + 'T12:00');
    return `<div class="fecha"><div class="dia"><b>${D[d.getDay()]}</b><strong>${String(d.getDate()).padStart(2,'0')}</strong><span>${M[d.getMonth()]}</span></div>
      <div class="lugar"><strong>${f.lugar}</strong><span>${f.ciudad} · ${f.hora}</span></div>
      <a class="entradas" href="${f.entradas}" target="_blank" rel="noopener">Entradas</a></div>`;
  }).join('');
})();

// Pantallas chicas: si no entra todo sin scroll, se ocultan Instagram y YouTube y se ajustan los márgenes.
if (document.documentElement.scrollHeight > innerHeight) document.body.classList.add('compacta');

// Carrusel de merch: flechas, swipe nativo y vuelta al principio.
document.querySelectorAll('[data-carrusel]').forEach(c => {
  const p = c.querySelector('.pista'), n = p.children.length, cuenta = c.querySelector('.cuenta');
  const actual = () => Math.round(p.scrollLeft / p.clientWidth);
  const ir = d => p.scrollTo({ left: ((actual() + d + n) % n) * p.clientWidth, behavior: 'smooth' });
  c.querySelector('.ant').addEventListener('click', () => ir(-1));
  c.querySelector('.sig').addEventListener('click', () => ir(1));
  if (cuenta) p.addEventListener('scroll', () => { cuenta.textContent = `${actual() + 1}/${n}`; });
});

// Fondo: personajes al azar, sin tapar el logo y sin amontonarse.
(function fondo() {
  const P = [ // [archivo, ancho/alto, alto base en px]
    ['perro', .80, 120], ['picapiedras', .55, 106], ['fantasma', 1.83, 50],
    ['anteojos', 1.48, 60], ['contrabajo', .57, 115], ['sombrero', .64, 150]
  ];
  const caja = document.querySelector('.fondo');
  const W = caja.clientWidth, H = caja.clientHeight;
  const l = document.getElementById('logo').getBoundingClientRect(), m = 18;
  const caja_ = e => ({ x: e.left - m, y: e.top - m, w: e.width + 2 * m, h: e.height + 2 * m });
  // Nada detrás del logo ni del título MERCH.
  const prohibidos = [l, document.getElementById('t-merch').getBoundingClientRect()].map(caja_);
  // Los recuadros y botones tapan lo que tengan atrás: no poner personajes cuyo centro quede debajo (se desperdiciarían).
  const tapas = [...document.querySelectorAll('.fechas, .merch .item, .musica, .redes')].map(e => e.getBoundingClientRect());
  const tapado = c => tapas.some(t => c.x + c.w / 2 > t.left && c.x + c.w / 2 < t.right && c.y + c.h / 2 > t.top && c.y + c.h / 2 < t.bottom);
  const cruce = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const r = (a, b) => a + Math.random() * (b - a);
  const puestos = [];
  const meta = Math.min(24, Math.round(W * H / 30000));   // ~11 en un celular, hasta 24 en compu
  // Grupitos: los personajes se juntan alrededor de unos pocos centros al azar y quedan huecos (aire) entre grupos.
  const grupos = Array.from({ length: Math.max(3, Math.round(meta / 3.5)) }, () => ({ x: r(0, W), y: r(0, H) }));
  const cerca = (g, d) => g + (Math.random() + Math.random() + Math.random() - 1.5) * d;
  for (let i = 0, k = Math.floor(r(0, P.length)); i < 900 && puestos.length < meta; i++) {
    const [n, asp, alto] = P[k % P.length];
    const h = alto * r(.9, 1.1), w = h * asp;
    const g = grupos[i % grupos.length];
    const c = { x: cerca(g.x, 220) - w / 2, y: cerca(g.y, 220) - h / 2, w, h };
    if (c.x < -w * .3 || c.x > W - w * .7 || c.y < -h * .2 || c.y > H - h * .6) continue;
    if (prohibidos.some(z => cruce(c, z) > 0) || tapado(c)) continue;
    if (puestos.some(p => cruce(c, p) > .22 * Math.min(c.w * c.h, p.w * p.h))) continue;
    puestos.push(c); k++;
    const img = new Image();
    img.src = `media/${n}.png`; img.alt = '';
    Object.assign(img.style, {
      left: c.x + 'px', top: c.y + 'px', height: h + 'px',
      opacity: Math.random() < .5 ? .85 : .38,
      transform: `rotate(${r(-14, 14).toFixed(0)}deg) scaleX(${Math.random() < .35 ? -1 : 1})`,
      animationDelay: `-${r(0, 10).toFixed(1)}s`
    });
    caja.insertBefore(img, caja.firstChild);
  }
})();

// Para quien abre la consola.
console.log(
  '%cTHEO Y SIMÓN%c\n\nSi estás leyendo esto, sos de los nuestros.\n\n' +
  '▶ Escuchá:  https://open.spotify.com/artist/2Ab0XAShZJTAEQoJFq0nRM\n' +
  '▶ Mirá:     https://www.youtube.com/watch?v=lta22JNHBfY\n' +
  '▶ Seguinos: https://www.instagram.com/theo__simon\n\n' +
  'El código está en https://github.com/panflito/theoysimon',
  'font: 700 28px "Space Mono", monospace; color: #fff; background: #000; padding: 8px 14px; border: 2px solid #fff; border-radius: 10px',
  'font: 13px "Space Mono", monospace; color: inherit'
);
