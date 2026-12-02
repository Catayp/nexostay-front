import { Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
export default function RecoveryPage() {
  return (
    <AuthLayout>
      <div className="text-center mb-4">
        <h3>¿Olvidaste tu contraseña?</h3>
        <p className="text-muted small">
          Escribe tu correo electrónico y te enviaremos un enlace para
          restablecerla
        </p>
      </div>
      {["Correo electrónico"].map((x, i) => (
        <Form.Group key={i} className="mb-3">
          <Form.Label className="sh-form-label">{x}</Form.Label>
          <Form.Control
            type={x.toLowerCase().includes("contraseña") ? "password" : "text"}
            placeholder={x}
            readOnly
          />
        </Form.Group>
      ))}
      <Button className="w-100 py-2">Enviar enlace de recuperación</Button>
      <p className="text-center small mt-3 text-muted">
        ¿Ya tienes cuenta?{" "}
        <Link to="/login" className="text-primary">
          Inicia sesión
        </Link>
      </p>
    </AuthLayout>
  );
}

// import ModulePage from "../../common/components/ModulePage"

// const RecoveryPage = () => (
//   <ModulePage module="Autenticación" title="Recuperar contraseña" />
// )

// export default RecoveryPage
