# Tríade — Site institucional

Site da **Tríade**, empresa que cria **sites, aplicativos e sistemas sob medida** para resolver os problemas das empresas. Atendimento em São Paulo/SP.

Instagram: [@triade.solucoesti](https://www.instagram.com/triade.solucoesti/)

---

## Páginas

| Arquivo | O que mostra |
|---|---|
| `index.html` | Página inicial: capa, diferenciais, soluções, case Fila Zero, como trabalhamos e chamada para o WhatsApp |
| `solucoes.html` | Os serviços da Tríade, com filtro por tipo (sites, vendas, apps, sistemas e suporte) |
| `portfolio.html` | Apresentação comercial com o projeto **Fila Zero São Judas** e as três frentes da Tríade |
| `contato.html` | Formulário que abre o WhatsApp ou o e-mail com a mensagem pronta, mais os outros canais |
| `style.css` | Cores, fontes e layout de todas as páginas |
| `site.js` | Contatos da empresa, topo, rodapé, botão do WhatsApp, filtro e formulário |

O site é **estático**: não usa banco de dados nem servidor próprio. Funciona abrindo o `index.html` direto no navegador.

---

## Como trocar os contatos

Todos os contatos ficam **num lugar só**, no começo do arquivo `site.js`:

```js
const WHATS_NUMERO = "5511900000000";      // DDI + DDD + número, só números
const WHATS_TEXTO  = "(11) 90000-0000";    // como aparece escrito no site
const EMAIL        = "contato@triade.com.br";
const INSTAGRAM    = "triade.solucoesti";  // sem o @ ("" esconde o ícone)
const CIDADE       = "São Paulo/SP";
const CNPJ         = "";                   // "" não mostra
```

Ao mudar esses valores, o site inteiro muda: menu, rodapé, botões de WhatsApp, página de contato e portfólio.

> ⚠️ O WhatsApp e o e-mail atuais são **provisórios**. Troque antes de divulgar o site.

O horário de atendimento fica em `contato.html` (procure por "Horário de atendimento").

---

## Como publicar (grátis na Render)

1. Suba os arquivos **soltos na raiz** deste repositório (o `index.html` não pode ficar dentro de uma pasta).
2. Na [Render](https://render.com), clique em **New + → Static Site** e escolha este repositório.
3. Preencha:
   - **Name:** `triade-site`
   - **Branch:** `main`
   - **Build Command:** deixe vazio
   - **Publish Directory:** `.`
4. Clique em **Deploy Static Site**. Em cerca de 1 minuto o site fica no ar em `https://triade-site.onrender.com` (ou parecido).

Site estático na Render **não dorme**: abre na hora, sem o aviso de "conectando".

### Domínio próprio (opcional)

Registre o domínio (ex.: `triade.com.br`) no [registro.br](https://registro.br) e ligue na Render em **Settings → Custom Domains**, seguindo as instruções de DNS que ela mostra.

---

## Como atualizar

1. Abra o arquivo aqui no GitHub e clique no **lápis** (Edit).
2. Faça a alteração e clique em **Commit changes**.
3. A Render publica a nova versão sozinha em cerca de 1 minuto.

---

## Tecnologias

- HTML, CSS e JavaScript puro (sem framework e sem build)
- Fontes: Space Grotesk, Inter e JetBrains Mono (Google Fonts)
- Comentários do código em português

---

## Projeto em destaque

**[Fila Zero São Judas](https://filazero-sao-judas.onrender.com)**: sistema de pedir e retirar sem fila para as cantinas do campus, com app e site do aluno, painel da loja em tempo real e área administrativa com relatórios em PDF.

---

© Tríade. Todos os direitos reservados.
