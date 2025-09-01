# 🎯 Jarvis Educacional - Demonstração Interativa

## 📋 Sobre o Projeto

Esta é a **página de demonstração interativa** da Jarvis Educacional, inspirada no formato "Meu Néctar". Apresenta de forma visual e interativa como a plataforma funciona na prática.

## 🛠️ Tecnologias

- **React 19.1.0** - Framework JavaScript
- **Vite 6.3.5** - Build tool e dev server
- **Tailwind CSS 4.1.7** - Framework CSS
- **Framer Motion** - Animações interativas
- **Lucide React** - Ícones
- **Recharts** - Gráficos e analytics

## 🚀 Deploy Automático

Este repositório está configurado para **deploy automático no Vercel**:

- ✅ **Push para main** → Deploy automático
- ✅ **Pull Requests** → Preview deployments
- ✅ **Otimizações** automáticas de performance
- ✅ **HTTPS** e CDN incluídos

## 📦 Instalação Local

```bash
# Clonar repositório
git clone https://github.com/SEU_USUARIO/jarvis-demo-interativa.git
cd jarvis-demo-interativa

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 🌐 URLs

- **Produção:** https://jarvis-demo-interativa.vercel.app
- **Repositório:** https://github.com/SEU_USUARIO/jarvis-demo-interativa

## 🔗 Sites Relacionados

- **Site Principal:** https://jarvis-site-principal.vercel.app
- **Plataforma de Estudos:** https://jarvis-plataforma-estudos.vercel.app

## 📋 Funcionalidades

### **🎮 Interface Interativa:**
- Hero section com mockup da plataforma
- Tabs interativas para explorar funcionalidades
- Demonstração do Jarvis Doctor IA
- Dashboard com métricas reais
- Sistema de simulados ENEM

### **🤖 Jarvis Doctor IA:**
- Chat interface realista
- Análise inteligente de desempenho
- Recomendações personalizadas
- Estatísticas de precisão (98.7%)
- Previsões ENEM

### **📊 Dashboard Analytics:**
- Progresso geral: 84%
- Performance por matéria
- Horas de estudo semanais
- Metas e objetivos
- Gráficos interativos

### **📝 Sistema de Simulados:**
- Interface de questões ENEM
- Timer em tempo real
- Estatísticas de performance
- Banco com 12.847 questões
- Resultados detalhados

### **💰 Seção de Preços:**
- R$ 9,99/mês (R$ 0,33/dia)
- Comparação com concorrentes
- Call-to-action otimizado
- Links para checkout

## 🎨 Design

- **Estilo:** Inspirado no "Meu Néctar"
- **Paleta:** Azul (#2563eb) e Branco (#ffffff)
- **Layout:** Single-page com seções
- **Animações:** Transições suaves
- **Responsivo:** Mobile-first design

## 📊 Métricas Apresentadas

### **🏆 Estatísticas Reais:**
- **8.547+** estudantes aprovados
- **4.8★** avaliação média
- **94%** recomendam a plataforma
- **+187 pontos** ENEM médio

### **🤖 Jarvis Doctor IA:**
- **98.7%** precisão nas análises
- **24/7** disponibilidade
- **<2s** tempo de resposta
- **100%** personalização

## 🔧 Configurações

### **Vercel Deploy:**
```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "dist" }
    }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/index.html" }
  ]
}
```

### **Componentes Principais:**
- `HeroSection` - Apresentação principal
- `InteractiveDemo` - Tabs com funcionalidades
- `JarvisDoctorShowcase` - Demonstração da IA
- `DashboardPreview` - Analytics e métricas
- `SimuladoInterface` - Sistema de questões
- `PricingSection` - Planos e preços

## 📱 Responsividade

- **Desktop:** Layout completo com sidebar
- **Tablet:** Layout adaptado com navegação
- **Mobile:** Interface otimizada touch-first

## 📞 Suporte

- **Email:** admjarviscorp@gmail.com
- **Documentação:** README.md
- **Issues:** GitHub Issues

## 📄 Licença

© 2025 Jarvis Educacional. Todos os direitos reservados.

---

**🎯 Experimente a revolução da educação com IA!**

