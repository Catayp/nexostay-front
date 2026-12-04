import '../styles/DashboardPage.css';
import OwnerLayout from '../layouts/OwnerLayout';import PageHeader from '../../common/components/PageHeader';import Overview from '../../common/components/Overview';export default function DashboardPage(){return <OwnerLayout><PageHeader title='Panel General' subtitle='Bienvenido de nuevo. Aquí tienes el resumen de tu negocio.'/><Overview/></OwnerLayout>}
