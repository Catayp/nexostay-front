import "../styles/BookingsPage.css";
import { Card, Table, Button } from "react-bootstrap";
import ClientLayout from "../layouts/ClientLayout";
import PageHeader from "../../common/components/PageHeader";
import StatusBadge from "../../common/components/StatusBadge";
import { bookings } from "../../../data/mockData";
import { Link } from "react-router";
export default function BookingsPage() {
  return (
    <ClientLayout>
      <PageHeader
        title="Mis Reservas"
        subtitle="Consulta y administra tus próximas estadías y reservas anteriores."
      />
      <Card className="p-4">
        <div className="mb-3 text-primary fw-bold">
          Próximas reservas - Historial - Canceladas
        </div>
        <Table responsive hover className="sh-table">
          <thead>
            <tr>
              {[
                "Reserva",
                "Alojamiento",
                "Check-in",
                "Check-out",
                "Total",
                "Estado",
                "",
              ].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.map((r, i) => (
              <tr key={i}>
                <td>{r[0]}</td>
                <td>{r[2]}</td>
                <td>{r[3]}</td>
                <td>{r[4]}</td>
                <td>{r[5]}</td>
                <td>
                  <StatusBadge value={r[6]} />
                </td>
                <td>
                  <Link to={`/cliente/reservas/${i}`} className="text-decoration-none">
                    <Button variant="outline-primary" size="sm">
                      Ver detalle
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </ClientLayout>
  );
}

// import ModulePage from "../../common/components/ModulePage"

// const BookingsPage = () => (
//   <ModulePage module="Cliente" title="Mis reservas" />
// )

// export default BookingsPage
