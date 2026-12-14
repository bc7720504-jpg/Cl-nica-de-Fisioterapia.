import { Link } from 'react-router-dom'
import './MenuLateral.css'

function MenuLateral() {
  return (
    <aside className="menu-lateral">
      <h2>Menu</h2>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/pacientes">Pacientes</Link></li>
        <li><Link to="/medicos">Médicos</Link></li>
        <li><Link to="/">Sair</Link></li>
      </ul>
    </aside>
  )
}

export default MenuLateral
