function renderizarConfiguracoes() {
  const area = document.getElementById('listaNotas');
  const config = obterConfiguracoes();
  area.innerHTML = '';
  const painel = document.createElement('div');
  painel.className = 'cartaoNota corRoxo';
  painel.style.gridColumn = '1 / -1';
  painel.innerHTML =
    '<div class="tituloCartao">Configuracoes</div>' +
    '<label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">Efeitos sonoros<input type="checkbox" id="opcaoSom"></label>' +
    '<label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">Reduzir animacoes<input type="checkbox" id="opcaoAnimacoes"></label>' +
    '<label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">Alto contraste<input type="checkbox" id="opcaoContraste"></label>' +
    '<label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">Tamanho da fonte<select id="opcaoTamanhoFonte"><option value="pequeno">Pequeno</option><option value="medio">Medio</option><option value="grande">Grande</option></select></label>' +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">' +
    '<button class="botaoModoFoco" id="botaoExportar">Exportar notas</button>' +
    '<button class="botaoModoFoco" id="botaoImportar">Importar notas</button>' +
    '<input type="file" id="entradaImportar" accept="application/json" style="display:none;">' +
    '<button class="botaoModoFoco" id="botaoApagarTudo">Apagar todos os dados</button>' +
    '</div>';
  area.appendChild(painel);
  document.getElementById('opcaoSom').checked = config.somAtivado;
  document.getElementById('opcaoAnimacoes').checked = config.reduzirAnimacoes;
  document.getElementById('opcaoContraste').checked = config.altoContraste;
  document.getElementById('opcaoTamanhoFonte').value = config.tamanhoFonte;
  document.getElementById('opcaoSom').addEventListener('change', e => {
    config.somAtivado = e.target.checked;
    salvarConfiguracoes(config);
  });
  document.getElementById('opcaoAnimacoes').addEventListener('change', e => {
    config.reduzirAnimacoes = e.target.checked;
    salvarConfiguracoes(config);
    aplicarConfiguracoesVisuais();
  });
  document.getElementById('opcaoContraste').addEventListener('change', e => {
    config.altoContraste = e.target.checked;
    salvarConfiguracoes(config);
    aplicarConfiguracoesVisuais();
  });
  document.getElementById('opcaoTamanhoFonte').addEventListener('change', e => {
    config.tamanhoFonte = e.target.value;
    salvarConfiguracoes(config);
    aplicarConfiguracoesVisuais();
  });
  document.getElementById('botaoExportar').addEventListener('click', exportarNotas);
  document.getElementById('botaoImportar').addEventListener('click', () => {
    document.getElementById('entradaImportar').click();
  });
  document.getElementById('entradaImportar').addEventListener('change', importarNotas);
  document.getElementById('botaoApagarTudo').addEventListener('click', () => {
    if (confirm('Tem certeza que deseja apagar todos os dados?')) {
      apagarTodosOsDados();
      location.reload();
    }
  });
  atualizarMensagemVazia();
}

function aplicarConfiguracoesVisuais() {
  const config = obterConfiguracoes();
  document.body.classList.toggle('reduzirAnimacoes', config.reduzirAnimacoes);
  document.body.classList.toggle('altoContraste', config.altoContraste);
  document.body.style.fontSize = config.tamanhoFonte === 'pequeno' ? '13px' : config.tamanhoFonte === 'grande' ? '17px' : '15px';
}

function exportarNotas() {
  const notas = obterNotas();
  const conteudo = JSON.stringify(notas, null, 2);
  const blob = new Blob([conteudo], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'neon-notes-exportado.json';
  link.click();
  URL.revokeObjectURL(url);
}

function importarNotas(evento) {
  const arquivo = evento.target.files[0];
  if (!arquivo) return;
  const leitor = new FileReader();
  leitor.onload = () => {
    try {
      const notasImportadas = JSON.parse(leitor.result);
      if (Array.isArray(notasImportadas)) {
        const notasAtuais = obterNotas();
        salvarNotas(notasAtuais.concat(notasImportadas));
        exibirNotificacao('Notas importadas com sucesso');
        renderizarNotas();
      }
    } catch (erro) {
      alert('Arquivo invalido');
    }
  };
  leitor.readAsText(arquivo);
}