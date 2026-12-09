import "../styles/ContentPage.css";
import AdminLayout from "../layouts/AdminLayout";
import PageHeader from "../../common/components/PageHeader";
import DataTable from "../../common/components/DataTable";
const rows = [
  ["Juan Pérez", "Reseña", "Excelente hotel", "12 Oct 2026", "Pendiente"],
  [
    "María López",
    "Fotografía",
    "Imagen de alojamiento",
    "13 Oct 2026",
    "En revisión",
  ],
  [
    "Carlos Ruiz",
    "Comentario",
    "Muy buena atención",
    "14 Oct 2026",
    "Publicado",
  ],
];
export default function ContentPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Moderación de Contenido"
        subtitle="Gestiona las reseñas y contenido de la plataforma."
        
      />
      <DataTable
        title="Contenido pendiente"
        columns={["Usuario", "Tipo", "Contenido", "Fecha", "Estado"]}
        rows={rows}
      />
    </AdminLayout>
  );
}
