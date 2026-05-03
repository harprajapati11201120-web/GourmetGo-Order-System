import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Order, OrderStatus } from '../types';
import OrderCard from './OrderCard';

const LogoutIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
    </svg>
);


const KitchenDashboard: React.FC = () => {
    const { state, dispatch } = useAppContext();
    const { orders } = state;

    const filterOrders = (status: OrderStatus) => orders.filter(order => order.status === status);

    const columns: { title: string; status: OrderStatus; orders: Order[] }[] = [
        { title: 'New Orders', status: OrderStatus.NEW, orders: filterOrders(OrderStatus.NEW).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()) },
        { title: 'Preparing', status: OrderStatus.PREPARING, orders: filterOrders(OrderStatus.PREPARING).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()) },
        { title: 'Ready for Pickup', status: OrderStatus.READY, orders: filterOrders(OrderStatus.READY).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()) },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white shadow-sm border-b pb-4 pt-4 px-6 md:px-8">
                <div className="container mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-serif text-gray-800 font-bold">Kitchen Dashboard</h1>
                        <p className="text-gray-500 text-sm mt-1">Manage orders effectively</p>
                    </div>
                    <button
                        onClick={() => dispatch({ type: 'LOGOUT' })}
                        className="flex items-center bg-gray-100 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors border border-gray-200"
                    >
                       <LogoutIcon />
                        Logout
                    </button>
                </div>
            </header>
            <main className="flex-grow container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full">
                    {columns.map(col => (
                        <div key={col.status} className="bg-gray-100/50 rounded-xl p-5 flex flex-col border border-gray-200 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-lg font-bold text-gray-700 flex-shrink-0">{col.title}</h2>
                                <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-sm font-bold">{col.orders.length}</span>
                            </div>
                            <div className="kitchen-scrollbar space-y-4 h-[calc(100vh-16rem)] overflow-y-auto pr-2">
                                {col.orders.length > 0 ? (
                                    col.orders.map(order => <OrderCard key={order.id} order={order} />)
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-center">
                                        <div className="bg-white p-4 rounded-full shadow-sm mb-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-400">
                                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-500 font-medium">No orders in this column.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default KitchenDashboard;