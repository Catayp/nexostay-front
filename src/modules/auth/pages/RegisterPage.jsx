import { Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
export default function RegisterPage() {
  return (
    <AuthLayout>
      <div className="text-center mb-4">
        <h3>Únete a StayHub</h3>
        <p className="text-muted small">
          Completa tus datos para crear tu cuenta gratuita
        </p>
      </div>
      {[
        "Nombre completo",
        "Correo electrónico",
        "Contraseña",
        "Confirmar contraseña",
      ].map((x, i) => (
        <Form.Group key={i} className="mb-3">
          <Form.Label className="sh-form-label">{x}</Form.Label>
          <Form.Control
            type={x.toLowerCase().includes("contraseña") ? "password" : "text"}
            placeholder={x}
            readOnly
          />
        </Form.Group>
      ))}
      <Button className="w-100 py-2">Crear cuenta</Button>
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

// const RegisterPage = () => (
//   <ModulePage module="Autenticación" title="Crear cuenta" />
// )

// export default RegisterPage
