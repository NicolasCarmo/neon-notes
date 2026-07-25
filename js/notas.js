let filtroAtivo = 'todas';
let categoriaFiltro = 'todas';
let ordenacaoAtual = 'recentes';
let notaEmEdicaoId = null;
let corSelecionadaEditor = 'azul';
let ultimaNotaExcluida = null;

const nomesCategorias = {
  estudos: 'Estudos',
  trabalho: 'Trabalho',
  projetos: 'Projetos',
  jogos: 'Jogos',
  pessoal: 'Pessoal'
};

function criarNota() {
  const notas = obterNotas();
  const novaNota = {
    id: gerarId(),
    titulo: '',
    conteudo: '',
    categoria: 'estudos',
    cor: 'azul',
    favorita: false,
    fixada: false,
    missao: null,
    criadaEm: Date.now(),
    atualizadaEm: Date.now()
  };
  notas.unshift(novaNota);
  salvarNotas(notas);
  const jogador = obterJogador();
  jogador.notasCriadasTotal += 1;
  salvarJogador(jogador);
  adicionarXp(10);
  verificarMissoesDiarias('criarNota', 1);
  tocarSom('criar');
  abrirEditor(novaNota.id);
}

function obterNotaPorId(id) {
  return obterNotas().find(n => n.id === id);
}

function atualizarNota(id, dadosNovos) {
  const notas = obterNotas();
  const indice = notas.findIndex(n => n.id === id);
  if (indice === -1) return;
  notas[indice] = Object.assign(notas[indice], dadosNovos, { atualizadaEm: Date.now() });
  salvarNotas(notas);
}

function excluirNota(id) {
  const notas = obterNotas();
  const indice = notas.findIndex(n => n.id === id);
  if (indice === -1) return;
  ultimaNotaExcluida = notas[indice];
  notas.splice(indice, 1);
  salvarNotas(notas);
  tocarSom('excluir');
  renderizarNotas();
  const notificacao = exibirNotificacao('Nota excluida. Clique aqui para desfazer.');
  if (notificacao) {
    notificacao.style.cursor = 'pointer';
    notificacao.addEventListener('click', desfazerExclusao);
  }
  setTimeout(() => {
    ultimaNotaExcluida = null;
  }, 6000);
}

function desfazerExclusao() {
  if (!ultimaNotaExcluida) return;
  const notas = obterNotas();
  notas.unshift(ultimaNotaExcluida);
  salvarNotas(notas);
  ultimaNotaExcluida = null;
  renderizarNotas();
}

function duplicarNota(id) {
  const nota = obterNotaPorId(id);
  if (!nota) return;
  const notas = obterNotas();
  const copia = Object.assign({}, nota, {
    id: gerarId(),
    titulo: nota.titulo + ' (copia)',
    criadaEm: Date.now(),
    atualizadaEm: Date.now()
  });
  notas.unshift(copia);
  salvarNotas(notas);
  renderizarNotas();
}

function definirFiltroAtivo(filtro) {
  filtroAtivo = filtro;
  document.querySelectorAll('.itemMenu').forEach(botao => botao.classList.remove('ativo'));
  const botaoAtivo = document.querySelector('.itemMenu[data-filtro="' + filtro + '"]');
  if (botaoAtivo) botaoAtivo.classList.add('ativo');
  renderizarViewAtual();
}

function renderizarViewAtual() {
  const mostrarFerramentas = filtroAtivo === 'todas' || filtroAtivo === 'favoritas' || filtroAtivo === 'fixadas';
  document.getElementById('barraFerramentas').style.display = mostrarFerramentas ? 'flex' : 'none';
  if (filtroAtivo === 'missoes') {
    renderizarMissoesDiarias();
  } else if (filtroAtivo === 'conquistas') {
    renderizarConquistas();
  } else if (filtroAtivo === 'configuracoes') {
    renderizarConfiguracoes();
  } else {
    renderizarNotas();
  }
}

