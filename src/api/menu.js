import API from './auth';

// Get all menu items (public)
export const getMenu = async () => {
  const res = await API.get('/menu');
  return res.data;
};

// Admin: Add menu item
export const addMenuItem = async (item) => {
  const res = await API.post('/menu', item);
  return res.data;
};

// Admin: Update menu item
export const updateMenuItem = async (id, item) => {
  const res = await API.put(`/menu/${id}`, item);
  return res.data;
};

// Admin: Delete menu item
export const deleteMenuItem = async (id) => {
  const res = await API.delete(`/menu/${id}`);
  return res.data;
};

export default { getMenu, addMenuItem, updateMenuItem, deleteMenuItem };