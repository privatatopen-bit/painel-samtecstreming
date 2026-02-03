import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Tv, 
  Shield, 
  User, 
  Zap, 
  CreditCard, 
  MessageCircle, 
  CheckCircle,
  Play,
  Smartphone,
  Globe,
  Headphones
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/hooks/useStore';

export function LandingPage() {
  const navigate = useNavigate();
  const { initializeData } = useStore();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  const features = [
    { icon: Tv, title: '10.000+ Canais', desc: 'Canais de todo o mundo em HD e 4K' },
    { icon: Play, title: 'Filmes & Séries', desc: 'Biblioteca completa de conteúdo' },
    { icon: Smartphone, title: 'Multi-dispositivo', desc: 'Assista em qualquer lugar' },
    { icon: Globe, title: 'Conteúdo Global', desc: 'Canais de todos os países' },
    { icon: Headphones, title: 'Suporte 24h', desc: 'Atendimento sempre disponível' },
    { icon: Zap, title: 'Alta Performance', desc: 'Servidores estáveis e rápidos' },
  ];

  const plans = [
    { name: 'Mensal', price: '29,90', days: '30 dias', popular: false },
    { name: 'Trimestral', price: '76,90', days: '90 dias', popular: true },
    { name: 'Semestral', price: '134,90', days: '180 dias', popular: false },
    { name: 'Anual', price: '233,90', days: '365 dias', popular: false },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">SamTecStreaming</span>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/admin-login')}
                className="text-slate-400 hover:text-white hidden sm:flex"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>
              <Button 
                onClick={() => navigate('/login')}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                <User className="w-4 h-4 mr-2" />
                Área do Cliente
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full mb-8">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span className="text-indigo-300 text-sm">Nova plataforma de streaming</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Sua <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">melhor experiência</span>
            <br />em entretenimento
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Acesse milhares de canais, filmes e séries com a melhor qualidade de imagem e som.
            Assista onde quiser, quando quiser.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => window.open('https://wa.me/5511943638935?text=Olá! Gostaria de assinar o IPTV.', '_blank')}
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white text-lg px-8 py-6 shadow-xl shadow-indigo-500/25"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Assinar pelo WhatsApp
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => navigate('/login')}
              className="border-slate-700 text-white hover:bg-slate-800 text-lg px-8 py-6"
            >
              <User className="w-5 h-5 mr-2" />
              Já sou cliente
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Por que escolher a <span className="text-indigo-400">SamTecStreaming</span>?
            </h2>
            <p className="text-slate-400 text-lg">Tudo que você precisa em um só lugar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="bg-slate-900 border-slate-800 hover:border-indigo-500/50 transition-all group">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Escolha seu <span className="text-indigo-400">plano</span>
            </h2>
            <p className="text-slate-400 text-lg">Planos flexíveis para todas as necessidades</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <Card 
                key={idx} 
                className={`relative bg-slate-900 border-slate-800 ${plan.popular ? 'border-indigo-500 ring-2 ring-indigo-500/20' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Mais Popular
                    </span>
                  </div>
                )}
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-white mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-white">R$ {plan.price}</span>
                    <span className="text-slate-400">/{plan.days}</span>
                  </div>
                  <ul className="space-y-2 mb-6 text-left">
                    <li className="flex items-center gap-2 text-slate-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      10.000+ Canais
                    </li>
                    <li className="flex items-center gap-2 text-slate-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      Filmes e Séries
                    </li>
                    <li className="flex items-center gap-2 text-slate-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      Qualidade HD/4K
                    </li>
                    <li className="flex items-center gap-2 text-slate-300 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      Suporte 24h
                    </li>
                  </ul>
                  <Button 
                    onClick={() => window.open(`https://wa.me/5511943638935?text=Olá! Gostaria de assinar o plano ${plan.name}.`, '_blank')}
                    className={`w-full ${plan.popular ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-800 hover:bg-slate-700'}`}
                  >
                    Assinar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pagamento <span className="text-indigo-400">seguro</span>
          </h2>
          <p className="text-slate-400 mb-10">Múltiplas formas de pagamento para sua conveniência</p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-3 px-6 py-4 bg-slate-800 rounded-xl">
              <CreditCard className="w-8 h-8 text-indigo-400" />
              <div className="text-left">
                <p className="text-white font-medium">Cartão</p>
                <p className="text-slate-400 text-sm">Crédito/Débito</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-slate-800 rounded-xl">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">PIX</span>
              </div>
              <div className="text-left">
                <p className="text-white font-medium">PIX</p>
                <p className="text-slate-400 text-sm">Instantâneo</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-slate-800 rounded-xl">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">BB</span>
              </div>
              <div className="text-left">
                <p className="text-white font-medium">Boleto</p>
                <p className="text-slate-400 text-sm">Bancário</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-slate-800">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Tv className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-white">SamTecStreaming</span>
            </div>
            
            <div className="flex items-center gap-6">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/admin-login')}
                className="text-slate-400 hover:text-white"
              >
                <Shield className="w-4 h-4 mr-2" />
                Área Admin
              </Button>
              <Button 
                variant="ghost"
                onClick={() => window.open('https://wa.me/5511943638935', '_blank')}
                className="text-slate-400 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Suporte
              </Button>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} SamTecStreaming. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
