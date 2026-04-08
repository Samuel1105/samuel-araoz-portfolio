import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import HomePage       from './pages/HomePage'
import AboutPage      from './pages/AboutPage'
import ExperiencePage from './pages/ExperiencePage'
import ProjectsPage   from './pages/ProjectsPage'
import SkillsPage     from './pages/SkillsPage'
import ContactPage    from './pages/ContactPage'

function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div style={{ background: '#080808', color: '#fff', fontFamily: "'Outfit', sans-serif", minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar isHome={isHome} />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/"            element={<HomePage />}       />
          <Route path="/sobre-mi"    element={<AboutPage />}      />
          <Route path="/experiencia" element={<ExperiencePage />} />
          <Route path="/proyectos"   element={<ProjectsPage />}   />
          <Route path="/habilidades" element={<SkillsPage />}     />
          <Route path="/contacto"    element={<ContactPage />}    />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
