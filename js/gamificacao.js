const niveisJogo = [
  { nivel: 1, nome: 'Novato Digital', xpNecessario: 0 },
  { nivel: 2, nome: 'Aprendiz Neon', xpNecessario: 100 },
  { nivel: 3, nome: 'Hacker de Ideias', xpNecessario: 250 },
  { nivel: 4, nome: 'Mestre Cyber', xpNecessario: 500 },
  { nivel: 5, nome: 'Lenda do Sistema', xpNecessario: 1000 }
];

function calcularNivel(xp) {
  let nivelAtual = niveisJogo[0];
  for (const nivel of niveisJogo) {
    if (xp >= nivel.xpNecessario) nivelAtual = nivel;
  }
  return nivelAtual;
}

function proximoNivel(nivelAtual) {
  const indice = niveisJogo.findIndex(n => n.nivel === nivelAtual.nivel);
  return niveisJogo[indice + 1] || null;
}

function adicionarXp(quantidade) {
  const jogador = obterJogador();
  const nivelAnterior = calcularNivel(jogador.xp).nivel;
  jogador.xp += quantidade;
  salvarJogador(jogador);
  const nivelNovo = calcularNivel(jogador.xp).nivel;
  atualizarPainelJogador();
  if (nivelNovo > nivelAnterior) {
    exibirNotificacao('Novo nivel alcancado: ' + calcularNivel(jogador.xp).nome);
    tocarSom('conquista');
  }
  verificarConquistas();
}

function atualizarPainelJogador() {
  const jogador = obterJogador();
  const nivelAtual = calcularNivel(jogador.xp);
  const nivelSeguinte = proximoNivel(nivelAtual);
  const nomeNivel = document.getElementById('nomeNivel');
  const valorXp = document.getElementById('valorXp');
  const progressoXp = document.getElementById('progressoXp');
  if (!nomeNivel) return;
  nomeNivel.textContent = nivelAtual.nome;
  valorXp.textContent = jogador.xp + ' XP';
  let porcentagem = 100;
  if (nivelSeguinte) {
    const faixa = nivelSeguinte.xpNecessario - nivelAtual.xpNecessario;
    const progresso = jogador.xp - nivelAtual.xpNecessario;
    porcentagem = Math.min(100, (progresso / faixa) * 100);
  }
  progressoXp.style.width = porcentagem + '%';
  progressoXp.classList.add('animando');
  setTimeout(() => progressoXp.classList.remove('animando'), 600);
}

function registrarDiaDeUso() {
  const jogador = obterJogador();
  const hoje = new Date().toDateString();
  if (!jogador.diasDeUso.includes(hoje)) {
    jogador.diasDeUso.push(hoje);
    salvarJogador(jogador);
    adicionarXp(5);
  }
}