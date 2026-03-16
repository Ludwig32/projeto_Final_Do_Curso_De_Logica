
let listaDeNumerosSorteados = []
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1


// Função responsável por mostrar textos na tela e também fazer a leitura em voz
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female', {rate:1.2});
}


// Função que mostra a mensagem inicial do jogo (título e instrução)
function exibirMensagemInicial(){
  exibirTextoNaTela('h1', 'jogo do numero secreto');
  exibirTextoNaTela('p', 'escolha um numero entre 1 e 4');
}

exibirMensagemInicial();


// Função que verifica se o número digitado pelo jogador está correto
function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ?  'tentativas' : 'tentativa';                                                                                                                                                                                                                                                       
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa} `;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        limparcampo();
    }
}


// Função que gera um número aleatório e evita repetir números já sorteados
function gerarNumeroAleatorio(){
let numeroEscolhido = parseInt(Math.random() * 4 + 1);
let quantidadeDeElementosNaLista = listaDeNumerosSorteados.lenth;

if (quantidadeDeElementosNaLista == 3){
        listaDeNumerosSorteados = []
}
if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
}else{
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
}
}


// Função que limpa o campo onde o jogador digita o número
function limparcampo(){
        chute = document.querySelector('input');
        chute.value = '';
}


// Função que reinicia o jogo, criando um novo número secreto e zerando as tentativas
function reiniciarJogo(){
        numeroSecreto = gerarNumeroAleatorio();
        limparcampo();
        tentativas = 1;
        exibirMensagemInicial();
        document.getElementById('reiniciar').setAttribute('disabled',true);
}
