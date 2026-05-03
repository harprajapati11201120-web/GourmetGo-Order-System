import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

interface LoginProps {
    onClose: () => void;
}

const Login: React.FC<LoginProps> = ({ onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { state, dispatch } = useAppContext();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: 'LOGIN', payload: { email, password } });
    };
    
    useEffect(() => {
        if (state.isLoggedIn) {
            onClose();
        }
    }, [state.isLoggedIn, onClose]);

    useEffect(() => {
        if (state.error) {
            const timer = setTimeout(() => {
                dispatch({ type: 'CLEAR_ERROR' });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [state.error, dispatch]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="login-heading">
            <div className="bg-stone-900 rounded-lg shadow-xl border border-stone-800 p-8 w-full max-w-md relative">
                 <button onClick={onClose} className="absolute top-4 right-4 text-stone-500 hover:text-stone-300 text-2xl">&times;</button>
                <h2 id="login-heading" className="text-3xl font-serif text-center text-stone-100 mb-6">Admin Login</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-stone-300">Admin Username</label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-stone-800 border border-stone-700 text-stone-100 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-300">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-stone-800 border border-stone-700 text-stone-100 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                            required
                        />
                    </div>
                     {state.error && <p className="text-red-400 text-sm text-center">{state.error}</p>}
                    <button type="submit" className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg hover:bg-orange-700 transition-colors duration-300">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;