import { diferencaEmDias } from "./datas.js";
import { estaAtrasado, filtrarEmprestimosAtrasados } from "./consultas.js";

export const MULTA_DIARIA = 2;

export function calcularDiasAtraso(emprestimo, dataReferencia) {
    if (!estaAtrasado(emprestimo, dataReferencia)) {
        return 0;
    }
    return diferencaEmDias(emprestimo.dataPrevistaDevolucao, dataReferencia);
}

export function calcularMulta(diasAtraso, valorDiario) {
    return diasAtraso > 0 ? diasAtraso * valorDiario : 0;
}

export function criarItemRelatorio(emprestimo, dataReferencia) {
    const diasAtraso = calcularDiasAtraso(emprestimo, dataReferencia);
    return Object.freeze({
        idEmprestimo: emprestimo.id,
        tituloLivro: emprestimo.livro.titulo,
        nomeUsuario: emprestimo.usuario.nome,
        dataPrevistaDevolucao: emprestimo.dataPrevistaDevolucao,
        diasAtraso,
        valorMulta: calcularMulta(diasAtraso, MULTA_DIARIA),
    });
}

export function somarMultas(itens) {
    return itens.reduce((total, item) => total + item.valorMulta, 0);
}

export function gerarRelatorioMultas(emprestimos, dataReferencia) {
    const itens = Object.freeze(
        filtrarEmprestimosAtrasados(emprestimos, dataReferencia)
            .map((emprestimo) => criarItemRelatorio(emprestimo, dataReferencia))
    );
    return Object.freeze({
        dataReferencia,
        itens,
        total: somarMultas(itens),
    });
}
