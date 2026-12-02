function congelarRegistros(registros) {
    return Object.freeze(registros.map((registro) => Object.freeze(registro)));
}

const LIVROS_INICIAIS = congelarRegistros([
    { titulo: "Clean Code", autor: "Robert C. Martin", categoria: "Programação" },
    { titulo: "Estruturas de Dados e Algoritmos com JavaScript", autor: "Loiane Groner", categoria: "Programação" },
    { titulo: "Entendendo Algoritmos", autor: "Aditya Bhargava", categoria: "Programação" },
    { titulo: "Cálculo - Volume 1", autor: "James Stewart", categoria: "Matemática" },
    { titulo: "Álgebra Linear e suas Aplicações", autor: "Gilbert Strang", categoria: "Matemática" },
    { titulo: "Dom Casmurro", autor: "Machado de Assis", categoria: "Literatura" },
    { titulo: "Vidas Secas", autor: "Graciliano Ramos", categoria: "Literatura" },
    { titulo: "Sapiens: Uma Breve História da Humanidade", autor: "Yuval Noah Harari", categoria: "História" },
]);

const USUARIOS_INICIAIS = congelarRegistros([
    { nome: "Ana Souza", matricula: "2026001" },
    { nome: "Bruno Lima", matricula: "2026002" },
    { nome: "Carla Mendes", matricula: "2026003" },
    { nome: "Diego Rocha", matricula: "2026004" },
]);

const EMPRESTIMOS_INICIAIS = congelarRegistros([
    {
        tituloLivro: "Clean Code",
        matriculaUsuario: "2026001",
        dataEmprestimo: "2026-10-01",
        dataPrevistaDevolucao: "2026-10-15",
        dataDevolucao: "2026-10-14",
    },
    {
        tituloLivro: "Dom Casmurro",
        matriculaUsuario: "2026002",
        dataEmprestimo: "2026-10-05",
        dataPrevistaDevolucao: "2026-10-20",
        dataDevolucao: "2026-10-28",
    },
    {
        tituloLivro: "Clean Code",
        matriculaUsuario: "2026003",
        dataEmprestimo: "2026-11-03",
        dataPrevistaDevolucao: "2026-11-17",
        dataDevolucao: null,
    },
    {
        tituloLivro: "Cálculo - Volume 1",
        matriculaUsuario: "2026001",
        dataEmprestimo: "2026-11-10",
        dataPrevistaDevolucao: "2026-11-24",
        dataDevolucao: null,
    },
    {
        tituloLivro: "Entendendo Algoritmos",
        matriculaUsuario: "2026002",
        dataEmprestimo: "2026-11-28",
        dataPrevistaDevolucao: "2027-03-01",
        dataDevolucao: null,
    },
    {
        tituloLivro: "Sapiens: Uma Breve História da Humanidade",
        matriculaUsuario: "2026001",
        dataEmprestimo: "2026-12-01",
        dataPrevistaDevolucao: "2027-03-01",
        dataDevolucao: null,
    },
]);

export function carregarDadosIniciais(biblioteca) {
    for (const { titulo, autor, categoria } of LIVROS_INICIAIS) {
        biblioteca.cadastrarLivro(titulo, autor, categoria);
    }
    for (const { nome, matricula } of USUARIOS_INICIAIS) {
        biblioteca.cadastrarUsuario(nome, matricula);
    }
    for (const dados of EMPRESTIMOS_INICIAIS) {
        const livro = biblioteca.listarLivros().find((cadastrado) => cadastrado.titulo === dados.tituloLivro);
        const usuario = biblioteca.listarUsuarios().find((cadastrado) => cadastrado.matricula === dados.matriculaUsuario);
        const emprestimo = biblioteca.registrarEmprestimo(
            livro.id,
            usuario.id,
            dados.dataEmprestimo,
            dados.dataPrevistaDevolucao
        );
        if (dados.dataDevolucao !== null) {
            biblioteca.registrarDevolucao(emprestimo.id, dados.dataDevolucao);
        }
    }
}
