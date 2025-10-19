import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { UserTypeSelect } from './pages/UserTypeSelect';
import { CustomerRegister } from './pages/CustomerRegister';
import { OwnerRegister } from './pages/OwnerRegister';
import { CustomerLogin } from './pages/CustomerLogin';
import { OwnerLogin } from './pages/OwnerLogin';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { OwnerDashboard } from './pages/OwnerDashboard';

type Page =
  | 'landing'
  | 'login-select'
  | 'register-select'
  | 'customer-register'
  | 'owner-register'
  | 'customer-login'
  | 'owner-login'
  | 'customer-dashboard'
  | 'owner-dashboard';

function AppContent() {
  const { isAuthenticated, userType } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [prefillLoginId, setPrefillLoginId] = useState<string>('');

  useEffect(() => {
    if (isAuthenticated) {
      if (userType === 'customer') {
        setCurrentPage('customer-dashboard');
      } else if (userType === 'owner') {
        setCurrentPage('owner-dashboard');
      }
    } else {
      setCurrentPage('landing');
    }
  }, [isAuthenticated, userType]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleRegistrationSuccess = (id: string, userType: 'customer' | 'owner') => {
    setPrefillLoginId(id);
    setCurrentPage(userType === 'customer' ? 'customer-login' : 'owner-login');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;

      case 'login-select':
        return (
          <UserTypeSelect
            mode="login"
            onSelect={(type) => {
              setCurrentPage(type === 'customer' ? 'customer-login' : 'owner-login');
            }}
            onBack={() => setCurrentPage('landing')}
          />
        );

      case 'register-select':
        return (
          <UserTypeSelect
            mode="register"
            onSelect={(type) => {
              setCurrentPage(type === 'customer' ? 'customer-register' : 'owner-register');
            }}
            onBack={() => setCurrentPage('landing')}
          />
        );

      case 'customer-register':
        return (
          <CustomerRegister
            onBack={() => setCurrentPage('register-select')}
            onSuccess={(id) => handleRegistrationSuccess(id, 'customer')}
          />
        );

      case 'owner-register':
        return (
          <OwnerRegister
            onBack={() => setCurrentPage('register-select')}
            onSuccess={(id) => handleRegistrationSuccess(id, 'owner')}
          />
        );

      case 'customer-login':
        return (
          <CustomerLogin
            onBack={() => setCurrentPage('login-select')}
            prefillId={prefillLoginId}
          />
        );

      case 'owner-login':
        return (
          <OwnerLogin
            onBack={() => setCurrentPage('login-select')}
            prefillId={prefillLoginId}
          />
        );

      case 'customer-dashboard':
        return <CustomerDashboard />;

      case 'owner-dashboard':
        return <OwnerDashboard />;

      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={handleNavigate} />
      {renderPage()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
