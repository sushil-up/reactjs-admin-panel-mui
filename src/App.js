import "./App.css";
import Router from "./routes/Router";
import "react-loading-skeleton/dist/skeleton.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Authsrevices from "./services/Auth";
import RouteConstant from "./constants/RouteConstants";
import { saveToken } from "./redux/reduces/AuthReducer";
import { useDispatch } from "react-redux";
import { saveUserData } from "./redux/reduces/UserReducer";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    Authsrevices.getToken()
      .then((res) => {
        if (res.status === 200) {
          dispatch(saveToken(localStorage.getItem("refreshToken")));
          dispatch(saveUserData(res.data.data));
          navigate(RouteConstant.ROUTE_DASHBOARD);
        }
      })
      .catch((err) => {
        navigate(RouteConstant.ROUTE_LOGIN);
      });
  }, []);

  return (
    <>
      <Router />
      <ToastContainer />
    </>
  );
}

export default App;
