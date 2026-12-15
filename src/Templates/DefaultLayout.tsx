import Nav from "../Components/Menu/Nav";
import Footer from "../Components/Footer/Footer";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../Hooks/AtualizarPágina";

export default function DefaultLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <ScrollToTop />
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}