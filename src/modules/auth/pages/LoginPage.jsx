import { Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="text-center mb-4">
        <h3>¡Bienvenido de nuevo!</h3>
        <p className="text-muted small">
          Ingresa tus credenciales para acceder
        </p>
      </div>
      {["Correo electrónico", "Contraseña"].map((x, i) => (
        <Form.Group key={i} className="mb-3">
          <Form.Label className="sh-form-label">{x}</Form.Label>
          <Form.Control
            type={x.toLowerCase().includes("contraseña") ? "password" : "text"}
            placeholder={x}
            readOnly
          />
        </Form.Group>
      ))}
      <div className="text-end mb-3">
        <Link to="/recuperar-contrasena" className="small text-primary">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>
      <Link to="/cliente/perfil" className="small text-primary">
        <Button className="w-100 py-2">Iniciar sesión</Button>
      </Link>
      <p className="text-center small mt-3 text-muted">
        ¿No tienes cuenta?{" "}
        <Link to="/registro" className="text-primary">
          Regístrate
        </Link>
      </p>
    </AuthLayout>
  );
}

// import ModulePage from "../../common/components/ModulePage"

// const LoginPage = () => (
//   <ModulePage module="Autenticación" title="Iniciar sesión" />
// )

// export default LoginPage
