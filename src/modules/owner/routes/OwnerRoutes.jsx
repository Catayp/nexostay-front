import { Route, Routes } from "react-router"
import AvailabilityPage from "../pages/AvailabilityPage"
import BookingsPage from "../pages/BookingsPage"
import DashboardPage from "../pages/DashboardPage"
import FinancesPage from "../pages/FinancesPage"
import HotelsPage from "../pages/HotelsPage"
import ReviewsPage from "../pages/ReviewsPage"
import RoomsPage from "../pages/RoomsPage"
import ServicesPage from "../pages/ServicesPage"
import StatisticsPage from "../pages/StatisticsPage"

const OwnerRoutes = () => (
  <Routes>
    <Route path="/propietario/dashboard" element={<DashboardPage />} />
    <Route path="/propietario/hoteles" element={<HotelsPage />} />
    <Route path="/propietario/habitaciones" element={<RoomsPage />} />
    <Route path="/propietario/reservas" element={<BookingsPage />} />
    <Route path="/propietario/disponibilidad" element={<AvailabilityPage />} />
    <Route path="/propietario/servicios" element={<ServicesPage />} />
    <Route path="/propietario/finanzas" element={<FinancesPage />} />
    <Route path="/propietario/estadisticas" element={<StatisticsPage />} />
    <Route path="/propietario/resenas" element={<ReviewsPage />} />
  </Routes>
)

export default OwnerRoutes
