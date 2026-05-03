import React from 'react';
import { useAppContext } from '../context/AppContext';

interface HeaderProps {
    onCartClick: () => void;
    onLoginClick: () => void;
}

const CartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ onCartClick, onLoginClick }) => {
    const { state } = useAppContext();
    const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="bg-stone-950/80 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-stone-800">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg shadow-orange-500/30">G</div>
                   <h1 className="text-3xl font-serif font-bold text-stone-100 tracking-tight">Gourmet<span className="text-orange-500">Go</span></h1>
                </div>
                <div className="flex items-center space-x-6">
                    <button
                        onClick={onLoginClick}
                        className="flex items-center space-x-2 text-stone-400 hover:text-orange-500 font-medium transition-colors duration-300"
                        aria-label="Admin Login"
                    >
                        <UserIcon />
                        <span className="hidden md:inline">Admin Login</span>
                    </button>
                    <button
                        onClick={onCartClick}
                        className="relative text-stone-400 hover:text-orange-500 transition-colors duration-300 p-2 bg-stone-900 rounded-full hover:bg-stone-800"
                        aria-label={`View Cart, ${cartItemCount} items`}
                    >
                        <CartIcon />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-sm">
                                {cartItemCount}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;