const MILISSEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;
const FORMATO_DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

export function ehDataValida(dataIso) {
    if (typeof dataIso !== "string" || !FORMATO_DATA_ISO.test(dataIso)) {
        return false;
    }
    const milissegundos = Date.parse(dataIso);
    return !Number.isNaN(milissegundos)
        && new Date(milissegundos).toISOString().slice(0, 10) === dataIso;
}

export function converterParaDias(dataIso) {
    return Date.parse(dataIso) / MILISSEGUNDOS_POR_DIA;
}

export function diferencaEmDias(dataInicial, dataFinal) {
    return converterParaDias(dataFinal) - converterParaDias(dataInicial);
}
