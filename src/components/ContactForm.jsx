import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './ContactForm.css'

const SERVICE_ID  = 'service_rj9b68m'
const TEMPLATE_ID = 'template_8gmgcfk'
const PUBLIC_KEY  = 'NH0njNGdL6rNkkLau'

export default function ContactForm() {
  const form = useRef()
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form.current,
        { publicKey: PUBLIC_KEY }
      )

      setStatus('success')
      form.current.reset()
      setTimeout(() => setStatus('idle'), 5000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <div className="contact-form-wrapper" id="contact">
      <div className="form-header">
        <h2>Envianos un mensaje</h2>
        <p>Completá el formulario y te respondemos a la brevedad.</p>
      </div>

      <form ref={form} onSubmit={handleSubmit} className="contact-form" noValidate>
        <div className="form-group">
          <label htmlFor="user_name">Nombre completo</label>
          <input
            id="user_name"
            type="text"
            name="user_name"
            placeholder="Ej: Juan Pérez"
            required
            minLength={3}
          />
        </div>

        <div className="form-group">
          <label htmlFor="user_email">Correo electrónico</label>
          <input
            id="user_email"
            type="email"
            name="user_email"
            placeholder="tu@email.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject">Asunto</label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="¿Sobre qué querés consultarnos?"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Mensaje</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Escribí tu mensaje aquí..."
            required
            minLength={10}
          />
        </div>

        <button
          type="submit"
          className={`submit-btn ${status}`}
          disabled={status === 'sending'}
        >
          {status === 'sending' && <span className="spinner" />}
          {status === 'idle'    && '✉️  Enviar mensaje'}
          {status === 'sending' && 'Enviando...'}
          {status === 'success' && '✅ ¡Mensaje enviado!'}
          {status === 'error'   && '❌ Error al enviar'}
        </button>
      </form>
    </div>
  )
}
