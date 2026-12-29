const $ = (i) => document.getElementById(i), tela = $('tela'), g = tela.getContext('2d');
$('titulo').textContent = 'O jogo ' + JOGO.dela; $('recado').textContent = JOGO.recado; $('de').textContent = JOGO.de; $('pedir').hidden = !JOGO.demonstracao; document.title = 'O jogo ' + JOGO.dela;
let W, H, K; const mede = () => { K = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; tela.width = W * K; tela.height = H * K; }; mede(); addEventListener('resize', mede);
// personagem pronta em 4 poses, para o jogo ficar leve no celular
const pose = (e) => { const o = pessoa(JOGO.personagem, { pe: 1, ...e }), c = document.createElement('canvas'); c.width = 400; c.height = 568; c.getContext('2d').drawImage(o, 0, 0, 400, 568); return c; };
const P = { anda: [pose({ passo: 1, boca: 'ri' }), pose({ passo: -1, boca: 'ri' })], feliz: pose({ feliz: 1, boca: 'alegre' }), triste: pose({ boca: 'trist', trist: 1 }) };
let x, alvo, pontos, coisas, rodando = false, tempo = 0, prox = 0, humor = 0, triste = 0, antes = 0;
const coracao = (a, b, r, cor) => { g.beginPath(); g.moveTo(a, b + r); g.bezierCurveTo(a - r * 1.7, b - r * .1, a - r * .9, b - r * 1.25, a, b - r * .45); g.bezierCurveTo(a + r * .9, b - r * 1.25, a + r * 1.7, b - r * .1, a, b + r); g.closePath(); g.lineWidth = r * .26; g.strokeStyle = '#17131c'; g.stroke(); g.fillStyle = cor; g.fill(); };
const nuvem = (a, b, r) => { for (const f of [0, 1]) { g.beginPath(); for (const [i, j, k] of [[-.8, .15, .5], [0, -.15, .72], [.8, .15, .5]]) { g.moveTo(a + i * r + k * r, b + j * r); g.arc(a + i * r, b + j * r, k * r, 0, 7); } if (f) { g.fillStyle = '#8d97b3'; g.fill(); } else { g.lineWidth = r * .3; g.strokeStyle = '#17131c'; g.stroke(); } } g.strokeStyle = '#a9dcff'; g.lineWidth = 4; for (const i of [-.6, 0, .6]) { g.beginPath(); g.moveTo(a + i * r, b + r * .8); g.lineTo(a + i * r - 4, b + r * 1.2); g.stroke(); } };
const comeca = () => { x = alvo = W / 2; pontos = 0; coisas = []; prox = 0; humor = triste = tempo = 0; rodando = true; $('inicio').hidden = $('fim').hidden = true; };
const mexe = (e) => { if (rodando) alvo = Math.max(50, Math.min(W - 50, e.clientX)); };
tela.addEventListener('pointerdown', mexe); tela.addEventListener('pointermove', mexe);
const tecla = {}; addEventListener('keydown', (e) => { tecla[e.key] = 1; }); addEventListener('keyup', (e) => { tecla[e.key] = 0; });
$('jogar').addEventListener('click', comeca); $('denovo').addEventListener('click', comeca);
function passo(d) {
  tempo += d; humor -= d; triste -= d; const chao = H - 40, alt = Math.min(H * .34, 270), lar = alt * .704;
  if (tecla.ArrowLeft) alvo = Math.max(50, alvo - 520 * d); if (tecla.ArrowRight) alvo = Math.min(W - 50, alvo + 520 * d);
  x += (alvo - x) * Math.min(1, d * 11);
  if ((prox -= d) < 0) { prox = .8; const chuva = Math.random() < .26; coisas.push({ x: 40 + Math.random() * (W - 80), y: -40, chuva, v: H * (.3 + Math.random() * .12), r: chuva ? 26 : 24 }); }
  for (const c of coisas) { c.y += c.v * d; if (!c.fim && Math.abs(c.x - x) < lar * .42 && c.y > chao - alt && c.y < chao - alt * .1) { c.fim = 1; if (c.chuva) { pontos = Math.max(0, pontos - 1); triste = .8; humor = 0; } else { pontos++; humor = .5; triste = 0; } } }
  coisas = coisas.filter((c) => !c.fim && c.y < H + 60);
  if (pontos >= 10) { rodando = false; $('fim').hidden = false; $('denovo').focus(); }
}
function desenha() {
  g.setTransform(K, 0, 0, K, 0, 0); const f = g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#5a2fc2'); f.addColorStop(1, '#b86be8'); g.fillStyle = f; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 34; i++) { g.beginPath(); g.arc((i * 137) % W, (i * 89) % (H * .8), 1.5 + i % 3, 0, 7); g.fill(); }
  g.fillStyle = '#3f9e63'; g.fillRect(0, H - 62, W, 62); g.fillStyle = '#17131c'; g.fillRect(0, H - 66, W, 5);
  if (x === undefined) return; const alt = Math.min(H * .34, 270), lar = alt * .704, anda = Math.abs(alvo - x) > 5;
  for (const c of coisas) c.chuva ? nuvem(c.x, c.y, c.r) : coracao(c.x, c.y, c.r, '#ff3f6e');
  const p = triste > 0 ? P.triste : humor > 0 || !rodando ? P.feliz : P.anda[anda ? Math.floor(tempo * 9) % 2 : 0]; g.drawImage(p, x - lar / 2, H - 34 - alt - (humor > 0 ? Math.sin(humor * 6.3) * 22 : 0), lar, alt);
  for (let i = 0; i < 10; i++) coracao(W / 2 + (i - 4.5) * Math.min(32, W / 12), 38, 10, i < pontos ? '#ff3f6e' : 'rgba(20,10,50,.35)');
}
requestAnimationFrame(function roda(t) { const d = Math.min(.05, (t - antes) / 1000 || 0); antes = t; if (rodando) passo(d); desenha(); requestAnimationFrame(roda); });
