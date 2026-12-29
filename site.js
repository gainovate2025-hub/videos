const ZAP = '5511978751958';
const forms = { aniversario: document.getElementById('f-aniversario'), jogo: document.getElementById('f-jogo'), empresa: document.getElementById('f-empresa') };
const escolher = (t) => { for (const k in forms) forms[k].hidden = k !== t; document.querySelector(`[name=tipo][value=${t}]`).checked = true; };
document.querySelectorAll('[name=tipo]').forEach((r) => r.addEventListener('change', () => escolher(r.value)));
document.querySelectorAll('[data-tipo]').forEach((a) => a.addEventListener('click', () => escolher(a.dataset.tipo)));
const recado = forms.aniversario.elements.mensagem;
recado.addEventListener('input', () => { document.getElementById('conta').textContent = recado.value.length; });
const v = (f, n) => f.elements[n].value.replace(/\s+/g, ' ').trim();
const textos = {
  aniversario: (f) => ['Oi! Quero um vídeo de aniversário (R$ 25).', '', 'PEDIDO: aniversario', `Nome: ${v(f, 'nome')}`, v(f, 'falado') && `Fala assim: ${v(f, 'falado')}`, `Recado: ${v(f, 'mensagem')}`, `De: ${v(f, 'de')}`, `Cor: ${v(f, 'cor')}`, v(f, 'data') && `Data: ${v(f, 'data').split('-').reverse().join('/')}`],
  jogo: (f) => ['Oi! Quero um jogo animado para quem eu amo. Qual é o valor?', '', 'PEDIDO: jogo', `Nome: ${v(f, 'nome')}`, `Como é: ${v(f, 'jeito')}`, v(f, 'pega') && `Pega no jogo: ${v(f, 'pega')}`, `Recado: ${v(f, 'mensagem')}`, `De: ${v(f, 'de')}`],
  empresa: (f) => ['Oi! Quero um vídeo para a minha empresa. Qual é o valor?', '', 'PEDIDO: empresa', `Empresa: ${v(f, 'empresa')}`, `O que faz: ${v(f, 'ramo')}`, `Contar no vídeo: ${v(f, 'oferta')}`, `Contato: ${v(f, 'contato')}`],
};
for (const [tipo, f] of Object.entries(forms)) {
  f.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); f.querySelector('.erro').textContent = ''; });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const falta = [...f.querySelectorAll('[required]')].filter((c) => !c.value.trim());
    falta.forEach((c) => c.setAttribute('aria-invalid', 'true'));
    if (falta.length) { f.querySelector('.erro').textContent = 'Preencha os campos marcados em vermelho.'; falta[0].focus(); return; }
    const texto = textos[tipo](f).filter((l, i) => l || i === 1).join('\n');
    window.open(`https://wa.me/${ZAP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
}
