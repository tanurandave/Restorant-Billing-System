// Format price with rupee symbol
export const formatPrice = (price) => {
  return `₹${price.toFixed(2)}`;
};

// Calculate cart total
export const calculateTotal = (cart) => {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// Get GST amount (18%)
export const getGST = (amount) => {
  return (amount * 0.18).toFixed(2);
};

// Get final total with GST
export const getFinalTotal = (amount) => {
  const gst = parseFloat(getGST(amount));
  return (parseFloat(amount) + gst).toFixed(2);
};

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Get status color
export const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-red-100 text-red-800';
    case 'preparing':
      return 'bg-yellow-100 text-yellow-800';
    case 'completed':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Validate email
export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Validate password
export const validatePassword = (password) => {
  return password.length >= 6;
};