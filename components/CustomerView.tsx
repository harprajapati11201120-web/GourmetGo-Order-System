import React, { useState } from 'react';
import Header from './Header';
import Menu from './Menu';
import Cart from './Cart';
import Login from './Login';

const CustomerView: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans relative bg-stone-950">
       <div 
         className="fixed top-0 inset-x-0 w-full xl:h-[70vh] h-[60vh] bg-cover bg-center -z-10"
         style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2000&auto=format&fit=crop')" }}
       >
         <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-stone-900/60 to-stone-950"></div>
       </div>
       <div className="relative z-10">
        <Header 
          onCartClick={() => setIsCartOpen(true)} 
          onLoginClick={() => setIsLoginOpen(true)} 
        />
        <main>
          <div className="py-20 text-center px-4 max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-serif text-white drop-shadow-xl font-bold tracking-wide">
                Discover Indian Flavors
              </h1>
              <p className="text-xl md:text-2xl text-stone-300 mt-6 drop-shadow-md font-medium">
                Authentic Indian cuisine crafted with aromatic spices and traditional recipes.
              </p>
          </div>
          <div className="bg-stone-950/90 backdrop-blur-md rounded-t-3xl md:rounded-t-[3rem] min-h-screen pt-8 md:pt-12 mt-4 md:mt-8 shadow-2xl border-t border-stone-800">
            <Menu />
          </div>
        </main>
      </div>
      {isCartOpen && <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />}
      {isLoginOpen && <Login onClose={() => setIsLoginOpen(false)} />}
    </div>
  );
};

export default CustomerView;