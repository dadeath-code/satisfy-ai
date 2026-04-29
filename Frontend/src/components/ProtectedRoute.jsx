import { Navigate, useLocation } from 'react-router-dom';

const dashboardPathByRole = {
  individual: '/dashboard/individual',
  business: '/business-dashboard',
};

const loginPathByRole = {
  individual: '/login/individual',
  business: '/login/business',
};

export default function ProtectedRoute({ role, children }) {
  const location = useLocation();
  const authRole = window.localStorage.getItem('auth');

  if (authRole === role) {
    return children;
  }

  if (dashboardPathByRole[authRole]) {
    return <Navigate to={dashboardPathByRole[authRole]} replace />;
  }

  return <Navigate to={loginPathByRole[role]} replace state={{ from: location }} />;
}
