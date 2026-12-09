import '../styles/HotelsPage.css';
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
import { ownerHotels } from "../data/ownerData";

const rows = ownerHotels.map((hotel) => [
  hotel.name,
  hotel.location,
  hotel.rooms,
  hotel.rating,
  hotel.status,
]);

export default function HotelsPage() {
  return (
    <OwnerLayout>
      <PageHeader
        title="Mis Hoteles"
        subtitle="Administra tus alojamientos registrados."
        action={
          <Button as={Link} to="/propietario/hoteles/nuevo">
            + Agregar nuevo
          </Button>
        }
      />
      <DataTable
        title="Gestión de Hoteles"
        columns={["Hotel", "Ubicación", "Habitaciones", "Calificación", "Estado"]}
        rows={rows}
        getDetailLink={(_, index) => `/propietario/hoteles/${index + 1}`}
      />
    </OwnerLayout>
  );
}