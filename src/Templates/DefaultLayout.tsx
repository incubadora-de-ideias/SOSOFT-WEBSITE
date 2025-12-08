import Nav from "../Components/Menu/Nav";
import Footer from "../Components/Footer/Foother";
import { Outlet } from "react-router-dom";

export default function DefaultLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
