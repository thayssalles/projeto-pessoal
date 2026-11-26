
let meta = 2000
let agua = 0

let historico = []
let usuario = {
    nome: "Thays",
    metaDiaria: 2000
}

console.log("Lembrete de beber água")
console.log("Sua meta é beber " + meta + " ml por dia")

function beberAgua(valor) {
    agua = agua + valor

    historico.push(valor)

    console.log("Você bebeu " + valor + " ml")
    console.log("Você já bebeu " + agua + " ml")
}

function verAgua() {
    console.log("Quantidade de água bebida: " + agua + " ml")

    if (agua >= meta) {
        console.log("Parabéns! Você bateu sua meta!")
    } else {
        console.log("Você ainda precisa beber mais água")
        console.log("Faltam " + (meta - agua) + " ml")
    }
}

function mostrarHistorico() {
    console.log("Histórico de água bebida")

    for (let i = 0; i < historico.length; i++) {
        console.log(historico[i] + " ml")
    }
}

function verificarMeta() {
    let resposta = ""

    if (agua >= meta) {
        resposta = "Meta atingida"
    } else {
        resposta = "Meta não atingida"
    }

    return resposta
}

let opcao = 1

while (opcao !== 4) {
    console.log(" ")
    console.log("CONTROLE DE ÁGUA")
    console.log("1 - Beber água")
    console.log("2 - Ver quantidade de água")
    console.log("3 - Ver histórico")
    console.log("4 - Sair")

    switch (opcao) {
        case 1:
            beberAgua(500)
            break

        case 2:
            verAgua()
            break

        case 3:
            mostrarHistorico()
            break

        case 4:
            console.log("Saindo do controle de água")
            break

        default:
            console.log("Opção inválida")
    }

    opcao = opcao + 1
}

console.log("Resultado: " + verificarMeta())
console.log("Nome do usuário: " + usuario.nome)
console.log("Meta diária: " + usuario.metaDiaria + " ml")
