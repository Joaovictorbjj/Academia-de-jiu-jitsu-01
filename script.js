let treinoSelecionado = "";

function selecionar(elemento) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(c => c.classList.remove('selecionado'));
    
    elemento.classList.add('selecionado');
    treinoSelecionado = elemento.querySelector('strong').innerText;
}

document.getElementById('confirmar').addEventListener('click', () => {
    const nome = document.getElementById('nome').value;
    const faixa = document.getElementById('faixa').value;
    const status = document.getElementById('status');

    if (!nome || !treinoSelecionado) {
        alert("Preencha seu nome e escolha o horário do treino!");
        return;
    }

    status.innerHTML = `<p style="color: #2ecc71">OSS! Agendado para às ${treinoSelecionado}, ${nome}.</p>`;
    
    // Opcional: Abrir WhatsApp automaticamente com os dados
    const msg = `Olá Mestre, meu nome é ${nome} (${faixa}) e quero marcar o treino de ${treinoSelecionado}.`;
    console.log("Enviando para o sistema: " + msg);
});