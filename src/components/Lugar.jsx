import './Lugar.css'

const googleMapsUrl = 'https://google.com/maps?vet=10CAAQoqAOahcKEwjYoJOpiI-VAxUAAAAAHQAAAAAQDA..i&rlz=1C5CHFA_enAR968AR968&pvq=Cg0vZy8xMWI2X3k1Z3pxIhwKFnNhbGEgZGUgZmllc3RhIGtha3VtYW4QAhgD&lqi=CiNzYWxhIGRlIGZpZXN0YSBrYWt1bWFuIGJ1ZW5vcyBhaXJlc0jW98r-m6qAgAhaMxAAEAEQAhADGAMYBBgFIiNzYWxhIGRlIGZpZXN0YSBrYWt1bWFuIGJ1ZW5vcyBhaXJlc5IBFmZ1bmN0aW9uX3Jvb21fZmFjaWxpdHmaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMnBHTWxKRVVsSlNNV1JVWTBWV2VHTnViRFZTYWxrd1lqQkdXVTR4UlJBQvoBBAgAEEk&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=ar&sa=X&ftid=0x95bcca31400b63a5:0x1c8cc5021cffbf88'

function Lugar() {
  return (
    <article className="lugar-card" aria-label="Lugar del cumple">
      <div className="lugar-card__icon" aria-hidden="true">
        <span className="lugar-card__pin" />
      </div>

      <p className="lugar-card__title">Lugar</p>
      <address className="lugar-card__address">
        <span>Salón Infantil Kakumba</span>
        <span>Av. Directorio 1392 </span>
      </address>

      <a
        className="lugar-card__button"
        href={googleMapsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Ver ubicación del salón en Google Maps"
      >
        <span className="lugar-card__button-pin" aria-hidden="true" />
        <span>Ver ubicación</span>
      </a>
    </article>
  )
}

export default Lugar
