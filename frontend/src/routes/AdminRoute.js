import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function AdminRoute({
  isAuth,
  isAdmin,
  redirectTo = "/login",
}) {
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

  if (!isAdmin) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}