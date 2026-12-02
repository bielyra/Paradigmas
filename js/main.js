import { Biblioteca } from "./modelos/Biblioteca.js";
import { carregarDadosIniciais } from "./dados/dadosIniciais.js";
import { listarCategorias, filtrarLivrosPorCategoria } from "./funcional/consultas.js";
import { gerarRelatorioMultasImperativo, relatoriosSaoEquivalentes } from "./funcional/comparacao.js";
import { formatarDataBrasileira } from "./funcional/formatacao.js";
import {
    renderizarLivros,
    renderizarUsuarios,
    renderizarEmprestimos,
    renderizarFiltroCategorias,
    renderizarSelecoesEmprestimo,
    renderizarRelatorioMultas,
    renderizarEstatisticas,
    renderizarComparacao,
    exibirMensagem,
    limparMensagem,
} from "./interface/renderizacao.js";

const biblioteca = new Biblioteca();
const campoDataReferencia = document.getElementById("data-referencia");
const filtroCategoria = document.getElementById("filtro-categoria");
const formularioEmprestimo = document.getElementById("formulario-emprestimo");
const formularioDevolucao = document.getElementById("formulario-devolucao");

function obterDataDeHoje() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
}

function lerId(valor, descricao) {
    if (valor === undefined || valor === "") {
        throw new Error(`Selecione ${descricao}.`);
    }
    return Number(valor);
}

function atualizarTela() {
    const dataReferencia = campoDataReferencia.value;
    const categoriaSelecionada = filtroCategoria.value;
    const livros = biblioteca.listarLivros();
    const usuarios = biblioteca.listarUsuarios();
    const emprestimos = biblioteca.listarEmprestimos();
    const relatorio = biblioteca.obterRelatorioMultas(dataReferencia);
    const estatisticas = biblioteca.obterEstatisticas(dataReferencia);
    const relatorioImperativo = gerarRelatorioMultasImperativo(emprestimos, dataReferencia);
    const livrosExibidos = categoriaSelecionada === ""
        ? livros
        : filtrarLivrosPorCategoria(livros, categoriaSelecionada);

    renderizarFiltroCategorias(listarCategorias(livros));
    renderizarLivros(livrosExibidos, emprestimos);
    renderizarUsuarios(usuarios);
    renderizarSelecoesEmprestimo(livros, usuarios, emprestimos);
    renderizarEmprestimos(emprestimos, dataReferencia);
    renderizarRelatorioMultas(relatorio);
    renderizarEstatisticas(estatisticas);
    renderizarComparacao(relatorioImperativo, relatorio, relatoriosSaoEquivalentes(relatorioImperativo, relatorio));
}

function executarAcao(acao = () => undefined) {
    try {
        const mensagemSucesso = acao();
        atualizarTela();
        if (mensagemSucesso === undefined) {
            limparMensagem();
        } else {
            exibirMensagem(mensagemSucesso, "sucesso");
        }
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
}

function registrarFormulario(idFormulario, acao) {
    const formulario = document.getElementById(idFormulario);
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const dados = Object.fromEntries(new FormData(formulario));
        executarAcao(() => {
            const mensagemSucesso = acao(dados);
            formulario.reset();
            return mensagemSucesso;
        });
    });
}

function registrarRolagemSuave() {
    for (const link of document.querySelectorAll("nav a[href^='#']")) {
        link.addEventListener("click", aoNavegarParaSecao);
    }
}

function aoCadastrarLivro({ titulo, autor, categoria }) {
    const livro = biblioteca.cadastrarLivro(titulo, autor, categoria);
    return `Livro "${livro.titulo}" cadastrado com id ${livro.id}.`;
}

function aoCadastrarUsuario({ nome, matricula }) {
    const usuario = biblioteca.cadastrarUsuario(nome, matricula);
    return `Usuário ${usuario.nome} cadastrado com id ${usuario.id}.`;
}

function aoRegistrarEmprestimo({ idLivro, idUsuario, dataEmprestimo, dataPrevistaDevolucao }) {
    const emprestimo = biblioteca.registrarEmprestimo(
        lerId(idLivro, "um livro"),
        lerId(idUsuario, "um usuário"),
        dataEmprestimo,
        dataPrevistaDevolucao
    );
    return `Empréstimo ${emprestimo.id} registrado: "${emprestimo.livro.titulo}" para ${emprestimo.usuario.nome}.`;
}

function aoRegistrarDevolucao({ idEmprestimo, dataDevolucao }) {
    const emprestimo = biblioteca.registrarDevolucao(lerId(idEmprestimo, "um empréstimo ativo"), dataDevolucao);
    return `Devolução do empréstimo ${emprestimo.id} registrada em ${formatarDataBrasileira(emprestimo.dataDevolucao)}.`;
}

function aoAlterarDataReferencia() {
    executarAcao();
}

function aoFiltrarCategoria() {
    executarAcao();
}

function aoNavegarParaSecao(evento) {
    evento.preventDefault();
    const secao = document.querySelector(evento.currentTarget.getAttribute("href"));
    secao.scrollIntoView({ behavior: "smooth", block: "start" });
}

function iniciar() {
    const dataDeHoje = obterDataDeHoje();
    carregarDadosIniciais(biblioteca);
    campoDataReferencia.value = dataDeHoje;
    formularioEmprestimo.elements.dataEmprestimo.defaultValue = dataDeHoje;
    formularioDevolucao.elements.dataDevolucao.defaultValue = dataDeHoje;

    registrarFormulario("formulario-livro", aoCadastrarLivro);
    registrarFormulario("formulario-usuario", aoCadastrarUsuario);
    registrarFormulario("formulario-emprestimo", aoRegistrarEmprestimo);
    registrarFormulario("formulario-devolucao", aoRegistrarDevolucao);
    campoDataReferencia.addEventListener("change", aoAlterarDataReferencia);
    filtroCategoria.addEventListener("change", aoFiltrarCategoria);
    registrarRolagemSuave();

    atualizarTela();
}

iniciar();
