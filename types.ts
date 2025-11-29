export type UserRole = 'resident' | 'provider' | null;
export type ProviderType = 'service' | 'product' | null;
export type PlanType = 'basic' | 'pro';

export interface RegistrationState {
  role: UserRole;
  basicInfo: {
    name: string;
    phone: string;
    birthDate: string;
    email: string;
    password: string;
    confirmPassword: string;
    condoName?: string; // Resident only
    address?: string; // Resident only
  };
  providerInfo: {
    document: string; // CPF or CNPJ
    type: ProviderType;
    categories: string[];
  };
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  price?: number;
  type: 'service' | 'product';
  imageUrl?: string;
  isAvailableForOrder?: boolean; // Only for products
}

export interface Post {
  id: string;
  imageUrl: string;
  description: string;
  date: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'completed';
}

export interface Order {
  id: string;
  clientName: string;
  items: { name: string; quantity: number }[];
  total: number;
  date: string;
  status: 'new' | 'preparing' | 'ready';
}

export interface ProviderProfile {
  id: string;
  name: string;
  type: 'service' | 'product';
  category: string;
  subcategory: string;
  isResident: boolean; // "Morador" tag
  isPresent: boolean; // "No condomínio agora" status
  isVisible: boolean; // "Disponível" toggle
  rating: number;
  coverImage: string;
  description: string;
  address?: string; // Bloco/Apt if resident
  
  // Extended Profile Data
  document?: string;
  phone?: string;
  socialLink?: string;
  gallery?: string[];
  offers?: Offer[];
  posts?: Post[];
  
  // PRO Modules
  plan: PlanType;
  appointments?: Appointment[];
  orders?: Order[];
}

export const CATEGORIES_SERVICE = [
  "Encanador", "Eletricista", "Pintor", "Churrasqueiro", "Músico", "Jardineiro", "Diarista", "Personal Trainer"
];

export const CATEGORIES_PRODUCT = [
  "Roupa Infantil", "Acessórios", "Maquiagem", "Alimentação", "Artesanato", "Pet Shop", "Decoração"
];

// Mock Data for the Dashboard Feed
export const MOCK_PROVIDERS: ProviderProfile[] = [
  {
    id: '1',
    name: 'Vila di Italia',
    type: 'product',
    category: 'Alimentação',
    subcategory: 'Gelateria Artesanal',
    isResident: true,
    isPresent: true,
    isVisible: true,
    rating: 4.8,
    coverImage: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?q=80&w=800&auto=format&fit=crop',
    description: 'Sorvetes artesanais feitos com ingredientes italianos. Temos opções sem lactose e veganas.',
    address: 'Bloco B, Apt 302',
    plan: 'pro',
    document: '12.345.678/0001-90',
    offers: [
      { id: '101', title: 'Gelato 1kg', description: 'Pote de 1kg, escolha até 3 sabores.', price: 65.00, type: 'product', isAvailableForOrder: true },
      { id: '102', title: 'Picolé Artesanal', description: 'Fruta natural.', price: 12.00, type: 'product', isAvailableForOrder: true }
    ]
  },
  {
    id: '2',
    name: 'Ateliê da Juju',
    type: 'product',
    category: 'Criança',
    subcategory: 'Laços e Roupas',
    isResident: false,
    isPresent: false,
    isVisible: true,
    rating: 4.9,
    coverImage: 'https://images.unsplash.com/photo-1515488042361-25f4682ae2c7?q=80&w=800&auto=format&fit=crop',
    description: 'Laços personalizados e roupas infantis sob medida. Entregamos no condomínio toda terça e quinta.',
    plan: 'basic'
  },
  {
    id: '3',
    name: 'Marcos Reparos',
    type: 'service',
    category: 'Casa',
    subcategory: 'Eletricista',
    isResident: true,
    isPresent: true,
    isVisible: true,
    rating: 4.5,
    coverImage: 'https://images.unsplash.com/photo-1621905476047-33f0a579c096?q=80&w=800&auto=format&fit=crop',
    description: 'Eletricista residencial com 10 anos de experiência. Troca de chuveiros, tomadas e instalação de luminárias.',
    address: 'Bloco A, Apt 104',
    plan: 'basic',
    offers: [
        { id: '301', title: 'Troca de Chuveiro', description: 'Mão de obra para troca de resistência ou chuveiro completo.', price: 80.00, type: 'service' }
    ]
  },
  {
    id: '4',
    name: 'Studio Glow',
    type: 'service',
    category: 'Beleza',
    subcategory: 'Manicure e Pedicure',
    isResident: false,
    isPresent: true,
    isVisible: true,
    rating: 5.0,
    coverImage: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=800&auto=format&fit=crop',
    description: 'Atendimento à domicílio ou no salão parceiro. Especialista em unhas de gel.',
    plan: 'pro'
  },
  {
    id: '5',
    name: 'Pet Walker Boss',
    type: 'service',
    category: 'Cuidados',
    subcategory: 'Passeador de Cães',
    isResident: true,
    isPresent: false,
    isVisible: false,
    rating: 4.7,
    coverImage: 'https://images.unsplash.com/photo-1581888227599-77981198520d?q=80&w=800&auto=format&fit=crop',
    description: 'Seu cãozinho feliz e saudável. Passeios de 30min ou 1h dentro do condomínio.',
    plan: 'basic'
  },
  {
    id: '6',
    name: 'Delícias da Tarde',
    type: 'product',
    category: 'Alimentação',
    subcategory: 'Bolos e Tortas',
    isResident: true,
    isPresent: true,
    isVisible: true,
    rating: 4.6,
    coverImage: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=800&auto=format&fit=crop',
    description: 'Bolos caseiros fresquinhos todos os dias. Aceitamos encomendas para festas.',
    plan: 'basic'
  }
];