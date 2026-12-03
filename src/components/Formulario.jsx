import { useState } from 'react'

/**
 * Formulario de nova tarefa.
 *
 * Repare no que NÃO existe aqui: nenhum `useState` guardando a lista. O
 * componente só controla o texto do input e a mensagem de erro; quem manda
 * no array é o App. O evento sobe pela prop `onAdicionar`.
 */
export default function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()

    // O callback devolve null quando deu certo ou a mensagem de erro.
    const mensagem = onAdicionar(texto)

    if (mensagem) {
      setErro(mensagem)
      return
    }

    setTexto('')
    setErro('')
  }

  function handleChange(evento) {
    setTexto(evento.target.value)
    if (erro) setErro('')
  }

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="titulo-formulario"
          className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
        >
          Nova tarefa
        </h2>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
          controlled input
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
        <label
          htmlFor="nova-tarefa"
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Descrição da tarefa
        </label>

        <input
          id="nova-tarefa"
          name="nova-tarefa"
          type="text"
          value={texto}
          onChange={handleChange}
          placeholder="Ex.: Estudar o array de dependências do useEffect"
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? 'erro-nova-tarefa' : undefined}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
        />

        {erro ? (
          <p
            id="erro-nova-tarefa"
            role="alert"
            className="text-sm font-medium text-rose-600 dark:text-rose-400"
          >
            {erro}
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          Adicionar tarefa
        </button>
      </form>

      <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
        Texto vazio ou repetido é barrado pela validação — a mensagem é devolvida pelo
        próprio <span className="font-mono">App</span>, que conhece a lista.
      </p>
    </section>
  )
}
