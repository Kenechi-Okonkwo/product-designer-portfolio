import { useState, useEffect, useCallback } from 'react'

const API_BASE = 'https://abacus.jasoncameron.dev'
const NAMESPACE = 'kenechi-okonkwo.github.io-product-designer-portfolio'
const STORAGE_KEY = 'portfolio_case_study_metrics_v1'
const VIEW_DEDUPE_MS = 1500

// Dedupe StrictMode double-mounts in dev without blocking real subsequent opens
const lastViewHitBySlug = new Map()

function readStore() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function writeStore(store) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
  } catch {
    // Ignore storage quota or privacy-mode failures
  }
}

function getLocalEntry(slug) {
  const store = readStore()
  const entry = store[slug]
  return {
    views: Number.isFinite(entry?.views) ? entry.views : 0,
    likes: Number.isFinite(entry?.likes) ? entry.likes : 0,
    liked: Boolean(entry?.liked),
    likeSynced: Boolean(entry?.likeSynced),
  }
}

function updateLocalEntry(slug, patch) {
  const store = readStore()
  const current = getLocalEntry(slug)
  const next = { ...current, ...patch }
  store[slug] = next
  writeStore(store)
  return next
}

async function fetchCounter(action, key, signal) {
  const response = await fetch(`${API_BASE}/${action}/${NAMESPACE}/${key}`, {
    method: 'GET',
    signal,
  })
  if (response.status === 404 && action === 'get') {
    return 0
  }
  if (!response.ok) {
    throw new Error(`Counter request failed: ${response.status}`)
  }
  const data = await response.json()
  return typeof data?.value === 'number' && Number.isFinite(data.value) ? data.value : 0
}

/**
 * Estimates reading time in minutes from all case study copy and visual slides.
 * Uses ~220 wpm plus Medium-style decaying viewing time for images.
 */
export function getReadingTimeMinutes(project) {
  if (!project) return 1
  if (typeof project.readTimeMinutes === 'number' && project.readTimeMinutes > 0) {
    return Math.round(project.readTimeMinutes)
  }

  const text = [
    project.name,
    project.tagline,
    project.description,
    project.headline,
    project.subtext,
    project.overviewTitle,
    project.overviewText,
    project.goalsTitle,
    project.goalsText,
    project.appOverviewTitle,
    project.appOverviewText,
    project.competitorsTitle,
    project.competitorsText,
  ]
    .filter(Boolean)
    .join(' ')
    .trim()

  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0

  const imageCount =
    (project.images?.length || 0) +
    (project.headlineImages?.length || 0) +
    (project.appOverviewText ? 3 : 0) +
    (project.competitorsText ? 4 : 0)

  let imageSeconds = 0
  for (let i = 0; i < imageCount; i++) {
    imageSeconds += Math.max(3, 12 - i)
  }

  const totalMinutes = wordCount / 220 + imageSeconds / 60
  return Math.max(1, Math.ceil(totalMinutes))
}

export function formatCount(value) {
  return new Intl.NumberFormat('en-US').format(Math.max(0, value || 0))
}

/**
 * Tracks persistent views and toggleable likes per case study slug.
 * Uses Abacus for shared cross-visitor counts with graceful localStorage fallback.
 */
export function useCaseStudyMetrics(project) {
  const slug = project?.slug || String(project?.id || 'unknown')
  const readMinutes = getReadingTimeMinutes(project)

  const [state, setState] = useState(() => {
    const local = getLocalEntry(slug)
    return {
      views: local.views,
      remoteLikes: local.likes,
      liked: local.liked,
      likeSynced: local.likeSynced,
    }
  })

  useEffect(() => {
    const controller = new AbortController()
    const local = getLocalEntry(slug)

    setState({
      views: local.views,
      remoteLikes: local.likes,
      liked: local.liked,
      likeSynced: local.likeSynced,
    })

    const now = Date.now()
    const lastHit = lastViewHitBySlug.get(slug) || 0
    const shouldIncrementView = now - lastHit > VIEW_DEDUPE_MS
    if (shouldIncrementView) {
      lastViewHitBySlug.set(slug, now)
    }

    const syncViews = async () => {
      try {
        const action = shouldIncrementView ? 'hit' : 'get'
        const remoteViews = await fetchCounter(action, `${slug}-views`, controller.signal)
        if (controller.signal.aborted) return
        const latestLocal = getLocalEntry(slug)
        const nextViews = Math.max(remoteViews, latestLocal.views)
        updateLocalEntry(slug, { views: nextViews })
        setState(prev => ({ ...prev, views: nextViews }))
      } catch (err) {
        if (err?.name === 'AbortError') return
        if (shouldIncrementView) {
          const updated = updateLocalEntry(slug, { views: local.views + 1 })
          setState(prev => ({ ...prev, views: updated.views }))
        }
      }
    }

    const syncLikes = async () => {
      try {
        const remoteLikes = await fetchCounter('get', `${slug}-likes`, controller.signal)
        if (controller.signal.aborted) return
        const latestLocal = getLocalEntry(slug)
        const nextLikes = Math.max(remoteLikes, latestLocal.likeSynced ? remoteLikes : latestLocal.likes)
        updateLocalEntry(slug, { likes: nextLikes })
        setState(prev => ({ ...prev, remoteLikes: nextLikes }))
      } catch {
        // Keep cached local count when offline or blocked
      }
    }

    syncViews()
    syncLikes()

    return () => {
      controller.abort()
    }
  }, [slug])

  const toggleLike = useCallback(async () => {
    const current = getLocalEntry(slug)

    if (current.liked) {
      if (current.likeSynced) {
        updateLocalEntry(slug, { liked: false })
        setState(prev => ({ ...prev, liked: false }))
      } else {
        const decremented = Math.max(0, current.likes - 1)
        updateLocalEntry(slug, { liked: false, likes: decremented })
        setState(prev => ({ ...prev, liked: false, remoteLikes: decremented }))
      }
      return
    }

    // Optimistic like
    const optimisticLikes = current.likeSynced ? current.likes : current.likes + 1
    updateLocalEntry(slug, { liked: true, likes: optimisticLikes })
    setState(prev => ({
      ...prev,
      liked: true,
      remoteLikes: prev.likeSynced ? prev.remoteLikes : prev.remoteLikes + 1,
    }))

    // Sync shared remote counter once per browser so toggling can't inflate counts
    if (!current.likeSynced) {
      try {
        const remoteLikes = await fetchCounter('hit', `${slug}-likes`)
        const latestLocal = getLocalEntry(slug)
        const syncedLikes = Math.max(remoteLikes, latestLocal.likes)
        updateLocalEntry(slug, { likes: syncedLikes, likeSynced: true })
        setState(prev => ({
          ...prev,
          remoteLikes: syncedLikes,
          likeSynced: true,
        }))
      } catch {
        // Keep optimistic local like persisted even when offline
      }
    }
  }, [slug])

  const displayedLikes =
    state.likeSynced && !state.liked
      ? Math.max(0, state.remoteLikes - 1)
      : Math.max(0, state.remoteLikes)

  return {
    readMinutes,
    views: state.views,
    likes: displayedLikes,
    liked: state.liked,
    toggleLike,
  }
}
