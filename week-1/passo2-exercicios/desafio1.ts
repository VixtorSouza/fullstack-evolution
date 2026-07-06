interface ItemCarrinho {
    nome: string;
    preco: number;
}

interface Carrinho {
    nomeCliente: string;
    produtos: [string[], number[]];
}



let mouse: ItemCarrinho = {
    nome: "HyperX",
    preco: 200
}

let pessoa1: Carrinho = {
    nomeCliente: "Victor",
    produtos: [mouse.nome, mouse.preco]
}

function CalcularTotal(itemsCarrinho: number) {
    for (let i = 0; i < pessoa1.produtos.length; i++) {
        let soma = 0
        soma = + itemsCarrinho[i]
        return soma 
    }

}

