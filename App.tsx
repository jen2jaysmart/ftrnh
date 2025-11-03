
import React, { useState } from 'react';
import AuthScreen from './components/AuthScreen';
import ChatScreen from './components/ChatScreen';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <AuthScreen onAuth={() => setIsAuthenticated(true)} />;
  }

  return <ChatScreen />;
};

export default App;
