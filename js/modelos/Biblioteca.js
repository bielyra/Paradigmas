import { Livro } from "./Livro.js";
import { Usuario } from "./Usuario.js";
import { Emprestimo } from "./Emprestimo.js";
import { exigirData } from "./validacoes.js";
import { livroEstaDisponivel, filtrarLivrosDisponiveis } from "../funcional/consultas.js";
import { gerarRelatorioMultas } from "../funcional/multas.js";
import { gerarEstatisticas } from "../funcional/estatisticas.js";

export class Biblioteca {
    #livros = [];
    #usuarios = [];
    #emprestimos = [];
    #proximoIdLivro = 1;
    #proximoIdUsuario = 1;
    #proximoIdEmprestimo = 1;

    cadastrarLivro(titulo, autor, categoria) {
        const livro = new Livro(this.#proximoIdLivro, titulo, autor, categoria);
        this.#proximoIdLivro += 1;
        this.#livros = [...this.#livros, livro];
        return livro;
    }

    cadastrarUsuario(nome, matricula) {
        const usuario = new Usuario(this.#proximoIdUsuario, nome, matricula);
        if (this.#usuarios.some((cadastrado) => cadastrado.matricula === usuario.matricula)) {
            throw new Error(`Já existe um usuário com a matrícula ${usuario.matricula}.`);
        }
        this.#proximoIdUsuario += 1;
        this.#usuarios = [...this.#usuarios, usuario];
        return usuario;
    }

    registrarEmprestimo(idLivro, idUsuario, dataEmprestimo, dataPrevistaDevolucao) {
        const livro = this.buscarLivroPorId(idLivro);
        const usuario = this.buscarUsuarioPorId(idUsuario);
        if (!livroEstaDisponivel(livro, this.#emprestimos)) {
            throw new Error(`O livro "${livro.titulo}" já está emprestado.`);
        }
        const emprestimo = new Emprestimo(this.#proximoIdEmprestimo, livro, usuario, dataEmprestimo, dataPrevistaDevolucao);
        this.#proximoIdEmprestimo += 1;
        this.#emprestimos = [...this.#emprestimos, emprestimo];
        return emprestimo;
    }

    registrarDevolucao(idEmprestimo, dataDevolucao) {
        const emprestimoDevolvido = this.buscarEmprestimoPorId(idEmprestimo).comDevolucao(dataDevolucao);
        this.#emprestimos = this.#emprestimos.map((registrado) =>
            registrado.id === idEmprestimo ? emprestimoDevolvido : registrado
        );
        return emprestimoDevolvido;
    }

    buscarLivroPorId(id) {
        return this.#buscarPorId(this.#livros, id, `Livro ${id} não encontrado.`);
    }

    buscarUsuarioPorId(id) {
        return this.#buscarPorId(this.#usuarios, id, `Usuário ${id} não encontrado.`);
    }

    buscarEmprestimoPorId(id) {
        return this.#buscarPorId(this.#emprestimos, id, `Empréstimo ${id} não encontrado.`);
    }

    listarLivros() {
        return Object.freeze([...this.#livros]);
    }

    listarUsuarios() {
        return Object.freeze([...this.#usuarios]);
    }

    listarEmprestimos() {
        return Object.freeze([...this.#emprestimos]);
    }

    listarLivrosDisponiveis() {
        return filtrarLivrosDisponiveis(this.#livros, this.#emprestimos);
    }

    obterRelatorioMultas(dataReferencia) {
        exigirData(dataReferencia, "data de referência");
        return gerarRelatorioMultas(this.listarEmprestimos(), dataReferencia);
    }

    obterEstatisticas(dataReferencia) {
        exigirData(dataReferencia, "data de referência");
        return gerarEstatisticas(this.listarLivros(), this.listarUsuarios(), this.listarEmprestimos(), dataReferencia);
    }

    #buscarPorId(colecao, id, mensagemErro) {
        const encontrado = colecao.find((item) => item.id === id);
        if (encontrado === undefined) {
            throw new Error(mensagemErro);
        }
        return encontrado;
    }
}
