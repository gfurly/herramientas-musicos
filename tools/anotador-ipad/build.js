#!/usr/bin/env node
/* Anotador armónico → versión para iPad viejo (iOS 9.3.5 / Safari 9) con modo sin conexión (AppCache).
 * NO toca /anotador/: lee ese archivo y genera /anotador-ipad/ (index.html + manifest.appcache).
 * Pasos: parches de texto (con verificación) → CSS sin grid/gap/clamp → Babel a ES5 → polyfills → manifest. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const babel = require('@babel/core'), acorn = require('acorn');

const SRC = process.argv[2] || path.join(__dirname, '../../apps/anotador/index.html');
const OUT = process.argv[3] || path.join(__dirname, '../../apps/anotador-ipad');
const VERSION = process.argv[4] || 'dev';
let html = fs.readFileSync(SRC, 'utf8');
const orig = html;

function once(needle, repl, label) {                     // reemplazo que falla fuerte si no encuentra exactamente 1 vez
    const n = html.split(needle).length - 1;
    if (n !== 1) throw new Error('Parche "' + label + '": se esperaba 1 coincidencia y hay ' + n);
    html = html.replace(needle, function () { return repl; });
}

/* ───────── 1. Cabecera: caché sin conexión, sin indexar, modo "app" ───────── */
once('<html lang="es">', '<html lang="es" manifest="manifest.appcache">', 'html manifest');
once('<title>Anotador Armónico</title>',
    '<title>Anotador Armónico</title>\n<meta name="robots" content="noindex">\n' +
    '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black">\n' +
    '<meta name="apple-mobile-web-app-title" content="Anotador">', 'title');
// html2canvas viene de internet y no corre en iOS 9: se saca (y con él la imagen de temas/listas)
once('<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js" defer></script>\n', '', 'html2canvas');
once("const share = el('button', 'btn', '💬 Compartir imagen'); share.type = 'button'; share.onclick = () => { closeSheet(); shareImage(); };\n", '', 'btn compartir imagen');
once('r.append(share, pr); sh.appendChild(r);', 'r.append(pr); sh.appendChild(r);', 'row2 compartir');
once("        opt('🖼', 'Imagen JPG de la lista', 'Para mandar por WhatsApp o mirar en el celular', () => exportSetImage());\n", '', 'opt imagen jpg');

