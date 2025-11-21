import { Route, Routes } from "react-router-dom";
import ProtectedRoutesList from "./ProtectedRoutes";
import PublicRoutesList from "./PublicRoutes";

function Router() {
  return (
    <Routes>
      {PublicRoutesList.map((route, i) => (
        <Route {...route} key={i} />
      ))}
      {ProtectedRoutesList.map((route, i) => (
        <Route {...route} key={i} />
      ))}
    </Routes>
  );
}

export default Router;
