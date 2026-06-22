function filtrarConteudo(tipo) {
    const cardCampo = document.getElementById('campo');
    const cardCidade = document.getElementById('cidade');

    if (tipo === 'campo') {
        cardCampo.style.display = 'flex';
        cardCampo.style.opacity = '1';
        cardCidade.style.display = 'none';
    } else if (tipo === 'cidade') {
        cardCidade.style.display = 'flex';
        cardCidade.style.opacity = '1';
        cardCampo.style.display = 'none';
    } else {
        cardCampo.style.display = 'flex';
        cardCampo.style.opacity = '1';
        cardCidade.style.display = 'flex';
        cardCidade.style.opacity = '1';
    }
}