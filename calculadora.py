calculo = "5+2"

def converterFloarInt(valor):
    return float(valor)

def calcular(valor1, valor2, operador):
    valor1 = converterFloarInt(valor1)
    valor2 = converterFloarInt(valor2)
    resultado = 0

    if operador == "+":
        resultado = valor1 + valor2
    elif operador == "-":
        resultado = valor1 - valor2
    elif operador == "/":
        resultado = valor1 / valor2
    elif operador == "*":
        resultado = valor1 * valor2

    return resultado


def buscarValoresParentesis(expressao):
    inicio = expressao.rfind('(')
    if inicio == -1:
        return None, None, None
    fin = expressao.find(')', inicio)
    if fin == -1: 
        raise ValueError("Paréntesis de cierre no encontrado")
    return inicio, fin, expressao[inicio + 1:fin]

def buscarMultiplicacaoDivisao(expressao):
    operadores = "*/"
    for indice, char in enumerate(expressao):
        if char in operadores:
            valorInicial = ""
            valorFinal = ""
            operador = char
            inicioValorInicial = indice

            # Buscar valor inicial (para trás)
            for i in range(indice - 1, -1, -1):
                if expressao[i] == ' ':
                    continue  # Ignorar espaços
                if expressao[i] in "+-*/":
                    # Se for '-', pode ser sinal negativo do número anterior
                    if expressao[i] == '-':
                        valorInicial = expressao[i] + valorInicial
                        inicioValorInicial = i
                    break
                valorInicial = expressao[i] + valorInicial
                inicioValorInicial = i

            # Buscar valor final (para frente)
            fimValorFinal = indice
            j = indice + 1
            # Pular espaços após operador
            while j < len(expressao) and expressao[j] == ' ':
                j += 1
            
            # Verificar se começa com sinal negativo
            if j < len(expressao) and expressao[j] == '-':
                valorFinal = '-'
                fimValorFinal = j
                j += 1
            
            # Buscar dígitos
            while j < len(expressao):
                if expressao[j] == ' ':
                    break
                if expressao[j] in "+-*/":
                    break
                valorFinal += expressao[j]
                fimValorFinal = j
                j += 1

            if valorInicial and valorFinal:
                expressaoEncontrada = valorInicial + operador + valorFinal
                return valorInicial, valorFinal, operador, inicioValorInicial,
            fimValorFinal, expressaoEncontrada

    return None, None, None, None, None, None

def buscarSomaSubtracao(expressao):
    operadores = "+-"
    for indice, char in enumerate(expressao):
        if char in operadores:
            # Determinar se este '+'/'-' é operador ou sinal (negativo)
            k = indice - 1
            charAnterior = None
            while k >= 0:
                if expressao[k] != ' ':
                    charAnterior = expressao[k]
                    break
                k -= 1

            # Se não há char anterior ou anterior é operador/abre parênteses, então é sinal
            if charAnterior is None or charAnterior in "+-*/(":
                continue

            valorInicial = ""
            valorFinal = ""
            operador = char
            inicioValorInicial = indice

            # Buscar valor inicial (para trás), ignorando espaços
            i = indice - 1
            while i >= 0:
                if expressao[i] == ' ':
                    i -= 1
                    continue
                if expressao[i] in "+-*/":
                    # Se for '-' e for sinal do número (ex: '... * -3'), inclui como parte do número
                    if expressao[i] == '-' and (i == 0 or (i - 1 >= 0 and expressao[i - 1] in "+-*/(")):
                        valorInicial = expressao[i] + valorInicial
                        inicioValorInicial = i
                    break
                valorInicial = expressao[i] + valorInicial
                inicioValorInicial = i
                i -= 1

            # Buscar valor final (para frente)
            fimValorFinal = indice
            j = indice + 1
            # Pular espaços após operador
            while j < len(expressao) and expressao[j] == ' ':
                j += 1

            # Verificar se começa com sinal negativo
            if j < len(expressao) and expressao[j] == '-':
                valorFinal = '-'
                fimValorFinal = j
                j += 1

            # Coletar dígitos/decimal do valor final
            while j < len(expressao):
                if expressao[j] == ' ':
                    break
                if expressao[j] in "+-*/":
                    break
                valorFinal += expressao[j]
                fimValorFinal = j
                j += 1

            if valorInicial and valorFinal:
                expressaoEncontrada = valorInicial + operador + valorFinal
                return valorInicial, valorFinal, operador, inicioValorInicial, fimValorFinal + 1, expressaoEncontrada

    return None, None, None, None, None, None

def calcularExpressaoSimples(expressao):
    valorInicial = ""
    valorFinal = ""
    operador = ""

    expressao = expressao.replace(" ", "")
    for valor in range(0, len(expressao)):
        char = expressao[valor]
        if ("/" or "*" or "+" or "-") not in expressao:
            return converterFloarInt(expressao)
        else:
            if char not in "+-*/":
                if operador == "":
                    valorInicial += char
                else:
                    valorFinal += char
            else:
                operador = char

    return calcular(valorInicial, valorFinal, operador)

def substituirExpressao(expressao, inicio, fin, valorCalculado):
    return expressao[:inicio] + str(valorCalculado) + expressao[fin + 1:]


while True:
    if(buscarValoresParentesis(calculo)[0] is not None):
        inicio, fin, subExpressao = buscarValoresParentesis(calculo)
        calculado = calcularExpressaoSimples(subExpressao)
        calculo = substituirExpressao(calculo, inicio, fin, calculado)
    elif(buscarMultiplicacaoDivisao(calculo)[0]  is not None):
        valorInicial, valorFinal, operador, inicio, fin, expressaoEncontrada = buscarMultiplicacaoDivisao(calculo)
        calculado = calcular(valorInicial, valorFinal, operador)
        calculo = substituirExpressao(calculo, inicio, fin, calculado)
    elif(buscarSomaSubtracao(calculo)[0]  is not None):
        print(buscarSomaSubtracao(calculo))
        valorInicial, valorFinal, operador, inicio, fin, expressaoEncontrada = buscarSomaSubtracao(calculo)
        calculado = calcular(valorInicial, valorFinal, operador)
        calculo = substituirExpressao(calculo, inicio, fin, calculado)
    else:
        break

print(calculo)
    