import ContactForm from '../components/ContactForm'
import MapEmbed from '../components/MapEmbed'
import './ContactPage.css'

export default function ContactPage() {
  return (
    <section className="contact-page">
      {/* Hero banner */}
      <div className="hero">
        <div className="hero-content">
          <h1>Ponete en contacto con nosotros</h1>
          <p>
            ¿Tenés alguna consulta sobre la oferta académica, inscripciones o
            actividades universitarias? Completá el formulario o visitanos en
            nuestra sede.
          </p>
        </div>
      </div>

      {/* Main content: form + map side by side */}
      <div className="contact-layout">
        <ContactForm />
        <MapEmbed />
      </div>
    </section>
  )
}
