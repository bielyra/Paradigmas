import { exigirTexto } from "./validacoes.js";

export class Usuario {
    #id;
    #nome;
    #matricula;

    constructor(id, nome, matricula) {
        this.#id = id;
        this.#nome = exigirTexto(nome, "nome");
        this.#matricula = exigirTexto(matricula, "matrícula");
        Object.freeze(this);
    }

    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get matricula() {
        return this.#matricula;
    }
}
