import { Route, Routes } from "react-router"
import HomePage from "../pages/HomePage"
import HotelDetailPage from "../pages/HotelDetailPage"
import SearchPage from "../pages/SearchPage"

const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/hoteles" element={<SearchPage />} />
      <Route path="/hotel/:id" element={<HotelDetailPage />} />
    </Routes>
  )
}

export default PublicRoutes