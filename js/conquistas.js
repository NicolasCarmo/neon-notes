const listaConquistas = [
  { id: 'primeiraNota', nome: 'Primeira Nota', descricao: 'Crie sua primeira nota', condicao: j => j.notasCriadasTotal >= 1 },
  { id: 'menteCriativa', nome: 'Mente Criativa', descricao: 'Crie 10 notas', condicao: j => j.notasCriadasTotal >= 10 },
  { id: 'escritorNeon', nome: 'Escritor Neon', descricao: 'Alcance 500 XP', condicao: j => j.xp >= 500 },
  { id: 'mestreOrganizacao', nome: 'Mestre da Organizacao', descricao: 'Fixe 5 notas', condicao: () => contarNotasFixadas() >= 5 },
  { id: 'seteDias', nome: 'Sete Dias de Foco', descricao: 'Use o app em 7 dias diferentes', condicao: j => j.diasDeUso.length >= 7 },
  { id: 'cemNotas', nome: 'Cem Notas Criadas', descricao: 'Crie 100 notas', condicao: j => j.notasCriadasTotal >= 100 }
];

function contarNotasFixadas() {
  return obterNotas().filter(n => n.fixada).length;
}

function verificarConquistas() {
  const jogador = obterJogador();
  listaConquistas.forEach(conquista => {
    if (!jogador.conquistasDesbloqueadas.includes(conquista.id) && conquista.condicao(jogador)) {
      jogador.conquistasDesbloqueadas.push(conquista.id);
      salvarJogador(jogador);
      exibirNotificacao('Conquista desbloqueada: ' + conquista.nome);
      tocarSom('conquista');
    }
  });
}

function exibirNotificacao(texto) {
  const container = document.getElementById('containerNotificacoes');
  if (!container) return;
  const notificacao = document.createElement('div');
  notificacao.className = 'notificacaoConquista';
  notificacao.textContent = texto;
  container.appendChild(notificacao);
  setTimeout(() => {
    notificacao.classList.add('saindo');
    setTimeout(() => notificacao.remove(), 400);
  }, 3500);
  return notificacao;
}

function renderizarConquistas() {
  const area = document.getElementById('listaNotas');
  const jogador = obterJogador();
  area.innerHTML = '';
  listaConquistas.forEach(conquista => {
    const desbloqueada = jogador.conquistasDesbloqueadas.includes(conquista.id);
    const cartao = document.createElement('div');
    cartao.className = 'cartaoNota ' + (desbloqueada ? 'corVerde' : 'corRoxo');
    cartao.innerHTML = '<div class="tituloCartao">' + conquista.nome + '</div><div class="previaCartao">' + conquista.descricao + '</div><div class="rodapeCartao"><span>' + (desbloqueada ? 'Desbloqueada' : 'Bloqueada') + '</span></div>';
    area.appendChild(cartao);
  });
  atualizarMensagemVazia();
}