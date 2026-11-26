// ==========================================================================
// Tríade — script comum a todas as páginas do site
// Aqui ficam os contatos da empresa. Troque SÓ aqui e o site inteiro muda:
// menu, rodapé, botões de WhatsApp, página de contato e portfólio.
// ==========================================================================

// ---------- CONTATOS DA TRÍADE (TROCAR QUANDO TIVER OS DADOS REAIS) ----------
// WhatsApp: DDI + DDD + número, só números, sem espaço (ex.: 5511987654321)
const WHATS_NUMERO = "5511900000000";
// Como o número aparece escrito no site
const WHATS_TEXTO = "(11) 90000-0000";
// E-mail de contato
const EMAIL = "contato@triade.com.br";
// Instagram (sem o @). Deixe vazio ("") para esconder o ícone.
const INSTAGRAM = "triade.solucoesti";
// Cidade onde a Tríade atende
const CIDADE = "São Paulo/SP";
// CNPJ (deixe vazio "" para não mostrar)
const CNPJ = "";

// Monta o link do WhatsApp já com a mensagem pronta
function linkWhats(msg){
  return "https://wa.me/" + WHATS_NUMERO + (msg ? "?text=" + encodeURIComponent(msg) : "");
}

// Desenho da logo da Tríade (triângulo com as três bolinhas), versão para fundo escuro
function logoTriade(tam){
  tam = tam || 38;
  return `<svg class="brand-mark" style="width:${tam}px;height:${Math.round(tam*0.92)}px" width="${tam}" height="${Math.round(tam*0.92)}" viewBox="0 0 100 92" aria-hidden="true">
    <polygon points="50,14 14,76 86,76" fill="#12253D"/>
    <line x1="50" y1="14" x2="14" y2="76" stroke="#DCE6E0" stroke-width="6"/>
    <line x1="50" y1="14" x2="86" y2="76" stroke="#DCE6E0" stroke-width="6"/>
    <line x1="14" y1="76" x2="86" y2="76" stroke="#DCE6E0" stroke-width="6"/>
    <circle cx="50" cy="14" r="13" fill="#E8A33D" stroke="#0A1626" stroke-width="3"/>
    <circle cx="14" cy="76" r="13" fill="#2BA08E" stroke="#0A1626" stroke-width="3"/>
    <circle cx="86" cy="76" r="13" fill="#1B3A60" stroke="#DCE6E0" stroke-width="3"/>
  </svg>`;
}

// Ícones usados em vários lugares
const ICONE_WHATS = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm0 18c-1.6 0-3.1-.44-4.38-1.2l-.31-.19-3 .79.8-2.93-.2-.3A7.95 7.95 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8Zm4.4-5.85c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>`;
const ICONE_INSTA = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg>`;

// Monta o topo (logo + menu + botões) em todas as páginas
function montarTopo(){
  const pagina = document.body.dataset.pagina; // qual página está aberta, para marcar no menu
  const item = (arq, id, nome) => `<li><a href="${arq}" class="${pagina===id?'active':''}">${nome}</a></li>`;
  const topo = document.getElementById('topo');
  if(!topo) return;
  topo.innerHTML = `
    <div class="nav-row">
      <a href="index.html" class="brand">${logoTriade(38)}<span>TRÍADE<small>SITES · APPS · SISTEMAS</small></span></a>
      <nav class="main-nav"><ul>
        ${item('index.html','inicio','Início')}
        ${item('solucoes.html','solucoes','Soluções')}
        ${item('portfolio.html','portfolio','Portfólio')}
        ${item('contato.html','contato','Contato')}
      </ul></nav>
      <div class="nav-cta">
        ${INSTAGRAM ? `<a class="btn-icon-insta" href="https://instagram.com/${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Tríade no Instagram">${ICONE_INSTA}</a>` : ''}
        <a class="btn-nav-whats" href="${linkWhats('Olá, vim do site e quero falar com a Tríade')}" target="_blank" rel="noopener">${ICONE_WHATS}<span>Falar no WhatsApp</span></a>
      </div>
    </div>`;
}

