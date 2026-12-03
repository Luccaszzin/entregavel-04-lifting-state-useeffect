/**
 * Resumo com contadores.
 *
 * Recebe apenas números já derivados pelo App: nada de estado, nada de novos
 * cálculos sobre a lista. Se os números mudam, é porque o array mudou lá em cima.
 */
export default function Resumo({ total, pendentes, concluidas }) {
  const itens = [
    {
      rotulo: 'Total',
      valor: total,
      classe:
        'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700',
    },
    {
      rotulo: 'Pendentes',
      valor: pendentes,
      classe:
        'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30',
    },
    {
      rotulo: 'Concluídas',
      valor: concluidas,
      classe:
        'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30',
    },
  ]

  return (
    <section
      aria-labelledby="titulo-resumo"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2
        id="titulo-resumo"
        className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
      >
        Resumo
      </h2>

      <dl className="mt-4 grid grid-cols-3 gap-3">
        {itens.map((item) => (
          <div
            key={item.rotulo}
            className={`rounded-xl px-2 py-3 text-center ring-1 ring-inset ${item.classe}`}
          >
            <dt className="text-[11px] font-semibold uppercase tracking-wide">
              {item.rotulo}
            </dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums">{item.valor}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
        Os contadores são derivados do array <span className="font-mono">tarefas</span> a cada
        render. Não existe estado paralelo para eles — menos estado, menos sincronização.
      </p>
    </section>
  )
}
