import React from 'react';
import { MenuItem } from '../types';
import { useAppContext } from '../context/AppContext';

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const { dispatch } = useAppContext();

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
  };

  return (
    <div className="group bg-stone-900 rounded-2xl shadow-lg border border-stone-800 overflow-hidden transform hover:-translate-y-1 transition-all duration-300 flex flex-col hover:shadow-2xl hover:border-stone-700">
      <div className="relative overflow-hidden w-full h-56">
        <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
        <div className="absolute top-4 right-4 bg-stone-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-400 shadow-sm uppercase tracking-wide border border-stone-700">
          {item.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-stone-100 mb-2">{item.name}</h3>
        <p className="text-stone-400 text-sm mb-6 flex-grow leading-relaxed">{item.description}</p>
        <div className="flex justify-between items-center mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-stone-500 font-medium uppercase tracking-wider mb-1">Price</span>
            <span className="text-2xl font-bold text-orange-500">₹{item.price.toFixed(2)}</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-orange-500 text-white font-bold py-2.5 px-5 rounded-xl hover:bg-orange-600 active:bg-orange-700 transition-colors duration-300 shadow-md shadow-orange-500/20 flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;