const modelosMissoesDiarias = [
  { id: 'criarDuasNotas', texto: 'Criar duas notas', meta: 2, tipo: 'criarNota', xp: 20 },
  { id: 'escrever200Palavras', texto: 'Escrever 200 palavras', meta: 1, tipo: 'palavras', xp: 25 },
  { id: 'organizarTresNotas', texto: 'Organizar tres notas', meta: 3, tipo: 'organizar', xp: 20 },
  { id: 'concluirTarefa', texto: 'Concluir uma tarefa', meta: 1, tipo: 'concluirMissaoNota', xp: 20 },
  { id: 'usarModoFoco', texto: 'Usar o modo foco por 25 minutos', meta: 1, tipo: 'foco', xp: 30 }
];

function obterOuCriarMissoesDoDia() {
  const hoje = new Date().toDateString();
  let dados = obterMissoesDiarias();
  if (!dados || dados.data !== hoje) {
    dados = {
      data: hoje,
      missoes: modelosMissoesDiarias.map(m => ({ id: m.id, progresso: 0, concluida: false }))
    };
    salvarMissoesDiarias(dados);
  }
  return dados;
}

function verificarMissoesDiarias(tipo, quantidade) {
  const dados = obterOuCriarMissoesDoDia();
  let alterou = false;
  dados.missoes.forEach(missaoSalva => {
    const modelo = modelosMissoesDiarias.find(m => m.id === missaoSalva.id);
    if (modelo && modelo.tipo === tipo && !missaoSalva.concluida) {
      missaoSalva.progresso += quantidade;
      alterou = true;
      if (missaoSalva.progresso >= modelo.meta) {
        missaoSalva.progresso = modelo.meta;
        missaoSalva.concluida = true;
        adicionarXp(modelo.xp);
        exibirNotificacao('Missao concluida: ' + modelo.texto);
        tocarSom('missao');
      }
    }
  });
  if (alterou) salvarMissoesDiarias(dados);
}

function renderizarMissoesDiarias() {
  const area = document.getElementById('listaNotas');
  const dados = obterOuCriarMissoesDoDia();
  area.innerHTML = '';
  dados.missoes.forEach(missaoSalva => {
    const modelo = modelosMissoesDiarias.find(m => m.id === missaoSalva.id);
    const cartao = document.createElement('div');
    cartao.className = 'cartaoNota ' + (missaoSalva.concluida ? 'corVerde' : 'corAzul');
    const porcentagem = Math.min(100, (missaoSalva.progresso / modelo.meta) * 100);
    cartao.innerHTML = '<div class="tituloCartao">' + modelo.texto + '</div><div class="barraXp"><div class="progressoXp" style="width:' + porcentagem + '%"></div></div><div class="rodapeCartao"><span>' + (missaoSalva.concluida ? 'Concluida' : Math.floor(porcentagem) + '%') + '</span><span>Recompensa: ' + modelo.xp + ' XP</span></div>';
    area.appendChild(cartao);
  });
  atualizarMensagemVazia();
}

const dificuldadesMissaoNota = {
  facil: { nome: 'Facil', xp: 10 },
  normal: { nome: 'Normal', xp: 20 },
  dificil: { nome: 'Dificil', xp: 35 },
  lendaria: { nome: 'Lendaria', xp: 60 }
};

function transformarEmMissao(id) {
  const dificuldade = prompt('Dificuldade (facil, normal, dificil, lendaria):', 'normal');
  if (!dificuldade || !dificuldadesMissaoNota[dificuldade]) return;
  const prazo = prompt('Data limite (dd/mm/aaaa):', '');
  atualizarNota(id, {
    missao: {
      dificuldade: dificuldade,
      prazo: prazo,
      concluida: false,
      recompensaXp: dificuldadesMissaoNota[dificuldade].xp
    }
  });
  renderizarNotas();
}

function concluirMissaoDaNota(id) {
  const nota = obterNotaPorId(id);
  if (!nota.missao || nota.missao.concluida) return;
  nota.missao.concluida = true;
  atualizarNota(id, { missao: nota.missao });
  adicionarXp(nota.missao.recompensaXp);
  verificarMissoesDiarias('concluirMissaoNota', 1);
  exibirNotificacao('Missao da nota concluida');
  tocarSom('missao');
  renderizarNotas();
}