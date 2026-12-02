# Paradigmas
Repositório da Cadeira de Paradigmas de Linguagens de Programação - 2026.2

- **Aluno:** Gabriel Ouriques Rafael Lyra
- **RGM:** 31913296

## Sistema de Gerenciamento de Biblioteca

Sistema web para cadastrar livros e usuários, registrar empréstimos e devoluções, calcular multas por atraso e exibir estatísticas. As entidades do domínio são modeladas com orientação a objetos, e as consultas, os cálculos e as agregações são feitos por funções puras.

## Linguagem e tecnologias

- JavaScript (ES2022, módulos ES), HTML e CSS
- Sem frameworks, bibliotecas ou dependências externas
- Dados mantidos em memória, sem banco de dados

## Como executar

1. Clonar o repositório: `git clone https://github.com/bielyra/Paradigmas.git`
2. Abrir a pasta do projeto no VS Code.
3. Instalar a extensão **Live Server** (Ritwick Dey).
4. Clicar com o botão direito em `index.html` e escolher **Open with Live Server**.
5. A página abre em `http://127.0.0.1:5500`, já com dados de exemplo e com a data de referência igual à data de hoje.

O navegador só carrega módulos ES (`import`/`export`) por HTTP, por isso a página deve ser aberta pelo Live Server, e não com dois cliques no arquivo.

## Funcionalidades

| Seção da página | O que permite fazer |
|---|---|
| Cabeçalho | Escolher a **data de referência** usada nos atrasos, nas multas, nas estatísticas e na comparação. Ao mudar a data, tudo é recalculado. |
| Livros | Cadastrar livro (título, autor e categoria); listar o acervo com a situação "Disponível" ou "Emprestado"; filtrar por categoria |
| Usuários | Cadastrar usuário (nome e matrícula, que não pode se repetir); listar usuários |
| Empréstimos | Registrar empréstimo (livro, usuário, data do empréstimo e data prevista de devolução); registrar devolução (empréstimo ativo e data); listar empréstimos com a situação "No prazo", "Atrasado (n dias)" ou "Devolvido" |
| Relatório de multas | Empréstimos ativos e atrasados na data de referência, com os dias de atraso, a multa de cada um e o total |
| Estatísticas | Livros por categoria, empréstimos por usuário, empréstimos ativos, empréstimos ativos em atraso e valor total das multas |
| Comparação de paradigmas | Relatório de multas gerado nas versões imperativa e funcional, com a verificação de que os resultados são equivalentes |

Cada ação mostra uma mensagem no topo da página: "Sucesso: ..." quando dá certo, ou "Erro: ..." com o motivo quando alguma regra é violada (campo vazio, matrícula repetida, livro já emprestado, datas fora de ordem).

### Dados iniciais

A página abre com 8 livros em 4 categorias, 4 usuários e 6 empréstimos. Eles são cadastrados pelos próprios métodos da `Biblioteca` e passam pelas mesmas validações de um cadastro feito na tela. As datas são fixas, para que a demonstração seja previsível.

| Empréstimo | Livro | Usuário | Data do empréstimo | Prevista | Devolução | Papel na demonstração |
|---|---|---|---|---|---|---|
| 1 | Clean Code | Ana Souza | 01/10/2026 | 15/10/2026 | 14/10/2026 | Devolvido no prazo |
| 2 | Dom Casmurro | Bruno Lima | 05/10/2026 | 20/10/2026 | 28/10/2026 | Devolvido com atraso; não entra no relatório |
| 3 | Clean Code | Carla Mendes | 03/11/2026 | 17/11/2026 | - | Ativo; mesmo livro do empréstimo 1, emprestado de novo depois da devolução |
| 4 | Cálculo - Volume 1 | Ana Souza | 10/11/2026 | 24/11/2026 | - | Ativo |
| 5 | Entendendo Algoritmos | Bruno Lima | 28/11/2026 | 01/03/2027 | - | Ativo |
| 6 | Sapiens: Uma Breve História da Humanidade | Ana Souza | 01/12/2026 | 01/03/2027 | - | Ativo |

