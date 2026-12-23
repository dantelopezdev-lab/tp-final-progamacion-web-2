import MapEmbed from '../components/MapEmbed'
import './ContactPage.css'

export default function ContactPage() {
  return (
    <section className="location-page" id="inicio">
      <div className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">UNIVERSIDAD UPATECO · SALTA</p>
          <h1>Encontrá UPATECO en el mapa</h1>
          <p>
            Explorá la ubicación de la Universidad Provincial de Administración,
            Tecnología y Oficios de Salta.
          </p>
        </div>
      </div>

      <div className="location-content">
        <MapEmbed />
      </div>
    </section>
  )
}
