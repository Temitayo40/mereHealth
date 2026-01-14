import { Outlet, useLocation } from "react-router-dom";
import Covid19 from "./Covid19";

const UsefulLayout = () => {
  const location = useLocation();
  const isRoot = location.pathname === "/useful-info";

  return (
    <div>
      {isRoot && <Covid19 />}
      <Outlet />a
    </div>
  );
};

export default UsefulLayout;
