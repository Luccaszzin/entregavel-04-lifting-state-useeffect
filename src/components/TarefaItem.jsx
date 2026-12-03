import clsx from 'clsx'

/**
 * Item individual da lista.
 *
 * Componente puramente apresentacional: não tem estado, recebe a tarefa e
 * avisa o App (via ListaTarefas) quando o checkbox ou o botão são acionados.
 */
export default function TarefaItem({ tarefa, onAlternar, onRemover }) {
  const inputId = `tarefa-${tarefa.id}`

  return (
    <li
      className={clsx(
        'flex items-start gap-3 rounded-xl border p-3 transition',
        tarefa.concluida
          ? 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
          : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-600',
      )}
    >
      <input
        id={inputId}
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => onAlternar(tarefa.id)}
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 text-indigo-600 accent-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:focus-visible:ring-offset-slate-900"
      />

      <label
        htmlFor={inputId}
        className={clsx(
          'flex-1 cursor-pointer text-sm leading-6 transition',
          tarefa.concluida
            ? 'text-slate-400 line-through dark:text-slate-500'
            : 'text-slate-700 dark:text-slate-200',
        )}
      >
        {tarefa.texto}
      </label>

      <button
        type="button"
        onClick={() => onRemover(tarefa.id)}
        aria-label={`Remover tarefa: ${tarefa.texto}`}
        title="Remover tarefa"
        className="mt-0.5 rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="M4 7h16" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </li>
  )
}
