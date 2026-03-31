export default function SoundToggle({ enabled, onToggle }) {
  return (
    <button className={`sound-toggle ${enabled ? 'is-on' : ''}`} onClick={onToggle}>
      <span className="sound-toggle__dot" />
      Sound {enabled ? 'On' : 'Off'}
    </button>
  )
}
