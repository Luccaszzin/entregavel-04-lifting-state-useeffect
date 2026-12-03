import { useEffect } from 'react'

/**
 * Sincroniza o título da aba do navegador com o texto recebido.
 *
 * O efeito roda na montagem e sempre que `titulo` muda — no nosso caso o texto
 * é montado a partir de `pendentes`, então na prática a dependência observada
 * é o número de tarefas pendentes. Ao desmontar (ou antes de rodar de novo),
 * o cleanup devolve o título anterior, deixando o efeito totalmente reversível.
 */
export default function useDocumentTitle(titulo) {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = titulo

    return () => {
      document.title = tituloAnterior
    }
  }, [titulo])
}
