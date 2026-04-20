import React, { useState, useEffect } from 'react';
import MenuCard from '../components/MenuCard';
import OrderTable from '../components/OrderTable';
import { getMenu, addMenuItem, updateMenuItem, deleteMenuItem } from '../api/menu';
import { getAllOrders, updateOrderStatus } from '../api/order';
import { formatPrice } from '../utils/helpers';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);
  const [newItem, setNewItem] = useState({
    name: '',
    price: '',
    category: 'Veg',
    image: '',
    available: true
  });
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [menuData, ordersData] = await Promise.all([
        getMenu(),
        getAllOrders()
      ]);
      if (Array.isArray(menuData)) {
        setMenuItems(menuData);
      } else {
        console.error('Menu data is not an array:', menuData);
        setMenuItems([]);
      }
      if (Array.isArray(ordersData)) {
        setOrders(ordersData);
      } else {
        console.error('Orders data is not an array:', ordersData);
        setOrders([]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setMenuItems([]);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      await addMenuItem(newItem);
      setNewItem({ name: '', price: '', category: 'Veg', image: '', available: true });
      await fetchData();
    } catch (error) {
      alert('Error adding item: ' + error.response?.data?.message);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleUpdateItem = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      await updateMenuItem(editingItem._id, editingItem);
      setEditingItem(null);
      await fetchData();
    } catch (error) {
      alert('Error updating item: ' + error.response?.data?.message);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteMenuItem(id);
        await fetchData();
      } catch (error) {
        alert('Error deleting item: ' + error.response?.data?.message);
      }
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus, 'unpaid');
      await fetchData();
    } catch (error) {
      alert('Error updating order: ' + error.response?.data?.message);
    }
  };

  const calculateStats = () => {
    const totalSales = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;

    return { totalSales, completedOrders, pendingOrders };
  };

  const stats = calculateStats();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">⚙️ Admin Dashboard</h1>
          <p className="text-gray-600">Manage menu items and orders</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {['dashboard', 'menu', 'orders'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                activeTab === tab
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-rose-600'
              }`}
            >
              {tab === 'dashboard' && '📊 Dashboard'}
              {tab === 'menu' && '🍔 Menu'}
              {tab === 'orders' && '📦 Orders'}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Total Sales</p>
                  <p className="text-3xl font-bold text-green-600">{formatPrice(stats.totalSales)}</p>
                </div>
                <div className="text-3xl">💰</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Total Orders</p>
                  <p className="text-3xl font-bold text-blue-600">{orders.length}</p>
                </div>
                <div className="text-3xl">📦</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">Menu Items</p>
                  <p className="text-3xl font-bold text-purple-600">{menuItems.length}</p>
                </div>
                <div className="text-3xl">🍽️</div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div>
            {/* Add/Edit Form */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-6">
                {editingItem ? '✏️ Edit Item' : '➕ Add New Item'}
              </h2>

              <form onSubmit={editingItem ? handleUpdateItem : handleAddItem} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Item Name</label>
                    <input
                      type="text"
                      value={editingItem ? editingItem.name : newItem.name}
                      onChange={(e) =>
                        editingItem
                          ? setEditingItem({ ...editingItem, name: e.target.value })
                          : setNewItem({ ...newItem, name: e.target.value })
                      }
                      placeholder="e.g., Margherita Pizza"
                      required
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-rose-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Price</label>
                    <input
                      type="number"
                      value={editingItem ? editingItem.price : newItem.price}
                      onChange={(e) =>
                        editingItem
                          ? setEditingItem({ ...editingItem, price: e.target.value })
                          : setNewItem({ ...newItem, price: e.target.value })
                      }
                      placeholder="250"
                      required
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-rose-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                    <select
                      value={editingItem ? editingItem.category : newItem.category}
                      onChange={(e) =>
                        editingItem
                          ? setEditingItem({ ...editingItem, category: e.target.value })
                          : setNewItem({ ...newItem, category: e.target.value })
                      }
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-rose-600 focus:outline-none"
                    >
                      <option value="Veg">🥬 Veg</option>
                      <option value="Non-Veg">🍗 Non-Veg</option>
                      <option value="Drinks">🥤 Drinks</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
                    <input
                      type="url"
                      value={editingItem ? editingItem.image : newItem.image}
                      onChange={(e) =>
                        editingItem
                          ? setEditingItem({ ...editingItem, image: e.target.value })
                          : setNewItem({ ...newItem, image: e.target.value })
                      }
                      placeholder="https://..."
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-rose-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={submitLoading}
                    className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition font-semibold disabled:opacity-50"
                  >
                    {submitLoading ? '⏳ Saving...' : editingItem ? '💾 Update Item' : '➕ Add Item'}
                  </button>
                  {editingItem && (
                    <button
                      type="button"
                      onClick={() => setEditingItem(null)}
                      className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition font-semibold"
                    >
                      ❌ Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Menu Items Grid */}
            <h3 className="text-2xl font-bold mb-6">All Items ({menuItems.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map(item => (
                <MenuCard
                  key={item._id}
                  item={item}
                  onEdit={setEditingItem}
                  onDelete={handleDeleteItem}
                  isAdmin={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h3 className="text-2xl font-bold mb-6">All Orders ({orders.length})</h3>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <OrderTable
                orders={orders}
                onStatusChange={handleStatusChange}
                isAdmin={true}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;