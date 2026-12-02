import { exigirTexto } from "./validacoes.js";

export class Livro {
    #id;
    #titulo;
    #autor;
    #categoria;

    constructor(id, titulo, autor, categoria) {
        this.#id = id;
        this.#titulo = exigirTexto(titulo, "título");
        this.#autor = exigirTexto(autor, "autor");
        this.#categoria = exigirTexto(categoria, "categoria");
        Object.freeze(this);
    }

    get id() {
        return this.#id;
    }

    get titulo() {
        return this.#titulo;
    }

    get autor() {
        return this.#autor;
    }

    get categoria() {
        return this.#categoria;
    }
}
