//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = 'Escolha um número entre 1 e 10';
let lista_de_numero_sorteados = [];
let numero_limite = 10;
let numero_secreto = random_number();
let tentativa = 1;

function exibirTextoNaTela(tag ,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    };
}

function mensagem_inicial(){
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
}
mensagem_inicial()

function verificarChute(){
    let chute = document.querySelector('input').value;

    if (chute == numero_secreto){
        let palavra_tentativa = tentativa > 1 ? 'tentativas' : 'tentaitva';
        let mensagem_tentativas = `Você descobriu o numero secreto em ${tentativa} ${palavra_tentativa}`;
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela('p', mensagem_tentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        if(chute > numero_secreto){
            exibirTextoNaTela('p', 'O numero secreto é menor');
        }
        else{
            exibirTextoNaTela('p', 'O numero secreto é maior');
        }
    }
    tentativa++;
    limpar_campo()
}

function random_number() {
    let numero_escolhido = parseInt(Math.random() * numero_limite +1); 
    let quantidade_numero_na_lista = lista_de_numero_sorteados.length;

    if(quantidade_numero_na_lista == numero_limite ) {
        lista_de_numero_sorteados = [];
    }
    if(lista_de_numero_sorteados.includes(numero_escolhido)){
        return random_number();
    }else {
        lista_de_numero_sorteados.push(numero_escolhido);
        console.log(lista_de_numero_sorteados)
        return numero_escolhido
    }
}

function limpar_campo(){
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo(){
    numero_secreto = random_number();
    limpar_campo()
    tentativa = 1 
    mensagem_inicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}