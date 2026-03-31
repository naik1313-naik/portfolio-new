import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Preloader from './components/Preloader'
import AchievementModal from './components/AchievementModal'
import ProjectModal from './components/ProjectModal'
import SoundToggle from './components/SoundToggle'
import StoryOverlay from './components/StoryOverlay'
import { achievements } from './data/achievements'
import { projects } from './data/projects'
import { useCustomCursor } from './hooks/useCustomCursor'
import { useSoundDesign } from './hooks/useSoundDesign'

const SceneExperience = lazy(() => import('./components/SceneExperience'))

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [progress, setProgress] = useState(0)
  const [loadProgress, setLoadProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [activeAchievement, setActiveAchievement] = useState(null)
  const scrollTrackRef = useRef(null)
  const cursorRef = useCustomCursor()
  const { enabled, setEnabled, playHover, playClick } = useSoundDesign()

  useEffect(() => {
    let timer = 0

    timer = window.setInterval(() => {
      setLoadProgress((value) => {
        const nextValue = Math.min(value + Math.random() * 13, 100)
        if (nextValue >= 100) {
          window.clearInterval(timer)
          window.setTimeout(() => setIsLoaded(true), 450)
        }
        return Math.round(nextValue)
      })
    }, 110)

    return () => window.clearInterval(timer)
  }, [])

  useLayoutEffect(() => {
    if (!isLoaded || !scrollTrackRef.current) {
      return undefined
    }

    const context = gsap.context(() => {
      gsap.fromTo('.scene-shell', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.3, ease: 'power2.out' })

      gsap.fromTo(
        '.story-panel',
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          stagger: 0.12,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: scrollTrackRef.current,
            start: 'top top',
            end: '20% top',
            scrub: 1,
          },
        },
      )

      ScrollTrigger.create({
        trigger: scrollTrackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        onUpdate: (instance) => {
          setProgress(instance.progress)
        },
      })
    })

    return () => context.revert()
  }, [isLoaded])

  const activeProjectData = useMemo(
    () => projects.find((project) => project.id === activeProject) ?? null,
    [activeProject],
  )

  const activeAchievementData = useMemo(
    () => achievements.find((achievement) => achievement.id === activeAchievement) ?? null,
    [activeAchievement],
  )

  return (
    <main className="app-shell">
      {!isLoaded && <Preloader progress={loadProgress} done={isLoaded} />}

      <div className={`scene-shell ${isLoaded ? 'is-ready' : ''}`}>
        <Suspense fallback={null}>
          <SceneExperience
            progress={progress}
            projects={projects}
            achievements={achievements}
            activeProject={activeProjectData}
            activeAchievement={activeAchievementData}
            onSelectProject={(project) => {
              playClick()
              setActiveProject(project.id)
            }}
            onSelectAchievement={(achievement) => {
              playClick()
              setActiveAchievement(achievement.id)
            }}
            onAchievementHover={() => playHover()}
            onProjectHover={() => playHover()}
            onProjectHoverOut={() => {}}
          />
        </Suspense>

        <StoryOverlay progress={progress} />

        <SoundToggle enabled={enabled} onToggle={() => setEnabled((value) => !value)} />

        <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />
      </div>

      <div ref={scrollTrackRef} className="scroll-track" aria-hidden="true">
        <section className="scroll-track__step" />
        <section className="scroll-track__step" />
        <section className="scroll-track__step" />
        <section className="scroll-track__step" />
      </div>

      <ProjectModal project={activeProjectData} onClose={() => setActiveProject(null)} />
      <AchievementModal achievement={activeAchievementData} onClose={() => setActiveAchievement(null)} />
    </main>
  )
}

export default App
