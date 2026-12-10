import "../styles/auth.css";
import { Card } from "react-bootstrap";
import { Link } from "react-router";
import Brand from "../../common/components/Brand";
export default function AuthLayout({ children, className = "" }) {
  return (
    <div className={`sh-app sh-auth ${className}`}>
      <Card>
        <Card.Body className="p-3 p-md-4">
          <div className="text-center mb-4">
            <Link to="/" className="text-decoration-none">
              <Brand />
            </Link>
          </div>
          {children}
        </Card.Body>
      </Card>
    </div>
  );
}
