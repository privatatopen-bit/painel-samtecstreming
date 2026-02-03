import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Plan, Payment, AppConfig, Notification, DashboardStats, MercadoPagoConfig } from '@/types';

interface StoreState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => { success: boolean; isAdmin: boolean };
  logout: () => void;
  
  // Users
  users: User[];
  addUser: (user: Omit<User, 'id' | 'createdAt' | 'paymentHistory'>) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getUserById: (id: string) => User | undefined;
  
  // Plans
  plans: Plan[];
  addPlan: (plan: Omit<Plan, 'id' | 'createdAt'>) => void;
  updatePlan: (id: string, data: Partial<Plan>) => void;
  deletePlan: (id: string) => void;
  
  // Payments
  payments: Payment[];
  addPayment: (payment: Omit<Payment, 'id' | 'createdAt'>) => void;
  updatePayment: (id: string, data: Partial<Payment>) => void;
  
  // Config
  config: AppConfig;
  updateConfig: (config: Partial<AppConfig>) => void;
  updateMercadoPagoConfig: (config: Partial<MercadoPagoConfig>) => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'isRead'>) => void;
  markNotificationAsRead: (id: string) => void;
  
  // Stats
  getDashboardStats: () => DashboardStats;
  
  // Initialize
  initializeData: () => void;
  resetData: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

const defaultConfig: AppConfig = {
  name: 'SamTecStreaming',
  companyName: 'SamTecStreaming IPTV',
  companyDescription: 'Sua melhor experiência em entretenimento',
  primaryColor: '#6366f1',
  supportWhatsapp: '5511943638935',
  supportEmail: 'suporte@samtecstreaming.com',
  mercadoPago: {
    publicKey: '',
    accessToken: '',
    pixEnabled: true,
    creditCardEnabled: true,
    debitCardEnabled: true,
    boletoEnabled: false,
  },
};

