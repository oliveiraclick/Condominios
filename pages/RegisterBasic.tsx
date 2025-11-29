import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegistration } from '../context/RegistrationContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { maskPhone, maskDate } from '../utils';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export const RegisterBasic: React.FC = () => {
  const navigate = useNavigate();
  const { data, updateBasicInfo } = useRegistration();

  if (!data.role) {
    // Redirect if refreshed without role
    React.useEffect(() => navigate('/register/type'), [navigate]);
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'phone') formattedValue = maskPhone(value);
    if (name === 'birthDate') formattedValue = maskDate(value);

    updateBasicInfo({ [name]: formattedValue });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.basicInfo.password !== data.basicInfo.confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }

    if (data.role === 'resident') {
      // Residents finish here (for this MVP scope)
      alert("Cadastro de morador finalizado com sucesso!");
      navigate('/login');
    } else {
      // Providers go to next step
      navigate('/register/provider-complete');
    }
  };

  const isResident = data.role === 'resident';

  return (
    <div className="min-h-screen p-6 bg-gray-50 max-w-lg mx-auto">
      <div className="flex items-center mb-8">
        <Link to="/register/type" className="p-2 -ml-2 text-gray-500 hover:text-gray-900">
          <ArrowLeft size={24} />
        </Link>
        <div className="ml-2">
          <h1 className="text-2xl font-bold text-gray-900">Informações Básicas</h1>
          <p className="text-sm text-gray-500">Cadastro como {isResident ? 'Morador' : 'Prestador'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Nome Completo"
          name="name"
          placeholder="Seu nome"
          value={data.basicInfo.name}
          onChange={handleChange}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input 
            label="Telefone"
            name="phone"
            placeholder="(00) 00000-0000"
            value={data.basicInfo.phone}
            onChange={handleChange}
            maxLength={15}
            required
          />
          <Input 
            label="Nascimento"
            name="birthDate"
            placeholder="DD/MM/AAAA"
            value={data.basicInfo.birthDate}
            onChange={handleChange}
            maxLength={10}
            required
          />
        </div>

        {isResident && (
          <>
            <Input 
              label="Condomínio"
              name="condoName"
              placeholder="Nome do seu condomínio"
              value={data.basicInfo.condoName || ''}
              onChange={handleChange}
              required
            />
             <Input 
              label="Endereço / Bloco / Apt"
              name="address"
              placeholder="Ex: Bloco B, Apt 402"
              value={data.basicInfo.address || ''}
              onChange={handleChange}
              required
            />
          </>
        )}

        <Input 
          label="E-mail"
          name="email"
          type="email"
          placeholder="seu@email.com"
          value={data.basicInfo.email}
          onChange={handleChange}
          required
        />

        <Input 
          label="Senha"
          name="password"
          isPassword
          placeholder="Crie uma senha"
          value={data.basicInfo.password}
          onChange={handleChange}
          required
        />
        
        <Input 
          label="Confirmar Senha"
          name="confirmPassword"
          isPassword
          placeholder="Confirme a senha"
          value={data.basicInfo.confirmPassword}
          onChange={handleChange}
          required
        />

        <div className="pt-4">
          <Button type="submit" fullWidth>
            {isResident ? 'Finalizar Cadastro' : 'Continuar'} 
            {!isResident && <ChevronRight size={20} />}
          </Button>
        </div>
      </form>
    </div>
  );
};
