import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout';
import { Login } from './features/auth/Login';
import { ProfileCreation } from './features/onboarding/ProfileCreation';
import { ChatInterface } from './features/chat/ChatInterface';
import { useAuth, AuthProvider } from './hooks/useAuth';
import LandingPage from './pages/LandingPage';

function AuthenticatedApp() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-parchment flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  if (!user.hasProfile) {
    return (
      <Layout>
        <ProfileCreation />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-serif text-divine-saffron mb-6">Welcome, {user.name}</h2>
        <ChatInterface />
      </div>
    </Layout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AuthenticatedApp />} />
          {/* Default redirect for unknown routes can go to landing page or app depending on preference */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App
