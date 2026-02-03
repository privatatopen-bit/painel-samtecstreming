import { useState, useEffect } from 'react';
import { useStore } from '@/hooks/useStore';
import type { Payment } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  User as UserIcon, 
  CreditCard, 
  Package, 
  CheckCircle, 
  XCircle, 
  LogOut,
  MessageCircle,
  Calendar,
  Key,
  QrCode,
  Copy,
  Check,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  FileText,
  Shield,
  Tv
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { useMercadoPago } from '@/hooks/useMercadoPago';

export function UserDashboard() {
  const navigate = useNavigate();
  const { currentUser, logout, plans, payments, addPayment, updateUser, config } = useStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  
  const [selectedMethod, setSelectedMethod] = useState<'pix' | 'credit_card' | 'debit_card' | 'boleto'>('pix');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentPayment, setCurrentPayment] = useState<Partial<Payment> | null>(null);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    whatsapp: currentUser?.whatsapp || '',
    photoUrl: currentUser?.photoUrl || '',
  });

  const { createPayment, loading: mpLoading } = useMercadoPago(config.mercadoPago.accessToken);

  useEffect(() => {
    if (currentUser) {
      setProfileData({
        name: currentUser.name,
        phone: currentUser.phone,
        whatsapp: currentUser.whatsapp,
        photoUrl: currentUser.photoUrl || '',
      });
    }
  }, [currentUser]);

  // Redirect if not user or is admin
  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    } else if (currentUser.role === 'admin') {
      navigate('/admin');
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role === 'admin') return null;

  const userPlan = plans.find(p => p.id === currentUser.planId);
  const userPayments = payments.filter(p => p.userId === currentUser.id);
  const daysUntilExpiration = differenceInDays(new Date(currentUser.expirationDate), new Date());
  const isExpired = daysUntilExpiration < 0;
  const isAboutToExpire = daysUntilExpiration >= 0 && daysUntilExpiration <= 5;

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    const payment = await createPayment({
      amount: currentUser.planValue,
      description: `Pagamento ${userPlan?.name || 'Plano IPTV'} - ${currentUser.name}`,
      payerEmail: currentUser.email,
      payerName: currentUser.name,
      method: selectedMethod,
    });

    if (payment) {
      addPayment({
        userId: currentUser.id,
        amount: payment.amount || currentUser.planValue,
        method: payment.method || selectedMethod,
        status: payment.status || 'pending',
        mercadoPagoId: payment.mercadoPagoId,
        qrCode: payment.qrCode,
        qrCodeBase64: payment.qrCodeBase64,
        ticketUrl: payment.ticketUrl,
        expiresAt: payment.expiresAt,
      });
      
      setCurrentPayment(payment);
      setShowPaymentDialog(true);
    }
    
    setIsProcessing(false);
  };

  const handleProfileUpdate = () => {
    updateUser(currentUser.id, profileData);
    setEditingProfile(false);
  };

  const handleWhatsAppSupport = () => {
    const message = encodeURIComponent(`Olá! Sou ${currentUser.name} e preciso de suporte com meu acesso IPTV.`);
    window.open(`https://wa.me/${config.supportWhatsapp}?text=${message}`, '_blank');
  };

  const getStatusBadge = () => {
    if (isExpired) {
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/50 flex items-center gap-1"><XCircle className="w-3 h-3" /> Expirado</Badge>;
    }
    if (isAboutToExpire) {
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Vence em breve</Badge>;
    }
    return <Badge className="bg-green-500/20 text-green-400 border-green-500/50 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Ativo</Badge>;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">SamTecStreaming</h1>
                <p className="text-xs text-slate-400">Painel do Cliente</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">{currentUser.name}</p>
                <p className="text-xs text-slate-400">{userPlan?.name || 'Sem plano'}</p>
              </div>
              <Avatar className="h-10 w-10 border-2 border-blue-500">
                <AvatarImage src={currentUser.photoUrl} />
                <AvatarFallback className="bg-blue-600 text-white">
                  {currentUser.name.charAt(0).toUpperCase()}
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
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Shield className="w-4 h-4 mr-2" />
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="payment" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <CreditCard className="w-4 h-4 mr-2" />
              Pagamento
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <UserIcon className="w-4 h-4 mr-2" />
              Perfil
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Calendar className="w-4 h-4 mr-2" />
              Histórico
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card className={`border-0 ${isExpired ? 'bg-red-500/10' : isAboutToExpire ? 'bg-yellow-500/10' : 'bg-green-500/10'}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white">Status da Conta</h2>
                    <p className="text-slate-400 mt-1">
                      {isExpired 
                        ? 'Sua assinatura expirou. Renove agora para continuar assistindo.' 
                        : isAboutToExpire 
                          ? `Sua assinatura vence em ${daysUntilExpiration} dias. Renove para não perder o acesso.`
                          : 'Sua assinatura está ativa. Aproveite todo o conteúdo!'}
                    </p>
                  </div>
                  {getStatusBadge()}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Progresso do período</span>
                    <span className="text-white">{Math.max(0, daysUntilExpiration)} dias restantes</span>
                  </div>
                  <Progress 
                    value={Math.max(0, Math.min(100, (daysUntilExpiration / (userPlan?.durationDays || 30)) * 100))} 
                    className="h-2 bg-slate-700"
                  />
                </div>

                {(isExpired || isAboutToExpire) && (
                  <Button onClick={() => setActiveTab('payment')} className="mt-4 bg-blue-600 hover:bg-blue-700">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Renovar Assinatura
                  </Button>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Package className="w-5 h-5 text-blue-400" />
                    Meu Plano
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-2xl font-bold text-white">{userPlan?.name || 'Sem plano'}</p>
                    <p className="text-slate-400">{userPlan?.description}</p>
                  </div>
                  <div className="text-3xl font-bold text-blue-400">
                    R$ {currentUser.planValue.toFixed(2)}
                    <span className="text-sm font-normal text-slate-400"> / {userPlan?.durationDays || 30} dias</span>
                  </div>
                  {userPlan && (
                    <ul className="space-y-2">
                      {userPlan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Key className="w-5 h-5 text-blue-400" />
                    Dados de Acesso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-slate-400">Usuário IPTV</Label>
                    <div className="flex gap-2">
                      <Input value={currentUser.iptvUsername || 'Não configurado'} readOnly 
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                      {currentUser.iptvUsername && (
                        <Button variant="outline" size="icon"
                          onClick={() => handleCopyToClipboard(currentUser.iptvUsername!)}
                          className="border-slate-700"
                        >
                          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-400">Senha IPTV</Label>
                    <div className="flex gap-2">
                      <Input value={currentUser.iptvPassword || 'Não configurado'} readOnly type="password"
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                      {currentUser.iptvPassword && (
                        <Button variant="outline" size="icon"
                          onClick={() => handleCopyToClipboard(currentUser.iptvPassword!)}
                          className="border-slate-700"
                        >
                          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-400" />
                    Datas Importantes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Próximo Vencimento</p>
                        <p className="font-medium text-white">
                          {format(new Date(currentUser.nextPaymentDate), 'dd/MM/yyyy', { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Data de Cadastro</p>
                        <p className="font-medium text-white">
                          {format(new Date(currentUser.createdAt), 'dd/MM/yyyy', { locale: ptBR })}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <RefreshCw className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Último Pagamento</p>
                        <p className="font-medium text-white">
                          {currentUser.lastPaymentDate 
                            ? format(new Date(currentUser.lastPaymentDate), 'dd/MM/yyyy', { locale: ptBR })
                            : 'Nunca'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-r from-blue-600 to-cyan-600 border-0">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <h3 className="text-xl font-bold text-white">Precisa de ajuda?</h3>
                    <p className="text-blue-100">Nosso suporte está disponível para auxiliar você</p>
                  </div>
                  <Button onClick={handleWhatsAppSupport} className="bg-white text-blue-600 hover:bg-blue-50">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Falar no WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Tab */}
          <TabsContent value="payment" className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Realizar Pagamento</CardTitle>
                <CardDescription className="text-slate-400">Escolha como deseja pagar sua assinatura</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-6 bg-slate-800/50 rounded-lg">
                  <p className="text-slate-400 mb-2">Valor a pagar</p>
                  <p className="text-4xl font-bold text-white">R$ {currentUser.planValue.toFixed(2)}</p>
                  <p className="text-sm text-slate-400 mt-2">{userPlan?.name} - {userPlan?.durationDays} dias</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-white">Selecione o método de pagamento</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {config.mercadoPago.pixEnabled && (
                      <button onClick={() => setSelectedMethod('pix')}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          selectedMethod === 'pix' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <QrCode className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-white">PIX</p>
                            <p className="text-sm text-slate-400">Pagamento instantâneo</p>
                          </div>
                        </div>
                      </button>
                    )}

                    {config.mercadoPago.creditCardEnabled && (
                      <button onClick={() => setSelectedMethod('credit_card')}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          selectedMethod === 'credit_card' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-white">Cartão de Crédito</p>
                            <p className="text-sm text-slate-400">Parcele em até 12x</p>
                          </div>
                        </div>
                      </button>
                    )}

                    {config.mercadoPago.debitCardEnabled && (
                      <button onClick={() => setSelectedMethod('debit_card')}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          selectedMethod === 'debit_card' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-white">Cartão de Débito</p>
                            <p className="text-sm text-slate-400">Débito em conta</p>
                          </div>
                        </div>
                      </button>
                    )}

                    {config.mercadoPago.boletoEnabled && (
                      <button onClick={() => setSelectedMethod('boleto')}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          selectedMethod === 'boleto' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <p className="font-medium text-white">Boleto Bancário</p>
                            <p className="text-sm text-slate-400">Vence em 3 dias</p>
                          </div>
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                <Button onClick={handlePayment} disabled={isProcessing || mpLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-6"
                >
                  {isProcessing || mpLoading ? (
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  ) : (
                    <CreditCard className="w-5 h-5 mr-2" />
                  )}
                  {isProcessing || mpLoading ? 'Processando...' : 'Continuar para Pagamento'}
                </Button>
              </CardContent>
            </Card>

            <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
              <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-center">
                    {currentPayment?.method === 'pix' && 'Pagamento via PIX'}
                    {currentPayment?.method === 'credit_card' && 'Pagamento com Cartão'}
                    {currentPayment?.method === 'debit_card' && 'Pagamento com Débito'}
                    {currentPayment?.method === 'boleto' && 'Boleto Gerado'}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="py-6">
                  {currentPayment?.method === 'pix' && (
                    <div className="text-center space-y-4">
                      <div className="w-48 h-48 mx-auto bg-white rounded-lg p-4">
                        {currentPayment.qrCodeBase64 ? (
                          <img src={currentPayment.qrCodeBase64} alt="QR Code PIX" className="w-full h-full" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <QrCode className="w-16 h-16 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-slate-400">Escaneie o QR Code com seu aplicativo bancário</p>
                      <div className="flex gap-2">
                        <Input value={currentPayment.qrCode || ''} readOnly className="bg-slate-800 border-slate-700 text-xs" />
                        <Button variant="outline" 
                          onClick={() => handleCopyToClipboard(currentPayment.qrCode || '')}
                          className="border-slate-700"
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                      <p className="text-xs text-yellow-400">
                        Expira em: {currentPayment.expiresAt && format(new Date(currentPayment.expiresAt), 'HH:mm', { locale: ptBR })}
                      </p>
                    </div>
                  )}

                  {currentPayment?.method === 'boleto' && (
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center">
                        <FileText className="w-8 h-8 text-blue-400" />
                      </div>
                      <p className="text-slate-300">Seu boleto foi gerado com sucesso!</p>
                      <Button onClick={() => window.open(currentPayment.ticketUrl, '_blank')} className="bg-blue-600 hover:bg-blue-700">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visualizar Boleto
                      </Button>
                      <p className="text-xs text-yellow-400">
                        Vence em: {currentPayment.expiresAt && format(new Date(currentPayment.expiresAt), 'dd/MM/yyyy', { locale: ptBR })}
                      </p>
                    </div>
                  )}

                  {(currentPayment?.method === 'credit_card' || currentPayment?.method === 'debit_card') && (
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto bg-green-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-green-400" />
                      </div>
                      <p className="text-slate-300">Pagamento processado com sucesso!</p>
                      <p className="text-sm text-slate-400">Seu acesso foi renovado automaticamente.</p>
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <Button onClick={() => setShowPaymentDialog(false)} className="w-full">Fechar</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">Meu Perfil</CardTitle>
                    <CardDescription className="text-slate-400">Gerencie suas informações pessoais</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setEditingProfile(!editingProfile)} className="border-slate-700">
                    {editingProfile ? 'Cancelar' : 'Editar Perfil'}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center gap-4">
                  <Avatar className="h-24 w-24 border-4 border-blue-500">
                    <AvatarImage src={currentUser.photoUrl} />
                    <AvatarFallback className="bg-blue-600 text-white text-2xl">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {editingProfile && (
                    <div className="w-full max-w-sm">
                      <Label className="text-slate-400">URL da Foto</Label>
                      <Input value={profileData.photoUrl}
                        onChange={(e) => setProfileData({ ...profileData, photoUrl: e.target.value })}
                        className="bg-slate-800 border-slate-700 text-white"
                        placeholder="https://..."
                      />
                    </div>
                  )}
                </div>

                <Separator className="bg-slate-800" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-400">Nome Completo</Label>
                    {editingProfile ? (
                      <Input value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    ) : (
                      <p className="text-white p-2 bg-slate-800/50 rounded">{currentUser.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-400">Email</Label>
                    <p className="text-white p-2 bg-slate-800/50 rounded">{currentUser.email}</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-400">Telefone</Label>
                    {editingProfile ? (
                      <Input value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    ) : (
                      <p className="text-white p-2 bg-slate-800/50 rounded">{currentUser.phone || 'Não informado'}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-slate-400">WhatsApp</Label>
                    {editingProfile ? (
                      <Input value={profileData.whatsapp}
                        onChange={(e) => setProfileData({ ...profileData, whatsapp: e.target.value })}
                        className="bg-slate-800 border-slate-700 text-white"
                      />
                    ) : (
                      <p className="text-white p-2 bg-slate-800/50 rounded">{currentUser.whatsapp || 'Não informado'}</p>
                    )}
                  </div>
                </div>

                {editingProfile && (
                  <Button onClick={handleProfileUpdate} className="w-full bg-blue-600 hover:bg-blue-700">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Histórico de Pagamentos</CardTitle>
                <CardDescription className="text-slate-400">Visualize todos os seus pagamentos anteriores</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userPayments.slice().reverse().map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          payment.status === 'approved' ? 'bg-green-500/20' : 
                          payment.status === 'pending' ? 'bg-yellow-500/20' : 'bg-red-500/20'
                        }`}>
                          {payment.method === 'pix' && <QrCode className="w-6 h-6 text-blue-400" />}
                          {payment.method === 'credit_card' && <CreditCard className="w-6 h-6 text-blue-400" />}
                          {payment.method === 'debit_card' && <CreditCard className="w-6 h-6 text-blue-400" />}
                          {payment.method === 'boleto' && <FileText className="w-6 h-6 text-blue-400" />}
                        </div>
                        <div>
                          <p className="font-medium text-white">
                            {payment.method === 'pix' && 'PIX'}
                            {payment.method === 'credit_card' && 'Cartão de Crédito'}
                            {payment.method === 'debit_card' && 'Cartão de Débito'}
                            {payment.method === 'boleto' && 'Boleto Bancário'}
                          </p>
                          <p className="text-sm text-slate-400">
                            {format(new Date(payment.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-white">R$ {payment.amount.toFixed(2)}</p>
                        {payment.status === 'approved' && <Badge className="bg-green-500/20 text-green-400">Aprovado</Badge>}
                        {payment.status === 'pending' && <Badge className="bg-yellow-500/20 text-yellow-400">Pendente</Badge>}
                        {payment.status === 'rejected' && <Badge className="bg-red-500/20 text-red-400">Rejeitado</Badge>}
                      </div>
                    </div>
                  ))}
                  {userPayments.length === 0 && (
                    <div className="text-center py-12">
                      <CreditCard className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-500">Nenhum pagamento registrado</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default UserDashboard;
