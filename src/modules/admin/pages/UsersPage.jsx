import "../styles/UsersPage.css";
import { Button } from "react-bootstrap";
import AdminLayout from "../layouts/AdminLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
import { users } from "../../common/data/mockData";
export default function UsersPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Gestión de Usuarios"
        subtitle="Administra los usuarios registrados en la plataforma."
        action={<Button>+ Nuevo registro</Button>}
      />
      <DataTable
        title="Usuarios registrados"
        columns={["Nombre", "Correo", "Rol", "Fecha registro", "Estado"]}
        rows={users}
      />
    </AdminLayout>
  );
}
