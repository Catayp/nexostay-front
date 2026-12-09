import "../styles/DashboardPage.css";
import AdminLayout from "../layouts/AdminLayout";
import PageHeader from "../../common/components/PageHeader";
import Overview from "../../common/components/Overview";
export default function DashboardPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Panel General"
        subtitle="Monitoreo del negocio de StayHub en tiempo real."
      />
      <Overview admin />
    </AdminLayout>
  );
}
