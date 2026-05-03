import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { CartItem, Order, OrderType, OrderStatus, MenuItem } from '../types';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../constants';

interface AppState {
  cart: CartItem[];
  orders: Order[];
  isLoggedIn: boolean;
  error: string | null;
}

type Action =
  | { type: 'ADD_TO_CART'; payload: MenuItem }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER'; payload: { type: OrderType; customerName: string; tableNumber?: string } }
  | { type: 'LOGIN'; payload: { email: string; password: string } }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { id: string; status: OrderStatus } }
  | { type: 'CLEAR_ERROR' };

const initialState: AppState = {
  cart: [],
  orders: [],
  isLoggedIn: false,
  error: null,
};

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.payload, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return { ...state, cart: state.cart.filter(item => item.id !== action.payload.id) };
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'PLACE_ORDER': {
      if (state.cart.length === 0) return state;
      const newOrder: Order = {
        id: `ORD-${Date.now()}`,
        items: state.cart,
        total: state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        type: action.payload.type,
        status: OrderStatus.NEW,
        timestamp: new Date(),
        customerName: action.payload.customerName,
        tableNumber: action.payload.tableNumber,
      };
      return { ...state, orders: [newOrder, ...state.orders], cart: [] };
    }
    case 'LOGIN':
      if (action.payload.email === ADMIN_EMAIL && action.payload.password === ADMIN_PASSWORD) {
        return { ...state, isLoggedIn: true, error: null };
      }
      return { ...state, error: 'Invalid credentials. Please try again.' };
    case 'LOGOUT':
      return { ...state, isLoggedIn: false };
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id ? { ...order, status: action.payload.status } : order
        ),
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};