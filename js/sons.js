let contextoAudio = null;

function obterContextoAudio() {
  if (!contextoAudio) {
    const AudioContextClasse = window.AudioContext || window.webkitAudioContext;
    contextoAudio = new AudioContextClasse();
  }
  return contextoAudio;
}

function tocarBipe(frequencia, duracao, tipo) {
  const config = obterConfiguracoes();
  if (!config.somAtivado) return;
  const contexto = obterContextoAudio();
  const oscilador = contexto.createOscillator();
  const ganho = contexto.createGain();
  oscilador.type = tipo || 'sine';
  oscilador.frequency.value = frequencia;
  ganho.gain.setValueAtTime(0.08, contexto.currentTime);
  ganho.gain.exponentialRampToValueAtTime(0.001, contexto.currentTime + duracao);
  oscilador.connect(ganho);
  ganho.connect(contexto.destination);
  oscilador.start();
  oscilador.stop(contexto.currentTime + duracao);
}

function tocarSom(nome) {
  if (nome === 'criar') tocarBipe(660, 0.15, 'triangle');
  if (nome === 'excluir') tocarBipe(220, 0.2, 'sawtooth');
  if (nome === 'missao') tocarBipe(880, 0.25, 'square');
  if (nome === 'conquista') tocarBipe(990, 0.3, 'triangle');
  if (nome === 'clique') tocarBipe(440, 0.08, 'sine');
}