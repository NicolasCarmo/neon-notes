function inicializarTerminal() {
  const entrada = document.getElementById('terminalEntrada');
  entrada.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const comando = entrada.value.trim().toLowerCase();
      executarComandoTerminal(comando);
      entrada.value = '';
    }
  });
  document.getElementById('botaoFecharTerminal').addEventListener('click', () => {
    document.getElementById('terminalNeon').classList.remove('visivel');
  });
  document.getElementById('botaoAbrirTerminal').addEventListener('click', () => {
    document.getElementById('terminalNeon').classList.toggle('visivel');
  });
}

function escreverNoTerminal(texto) {
  const saida = document.getElementById('terminalSaida');
  const linha = document.createElement('div');
  linha.textContent = '> ' + texto;
  saida.appendChild(linha);
  saida.scrollTop = saida.scrollHeight;
}

function executarComandoTerminal(comando) {
  escreverNoTerminal(comando);
  if (comando === 'nova nota') {
    criarNota();
  } else if (comando.indexOf('buscar ') === 0) {
    const termo = comando.replace('buscar ', '');
    document.getElementById('campoPesquisa').value = termo;
    renderizarViewAtual();
  } else if (comando === 'modo foco') {
    ativarModoFoco();
  } else if (comando === 'mostrar favoritas') {
    definirFiltroAtivo('favoritas');
  } else if (comando === 'mostrar missoes') {
    definirFiltroAtivo('missoes');
  } else if (comando === 'limpar pesquisa') {
    document.getElementById('campoPesquisa').value = '';
    renderizarViewAtual();
  } else {
    escreverNoTerminal('Comando nao reconhecido');
  }
}