export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-base font-bold text-white"
          >
            R
          </span>
          <div>
            <p className="text-base font-semibold leading-tight text-slate-900 dark:text-slate-50">
              Trilha React
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interfaces Dinâmicas e Reativas
            </p>
          </div>
        </div>

        <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-inset ring-violet-500/30 dark:text-violet-300">
          Entregável 4 · Semana 11
        </span>
      </div>
    </header>
  )
}