Diego Rocha não tem empréstimos e aparece com 0 nas estatísticas.

Valores esperados com esses dados:

| Data de referência | Empréstimos atrasados | Dias de atraso | Total de multas |
|---|---|---|---|
| 25/11/2026 | 3 e 4 | 8 e 1 | R$ 18,00 |
| 02/12/2026 | 3 e 4 | 15 e 8 | R$ 46,00 |
| 02/03/2027 | 3, 4, 5 e 6 | 105, 98, 1 e 1 | R$ 410,00 |

## Estrutura de pastas

```
Paradigmas/
├── index.html                  página única
├── README.md
├── css/
│   └── estilos.css
└── js/
    ├── main.js                 início do programa e eventos da página
    ├── dados/
    │   └── dadosIniciais.js    dados de exemplo
    ├── modelos/                classes
    │   ├── validacoes.js
    │   ├── Livro.js
    │   ├── Usuario.js
    │   ├── Emprestimo.js
    │   └── Biblioteca.js
    ├── funcional/              funções puras
    │   ├── datas.js
    │   ├── formatacao.js
    │   ├── consultas.js
    │   ├── multas.js
    │   ├── estatisticas.js
    │   └── comparacao.js
    └── interface/
        └── renderizacao.js     escrita na página
```

| Camada | Arquivos | Característica |
|---|---|---|
| Entidades | `Livro`, `Usuario`, `Emprestimo` | Imutáveis: atributos privados, somente getters e `Object.freeze` |
| Núcleo puro | `js/funcional/` | Recebe dados e devolve dados novos. Não lê a página, o relógio nem o estado da `Biblioteca`, e não altera os argumentos. |
| Camada impura | `Biblioteca`, `js/interface/`, `js/dados/`, `main.js` | Guarda o estado, gera ids, lê o relógio e os formulários e escreve na página |

Fluxo geral: evento na página → `main.js` lê a entrada → `Biblioteca` altera ou fornece o estado → funções puras calculam → `renderizacao.js` escreve o resultado na página.

## Modelagem orientada a objetos

| Classe | Atributos (privados) | Métodos | Responsabilidade |
|---|---|---|---|
| `Livro` | `#id`, `#titulo`, `#autor`, `#categoria` | getters | Representar um exemplar do acervo |
| `Usuario` | `#id`, `#nome`, `#matricula` | getters | Representar quem pega livros emprestados |
| `Emprestimo` | `#id`, `#livro`, `#usuario`, `#dataEmprestimo`, `#dataPrevistaDevolucao`, `#dataDevolucao` | getters, `estaAtivo()`, `comDevolucao(dataDevolucao)` | Ligar um livro a um usuário por um período, garantir que as datas estejam em ordem e gerar a versão devolvida de si mesmo |
| `Biblioteca` | `#livros`, `#usuarios`, `#emprestimos`, `#proximoIdLivro`, `#proximoIdUsuario`, `#proximoIdEmprestimo` | `cadastrarLivro`, `cadastrarUsuario`, `registrarEmprestimo`, `registrarDevolucao`, `buscarLivroPorId`, `buscarUsuarioPorId`, `buscarEmprestimoPorId`, `listarLivros`, `listarUsuarios`, `listarEmprestimos`, `obterRelatorioMultas`, `obterEstatisticas` | Guardar o estado do sistema, gerar ids, aplicar as regras de cadastro e de empréstimo e entregar os dados às funções puras |

Relacionamentos:

```
Biblioteca 1 ◆──── 0..* Livro
Biblioteca 1 ◆──── 0..* Usuario
Biblioteca 1 ◆──── 0..* Emprestimo
Emprestimo 0..* ────▶ 1 Livro
Emprestimo 0..* ────▶ 1 Usuario
```

- A `Biblioteca` cria e mantém todos os livros, usuários e empréstimos (composição).
- Cada `Emprestimo` aponta para exatamente um `Livro` e um `Usuario`. Um mesmo livro ou usuário pode aparecer em vários empréstimos ao longo do tempo.
- Um livro tem no máximo um empréstimo ativo por vez.

