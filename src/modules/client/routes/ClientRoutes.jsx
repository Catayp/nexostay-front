import { Route, Routes } from "react-router"
import BookingConfirmationPage from "../pages/BookingConfirmationPage"
import BookingDetailPage from "../pages/BookingDetailPage"
import BookingPaymentPage from "../pages/BookingPaymentPage"
import BookingsPage from "../pages/BookingsPage"
import CreateBookingPage from "../pages/CreateBookingPage"
import FavoritesPage from "../pages/FavoritesPage"
import ProfilePage from "../pages/ProfilePage"
import RequestOwnerPage from "../pages/RequestOwnerPage"

const ClientRoutes = () => (
  <Routes>
    <Route path="/cliente/hoteles/:hotelId/pago" element={<BookingPaymentPage />} />
    <Route path="/cliente/reservas/confirmacion" element={<BookingConfirmationPage />} />
    <Route path="/cliente/hoteles/:hotelId/reservar" element={<CreateBookingPage />} />
    <Route path="/cliente/perfil" element={<ProfilePage />} />
    <Route path="/cliente/solicitar-propietario" element={<RequestOwnerPage />} />
    <Route path="/cliente/reservas" element={<BookingsPage />} />
    <Route path="/cliente/reservas/:id" element={<BookingDetailPage />} />
    <Route path="/cliente/favoritos" element={<FavoritesPage />} />
  </Routes>
)

export default ClientRoutes
