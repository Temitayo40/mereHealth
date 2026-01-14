import { Outlet, useLocation } from "react-router-dom";
import ServiceIndex from "./ServiceIndex";

export default function ServiceLayout() {
  const location = useLocation();
  const isRoot = location.pathname === "/services";

  return (
    <div>
      {isRoot && <ServiceIndex />}

      <Outlet />
    </div>
  );
}
