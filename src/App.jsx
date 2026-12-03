import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Formulario from './components/Formulario'
import ListaTarefas from './components/ListaTarefas'
import Resumo from './components/Resumo'
import Temporizador from './components/Temporizador'
import useDocumentTitle from './hooks/useDocumentTitle'
import { tarefasIniciais } from './lib/data'

/** Gera um id único, com fallback para navegadores sem crypto.randomUUID. */
function criarId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return String(Date.now())
}

export default function App() {
  // FONTE ÚNICA DE VERDADE: o array de tarefas vive aqui, no topo da árvore.
  // Nenhum filho guarda cópia da lista — eles apenas recebem dados e disparam
  // eventos para cima. É isso que chamamos de lifting state up.
  const [tarefas, setTarefas] = useState(tarefasIniciais)

  // Números derivados: calculados a cada render, nunca duplicados em estado.
  const total = tarefas.length
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length
  const concluidas = total - pendentes

  // useEffect #1: o título da aba acompanha a quantidade de pendentes.
  useDocumentTitle(`${pendentes} tarefa(s) pendente(s) · Trilha React`)

  /**
   * Adiciona uma tarefa e devolve null em caso de sucesso ou uma mensagem de
   * erro (texto vazio / duplicado) — assim o Formulario não precisa conhecer
   * a lista para validar, continua só com o estado do input e do erro.
   */
  function adicionarTarefa(texto) {
    const textoLimpo = texto.trim()

    if (!textoLimpo) {
      return 'Digite o texto da tarefa antes de adicionar.'
    }

    const jaExiste = tarefas.some(
      (tarefa) => tarefa.texto.trim().toLowerCase() === textoLimpo.toLowerCase(),
    )

    if (jaExiste) {
      return 'Essa tarefa já está na lista. Escreva algo diferente.'
    }

    setTarefas((prev) => [
      ...prev,
      { id: criarId(), texto: textoLimpo, concluida: false },
    ])

    return null
  }

  /** Inverte o campo `concluida` de uma tarefa, sem mutar o array original. */
  function alternarTarefa(id) {
    setTarefas((prev) =>
      prev.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa,
      ),
    )
  }

  /** Remove uma tarefa pelo id. */
  function removerTarefa(id) {
    setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id))
  }

  /** Remove de uma vez todas as tarefas já concluídas. */
  function limparConcluidas() {
    setTarefas((prev) => prev.filter((tarefa) => !tarefa.concluida))
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
            Semana 11 · Estado compartilhado
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Gerenciador de tarefas
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Um único array de tarefas no <span className="font-semibold">App</span>, distribuído
            para os filhos por props. Os filhos não conversam entre si: eles pedem a mudança
            por callbacks, e o estado volta atualizado de cima para baixo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="flex flex-col gap-6">
            <Formulario onAdicionar={adicionarTarefa} />
            <Resumo total={total} pendentes={pendentes} concluidas={concluidas} />
            <Temporizador />
          </div>

          <ListaTarefas
            tarefas={tarefas}
            onAlternar={alternarTarefa}
            onRemover={removerTarefa}
            onLimparConcluidas={limparConcluidas}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}
