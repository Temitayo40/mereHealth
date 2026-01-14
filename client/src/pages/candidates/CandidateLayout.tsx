import CandidateIndex from "./CandidateIndex";
import { Outlet, useLocation } from "react-router-dom";

const CandidateLayout = () => {
  const location = useLocation();
  const isCandidateRoot = location.pathname === "/candidates";

  return (
    <div>
      {isCandidateRoot && <CandidateIndex />}

      <Outlet />
    </div>
  );
};

export default CandidateLayout;
