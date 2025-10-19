import { useState, useEffect } from 'react';
import { Pill, ShoppingCart, Calendar, DollarSign, Package, X, Check } from 'lucide-react';
import { supabase, Medicine, Customer } from '../lib/supabase';
import { generateOrderId } from '../utils/auth';
import { useAuth } from '../contexts/AuthContext';

export function CustomerDashboard() {
  const { user } = useAuth();
  const customer = user as Customer;

  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [orderError, setOrderError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const { data, error } = await supabase
        .from('medicines')
        .select('*')
        .gt('quantity', 0)
        .order('name', { ascending: true });

      if (error) throw error;
      setMedicines(data || []);
    } catch (err: any) {
      console.error(err.message);
    }
  };

  const handleOrderClick = (medicine: Medicine) => {
    setSelectedMedicine(medicine);
    setOrderQuantity(1);
    setOrderError('');
    setOrderSuccess(false);
  };

  const closeModal = () => {
    setSelectedMedicine(null);
    setOrderQuantity(1);
    setOrderError('');
    setOrderSuccess(false);
  };

  const handleOrderSubmit = async () => {
    if (!selectedMedicine) return;

    setOrderError('');
    setLoading(true);

    try {
      if (orderQuantity > selectedMedicine.quantity) {
        setOrderError('Quantity exceeds available stock');
        setLoading(false);
        return;
      }

      if (orderQuantity < 1) {
        setOrderError('Quantity must be at least 1');
        setLoading(false);
        return;
      }

      const orderId = await generateOrderId();
      const totalPrice = parseFloat(selectedMedicine.price.toString()) * orderQuantity;

      const { error: orderError } = await supabase
        .from('orders')
        .insert({
          order_id: orderId,
          customer_id: customer.id,
          medicine_id: selectedMedicine.id,
          quantity: orderQuantity,
          total_price: totalPrice,
          status: 'pending',
        });

      if (orderError) throw orderError;

      const { error: updateError } = await supabase
        .from('medicines')
        .update({
          quantity: selectedMedicine.quantity - orderQuantity,
        })
        .eq('id', selectedMedicine.id);

      if (updateError) throw updateError;

      setOrderSuccess(true);
      fetchMedicines();

      setTimeout(() => {
        closeModal();
      }, 2000);
    } catch (err: any) {
      setOrderError(err.message || 'Order failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isExpiringSoon = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
    return expiry <= thirtyDaysFromNow;
  };

  const filteredMedicines = medicines.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.medicine_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome, {customer.full_name}
          </h1>
          <p className="text-gray-600">Browse and order medicines</p>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search medicines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No medicines available
            </h3>
            <p className="text-gray-500">
              {searchTerm ? 'No medicines match your search' : 'Check back later for available medicines'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMedicines.map((medicine) => (
              <div
                key={medicine.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="bg-gradient-to-br from-green-500 to-teal-600 p-6 text-white">
                  <div className="flex justify-center mb-2">
                    <Pill className="h-12 w-12" />
                  </div>
                  <h3 className="text-xl font-bold text-center">
                    {medicine.name}
                  </h3>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Medicine ID:</span>
                    <span className="font-semibold text-gray-800">{medicine.medicine_id}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <DollarSign className="h-4 w-4" />
                      <span className="text-sm">Price:</span>
                    </div>
                    <span className="text-xl font-bold text-green-600">
                      ${parseFloat(medicine.price.toString()).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Package className="h-4 w-4" />
                      <span>Available:</span>
                    </div>
                    <span className={`font-semibold ${
                      medicine.quantity < 10 ? 'text-orange-600' : 'text-gray-800'
                    }`}>
                      {medicine.quantity} units
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>Expires:</span>
                    </div>
                    <span className={`font-semibold ${
                      isExpiringSoon(medicine.expiry_date) ? 'text-orange-600' : 'text-gray-800'
                    }`}>
                      {new Date(medicine.expiry_date).toLocaleDateString()}
                    </span>
                  </div>

                  {isExpiringSoon(medicine.expiry_date) && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg px-3 py-2 text-xs text-orange-700">
                      Expiring soon
                    </div>
                  )}

                  <button
                    onClick={() => handleOrderClick(medicine)}
                    className="w-full mt-4 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMedicine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            {orderSuccess ? (
              <div className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-green-100 p-4 rounded-full">
                    <Check className="h-16 w-16 text-green-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Order Placed Successfully!
                </h3>
                <p className="text-gray-600">
                  Your order has been confirmed
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-6 border-b">
                  <h3 className="text-2xl font-bold text-gray-800">
                    Place Order
                  </h3>
                  <button
                    onClick={closeModal}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="h-6 w-6 text-gray-600" />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {selectedMedicine.name}
                    </h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Price: ${parseFloat(selectedMedicine.price.toString()).toFixed(2)} per unit</p>
                      <p>Available: {selectedMedicine.quantity} units</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={selectedMedicine.quantity}
                      value={orderQuantity}
                      onChange={(e) => setOrderQuantity(parseInt(e.target.value) || 1)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-700">Total Price:</span>
                      <span className="text-2xl font-bold text-green-600">
                        ${(parseFloat(selectedMedicine.price.toString()) * orderQuantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {orderError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                      {orderError}
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={closeModal}
                      className="flex-1 px-6 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleOrderSubmit}
                      disabled={loading}
                      className="flex-1 px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50"
                    >
                      {loading ? 'Processing...' : 'Confirm Order'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
