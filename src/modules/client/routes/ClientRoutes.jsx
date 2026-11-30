import { Route, Routes } from "react-router"
import BookingDetailPage from "../pages/BookingDetailPage"
import BookingsPage from "../pages/BookingsPage"
import FavoritesPage from "../pages/FavoritesPage"
import ProfilePage from "../pages/ProfilePage"

const ClientRoutes = () => (
  <Routes>
    <Route path="/cliente/perfil" element={<ProfilePage />} />
    <Route path="/cliente/reservas" element={<BookingsPage />} />
    <Route path="/cliente/reservas/:id" element={<BookingDetailPage />} />
    <Route path="/cliente/favoritos" element={<FavoritesPage />} />
  </Routes>
)

export default ClientRoutes
