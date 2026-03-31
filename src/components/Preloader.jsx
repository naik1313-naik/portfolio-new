export default function Preloader({ progress, done }) {
  return (
    <div className={`preloader ${done ? 'is-done' : ''}`}>
      <div className="preloader__noise" />
      <p className="preloader__label">Entering My World...</p>
      <h1 className="preloader__title">SUMEET NAIK</h1>
      <div className="preloader__track" role="progressbar" aria-valuenow={progress}>
        <span className="preloader__bar" style={{ width: `${progress}%` }} />
      </div>
      <p className="preloader__percent">{progress}%</p>
    </div>
  )
}
