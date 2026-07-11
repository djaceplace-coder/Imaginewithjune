import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Manifesto from './pages/Manifesto';
import Women from './pages/Women';
import Codex from './pages/Codex';
import CreateLanding from './pages/CreateLanding';
import CreateTool from './pages/CreateTool';
import Grow from './pages/Grow';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Auth from './pages/Auth';
import Terms from './pages/Terms';
import Checkout from './pages/Checkout';
import { AuthProvider, useAuth } from './context/AuthContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/create" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="manifesto" element={<Manifesto />} />
            <Route path="women" element={<Women />} />
            <Route path="codex" element={<Codex />} />
            <Route path="create" element={<CreateLanding />} />
            <Route 
              path="create/app" 
              element={
                <ProtectedRoute>
                  <CreateTool />
                </ProtectedRoute>
              } 
            />
            <Route path="grow" element={<Grow />} />
            <Route path="dashboard/*" element={<Dashboard />} />
            <Route path="admin" element={<Admin />} />
            <Route path="auth" element={<Auth />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="terms" element={<Terms />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
