import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SelectionCard } from '../components/SelectionCard';
import { Home, Briefcase } from 'lucide-react';
import { useRegistration } from '../context/RegistrationContext';

export const RegisterType: React.FC = () => {
  const navigate = useNavigate();
  const { updateData } = useRegistration();

  const selectRole = (role: 'resident' | 'provider') => {
    updateData({ role });
    navigate('/register/basic');
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50 flex flex-col justify-center max-w-lg mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Criar Conta</h1>
        <p className="text-gray-500">Escolha como você deseja se cadastrar na plataforma.</p>
      </div>

      <div className="space-y-4">
        <SelectionCard 
          title="Sou Morador"
          description="Solicite serviços para seu apartamento ou casa com facilidade."
          icon={<Home size={24} strokeWidth={1.5} />}
          onClick={() => selectRole('resident')}
        />

        <SelectionCard 
          title="Sou Prestador"
          description="Quero oferecer meu negócio ou serviços aos moradores."
          icon={<Briefcase size={24} strokeWidth={1.5} />}
          onClick={() => selectRole('provider')}
        />
      </div>

      <div className="mt-12 text-center">
        <Link to="/login" className="text-lime-600 font-bold hover:underline">
          Já tem conta? Faça login
        </Link>
      </div>
    </div>
  );
};
