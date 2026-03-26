import { useState } from 'react';
import Layout from './components/Layout';
import OrdersPage from './pages/OrdersPage';
import TasksPage from './pages/TasksPage';
import ProfilePage from './pages/ProfilePage';
import GeneratePage from './pages/GeneratePage';
import { MainProvider } from './contexts/MainContext';

export default function App() {
  const [activeTab, setActiveTab] = useState('orders');

  const renderPage = () => {
    switch (activeTab) {
      case 'orders':
        return <OrdersPage />;
      case 'tasks':
        return <TasksPage />;
      case 'profile':
        return <ProfilePage />;
      case 'generate':
        return <GeneratePage />;
      default:
        return <OrdersPage />;
    }
  };

  return (
    <MainProvider>
      <Layout activeTab={activeTab} onTabChange={setActiveTab}>
        {renderPage()}
      </Layout>
    </MainProvider>
  );
}

