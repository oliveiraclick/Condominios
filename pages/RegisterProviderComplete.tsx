import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegistration } from '../context/RegistrationContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { maskCpfCnpj } from '../utils';
import { CATEGORIES_PRODUCT, CATEGORIES_SERVICE } from '../types';
import { ArrowLeft, Check, X } from 'lucide-react';

export const RegisterProviderComplete: React.FC = () => {
  const navigate = useNavigate();
  const { data, updateProviderInfo } = useRegistration();
  const [modalOpen, setModalOpen] = useState(false);
  const [tempCategories, setTempCategories] = useState<string[]>([]);

  if (!data.role || data.role !== 'provider') {
    React.useEffect(() => navigate('/register/type'), [navigate]);
    return null;
  }

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateProviderInfo({ document: maskCpfCnpj(e.target.value) });
  };

  const toggleCategory = (cat: string) => {
    if (tempCategories.includes(cat)) {
      setTempCategories(tempCategories.filter(c => c !== cat));
    } else {
      setTempCategories([...tempCategories, cat]);
    }
  };

  const openCategoryModal = () => {
    if (!data.providerInfo.type) {
      alert("Selecione primeiro se oferece Serviços ou Produtos.");
      return;
    }
    setTempCategories(data.providerInfo.categories);
    setModalOpen(true);
  };

  const saveCategories = () => {
    updateProviderInfo({ categories: tempCategories });
    setModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.providerInfo.type) return alert("Selecione o tipo de atuação.");
    if (data.providerInfo.categories.length === 0) return alert("Selecione pelo menos uma categoria.");
    
    // Final submission logic
    console.log("Full Registration Data:", data);
    alert("Cadastro enviado para análise!");
    navigate('/login');
  };

  const currentList = data.providerInfo.type === 'service' ? CATEGORIES_SERVICE : CATEGORIES_PRODUCT;

  return (
    <div className="min-h-screen p-6 bg-gray-50 max-w-lg mx-auto pb-20">
      <div className="flex items-center mb-8">
        <Link to="/register/basic" className="p-2 -ml-2 text-gray-500 hover:text-gray-900">
          <ArrowLeft size={24} />
        </Link>
        <div className="ml-2">
          <h1 className="text-2xl font-bold text-gray-900">Dados do Negócio</h1>
          <p className="text-sm text-gray-500">Para prestadores de serviço</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input 
          label="CNPJ ou CPF"
          value={data.providerInfo.document}
          onChange={handleDocumentChange}
          placeholder="00.000.000/0000-00"
          maxLength={18}
          required
        />

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-3">O que você oferece?</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => updateProviderInfo({ type: 'service', categories: [] })}
              className={`p-4 rounded-2xl border-2 transition-all text-center ${data.providerInfo.type === 'service' ? 'border-lime-400 bg-lime-50 text-gray-900 font-bold' : 'border-gray-200 bg-white text-gray-500'}`}
            >
              Serviços
            </button>
            <button
              type="button"
              onClick={() => updateProviderInfo({ type: 'product', categories: [] })}
              className={`p-4 rounded-2xl border-2 transition-all text-center ${data.providerInfo.type === 'product' ? 'border-lime-400 bg-lime-50 text-gray-900 font-bold' : 'border-gray-200 bg-white text-gray-500'}`}
            >
              Produtos
            </button>
          </div>
        </div>

        <div>
           <label className="block text-sm font-bold text-gray-700 mb-3">Categorias</label>
           <div 
             onClick={openCategoryModal}
             className="w-full min-h-[50px] bg-white border-2 border-gray-200 rounded-2xl p-4 cursor-pointer hover:border-lime-400 transition-colors flex flex-wrap gap-2 items-center"
           >
             {data.providerInfo.categories.length === 0 ? (
               <span className="text-gray-400">Toque para selecionar...</span>
             ) : (
               data.providerInfo.categories.map(cat => (
                 <span key={cat} className="px-3 py-1 bg-lime-100 text-lime-800 rounded-full text-xs font-bold">
                   {cat}
                 </span>
               ))
             )}
           </div>
        </div>

        <div className="pt-4">
          <Button type="submit" fullWidth>
            Finalizar Cadastro
          </Button>
        </div>
      </form>

      {/* Modal for Categories */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl max-h-[80vh] flex flex-col">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Selecione as categorias</h3>
                <button onClick={() => setModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
             </div>
             
             <div className="overflow-y-auto flex-1 space-y-2 mb-6 pr-2">
                {currentList.map(cat => {
                  const isSelected = tempCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`w-full text-left px-4 py-3 rounded-xl flex justify-between items-center transition-all ${isSelected ? 'bg-lime-50 border border-lime-200' : 'bg-gray-50 border border-transparent'}`}
                    >
                      <span className={isSelected ? 'font-bold text-gray-900' : 'text-gray-600'}>{cat}</span>
                      {isSelected && <Check size={20} className="text-lime-600" />}
                    </button>
                  );
                })}
             </div>

             <Button onClick={saveCategories} fullWidth>
               Confirmar Seleção
             </Button>
          </div>
        </div>
      )}
    </div>
  );
};