/* ───────── 2. Copias de seguridad: iOS 9 no baja archivos → copiar / pegar texto ───────── */
const a0 = html.indexOf('// Copias de seguridad');
const a1 = html.indexOf('// ---------- Análisis del tema ----------');
if (a0 < 0 || a1 < 0 || a1 < a0) throw new Error('No encuentro el bloque de copias de seguridad');
const NEW_BACKUP = String.raw`// Copias de seguridad (versión iPad: se copian y pegan como texto; iOS 9 no baja archivos)
const sameSong = (a, b) => ['title', 'key', 'mode', 'signature', 'bpm', 'editor', 'sevenths'].every(k => a[k] === b[k]);
function importSongsFromText(txt) {
    txt = String(txt || '').replace(/^\uFEFF/, '').trim();
    if (!txt) { alert('No hay nada para cargar.'); return 0; }
    if (txt.length > 2 * 1024 * 1024) { alert('El texto es demasiado grande.'); return 0; }
    let arr = null; try { arr = JSON.parse(txt); } catch (e) {}
    const list = Array.isArray(arr) ? arr.map(cleanSong).filter(Boolean) : [];
    if (!list.length) { alert('Ese texto no tiene temas válidos. ¿Se copió completo, desde el primer corchete hasta el último?'); return 0; }
    const nuevos = list.filter(s => !songs.some(x => sameSong(x, s)));
    const iguales = list.length - nuevos.length;
    if (!nuevos.length) { alert('Esos ' + list.length + ' temas ya están en este aparato. No se agregó nada.'); return 0; }
    if (!confirm('¿Agregar ' + nuevos.length + (nuevos.length === 1 ? ' tema' : ' temas') + ' a tus temas?' + (iguales ? ' (' + iguales + ' ya estaban y se saltean.)' : '') + ' No se borra nada de lo que ya tenés.')) return 0;
    nuevos.forEach(s => { s.id = newId(); songs.push(s); });
    save(); renderHome(); toast('✓ ' + nuevos.length + (nuevos.length === 1 ? ' tema agregado' : ' temas agregados'));
    return nuevos.length;
}
$('exportBtn').onclick = () => {
    if (!songs.length) return alert('No hay temas para guardar.');
    const txt = JSON.stringify(songs);
    openSheet('Guardar copia', sh => {
        sh.appendChild(el('p', 'muted small', songs.length + (songs.length === 1 ? ' tema' : ' temas') + '. Tocá "Seleccionar todo" y después "Copiar" en el menú que aparece. Pegalo en Notas (se sincroniza con tu Mac por iCloud) o mandátelo por mail.'));
        const ta = el('textarea'); ta.value = txt; ta.readOnly = true; ta.spellcheck = false; ta.style.cssText = 'height:34vh;width:100%;font-size:12px;';
        const sel = () => { ta.focus(); try { ta.setSelectionRange(0, ta.value.length); } catch (e) { ta.select(); } };
        const b = el('button', 'btn primary wide-btn', 'Seleccionar todo'); b.type = 'button'; b.style.marginTop = '10px';
        b.onclick = () => { sel(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} toast(ok ? '✓ Copiado' : 'Tocá "Copiar" en el menú'); };
        ta.onfocus = () => setTimeout(sel, 30);
        sh.append(ta, b);
    });
};
$('importBtn').onclick = () => {
    openSheet('Cargar copia', sh => {
        sh.appendChild(el('p', 'muted small', 'Pegá acá el texto de la copia (lo que copiaste con "Guardar copia", o el contenido de un archivo .json).'));
        const ta = el('textarea'); ta.placeholder = 'Pegá acá…'; ta.spellcheck = false; ta.setAttribute('autocapitalize', 'off'); ta.setAttribute('autocorrect', 'off'); ta.style.cssText = 'height:30vh;width:100%;font-size:12px;';
        const go = el('button', 'btn primary wide-btn', 'Agregar temas'); go.type = 'button'; go.style.marginTop = '10px';
        go.onclick = () => { if (importSongsFromText(ta.value)) closeSheet(); };
        const fl = el('button', 'btn wide-btn', '…o elegir un archivo .json'); fl.type = 'button'; fl.style.marginTop = '8px';
        fl.onclick = () => { closeSheet(); $('importFile').click(); };
        sh.append(ta, go, fl);
    });
};
$('importFile').onchange = (ev) => {
    const f = ev.target.files[0]; ev.target.value = '';
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) return alert('El archivo es demasiado grande.');
    const r = new FileReader();
    r.onload = () => { importSongsFromText(r.result); };
    r.readAsText(f);
};

`;
html = html.slice(0, a0) + NEW_BACKUP + html.slice(a1);
once('<button class="linkish" id="exportBtn">Guardar copia</button> ·', '<button class="linkish" id="exportBtn">Copiar mis temas</button> ·', 'label export');
once('<button class="linkish" id="importBtn">Cargar copia</button>', '<button class="linkish" id="importBtn">Pegar temas</button>', 'label import');

/* ───────── 3. Espaciados en JS que usaban gap ───────── */
once("nav.style.cssText = 'display:flex;gap:8px;margin-top:14px;';", "nav.style.cssText = 'display:flex;margin-top:14px;';", 'tut nav gap');
once("col.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:8px;';", "col.style.cssText = 'flex:1;display:flex;flex-direction:column;margin-left:' + (tutStep > 0 ? '8px' : '0') + ';';", 'tut col gap');
once("const go = el('button', 'btn', 'Empezar'); go.type = 'button'; go.onclick = closeTut;", "const go = el('button', 'btn', 'Empezar'); go.type = 'button'; go.style.marginTop = '8px'; go.onclick = closeTut;", 'tut go');
once("b.style.flex = '1'; b.onclick = () => { tutStep++; renderTut(); };", "b.style.flex = '1'; if (tutStep > 0) b.style.marginLeft = '8px'; b.onclick = () => { tutStep++; renderTut(); };", 'tut next');