Encapsulamento:

- Todos os atributos são privados (`#`) e só podem ser lidos por getters. Não há setters.
- Os construtores validam os dados com as funções de `js/modelos/validacoes.js` e lançam um erro com a mensagem que aparece na página. Um objeto inválido não chega a ser criado.
- A `Biblioteca` não entrega suas listas internas: `listarLivros()`, `listarUsuarios()` e `listarEmprestimos()` devolvem cópias congeladas.
- A busca por id fica em um único método privado, `#buscarPorId`, usado pelos três métodos `buscar...PorId`.

## Regras de negócio

| Regra | Onde é garantida |
|---|---|
| 1. Um usuário pode ter vários empréstimos; cada empréstimo tem um único livro e um único usuário | O construtor de `Emprestimo` recebe exatamente um `Livro` e um `Usuario`; a `Biblioteca` não limita a quantidade de empréstimos por usuário |
| 2. Um livro não pode estar emprestado para mais de um usuário ao mesmo tempo | `Biblioteca.registrarEmprestimo` consulta `livroEstaDisponivel` e lança erro se o livro tiver empréstimo ativo |
| 3. Cada livro é um exemplar único | Cada `Livro` tem id próprio e não existe campo de quantidade |
| 4. A devolução registra a data e libera o livro | `registrarDevolucao` usa `comDevolucao`. Como a disponibilidade é calculada a partir dos empréstimos ativos, o livro volta a ficar disponível sem que o `Livro` seja alterado. |
| 5. Atrasado é o empréstimo ativo cuja data prevista foi ultrapassada | `estaAtrasado` |
| 6. Multa de R$ 2,00 por dia de atraso; sem atraso, sem multa | `MULTA_DIARIA` e `calcularMulta` |
| 7. O relatório considera só empréstimos ativos e atrasados, a partir de uma data de referência informada | `gerarRelatorioMultas(emprestimos, dataReferencia)` |
| 8. Sem reservas, sem múltiplos exemplares e sem multa para empréstimos devolvidos | Não implementados. Os devolvidos ficam fora do relatório porque `estaAtrasado` exige que o empréstimo esteja ativo. |

Além dessas regras, o sistema recusa: campos de texto vazios, matrícula repetida, data inválida, data prevista ou de devolução anterior à data do empréstimo e devolução de um empréstimo já devolvido.

## Programação funcional

Todas as funções de `js/funcional/` são puras: o resultado depende só dos parâmetros, nenhum parâmetro é alterado, nada é lido da página, do relógio ou da `Biblioteca`, e o retorno é sempre uma estrutura nova (congelada, quando é um array ou um objeto).

| Arquivo | Função | O que faz | Operação |
|---|---|---|---|
| `datas.js` | `ehDataValida` | Confere se o valor é uma data real no formato `AAAA-MM-DD` | - |
| | `converterParaDias` | Converte a data em número de dias (UTC) | - |
| | `diferencaEmDias` | Dias entre duas datas | - |
| `formatacao.js` | `formatarDataBrasileira` | `2026-11-20` → `20/11/2026` | - |
| | `formatarMoeda` | `10` → `R$ 10,00` | - |
| `consultas.js` | `filtrarLivrosPorCategoria` | Livros de uma categoria | `filter` |
| | `listarCategorias` | Categorias sem repetição, em ordem alfabética | `map`, `Set`, `toSorted` |
| | `livroEstaDisponivel` | `true` se o livro não tem empréstimo ativo | `some` |
| | `filtrarEmprestimosAtivos` | Empréstimos ainda não devolvidos | `filter` |
| | `estaAtrasado` | `true` se o empréstimo está ativo e a data de referência passou da prevista | - |
| | `filtrarEmprestimosAtrasados` | Empréstimos ativos em atraso | `filter` |
| `multas.js` | `calcularDiasAtraso` | Dias de atraso na data de referência (0 se não estiver atrasado) | - |
| | `calcularMulta` | `diasAtraso × valorDiario`, ou 0 se não houver atraso | - |
| | `criarItemRelatorio` | Uma linha do relatório | - |
| | `somarMultas` | Soma das multas dos itens | `reduce` |
| | `gerarRelatorioMultas` | Relatório completo | `filter` → `map` → `reduce` |
| `estatisticas.js` | `contarLivrosPorCategoria` | `{ Programação: 3, Matemática: 2, ... }` | `reduce` |
| | `contarEmprestimosPorUsuario` | Quantidade de empréstimos de cada usuário, incluindo quem tem 0 | `map`, `filter` |
| | `contarEmprestimosAtivos` | Quantidade de empréstimos ativos | `reduce` |
| | `contarEmprestimosAtrasados` | Quantidade de empréstimos ativos em atraso | `filter` (por `filtrarEmprestimosAtrasados`) |
| | `calcularValorTotalMultas` | Total do relatório de multas | `reduce` (por `gerarRelatorioMultas`) |
| | `gerarEstatisticas` | Reúne as cinco estatísticas em um objeto | - |
| `comparacao.js` | `gerarRelatorioMultasImperativo` | Versão imperativa do relatório de multas | `for` |
| | `relatoriosSaoEquivalentes` | Compara dois relatórios item a item | `every` |

