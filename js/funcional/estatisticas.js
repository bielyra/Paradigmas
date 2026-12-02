import { filtrarEmprestimosAtrasados } from "./consultas.js";
import { gerarRelatorioMultas } from "./multas.js";

export function contarLivrosPorCategoria(livros) {
    return Object.freeze(livros.reduce(
        (contagem, livro) => ({ ...contagem, [livro.categoria]: (contagem[livro.categoria] ?? 0) + 1 }),
        {}
    ));
}

export function contarEmprestimosPorUsuario(usuarios, emprestimos) {
    return Object.freeze(usuarios.map((usuario) => Object.freeze({
        nome: usuario.nome,
        matricula: usuario.matricula,
        quantidade: emprestimos.filter((emprestimo) => emprestimo.usuario.id === usuario.id).length,
    })));
}

export function contarEmprestimosAtivos(emprestimos) {
    return emprestimos.reduce((total, emprestimo) => (emprestimo.estaAtivo() ? total + 1 : total), 0);
}

export function contarEmprestimosAtrasados(emprestimos, dataReferencia) {
    return filtrarEmprestimosAtrasados(emprestimos, dataReferencia).length;
}

export function calcularValorTotalMultas(emprestimos, dataReferencia) {
    return gerarRelatorioMultas(emprestimos, dataReferencia).total;
}

export function gerarEstatisticas(livros, usuarios, emprestimos, dataReferencia) {
    return Object.freeze({
        dataReferencia,
        livrosPorCategoria: contarLivrosPorCategoria(livros),
        emprestimosPorUsuario: contarEmprestimosPorUsuario(usuarios, emprestimos),
        emprestimosAtivos: contarEmprestimosAtivos(emprestimos),
        emprestimosAtrasados: contarEmprestimosAtrasados(emprestimos, dataReferencia),
        valorTotalMultas: calcularValorTotalMultas(emprestimos, dataReferencia),
    });
}
