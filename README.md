# Sitio de Contacto – Universidad Upateco

Sitio web construido con **React + Vite** que incluye:

- Formulario de contacto funcional mediante **EmailJS**
- Mapa embebido de **Google Maps** con la ubicación de la Universidad Upateco (Tartagal, Salta)

---

## 🚀 Instalación y uso

```bash
npm install
npm run dev
```

---

## ✉️ Configurar EmailJS

1. Creá una cuenta en [https://www.emailjs.com](https://www.emailjs.com)
2. Creá un **Service** (Gmail, Outlook, etc.) y copiá el `Service ID`
3. Creá un **Email Template** con las variables:
   - `{{user_name}}` – nombre del remitente
   - `{{user_email}}` – email del remitente
   - `{{subject}}` – asunto
   - `{{message}}` – cuerpo del mensaje
4. Copiá el `Template ID` y tu `Public Key` (en Account → API Keys)
5. En `src/components/ContactForm.jsx`, configura los valores de tu cuenta:

```js
const SERVICE_ID  = 'tu_service_id'
const TEMPLATE_ID = 'tu_template_id'
const PUBLIC_KEY  = 'tu_public_key'
```

El formulario envía los campos `user_name`, `user_email`, `subject` y `message`; usa esos nombres en la plantilla de EmailJS.

---

## 🏗️ Build para producción

```bash
npm run build
```

Los archivos quedan en `/dist`.

---

## 📦 Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | UI |
| Vite 8 | Bundler |
| @emailjs/browser | Envío de emails |
| Google Maps Embed API | Mapa de ubicación |