// Monta o rodapé em todas as páginas
function montarRodape(){
  const rod = document.getElementById('rodape');
  if(!rod) return;
  const ano = new Date().getFullYear();
  rod.innerHTML = `
    <div class="wrap">
      <div class="footer-row">
        <div class="footer-brand">
          <a href="index.html" class="brand">${logoTriade(32)}<span>Tríade</span></a>
          <p>Criamos sites, aplicativos e sistemas sob medida para resolver os problemas do dia a dia da sua empresa. Atendemos ${CIDADE}.</p>
        </div>
        <div>
          <h5>NAVEGAÇÃO</h5>
          <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="solucoes.html">Soluções</a></li>
            <li><a href="portfolio.html">Portfólio</a></li>
            <li><a href="contato.html">Contato</a></li>
          </ul>
        </div>
        <div>
          <h5>FALE CONOSCO</h5>
          <ul>
            <li><a href="${linkWhats()}" target="_blank" rel="noopener">${WHATS_TEXTO}</a></li>
            <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
            ${INSTAGRAM ? `<li><a href="https://instagram.com/${INSTAGRAM}" target="_blank" rel="noopener">@${INSTAGRAM}</a></li>` : ''}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${ano} Tríade. Todos os direitos reservados.</span>
        <span>${CNPJ ? 'CNPJ ' + CNPJ : CIDADE}</span>
      </div>
    </div>`;
}

// Botão redondo do WhatsApp no canto da tela
function montarBotaoFlutuante(){
  const a = document.createElement('a');
  a.className = 'whats-float';
  a.href = linkWhats('Olá, vim do site da Tríade');
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'Falar no WhatsApp');
  a.innerHTML = ICONE_WHATS;
  document.body.appendChild(a);
}

// Preenche os contatos no meio das páginas:
//  data-whats="mensagem"  → vira link do WhatsApp com essa mensagem
//  data-contato="whats|email|insta|cidade" → mostra o contato escrito
function preencherContatos(){
  document.querySelectorAll('[data-whats]').forEach(el => {
    el.href = linkWhats(el.dataset.whats);
    el.target = '_blank';
    el.rel = 'noopener';
  });
  document.querySelectorAll('[data-contato]').forEach(el => {
    const tipo = el.dataset.contato;
    if(tipo === 'whats'){ el.textContent = WHATS_TEXTO; if(el.tagName==='A'){ el.href = linkWhats(); el.target='_blank'; el.rel='noopener'; } }
    if(tipo === 'email'){ el.textContent = EMAIL; if(el.tagName==='A') el.href = 'mailto:' + EMAIL; }
    if(tipo === 'insta'){
      if(!INSTAGRAM){ const bloco = el.closest('[data-some-sem-insta]'); if(bloco) bloco.remove(); return; }
      el.textContent = '@' + INSTAGRAM;
      if(el.tagName==='A'){ el.href = 'https://instagram.com/' + INSTAGRAM; el.target='_blank'; el.rel='noopener'; }
    }
    if(tipo === 'cidade'){ el.textContent = CIDADE; }
  });
}

// Filtro das soluções (página Soluções): mostra só os cartões da categoria clicada
function ativarFiltro(){
  const links = document.querySelectorAll('.filter-row a');
  const cards = document.querySelectorAll('#grid .product-card');
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const filtro = link.dataset.filter;
      cards.forEach(card => {
        card.style.display = (filtro === 'todos' || card.dataset.cat.split(' ').includes(filtro)) ? '' : 'none';
      });
    });
  });
}

// Formulário de contato: monta a mensagem e abre o WhatsApp ou o e-mail
function ativarFormulario(){
  const form = document.getElementById('form-contato');
  if(!form) return;

  // Junta tudo o que a pessoa preencheu numa mensagem só
  function montarMensagem(){
    const v = id => document.getElementById(id).value.trim();
    const pref = document.querySelector('input[name="pref"]:checked').value;
    return `Olá! Meu nome é ${v('nome')}.
Empresa: ${v('empresa') || 'não informado'}
Tipo de projeto: ${v('tipo')}
O que preciso: ${v('mensagem')}

Telefone: ${v('telefone')}
E-mail: ${v('email')}
Prefiro ser respondido por: ${pref}`;
  }

  document.getElementById('btn-whats').addEventListener('click', () => {
    if(!form.reportValidity()) return; // confere se os campos obrigatórios foram preenchidos
    window.open(linkWhats(montarMensagem()), '_blank');
  });
  document.getElementById('btn-email').addEventListener('click', () => {
    if(!form.reportValidity()) return;
    const assunto = encodeURIComponent('Contato pelo site — ' + document.getElementById('tipo').value);
    window.location.href = `mailto:${EMAIL}?subject=${assunto}&body=${encodeURIComponent(montarMensagem())}`;
  });

  // Se a pessoa veio de um cartão de solução (contato.html?tipo=...), já deixa o tipo escolhido
  const tipoUrl = new URLSearchParams(location.search).get('tipo');
  if(tipoUrl){
    const sel = document.getElementById('tipo');
    [...sel.options].forEach(o => { if(o.value === tipoUrl) sel.value = tipoUrl; });
  }
}

// Roda tudo quando a página termina de carregar
document.addEventListener('DOMContentLoaded', () => {
  montarTopo();
  montarRodape();
  montarBotaoFlutuante();
  preencherContatos();
  ativarFiltro();
  ativarFormulario();
});
