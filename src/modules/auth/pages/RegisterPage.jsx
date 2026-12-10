import { Form, Button } from "react-bootstrap";
import { Link } from "react-router";
import AuthLayout from "../layouts/AuthLayout";

const fields = [
  {
    id: "firstName",
    label: "Primer nombre",
    placeholder: "Escribe tu primer nombre",
    type: "text",
    autoComplete: "given-name",
  },
  {
    id: "secondName",
    label: "Segundo nombre",
    placeholder: "Escribe tu segundo nombre",
    type: "text",
    autoComplete: "additional-name",
  },
  {
    id: "firstSurname",
    label: "Primer apellido",
    placeholder: "Escribe tu primer apellido",
    type: "text",
    autoComplete: "family-name",
  },
  {
    id: "secondSurname",
    label: "Segundo apellido",
    placeholder: "Escribe tu segundo apellido",
    type: "text",
    autoComplete: "family-name",
  },
  {
    id: "documentType",
    label: "Tipo de documento",
    type: "select",
  },
  {
    id: "documentNumber",
    label: "Número de documento",
    placeholder: "Escribe tu número de documento",
    type: "text",
  },
  {
    id: "email",
    label: "Correo electrónico",
    placeholder: "ejemplo@correo.com",
    type: "email",
    autoComplete: "email",
  },
  {
    id: "birthDate",
    label: "Fecha de nacimiento",
    type: "date",
  },
  {
    id: "phone",
    label: "Celular",
    placeholder: "Escribe tu número de celular",
    type: "tel",
    autoComplete: "tel",
  },
  {
    id: "username",
    label: "Nombre de usuario",
    placeholder: "Elige un nombre de usuario",
    type: "text",
    autoComplete: "username",
  },
  {
    id: "password",
    label: "Contraseña",
    placeholder: "••••••••••",
    type: "password",
    autoComplete: "new-password",
  },
  {
    id: "confirmPassword",
    label: "Confirmación de contraseña",
    placeholder: "••••••••••",
    type: "password",
    autoComplete: "new-password",
  },
];

export default function RegisterPage() {
  return (
    <AuthLayout className="sh-auth-register">
      <div className="text-center mb-4">
        <h3>Únete a StayHub</h3>
        <p className="text-muted small">
          Completa tus datos para crear tu cuenta gratuita
        </p>
      </div>
      <Form className="sh-register-form">
        <div className="sh-register-grid">
          {fields.map(({ id, label, placeholder, type, autoComplete }) => (
            <Form.Group key={id}>
              <Form.Label htmlFor={id} className="sh-form-label">
                {label}
              </Form.Label>
              {type === "select" ? (
                <Form.Select id={id} defaultValue="">
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  <option value="cedula">Cédula</option>
                  <option value="pasaporte">Pasaporte</option>
                  <option value="otro">Otro</option>
                </Form.Select>
              ) : (
                <Form.Control
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  autoComplete={autoComplete}
                />
              )}
            </Form.Group>
          ))}
        </div>
        <Form.Check
          id="acceptTerms"
          className="sh-register-terms"
          label={
            <>
              Acepto los Términos de Servicio y la{" "}
              Política de Privacidad.
            </>
          }
        />
        <Button type="button" className="w-100 py-2 mt-3">
          Registrarse
        </Button>
      </Form>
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
