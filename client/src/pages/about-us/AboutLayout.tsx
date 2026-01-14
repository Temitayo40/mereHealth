import { Outlet, useLocation } from "react-router-dom";
import AboutIndex from "./AbouIndex";

export default function AboutLayout() {
  const location = useLocation();
  const isRoot = location.pathname === "/about-us";

  return (
    <div>
      {isRoot && <AboutIndex />}

      <Outlet />
    </div>
  );
}
