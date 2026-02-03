import { useState, useEffect } from 'react';
import { useStore } from '@/hooks/useStore';
import type { User, Plan } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { 
  Users, 
  CreditCard, 
  Settings, 
  Package, 
  TrendingUp, 
  DollarSign, 
  UserPlus, 
  Edit2, 
  Trash2, 
  Search,
  LogOut,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  FileText,
  QrCode,
  RefreshCw,
  Shield,
  BookOpen,
  ExternalLink
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';

export function AdminDashboard() {
  const navigate = useNavigate();
  const { 
    currentUser, 
    logout, 
    users, 
    plans, 
    payments, 
    config,
    addUser, 
    updateUser, 
    deleteUser, 
    addPlan, 
    updatePlan, 
    deletePlan,
    updateConfig,
    updateMercadoPagoConfig,
    getDashboardStats 
  } = useStore();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState(getDashboardStats());

  // Form states
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    whatsapp: '',
    planId: '',
    planValue: 0,
    iptvUsername: '',
    iptvPassword: '',
    notes: '',
  });

  const [newPlan, setNewPlan] = useState({
    name: '',
    description: '',
    value: 0,
    durationDays: 30,
    features: [''],
    isActive: true,
  });

  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [mpConfig, setMpConfig] = useState(config.mercadoPago);

  useEffect(() => {
    setStats(getDashboardStats());
  }, [users, payments, getDashboardStats]);

  // Redirect if not admin
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/admin-login');
    }
  }, [currentUser, navigate]);

  const filteredUsers = users.filter(u => 
    u.role === 'user' && (
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.includes(searchQuery)
    )
  );

  const handleAddUser = () => {
    const selectedPlan = plans.find(p => p.id === newUser.planId);
    addUser({
      ...newUser,
      role: 'user',
      status: 'active',
      expirationDate: new Date(Date.now() + (selectedPlan?.durationDays || 30) * 24 * 60 * 60 * 1000),
      nextPaymentDate: new Date(Date.now() + (selectedPlan?.durationDays || 30) * 24 * 60 * 60 * 1000),
    });
    setNewUser({
      name: '', email: '', password: '', phone: '', whatsapp: '',
      planId: '', planValue: 0, iptvUsername: '', iptvPassword: '', notes: '',
    });
  };

  const handleUpdateUser = () => {
    if (editingUser) {
      updateUser(editingUser.id, editingUser);
      setEditingUser(null);
    }
  };

  const handleAddPlan = () => {
    addPlan(newPlan);
    setNewPlan({ name: '', description: '', value: 0, durationDays: 30, features: [''], isActive: true });
  };

  const handleUpdatePlan = () => {
    if (editingPlan) {
      updatePlan(editingPlan.id, editingPlan);
      setEditingPlan(null);
    }
  };

  const handleSaveMpConfig = () => {
    updateMercadoPagoConfig(mpConfig);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Ativo</Badge>;
      case 'inactive': return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/50">Inativo</Badge>;
      case 'suspended': return <Badge className="bg-red-500/20 text-red-400 border-red-500/50">Suspenso</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'approved': return <Badge className="bg-green-500/20 text-green-400 border-green-500/50">Aprovado</Badge>;
      case 'pending': return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">Pendente</Badge>;
      case 'rejected': return <Badge className="bg-red-500/20 text-red-400 border-red-500/50">Rejeitado</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  if (!currentUser || currentUser.role !== 'admin') return null;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">SamTecStreaming</h1>
                <p className="text-xs text-slate-400">Painel Administrativo</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate('/install-guide')}
                className="hidden md:flex border-slate-700 text-slate-300"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Manual de Instalação
              </Button>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">{currentUser?.name}</p>
                <p className="text-xs text-slate-400">Administrador</p>
              </div>
              <Avatar className="h-10 w-10 border-2 border-indigo-500">
                <AvatarImage src={currentUser?.photoUrl} />
                <AvatarFallback className="bg-indigo-600 text-white">
                  {currentUser?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="icon" onClick={logout} className="text-slate-400 hover:text-white">
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-900 border border-slate-800 p-1 flex flex-wrap gap-1">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Usuários
            </TabsTrigger>
            <TabsTrigger value="plans" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Planos
            </TabsTrigger>
            <TabsTrigger value="payments" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              <CreditCard className="w-4 h-4 mr-2" />
              Pagamentos
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Total de Usuários</CardTitle>
                  <Users className="w-4 h-4 text-indigo-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stats.totalUsers}</div>
                  <p className="text-xs text-slate-500 mt-1">{stats.activeUsers} ativos</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Receita Mensal</CardTitle>
                  <DollarSign className="w-4 h-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">R$ {stats.monthlyRevenue.toFixed(2)}</div>
                  <p className="text-xs text-slate-500 mt-1">{stats.todayPayments} pagamentos hoje</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Pagamentos Pendentes</CardTitle>
                  <Clock className="w-4 h-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stats.pendingPayments}</div>
                  <p className="text-xs text-slate-500 mt-1">Aguardando confirmação</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Usuários Expirados</CardTitle>
                  <XCircle className="w-4 h-4 text-red-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{stats.expiredUsers}</div>
                  <p className="text-xs text-slate-500 mt-1">Precisam renovar</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Taxa de Ativação</CardTitle>
                  <TrendingUp className="w-4 h-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    {stats.totalUsers > 0 ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0}%
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Dos usuários totais</p>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-400">Ticket Médio</CardTitle>
                  <CreditCard className="w-4 h-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    R$ {payments.filter(p => p.status === 'approved').length > 0 
                      ? (payments.filter(p => p.status === 'approved').reduce((sum, p) => sum + p.amount, 0) / payments.filter(p => p.status === 'approved').length).toFixed(2)
                      : '0.00'}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Por pagamento aprovado</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Atividade Recente</CardTitle>
                <CardDescription className="text-slate-400">Últimos pagamentos realizados</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-4">
                    {payments.slice().reverse().slice(0, 10).map((payment) => {
                      const user = users.find(u => u.id === payment.userId);
                      return (
                        <div key={payment.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              payment.status === 'approved' ? 'bg-green-500/20' : 
                              payment.status === 'pending' ? 'bg-yellow-500/20' : 'bg-red-500/20'
                            }`}>
                              {payment.status === 'approved' ? <CheckCircle className="w-5 h-5 text-green-400" /> :
                               payment.status === 'pending' ? <Clock className="w-5 h-5 text-yellow-400" /> :
                               <XCircle className="w-5 h-5 text-red-400" />}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">{user?.name || 'Usuário'}</p>
                              <p className="text-xs text-slate-400">
                                {format(new Date(payment.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-white">R$ {payment.amount.toFixed(2)}</p>
                            {getPaymentStatusBadge(payment.status)}
                          </div>
                        </div>
                      );
                    })}
                    {payments.length === 0 && (
                      <p className="text-center text-slate-500 py-8">Nenhum pagamento registrado</p>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  placeholder="Buscar usuários..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-indigo-600 hover:bg-indigo-700">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Novo Usuário
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Adicionar Novo Usuário</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Preencha os dados do novo usuário
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                    <div className="space-y-2">
                      <Label>Nome Completo</Label>
                      <Input
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input type="email" value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Senha</Label>
                      <Input type="password" value={newUser.password}
                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Telefone</Label>
                      <Input value={newUser.phone}
                        onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>WhatsApp</Label>
                      <Input value={newUser.whatsapp}
                        onChange={(e) => setNewUser({ ...newUser, whatsapp: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Plano</Label>
                      <Select
                        value={newUser.planId}
                        onValueChange={(value) => {
                          const plan = plans.find(p => p.id === value);
                          setNewUser({ ...newUser, planId: value, planValue: plan?.value || 0 });
                        }}
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-700">
                          <SelectValue placeholder="Selecione um plano" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-800 border-slate-700">
                          {plans.filter(p => p.isActive).map((plan) => (
                            <SelectItem key={plan.id} value={plan.id}>
                              {plan.name} - R$ {plan.value.toFixed(2)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Usuário IPTV</Label>
                      <Input value={newUser.iptvUsername}
                        onChange={(e) => setNewUser({ ...newUser, iptvUsername: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Senha IPTV</Label>
                      <Input value={newUser.iptvPassword}
                        onChange={(e) => setNewUser({ ...newUser, iptvPassword: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>Observações</Label>
                      <Input value={newUser.notes}
                        onChange={(e) => setNewUser({ ...newUser, notes: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddUser} className="bg-indigo-600 hover:bg-indigo-700">
                      Adicionar Usuário
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-0">
                <ScrollArea className="h-[600px]">
                  <table className="w-full">
                    <thead className="bg-slate-800 sticky top-0">
                      <tr>
                        <th className="text-left p-4 text-slate-400 font-medium">Usuário</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Plano</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Valor</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Vencimento</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Status</th>
                        <th className="text-right p-4 text-slate-400 font-medium">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={user.photoUrl} />
                                <AvatarFallback className="bg-indigo-600 text-white">
                                  {user.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-white">{user.name}</p>
                                <p className="text-sm text-slate-400">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 text-slate-300">
                            {plans.find(p => p.id === user.planId)?.name || 'Sem plano'}
                          </td>
                          <td className="p-4 text-slate-300">R$ {user.planValue.toFixed(2)}</td>
                          <td className="p-4 text-slate-300">
                            {format(new Date(user.expirationDate), 'dd/MM/yyyy', { locale: ptBR })}
                          </td>
                          <td className="p-4">{getStatusBadge(user.status)}</td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="ghost" size="icon"
                                    onClick={() => setEditingUser(user)}
                                    className="text-slate-400 hover:text-white"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle>Editar Usuário</DialogTitle>
                                    <DialogDescription className="text-slate-400">Modifique os dados do usuário</DialogDescription>
                                  </DialogHeader>
                                  {editingUser && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                                      <div className="space-y-2">
                                        <Label>Nome</Label>
                                        <Input value={editingUser.name}
                                          onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Email</Label>
                                        <Input value={editingUser.email}
                                          onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Telefone</Label>
                                        <Input value={editingUser.phone}
                                          onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>WhatsApp</Label>
                                        <Input value={editingUser.whatsapp}
                                          onChange={(e) => setEditingUser({ ...editingUser, whatsapp: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Plano</Label>
                                        <Select value={editingUser.planId}
                                          onValueChange={(value) => {
                                            const plan = plans.find(p => p.id === value);
                                            setEditingUser({ ...editingUser, planId: value, planValue: plan?.value || 0 });
                                          }}
                                        >
                                          <SelectTrigger className="bg-slate-800 border-slate-700">
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent className="bg-slate-800 border-slate-700">
                                            {plans.filter(p => p.isActive).map((plan) => (
                                              <SelectItem key={plan.id} value={plan.id}>
                                                {plan.name} - R$ {plan.value.toFixed(2)}
                                              </SelectItem>
                                            ))}
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Valor do Plano</Label>
                                        <Input type="number" step="0.01" value={editingUser.planValue}
                                          onChange={(e) => setEditingUser({ ...editingUser, planValue: parseFloat(e.target.value) })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Data de Vencimento</Label>
                                        <Input type="date"
                                          value={format(new Date(editingUser.expirationDate), 'yyyy-MM-dd')}
                                          onChange={(e) => setEditingUser({ 
                                            ...editingUser, 
                                            expirationDate: new Date(e.target.value),
                                            nextPaymentDate: new Date(e.target.value)
                                          })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Status</Label>
                                        <Select value={editingUser.status}
                                          onValueChange={(value: 'active' | 'inactive' | 'suspended') => 
                                            setEditingUser({ ...editingUser, status: value })
                                          }
                                        >
                                          <SelectTrigger className="bg-slate-800 border-slate-700">
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent className="bg-slate-800 border-slate-700">
                                            <SelectItem value="active">Ativo</SelectItem>
                                            <SelectItem value="inactive">Inativo</SelectItem>
                                            <SelectItem value="suspended">Suspenso</SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Usuário IPTV</Label>
                                        <Input value={editingUser.iptvUsername || ''}
                                          onChange={(e) => setEditingUser({ ...editingUser, iptvUsername: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Senha IPTV</Label>
                                        <Input value={editingUser.iptvPassword || ''}
                                          onChange={(e) => setEditingUser({ ...editingUser, iptvPassword: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                      <div className="space-y-2 md:col-span-2">
                                        <Label>Observações</Label>
                                        <Input value={editingUser.notes || ''}
                                          onChange={(e) => setEditingUser({ ...editingUser, notes: e.target.value })}
                                          className="bg-slate-800 border-slate-700"
                                        />
                                      </div>
                                    </div>
                                  )}
                                  <DialogFooter>
                                    <Button onClick={handleUpdateUser} className="bg-indigo-600 hover:bg-indigo-700">
                                      Salvar Alterações
                                    </Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>

                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-400">
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="bg-slate-900 border-slate-800 text-white">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
                                    <AlertDialogDescription className="text-slate-400">
                                      Tem certeza que deseja excluir o usuário {user.name}? Esta ação não pode ser desfeita.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel className="bg-slate-800 text-white border-slate-700">Cancelar</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => deleteUser(user.id)} className="bg-red-600 hover:bg-red-700">
                                      Excluir
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredUsers.length === 0 && (
                    <div className="text-center py-12">
                      <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-500">Nenhum usuário encontrado</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans" className="space-y-6">
            <div className="flex justify-end">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-indigo-600 hover:bg-indigo-700">
                    <Package className="w-4 h-4 mr-2" />
                    Novo Plano
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-800 text-white">
                  <DialogHeader>
                    <DialogTitle>Adicionar Novo Plano</DialogTitle>
                    <DialogDescription className="text-slate-400">Configure os detalhes do plano</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Nome do Plano</Label>
                      <Input value={newPlan.name}
                        onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Descrição</Label>
                      <Input value={newPlan.description}
                        onChange={(e) => setNewPlan({ ...newPlan, description: e.target.value })}
                        className="bg-slate-800 border-slate-700"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Valor (R$)</Label>
                        <Input type="number" step="0.01" value={newPlan.value}
                          onChange={(e) => setNewPlan({ ...newPlan, value: parseFloat(e.target.value) })}
                          className="bg-slate-800 border-slate-700"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Duração (dias)</Label>
                        <Input type="number" value={newPlan.durationDays}
                          onChange={(e) => setNewPlan({ ...newPlan, durationDays: parseInt(e.target.value) })}
                          className="bg-slate-800 border-slate-700"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Recursos (separados por vírgula)</Label>
                      <Input value={newPlan.features.join(', ')}
                        onChange={(e) => setNewPlan({ ...newPlan, features: e.target.value.split(',').map(f => f.trim()) })}
                        className="bg-slate-800 border-slate-700"
                        placeholder="Canais HD, Filmes, Séries..."
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={newPlan.isActive}
                        onCheckedChange={(checked) => setNewPlan({ ...newPlan, isActive: checked })}
                      />
                      <Label>Plano Ativo</Label>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddPlan} className="bg-indigo-600 hover:bg-indigo-700">
                      Adicionar Plano
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <Card key={plan.id} className="bg-slate-900 border-slate-800">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{plan.name}</CardTitle>
                      {plan.isActive ? 
                        <Badge className="bg-green-500/20 text-green-400">Ativo</Badge> :
                        <Badge className="bg-gray-500/20 text-gray-400">Inativo</Badge>
                      }
                    </div>
                    <CardDescription className="text-slate-400">{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-3xl font-bold text-white">
                      R$ {plan.value.toFixed(2)}
                      <span className="text-sm font-normal text-slate-400"> / {plan.durationDays} dias</span>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2 pt-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="flex-1 border-slate-700 text-slate-300"
                            onClick={() => setEditingPlan(plan)}
                          >
                            <Edit2 className="w-4 h-4 mr-2" />
                            Editar
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-slate-900 border-slate-800 text-white">
                          <DialogHeader>
                            <DialogTitle>Editar Plano</DialogTitle>
                          </DialogHeader>
                          {editingPlan && (
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <Label>Nome</Label>
                                <Input value={editingPlan.name}
                                  onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                                  className="bg-slate-800 border-slate-700"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Descrição</Label>
                                <Input value={editingPlan.description}
                                  onChange={(e) => setEditingPlan({ ...editingPlan, description: e.target.value })}
                                  className="bg-slate-800 border-slate-700"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label>Valor</Label>
                                  <Input type="number" step="0.01" value={editingPlan.value}
                                    onChange={(e) => setEditingPlan({ ...editingPlan, value: parseFloat(e.target.value) })}
                                    className="bg-slate-800 border-slate-700"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label>Duração</Label>
                                  <Input type="number" value={editingPlan.durationDays}
                                    onChange={(e) => setEditingPlan({ ...editingPlan, durationDays: parseInt(e.target.value) })}
                                    className="bg-slate-800 border-slate-700"
                                  />
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Switch checked={editingPlan.isActive}
                                  onCheckedChange={(checked) => setEditingPlan({ ...editingPlan, isActive: checked })}
                                />
                                <Label>Plano Ativo</Label>
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button onClick={handleUpdatePlan} className="bg-indigo-600 hover:bg-indigo-700">Salvar</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" className="border-slate-700 text-red-400 hover:text-red-300">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-slate-900 border-slate-800 text-white">
                          <AlertDialogHeader>
                            <AlertDialogTitle>Excluir Plano</AlertDialogTitle>
                            <AlertDialogDescription className="text-slate-400">
                              Deseja realmente excluir o plano {plan.name}?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="bg-slate-800 text-white">Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deletePlan(plan.id)} className="bg-red-600">Excluir</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Histórico de Pagamentos</CardTitle>
                <CardDescription className="text-slate-400">Todos os pagamentos realizados no sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <table className="w-full">
                    <thead className="bg-slate-800 sticky top-0">
                      <tr>
                        <th className="text-left p-4 text-slate-400 font-medium">Usuário</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Valor</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Método</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Status</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Data</th>
                        <th className="text-left p-4 text-slate-400 font-medium">ID MP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.slice().reverse().map((payment) => {
                        const user = users.find(u => u.id === payment.userId);
                        return (
                          <tr key={payment.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                            <td className="p-4 text-white">{user?.name || 'N/A'}</td>
                            <td className="p-4 text-white">R$ {payment.amount.toFixed(2)}</td>
                            <td className="p-4 text-slate-300">
                              {payment.method === 'pix' && <span className="flex items-center gap-2"><QrCode className="w-4 h-4" /> PIX</span>}
                              {payment.method === 'credit_card' && <span className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> Crédito</span>}
                              {payment.method === 'debit_card' && <span className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> Débito</span>}
                              {payment.method === 'boleto' && <span className="flex items-center gap-2"><FileText className="w-4 h-4" /> Boleto</span>}
                            </td>
                            <td className="p-4">{getPaymentStatusBadge(payment.status)}</td>
                            <td className="p-4 text-slate-300">
                              {format(new Date(payment.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                            </td>
                            <td className="p-4 text-slate-400 font-mono text-sm">{payment.mercadoPagoId || 'N/A'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  {payments.length === 0 && (
                    <div className="text-center py-12">
                      <CreditCard className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-500">Nenhum pagamento registrado</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  Configurações do Mercado Pago
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Configure as credenciais e métodos de pagamento
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Public Key</Label>
                    <Input value={mpConfig.publicKey}
                      onChange={(e) => setMpConfig({ ...mpConfig, publicKey: e.target.value })}
                      className="bg-slate-800 border-slate-700 text-white"
                      placeholder="TEST-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Access Token</Label>
                    <Input type="password" value={mpConfig.accessToken}
                      onChange={(e) => setMpConfig({ ...mpConfig, accessToken: e.target.value })}
                      className="bg-slate-800 border-slate-700 text-white"
                      placeholder="TEST-xxxxxxxxxxxxxx-xxxxxxxxx"
                    />
                  </div>
                </div>

                <Separator className="bg-slate-800" />

                <div>
                  <h4 className="text-sm font-medium text-white mb-4">Métodos de Pagamento</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Switch checked={mpConfig.pixEnabled}
                        onCheckedChange={(checked) => setMpConfig({ ...mpConfig, pixEnabled: checked })}
                      />
                      <Label className="text-slate-300">PIX</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={mpConfig.creditCardEnabled}
                        onCheckedChange={(checked) => setMpConfig({ ...mpConfig, creditCardEnabled: checked })}
                      />
                      <Label className="text-slate-300">Cartão de Crédito</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={mpConfig.debitCardEnabled}
                        onCheckedChange={(checked) => setMpConfig({ ...mpConfig, debitCardEnabled: checked })}
                      />
                      <Label className="text-slate-300">Cartão de Débito</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={mpConfig.boletoEnabled}
                        onCheckedChange={(checked) => setMpConfig({ ...mpConfig, boletoEnabled: checked })}
                      />
                      <Label className="text-slate-300">Boleto</Label>
                    </div>
                  </div>
                </div>

                <Button onClick={handleSaveMpConfig} className="bg-indigo-600 hover:bg-indigo-700">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Salvar Configurações
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Configurações Gerais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Nome da Empresa</Label>
                  <Input value={config.name}
                    onChange={(e) => updateConfig({ name: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label>WhatsApp de Suporte</Label>
                  <Input value={config.supportWhatsapp}
                    onChange={(e) => updateConfig({ supportWhatsapp: e.target.value })}
                    className="bg-slate-800 border-slate-700 text-white"
                    placeholder="5511999999999"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 border-0">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">Precisa de ajuda?</h3>
                    <p className="text-indigo-100">Acesse o manual de instalação completo</p>
                  </div>
                  <Button 
                    onClick={() => navigate('/install-guide')}
                    className="bg-white text-indigo-600 hover:bg-indigo-50"
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Ver Manual
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default AdminDashboard;
