import React from 'react';
import { Order, OrderStatus, OrderType } from '../types';
import { useAppContext } from '../context/AppContext';

interface OrderCardProps {
    order: Order;
}

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
    const { dispatch } = useAppContext();

    const handleStatusChange = (newStatus: OrderStatus) => {
        dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { id: order.id, status: newStatus } });
    };

    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case OrderStatus.NEW: return 'bg-blue-100 text-blue-800';
            case OrderStatus.PREPARING: return 'bg-yellow-100 text-yellow-800';
            case OrderStatus.READY: return 'bg-green-100 text-green-800';
            case OrderStatus.COMPLETED: return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100';
        }
    };
    
    const getTypeColor = (type: OrderType) => {
      return type === OrderType.DINE_IN ? 'bg-indigo-100 text-indigo-800' : 'bg-purple-100 text-purple-800';
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-4 transition-shadow hover:shadow-lg">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="font-bold text-gray-800">{order.id}</h3>
                    <p className="text-sm text-gray-500">{order.timestamp.toLocaleTimeString()}</p>
                    <div className="mt-2 text-sm">
                        <p className="font-semibold text-gray-900">{order.customerName}</p>
                        {order.tableNumber && <p className="text-gray-600">Table: <span className="font-bold">{order.tableNumber}</span></p>}
                    </div>
                </div>
                <div className="flex flex-col items-end space-y-1">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(order.type)}`}>{order.type}</span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>{order.status}</span>
                </div>
            </div>
            
            <ul className="space-y-1 text-sm text-gray-700 border-t border-b py-2 my-2">
                {order.items.map(item => (
                    <li key={item.id} className="flex justify-between">
                        <span>{item.quantity}x {item.name}</span>
                        <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                ))}
            </ul>

            <div className="font-bold text-right mb-4">Total: ₹{order.total.toFixed(2)}</div>

            <div className="flex flex-col space-y-2 text-sm">
                {order.status === OrderStatus.NEW && (
                    <button onClick={() => handleStatusChange(OrderStatus.PREPARING)} className="w-full bg-yellow-500 text-white font-bold py-2 rounded-md hover:bg-yellow-600 transition-colors">
                        Start Preparing
                    </button>
                )}
                {order.status === OrderStatus.PREPARING && (
                     <button onClick={() => handleStatusChange(OrderStatus.READY)} className="w-full bg-green-500 text-white font-bold py-2 rounded-md hover:bg-green-600 transition-colors">
                        Mark as Ready
                    </button>
                )}
                {order.status === OrderStatus.READY && (
                     <button onClick={() => handleStatusChange(OrderStatus.COMPLETED)} className="w-full bg-gray-500 text-white font-bold py-2 rounded-md hover:bg-gray-600 transition-colors">
                        Complete Order
                    </button>
                )}
            </div>
        </div>
    );
};

export default OrderCard;