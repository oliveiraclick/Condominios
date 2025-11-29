import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RegistrationProvider } from './context/RegistrationContext';

// Pages
import { Splash } from './pages/Splash';
import { Login } from './pages/Login';
import { RegisterType } from './pages/RegisterType';
import { RegisterBasic } from './pages/RegisterBasic';
import { RegisterProviderComplete } from './pages/RegisterProviderComplete';
import { Dashboard } from './pages/Dashboard';
import { ProviderProfile } from './pages/ProviderProfile';

const App: React.FC = () => {
  return (
    <HashRouter>
      <RegistrationProvider>
        <div className="font-sans antialiased text-gray-800">
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/provider/:id" element={<ProviderProfile />} />
            
            {/* Registration Flow */}
            <Route path="/register/type" element={<RegisterType />} />
            <Route path="/register/basic" element={<RegisterBasic />} />
            <Route path="/register/provider-complete" element={<RegisterProviderComplete />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </RegistrationProvider>
    </HashRouter>
  );
};

export default App;