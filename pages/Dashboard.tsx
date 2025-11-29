import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { UserRole, MOCK_PROVIDERS, ProviderProfile } from '../types';
import { LogOut, Star, MapPin, Search, Filter } from 'lucide-react';
import { ProviderDashboard } from './ProviderDashboard';

export const Dashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const role = (location.state as { role: UserRole })?.role || 'resident';
  
  // States for Resident View
  const [activeTab, setActiveTab] = useState<'product' | 'service'>('product');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleLogout = () => {
    navigate('/login');
  };

  const isResident = role === 'resident';

  // --- PROVIDER LOGIC ---
  if (!isResident) {
    return <ProviderDashboard onLogout={handleLogout} />;
  }

  // --- RESIDENT LOGIC ---
  
  // Extract unique categories based on active tab
  const availableCategories = Array.from(new Set(
    MOCK_PROVIDERS
      .filter(p => p.type === activeTab)
      .map(p => p.category)
  ));

  // Filter Logic
  const filteredProviders = MOCK_PROVIDERS.filter(provider => {
    if (provider.type !== activeTab) return false;
    if (selectedCategory && provider.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* 1. Topo da página */}
      <header className="bg-lime-400 pb-4 pt-4 shadow-lg shadow-lime-400/20 rounded-b-3xl z-10 relative">
        <div className="px-6 flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
               <span className="font-bold text-lime-600 text-xs">SC</span>
            </div>
            <span className="font-extrabold text-white tracking-wider text-sm">SERVICE CONDOS</span>
          </div>
          <button onClick={handleLogout} className="bg-white/20 p-2 rounded-full text-lime-900 hover:bg-white/40">
            <LogOut size={18} />
          </button>
        </div>

        {/* Search Bar (Optional but good for UX) */}
        <div className="px-6 mb-4">
           <div className="bg-white rounded-xl h-10 flex items-center px-3 shadow-sm">
             <Search size={18} className="text-gray-400 mr-2" />
             <input type="text" placeholder="Pesquisar..." className="bg-transparent w-full text-sm outline-none text-gray-700 placeholder-gray-400" />
           </div>
        </div>

        {/* Two Big Filter Buttons */}
        <div className="flex px-6 gap-0 relative">
          <button 
            onClick={() => { setActiveTab('product'); setSelectedCategory(null); }}
            className={`flex-1 py-3 text-center font-bold text-sm uppercase tracking-wide transition-all border-b-4 ${activeTab === 'product' ? 'border-white text-white' : 'border-transparent text-lime-800 opacity-60 hover:opacity-100'}`}
          >
            Produtos
          </button>
          <button 
             onClick={() => { setActiveTab('service'); setSelectedCategory(null); }}
             className={`flex-1 py-3 text-center font-bold text-sm uppercase tracking-wide transition-all border-b-4 ${activeTab === 'service' ? 'border-white text-white' : 'border-transparent text-lime-800 opacity-60 hover:opacity-100'}`}
          >
            Serviços
          </button>
        </div>
      </header>

      {/* 2. Filtros por Categoria */}
      <div className="bg-white py-3 px-6 shadow-sm mb-4 sticky top-0 z-0">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
           <button className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-gray-200 text-gray-500 text-xs font-bold whitespace-nowrap">
             <Filter size={12} /> Filtros
           </button>
           <div className="w-[1px] h-6 bg-gray-200 mx-1"></div>
           <button 
             onClick={() => setSelectedCategory(null)}
             className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${!selectedCategory ? 'bg-lime-400 text-gray-900' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
           >
             Todos
           </button>
           {availableCategories.map(cat => (
             <button
               key={cat}
               onClick={() => setSelectedCategory(cat)}
               className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-lime-400 text-gray-900' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* 3. Feed de Cards */}
      <div className="px-4 space-y-6">
        {filteredProviders.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p>Nenhum {activeTab === 'product' ? 'produto' : 'serviço'} encontrado nesta categoria.</p>
          </div>
        ) : (
          filteredProviders.map(provider => (
            <ProviderCard key={provider.id} provider={provider} onClick={() => navigate(`/provider/${provider.id}`)} />
          ))
        )}
      </div>
    </div>
  );
};

const ProviderCard: React.FC<{ provider: ProviderProfile; onClick: () => void }> = ({ provider, onClick }) => {
  return (
    <div onClick={onClick} className="bg-white rounded-[24px] shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden border border-gray-100 group">
      {/* Imagem de Capa */}
      <div className="relative h-48 w-full">
        <img 
          src={provider.coverImage} 
          alt={provider.name} 
          className="w-full h-full object-cover"
        />
        
        {/* Overlay Gradient for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>

        {/* Tag Morador / Externo */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide shadow-sm ${
            provider.isResident 
              ? 'bg-lime-400 text-gray-900' 
              : 'bg-white text-gray-600'
          }`}>
            {provider.isResident ? 'Morador' : 'Externo'}
          </span>
        </div>

        {/* Status "Está no condomínio" */}
        {provider.isPresent && (
          <div className="absolute bottom-3 right-4 flex items-center gap-1.5 animate-pulse">
            <div className="w-2 h-2 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(198,244,0,0.8)]"></div>
            <span className="text-xs font-bold text-lime-400 drop-shadow-md">No condomínio agora</span>
          </div>
        )}
      </div>

      {/* Informações do Card */}
      <div className="p-4 relative">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-lime-600 transition-colors">
            {provider.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-lg border border-yellow-100">
            <Star size={12} className="text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-bold text-yellow-700">{provider.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Subcategoria */}
        <p className="text-sm font-medium text-gray-500 mb-2">{provider.subcategory}</p>

        {/* Tags footer (optional info like address if resident) */}
        {provider.isResident && provider.address && (
          <div className="flex items-center text-xs text-gray-400 mt-2 border-t pt-2 border-gray-50">
             <MapPin size={12} className="mr-1" />
             {provider.address}
          </div>
        )}
      </div>
    </div>
  );
};