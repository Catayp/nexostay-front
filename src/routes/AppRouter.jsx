import PublicRoutes from "../modules/public/routes/PublicRoutes"
import AuthRoutes from "../modules/auth/routes/AuthRoutes"
import ClientRoutes from "../modules/client/routes/ClientRoutes"
import OwnerRoutes from "../modules/owner/routes/OwnerRoutes"
import AdminRoutes from "../modules/admin/routes/AdminRoutes"

const AppRouter = () => {
  return (
    <>
      <PublicRoutes />
      <AuthRoutes />
      <ClientRoutes />
      <OwnerRoutes />
      <AdminRoutes />
    </>
  )
}

export default AppRouter