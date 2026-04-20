import React from 'react';
import { formatPrice } from '../utils/helpers';

const MenuCard = ({ item, onAddToCart, onEdit, onDelete, isAdmin }) => {
  const defaultImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={item.image || defaultImage}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => (e.target.src = defaultImage)}
        />
        {!item.available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{item.name}</h3>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm bg-rose-100 text-rose-700 px-3 py-1 rounded-full font-medium">
            {item.category}
          </span>
          <span className="text-xl font-bold text-rose-600">{formatPrice(item.price)}</span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          {!isAdmin ? (
            <button
              onClick={() => onAddToCart(item)}
              disabled={!item.available}
              className="flex-1 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          ) : (
            <>
              <button
                onClick={() => onEdit(item)}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(item._id)}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-medium"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;