import "../styles/BookingsPage.css";
// import { Button } from "react-bootstrap";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
import { bookings } from "../../common/data/mockData";
export default function BookingsPage() {
  return (
    <OwnerLayout>
      <PageHeader
        title="Lista de Reservas"
        subtitle="Monitorea y gestiona las reservas de tus huéspedes."
        
      />
      <DataTable
        title="Reservas recientes"
        columns={[
          "Reserva",
          "Huésped",
          "Hotel",
          "Check-in",
          "Check-out",
          "Total",
          "Estado",
        ]}
        rows={bookings}
      />
    </OwnerLayout>
  );
}
