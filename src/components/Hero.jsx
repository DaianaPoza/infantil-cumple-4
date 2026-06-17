import './Hero.css'
import escudoBoca from '../assets/escudo-boca.png'
import pelota from '../assets/pelota-futbol.png'
import estadioBoca from '../assets/estadio-boca.png'

function Hero() {
  return (
    <section className="hero-card" aria-label="Invitacion de cumple Boca Juniors">
      <img className="hero-card__stadium" src={estadioBoca} alt="" aria-hidden="true" />
      <div className="hero-card__shade" />

      <div className="hero-card__content">
        <div className="hero-card__topline">
          <span>Te invito a mi cumple</span>
        </div>

        <div className="hero-card__main">
          <div className="hero-card__copy">
            <p className="hero-card__name">Ciro</p>
            <p className="hero-card__kicker">Cumplo</p>
            <h1 className="hero-card__age" aria-label="8 años">
              <span className="hero-card__number">8</span>
              <span className="hero-card__years">años</span>
            </h1>
            <p className="hero-card__message">
              Te espero para festejar juntos una tarde llena de juegos y diversion
            </p>
          </div>

          <div className="hero-card__badge" aria-hidden="true">
            <span className="hero-card__badge-glow" />
            <img src={escudoBoca} alt="" />
          </div>
        </div>
      </div>

      <img className="hero-card__ball" src={pelota} alt="" aria-hidden="true" />
      <div className="hero-card__confetti hero-card__confetti--one" />
      <div className="hero-card__confetti hero-card__confetti--two" />
      <div className="hero-card__confetti hero-card__confetti--three" />
    </section>
  )
}

export default Hero