function obterNotasFiltradas() {
  let notas = obterNotas();
  const termoPesquisa = document.getElementById('campoPesquisa').value.trim().toLowerCase();
  if (termoPesquisa) {
    notas = notas.filter(n => n.titulo.toLowerCase().indexOf(termoPesquisa) !== -1 || n.conteudo.toLowerCase().indexOf(termoPesquisa) !== -1);
  }
  if (filtroAtivo === 'favoritas') notas = notas.filter(n => n.favorita);
  if (filtroAtivo === 'fixadas') notas = notas.filter(n => n.fixada);
  if (categoriaFiltro !== 'todas') notas = notas.filter(n => n.categoria === categoriaFiltro);
  notas.sort((a, b) => {
    if (a.fixada !== b.fixada) return a.fixada ? -1 : 1;
    if (ordenacaoAtual === 'recentes') return b.atualizadaEm - a.atualizadaEm;
    if (ordenacaoAtual === 'antigas') return a.atualizadaEm - b.atualizadaEm;
    if (ordenacaoAtual === 'alfabetica') return a.titulo.localeCompare(b.titulo);
    if (ordenacaoAtual === 'favoritas') return (b.favorita ? 1 : 0) - (a.favorita ? 1 : 0);
    return 0;
  });
  return notas;
}

function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function renderizarNotas() {
  const lista = document.getElementById('listaNotas');
  const notas = obterNotasFiltradas();
  lista.innerHTML = '';
  notas.forEach(nota => {
    const cartao = document.createElement('div');
    cartao.className = 'cartaoNota cor' + capitalizar(nota.cor);
    const dataFormatada = new Date(nota.atualizadaEm).toLocaleString('pt-BR');
    let missaoHtml = '';
    if (nota.missao) {
      missaoHtml = '<div class="rodapeCartao"><span>Missao: ' + nota.missao.dificuldade + '</span><span>' + (nota.missao.concluida ? 'Concluida' : 'Pendente') + '</span></div>';
    }
    cartao.innerHTML =
      '<div class="indicadoresCartao">' + (nota.favorita ? '★' : '') + ' ' + (nota.fixada ? '📌' : '') + '</div>' +
      '<div class="tituloCartao">' + (nota.titulo || 'Sem titulo') + '</div>' +
      '<div class="previaCartao">' + (nota.conteudo || 'Nota vazia') + '</div>' +
      '<div class="rodapeCartao"><span class="categoriaCartao">' + nomesCategorias[nota.categoria] + '</span><span>' + dataFormatada + '</span></div>' +
      missaoHtml +
      '<div class="acoesCartao">' +
      '<button class="botaoDuplicar">Duplicar</button>' +
      (nota.missao ? (nota.missao.concluida ? '' : '<button class="botaoConcluirMissao">Concluir</button>') : '<button class="botaoMissao">Missao</button>') +
      '<button class="botaoExcluir">Excluir</button>' +
      '</div>';
    cartao.addEventListener('click', evento => {
      if (evento.target.closest('.acoesCartao')) return;
      abrirEditor(nota.id);
    });
    cartao.querySelector('.botaoDuplicar').addEventListener('click', evento => {
      evento.stopPropagation();
      duplicarNota(nota.id);
    });
    cartao.querySelector('.botaoExcluir').addEventListener('click', evento => {
      evento.stopPropagation();
      excluirNota(nota.id);
    });
    const botaoMissao = cartao.querySelector('.botaoMissao');
    if (botaoMissao) {
      botaoMissao.addEventListener('click', evento => {
        evento.stopPropagation();
        transformarEmMissao(nota.id);
      });
    }
    const botaoConcluirMissao = cartao.querySelector('.botaoConcluirMissao');
    if (botaoConcluirMissao) {
      botaoConcluirMissao.addEventListener('click', evento => {
        evento.stopPropagation();
        concluirMissaoDaNota(nota.id);
      });
    }
    lista.appendChild(cartao);
  });
  atualizarMensagemVazia();
}

function atualizarMensagemVazia() {
  const lista = document.getElementById('listaNotas');
  const mensagem = document.getElementById('mensagemVazia');
  mensagem.style.display = lista.children.length === 0 ? 'flex' : 'none';
}

