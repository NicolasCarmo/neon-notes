let cronometroFoco = null;
let segundosFoco = 1500;

function inicializarApp() {
  aplicarConfiguracoesVisuais();
  registrarDiaDeUso();
  atualizarPainelJogador();
  inicializarEditor();
  inicializarTerminal();
  inicializarBarraFerramentas();
  inicializarMenuLateral();
  inicializarCabecalho();
  inicializarFoco();
  renderizarViewAtual();
}

function inicializarMenuLateral() {
  document.querySelectorAll('.itemMenu').forEach(botao => {
    botao.addEventListener('click', () => {
      tocarSom('clique');
      definirFiltroAtivo(botao.dataset.filtro);
    });
  });
}

function inicializarBarraFerramentas() {
  document.getElementById('seletorOrdenacao').addEventListener('change', e => {
    ordenacaoAtual = e.target.value;
    renderizarNotas();
  });
  document.getElementById('seletorCategoriaFiltro').addEventListener('change', e => {
    categoriaFiltro = e.target.value;
    renderizarNotas();
  });
}

function inicializarCabecalho() {
  document.getElementById('botaoNovaNota').addEventListener('click', criarNota);
  document.getElementById('campoPesquisa').addEventListener('input', renderizarViewAtual);
  document.getElementById('botaoModoFoco').addEventListener('click', alternarModoFoco);
  document.getElementById('botaoSom').addEventListener('click', () => {
    const config = obterConfiguracoes();
    config.somAtivado = !config.somAtivado;
    salvarConfiguracoes(config);
    document.getElementById('botaoSom').textContent = config.somAtivado ? 'Som' : 'Mudo';
  });
  const config = obterConfiguracoes();
  document.getElementById('botaoSom').textContent = config.somAtivado ? 'Som' : 'Mudo';
}

function inicializarFoco() {
  document.getElementById('botaoIniciarFoco').addEventListener('click', iniciarCronometroFoco);
  document.getElementById('botaoSairFoco').addEventListener('click', alternarModoFoco);
}

function alternarModoFoco() {
  const overlay = document.getElementById('modoFocoOverlay');
  const visivel = overlay.style.display === 'flex';
  overlay.style.display = visivel ? 'none' : 'flex';
  if (!visivel) {
    segundosFoco = 1500;
    atualizarDisplayFoco();
  } else {
    clearInterval(cronometroFoco);
  }
}

function ativarModoFoco() {
  document.getElementById('modoFocoOverlay').style.display = 'flex';
  segundosFoco = 1500;
  atualizarDisplayFoco();
}

function iniciarCronometroFoco() {
  clearInterval(cronometroFoco);
  cronometroFoco = setInterval(() => {
    segundosFoco -= 1;
    atualizarDisplayFoco();
    if (segundosFoco <= 0) {
      clearInterval(cronometroFoco);
      verificarMissoesDiarias('foco', 1);
      exibirNotificacao('Sessao de foco concluida');
      adicionarXp(15);
    }
  }, 1000);
}

function atualizarDisplayFoco() {
  const minutos = Math.floor(segundosFoco / 60).toString().padStart(2, '0');
  const segundos = (segundosFoco % 60).toString().padStart(2, '0');
  document.getElementById('cronometroFocoTexto').textContent = minutos + ':' + segundos;
  document.getElementById('progressoFoco').style.width = (100 - (segundosFoco / 1500) * 100) + '%';
}

document.addEventListener('DOMContentLoaded', inicializarApp);