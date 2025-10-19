import { Pill, Users, Building2, ShoppingCart, Package } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-teal-600 p-4 rounded-full">
              <Pill className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Pharmacy Management System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Streamline your pharmacy operations with our modern, efficient management solution.
            Manage inventory, track orders, and serve customers seamlessly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Users className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
              For Customers
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Browse available medicines, place orders, and manage your prescriptions with ease.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('login-select')}
                className="w-full px-6 py-3 text-lg font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
              >
                Customer Login
              </button>
              <button
                onClick={() => onNavigate('register-select')}
                className="w-full px-6 py-3 text-lg font-medium text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                Register as Customer
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-teal-100 p-3 rounded-full">
                <Building2 className="h-12 w-12 text-teal-600" />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
              For Pharmacy Owners
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              Manage your medicine inventory, track sales, and monitor expiry dates efficiently.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('login-select')}
                className="w-full px-6 py-3 text-lg font-medium text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors"
              >
                Owner Login
              </button>
              <button
                onClick={() => onNavigate('register-select')}
                className="w-full px-6 py-3 text-lg font-medium text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors"
              >
                Register as Owner
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <Package className="h-10 w-10 text-teal-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Inventory Management
            </h3>
            <p className="text-gray-600 text-sm">
              Track medicine stock levels, expiry dates, and reorder automatically
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-3">
              <ShoppingCart className="h-10 w-10 text-teal-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Easy Ordering
            </h3>
            <p className="text-gray-600 text-sm">
              Customers can browse and order medicines with just a few clicks
            </p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-3">
              <Pill className="h-10 w-10 text-teal-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Smart Alerts
            </h3>
            <p className="text-gray-600 text-sm">
              Get notified about low stock and expiring medicines automatically
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
