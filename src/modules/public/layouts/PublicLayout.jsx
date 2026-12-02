import "../styles/public.css";
import PublicNavbar from "../components/PublicNavbar";
import PublicFooter from "../components/PublicFooter";
export default function PublicLayout({ children }) {
  return (
    <div className="sh-app sh-public">
      <PublicNavbar />
      <main>{children}</main>
      <PublicFooter />
    </div>
  );
}
