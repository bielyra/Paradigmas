import { diferencaEmDias } from "./datas.js";
import { MULTA_DIARIA } from "./multas.js";

export function gerarRelatorioMultasImperativo(emprestimos, dataReferencia) {
    const itens = [];
    let total = 0;

    for (let indice = 0; indice < emprestimos.length; indice += 1) {
        const emprestimo = emprestimos[indice];
        const diasAtraso = diferencaEmDias(emprestimo.dataPrevistaDevolucao, dataReferencia);

        if (emprestimo.estaAtivo() && diasAtraso > 0) {
            const valorMulta = diasAtraso * MULTA_DIARIA;
            itens.push({
                idEmprestimo: emprestimo.id,
                tituloLivro: emprestimo.livro.titulo,
                nomeUsuario: emprestimo.usuario.nome,
                dataPrevistaDevolucao: emprestimo.dataPrevistaDevolucao,
                diasAtraso,
                valorMulta,
            });
            total += valorMulta;
        }
    }

    return { dataReferencia, itens, total };
}

function itensSaoIguais(itemA, itemB) {
    const campos = Object.keys(itemA);
    return campos.length === Object.keys(itemB).length
        && campos.every((campo) => itemA[campo] === itemB[campo]);
}

export function relatoriosSaoEquivalentes(relatorioA, relatorioB) {
    return relatorioA.dataReferencia === relatorioB.dataReferencia
        && relatorioA.total === relatorioB.total
        && relatorioA.itens.length === relatorioB.itens.length
        && relatorioA.itens.every((itemA, indice) => itensSaoIguais(itemA, relatorioB.itens[indice]));
}