/* ───────── 4. Estado de la copia sin conexión (en la pantalla de inicio) ───────── */
once('¿Te sirve la app? <a href="https://cafecito.app/glfurlani"',
    '<span id="ipadStatus" class="ipad-status">Versión iPad ' + VERSION + ' · comprobando…</span><br><br>\n            ¿Te sirve la app? <a href="https://cafecito.app/glfurlani"', 'status');

/* ───────── 5. CSS para Safari 9: sin gap, sin grid, sin clamp(), sin inset ───────── */
// 5a. se sacan todos los "gap:" (los reemplazan los márgenes de abajo, así lo que ves acá es lo que se ve en el iPad)
let nGap = 0;
html = html.replace(/(^|[;{\s])gap\s*:\s*[^;}]+;?/gm, function (m, pre) { nGap++; return pre; });
const CSS = String.raw`
/* ===== Ajustes para Safari 9 (iPad viejo): sin CSS grid, sin gap en flex, sin clamp() ni inset ===== */
.song-top, .live-bar { position: -webkit-sticky; position: sticky; }
.song-top { -webkit-backdrop-filter: blur(6px); }
.sheet-bg, .modal-bg { top: 0; right: 0; bottom: 0; left: 0; }
/* separaciones (antes "gap") */
.btn > * + *, .home-h > * + *, .song-top > * + *, .sec-h > * + *, .head-actions > * + *, .live-opts > * + * { margin-left: 6px; }
.home-h > * + *, .song-top > * + *, .sec-h > * + *, .head-actions > * + *, .live-opts > * + * { margin-left: 8px; }
.check-row > * + * { margin-left: 12px; }
.chart-head > * + * { margin-left: 10px; }
.sec-tools > * + * { margin-left: 4px; }
.bar > * + * { margin-left: 2px; }
.palette > * + * { margin-left: 6px; }
.dots > * + * { margin-left: 6px; }
.an-row > * + * { margin-left: 10px; }
.ps-list li > * + * { margin-left: 14px; }
.song-list > * + * { margin-top: 8px; }
.an-list > * + *, .dock-in > * + * { margin-top: 6px; }
.field > * + * { margin-top: 4px; }
.legend > * { margin: 0 12px 4px 0; }
.an-summary > * { margin: 0 6px 6px 0; }
.chips > * { margin: 0 8px 8px 0; }
/* grillas → flex */
.home-actions { display: flex; flex-wrap: wrap; margin: 0 -4px; }
.home-actions > * { flex: 1 1 calc(50% - 8px); min-width: 0; margin: 0 4px 8px; }
.home-actions .wide { flex-basis: calc(100% - 8px); }
.row2 { display: flex; }
.row2 > * { flex: 1 1 0; min-width: 0; }
.row2 > * + * { margin-left: 10px; }
.actions { display: flex; }
.actions > * { flex: 1 1 0; min-width: 0; }
.actions > * + * { margin-left: 6px; }
.live-bar { display: flex; }
.live-bar > * { flex: 1 1 0; min-width: 0; }
.live-bar > *:nth-child(2) { flex-grow: 2; }
.live-bar > * + * { margin-left: 6px; }
.grid { display: flex; flex-wrap: wrap; }
.grid > * { flex: 0 0 calc(100% / var(--cols, 4)); max-width: calc(100% / var(--cols, 4)); min-width: 0; }
/* tamaños de letra de los acordes (antes clamp) */
.ch .nm { font-size: 5.4vw; }
.bar.multi .ch .nm { font-size: 3.8vw; }
.bar.multi3 .ch .nm { font-size: 3vw; }
@media (min-width: 520px) { .ch .nm { font-size: 28px; } }
@media (max-width: 315px) { .ch .nm { font-size: 17px; } }
@media (min-width: 500px) { .bar.multi .ch .nm { font-size: 19px; } }
@media (max-width: 342px) { .bar.multi .ch .nm { font-size: 13px; } }
@media (min-width: 534px) { .bar.multi3 .ch .nm { font-size: 16px; } }
@media (max-width: 367px) { .bar.multi3 .ch .nm { font-size: 11px; } }
.ipad-status { font-size: 12px; color: var(--muted); }
.ipad-status.ok { color: #4ade80; } .ipad-status.warn { color: #fbbf24; }
.ipad-update { position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 200; padding: 14px; border-radius: 12px; background: #2563eb; color: #fff; font-weight: 700; text-align: center; }
`;
once('</style>', CSS + '</style>', 'css extra');

