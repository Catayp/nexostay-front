import { Route, Routes } from "react-router"
import LoginPage from "../pages/LoginPage"
import RecoveryPage from "../pages/RecoveryPage"
import RegisterPage from "../pages/RegisterPage"

const AuthRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/registro" element={<RegisterPage />} />
    <Route path="/recuperar-contrasena" element={<RecoveryPage />} />
  </Routes>
)

export default AuthRoutes
