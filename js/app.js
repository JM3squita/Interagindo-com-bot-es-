let jogosAlugados = 0;

function quantosJogosAlugados (){
    console.log(`Total de jogos alugados: ${jogosAlugados}`);
}

function alterarStatus(id) {
    let botaoClicado = document.getElementById(`game-${id}`);
    let imagem = botaoClicado.querySelector('.dashboard__item__img');
    let botao = botaoClicado.querySelector('.dashboard__item__button');
    let nomeJogo = botaoClicado.querySelector('.dashboard__item__name');
    
    if (imagem.classList.contains('dashboard__item__img--rented')) {
      if (confirm(`Voce tem certeza que deseja devolver o jogo ${nomeJogo.textContent}`));  
        imagem.classList.remove('dashboard__item__img--rented');
        botao.innerHTML = 'Alugar';
        botao.classList.remove('dashboard__item__button--return');
        jogosAlugados--;   
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.innerHTML = 'Devolver';
        jogosAlugados++;
        

    }

    quantosJogosAlugados();
}

jogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;    
quantosJogosAlugados();
    
