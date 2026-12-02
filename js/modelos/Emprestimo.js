import { diferencaEmDias } from "../funcional/datas.js";
import { exigirData } from "./validacoes.js";
import { Livro } from "./Livro.js";
import { Usuario } from "./Usuario.js";

export class Emprestimo {
    #id;
    #livro;
    #usuario;
    #dataEmprestimo;
    #dataPrevistaDevolucao;
    #dataDevolucao;

    constructor(id, livro, usuario, dataEmprestimo, dataPrevistaDevolucao, dataDevolucao = null) {
        if (!(livro instanceof Livro)) {
            throw new Error("O empréstimo precisa de um livro.");
        }
        if (!(usuario instanceof Usuario)) {
            throw new Error("O empréstimo precisa de um usuário.");
        }
        exigirData(dataEmprestimo, "data do empréstimo");
        exigirData(dataPrevistaDevolucao, "data prevista de devolução");
        if (diferencaEmDias(dataEmprestimo, dataPrevistaDevolucao) < 0) {
            throw new Error("A data prevista de devolução não pode ser anterior à data do empréstimo.");
        }
        if (dataDevolucao !== null) {
            exigirData(dataDevolucao, "data de devolução");
            if (diferencaEmDias(dataEmprestimo, dataDevolucao) < 0) {
                throw new Error("A data de devolução não pode ser anterior à data do empréstimo.");
            }
        }

        this.#id = id;
        this.#livro = livro;
        this.#usuario = usuario;
        this.#dataEmprestimo = dataEmprestimo;
        this.#dataPrevistaDevolucao = dataPrevistaDevolucao;
        this.#dataDevolucao = dataDevolucao;
        Object.freeze(this);
    }

    get id() {
        return this.#id;
    }

    get livro() {
        return this.#livro;
    }

    get usuario() {
        return this.#usuario;
    }

    get dataEmprestimo() {
        return this.#dataEmprestimo;
    }

    get dataPrevistaDevolucao() {
        return this.#dataPrevistaDevolucao;
    }

    get dataDevolucao() {
        return this.#dataDevolucao;
    }

    estaAtivo() {
        return this.#dataDevolucao === null;
    }

    comDevolucao(dataDevolucao) {
        if (!this.estaAtivo()) {
            throw new Error("Este empréstimo já foi devolvido.");
        }
        return new Emprestimo(
            this.#id,
            this.#livro,
            this.#usuario,
            this.#dataEmprestimo,
            this.#dataPrevistaDevolucao,
            dataDevolucao
        );
    }
}
