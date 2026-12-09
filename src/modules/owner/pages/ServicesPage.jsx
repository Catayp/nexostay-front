import '../styles/ServicesPage.css';
import { Button } from "react-bootstrap";
import { Link } from "react-router";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
import { ownerServices } from "../data/ownerData";

const rows = ownerServices.map((service) => [
  service.name,
  service.description,
  service.price,
  service.availability,
  service.status,
]);

export default function ServicesPage() {
  return (
    <OwnerLayout>
      <PageHeader
        title="Servicios Adicionales"
        subtitle="Gestiona los servicios que ofrece tu alojamiento."
        action={
          <Button as={Link} to="/propietario/servicios/nuevo">
            + Agregar nuevo
          </Button>
        }
      />
      <DataTable
        title="Servicios registrados"
        columns={["Servicio", "Descripción", "Precio", "Disponibilidad", "Estado"]}
        rows={rows}
        getDetailLink={(_, index) => `/propietario/servicios/${index + 1}`}
      />
    </OwnerLayout>
  );
}