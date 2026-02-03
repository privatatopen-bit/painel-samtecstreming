import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Server, 
  Code, 
  Rocket, 
  CheckCircle, 
  AlertTriangle,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
  Terminal,
  Globe,
  Database
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function InstallGuide() {
  const navigate = useNavigate();
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const copyToClipboard = (text: string, index: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const steps = [
    {
      title: 'Requisitos do Sistema',
      icon: Server,
      content: [
        'Node.js 18+ instalado',
        'NPM ou Yarn',
        'Servidor web (Apache, Nginx, ou hospedagem com suporte a estáticos)',
        'Certificado SSL (recomendado para produção)',
      ]
    },
    {
      title: 'Download do Projeto',
      icon: Code,
      content: [
        'Baixe os arquivos do projeto',
        'Extraia em uma pasta no seu computador',
        'Abra o terminal na pasta do projeto',
      ]
    },
    {
      title: 'Instalação das Dependências',
      icon: Terminal,
      code: 'npm install',
      content: [
        'Execute o comando ao lado para instalar todas as dependências',
        'Aguarde a conclusão da instalação',
      ]
    },
    {
      title: 'Build do Projeto',
      icon: Rocket,
      code: 'npm run build',
      content: [
        'Execute o comando de build para gerar os arquivos de produção',
        'Os arquivos serão gerados na pasta dist/',
      ]
    },
    {
      title: 'Deploy',
      icon: Globe,
      content: [
        'Faça upload dos arquivos da pasta dist/ para seu servidor',
        'Configure o servidor para servir o index.html',
        'Certifique-se de que o HTTPS está ativo',
      ]
    },
  ];

  const mpConfig = `// Configuração do Mercado Pago
// Acesse: https://www.mercadopago.com.br/developers

1. Crie uma conta em Mercado Pago
2. Acesse "Credenciais" no painel
3. Copie o Public Key e Access Token
4. Cole no painel admin: Configurações > Mercado Pago`;

  const serverConfig = `# Configuração Nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /var/www/samtecstreaming/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # HTTPS redirect (recomendado)
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name seu-dominio.com;
    root /var/www/samtecstreaming/dist;
    index index.html;

    ssl_certificate /caminho/certificado.crt;
    ssl_certificate_key /caminho/chave.key;

    location / {
        try_files $uri $uri/ /index.html;
    }
}`;

  const envExample = `# Exemplo de variáveis de ambiente
# Crie um arquivo .env na raiz do projeto

VITE_APP_NAME=SamTecStreaming
VITE_SUPPORT_WHATSAPP=5511943638935
VITE_SUPPORT_EMAIL=suporte@samtecstreaming.com`;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Manual de Instalação</h1>
                <p className="text-xs text-slate-400">SamTecStreaming IPTV</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => navigate('/')} className="border-slate-700 text-slate-300">
              Voltar ao Início
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Guia de <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Instalação</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Siga este passo a passo para instalar e configurar o SamTecStreaming em seu servidor
            </p>
          </div>

          <Tabs defaultValue="install" className="space-y-8">
            <TabsList className="bg-slate-900 border border-slate-800 p-1 w-full justify-start">
              <TabsTrigger value="install" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <Rocket className="w-4 h-4 mr-2" />
                Instalação
              </TabsTrigger>
              <TabsTrigger value="mp" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <Database className="w-4 h-4 mr-2" />
                Mercado Pago
              </TabsTrigger>
              <TabsTrigger value="server" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <Server className="w-4 h-4 mr-2" />
                Configuração Servidor
              </TabsTrigger>
              <TabsTrigger value="env" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                <Code className="w-4 h-4 mr-2" />
                Variáveis
              </TabsTrigger>
            </TabsList>

            {/* Install Tab */}
            <TabsContent value="install" className="space-y-6">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-indigo-400" />
                    Passo a Passo da Instalação
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {steps.map((step, idx) => (
                    <div key={idx} className="relative pl-8 pb-8 border-l-2 border-slate-800 last:border-0 last:pb-0">
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{idx + 1}</span>
                      </div>
                      <div className="flex items-center gap-3 mb-3">
                        <step.icon className="w-5 h-5 text-indigo-400" />
                        <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                      </div>
                      <ul className="space-y-2 mb-4">
                        {step.content.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-400">
                            <ChevronRight className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      {step.code && (
                        <div className="relative">
                          <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-green-400 font-mono text-sm overflow-x-auto">
                            {step.code}
                          </pre>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => copyToClipboard(step.code!, `step-${idx}`)}
                            className="absolute top-2 right-2 text-slate-400 hover:text-white"
                          >
                            {copiedIndex === `step-${idx}` ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 border-0">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle className="w-8 h-8 text-white flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">Instalação Concluída!</h3>
                      <p className="text-indigo-100">
                        Após seguir todos os passos, seu sistema estará online. 
                        Acesse o painel administrativo para configurar os planos e adicionar usuários.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Mercado Pago Tab */}
            <TabsContent value="mp" className="space-y-6">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Database className="w-5 h-5 text-green-400" />
                    Configuração do Mercado Pago
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative">
                    <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-green-400 font-mono text-sm whitespace-pre-wrap">
                      {mpConfig}
                    </pre>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(mpConfig, 'mp')}
                      className="absolute top-2 right-2 text-slate-400 hover:text-white"
                    >
                      {copiedIndex === 'mp' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="bg-slate-800/50 border-slate-700">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-white mb-2">Ambiente de Teste</h4>
                        <p className="text-slate-400 text-sm mb-3">
                          Use as credenciais de teste para simular pagamentos sem dinheiro real.
                        </p>
                        <Badge className="bg-yellow-500/20 text-yellow-400">Recomendado para testes</Badge>
                      </CardContent>
                    </Card>
                    <Card className="bg-slate-800/50 border-slate-700">
                      <CardContent className="p-4">
                        <h4 className="font-semibold text-white mb-2">Ambiente de Produção</h4>
                        <p className="text-slate-400 text-sm mb-3">
                          Use as credenciais de produção para receber pagamentos reais.
                        </p>
                        <Badge className="bg-green-500/20 text-green-400">Para uso real</Badge>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-yellow-400 mb-1">Importante</h4>
                        <p className="text-slate-400 text-sm">
                          Nunca compartilhe seu Access Token publicamente. 
                          Ele dá acesso total à sua conta Mercado Pago.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={() => window.open('https://www.mercadopago.com.br/developers', '_blank')}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Acessar Painel Mercado Pago
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Server Config Tab */}
            <TabsContent value="server" className="space-y-6">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Server className="w-5 h-5 text-blue-400" />
                    Configuração do Servidor Nginx
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-blue-400 font-mono text-sm overflow-x-auto">
                      {serverConfig}
                    </pre>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(serverConfig, 'nginx')}
                      className="absolute top-2 right-2 text-slate-400 hover:text-white"
                    >
                      {copiedIndex === 'nginx' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h4 className="font-semibold text-white">Hospedagens Recomendadas</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[
                        { name: 'Vercel', desc: 'Deploy gratuito e rápido', color: 'bg-black' },
                        { name: 'Netlify', desc: 'Hospedagem gratuita', color: 'bg-teal-600' },
                        { name: 'Hostinger', desc: 'Hospedagem paga Brasil', color: 'bg-purple-600' },
                      ].map((host, idx) => (
                        <Card key={idx} className="bg-slate-800/50 border-slate-700">
                          <CardContent className="p-4">
                            <div className={`w-8 h-8 ${host.color} rounded-lg mb-3`} />
                            <h5 className="font-semibold text-white">{host.name}</h5>
                            <p className="text-slate-400 text-sm">{host.desc}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Environment Tab */}
            <TabsContent value="env" className="space-y-6">
              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Code className="w-5 h-5 text-purple-400" />
                    Variáveis de Ambiente
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-purple-400 font-mono text-sm">
                      {envExample}
                    </pre>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(envExample, 'env')}
                      className="absolute top-2 right-2 text-slate-400 hover:text-white"
                    >
                      {copiedIndex === 'env' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>

                  <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                    <h4 className="font-semibold text-white mb-3">Personalização</h4>
                    <ul className="space-y-2 text-slate-400">
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                        Altere o nome da empresa no painel admin
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                        Configure o WhatsApp de suporte
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                        Personalize as cores no arquivo CSS
                      </li>
                      <li className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                        Adicione sua logo na landing page
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-slate-500">
              Precisa de ajuda? Entre em contato pelo{' '}
              <a 
                href="https://wa.me/5511943638935" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300"
              >
                WhatsApp
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default InstallGuide;
