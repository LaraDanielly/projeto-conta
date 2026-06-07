//---------------------------- MENU DOS CARDS ----------------------------------
var btnEntrada = document.getElementById("entrada"); // chamada para botão entrada
var btnSaida = document.getElementById("saida"); // chamada para botão saída
var cardEntrada = document.querySelector(".cardentrada"); // camada para card entrada
var cardSaida = document.querySelector(".cardsaida"); // chamada para card saída
var saldomenu = document.getElementById("saldo"); // chamada para saldo do menu
//------------------------------------------------------------------------------

//---------------------------- ELEMENTOS DOS CARDS -----------------------------
//----> CARD ENTRADA
var saldoentrada = document.getElementById("saldoEntrada");//saldo disponível
var inputentrada = document.getElementById("inputEntrada");//input para entrada de valor
var btnConfirmarEntrada = document.getElementById("btnEntrada");//botão para confirmar entrada de valor
//----> CARD SAÍDA
var saldosaida = document.getElementById("saldoSaida");//saldo disponível
var inputsaida = document.getElementById("inputSaida");//input para saida de valor
var btnConfirmarSaida = document.getElementById("btnSaida");//botão para confirmar saida de valor
//------------------------------------------------------------------------------

btnEntrada.addEventListener("click", exibirEntrada); // botão ação para exibir entrada 
btnSaida.addEventListener("click", exibirSaida); // botão ação para exibir saída
btnConfirmarEntrada.addEventListener("click", depositar); // botão ação para depositar
btnConfirmarSaida.addEventListener("click", sacar)

var saldoAtual = 0;


function exibirEntrada() { // função exibir entrda
    cardEntrada.style.display = "block"; // exibe card entrada
    cardSaida.style.display = "none";  // oculta card saida
}
function exibirSaida() { // função exibir saída
    cardEntrada.style.display = "none"; // oculta card entrada
    cardSaida.style.display = "block"; // exibe card saida
}

function depositar() {
    saldoAtual = saldoAtual + parseFloat(inputentrada.value)
    atualizarSaldos();
}

function sacar() {
    saldoAtual = saldoAtual - parseFloat(inputSaida.value)
    atualizarSaldos();
}

function atualizarSaldos(){ // Atualiza todos os saldos da tela
    saldomenu.innerHTML = saldoAtual
    saldoentrada.innerHTML = saldoAtual
    saldosaida.innerHTML = saldoAtual

}
