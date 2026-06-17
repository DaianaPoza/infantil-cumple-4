import './Fecha.css'

function Fecha() {
  return (
    <article className="fecha-card" aria-label="Fecha del cumple">
      <div className="fecha-card__icon" aria-hidden="true">
        <span className="fecha-card__calendar" />
      </div>

      <p className="fecha-card__day">Sábado</p>
      <p className="fecha-card__number">22</p>
      <p className="fecha-card__month">Noviembre</p>

      <div className="fecha-card__time">
        <span className="fecha-card__clock" aria-hidden="true" />
        <span>16:00 hs</span>
      </div>
    </article>
  )
}

export default Fecha