const defaultPlans: Omit<Plan, 'id' | 'createdAt'>[] = [
  {
    name: 'Plano Mensal',
    description: 'Acesso completo por 30 dias',
    value: 29.90,
    durationDays: 30,
    features: ['Mais de 10.000 Canais', 'Filmes e Séries', 'Qualidade HD/FHD/4K', 'Suporte 24h'],
    isActive: true,
  },
  {
    name: 'Plano Trimestral',
    description: 'Acesso completo por 90 dias - Economize 15%',
    value: 76.90,
    durationDays: 90,
    features: ['Mais de 10.000 Canais', 'Filmes e Séries', 'Qualidade HD/FHD/4K', 'Suporte 24h', 'Desconto especial'],
    isActive: true,
  },
  {
    name: 'Plano Semestral',
    description: 'Acesso completo por 180 dias - Economize 25%',
    value: 134.90,
    durationDays: 180,
    features: ['Mais de 10.000 Canais', 'Filmes e Séries', 'Qualidade HD/FHD/4K', 'Suporte Prioritário', 'Melhor custo-benefício'],
    isActive: true,
  },
  {
    name: 'Plano Anual',
    description: 'Acesso completo por 365 dias - Economize 35%',
    value: 233.90,
    durationDays: 365,
    features: ['Mais de 10.000 Canais', 'Filmes e Séries', 'Qualidade HD/FHD/4K', 'Suporte VIP', 'Melhor oferta'],
    isActive: true,
  },
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Auth
      currentUser: null,
      isAuthenticated: false,
      isAdmin: false,
      
      login: (email: string, password: string) => {
        const state = get();
        const user = state.users.find(u => u.email === email && u.password === password);
        if (user) {
          set({ 
            currentUser: user, 
            isAuthenticated: true,
            isAdmin: user.role === 'admin'
          });
          return { success: true, isAdmin: user.role === 'admin' };
        }
        return { success: false, isAdmin: false };
      },
      
      logout: () => {
        set({ currentUser: null, isAuthenticated: false, isAdmin: false });
      },
      
      // Users
      users: [],
      
      addUser: (userData) => {
        const newUser: User = {
          ...userData,
          id: generateId(),
          createdAt: new Date(),
          paymentHistory: [],
          nextPaymentDate: new Date(Date.now() + (userData.planId ? 
            (get().plans.find(p => p.id === userData.planId)?.durationDays || 30) : 30) * 24 * 60 * 60 * 1000),
        };
        set(state => ({ users: [...state.users, newUser] }));
      },
      
      updateUser: (id, data) => {
        set(state => ({
          users: state.users.map(u => u.id === id ? { ...u, ...data } : u)
        }));
      },
      
      deleteUser: (id) => {
        set(state => ({
          users: state.users.filter(u => u.id !== id)
        }));
      },
      
      getUserById: (id) => {
        return get().users.find(u => u.id === id);
      },
      
      // Plans
      plans: [],
      
      addPlan: (planData) => {
        const newPlan: Plan = {
          ...planData,
          id: generateId(),
          createdAt: new Date(),
        };
        set(state => ({ plans: [...state.plans, newPlan] }));
      },
      
      updatePlan: (id, data) => {
        set(state => ({
          plans: state.plans.map(p => p.id === id ? { ...p, ...data } : p)
        }));
      },
      
      deletePlan: (id) => {
        set(state => ({
          plans: state.plans.filter(p => p.id !== id)
        }));
      },
      
      // Payments
      payments: [],
      
      addPayment: (paymentData) => {
        const newPayment: Payment = {
          ...paymentData,
          id: generateId(),
          createdAt: new Date(),
        };
        set(state => ({ payments: [...state.payments, newPayment] }));
        
        // Se pagamento aprovado, atualiza usuário
        if (paymentData.status === 'approved') {
          const user = get().users.find(u => u.id === paymentData.userId);
          if (user) {
            const plan = get().plans.find(p => p.id === user.planId);
            const durationDays = plan?.durationDays || 30;
            const newExpirationDate = new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000);
            
            get().updateUser(user.id, {
              expirationDate: newExpirationDate,
              nextPaymentDate: newExpirationDate,
              lastPaymentDate: new Date(),
              status: 'active',
            });
          }
        }
      },
      
      updatePayment: (id, data) => {
        set(state => ({
          payments: state.payments.map(p => p.id === id ? { ...p, ...data } : p)
        }));
      },
      
      // Config
      config: defaultConfig,
      
      updateConfig: (configData) => {
        set(state => ({
          config: { ...state.config, ...configData }
        }));
      },
      
      updateMercadoPagoConfig: (mpConfig) => {
        set(state => ({
          config: {
            ...state.config,
            mercadoPago: { ...state.config.mercadoPago, ...mpConfig }
          }
        }));
      },
      
      // Notifications
      notifications: [],
      
      addNotification: (notifData) => {
        const newNotification: Notification = {
          ...notifData,
          id: generateId(),
          createdAt: new Date(),
          isRead: false,
        };
        set(state => ({ notifications: [...state.notifications, newNotification] }));
      },
      
      markNotificationAsRead: (id) => {
        set(state => ({
          notifications: state.notifications.map(n => 
            n.id === id ? { ...n, isRead: true } : n
          )
        }));
      },
      
      // Stats
      getDashboardStats: () => {
        const state = get();
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        const totalUsers = state.users.filter(u => u.role === 'user').length;
        const activeUsers = state.users.filter(u => 
          u.role === 'user' && u.status === 'active' && new Date(u.expirationDate) > now
        ).length;
        const expiredUsers = state.users.filter(u => 
          u.role === 'user' && new Date(u.expirationDate) <= now
        ).length;
        
        const monthlyRevenue = state.payments
          .filter(p => {
            const pDate = new Date(p.createdAt);
            return p.status === 'approved' && 
                   pDate.getMonth() === now.getMonth() && 
                   pDate.getFullYear() === now.getFullYear();
          })
          .reduce((sum, p) => sum + p.amount, 0);
        
        const pendingPayments = state.payments.filter(p => p.status === 'pending').length;
        
        const todayPayments = state.payments.filter(p => {
          const pDate = new Date(p.createdAt);
          return p.status === 'approved' && 
                 pDate.getFullYear() === today.getFullYear() &&
                 pDate.getMonth() === today.getMonth() &&
                 pDate.getDate() === today.getDate();
        }).length;
        
        return {
          totalUsers,
          activeUsers,
          expiredUsers,
          monthlyRevenue,
          pendingPayments,
          todayPayments,
        };
      },
      
      // Initialize - cria planos padrão se não existirem
      initializeData: () => {
        const state = get();
        
        // Cria planos padrão se não existirem
        if (state.plans.length === 0) {
          const plans: Plan[] = defaultPlans.map(plan => ({
            ...plan,
            id: generateId(),
            createdAt: new Date(),
          }));
          set({ plans });
        }
      },
      
      // Reset - limpa todos os dados (exceto config)
      resetData: () => {
        set({ 
          users: [],
          payments: [],
          notifications: [],
          currentUser: null,
          isAuthenticated: false,
          isAdmin: false,
        });
      },
    }),
    {
      name: 'samtecstreaming-storage',
    }
  )
);
