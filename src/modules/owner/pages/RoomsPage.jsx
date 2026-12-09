import '../styles/RoomsPage.css';
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
import { ownerRooms } from "../data/ownerData";

const rows = ownerRooms.map((room) => [
  room.name,
  room.hotel,
  room.capacity,
  room.price,
  room.status,
]);

export default function RoomsPage() {
  return (
    <OwnerLayout>
      <PageHeader
        title="Habitaciones"
        subtitle="Gestiona las habitaciones y sus tarifas."
        action={
          <Button as={Link} to="/propietario/habitaciones/nueva">
            + Agregar nuevo
          </Button>
        }
      />
      <DataTable
        title="Listado de Habitaciones"
        columns={["Habitación", "Hotel", "Capacidad", "Precio", "Estado"]}
        rows={rows}
        getDetailLink={(_, index) => `/propietario/habitaciones/${index + 1}`}
      />
    </OwnerLayout>
  );
}