import { useState } from 'react'
import './Confirmacion.css'
import escudoFormulario from '../assets/escudo-boca-formulario.png'

function Confirmacion() {
  const [confirmado, setConfirmado] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setConfirmado(true)
  }

  return (
    <section className="confirmacion-card" aria-labelledby="confirmacion-title">
      <div className="confirmacion-card__header">
        <span className="confirmacion-card__icon" aria-hidden="true" />
        <h2 id="confirmacion-title">¿Me acompañás?</h2>
      </div>

      <img
        className="confirmacion-card__shield"
        src={escudoFormulario}
        alt=""
        aria-hidden="true"
      />

      <form className="confirmacion-card__form" onSubmit={handleSubmit}>
        <label className="confirmacion-card__field">
          <span>Nombre</span>
          <input type="text" name="nombre" placeholder="Tu nombre" autoComplete="given-name" />
        </label>

        <label className="confirmacion-card__field">
          <span>Apellido</span>
          <input type="text" name="apellido" placeholder="Tu apellido" autoComplete="family-name" />
        </label>

        <label className="confirmacion-card__field confirmacion-card__field--full">
          <span>Cantidad de invitados</span>
          <select name="invitados" defaultValue="">
            <option value="" disabled>
              Seleccionar
            </option>
            <option value="1">1 invitado</option>
            <option value="2">2 invitados</option>
            <option value="3">3 invitados</option>
            <option value="4">4 invitados</option>
            <option value="5">5 invitados</option>
          </select>
        </label>

        <button className="confirmacion-card__button" type="submit">
          <span aria-hidden="true">✓</span>
          <span>Confirmar asistencia</span>
        </button>
      </form>

      {confirmado && (
        <p className="confirmacion-card__thanks" role="status" aria-live="polite">
          ¡Gracias por confirmar!
        </p>
      )}
    </section>
  )
}

export default Confirmacion