/* ───────── 6. Scripts: polyfills + aviso de actualización ───────── */
const POLY_EXTRA = String.raw`
(function () {
  // Safari 9: sin KeyboardEvent.key (el pedal manda flechas / AvPág / RePág)
  try {
    if (window.KeyboardEvent && !('key' in KeyboardEvent.prototype)) {
      var MAP = { 8: 'Backspace', 9: 'Tab', 13: 'Enter', 27: 'Escape', 32: ' ', 33: 'PageUp', 34: 'PageDown', 35: 'End', 36: 'Home', 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown', 46: 'Delete' };
      Object.defineProperty(KeyboardEvent.prototype, 'key', { get: function () {
        var c = this.keyCode || this.which;
        if (MAP[c]) return MAP[c];
        if (c >= 48 && c <= 90) { var ch = String.fromCharCode(c); return this.shiftKey ? ch : ch.toLowerCase(); }
        return 'Unidentified';
      } });
    }
  } catch (e) {}
  // Safari 9: sin ParentNode.append / prepend
  function mk(items) { var f = document.createDocumentFragment(); for (var i = 0; i < items.length; i++) { var n = items[i]; f.appendChild(n && n.nodeType ? n : document.createTextNode(String(n))); } return f; }
  [Element.prototype, Document.prototype, DocumentFragment.prototype].forEach(function (p) {
    if (!p) return;
    if (!p.append) p.append = function () { this.appendChild(mk(arguments)); };
    if (!p.prepend) p.prepend = function () { this.insertBefore(mk(arguments), this.firstChild); };
  });
  // Safari 9: scrollIntoView({block:'nearest'}) no existe → se acomoda a mano (sin saltar si ya se ve)
  var nativeScroll = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (arg) {
    if (arg && typeof arg === 'object') {
      var r = this.getBoundingClientRect(), top = 70, bottom = 170;
      if (r.top < top) window.scrollBy(0, r.top - top);
      else if (r.bottom > window.innerHeight - bottom) window.scrollBy(0, r.bottom - (window.innerHeight - bottom));
      return;
    }
    return nativeScroll.apply(this, arguments);
  };
  // Estado de la copia sin conexión (AppCache)
  function status(t, cls) { var s = document.getElementById('ipadStatus'); if (s) { s.textContent = 'Versión iPad ${VERSION} · ' + t; s.className = 'ipad-status ' + (cls || ''); } }
  window.addEventListener('load', function () {
    var ac = window.applicationCache; if (!ac) { status('este navegador no guarda copia sin conexión', 'warn'); return; }
    function nuevo() {
      status('hay una versión nueva', 'warn');
      if (document.getElementById('ipadUpd')) return;
      var d = document.createElement('div'); d.id = 'ipadUpd'; d.className = 'ipad-update'; d.textContent = 'Hay una versión nueva · tocá para actualizar';
      d.onclick = function () { try { ac.swapCache(); } catch (e) {} location.reload(); };
      document.body.appendChild(d);
    }
    var ST = ac.status;
    if (ST === ac.UPDATEREADY) nuevo(); else if (ST === ac.IDLE) status('listo para usar sin conexión ✓', 'ok'); else if (ST === ac.UNCACHED) status('todavía no guardada, conectate a wifi', 'warn'); else status('descargando…', 'warn');
    ac.addEventListener('checking', function () { status('buscando actualización…'); });
    ac.addEventListener('downloading', function () { status('descargando…', 'warn'); });
    ac.addEventListener('progress', function () { status('descargando…', 'warn'); });
    ac.addEventListener('cached', function () { status('listo para usar sin conexión ✓', 'ok'); });
    ac.addEventListener('noupdate', function () { status('listo para usar sin conexión ✓ (al día)', 'ok'); });
    ac.addEventListener('updateready', nuevo);
    ac.addEventListener('obsolete', function () { status('la copia se borró, abrila con wifi', 'warn'); });
    ac.addEventListener('error', function () { status(navigator.onLine === false ? 'sin internet · usando la copia guardada ✓' : 'no se pudo actualizar (se usa la copia guardada)', navigator.onLine === false ? 'ok' : 'warn'); });
  });
})();
`.split('${VERSION}').join(VERSION);

