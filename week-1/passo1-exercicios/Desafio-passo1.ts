export { }


let alunos: string[] = ["Victor", "Gabriel", "Lucas", "Marcos"]
let notas: number[] = [10, 9.5, 2, 5]

let nota_final: [string, number][] = []

for (let i = 0; i < 4; i++) {
    const notaDoAluno = notas[i];
    const nomeDoAluno = alunos[i];

    if (notaDoAluno !== undefined && nomeDoAluno !== undefined) {


        if (notaDoAluno < 6) {
            nota_final.push([nomeDoAluno, notaDoAluno])
            console.log(nomeDoAluno, "reprovado com nota:", notaDoAluno)
        } else {
            nota_final.push([nomeDoAluno, notaDoAluno])
            console.log(nomeDoAluno, "aprovado com nota:", notaDoAluno)
        }

    }
}
