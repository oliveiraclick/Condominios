import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PROVIDERS } from '../types';
import { ArrowLeft, Star, MapPin, Share2, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';

export const ProviderProfile: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const provider = MOCK_PROVIDERS.find(p => p.id === id);

  if (!provider) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Prestador não encontrado.</p>
        <Button onClick={() => navigate(-1)}>Voltar</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header Image */}
      <div className="relative h-64 w-full">
        <img src={provider.coverImage} alt={provider.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50"></div>
        
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>

        <button 
          className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
        >
          <Share2 size={20} />
        </button>
      </div>

      <div className="-mt-10 relative bg-white rounded-t-[32px] px-6 pt-8">
        {/* Title & Badge */}
        <div className="flex justify-between items-start mb-2">
           <div>
             <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide mb-2 ${provider.isResident ? 'bg-lime-100 text-lime-800' : 'bg-gray-100 text-gray-600'}`}>
                {provider.isResident ? 'Vizinho Morador' : 'Prestador Externo'}
             </span>
             <h1 className="text-2xl font-extrabold text-gray-900">{provider.name}</h1>
           </div>
           <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-yellow-700">{provider.rating}</span>
              </div>
           </div>
        </div>

        <p className="text-gray-500 font-medium mb-4">{provider.subcategory} • {provider.category}</p>
        
        {provider.isResident && provider.address && (
          <div className="flex items-center text-sm text-gray-500 mb-6 bg-gray-50 p-3 rounded-xl">
             <MapPin size={16} className="mr-2 text-lime-600" />
             <span className="font-semibold">{provider.address}</span>
          </div>
        )}

        <hr className="border-gray-100 mb-6" />

        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Sobre</h2>
          <p className="text-gray-600 leading-relaxed text-sm">
            {provider.description}
          </p>
        </div>

        {/* Mock Tabs for Profile Content */}
        <div className="mb-6">
           <div className="flex border-b border-gray-100 mb-4">
             <button className="pb-3 border-b-2 border-lime-400 font-bold text-gray-900 mr-6">
               Ofertas
             </button>
             <button className="pb-3 border-b-2 border-transparent font-medium text-gray-400 mr-6">
               Fotos
             </button>
             <button className="pb-3 border-b-2 border-transparent font-medium text-gray-400">
               Avaliações
             </button>
           </div>
           
           <div className="grid grid-cols-2 gap-4">
             {/* Mock Offer Items */}
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="bg-gray-50 rounded-2xl p-3">
                 <div className="bg-gray-200 h-24 rounded-xl mb-2 w-full"></div>
                 <div className="h-3 w-3/4 bg-gray-200 rounded mb-1"></div>
                 <div className="h-3 w-1/2 bg-gray-200 rounded"></div>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex items-center justify-between">
         <div className="flex flex-col">
            <span className="text-xs text-gray-400 font-bold uppercase">Status</span>
            <span className={`text-sm font-bold ${provider.isPresent ? 'text-lime-600' : 'text-gray-500'}`}>
              {provider.isPresent ? '• Disponível no condomínio' : '• Indisponível agora'}
            </span>
         </div>
         <Button className="!rounded-full !px-8 shadow-lime-200">
            <MessageCircle size={20} />
            Contatar
         </Button>
      </div>
    </div>
  );
};