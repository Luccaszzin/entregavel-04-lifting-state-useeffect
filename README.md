# Entregável 04 · Lifting State Up e useEffect

Gerenciador de tarefas da **Trilha React** — *Desenvolvimento de Interfaces Dinâmicas e Reativas · FRONTEND FAIXAS AZUIS*, Entregável 4 (Semana 11).

![React](https://img.shields.io/badge/React-18.3.1-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-38BDF8?logo=tailwindcss&logoColor=white)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-22C55E)

---

## O que foi entregue

Uma aplicação de página única em que **um único array de tarefas mora no `App`** e é compartilhado com os filhos por *lifting state up*: os dados descem por props, os eventos sobem por callbacks. Além disso, dois `useEffect` reais resolvem efeitos colaterais do mundo do navegador:

- **Estado centralizado** — `App` é o único dono de `tarefas` (`[{ id, texto, concluida }]`) e expõe `adicionarTarefa`, `alternarTarefa`, `removerTarefa` e `limparConcluidas`. Todas as atualizações são imutáveis, com `prev =>` + `.map` / `.filter`.
- **`Formulario` sem estado de lista** — input controlado (`texto`) e mensagem de erro (`erro`) apenas; a criação acontece no `App`, via `onAdicionar`.
- **`ListaTarefas` com o array** — recebe `tarefas` e os callbacks, exibe *empty state*, ordena pendentes primeiro e renderiza um `TarefaItem` por tarefa.
- **`Resumo`** — recebe só números derivados (`total`, `pendentes`, `concluidas`), exibidos em badges.
- **`useDocumentTitle`** — efeito que sincroniza o título da aba com a quantidade de pendentes, dependência `[pendentes]` na prática.
- **`Temporizador`** — `useEffect` + `setInterval` de 1 s medindo o tempo de página aberta, com `return () => clearInterval(id)` e botão Pausar/Retomar.
- **UI** — Tailwind CSS v3, layout de duas colunas no desktop e uma no mobile, checkbox acessível com `<label>`, item concluído riscado, contadores em badges e relógio em `font-mono`.
- **Sem Context API** — o objetivo do exercício é justamente enxergar o caminho explícito das props.

## Como rodar localmente

Pré-requisitos: Node.js 18+ e npm.

```bash
# instalar as dependências
npm install

# ambiente de desenvolvimento (http://localhost:5173)
npm run dev

# build de produção em dist/
npm run build

# servir o build localmente
npm run preview
```

## Estrutura de pastas

```txt
04-lifting-state-useeffect/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Formulario.jsx
│   │   ├── Header.jsx
│   │   ├── ListaTarefas.jsx
│   │   ├── Resumo.jsx
│   │   ├── TarefaItem.jsx
│   │   └── Temporizador.jsx
│   ├── hooks/
│   │   └── useDocumentTitle.js
│   ├── lib/
│   │   └── data.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Fluxo de dados (o coração do entregável)

```txt
                       ┌──────────────────────────────────────────────┐
                       │                     App                      │
                       │  [tarefas, setTarefas]  ← fonte única        │
                       │  total · pendentes · concluídas (derivados)  │
                       │  adicionarTarefa · alternarTarefa ·          │
                       │  removerTarefa · limparConcluidas            │
                       └──┬────────────────┬─────────────────┬───────┘
       dados (props) ↓    │                │                 │    ↑ eventos (callbacks)
                 ┌────────┘                │                 └──────────┐
                 ▼                         ▼                            ▼
       ┌───────────────────┐   ┌─────────────────────┐   ┌──────────────────────┐
       │    Formulario     │   │    ListaTarefas     │   │        Resumo        │
       │  input + erro     │   │      tarefas[]      │   │ total / pendentes /  │
       │                   │   │   → TarefaItem ×N   │   │     concluídas       │
       └─────────┬─────────┘   └──────────┬──────────┘   └──────────────────────┘
                 │ onAdicionar(texto)     │ onAlternar(id) · onRemover(id)
                 │                        │ onLimparConcluidas()
                 └────────────►  setTarefas(prev => ...)  ◄────────────┘
                                       │
                                       ▼
                        App re-renderiza → props novas descem
```

Repare que **não existe seta direta entre `Formulario` e `ListaTarefas`**: irmãos não conversam. Tudo passa pelo `App`, que é o ancestral comum. `Resumo` e `ListaTarefas` só leem; `Formulario` e `TarefaItem` só pedem mudanças. O `Temporizador` fica de fora desse fluxo de propósito: o tempo é um estado local, ninguém mais precisa dele.

## Componentes, props e responsabilidades

| Componente | Estado que guarda | Props que recebe | O que dispara |
| --- | --- | --- | --- |
| `App` | `tarefas` (dono único) | — | `adicionarTarefa`, `alternarTarefa`, `removerTarefa`, `limparConcluidas` |
| `Header` | — | — | — |
| `Footer` | — | — | — |
| `Formulario` | `texto`, `erro` | `onAdicionar` | `onAdicionar(texto)` no submit |
| `ListaTarefas` | — (ordenação derivada) | `tarefas`, `onAlternar`, `onRemover`, `onLimparConcluidas` | `onAlternar(id)`, `onRemover(id)`, `onLimparConcluidas()` |
| `TarefaItem` | — | `tarefa`, `onAlternar`, `onRemover` | `onAlternar(id)` no checkbox, `onRemover(id)` na lixeira |
| `Resumo` | — | `total`, `pendentes`, `concluidas` | — (somente leitura) |
| `Temporizador` | `segundos`, `ativo` | — | — (estado local, sem props) |
| `useDocumentTitle` | — | `titulo` | efeito colateral em `document.title` |

Detalhes de implementação que valem registro:

- **IDs** — `crypto.randomUUID()` quando disponível, com fallback para `String(Date.now())`.
- **Validação** — texto vazio e texto duplicado (comparação sem diferenciar maiúsculas/minúsculas) são barrados. `adicionarTarefa` devolve `null` em caso de sucesso ou a mensagem de erro, então o `Formulario` valida sem conhecer a lista.
- **Imutabilidade** — nada de `push`/`splice` no array: `[...prev, nova]`, `prev.map(...)` e `prev.filter(...)`.
- **Ordenação** — `[...tarefas].sort(...)` copia antes de ordenar, porque `sort` muta o array recebido por props.
- **Acessibilidade** — `label htmlFor` ligado ao checkbox, `aria-label` descritivo na lixeira, `role="alert"` na mensagem de erro, `aria-invalid` no input e `role="timer"` no relógio (sem `aria-live`, para não anunciar cada segundo).

## `useEffect` #1 — título da aba

```jsx
// App.jsx
useDocumentTitle(`${pendentes} tarefa(s) pendente(s) · Trilha React`)
```

```jsx
// src/hooks/useDocumentTitle.js
export default function useDocumentTitle(titulo) {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = titulo
    return () => {
      document.title = tituloAnterior
    }
  }, [titulo])
}
```

O texto passado já é derivado de `pendentes`, então o efeito só roda quando esse número muda — marcar um checkbox, remover uma tarefa ou limpar as concluídas atualizam a aba na hora. Digitar no input **não** mexe no título, porque o texto digitado não faz parte da dependência. O cleanup devolve o título anterior quando o componente desmonta ou antes de uma nova execução, o que mantém o efeito reversível.

## `useEffect` #2 — temporizador com cleanup

```jsx
useEffect(() => {
  if (!ativo) return undefined

  const id = setInterval(() => {
    setSegundos((prev) => prev + 1)
  }, 1000)

  // Cleanup: o React chama esta função antes de rodar o efeito de novo
  // (pausar/retomar) e ao desmontar o componente.
  return () => clearInterval(id)
}, [ativo])
```

Como `ativo` está no array, cada mudança de Pausar/Retomar destrói o intervalo antigo e cria um novo — nunca ficam dois intervalos vivos somando segundos. O `formatarTempo` converte o total em `mm:ss` com `String(...).padStart(2, '0')`, e o botão alterna entre **Pausar** e **Retomar** sem perder o tempo já contado.

## `useEffect` × array de dependências

| Forma | Quando o efeito executa | Onde faz sentido |
| --- | --- | --- |
| `useEffect(() => {...})` — sem array | Depois de **todo** render (montagem e cada atualização) | Efeitos idempotentes de sincronização/medição que precisam refletir o DOM atual |
| `useEffect(() => {...}, [])` — array vazio | Só uma vez, na montagem (e o cleanup no desmonte) | Assinaturas, listeners globais, fetch inicial |
| `useEffect(() => {...}, [dep])` | Na montagem e sempre que `dep` mudar (comparação `Object.is`) | O caso deste projeto: título por `pendentes`, intervalo por `ativo` |
| `useEffect(() => {...}, [dep])` com cleanup | Igual acima, mas o cleanup roda **antes** da próxima execução e no desmonte | `setInterval`, `addEventListener`, conexões |

## Antes e depois: qual estado subiu e por quê

**Antes da refatoração**, o estado da lista vivia onde a lista era criada. O formulário era algo próximo a isto:

```jsx
// ANTES — o array morava no filho que criava a tarefa
function Formulario() {
  const [tarefas, setTarefas] = useState([])
  const [texto, setTexto] = useState('')

  function adicionar() {
    setTarefas((prev) => [...prev, { id: Date.now(), texto, concluida: false }])
  }

  return (
    <>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button onClick={adicionar}>Adicionar</button>
      {/* a lista só podia ser renderizada aqui dentro */}
    </>
  )
}
```

O problema aparece no momento em que um **irmão** precisa dos mesmos dados: a `ListaTarefas` teria que receber o array que o `Formulario` criou. Em React, props só descem e irmãos não se enxergam; para a lista ler o array, o estado tem que estar acima dos dois. Então o `useState` foi removido do formulário e subiu para o `App`:

```jsx
// DEPOIS — o estado mora no ancestral comum
function App() {
  const [tarefas, setTarefas] = useState(tarefasIniciais)

  function adicionarTarefa(texto) { /* setTarefas(prev => [...prev, ...]) */ }

  return (
    <>
      <Formulario onAdicionar={adicionarTarefa} />
      <ListaTarefas tarefas={tarefas} onAlternar={alternarTarefa} onRemover={removerTarefa} />
      <Resumo total={total} pendentes={pendentes} concluidas={concluidas} />
    </>
  )
}
```

Depois disso, o `Formulario` ficou com apenas `texto` e `erro` — o estado que é realmente dele —, a `ListaTarefas` virou leitora do array e o `Resumo` recebe números já calculados. Nenhum filho tem cópia da lista: existe **uma única fonte de verdade**, e toda escrita passa pelos mesmos quatro handlers do `App`. O efeito colateral prático é que qualquer nova tela que precise das tarefas (um filtro, um contador de produtividade, uma futura persistência em `localStorage`) entra como mais um consumidor das mesmas props, sem duplicar estado nem sincronizar nada na mão.

## Parte 4 – Para Pensar

**1. O que acontece ao omitir o array de dependências.** Se eu escrever `useEffect(() => {...})` sem o segundo argumento, o efeito passa a rodar depois de **todo** render — na montagem e em cada atualização de estado ou de props, inclusive as que nada têm a ver com ele. No meu `useDocumentTitle`, isso significaria reescrever `document.title` a cada tecla digitada no formulário: invisível na tela, mas é trabalho e efeito colateral a cada caractere. No `Temporizador` o estrago é maior: sem array, cada render criaria um `setInterval` novo; com o cleanup, o intervalo antigo é destruído antes do próximo (o que já mostra por que o `return () => clearInterval(id)` não é opcional); sem cleanup, os intervalos se acumulam e o contador anda dois, três, dez segundos por segundo, além de vazar memória e consumir bateria. E se o efeito chamar `setState` sem condição de parada, fecha-se o ciclo render → efeito → `setState` → render, que o React interrompe com o erro *Maximum update depth exceeded*.

**2. O array não diz "quando rodar", diz "o que o efeito observa".** Eu passei a olhar para a dependência como a lista de valores externos que o efeito lê, e não como um gatilho que eu escolho para forçar execução. O React compara os itens com `Object.is` entre um render e o seguinte; se todos forem iguais, ele pula o efeito — e o cleanup também não roda. Por isso a regra `react-hooks/exhaustive-deps` do ESLint cobra cada valor reativo usado dentro do efeito: ela não está perguntando *quando* você quer rodar, está verificando se você declarou tudo o que observa. Quando preciso "forçar" um efeito adicionando uma dependência artificial, o sintoma costuma ser um efeito fazendo coisa demais — a saída é dividir em efeitos menores ou derivar o valor no render, como fiz com `pendentes`. O caso sem array continua legítimo para efeitos realmente idempotentes de sincronização com o DOM, mas aí ele não pode chamar `setState` incondicionalmente.

**3. Como funciona o fluxo no lifting state up.** O estado sobe para o ancestral comum mais próximo de quem lê e de quem escreve; aqui, o `App`. A partir daí o fluxo é unidirecional: os **dados descem** por props (`tarefas`, `total`, `pendentes`, `concluidas`) e os **eventos sobem** por callbacks (`onAdicionar`, `onAlternar`, `onRemover`, `onLimparConcluidas`). Nenhum filho altera o array diretamente — ele chama o handler, o `App` roda `setTarefas(prev => ...)` e um novo render distribui props novas. Isso me dá previsibilidade: existe um único lugar onde o array muda, um único lugar para depurar no React DevTools e nenhuma sincronização manual entre cópias. Em troca, os filhos ficam "apresentacionais" — recebem dados e funções, não sabem de onde vêm —, o que na prática os torna fáceis de testar isoladamente e de reaproveitar em outra tela. O `Resumo`, por exemplo, é uma função pura de três números, e o `TarefaItem` não conhece o App.

**4. O custo aparece quando a árvore cresce.** Como tudo passa por props explícitas, um dado que mora no topo precisa atravessar cada nível intermediário até chegar ao componente que o usa: é o *prop drilling*. Se amanhã o `TarefaItem` estiver dentro de `ListaTarefas > PainelTarefas > SecaoConcluidas`, o `PainelTarefas` e a `SecaoConcluidas` vão receber e repassar `onRemover` sem usar. Some-se a isso o risco de re-renders em cascata em árvores grandes (mitigável com `memo`/`useMemo`/`useCallback`, mas não obrigatório neste tamanho). É esse desconforto que justifica Context API ou uma biblioteca de estado global mais adiante no curso — não porque props sejam ruins, mas porque o caminho fica longo. Minha regra de bolso hoje é procurar o menor ancestral que cobre todos os leitores e escritores e ficar com props explícitas enquanto a árvore for rasa; o dia em que o mesmo valor atravessar três componentes sem ser usado, aí sim avalio um contexto.

## Checklist do enunciado

- [x] Aplicação com múltiplos componentes compartilhando estado via *lifting state up*.
- [x] Pelo menos um `useEffect` para efeito colateral (o projeto tem dois, além do hook reutilizável).
- [x] Parte 2: `App` como dono do estado `tarefas`, com `adicionarTarefa`, `alternarTarefa`, `removerTarefa` e `limparConcluidas`.
- [x] `Formulario` recebendo a função `onAdicionar` por props (evento para cima).
- [x] `Formulario` sem estado da lista: só input controlado e mensagem de erro (texto vazio ou duplicado).
- [x] `ListaTarefas` recebendo o array de tarefas e os callbacks, com *empty state* e pendentes primeiro.
- [x] `TarefaItem` com checkbox acessível, texto riscado quando concluído e botão remover.
- [x] `Resumo` com contadores derivados (`total`, `pendentes`, `concluídas`) em badges.
- [x] `useDocumentTitle` sincronizando o título da aba com dependência em `pendentes`.
- [x] Parte 3: `Temporizador` com `useEffect` + `setInterval` de 1 s contando o tempo de página aberta.
- [x] Cleanup explícito `return () => clearInterval(id)` e comentário no código explicando.
- [x] Botão Pausar/Retomar controlando o intervalo.
- [x] Atualizações imutáveis com `prev =>`, `.map` e `.filter`; ids com `crypto.randomUUID()` e fallback.
- [x] Tailwind CSS v3 (`tailwind.config.js` com `content`), layout duas colunas no desktop e uma no mobile.
- [x] Textos da interface, comentários e documentação em português do Brasil.
- [x] Scripts `dev`, `build` e `preview` configurados no `package.json` (Vite 5 + Tailwind v3).

## Trilha de entregáveis

| Entregável | Repositório |
| --- | --- |
| 01 · Fundamentos de React | https://github.com/Luccaszzin/entregavel-01-fundamentos-react |
| 02 · Design System com Tailwind | https://github.com/Luccaszzin/entregavel-02-design-system-tailwind |
| 03 · Interatividade e useState | https://github.com/Luccaszzin/entregavel-03-interatividade-usestate |
| 04 · Lifting State Up e useEffect | https://github.com/Luccaszzin/entregavel-04-lifting-state-useeffect |
| 05 · React Router e SPA | https://github.com/Luccaszzin/entregavel-05-react-router-spa |
| 06 · Consumo de API Pública | https://github.com/Luccaszzin/entregavel-06-consumo-api-publica |
| 07 e 08 · Projeto Final | https://github.com/Luccaszzin/projeto-final-pokedex |

Deploy do projeto final: https://luccaszzin.github.io/projeto-final-pokedex/

## Licença

MIT — veja [LICENSE](./LICENSE).
