export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
        <p>Lucas · FRONTEND FAIXAS AZUIS</p>
        <p>
          Entregável 4 · Lifting State Up e <span className="font-mono">useEffect</span>
        </p>
      </div>
    </footer>
  )
}
