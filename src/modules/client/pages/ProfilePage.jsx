import ClientLayout from "../layouts/ClientLayout";
import StaticForm from "../../../common/components/StaticForm";
import PageHeader from "../../../common/components/PageHeader";
export default function ProfilePage() {
  return (
    <ClientLayout>
      <PageHeader
        title="Información de Perfil"
        subtitle="Mantén tus datos actualizados para agilizar tus reservas."
      />
      <StaticForm
        title="Datos personales"
        fields={[
          { label: "Nombre completo", value: "Juan Pérez" },
          { label: "Correo electrónico", value: "juan@email.com" },
          { label: "Número telefónico", value: "+57 300 123 4567" },
          { label: "Fecha de nacimiento", value: "12/05/1995" },
          {
            label: "Dirección de residencia",
            wide: true,
            value: "Calle 123, Bogotá, Colombia",
          },
        ]}
      />
    </ClientLayout>
  );
}
