import React, { useContext, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { calculateTotal, formatPrice, getFinalTotal, getGST } from '../utils/helpers';

const CartSidebar = ({ cart, setCart, isOpen, onClose }) => {
  const { user } = useContext(AuthContext);
  const [orderDetails, setOrderDetails] = useState({
    tableNumber: '',
    deliveryOption: 'dine-in'
  });
  const [isPlacing, setIsPlacing] = useState(false);

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item._id !== itemId));
    } else {
      setCart(cart.map(item =>
        item._id === itemId ? { ...item, quantity } : item
      ));
    }
  };

  const subtotal = calculateTotal(cart);
  const gst = parseFloat(getGST(subtotal));
  const total = parseFloat(getFinalTotal(subtotal));

  const placeOrder = async () => {
    if (!user) {
      alert('Please login to place order');
      return;
    }

    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    setIsPlacing(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          itemId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: total,
        ...orderDetails
      };

      await axios.post('http://localhost:5000/api/order', orderData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      alert('✅ Order placed successfully!');
      setCart([]);
      onClose();
    } catch (error) {
      alert('❌ Failed to place order: ' + (error.response?.data?.message || error.message));
    } finally {
      setIsPlacing(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-300 z-50 flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-rose-600 text-white p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">🛒 Cart</h2>
          <button
            onClick={onClose}
            className="text-xl hover:text-rose-100 transition"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500 text-center">
                Your cart is empty 😢
              </p>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item._id}
                className="border border-gray-200 rounded-lg p-3 bg-gray-50"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">{formatPrice(item.price)} each</p>
                  </div>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="text-red-600 hover:text-red-800"
                  >
                    ✕
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
                  >
                    −
                  </button>
                  <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
                  >
                    +
                  </button>
                  <span className="ml-auto font-bold text-rose-600">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Details & Total */}
        {cart.length > 0 && (
          <div className="border-t p-4 space-y-4">
            {/* Table Number / Delivery Details */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Delivery Option
              </label>
              <select
                value={orderDetails.deliveryOption}
                onChange={(e) =>
                  setOrderDetails({ ...orderDetails, deliveryOption: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600"
              >
                <option value="dine-in">Dine In</option>
                <option value="takeaway">Takeaway</option>
                <option value="delivery">Delivery</option>
              </select>
            </div>

            {orderDetails.deliveryOption === 'dine-in' && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Table Number
                </label>
                <input
                  type="text"
                  value={orderDetails.tableNumber}
                  onChange={(e) =>
                    setOrderDetails({
                      ...orderDetails,
                      tableNumber: e.target.value
                    })
                  }
                  placeholder="Enter table number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600"
                />
              </div>
            )}

            {/* Bill Summary */}
            <div className="bg-gray-50 p-3 rounded-lg space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>GST (18%):</span>
                <span>{formatPrice(gst)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg text-rose-600">
                <span>Total:</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={placeOrder}
              disabled={isPlacing || !user}
              className="w-full py-3 bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isPlacing ? '⏳ Placing Order...' : user ? '✅ Place Order' : '🔒 Login to Order'}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;