# Vertare - Landing Page de Outsourcing de TI

Landing page moderna e responsiva desenvolvida em Next.js para os serviços de outsourcing de TI da Vertare.

## Características

- **Next.js 14** - Framework React moderno e otimizado
- **CSS Modules** - Estilos customizados e encapsulados
- **Design Responsivo** - Adaptável para todos os dispositivos
- **Performance Otimizada** - Carregamento rápido e animações suaves
- **SEO Friendly** - Metadados otimizados para mecanismos de busca

## Seções da Landing Page

1. **Hero Section** - Apresentação principal com CTAs
2. **Benefícios** - 6 cards destacando vantagens do outsourcing
3. **Serviços** - Profissionais especializados disponíveis
4. **Diferenciais** - O que torna a Vertare única
5. **Contato** - Formulário de contato completo
6. **Footer** - Informações da empresa e links úteis

## Instalação

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar em produção
npm start
```

O projeto estará disponível em [http://localhost:3000](http://localhost:3000)

## Estrutura do Projeto

```
vertare-outsourcing-lp/
├── app/
│   ├── layout.js          # Layout principal
│   ├── page.js            # Página inicial
│   └── globals.css        # Estilos globais
├── components/
│   ├── Header.js          # Cabeçalho com navegação
│   ├── Hero.js            # Seção hero
│   ├── Benefits.js        # Seção de benefícios
│   ├── Services.js        # Seção de serviços
│   ├── Differentials.js   # Seção de diferenciais
│   ├── Contact.js         # Formulário de contato
│   ├── Footer.js          # Rodapé
│   └── *.module.css       # Estilos dos componentes
├── public/                # Arquivos estáticos
├── next.config.js         # Configuração do Next.js
└── package.json           # Dependências
```

## Personalização

### Cores

As cores principais podem ser ajustadas no arquivo `app/globals.css`:

```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #00b4d8;
  --dark-bg: #0a1929;
  ...
}
```

### Conteúdo

Edite os componentes em `/components` para alterar textos, imagens e informações.

### Formulário de Contato

O formulário está em `components/Contact.js`. Atualmente, apenas exibe os dados no console. Para integrar com um backend:

1. Crie uma API route em `app/api/contact/route.js`
2. Implemente a lógica de envio (email, CRM, etc)
3. Atualize a função `handleSubmit` no componente

## Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Outras plataformas

O projeto pode ser deployado em qualquer plataforma que suporte Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## Tecnologias Utilizadas

- Next.js 14
- React 18
- CSS Modules
- CSS Grid & Flexbox
- Google Fonts (Inter)

## Suporte a Navegadores

- Chrome (últimas 2 versões)
- Firefox (últimas 2 versões)
- Safari (últimas 2 versões)
- Edge (últimas 2 versões)

## Licença

Este projeto foi desenvolvido para a Vertare.

## Contato

Para mais informações, visite [www.vertare.com.br](https://www.vertare.com.br)
