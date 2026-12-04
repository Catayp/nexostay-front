import '../styles/admin.css';
import { NavLink } from "react-router"
import Brand from "../../common/components/Brand"

const links = [
  ["/admin/dashboard", "Dashboard"],
  ["/admin/usuarios", "Usuarios"],
  ["/admin/hoteles", "Hoteles"],
  ["/admin/contenido", "Contenidos"],
  ["/admin/reportes/datos", "Reportes Datos"],
  ["/admin/reportes/ventas", "Reportes Ventas"],
]

export default function AdminLayout({ children }) {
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
            <span>{["▦", "▤", "▣", "▧", "◷", "◇"][index]}</span>
            <span className="sh-label">{label}</span>
          </NavLink>
        ))}
        <div className="sh-sidebar-foot">
          Gerente General
          <br />
          StayHub
        </div>
      </aside>
      <div className="sh-main">
        <header className="sh-topbar">
          <strong>
            StayHub <span className="text-muted small">ADMIN</span>
          </strong>
          <span className="text-muted small">⌕ &nbsp; ♧ &nbsp; Administrador ▾</span>
        </header>
        <main className="sh-content">{children}</main>
      </div>
    </div>
  )
}