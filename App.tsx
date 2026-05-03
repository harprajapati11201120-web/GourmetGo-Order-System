import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import KitchenDashboard from './components/KitchenDashboard';
import CustomerView from './components/CustomerView';

const AppContent: React.FC = () => {
    const { state } = useAppContext();

    if (state.isLoggedIn) {
        return <KitchenDashboard />;
    }
    
    return <CustomerView />;
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
};

export default App;