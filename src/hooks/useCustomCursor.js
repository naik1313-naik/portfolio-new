import { useEffect, useRef } from 'react'

export function useCustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) {
      return undefined
    }

    let mouseX = window.innerWidth * 0.5
    let mouseY = window.innerHeight * 0.5
    let renderX = mouseX
    let renderY = mouseY
    let raf = 0

    const animate = () => {
      renderX += (mouseX - renderX) * 0.18
      renderY += (mouseY - renderY) * 0.18
      cursor.style.transform = `translate3d(${renderX}px, ${renderY}px, 0)`
      raf = requestAnimationFrame(animate)
    }

    const onMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
    }

    const onDown = () => cursor.classList.add('is-pressed')
    const onUp = () => cursor.classList.remove('is-pressed')
    const onLeave = () => cursor.classList.add('is-hidden')
    const onEnter = () => cursor.classList.remove('is-hidden')

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('mouseenter', onEnter)

    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return cursorRef
}
