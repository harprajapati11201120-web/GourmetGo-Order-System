import React from 'react';
import { MENU_ITEMS } from '../constants';
import MenuItemCard from './MenuItemCard';

const Menu: React.FC = () => {
  const categories = [...new Set(MENU_ITEMS.map(item => item.category))];
  
  return (
    <div className="container mx-auto px-4 pb-24">
      {categories.map(category => (
        <div key={category} className="mb-14">
          <div className="flex items-center mb-8">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-100 font-bold">{category}</h2>
            <div className="ml-4 flex-grow h-0.5 bg-stone-800 rounded"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {MENU_ITEMS.filter(item => item.category === category).map(item => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Menu;