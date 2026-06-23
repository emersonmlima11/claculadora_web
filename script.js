import * as calculadora from "./calculadora.js";

let resultadoAtual = document.getElementById("resultado-atual-valor"); 
let resultadoAnterior = document.getElementById("resultado-anterior-valor");
let botoesNumeros = document.querySelectorAll(".number");
let botoesOperadores = document.querySelectorAll(".operador");
let botaoApagar = document.getElementById("apagar");
let botoesParentesis = document.querySelectorAll(".parentesis");
let botaoDecimal = document.getElementById("decimal");
let previewParens = document.getElementById('resultado-preview-parens');
let botaoIgual = document.getElementById("resultado");

//getElementById = USADO PARA PEGAR ELEMENTO DE UM ID ESPECIFICO
//querySelectorAll = USADO PARA PEGAR VARIOS ELEMENTOS DE UMA CLASSE

function updateParensPreview() {
  const text = resultadoAtual.innerText || "";
  const opens  = (text.match(/\(/g) || []).length;
  const closes = (text.match(/\)/g) || []).length;
  const needed = Math.max(0, opens - closes);
  previewParens.textContent = needed ? ')'.repeat(needed) : '';
}

function adcionarNumero(){
    const numeroClicado = this.innerText;
    if(resultadoAtual.innerText.length === 1 && 
        resultadoAtual.innerText === "0"){
        if(numeroClicado === "0"){
            resultadoAtual.innerText = "0";
        }else{
            resultadoAtual.innerText = numeroClicado;
        }
    }else{
        resultadoAtual.innerText += numeroClicado;
    }
    
    updateParensPreview();
}

function adicionarOperador(){
    const operadorClicado = this.innerText;
    const atual = resultadoAtual.innerText
    const trimmed = atual.trim();
    const last = trimmed.slice(-1);
    const last2 = trimmed.slice(-2, -1);

    // Se último é dígito ou ')' permitimos adicionar operador
    if (/\d|\)/.test(last)){
        if(atual === "0" && operadorClicado === "-"){
            resultadoAtual.innerText = operadorClicado;
        } else {
            resultadoAtual.innerText += operadorClicado;
        }
    } else {
        // tratar casos em que último é um operador
        if(last === "-"){
            if("*/+".includes(operadorClicado)){
                if((atual !== "-") && (!"*/".includes(last2))){
                    resultadoAtual.innerText = atual.slice(0, -1) + operadorClicado;
                }
            }
        } else if(last === "+"){
            if("*/-".includes(operadorClicado)){
                resultadoAtual.innerText = atual.slice(0, -1) + operadorClicado;
            }
        } else if(last === "*" || last === "/"){
            if("/+*".includes(operadorClicado)){
                resultadoAtual.innerText = atual.slice(0, -1) + operadorClicado;
            } else if(operadorClicado === "-"){
                resultadoAtual.innerText += operadorClicado;
            }
        } else if (last === "("){
            // se último é '(', só permitir operador '-' como sinal negativo
            if (operadorClicado === "-") {
                resultadoAtual.innerText += operadorClicado;
            }
        }
    }
    updateParensPreview();
}

function adicionarParentesis(){
    const parentesisClicado = this.innerText;
    // Se for ')' só adiciona se houver '(' aberto sem fechar e se houver conteúdo válido dentro
    if (parentesisClicado === ")") {
        const text = resultadoAtual.innerText || "";
        const opens  = (text.match(/\(/g) || []).length;
        const closes = (text.match(/\)/g) || []).length;
        if (opens <= closes) {
            // não há parêntese aberto correspondente; ignora
            return;
        }

        // pegar o conteúdo entre o último '(' aberto e o fim da expressão
        const lastOpen = text.lastIndexOf('(');
        const inner = (lastOpen >= 0) ? text.slice(lastOpen + 1).trim() : '';

        // não fecha se estiver vazio ou terminar com operador
        if (!inner) return;
        if (/[+\-*/]$/.test(inner)) return;

        // deve conter ao menos um dígito ou um ')' (subexpressão) para considerar válido
        if (!/\d/.test(inner) && !inner.includes(')')) return;
    }

    resultadoAtual.innerText += parentesisClicado;
    updateParensPreview();

}

function adicionarDecimal(){
    const decimalClicado = this.innerText;
    const atual = resultadoAtual.innerText || "";
    const trimmed = atual.trim();
    const last = trimmed.slice(-1);

    // Só adiciona decimal se último é dígito
    if (!/\d/.test(last)) {
        return;
    }

    // Encontrar o número atual (entre o último operador/parêntese e o fim)
    let posicaoUltimoOperador = -1;
    for (let i = trimmed.length - 1; i >= 0; i--) {
        if (/[+\-*/(]/.test(trimmed[i])) {
            posicaoUltimoOperador = i;
            break;
        }
    }

    const numeroAtual = trimmed.slice(posicaoUltimoOperador + 1);

    // Não adiciona se já houver um ponto no número atual
    if (numeroAtual.includes('.')) {
        return;
    }

    // Não adiciona se o último caractere for ponto (evita dois pontos em sequência)
    if (last === '.') {
        return;
    }

    resultadoAtual.innerText += decimalClicado;
    updateParensPreview();
}

function apagarValor(){
    resultadoAtual.innerText = "0";
    updateParensPreview();
}

function calcularResultado(expressao = null){
    const atual = expressao !== null ? expressao : resultadoAtual.innerText;
    const expressaoTrim = atual.trim();

    if(expressaoTrim === ""){
        if (expressao === null) {
            return;
        }
        return 0;
    }

    const parens = calculadora.buscarValoresParentesis(atual);
    if(parens[0] !== null){
        const [inicio, fin, subExpressao] = parens;
        const calculado = calcularResultado(subExpressao);
        const novaExpressao = atual.slice(0, inicio) + calculado + atual.slice(fin + 1);
        return calcularResultado(novaExpressao);
    }

    const multDiv = calculadora.buscarMultiplicacaoDivisao(atual);
    if(multDiv[0] !== null){
        const [valorInicial, valorFinal, operador, inicio, fin] = multDiv;
        const calculado = calculadora.calcular(valorInicial, valorFinal, operador);
        const novaExpressao = atual.slice(0, inicio) + calculado + atual.slice(fin + 1);
        return calcularResultado(novaExpressao);
    }

    const somaSub = calculadora.buscarSomaSubtracao(atual);
    if(somaSub[0] !== null){
        const [valorInicial, valorFinal, operador, inicio, fin] = somaSub;
        const calculado = calculadora.calcular(valorInicial, valorFinal, operador);
        const novaExpressao = atual.slice(0, inicio) + calculado + atual.slice(fin + 1);
        return calcularResultado(novaExpressao);
    }

    const resultadoFinal = Number(atual);
    if (expressao === null) {
        resultadoAtual.innerText = String(resultadoFinal);
        updateParensPreview();
    }
    return resultadoFinal;
}

botoesNumeros.forEach(botao => 
    botao.addEventListener('click',adcionarNumero));

botoesOperadores.forEach(botao => 
    botao.addEventListener('click', adicionarOperador));

botoesParentesis.forEach(botao => 
    botao.addEventListener('click', adicionarParentesis));
    
botaoDecimal.addEventListener('click', adicionarDecimal);
botaoApagar.addEventListener('click', apagarValor);
botaoIgual.addEventListener('click', calcularResultado);

// Atualiza preview ao carregar a página
updateParensPreview();

