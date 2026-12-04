import '../styles/owner.css';
import { NavLink } from "react-router"
import Brand from "../../common/components/Brand"

const links = [
  ["/propietario/dashboard", "Dashboard"],
  ["/propietario/hoteles", "Mis Hoteles"],
  ["/propietario/habitaciones", "Habitaciones"],
  ["/propietario/reservas", "Reservas"],
  ["/propietario/disponibilidad", "Disponibilidad"],
  ["/propietario/servicios", "Servicios"],
  ["/propietario/finanzas", "Finanzas"],
  ["/propietario/estadisticas", "Estadísticas"],
  ["/propietario/resenas", "Reseñas"],
]

export default function OwnerLayout({ children }) {
  return (
    <div className="sh-app sh-workspace">
      <aside className="sh-sidebar">
        <div className="sh-brand">
          <Brand />
        </div>
        {links.map(([url, label], index) => (
          <NavLink
            key={url}
            to={url}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <span>{["▦", "▤", "▣", "▧", "◷", "◇", "＄", "▥", "★"][index]}</span>
            <span className="sh-label">{label}</span>
          </NavLink>
        ))}
        <div className="sh-sidebar-foot">
          Propietario Hotelero
          <br />
          StayHub
        </div>
      </aside>
      <div className="sh-main">
        <header className="sh-topbar">
          <strong>
            StayHub <span className="text-muted small">OWNER</span>
          </strong>
          <span className="text-muted small">⌕ &nbsp; ♧ &nbsp; Administrador ▾</span>
        </header>
        <main className="sh-content">{children}</main>
      </div>
    </div>
  )
}