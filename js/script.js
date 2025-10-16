const tela = document.getElementById("tela");
const tela2 = document.getElementById("calculo");

let valorAtual = "";
let operador = "";
let valorAnterior = "";
let expressao = "";

// Função para calcular
function calcular() {
    let resultado;
    const numAnterior = Number(valorAnterior);
    const numAtual = Number(valorAtual);

    if (operador === "+") {
        resultado = numAnterior + numAtual;
    } else if (operador === "-") {
        resultado = numAnterior - numAtual;
    } else if (operador === "*") {
        resultado = numAnterior * numAtual;
    } else if (operador === "/") {
        if (numAtual !== 0) {
            resultado = numAnterior / numAtual;
        } else {
            resultado = "É impossível dividir por 0";
        }
    }
    return resultado;
}

// Função para estilizar números e operadores
function formatarExpressao(exp) {
    return exp.replace(/(\d+|\.)|([+\-*/])/g, (match, num, op) => {
        if (num) return `<span class="numero">${num}</span>`;
        if (op) return `<span class="operador">${op}</span>`;
    });
}

// Botões numéricos
document.querySelectorAll("[data-num]").forEach(botao => {
    botao.addEventListener("click", () => {
        const num = botao.getAttribute("data-num");
        if (num === "." && valorAtual.includes(".")) return;

        valorAtual += num;
        expressao += num;
        tela2.innerHTML = formatarExpressao(expressao);
    });
});

// Botão apagar tudo
document.getElementById("botao-apagar-tudo").addEventListener("click", () => {
    valorAtual = "";
    valorAnterior = "";
    operador = "";
    expressao = "";
    tela.innerHTML = "";
    tela2.innerHTML = "";
});

// Botão apagar último caractere
document.getElementById("botao-apagar").addEventListener("click", () => {
    expressao = expressao.slice(0, -1);
    tela2.innerHTML = formatarExpressao(expressao);
    valorAtual = valorAtual.slice(0, -1);
});

// Botões de operações e igual
document.querySelectorAll("[data-op]").forEach(botao => {
    botao.addEventListener("click", () => {
        const op = botao.getAttribute("data-op");

        if (op === "=") {
            if (operador !== "" && valorAtual !== "") {
                const resultado = calcular();
                tela.innerHTML = resultado; // mostra o resultado
                valorAtual = resultado.toString();
                valorAnterior = "";
                operador = "";
                expressao = valorAtual;
                tela2.innerHTML = formatarExpressao(expressao);
            }
        } else {
            if (valorAtual === "") return;

            if (operador !== "" && valorAtual !== "") {
                const resultado = calcular();
                valorAnterior = resultado.toString();
                valorAtual = "";
                operador = op;
                expressao = valorAnterior + op;
                tela2.innerHTML = formatarExpressao(expressao);
                tela.innerHTML = "";
            } else {
                valorAnterior = valorAtual;
                valorAtual = "";
                operador = op;
                expressao += op;
                tela2.innerHTML = formatarExpressao(expressao);
                tela.innerHTML = "";
            }
        }
    });
});
