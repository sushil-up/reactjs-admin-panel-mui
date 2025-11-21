import RouteConstant from "../constants/RouteConstants";
import Dashboard from "../pages/dashboard/Dashborad";

const ProtectedRoutesList = [
  {
    path: RouteConstant.ROUTE_DASHBOARD,
    element: <Dashboard />,
  },
];

export default ProtectedRoutesList;
