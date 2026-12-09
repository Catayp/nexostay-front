import { Card, Badge, Button } from "react-bootstrap";
import { Link } from "react-router";
export default function HotelCard({
  name = "Grand Marina Resort & Spa",
  location = "Cancún, México",
  price = "$189",
  image,
  showAction = true,
}) {
  return (
    <Card className="sh-tile">
      <div className="position-relative">
        {image ? (
          <Card.Img
            variant="top"
            className="sh-image"
            src={image}
            alt={name}
          />
        ) : (
          <div className="sh-placeholder">StayHub</div>
        )}
        <Badge
          bg="light"
          text="dark"
          className="position-absolute top-0 end-0 m-3"
        >
          ★ 4.9
        </Badge>
      </div>
      <Card.Body>
        <h6 className="fw-bold">{name}</h6>
        <p className="text-muted small mb-2">⌖ {location}</p>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <strong className="sh-price">{price}</strong>
            <small className="text-muted"> / noche</small>
          </div>
          {showAction && (
            <Link to={`/hotel/${name}`} className="text-decoration-none">
              <Button className="sh-card-action" size="sm">
                Ver hotel
              </Button>
            </Link>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