O `reduce` aparece no relatório de multas (`somarMultas`) e nas estatísticas (`contarLivrosPorCategoria` e `contarEmprestimosAtivos`).

### Fluxo do relatório de multas

```
atualizarTela (main.js)                              impura: lê a data de referência da página
        │
        ▼
Biblioteca.obterRelatorioMultas(dataReferencia)      impura: depende do estado da Biblioteca
        │  cópia congelada dos empréstimos
        ▼
gerarRelatorioMultas(emprestimos, dataReferencia)    pura
        │  filtrarEmprestimosAtrasados               filter (estaAtrasado)
        │  criarItemRelatorio                        map (calcularDiasAtraso e calcularMulta)
        │  somarMultas                               reduce
        ▼
{ dataReferencia, itens, total }                     objeto congelado
        │
        ▼
renderizarRelatorioMultas(relatorio)                 impura: escreve na página
```

### Separação entre puro e impuro

| Onde | Por que não é puro |
|---|---|
| `Biblioteca` | Os métodos de cadastro e de registro alteram o estado e os contadores de id. As consultas dependem do estado, então a mesma chamada pode dar resultados diferentes em momentos diferentes. |
| `main.js` | Lê o relógio (`obterDataDeHoje`), lê os formulários e registra os eventos da página |
| `renderizacao.js` | Escreve na página (`createElement` e `textContent`) |
| `dadosIniciais.js` | Cadastra os dados de exemplo na `Biblioteca` |
| `validacoes.js` | Lança erro, o que interrompe o fluxo do programa |

A camada impura não faz cálculos de regra de negócio: ela busca os dados, chama as funções puras e mostra o resultado. Nos passos com efeito colateral é usado `for...of`; o `map` fica reservado para transformações puras. Em `renderizacao.js`, por exemplo, as linhas da tabela são montadas com `map` e depois escritas na página com `for...of`.

## Imutabilidade

- **Entidades:** `Livro`, `Usuario` e `Emprestimo` têm atributos privados, somente getters e terminam o construtor com `Object.freeze(this)`.
- **Devolução:** `comDevolucao(dataDevolucao)` devolve um **novo** `Emprestimo` com a data de devolução preenchida; o original não muda. A `Biblioteca` troca o antigo pelo novo com `map`.
- **Listas da `Biblioteca`:** nunca usam `push`. Cada cadastro cria uma lista nova com spread (`[...lista, novo]`) e a reatribui. As listagens devolvem cópias congeladas.
- **Funções puras:** `filter`, `map`, `reduce` e `toSorted` criam estruturas novas. O `reduce` de `contarLivrosPorCategoria` cria um objeto novo a cada passo com spread (`{ ...contagem, [categoria]: ... }`), em vez de alterar o acumulador. Os resultados são congelados com `Object.freeze`.
- **Dados iniciais:** as listas e os registros de exemplo são congelados.
- **Datas:** guardadas como texto `AAAA-MM-DD`, que é imutável, e não como objetos `Date`, que podem ser alterados.

