import Menu from "./menu/Menu";
import Footer from "./footer/Footer";
import { Outlet, useLocation } from "react-router-dom";

const MainLayout = () => {
  const { pathname } = useLocation();

  return (
    <>
      <Menu />
      <main className={pathname === "/" ? "" : "main-content--below-header"}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;