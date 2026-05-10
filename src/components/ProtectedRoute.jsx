import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  //const token = localStorage.getItem('token');
  const token = "test token"
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;