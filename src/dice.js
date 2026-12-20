import {rng, roll} from './engine.js';

const number = new Intl.NumberFormat('de-DE');
const decimal = value => value.toFixed(2).replace('.', ',');
const zoomSize = 50;

export function simulateDice(count, dice, random) {
  const first = new Uint8Array(count);
  const second = dice === 2 ? new Uint8Array(count) : null;
  const values = new Uint8Array(count);
  const frequencies = Array(6 * dice + 1).fill(0);
  let total = 0;
  for (let i = 0; i < count; i++) {
    first[i] = roll(random, 6);
    if (second) second[i] = roll(random, 6);
    const value = first[i] + (second ? second[i] : 0);
    values[i] = value;
    frequencies[value]++;
    total += value;
  }
  return {first, second, values, frequencies, mean: total / count, dice, count};
}

export function mountDiceSimulation(root, diceFace) {
  const get = id => root.querySelector('#dice-' + id);
  const canvas = get('chart');
  const cursor = get('cursor');
  const jump = get('index');
  const marker = get('marker');
  const zoom = get('zoom');
  let series, plot;
  let zoomed = false;
  let selected = 0;

  function run() {
    const random = rng(Math.floor(Math.random() * 2 ** 32));
    series = simulateDice(+get('count').value, +get('mode').value, random);
    const {count, dice, frequencies, mean} = series;
    jump.max = cursor.max = count;
    selected = 0;
    get('axis').textContent = dice === 1 ? 'Augenzahl' : 'Augensumme';
    get('total').textContent = 'Alle ' + number.format(count) + ' Würfe';
    get('mean').textContent = decimal(mean);
    get('expected').textContent = decimal(3.5 * dice);
    const max = Math.max(...frequencies);
    get('bars').innerHTML = frequencies.slice(dice).map((hits, i) => `
      <div class="dice-bar">
        <b>${i + dice}</b>
        <span><i style="width:${100 * hits / max}%"></i></span>
        <span>${number.format(hits)}</span>
        <span>${decimal(100 * hits / count)} %</span>
      </div>`).join('');
    draw();
  }

  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!series || !w || !h) return;
    const {dice, count, values} = series;
    const size = zoomed ? zoomSize : count;
    const start = zoomed ? Math.floor(selected / size) * size : 0;
    const end = start + size - 1;
    const left = 32, top = 20, width = w - left - 27, height = h - top - 40;
    const step = width / (size - 1);
    const x = index => left + (index - start) * step;
    const y = value => top + (6 * dice - value) * height / (5 * dice);
    plot = {start, end, x, y, step, left};
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.font = '12px system-ui';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#bfced1';
    ctx.strokeStyle = '#34444d';
    ctx.beginPath();
    ctx.textAlign = 'right';
    for (let value = dice; value <= dice * 6; value++) {
      ctx.fillText(value, left - 12, y(value));
      ctx.moveTo(left, y(value));
      ctx.lineTo(left + width, y(value));
    }
    ctx.textAlign = 'center';
    const intervals = width >= 660 ? 10 : width >= 330 ? 5 : 2;
    for (let i = 0; i <= intervals; i++) {
      const index = start + Math.max(0, i * size / intervals - 1);
      ctx.fillText(number.format(index + 1), x(index), h - 15);
      ctx.moveTo(x(index), top);
      ctx.lineTo(x(index), top + height);
    }
    ctx.stroke();
    // Keep every result at its true coordinates, even when several share a pixel.
    ctx.fillStyle = '#eac67e';
    const radius = zoomed ? Math.min(5, step * 0.4) : Math.min(2.4, Math.max(1.3, step * 3));
    ctx.globalAlpha = zoomed ? 1 : Math.min(0.9, Math.max(0.025, step * 2.5));
    for (let i = start; i <= end; i++) {
      ctx.beginPath();
      ctx.arc(x(i), y(values[i]), radius, 0, 2 * Math.PI);
      ctx.fill();
    }
    zoom.textContent = zoomed ? 'Alle Würfe zeigen' : '50 Würfe zeigen';
    inspect(selected);
  }

  // Only move the highlight while scrubbing. Repaint on a change of window.
  function inspect(index) {
    selected = index;
    if (index < plot.start || index > plot.end) return draw();
    const {first, second, values} = series;
    const label = 'Wurf ' + number.format(index + 1);
    const result = values[index];
    marker.style.left = plot.x(index) + 'px';
    marker.firstElementChild.style.top = plot.y(result) + 'px';
    jump.value = cursor.value = index + 1;
    cursor.setAttribute('aria-valuetext', label + ', ' +
      (second ? first[index] + ' plus ' + second[index] + ' gleich ' : '') + result);
    get('detail').innerHTML = `${diceFace(first[index])}
      ${second ? '+ ' + diceFace(second[index]) : ''} = <b>${result}</b>`;
  }

  function point(event) {
    const {left, start, end, step, x, y} = plot;
    const px = event.offsetX, py = event.offsetY;
    const index = start + (px - left) / step;
    let nearest = Math.min(end, Math.max(start, Math.round(index)));
    let distance = 10;
    // Snap to the closest dot in the indicated row in a dense overview.
    const reach = 10 / step;
    for (let i = Math.max(start, Math.ceil(index - reach)); i <= Math.min(end, index + reach); i++) {
      const dx = Math.abs(px - x(i));
      if (dx < distance && Math.abs(py - y(series.values[i])) < 10) {
        nearest = i;
        distance = dx;
      }
    }
    if (selected !== nearest) inspect(nearest);
  }

  get('roll').onclick = run;
  get('count').onchange = get('mode').onchange = run;
  cursor.oninput = () => inspect(+cursor.value - 1);
  jump.onchange = () => {
    const n = jump.valueAsNumber;
    if (Number.isInteger(n) && n >= 1 && n <= series.count) inspect(n - 1);
    else jump.value = selected + 1;
  };
  jump.onkeydown = event => { if (event.key === 'Enter') jump.blur(); };
  canvas.onpointerdown = point;
  canvas.onpointermove = event => {
    if (event.buttons === 1) point(event);
  };
  zoom.onclick = () => {
    zoomed = !zoomed;
    draw();
  };
  const observer = new ResizeObserver(draw);
  observer.observe(canvas);
  return {
    show() { if (!series) run(); else draw(); },
    destroy() { observer.disconnect(); },
  };
}
