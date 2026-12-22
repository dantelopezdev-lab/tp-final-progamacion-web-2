import ContactPage from './pages/ContactPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">UPATECO SALTA</h1>
          <nav>
            <a href="#contact">Contacto</a>
            <a href="#map">Ubicación</a>
          </nav>
        </div>
      </header>

      <main>
        <ContactPage />
      </main>

      <footer className="footer">
        <p>© 2026 Universidad Upateco · Todos los derechos reservados</p>
      </footer>
    </div>
  )
}

export default App
