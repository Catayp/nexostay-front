import { Row, Col } from "react-bootstrap";
import ClientLayout from "../layouts/ClientLayout";
import PageHeader from "../../../common/components/PageHeader";
import HotelCard from "../../../common/components/HotelCard";
import { hotels } from "../../../common/data/mockData";
import hotel from "../../../../assets/hotel.jpeg";
export default function FavoritesPage() {
  return (
    <ClientLayout>
      <PageHeader
        title="Mis Favoritos"
        subtitle="Tus alojamientos guardados para futuras aventuras."
      />
      <Row className="g-4">
        {hotels.map((h, i) => (
          <Col md={6} key={i}>
            <HotelCard {...h} image={hotel} />
          </Col>
        ))}
      </Row>
    </ClientLayout>
  );
}
// import ModulePage from "../../common/components/ModulePage"

// const FavoritesPage = () => (
//   <ModulePage module="Cliente" title="Mis favoritos" />
// )

// export default FavoritesPage
