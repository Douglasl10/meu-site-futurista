# 🚀 Tech Future - Página Moderna de Tecnologia

Uma página web futurista e interativa que apresenta as mais avançadas tecnologias do mercado com um design cyberpunk moderno, animações fluidas e experiência imersiva.

![Tech Future Preview](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14.2.25-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.9-38B2AC?style=for-the-badge&logo=tailwind-css)

## 📷 Imagem

[![Tech Future Preview](/public/tela.png)]

## ✨ Funcionalidades

### 🎨 Design Futurista
- **Tema Cyberpunk**: Cores neon (roxo, azul, verde) com gradientes animados
- **Fundo Animado**: Partículas flutuantes com efeito matrix
- **Animações CSS**: Transições suaves e efeitos de brilho neon
- **Responsivo**: Adaptado para desktop, tablet e mobile

### 🔄 Carrossel Interativo
- **Auto-rotação**: Troca automática de slides a cada 5 segundos
- **Navegação Manual**: Botões de anterior/próximo
- **Tecnologias Featured**: React, Next.js, TypeScript, Tailwind CSS, Node.js
- **Efeitos Visuais**: Transições suaves e hover effects

### 📚 Cards Informativos
- **Dicas de Tecnologia**: Conteúdo educativo sobre desenvolvimento
- **Curiosidades**: Fatos interessantes sobre programação
- **Ícones Modernos**: Lucide React icons com animações
- **Layout Grid**: Organização responsiva dos cards

## 🛠️ Tecnologias Utilizadas

### Frontend Core
- **Next.js 14.2.25** - Framework React para produção
- **React 19.0.0** - Biblioteca de interface de usuário
- **TypeScript 5** - JavaScript com tipagem estática
- **Tailwind CSS 4.1.9** - Framework CSS utilitário

### Componentes UI
- **Radix UI** - Componentes acessíveis e customizáveis
- **shadcn/ui** - Sistema de design moderno
- **Lucide React** - Biblioteca de ícones SVG
- **Embla Carousel** - Carrossel performático

### Ferramentas de Desenvolvimento
- **ESLint** - Linting de código
- **PostCSS** - Processamento de CSS
- **Geist Font** - Tipografia moderna da Vercel

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js 18+ 
- npm, yarn ou pnpm

### 1. Clone o Repositório
\`\`\`bash
git clone https://github.com/Douglasl10/tech-future.git
cd tech-future
\`\`\`

### 2. Instale as Dependências
\`\`\`bash
npm install
# ou
yarn install
# ou
pnpm install
\`\`\`

### 3. Instale os Componentes UI
\`\`\`bash
# Inicializar shadcn/ui (se necessário)
npx shadcn@latest init

# Instalar componentes necessários
npx shadcn@latest add card button
\`\`\`

### 4. Execute o Projeto
\`\`\`bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
\`\`\`

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

\`\`\`
tech-future/
├── app/
│   ├── layout.tsx          # Layout global da aplicação
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globais e tema futurista
├── components/
│   ├── ui/                 # Componentes base do shadcn/ui
│   │   ├── card.tsx
│   │   └── button.tsx
│   ├── animated-background.tsx  # Fundo animado com partículas
│   ├── tech-carousel.tsx        # Carrossel de tecnologias
│   └── tech-cards.tsx          # Cards informativos
├── lib/
│   └── utils.ts            # Funções utilitárias
├── hooks/                  # Custom hooks React
├── package.json           # Dependências do projeto
├── tailwind.config.js     # Configuração do Tailwind
├── tsconfig.json          # Configuração do TypeScript
└── next.config.mjs        # Configuração do Next.js
\`\`\`

## 🎨 Sistema de Cores

### Paleta Principal
- **Primary**: `oklch(0.65 0.25 270)` - Roxo neon vibrante
- **Secondary**: `oklch(0.6 0.2 220)` - Azul neon
- **Background**: `oklch(0.145 0.02 240)` - Azul escuro futurista
- **Accent**: Verde neon para destaques

### Animações Customizadas
- `animate-float` - Flutuação suave
- `animate-glow` - Efeito de brilho pulsante
- `animate-matrix` - Efeito matrix nas partículas
- `animate-neon-pulse` - Pulsação neon no texto

## 🔧 Comandos Disponíveis

\`\`\`bash
npm run dev          # Servidor de desenvolvimento
npm run build        # Build para produção
npm run start        # Servidor de produção
npm run lint         # Verificar código com ESLint
npm run type-check   # Verificar tipos TypeScript
\`\`\`

## 📱 Responsividade

O projeto é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🎯 Funcionalidades Principais

### AnimatedBackground
- Partículas flutuantes animadas
- Efeito matrix com caracteres
- Gradiente de fundo dinâmico

### TechCarousel
- 5 tecnologias em rotação
- Auto-play configurável
- Navegação por botões
- Indicadores visuais

### TechCards
- 6 cards informativos
- Hover effects interativos
- Conteúdo educativo
- Layout grid responsivo

## 🚀 Deploy

### Vercel (Recomendado)
\`\`\`bash
# Conectar com Vercel
npx vercel

# Deploy automático via Git
git push origin main
\`\`\`

### Outras Plataformas
- **Netlify**: Arraste a pasta `out/` após `npm run build`
- **GitHub Pages**: Configure workflow de deploy
- **Docker**: Use o Dockerfile incluído

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Douglas Oliveira**
- GitHub: [seu-usuario](https://github.com/Douglasl10)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/douglas-oliveira-pagina)
- Email: seu.email@exemplo.com

## 🙏 Agradecimentos

- [Next.js](https://nextjs.org/) - Framework React
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI
- [Lucide](https://lucide.dev/) - Ícones SVG
- [Vercel](https://vercel.com/) - Plataforma de deploy

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!
