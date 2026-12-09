import "../styles/HotelsPage.css";
import AdminLayout from "../layouts/AdminLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
import { managedHotels } from "../../common/data/mockData";
export default function HotelsPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Gestión de Hoteles"
        subtitle="Supervisa y aprueba los alojamientos de la plataforma."
      
      />
      <DataTable
        title="Hoteles registrados"
        columns={[
          "Hotel",
          "Ubicación",
          "Habitaciones",
          "Calificación",
          "Estado",
        ]}
        rows={managedHotels}
        getDetailLink={(_, index) => `/admin/hoteles/${index + 1}`}
      />
    </AdminLayout>
  );
}
