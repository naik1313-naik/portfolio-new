import { useCallback, useEffect, useRef, useState } from 'react'

export function useSoundDesign() {
  const ambientRef = useRef(null)
  const hoverRef = useRef(null)
  const clickRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    ambientRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/03/15/audio_2146f18a6f.mp3?filename=ambient-sci-fi-11024.mp3')
    ambientRef.current.loop = true
    ambientRef.current.volume = 0.14

    hoverRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/03/10/audio_8526a8d8b3.mp3?filename=hover-click-110595.mp3')
    hoverRef.current.volume = 0.15

    clickRef.current = new Audio('https://cdn.pixabay.com/download/audio/2023/02/28/audio_1cab4f11b2.mp3?filename=click-124467.mp3')
    clickRef.current.volume = 0.22

    return () => {
      if (ambientRef.current) {
        ambientRef.current.pause()
      }
    }
  }, [])

  useEffect(() => {
    const ambient = ambientRef.current
    if (!ambient) {
      return
    }

    if (enabled) {
      ambient.play().catch(() => {})
    } else {
      ambient.pause()
      ambient.currentTime = 0
    }
  }, [enabled])

  const playHover = useCallback(() => {
    if (!enabled || !hoverRef.current) {
      return
    }
    hoverRef.current.currentTime = 0
    hoverRef.current.play().catch(() => {})
  }, [enabled])

  const playClick = useCallback(() => {
    if (!enabled || !clickRef.current) {
      return
    }
    clickRef.current.currentTime = 0
    clickRef.current.play().catch(() => {})
  }, [enabled])

  return {
    enabled,
    setEnabled,
    playHover,
    playClick,
  }
}
