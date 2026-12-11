import { useEffect } from 'react'

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · LearnScape` : 'LearnScape - Interactive Learning Universe'
  }, [title])
}
