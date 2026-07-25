const CHAVE_NOTAS = 'neonNotesNotas';
const CHAVE_JOGADOR = 'neonNotesJogador';
const CHAVE_CONFIG = 'neonNotesConfig';
const CHAVE_MISSOES_DIARIAS = 'neonNotesMissoesDiarias';

function obterNotas() {
  const dados = localStorage.getItem(CHAVE_NOTAS);
  return dados ? JSON.parse(dados) : [];
}

function salvarNotas(notas) {
  localStorage.setItem(CHAVE_NOTAS, JSON.stringify(notas));
}

function obterJogador() {
  const dados = localStorage.getItem(CHAVE_JOGADOR);
  if (dados) return JSON.parse(dados);
  const jogadorPadrao = {
    xp: 0,
    conquistasDesbloqueadas: [],
    diasDeUso: [],
    notasCriadasTotal: 0
  };
  salvarJogador(jogadorPadrao);
  return jogadorPadrao;
}

function salvarJogador(jogador) {
  localStorage.setItem(CHAVE_JOGADOR, JSON.stringify(jogador));
}

function obterConfiguracoes() {
  const dados = localStorage.getItem(CHAVE_CONFIG);
  if (dados) return JSON.parse(dados);
  const configPadrao = {
    somAtivado: true,
    reduzirAnimacoes: false,
    corPrincipal: 'azul',
    tamanhoFonte: 'medio',
    altoContraste: false
  };
  salvarConfiguracoes(configPadrao);
  return configPadrao;
}

function salvarConfiguracoes(config) {
  localStorage.setItem(CHAVE_CONFIG, JSON.stringify(config));
}

function obterMissoesDiarias() {
  const dados = localStorage.getItem(CHAVE_MISSOES_DIARIAS);
  return dados ? JSON.parse(dados) : null;
}

function salvarMissoesDiarias(missoes) {
  localStorage.setItem(CHAVE_MISSOES_DIARIAS, JSON.stringify(missoes));
}

function gerarId() {
  return 'id' + Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

function apagarTodosOsDados() {
  localStorage.removeItem(CHAVE_NOTAS);
  localStorage.removeItem(CHAVE_JOGADOR);
  localStorage.removeItem(CHAVE_CONFIG);
  localStorage.removeItem(CHAVE_MISSOES_DIARIAS);
}