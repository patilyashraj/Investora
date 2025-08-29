import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px'
      }}>
        Checking authentication...
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to frontend login instead of dashboard login
    window.location.href = 'http://localhost:3000/login';
    return null;
  }

  return children;
}

export default ProtectedRoute;