## Comparação de paradigmas

Funcionalidade escolhida: **relatório de multas**.

| | Imperativa | Funcional |
|---|---|---|
| Função | `gerarRelatorioMultasImperativo` (`js/funcional/comparacao.js`) | `gerarRelatorioMultas` (`js/funcional/multas.js`) |
| Técnica | Um laço `for` com índice, `if`, `push` em um array local e `total +=` | `filter`, `map` e `reduce`, sem reatribuição de variáveis |
| Saída | `{ dataReferencia, itens, total }` | `{ dataReferencia, itens, total }` |

A seção "Comparação de paradigmas" da página gera o relatório das duas formas com a data de referência escolhida e mostra os empréstimos incluídos, o total de cada versão e a linha "Resultados equivalentes: Sim", calculada por `relatoriosSaoEquivalentes`. Ao mudar a data de referência, a comparação é refeita.

## Decisões de projeto

- **Datas como texto `AAAA-MM-DD`.** É o formato do `<input type="date">`. As contas usam `Date.parse`, que lê esse formato como UTC nas duas datas, então a diferença em dias não é afetada pelo fuso horário. A data de hoje é montada com `getFullYear()`, `getMonth()` e `getDate()`, porque `toISOString()` devolveria a data em UTC (depois das 21h em Brasília, já seria o dia seguinte).
- **Disponibilidade calculada.** O `Livro` não tem um campo "disponível": `livroEstaDisponivel` verifica se existe empréstimo ativo do livro. A informação fica em um lugar só, e o `Livro` pode ser imutável.
- **`comDevolucao` devolve um novo objeto** e recusa devolver o mesmo empréstimo duas vezes.
- **Validação nas classes.** Os campos dos formulários não usam o atributo `required`. Assim, um campo vazio chega até as classes e a mensagem de erro vem do próprio sistema.
- **Ids sem buracos.** O contador só avança depois que o objeto é criado com sucesso.
- **Erros tratados em um só lugar.** As regras lançam `Error`, e a função `executarAcao` (`main.js`) captura o erro e mostra a mensagem. Quando há erro, o formulário mantém o que foi digitado.
- **Cálculo antes do desenho.** `atualizarTela` faz todos os cálculos antes de escrever na página. Se a data de referência for inválida, aparece o erro e a página continua com o último resultado válido.
- **Texto na página com `textContent`**, nunca com `innerHTML`, para que o texto digitado não seja interpretado como HTML.
- **Empréstimos iniciais ligados pelo título do livro e pela matrícula do usuário**, e não por id, para não depender da ordem de cadastro.

## Como conferir

| Cenário | Resultado esperado |
|---|---|
| Emprestar "Clean Code", que já está emprestado | Erro: O livro "Clean Code" já está emprestado. |
| Devolver o empréstimo 3 | "Clean Code" volta a "Disponível", sai do relatório e pode ser emprestado de novo |
| Data prevista anterior à data do empréstimo | Mensagem de erro |
| Cadastrar usuário com matrícula repetida | Mensagem de erro |
| Cadastrar livro com o título vazio | Mensagem de erro |
| Filtrar por uma categoria e voltar para "Todas" | O filtro mostra só a categoria; "Todas" mostra o acervo completo |
| Mudar a data de referência e depois voltar à anterior | Atrasos, multas e estatísticas mudam; ao voltar, os valores são os mesmos de antes |
| Comparação de paradigmas em várias datas | "Resultados equivalentes: Sim" em todas |
| Recarregar a página | Volta aos dados iniciais |

## Limitações

- Os dados ficam em memória: recarregar a página volta aos dados iniciais.
- Não há reservas, controle de múltiplos exemplares nem multa para empréstimos já devolvidos (regra 8 do enunciado).
- Não é possível editar nem excluir livros, usuários ou empréstimos.
