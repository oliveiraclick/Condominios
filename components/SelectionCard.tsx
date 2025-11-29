import React from 'react';

interface SelectionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  selected?: boolean;
  onClick: () => void;
}

export const SelectionCard: React.FC<SelectionCardProps> = ({ title, description, icon, selected, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative p-6 rounded-3xl cursor-pointer transition-all duration-300 border-2 ${selected ? 'border-lime-400 bg-lime-50/50' : 'border-gray-100 bg-white hover:border-lime-200 hover:shadow-lg'}`}
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${selected ? 'bg-lime-400 text-gray-900' : 'bg-gray-100 text-gray-500'}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
};
