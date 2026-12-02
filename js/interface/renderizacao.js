import { formatarDataBrasileira, formatarMoeda } from "../funcional/formatacao.js";
import { livroEstaDisponivel, estaAtrasado, filtrarEmprestimosAtivos } from "../funcional/consultas.js";
import { calcularDiasAtraso } from "../funcional/multas.js";

function descreverDias(quantidade) {
    return quantidade === 1 ? "1 dia" : `${quantidade} dias`;
}

function descreverSituacaoEmprestimo(emprestimo, dataReferencia) {
    if (!emprestimo.estaAtivo()) {
        return "Devolvido";
    }
    if (estaAtrasado(emprestimo, dataReferencia)) {
        return `Atrasado (${descreverDias(calcularDiasAtraso(emprestimo, dataReferencia))})`;
    }
    return "No prazo";
}

function listarIdsDoRelatorio(relatorio) {
    return relatorio.itens.length === 0
        ? "nenhum"
        : relatorio.itens.map((item) => item.idEmprestimo).join(", ");
}

function criarLinha(valores) {
    const linha = document.createElement("tr");
    for (const valor of valores) {
        const celula = document.createElement("td");
        celula.textContent = String(valor);
        linha.append(celula);
    }
    return linha;
}

function criarLinhaVazia(texto, quantidadeColunas) {
    const linha = document.createElement("tr");
    const celula = document.createElement("td");
    celula.colSpan = quantidadeColunas;
    celula.textContent = texto;
    linha.append(celula);
    return linha;
}

function preencherTabela(idCorpo, linhas, textoVazio) {
    const corpo = document.getElementById(idCorpo);
    corpo.replaceChildren();
    if (linhas.length === 0) {
        const quantidadeColunas = corpo.parentElement.tHead.rows[0].cells.length;
        corpo.append(criarLinhaVazia(textoVazio, quantidadeColunas));
        return;
    }
    for (const valores of linhas) {
        corpo.append(criarLinha(valores));
    }
}

function preencherSelecao(idSelecao, opcoes, textoVazio) {
    const selecao = document.getElementById(idSelecao);
    const valorAnterior = selecao.value;
    selecao.replaceChildren();
    if (opcoes.length === 0) {
        const opcaoVazia = document.createElement("option");
        opcaoVazia.value = "";
        opcaoVazia.textContent = textoVazio;
        selecao.append(opcaoVazia);
        return;
    }
    for (const { valor, texto } of opcoes) {
        const opcao = document.createElement("option");
        opcao.value = String(valor);
        opcao.textContent = texto;
        selecao.append(opcao);
    }
    if (opcoes.some((opcao) => String(opcao.valor) === valorAnterior)) {
        selecao.value = valorAnterior;
    }
}

export function renderizarLivros(livros, emprestimos) {
    preencherTabela("tabela-livros", livros.map((livro) => [
        livro.id,
        livro.titulo,
        livro.autor,
        livro.categoria,
        livroEstaDisponivel(livro, emprestimos) ? "Disponível" : "Emprestado",
    ]), "Nenhum livro encontrado.");
}

export function renderizarUsuarios(usuarios) {
    preencherTabela("tabela-usuarios", usuarios.map((usuario) => [
        usuario.id,
        usuario.nome,
        usuario.matricula,
    ]), "Nenhum usuário cadastrado.");
}

export function renderizarEmprestimos(emprestimos, dataReferencia) {
    preencherTabela("tabela-emprestimos", emprestimos.map((emprestimo) => [
        emprestimo.id,
        emprestimo.livro.titulo,
        emprestimo.usuario.nome,
        formatarDataBrasileira(emprestimo.dataEmprestimo),
        formatarDataBrasileira(emprestimo.dataPrevistaDevolucao),
        emprestimo.dataDevolucao === null ? "-" : formatarDataBrasileira(emprestimo.dataDevolucao),
        descreverSituacaoEmprestimo(emprestimo, dataReferencia),
    ]), "Nenhum empréstimo registrado.");
}

export function renderizarFiltroCategorias(categorias) {
    preencherSelecao("filtro-categoria", [
        { valor: "", texto: "Todas" },
        ...categorias.map((categoria) => ({ valor: categoria, texto: categoria })),
    ], "Todas");
}

export function renderizarSelecoesEmprestimo(livros, usuarios, emprestimos) {
    preencherSelecao("selecao-livro", livros.map((livro) => ({
        valor: livro.id,
        texto: livroEstaDisponivel(livro, emprestimos) ? livro.titulo : `${livro.titulo} (emprestado)`,
    })), "Nenhum livro cadastrado");
    preencherSelecao("selecao-usuario", usuarios.map((usuario) => ({
        valor: usuario.id,
        texto: `${usuario.nome} (${usuario.matricula})`,
    })), "Nenhum usuário cadastrado");
    preencherSelecao("selecao-emprestimo-ativo", filtrarEmprestimosAtivos(emprestimos).map((emprestimo) => ({
        valor: emprestimo.id,
        texto: `${emprestimo.id} - ${emprestimo.livro.titulo} - ${emprestimo.usuario.nome}`,
    })), "Nenhum empréstimo ativo");
}

export function renderizarRelatorioMultas(relatorio) {
    document.getElementById("relatorio-data-referencia").textContent =
        `Data de referência: ${formatarDataBrasileira(relatorio.dataReferencia)}`;
    preencherTabela("tabela-relatorio", relatorio.itens.map((item) => [
        item.idEmprestimo,
        item.tituloLivro,
        item.nomeUsuario,
        formatarDataBrasileira(item.dataPrevistaDevolucao),
        item.diasAtraso,
        formatarMoeda(item.valorMulta),
    ]), "Nenhum empréstimo ativo em atraso.");
    document.getElementById("relatorio-total").textContent = formatarMoeda(relatorio.total);
}

export function renderizarEstatisticas(estatisticas) {
    preencherTabela("tabela-resumo-estatisticas", [
        ["Empréstimos ativos", estatisticas.emprestimosAtivos],
        ["Empréstimos ativos em atraso", estatisticas.emprestimosAtrasados],
        ["Valor total das multas", formatarMoeda(estatisticas.valorTotalMultas)],
    ], "Sem dados.");
    preencherTabela("tabela-livros-por-categoria", Object.entries(estatisticas.livrosPorCategoria), "Nenhum livro cadastrado.");
    preencherTabela("tabela-emprestimos-por-usuario", estatisticas.emprestimosPorUsuario.map((linha) => [
        linha.nome,
        linha.matricula,
        linha.quantidade,
    ]), "Nenhum usuário cadastrado.");
}

export function renderizarComparacao(relatorioImperativo, relatorioFuncional, equivalentes) {
    preencherTabela("tabela-comparacao", [
        ["Função", "gerarRelatorioMultasImperativo", "gerarRelatorioMultas"],
        ["Técnica", "for, if, push e total +=", "filter, map e reduce"],
        ["Empréstimos no relatório", listarIdsDoRelatorio(relatorioImperativo), listarIdsDoRelatorio(relatorioFuncional)],
        ["Total", formatarMoeda(relatorioImperativo.total), formatarMoeda(relatorioFuncional.total)],
    ], "Sem dados.");
    document.getElementById("resultado-comparacao").textContent =
        `Resultados equivalentes: ${equivalentes ? "Sim" : "Não"}`;
}

export function exibirMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");
    const prefixo = tipo === "erro" ? "Erro" : "Sucesso";
    mensagem.textContent = `${prefixo}: ${texto}`;
    mensagem.dataset.tipo = tipo;
}

export function limparMensagem() {
    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = "";
    delete mensagem.dataset.tipo;
}
