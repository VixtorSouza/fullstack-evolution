interface Produto {
    nome: string;
    preco: number;
    categoria?: string // campo opcional
}

interface Cadastro {
    Nome: string;
    CPF: number;
    DataNascimento?: number;
}

let sabonete1: Produto = {
    nome: "Dolve",
    preco: 2
}

// Descreve como um dado deve ser daquela forma 

let user1: Cadastro = {
    Nome: "Victor",
    CPF: 123345
}