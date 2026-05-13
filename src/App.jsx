import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import Home from './pages/Home'
import AmbalazaPregled from './pages/ambalaza/AmbalazaPregled'
import AmbalazaNova from './pages/ambalaza/AmbalazaNova'
import AmbalazaPromjena from './pages/ambalaza/AmbalazaPromjena'

function App() {

  return (
    <>
      <Izbornik />
      <Container>
        <Routes>
          <Route path={RouteNames.HOME} element={<Home />} />
          <Route path={RouteNames.AMBALAZA} element={<AmbalazaPregled />} />
          <Route path={RouteNames.AMBALAZA_NOVA} element={<AmbalazaNova />} />
          <Route path={RouteNames.AMBALAZA_PROMJENA} element={<AmbalazaPromjena />} />
        </Routes>
        <hr />
        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#6b7280' }}>
          &copy; WineBox Studio | <span>Denis Grgić</span> — Kutije za vina koja se pamte.
        </p>
      </Container>
    </>
  )
}

export default App
