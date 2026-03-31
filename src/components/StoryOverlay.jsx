import { useEffect, useState } from 'react'

const sceneMeta = [
  {
    id: 'intro',
    title: 'Scene 1 / Introduction',
    body: 'Personal identity, immersive visuals, and meaningful motion design in one cinematic portfolio.',
    anchor: 0.05,
  },
  {
    id: 'achievements',
    title: 'Scene 2 / Achievements',
    body: 'Hover over the 3D cards to reveal depth and click to open full details for each milestone.',
    anchor: 0.33,
  },
  {
    id: 'projects',
    title: 'Scene 3 / Projects',
    body: 'Explore a floating project carousel with tags and click to zoom into each project narrative.',
    anchor: 0.63,
  },
  {
    id: 'contact',
    title: 'Scene 4 / Contact',
    body: 'Let us create future-facing products together - brand-ready, motion-rich, and unforgettable.',
    anchor: 0.9,
  },
]

function isActive(progress, anchor) {
  return Math.abs(progress - anchor) < 0.17
}

export default function StoryOverlay({ progress }) {
  const typingTarget = "Hi, I'm NAIKSHAEB - I build immersive digital experiences"
  const [typedText, setTypedText] = useState('')

  useEffect(() => {
    let frame = 0
    const interval = window.setInterval(() => {
      frame += 1
      setTypedText(typingTarget.slice(0, frame))
      if (frame >= typingTarget.length) {
        window.clearInterval(interval)
      }
    }, 38)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="story-overlay">
      <header className="brand-nav">
        <div className="brand-nav__identity">
          <img src="/profile.png" alt="NAIKSHAEB" className="brand-nav__avatar" />
          <div>
            <p className="brand-nav__name">NAIKSHAEB</p>
            <p className="brand-nav__title">Creative Developer and Brand Storyteller</p>
          </div>
        </div>
      </header>

      <section className="hero-card">
        <div className="hero-card__image-wrap">
          <img src="/profile.png" alt="NAIKSHAEB profile" className="hero-card__image" />
        </div>
        <p className="hero-card__eyebrow">Personal Brand Experience</p>
        <h1 className="hero-card__title">NAIKSHAEB</h1>
        <p className="hero-card__role">Senior Creative Developer</p>
        <p className="hero-card__typing">{typedText}</p>
      </section>

      {sceneMeta.map((scene) => (
        <section
          key={scene.id}
          className={`story-panel story-panel--${scene.id} ${isActive(progress, scene.anchor) ? 'is-active' : ''}`}
          style={{ '--panel-accent': `${scene.anchor * 360}deg` }}
        >
          <p className="story-panel__title">{scene.title}</p>
          <p className="story-panel__body">{scene.body}</p>
        </section>
      ))}

      <section className="contact-panel">
        <p className="contact-panel__eyebrow">Contact</p>
        <h2>Let&apos;s Work Together</h2>
        <a href="mailto:sumeetnaik2005@gmail.com" className="contact-panel__item">
          <span className="contact-panel__icon">@</span> sumeetnaik2005@gmail.com
        </a>
        <a href="tel:+919741684007" className="contact-panel__item">
          <span className="contact-panel__icon">#</span> +91 97416 84007
        </a>
        <a
          href="https://www.linkedin.com/in/sumeet-naik-engeneering-student?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noreferrer"
          className="contact-panel__item"
        >
          <span className="contact-panel__icon">in</span> LinkedIn
        </a>
        <a
          href="https://www.instagram.com/naiksaheb_1113?igsh=cHcyMXhhYWZyaW9v"
          target="_blank"
          rel="noreferrer"
          className="contact-panel__item"
        >
          <span className="contact-panel__icon">ig</span> Instagram
        </a>
      </section>

      <div className="story-signature glitch" data-text="NAIKSHAEB">
        NAIKSHAEB
      </div>
    </div>
  )
}
