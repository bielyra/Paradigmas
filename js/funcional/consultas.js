import { diferencaEmDias } from "./datas.js";

export function filtrarLivrosPorCategoria(livros, categoria) {
    return Object.freeze(livros.filter((livro) => livro.categoria === categoria));
}

export function listarCategorias(livros) {
    const categoriasUnicas = [...new Set(livros.map((livro) => livro.categoria))];
    return Object.freeze(categoriasUnicas.toSorted((categoriaA, categoriaB) => categoriaA.localeCompare(categoriaB, "pt-BR")));
}

export function livroEstaDisponivel(livro, emprestimos) {
    return !emprestimos.some((emprestimo) => emprestimo.livro.id === livro.id && emprestimo.estaAtivo());
}

export function filtrarLivrosDisponiveis(livros, emprestimos) {
    return Object.freeze(livros.filter((livro) => livroEstaDisponivel(livro, emprestimos)));
}

export function filtrarEmprestimosAtivos(emprestimos) {
    return Object.freeze(emprestimos.filter((emprestimo) => emprestimo.estaAtivo()));
}

export function estaAtrasado(emprestimo, dataReferencia) {
    return emprestimo.estaAtivo()
        && diferencaEmDias(emprestimo.dataPrevistaDevolucao, dataReferencia) > 0;
}

export function filtrarEmprestimosAtrasados(emprestimos, dataReferencia) {
    return Object.freeze(emprestimos.filter((emprestimo) => estaAtrasado(emprestimo, dataReferencia)));
}
