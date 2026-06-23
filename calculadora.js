const botaoResultado = document.getElementById("resultado");

function converterStringFloat(valor){
    return parseFloat(valor);
}

export function calcular(valor1, valor2, operador){
    valor1 = converterStringFloat(valor1)
    valor2 = converterStringFloat(valor2)
    let resultado = 0

    if(operador == "+"){
        resultado = valor1 + valor2
    } else if(operador == "-"){
        resultado = valor1 - valor2
    } else if(operador == "/"){
        resultado = valor1 / valor2
    } else if(operador == "*"){
        resultado = valor1 * valor2
    }

    return resultado
}

export function buscarValoresParentesis(expressao){
    const inicio = expressao.lastIndexOf('(');
    if (inicio === -1){ 
        return [null, null, null]
    }
    
    const fin = expressao.indexOf(')', inicio);
    if (fin === -1) {
        throw new Error('Paréntesis de cierre no encontrado')
    }

    return [inicio, fin, expressao.slice(inicio + 1, fin)];
}

export function buscarMultiplicacaoDivisao(expressao){
    const operadores = "*/";
    const operadoresGerais = "*/+-";
    const tamanhoExpresao = expressao.length;
    const menorSimbolo = "-";

    for (let indice = 0; indice < tamanhoExpresao; indice++) {
        let char = expressao[indice];
        if(operadores.includes(char)){
            let valorInicial = "";
            let valorFinal = "";
            let operador = char;
            let inicioValorInicial = indice;

            for(let i = indice - 1; i >= 0; i--){
                if(expressao[i] === " "){
                    continue
                }

                if(operadoresGerais.includes(expressao[i])){
                    if (expressao[i] ===menorSimbolo){
                        valorInicial = expressao[i] + valorInicial;
                        inicioValorInicial = i;
                    }

                    break
                }

                valorInicial = expressao[i] + valorInicial;
                inicioValorInicial = i
            }

            let fimValorFinal = indice;
            let j = indice + 1;

            while ((j < tamanhoExpresao) && expressao[j] === " ") {
                j += 1;
            }

            if ((j < tamanhoExpresao) && expressao[j] === menorSimbolo){
                valorFinal = menorSimbolo;
                fimValorFinal = j;
                j += 1;
            }

            while(j < tamanhoExpresao){
                if(expressao[j] === " "){
                    break
                }

                if(operadoresGerais.includes(expressao[j])){
                    break
                }

                valorFinal += expressao[j];
                fimValorFinal = j;
                j += 1

            }

            if(valorInicial && valorFinal){
                const expressaoEcontrada = valorInicial + operador + valorFinal;
                return[valorInicial, valorFinal, operador, inicioValorInicial, 
                    fimValorFinal, expressaoEcontrada
                ];
            }
        }
    }
    return [null, null, null, null, null, null];
}

export function buscarSomaSubtracao(expressao){
    const operadores = "+-";
    const operadoresGerais = "*/+-";
    const operadoresGeraisParentese = "*/+-(";
    const tamanhoExpresao = expressao.length;
    const menorSimbolo = "-";

    for (let indice = 0; indice < tamanhoExpresao; indice++) {
        let char = expressao[indice];
        if(operadores.includes(char)){
            
            let k = indice -1;
            let charAnterior = null;

            while(k >= 0){
                if (expressao[k] !== " "){
                    charAnterior = expressao[k];
                    break
                }

                k -= 1
            }

            if ((charAnterior === null) || 
            (operadoresGeraisParentese.includes(charAnterior))){
                continue
            }
            
            let valorInicial = "";
            let valorFinal = "";
            let operador = char;
            let inicioValorInicial = indice;


            for(let i = indice - 1; i >= 0; i--){
                if(expressao[i] === " "){
                    continue
                }

                if(operadoresGerais.includes(expressao[i])){
                    if (expressao[i] ===menorSimbolo){
                        valorInicial = expressao[i] + valorInicial;
                        inicioValorInicial = i;
                    }

                    break
                }

                valorInicial = expressao[i] + valorInicial;
                inicioValorInicial = i
            }

            let fimValorFinal = indice;
            let j = indice + 1;

            while ((j < tamanhoExpresao) && expressao[j] === " ") {
                j += 1;
            }

            if ((j < tamanhoExpresao) && expressao[j] === menorSimbolo){
                valorFinal = menorSimbolo;
                fimValorFinal = j;
                j += 1;
            }

            while(j < tamanhoExpresao){
                if(expressao[j] === " "){
                    break
                }

                if(operadoresGerais.includes(expressao[j])){
                    break
                }

                valorFinal += expressao[j];
                fimValorFinal = j;
                j += 1

            }

            if(valorInicial && valorFinal){
                const expressaoEcontrada = valorInicial + operador + valorFinal;
                return[valorInicial, valorFinal, operador, inicioValorInicial, 
                    fimValorFinal, expressaoEcontrada
                ];
            }
        }
    }
    return [null, null, null, null, null, null];
}

export function calcularExpressaoSimples(expressao){
    let valorInicial = "";
    let valorFinal = "";
    let operador = "";
    let operadoresGerais = "+-*/"
    const tamanhoExpresao = expressao.length;

    expressao = expressao.replaceAll(" ", "");
    for(let valor = 0; valor < tamanhoExpresao; valor++){
        let char = expressao[valor];
        if((!['/','*','+','-'].some(op => expressao.includes(op)))){
            return converterStringFloat(expressao);
        }else{
            if(!operadoresGerais.includes(char)){
                if(operador == ""){
                    valorInicial += char;
                }else{
                    valorFinal += char;
                }
            }else{
                operador = char;
            }
        }
    }

    return calcular(valorInicial, valorFinal, operador);
}

export function substituirExpressao(expressao, inicio, fin, valorCalculado) {
  return expressao.slice(0, inicio) + String(valorCalculado) + 
  expressao.slice(fin + 1);
}