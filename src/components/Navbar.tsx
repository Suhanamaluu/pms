import { Pill } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavbarProps {
  onNavigate: (page: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const { isAuthenticated, logout, userType, user } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate('landing');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate(isAuthenticated ? (userType === 'owner' ? 'owner-dashboard' : 'customer-dashboard') : 'landing')}
          >
            <Pill className="h-8 w-8 text-teal-600" />
            <span className="text-xl font-semibold text-gray-800">Pharmacy Management System</span>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">
                  {userType === 'customer'
                    ? (user as any).full_name
                    : (user as any).pharmacy_name}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onNavigate('login-select')}
                  className="px-4 py-2 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => onNavigate('register-select')}
                  className="px-4 py-2 text-sm font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
