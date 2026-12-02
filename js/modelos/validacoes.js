import { ehDataValida } from "../funcional/datas.js";

export function exigirTexto(valor, nomeCampo) {
    if (typeof valor !== "string" || valor.trim() === "") {
        throw new Error(`O campo ${nomeCampo} é obrigatório.`);
    }
    return valor.trim();
}

export function exigirData(valor, nomeCampo) {
    if (!ehDataValida(valor)) {
        throw new Error(`A ${nomeCampo} é inválida.`);
    }
    return valor;
}
