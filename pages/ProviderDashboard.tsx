import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ProviderProfile, Offer, PlanType, MOCK_PROVIDERS } from '../types';
import { LogOut, Eye, EyeOff, MapPin, Camera, Lock, Crown, Calendar, ShoppingBag, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface ProviderDashboardProps {
  onLogout: () => void;
}

export const ProviderDashboard: React.FC<ProviderDashboardProps> = ({ onLogout }) => {
  // Simulating fetching logged-in provider data
  const [provider, setProvider] = useState<ProviderProfile | null>(null);
  
  // Local state for edits
  const [progress, setProgress] = useState(0);
  const [expandedSection, setExpandedSection] = useState<string | null>('basic'); // 'basic', 'offers', 'posts'

  useEffect(() => {
    // Load a mock provider for demo purposes (using ID 3 "Marcos" as default Basic, can switch)
    // To demo PRO, we can toggle plan
    const initialData = MOCK_PROVIDERS.find(p => p.id === '3') || MOCK_PROVIDERS[0];
    // Initialize with some empty fields to show progress bar working
    const editableData: ProviderProfile = {
       ...initialData,
       plan: 'basic', // Force basic initially for demo
       document: initialData.document || '',
       phone: initialData.phone || '',
       socialLink: initialData.socialLink || '',
       gallery: initialData.gallery || [],
       offers: initialData.offers || [],
       posts: initialData.posts || [],
    };
    setProvider(editableData);
  }, []);

  useEffect(() => {
    if (provider) {
      calculateProgress();
    }
  }, [provider]);

  const calculateProgress = () => {
    if (!provider) return;
    const fields = [
      provider.name,
      provider.document,
      provider.phone,
      provider.category,
      provider.description,
      provider.socialLink
    ];
    const filledFields = fields.filter(f => f && f.toString().length > 0).length;
    
    let score = (filledFields / fields.length) * 60; // 60% weight on basic fields
    if (provider.gallery && provider.gallery.length > 0) score += 10;
    if (provider.offers && provider.offers.length > 0) score += 30;

    setProgress(Math.min(100, Math.round(score)));
  };

  const updateProvider = (updates: Partial<ProviderProfile>) => {
    setProvider(prev => prev ? { ...prev, ...updates } : null);
  };

  const togglePlan = () => {
    if (provider) {
      updateProvider({ plan: provider.plan === 'basic' ? 'pro' : 'basic' });
    }
  };

  if (!provider) return <div>Carregando...</div>;

  const hasServices = provider.offers?.some(o => o.type === 'service');
  const hasProducts = provider.offers?.some(o => o.type === 'product');

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      
      {/* HEADER & GREETING */}
      <div className="bg-lime-400 pt-8 pb-8 px-6 rounded-b-[32px] shadow-lg shadow-lime-200">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl font-extrabold text-lime-900">
            Olá, <br/>{provider.name.split(' ')[0]}!
          </h1>
          <button onClick={onLogout} className="bg-white/30 p-2 rounded-full text-lime-900 hover:bg-white/50 transition-colors">
            <LogOut size={20} />
          </button>
        </div>

        {/* Toggles */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between bg-white/40 backdrop-blur-sm p-3 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${provider.isVisible ? 'bg-lime-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {provider.isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
              </div>
              <span className="font-bold text-lime-900 text-sm">Visível no app</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={provider.isVisible} onChange={() => updateProvider({ isVisible: !provider.isVisible })} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between bg-white/40 backdrop-blur-sm p-3 rounded-2xl">
             <div className="flex items-center gap-3">
               <div className={`p-2 rounded-full ${provider.isPresent ? 'bg-lime-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                 <MapPin size={18} />
               </div>
               <span className="font-bold text-lime-900 text-sm">Estou no condomínio</span>
             </div>
             <label className="relative inline-flex items-center cursor-pointer">
               <input type="checkbox" checked={provider.isPresent} onChange={() => updateProvider({ isPresent: !provider.isPresent })} className="sr-only peer" />
               <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-600"></div>
             </label>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4">
        {/* PROGRESS BAR */}
        {progress < 100 && (
          <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-2xl p-4 mb-6 shadow-sm">
             <div className="flex justify-between items-end mb-2">
               <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Complete seu perfil</span>
               <span className="text-lime-600 font-extrabold">{progress}%</span>
             </div>
             <div className="w-full bg-gray-200 rounded-full h-2.5">
               <div className="bg-lime-400 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
             </div>
             <p className="text-xs text-gray-400 mt-2">Preencha ofertas e fotos para atingir 100%.</p>
          </div>
        )}

        {/* --- EDITABLE SECTIONS --- */}

        {/* 1. DADOS DO NEGÓCIO */}
        <section className="bg-white rounded-3xl p-5 shadow-sm mb-4 border border-gray-100">
           <div 
             className="flex justify-between items-center cursor-pointer"
             onClick={() => setExpandedSection(expandedSection === 'basic' ? null : 'basic')}
           >
              <h2 className="text-lg font-bold text-gray-800">Dados do Negócio</h2>
              {expandedSection === 'basic' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
           </div>
           
           {expandedSection === 'basic' && (
             <div className="mt-4 space-y-4 animate-fade-in">
               <Input label="Nome do Negócio" value={provider.name} onChange={(e) => updateProvider({ name: e.target.value })} />
               <Input label="CPF ou CNPJ" value={provider.document} onChange={(e) => updateProvider({ document: e.target.value })} />
               <Input label="Telefone / WhatsApp" value={provider.phone} onChange={(e) => updateProvider({ phone: e.target.value })} />
               <Input label="Categoria" value={provider.category} onChange={(e) => updateProvider({ category: e.target.value })} />
               <Input label="Link Rede Social" placeholder="Instagram, Facebook..." value={provider.socialLink} onChange={(e) => updateProvider({ socialLink: e.target.value })} />
               
               <div>
                 <label className="block text-sm font-semibold text-gray-600 mb-1 ml-1">Descrição</label>
                 <textarea 
                   className="w-full p-4 rounded-2xl bg-white border-2 border-gray-100 focus:border-lime-400 focus:outline-none transition-colors text-gray-800"
                   rows={3}
                   value={provider.description}
                   onChange={(e) => updateProvider({ description: e.target.value })}
                 />
               </div>

               {/* Mock Gallery Upload */}
               <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2 ml-1">Galeria de Fotos</label>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                     <button className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-lime-500 hover:border-lime-400 transition-colors">
                        <Camera size={24} />
                     </button>
                     {provider.gallery?.map((img, idx) => (
                       <div key={idx} className="flex-shrink-0 w-20 h-20 rounded-xl bg-gray-200 overflow-hidden relative">
                          <img src={img} alt="" className="w-full h-full object-cover" />
                       </div>
                     ))}
                     {/* Placeholder to show populated gallery if empty */}
                     {!provider.gallery?.length && (
                       <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-xs text-gray-400 text-center px-1">
                         Sem fotos
                       </div>
                     )}
                  </div>
               </div>
             </div>
           )}
        </section>

        {/* 2. OFERTAS */}
        <section className="bg-white rounded-3xl p-5 shadow-sm mb-4 border border-gray-100">
          <div 
             className="flex justify-between items-center cursor-pointer"
             onClick={() => setExpandedSection(expandedSection === 'offers' ? null : 'offers')}
           >
              <h2 className="text-lg font-bold text-gray-800">Ofertas (Produtos/Serviços)</h2>
              {expandedSection === 'offers' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
           </div>

           {expandedSection === 'offers' && (
             <div className="mt-4 space-y-4 animate-fade-in">
                {provider.offers?.map((offer, index) => (
                  <div key={offer.id} className="p-4 border border-gray-100 rounded-2xl bg-gray-50 flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                         <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${offer.type === 'service' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                           {offer.type === 'service' ? 'Serviço' : 'Produto'}
                         </span>
                         <h3 className="font-bold text-gray-800">{offer.title}</h3>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1">{offer.description}</p>
                      <p className="text-sm font-bold text-lime-600 mt-1">R$ {offer.price?.toFixed(2)}</p>
                    </div>
                    <button className="text-red-400 hover:text-red-600 p-2">
                       <Trash2 size={18} />
                    </button>
                  </div>
                ))}

                <Button variant="outline" fullWidth icon={<Plus size={18} />} className="border-dashed border-gray-300 text-gray-400 hover:text-lime-600">
                   Adicionar Nova Oferta
                </Button>
             </div>
           )}
        </section>

        {/* 3. POSTS */}
        <section className="bg-white rounded-3xl p-5 shadow-sm mb-8 border border-gray-100">
           <div 
             className="flex justify-between items-center cursor-pointer"
             onClick={() => setExpandedSection(expandedSection === 'posts' ? null : 'posts')}
           >
              <h2 className="text-lg font-bold text-gray-800">Posts (Novidades)</h2>
              {expandedSection === 'posts' ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
           </div>
           {expandedSection === 'posts' && (
             <div className="mt-4">
               <p className="text-sm text-gray-500 mb-4">Compartilhe atualizações com seus vizinhos.</p>
               <Button variant="outline" fullWidth icon={<Plus size={18} />} className="border-dashed border-gray-300 text-gray-400 hover:text-lime-600">
                   Criar Novo Post
               </Button>
             </div>
           )}
        </section>

        {/* --- PRO MODULES --- */}
        <div className="mb-6 flex items-center justify-between">
           <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Funcionalidades PRO</h2>
           {/* Dev Tool to toggle plan */}
           <button onClick={togglePlan} className="text-[10px] text-gray-300 hover:text-gray-500">
             (Simular {provider.plan === 'basic' ? 'Upgrade' : 'Downgrade'})
           </button>
        </div>

        {/* AGENDAMENTO (Only if has services) */}
        {/* We show it even if locked, but maybe hide if no services? Prompt implies modules exist. */}
        <div className={`relative rounded-3xl p-5 mb-4 border transition-all duration-300 ${provider.plan === 'pro' ? 'bg-white border-lime-200 shadow-md shadow-lime-100' : 'bg-gray-100 border-gray-200 opacity-70 grayscale'}`}>
           {provider.plan === 'basic' && (
             <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] rounded-3xl">
                <div className="bg-gray-900 text-white p-3 rounded-full mb-2 shadow-xl">
                   <Lock size={20} />
                </div>
                <p className="font-bold text-gray-800 mb-2">Módulo Agendamento</p>
                <button onClick={togglePlan} className="px-4 py-2 bg-lime-400 hover:bg-lime-500 text-gray-900 rounded-xl font-bold text-xs shadow-lg shadow-lime-400/30 flex items-center gap-2">
                   <Crown size={14} /> Fazer Upgrade PRO
                </button>
             </div>
           )}

           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                 <Calendar size={20} />
              </div>
              <div>
                 <h3 className="font-bold text-gray-800">Agendamento</h3>
                 <p className="text-xs text-gray-500">Gerencie seus horários</p>
              </div>
           </div>

           <div className="space-y-3">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex justify-between items-center">
                 <span className="text-sm font-medium text-gray-600">Disponibilizar Horários</span>
                 <ChevronDown size={16} className="text-gray-400" />
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex justify-between items-center">
                 <span className="text-sm font-medium text-gray-600">Meus Agendamentos</span>
                 <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-md">2 novos</span>
              </div>
           </div>
           
           {!hasServices && provider.plan === 'pro' && (
              <p className="text-xs text-red-400 mt-2">* Adicione ofertas de Serviço para usar.</p>
           )}
        </div>

        {/* CARRINHO (Only if has products) */}
        <div className={`relative rounded-3xl p-5 mb-20 border transition-all duration-300 ${provider.plan === 'pro' ? 'bg-white border-lime-200 shadow-md shadow-lime-100' : 'bg-gray-100 border-gray-200 opacity-70 grayscale'}`}>
           {provider.plan === 'basic' && (
             <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] rounded-3xl">
                <div className="bg-gray-900 text-white p-3 rounded-full mb-2 shadow-xl">
                   <Lock size={20} />
                </div>
                <p className="font-bold text-gray-800 mb-2">Módulo Pedidos</p>
                <button onClick={togglePlan} className="px-4 py-2 bg-lime-400 hover:bg-lime-500 text-gray-900 rounded-xl font-bold text-xs shadow-lg shadow-lime-400/30 flex items-center gap-2">
                   <Crown size={14} /> Fazer Upgrade PRO
                </button>
             </div>
           )}

           <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                 <ShoppingBag size={20} />
              </div>
              <div>
                 <h3 className="font-bold text-gray-800">Loja & Pedidos</h3>
                 <p className="text-xs text-gray-500">Receba encomendas pelo app</p>
              </div>
           </div>

           {/* Product Toggles List */}
           <div className="space-y-3">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex justify-between items-center">
                 <span className="text-sm font-medium text-gray-600">Pedidos Recebidos</span>
                 <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-0.5 rounded-md">0</span>
              </div>
              
              <p className="text-xs font-bold text-gray-400 uppercase mt-2">Disponibilidade no Catálogo</p>
              {provider.offers?.filter(o => o.type === 'product').map(prod => (
                <div key={prod.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                   <span className="text-sm text-gray-700">{prod.title}</span>
                   <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={prod.isAvailableForOrder} readOnly className="sr-only peer" />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-lime-500"></div>
                  </label>
                </div>
              ))}
              
              {(!hasProducts && provider.plan === 'pro') && (
                 <p className="text-xs text-orange-400 italic text-center py-2">Cadastre produtos nas suas Ofertas para ativar a loja.</p>
              )}
           </div>
        </div>

      </div>
    </div>
  );
};
