import { Route, Routes } from "react-router"
import ContentPage from "../pages/ContentPage"
import DashboardPage from "../pages/DashboardPage"
import DataReportsPage from "../pages/DataReportsPage"
import HotelDetailPage from "../pages/HotelDetailPage"
import HotelsPage from "../pages/HotelsPage"
import SalesReportsPage from "../pages/SalesReportsPage"
import UsersPage from "../pages/UsersPage"

const AdminRoutes = () => (
  <Routes>
    <Route path="/admin/dashboard" element={<DashboardPage />} />
    <Route path="/admin/usuarios" element={<UsersPage />} />
    <Route path="/admin/hoteles" element={<HotelsPage />} />
    <Route path="/admin/hoteles/:id" element={<HotelDetailPage />} />
    <Route path="/admin/contenido" element={<ContentPage />} />
    <Route path="/admin/reportes/datos" element={<DataReportsPage />} />
    <Route path="/admin/reportes/ventas" element={<SalesReportsPage />} />
  </Routes>
)

export default AdminRoutes
