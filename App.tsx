
import React, { useState, useEffect } from 'react';
import { ViewState, Employee } from './types';
import { dbService } from './services/dbService';
import Layout from './components/Layout';
import Login from './components/Login';
import Registration from './components/Registration';
import Attendance from './components/Attendance';
import History from './components/History';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('LOGIN');
  const [user, setUser] = useState<Employee | null>(null);

  useEffect(() => {
    const activeUser = dbService.getCurrentUser();
    if (activeUser) {
      setUser(activeUser);
      setCurrentView('ATTENDANCE');
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: Employee) => {
    setUser(loggedInUser);
    dbService.setCurrentUser(loggedInUser);
    setCurrentView('ATTENDANCE');
  };

  const handleLogout = () => {
    setUser(null);
    dbService.setCurrentUser(null);
    setCurrentView('LOGIN');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'LOGIN':
        return <Login onLoginSuccess={handleLoginSuccess} onGoToRegister={() => setCurrentView('REGISTRATION')} />;
      case 'REGISTRATION':
        return <Registration onRegisterSuccess={handleLoginSuccess} onGoToLogin={() => setCurrentView('LOGIN')} />;
      case 'ATTENDANCE':
        return user ? <Attendance user={user} /> : null;
      case 'HISTORY':
        return user ? <History /> : null;
      default:
        return null;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      setCurrentView={setCurrentView} 
      user={user} 
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
