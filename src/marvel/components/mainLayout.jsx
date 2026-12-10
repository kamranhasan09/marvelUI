import { Suspense } from "react";
import Menu from "./menu/Menu";
import Footer from "./footer/Footer";
import { Outlet, useLocation } from "react-router-dom";

const MainLayout = () => {
  const { pathname } = useLocation();

  return (
    <>
      <Menu />
      <main className={pathname === "/" ? "" : "main-content--below-header"}>
        <Suspense fallback={<div className="container p-5 text-center" role="status">Loading page...</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;