import TarefaItem from './TarefaItem'

/**
 * Lista de tarefas.
 *
 * Recebe o array `tarefas` e os callbacks por props (dados descem, eventos
 * sobem). A ordenação é derivada do array a cada render — pendentes primeiro —
 * sem guardar nenhuma cópia em estado local.
 */
export default function ListaTarefas({
  tarefas,
  onAlternar,
  onRemover,
  onLimparConcluidas,
}) {
  // `sort` muta o array: copiamos antes para não tocar na props do App.
  const ordenadas = [...tarefas].sort(
    (a, b) => Number(a.concluida) - Number(b.concluida),
  )

  const temConcluidas = tarefas.some((tarefa) => tarefa.concluida)

  return (
    <section
      aria-labelledby="titulo-lista"
      className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2
            id="titulo-lista"
            className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
          >
            Suas tarefas
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {tarefas.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onLimparConcluidas}
          disabled={!temConcluidas}
          className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-indigo-400 hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-slate-300 disabled:hover:text-slate-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
        >
          Limpar concluídas
        </button>
      </div>

      {tarefas.length === 0 ? (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 py-14 text-center dark:border-slate-700">
          <span
            aria-hidden="true"
            className="grid h-12 w-12 place-items-center rounded-full bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"
          >
            ✓
          </span>
          <p className="mt-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Nenhuma tarefa por aqui
          </p>
          <p className="mt-1 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">
            Use o formulário ao lado (ou acima, no celular) para criar a primeira tarefa
            da lista.
          </p>
        </div>
      ) : (
        <>
          <ul className="mt-5 space-y-3">
            {ordenadas.map((tarefa) => (
              <TarefaItem
                key={tarefa.id}
                tarefa={tarefa}
                onAlternar={onAlternar}
                onRemover={onRemover}
              />
            ))}
          </ul>

          <p className="mt-5 text-xs leading-5 text-slate-500 dark:text-slate-400">
            As pendentes aparecem primeiro. Marcar o checkbox conclui a tarefa; o botão
            de lixeira remove o item da lista.
          </p>
        </>
      )}
    </section>
  )
}
