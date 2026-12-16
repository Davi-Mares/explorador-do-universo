// ==========================================================================
// Foto de verdade de um astro, com o crédito que a agência espacial pede.
// Usada no Explorador (painel do alvo e cartão de descoberta) e no Diário.
// O texto entra só por textContent e atributos: nada vira HTML.
// ==========================================================================

/** Mostra a miniatura num botão .foto-mini quando o astro tem foto; senão, esconde o botão. */
export function prepararMiniatura(botao, objeto) {
  const temFoto = Boolean(objeto?.imagem);
  botao.hidden = !temFoto;
  if (!temFoto) return;
  const imagem = botao.querySelector("img");
  if (imagem.getAttribute("src") !== objeto.imagem) imagem.src = objeto.imagem;
  const rotulo = `Ver a foto de verdade: ${objeto.nome}`;
  botao.setAttribute("aria-label", rotulo);
  botao.title = rotulo;
}

/** Abre o diálogo da foto, com a descrição, o crédito exato, a licença e o link da página oficial. */
export function abrirFoto(dialogo, objeto) {
  if (!objeto?.imagem || !objeto.creditoImagem) return;
  const { descricao, credito, link, licenca } = objeto.creditoImagem;
  dialogo.querySelector("#foto-titulo").textContent = objeto.nome;
  const imagem = dialogo.querySelector("#foto-imagem");
  imagem.src = objeto.imagem;
  imagem.alt = `${objeto.nome}: ${descricao}`;
  dialogo.querySelector("#foto-descricao").textContent = `${descricao}.`;
  const pagina = document.createElement("a");
  pagina.href = link;
  pagina.target = "_blank";
  pagina.rel = "noopener noreferrer";
  pagina.textContent = credito;
  dialogo.querySelector("#foto-credito").replaceChildren("Foto: ", pagina, ` (${licenca})`);
  if (!dialogo.open) dialogo.showModal();
}
