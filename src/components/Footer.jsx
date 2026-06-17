import './Footer.css'
import footerEstadio from '../assets/estadio-boca.png'
import footerGuirnalda from '../assets/footer-guirnalda-boca.png'

function Footer() {
  return (
    <footer className="footer-card" aria-label="Cierre de la invitacion">
      <img className="footer-card__garland" src={footerGuirnalda} alt="" aria-hidden="true" />
      <div className="footer-card__scene">
        <img className="footer-card__stadium" src={footerEstadio} alt="" aria-hidden="true" />
        <div className="footer-card__overlay" />
        <p>¡¡Te espero!!</p>
      </div>
    </footer>
  )
}

export default Footer
