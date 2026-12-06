import { useEffect, useState } from 'react'

// Cache en mémoire : une URL déjà chargée n'est pas redemandée à l'API
const cache = new Map()

export default function useFetch(url) {
  // On garde l'URL avec le résultat pour savoir s'il correspond à l'URL actuelle
  const [result, setResult] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    if (!url || cache.has(url)) return

    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            response.status === 404 ? 'Élément introuvable (404).' : `Erreur serveur (${response.status}).`,
          )
        }
        return response.json()
      })
      .then((data) => {
        cache.set(url, data)
        setResult({ url, data, error: null })
      })
      .catch((error) => {
        // Requête annulée car le composant a changé d'URL ou a été démonté
        if (error.name === 'AbortError') return
        const message = error instanceof TypeError ? 'Impossible de contacter la PokéAPI.' : error.message
        setResult({ url, data: null, error: message })
      })

    // Nettoyage : on annule la requête en cours
    return () => controller.abort()
  }, [url])

  if (!url) return { data: null, loading: false, error: null }
  if (cache.has(url)) return { data: cache.get(url), loading: false, error: null }
  if (result.url !== url) return { data: null, loading: true, error: null }
  return { data: result.data, loading: false, error: result.error }
}
