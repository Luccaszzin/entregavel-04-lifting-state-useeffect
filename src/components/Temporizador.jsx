import { useEffect, useState } from 'react'

/** Converte segundos em `mm:ss` (ex.: 65 -> "01:05"). */
function formatarTempo(totalDeSegundos) {
  const minutos = Math.floor(totalDeSegundos / 60)
  const segundos = totalDeSegundos % 60
  return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`
}

/**
 * Temporizador de tempo de página aberta.
 *
 * useEffect #2 do entregável: cria um setInterval de 1 segundo e devolve a
 * função de cleanup (`clearInterval`) para que o intervalo seja destruído
 * quando o componente desmonta ou quando `ativo` muda. Sem esse return, cada
 * pausa/retomada empilharia um novo intervalo e o contador aceleraria.
 */
export default function Temporizador() {
  const [segundos, setSegundos] = useState(0)
  const [ativo, setAtivo] = useState(true)

  useEffect(() => {
    if (!ativo) return undefined

    const id = setInterval(() => {
      setSegundos((prev) => prev + 1)
    }, 1000)

    // Cleanup: obrigatório. O React chama esta função antes de rodar o efeito
    // de novo (pausar/retomar) e ao desmontar o componente.
    return () => clearInterval(id)
  }, [ativo])

  return (
    <section
      aria-labelledby="titulo-temporizador"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="titulo-temporizador"
          className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
        >
          Tempo de página aberta
        </h2>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            ativo
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              ativo ? 'bg-emerald-500' : 'bg-slate-400'
            }`}
          />
          {ativo ? 'Contando' : 'Pausado'}
        </span>
      </div>

      <p
        role="timer"
        aria-label={`Tempo de página aberta: ${formatarTempo(segundos)}`}
        className="mt-4 rounded-xl bg-slate-900 px-4 py-5 text-center font-mono text-4xl font-bold tracking-widest text-white tabular-nums dark:bg-slate-950 dark:text-indigo-200"
      >
        {formatarTempo(segundos)}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setAtivo((prev) => !prev)}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          {ativo ? 'Pausar' : 'Retomar'}
        </button>

        <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
          Cleanup com <span className="font-mono">clearInterval</span>
        </p>
      </div>
    </section>
  )
}
