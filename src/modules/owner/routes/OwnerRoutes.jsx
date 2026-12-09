import { Route, Routes } from "react-router"
import AvailabilityPage from "../pages/AvailabilityPage"
import BookingsPage from "../pages/BookingsPage"
import DashboardPage from "../pages/DashboardPage"
import FinancesPage from "../pages/FinancesPage"
import HotelFormPage from "../pages/HotelFormPage"
import HotelsPage from "../pages/HotelsPage"
import HotelDetailPage from "../pages/HotelDetailPage"
import RoomDetailPage from "../pages/RoomDetailPage"
import RoomFormPage from "../pages/RoomFormPage"
import ReviewsPage from "../pages/ReviewsPage"
import RoomsPage from "../pages/RoomsPage"
import ServiceDetailPage from "../pages/ServiceDetailPage"
import ServiceFormPage from "../pages/ServiceFormPage"
import ServicesPage from "../pages/ServicesPage"
import StatisticsPage from "../pages/StatisticsPage"

const OwnerRoutes = () => (
  <Routes>
    <Route path="/propietario/dashboard" element={<DashboardPage />} />
    <Route path="/propietario/hoteles/nuevo" element={<HotelFormPage />} />
    <Route path="/propietario/hoteles/:id" element={<HotelDetailPage />} />
    <Route path="/propietario/hoteles" element={<HotelsPage />} />
    <Route path="/propietario/habitaciones/nueva" element={<RoomFormPage />} />
    <Route path="/propietario/habitaciones/:id" element={<RoomDetailPage />} />
    <Route path="/propietario/habitaciones" element={<RoomsPage />} />
    <Route path="/propietario/reservas" element={<BookingsPage />} />
    <Route path="/propietario/disponibilidad" element={<AvailabilityPage />} />
    <Route path="/propietario/servicios/nuevo" element={<ServiceFormPage />} />
    <Route path="/propietario/servicios/:id" element={<ServiceDetailPage />} />
    <Route path="/propietario/servicios" element={<ServicesPage />} />
    <Route path="/propietario/finanzas" element={<FinancesPage />} />
    <Route path="/propietario/estadisticas" element={<StatisticsPage />} />
    <Route path="/propietario/resenas" element={<ReviewsPage />} />
  </Routes>
)

export default OwnerRoutes
