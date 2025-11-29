import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Hand, User, Briefcase } from 'lucide-react';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação básica: se email contém "prestador", loga como prestador, senão morador
    const role = email.includes('prestador') ? 'provider' : 'resident';
    navigate('/dashboard', { state: { role } });
  };

  const loginAsTest = (role: 'resident' | 'provider') => {
    navigate('/dashboard', { state: { role } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white">
      <div className="w-full max-w-md">
        
        {/* Header */}
        <div className="mb-8">
          <Hand className="w-10 h-10 text-lime-400 mb-4 animate-pulse" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Bem-vindo</h1>
          <p className="text-gray-500 text-lg">Entre com suas credenciais para continuar.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <Input 
            type="email" 
            placeholder="seu@email.com" 
            label="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            isPassword 
            placeholder="Digite sua senha" 
            label="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button type="submit" fullWidth>
            Entrar
          </Button>

          <div className="flex flex-col gap-4 text-center mt-6">
            <a href="#" className="text-sm font-semibold text-gray-500 hover:text-lime-600 transition-colors">
              Esqueceu a senha?
            </a>
            <Link to="/register/type" className="text-sm font-bold text-lime-600 hover:text-lime-700 underline decoration-2 underline-offset-4">
              Não tem conta? Cadastre-se
            </Link>
          </div>
        </form>

        {/* Test Login Section */}
        <div className="mt-10 p-6 bg-gray-50 rounded-3xl border border-gray-100">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 text-center">Acesso Rápido (Ambiente de Teste)</h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => loginAsTest('resident')}
              className="flex flex-col items-center justify-center p-3 bg-white border-2 border-transparent hover:border-lime-400 rounded-xl shadow-sm transition-all active:scale-95"
            >
              <div className="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center mb-2 text-lime-700">
                <User size={16} />
              </div>
              <span className="text-sm font-bold text-gray-700">Morador</span>
            </button>
            <button 
              onClick={() => loginAsTest('provider')}
              className="flex flex-col items-center justify-center p-3 bg-white border-2 border-transparent hover:border-lime-400 rounded-xl shadow-sm transition-all active:scale-95"
            >
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2 text-blue-700">
                <Briefcase size={16} />
              </div>
              <span className="text-sm font-bold text-gray-700">Prestador</span>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-400 font-medium">ou continue com</span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button variant="social" className="justify-center">
            <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
            Apple
          </Button>
          <Button variant="social" className="justify-center">
            <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
               <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </Button>
        </div>
      </div>
    </div>
  );
};