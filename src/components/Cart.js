import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const Cart = ({ cart, setCart, onClose }) => {
  const { user } = useContext(AuthContext);
  const [orderDetails, setOrderDetails] = useState({
    tableNumber: '',
    deliveryOption: 'dine-in'
  });
  const [placingOrder, setPlacingOrder] = useState(false);

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item._id !== itemId));
    } else {
      setCart(cart.map(item =>
        item._id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const placeOrder = async () => {
    if (!user) {
      alert('Please login to place order');
      return;
    }

    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    setPlacingOrder(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          itemId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount,
        ...orderDetails
      };

      await axios.post('http://localhost:5000/api/order', orderData);
      alert('Order placed successfully!');
      setCart([]);
      onClose();
    } catch (error) {
      alert('Failed to place order');
      console.error(error);
    }
    setPlacingOrder(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item._id} className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      -
                    </button>
                    <span className="px-3">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-semibold">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mb-6">
              <p className="text-xl font-bold">Total: ₹{totalAmount}</p>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Table Number (for dine-in)</label>
                <input
                  type="text"
                  value={orderDetails.tableNumber}
                  onChange={(e) => setOrderDetails({ ...orderDetails, tableNumber: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter table number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Delivery Option</label>
                <select
                  value={orderDetails.deliveryOption}
                  onChange={(e) => setOrderDetails({ ...orderDetails, deliveryOption: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="dine-in">Dine-in</option>
                  <option value="takeaway">Takeaway</option>
                  <option value="delivery">Delivery</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={placeOrder}
                disabled={placingOrder}
                className="flex-1 bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition duration-200 disabled:opacity-50"
              >
                {placingOrder ? 'Placing Order...' : 'Place Order'}
              </button>
              <button
                onClick={onClose}
                className="bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition duration-200"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;