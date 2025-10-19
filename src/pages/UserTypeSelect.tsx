import { Users, Building2 } from 'lucide-react';

interface UserTypeSelectProps {
  mode: 'login' | 'register';
  onSelect: (userType: 'customer' | 'owner') => void;
  onBack: () => void;
}

export function UserTypeSelect({ mode, onSelect, onBack }: UserTypeSelectProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            {mode === 'login' ? 'Login to Your Account' : 'Create New Account'}
          </h1>
          <p className="text-lg text-gray-600">
            Please select your account type to continue
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <button
            onClick={() => onSelect('customer')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Users className="h-16 w-16 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Customer
            </h2>
            <p className="text-gray-600">
              {mode === 'login'
                ? 'Login to browse medicines and place orders'
                : 'Register to start ordering medicines'}
            </p>
          </button>

          <button
            onClick={() => onSelect('owner')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all transform hover:-translate-y-1"
          >
            <div className="flex justify-center mb-4">
              <div className="bg-teal-100 p-4 rounded-full">
                <Building2 className="h-16 w-16 text-teal-600" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Pharmacy Owner
            </h2>
            <p className="text-gray-600">
              {mode === 'login'
                ? 'Login to manage your pharmacy inventory'
                : 'Register your pharmacy to start managing inventory'}
            </p>
          </button>
        </div>

        <div className="text-center">
          <button
            onClick={onBack}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
