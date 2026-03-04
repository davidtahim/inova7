import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <span className="header-logo">🚀</span>
        <span className="header-title">Inova7</span>
        <span className="header-subtitle">Hub de Inovação · Uni7</span>
      </div>
      <nav className="header-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Dashboard
        </NavLink>
        <NavLink to="/atividades" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Atividades
        </NavLink>
        <NavLink to="/atividades/nova" className={({ isActive }) => (isActive ? 'nav-link active btn-new' : 'nav-link btn-new')}>
          + Nova Atividade
        </NavLink>
      </nav>
    </header>
  )
}
