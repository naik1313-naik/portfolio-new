export default function AchievementModal({ achievement, onClose }) {
  if (!achievement) {
    return null
  }

  return (
    <div className="achievement-modal" onClick={onClose}>
      <article className="achievement-modal__card" onClick={(event) => event.stopPropagation()}>
        <button className="achievement-modal__close" onClick={onClose}>
          Close
        </button>
        <p className="achievement-modal__kicker">Achievement</p>
        <h2>{achievement.title}</h2>
        <h3>{achievement.year}</h3>
        <p>{achievement.description}</p>
        <p className="achievement-modal__details">{achievement.details}</p>
      </article>
    </div>
  )
}
