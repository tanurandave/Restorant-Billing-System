import API from './auth';

// User: Place order
export const placeOrder = async (orderData) => {
  const res = await API.post('/order', orderData);
  return res.data;
};

// User: Get my orders
export const getUserOrders = async () => {
  const res = await API.get('/order/user');
  return res.data;
};

// Admin: Get all orders
export const getAllOrders = async () => {
  const res = await API.get('/order');
  return res.data;
};

// Admin: Update order status
export const updateOrderStatus = async (id, status, paymentStatus) => {
  const res = await API.put(`/order/${id}`, { status, paymentStatus });
  return res.data;
};

export default { placeOrder, getUserOrders, getAllOrders, updateOrderStatus };