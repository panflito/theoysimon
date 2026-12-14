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

// Fondo: personajes al azar, sin tapar el logo y sin amontonarse.
(function fondo() {
  const P = [ // [archivo, ancho/alto, alto base en px]
    ['perro', .80, 120], ['picapiedras', .55, 106], ['fantasma', 1.83, 50],
    ['anteojos', 1.48, 60], ['contrabajo', .57, 115], ['sombrero', .64, 150]
  ];
  const caja = document.querySelector('.fondo');
  const W = caja.clientWidth, H = caja.clientHeight;
  const l = document.getElementById('logo').getBoundingClientRect(), m = 18;
  const prohibido = { x: l.left - m, y: l.top - m, w: l.width + 2 * m, h: l.height + 2 * m };
  // Los recuadros y botones tapan lo que tengan atrás: no poner personajes cuyo centro quede debajo (se desperdiciarían).
  const tapas = [...document.querySelectorAll('.fechas, .musica, .redes')].map(e => e.getBoundingClientRect());
  const tapado = c => tapas.some(t => c.x + c.w / 2 > t.left && c.x + c.w / 2 < t.right && c.y + c.h / 2 > t.top && c.y + c.h / 2 < t.bottom);
  const cruce = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const r = (a, b) => a + Math.random() * (b - a);
  const puestos = [];
  const meta = Math.min(30, Math.round(W * H / 24000));   // ~14 en un celular, hasta 30 en compu
  for (let i = 0, k = Math.floor(r(0, P.length)); i < 600 && puestos.length < meta; i++) {
    const [n, asp, alto] = P[k % P.length];
    const h = alto * r(.9, 1.1), w = h * asp;
    const c = { x: r(-w * .3, W - w * .7), y: r(-h * .2, H - h * .6), w, h };
    if (cruce(c, prohibido) > 0 || tapado(c)) continue;
    if (puestos.some(p => cruce(c, p) > .08 * Math.min(c.w * c.h, p.w * p.h))) continue;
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
