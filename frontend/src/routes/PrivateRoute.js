import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function PrivateRoute({ isAuth, redirectTo = "/login" }) {
  const location = useLocation();

  if (!isAuth) {
    return (
      <Navigate
        to={redirectTo}
        replace
        state={{ from: location.pathname }} 
      />
    );
  }

  return <Outlet />;
}