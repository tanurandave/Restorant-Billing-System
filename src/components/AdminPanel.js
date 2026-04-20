import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('menu');
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newItem, setNewItem] = useState({
    name: '',
    price: '',
    category: 'Veg',
    image: '',
    available: true
  });
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchMenu();
      fetchOrders();
    }
  }, [user]);

  const fetchMenu = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/menu');
      setMenuItems(res.data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/order');
      setOrders(res.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/menu', newItem);
      setNewItem({ name: '', price: '', category: 'Veg', image: '', available: true });
      fetchMenu();
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const handleUpdateItem = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/menu/${editingItem._id}`, editingItem);
      setEditingItem(null);
      fetchMenu();
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`http://localhost:5000/api/menu/${id}`);
        fetchMenu();
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/order/${id}`, { status });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const calculateTotalSales = () => {
    return orders.reduce((sum, order) => sum + order.totalAmount, 0);
  };

  if (user?.role !== 'admin') {
    return <div className="text-center py-8">Access denied. Admin only.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Admin Panel</h1>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <button
          onClick={() => setActiveTab('menu')}
          className={`px-6 py-2 mx-2 rounded-lg ${activeTab === 'menu' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Menu Management
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-2 mx-2 rounded-lg ${activeTab === 'orders' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Order Management
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-6 py-2 mx-2 rounded-lg ${activeTab === 'dashboard' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          Dashboard
        </button>
      </div>

      {/* Menu Management */}
      {activeTab === 'menu' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Menu Management</h2>

          {/* Add/Edit Form */}
          <form onSubmit={editingItem ? handleUpdateItem : handleAddItem} className="bg-gray-100 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold mb-4">{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Item Name"
                value={editingItem ? editingItem.name : newItem.name}
                onChange={(e) => editingItem ? setEditingItem({...editingItem, name: e.target.value}) : setNewItem({...newItem, name: e.target.value})}
                required
                className="px-4 py-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Price"
                value={editingItem ? editingItem.price : newItem.price}
                onChange={(e) => editingItem ? setEditingItem({...editingItem, price: e.target.value}) : setNewItem({...newItem, price: e.target.value})}
                required
                className="px-4 py-2 border rounded-lg"
              />
              <select
                value={editingItem ? editingItem.category : newItem.category}
                onChange={(e) => editingItem ? setEditingItem({...editingItem, category: e.target.value}) : setNewItem({...newItem, category: e.target.value})}
                className="px-4 py-2 border rounded-lg"
              >
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="Drinks">Drinks</option>
              </select>
              <input
                type="text"
                placeholder="Image URL"
                value={editingItem ? editingItem.image : newItem.image}
                onChange={(e) => editingItem ? setEditingItem({...editingItem, image: e.target.value}) : setNewItem({...newItem, image: e.target.value})}
                className="px-4 py-2 border rounded-lg"
              />
            </div>
            <div className="flex gap-4 mt-4">
              <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded-lg">
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
              {editingItem && (
                <button type="button" onClick={() => setEditingItem(null)} className="bg-gray-500 text-white px-6 py-2 rounded-lg">
                  Cancel
                </button>
              )}
            </div>
          </form>

          {/* Menu Items List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map(item => (
              <div key={item._id} className="bg-white rounded-lg shadow-md p-4">
                {item.image && <img src={item.image} alt={item.name} className="w-full h-32 object-cover rounded mb-4" />}
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-gray-600">{item.category}</p>
                <p className="text-2xl font-bold text-green-600">₹{item.price}</p>
                <p className={`text-sm ${item.available ? 'text-green-600' : 'text-red-600'}`}>
                  {item.available ? 'Available' : 'Unavailable'}
                </p>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => setEditingItem(item)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteItem(item._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Order Management */}
      {activeTab === 'orders' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Order Management</h2>
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Order #{order._id.slice(-6)}</h3>
                    <p className="text-gray-600">Customer: {order.userId.name}</p>
                    <p className="text-gray-600">Email: {order.userId.email}</p>
                    <p className="text-gray-600">Total: ₹{order.totalAmount}</p>
                    <p className="text-gray-600">Status: <span className={`font-semibold ${
                      order.status === 'completed' ? 'text-green-600' :
                      order.status === 'preparing' ? 'text-yellow-600' : 'text-red-600'
                    }`}>{order.status}</span></p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateOrderStatus(order._id, 'pending')}
                      className="bg-red-500 text-white px-4 py-2 rounded"
                    >
                      Pending
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order._id, 'preparing')}
                      className="bg-yellow-500 text-white px-4 py-2 rounded"
                    >
                      Preparing
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order._id, 'completed')}
                      className="bg-green-500 text-white px-4 py-2 rounded"
                    >
                      Completed
                    </button>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">Items:</h4>
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span>{item.name} x{item.quantity}</span>
                      <span>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dashboard */}
      {activeTab === 'dashboard' && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2">Total Sales</h3>
              <p className="text-3xl font-bold text-green-600">₹{calculateTotalSales()}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2">Total Orders</h3>
              <p className="text-3xl font-bold text-blue-600">{orders.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-2">Menu Items</h3>
              <p className="text-3xl font-bold text-purple-600">{menuItems.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;