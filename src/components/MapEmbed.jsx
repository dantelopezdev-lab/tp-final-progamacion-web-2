import './MapEmbed.css'

const MAP_SRC = 'https://www.google.com/maps?q=UPATECO%20Salta&output=embed'
const MAP_LINK = 'https://maps.app.goo.gl/P3vnJ1sxSzDc5GSj9?g_st=aw'

export default function MapEmbed() {
  return (
    <section className="map-wrapper" id="map" aria-labelledby="map-title">
      <div className="map-header">
        <div>
          <p className="map-eyebrow">UBICACIÓN</p>
          <h2 id="map-title">Universidad UPATECO</h2>
          <p className="map-description">
            Salta, Argentina · Mapa interactivo
          </p>
        </div>
      </div>

      <div className="map-container">
        <iframe
          title="Mapa de la Universidad UPATECO en Salta"
          src={MAP_SRC}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="map-footer">
        <p>Universidad Provincial de Administración, Tecnología y Oficios</p>
        <a
          className="map-link"
          href={MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir ubicación exacta en Google Maps
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