/* ───────── 7. Babel → ES5 (cada <script> inline por separado) ───────── */
const BABEL = { presets: [['@babel/preset-env', { targets: { ios: '9' }, modules: false, loose: false, bugfixes: false }]], sourceType: 'script', comments: false, compact: false, minified: false };
let nScripts = 0, rawBytes = 0, outBytes = 0;
html = html.replace(/<script>([\s\S]*?)<\/script>/g, function (m, code) {
    nScripts++; rawBytes += code.length;
    const out = babel.transformSync(code, BABEL).code;
    outBytes += out.length;
    if (/<\/script/i.test(out)) throw new Error('</script> dentro de un script');
    return '<script>' + out + '</script>';
});
// polyfills (core-js completo + regenerator) + los míos, antes que cualquier otro script
const core = fs.readFileSync(require.resolve('core-js-bundle/minified.js'), 'utf8');
const regen = fs.readFileSync(require.resolve('regenerator-runtime/runtime.js'), 'utf8');
const polyExtra = babel.transformSync(POLY_EXTRA, BABEL).code;
const POLY = '<script>' + core.replace(/<\/script/gi, '<\\/script') + '</script>\n<script>' + regen + '</script>\n<script>' + polyExtra + '</script>\n';
once('<title>Anotador Armónico</title>', POLY + '<title>Anotador Armónico</title>', 'poly insert');

/* ───────── 8. Verificación: todo lo que quedó tiene que ser ES5 puro ───────── */
let bad = 0, checked = 0;
html.replace(/<script>([\s\S]*?)<\/script>/g, function (m, code) {
    checked++;
    try { acorn.parse(code, { ecmaVersion: 5 }); } catch (e) { bad++; console.error('✗ script #' + checked + ' NO es ES5:', e.message, 'cerca de:', code.slice(Math.max(0, e.pos - 80), e.pos + 80).replace(/\n/g, ' ')); }
    return m;
});
if (bad) { console.error(bad + ' script(s) con sintaxis moderna'); process.exit(1); }
if (/\bgap\s*:/.test(html.replace(/<script>[\s\S]*?<\/script>/g, ''))) throw new Error('Quedó algún gap: en el CSS');

/* ───────── 9. Salida ───────── */
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);
const hash = crypto.createHash('sha1').update(html).digest('hex').slice(0, 10);
fs.writeFileSync(path.join(OUT, 'manifest.appcache'),
    'CACHE MANIFEST\n# Anotador iPad v' + VERSION + ' · ' + hash + '\n# (cambia este comentario en cada versión: así el iPad baja la nueva con wifi)\n\nCACHE:\nindex.html\n\nNETWORK:\n*\n');
console.log(JSON.stringify({ scripts: nScripts, es5_ok: checked, gapSacados: nGap, jsAntes: rawBytes, jsDespues: outBytes, htmlBytes: html.length, origBytes: orig.length, hash }, null, 1));