function abrirEditor(id) {
  notaEmEdicaoId = id;
  const editor = document.getElementById('editorNota');
  const nota = obterNotaPorId(id);
  document.getElementById('tituloNota').value = nota.titulo;
  document.getElementById('conteudoNota').value = nota.conteudo;
  document.getElementById('categoriaNota').value = nota.categoria;
  corSelecionadaEditor = nota.cor;
  document.querySelectorAll('.corOpcao').forEach(opcao => {
    opcao.classList.toggle('selecionada', opcao.dataset.cor === nota.cor);
  });
  document.getElementById('botaoFavoritar').classList.toggle('ativo', nota.favorita);
  document.getElementById('botaoFixar').classList.toggle('ativo', nota.fixada);
  atualizarContadores();
  atualizarDataEditor(nota.atualizadaEm);
  editor.style.display = 'flex';
  document.getElementById('tituloNota').focus();
}

function fecharEditor() {
  document.getElementById('editorNota').style.display = 'none';
  notaEmEdicaoId = null;
  renderizarViewAtual();
}

function salvarEdicaoAtual() {
  if (!notaEmEdicaoId) return;
  const titulo = document.getElementById('tituloNota').value;
  const conteudo = document.getElementById('conteudoNota').value;
  const categoria = document.getElementById('categoriaNota').value;
  atualizarNota(notaEmEdicaoId, { titulo: titulo, conteudo: conteudo, categoria: categoria, cor: corSelecionadaEditor });
  atualizarDataEditor(Date.now());
  const palavras = conteudo.trim() ? conteudo.trim().split(/\s+/).length : 0;
  if (palavras >= 100) verificarMissoesDiarias('palavras', 1);
}

function atualizarContadores() {
  const conteudo = document.getElementById('conteudoNota').value;
  const palavras = conteudo.trim() ? conteudo.trim().split(/\s+/).length : 0;
  const caracteres = conteudo.length;
  document.getElementById('contadorPalavras').textContent = palavras + ' palavras';
  document.getElementById('contadorCaracteres').textContent = caracteres + ' caracteres';
}

function atualizarDataEditor(timestamp) {
  document.getElementById('dataUltimaAlteracao').textContent = 'Editado em ' + new Date(timestamp).toLocaleString('pt-BR');
}

function inicializarEditor() {
  const tituloInput = document.getElementById('tituloNota');
  const conteudoInput = document.getElementById('conteudoNota');
  let temporizadorAutoSave = null;
  const dispararAutoSave = () => {
    clearTimeout(temporizadorAutoSave);
    temporizadorAutoSave = setTimeout(salvarEdicaoAtual, 500);
  };
  tituloInput.addEventListener('input', dispararAutoSave);
  conteudoInput.addEventListener('input', () => {
    atualizarContadores();
    dispararAutoSave();
  });
  document.getElementById('categoriaNota').addEventListener('change', dispararAutoSave);
  document.querySelectorAll('.corOpcao').forEach(opcao => {
    opcao.addEventListener('click', () => {
      corSelecionadaEditor = opcao.dataset.cor;
      document.querySelectorAll('.corOpcao').forEach(o => o.classList.remove('selecionada'));
      opcao.classList.add('selecionada');
      dispararAutoSave();
    });
  });
  document.getElementById('botaoFavoritar').addEventListener('click', () => {
    if (!notaEmEdicaoId) return;
    const nota = obterNotaPorId(notaEmEdicaoId);
    atualizarNota(notaEmEdicaoId, { favorita: !nota.favorita });
    document.getElementById('botaoFavoritar').classList.toggle('ativo');
    verificarConquistas();
  });
  document.getElementById('botaoFixar').addEventListener('click', () => {
    if (!notaEmEdicaoId) return;
    const nota = obterNotaPorId(notaEmEdicaoId);
    atualizarNota(notaEmEdicaoId, { fixada: !nota.fixada });
    document.getElementById('botaoFixar').classList.toggle('ativo');
    verificarConquistas();
  });
  document.getElementById('botaoFecharEditor').addEventListener('click', fecharEditor);
}