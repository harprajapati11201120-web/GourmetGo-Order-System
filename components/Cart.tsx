import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { OrderType } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

const TrashIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
    </svg>
);

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useAppContext();
  const [orderType, setOrderType] = useState<OrderType>(OrderType.TAKEAWAY);
  const [customerName, setCustomerName] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  useEffect(() => {
    if (isOpen) {
        setCustomerName('');
        setTableNumber('');
        setOrderType(OrderType.TAKEAWAY);
    }
  }, [isOpen]);

  const handlePlaceOrder = () => {
    dispatch({ 
        type: 'PLACE_ORDER', 
        payload: { 
            type: orderType, 
            customerName, 
            tableNumber: orderType === OrderType.DINE_IN ? tableNumber : undefined 
        } 
    });
    onClose();
  };
  
  const handleUpdateQuantity = (id: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const isOrderButtonDisabled =
    state.cart.length === 0 ||
    !customerName.trim() ||
    (orderType === OrderType.DINE_IN && !tableNumber.trim());

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-stone-900 border-l border-stone-800 shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-heading"
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-6 border-b border-stone-800">
            <h2 id="cart-heading" className="text-2xl font-serif text-stone-100">Your Order</h2>
            <button onClick={onClose} className="text-stone-500 hover:text-stone-300 text-3xl leading-none">&times;</button>
          </div>

          {state.cart.length > 0 ? (
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {state.cart.map(item => (
                <div key={item.id} className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-16 h-16 rounded-md object-cover" />
                  <div className="flex-grow">
                    <h3 className="font-semibold text-stone-100">{item.name}</h3>
                    <p className="text-sm text-stone-400">₹{item.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 border border-stone-700 rounded-full text-stone-400 hover:bg-stone-800">-</button>
                        <span className="w-8 text-center font-medium text-stone-200">{item.quantity}</span>
                        <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 border border-stone-700 rounded-full text-stone-400 hover:bg-stone-800">+</button>
                    </div>
                  </div>
                  <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })} className="text-stone-500 hover:text-red-500" aria-label={`Remove ${item.name} from cart`}>
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex-grow flex items-center justify-center text-stone-500">
              <p>Your cart is empty.</p>
            </div>
          )}

          <div className="p-6 border-t border-stone-800 bg-stone-950">
            <div className="flex justify-center space-x-2 mb-4">
              <button 
                onClick={() => setOrderType(OrderType.DINE_IN)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${orderType === OrderType.DINE_IN ? 'bg-orange-500 text-white' : 'bg-stone-800 text-stone-400'}`}>
                {OrderType.DINE_IN}
              </button>
              <button 
                onClick={() => setOrderType(OrderType.TAKEAWAY)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${orderType === OrderType.TAKEAWAY ? 'bg-orange-500 text-white' : 'bg-stone-800 text-stone-400'}`}>
                {OrderType.TAKEAWAY}
              </button>
            </div>
            
            <div className="space-y-4 mb-4">
              <div>
                <label htmlFor="customerName" className="block text-sm font-medium text-stone-300">Your Name</label>
                <input
                  type="text"
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 bg-stone-800 border border-stone-700 text-stone-100 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  placeholder="e.g., Jane Doe"
                  required
                />
              </div>
              {orderType === OrderType.DINE_IN && (
                <div>
                  <label htmlFor="tableNumber" className="block text-sm font-medium text-stone-300">Table Number</label>
                  <input
                    type="text"
                    id="tableNumber"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 bg-stone-800 border border-stone-700 text-stone-100 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="e.g., T5"
                    required
                  />
                </div>
              )}
            </div>

            <div className="flex justify-between items-center mb-4 text-lg font-bold text-stone-100">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <button
              onClick={handlePlaceOrder}
              disabled={isOrderButtonDisabled}
              className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg hover:bg-orange-700 transition-colors duration-300 disabled:bg-stone-800 disabled:text-stone-500 disabled:cursor-not-allowed"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;