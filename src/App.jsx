import ContactPage from './pages/ContactPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <a className="logo" href="#inicio">
            UPATECO SALTA
          </a>
          <nav>
            <a href="#map">Ver ubicación</a>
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
