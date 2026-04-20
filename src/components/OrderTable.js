import React from 'react';
import { formatPrice, formatDate, getStatusColor } from '../utils/helpers';

const OrderTable = ({ orders, onStatusChange, isAdmin }) => {
  return (
    <div className="overflow-x-auto shadow-md rounded-lg">
      <table className="w-full bg-white">
        <thead className="bg-gray-100 border-b-2 border-gray-300">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Order ID</th>
            {isAdmin && <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Customer</th>}
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Items</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Total</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
            {isAdmin && <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr key={order._id} className={`border-b ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-gray-100 transition`}>
              <td className="px-6 py-4 font-mono text-sm text-gray-700">
                #{order._id.slice(-6).toUpperCase()}
              </td>
              
              {isAdmin && (
                <td className="px-6 py-4 text-sm text-gray-700">
                  <div>
                    <p className="font-medium">{order.userId?.name || 'N/A'}</p>
                    <p className="text-xs text-gray-500">{order.userId?.email}</p>
                  </div>
                </td>
              )}

              <td className="px-6 py-4 text-sm">
                <div className="space-y-1 max-w-xs">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="text-gray-700">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-500"> × {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </td>

              <td className="px-6 py-4 font-bold text-rose-600">
                {formatPrice(order.totalAmount)}
              </td>

              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </td>

              <td className="px-6 py-4 text-sm text-gray-600">
                {formatDate(order.createdAt)}
              </td>

              {isAdmin && (
                <td className="px-6 py-4 text-sm space-x-2">
                  <select
                    value={order.status}
                    onChange={(e) => onStatusChange(order._id, e.target.value)}
                    className="px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-rose-600"
                  >
                    <option value="pending">Pending</option>
                    <option value="preparing">Preparing</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      
      {orders.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          <p className="text-lg">No orders yet 📭</p>
        </div>
      )}
    </div>
  );
};

export default OrderTable;