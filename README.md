# React Advanced Playground

Um playground para estudar e praticar conceitos avançados de React com TypeScript, seguindo as melhores práticas de arquitetura limpa.

## 🎯 Objetivos

Este projeto serve como um laboratório para explorar e implementar:
- Padrões avançados de React
- Hooks customizados
- Gerenciamento de estado
- Performance e otimização
- Acessibilidade
- Formulários complexos
- Integração com APIs
- E muito mais!

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:3000`

### Outros Comandos
```bash
npm run build      # Build para produção
npm run lint       # Verificar código com ESLint
npm run lint:fix   # Corrigir problemas de linting automaticamente
npm run preview    # Preview do build de produção
```

## 📚 Tópicos de Estudo

### 🔄 **Infinite Scroll**
Implementação de scroll infinito com virtualização para listas grandes.

### 🔍 **Debounced Search**
Busca com debounce para otimizar chamadas de API.

### 📋 **Virtualized List**
Listas virtualizadas para renderizar milhares de itens com performance.

### 🪝 **Custom Hooks**
Hooks reutilizáveis para lógica de negócio comum.

### ♿ **Modal Accessibility**
Modais acessíveis seguindo as melhores práticas de acessibilidade.

### 🗃️ **State Management**
Gerenciamento de estado global com Context API e padrões avançados.

### 📝 **Forms**
Formulários complexos com validação e wizard multi-step.

### ⚡ **Performance**
Técnicas de otimização como lazy loading, drag & drop e memoização.

### 🔔 **Notifications**
Sistema de notificações toast com gerenciamento de estado.

### 💬 **Chat**
Interface de chat em tempo real com WebSockets.

### 📁 **Uploads**
Sistema de upload de arquivos com drag & drop e progress.

## 🏗️ Arquitetura

O projeto segue os princípios de **Clean Architecture**:

- **Separação de responsabilidades**: Cada pasta contém um tópico específico
- **Componentes reutilizáveis**: Hooks e componentes podem ser compartilhados
- **TypeScript strict**: Configuração rigorosa para melhor qualidade de código
- **ESLint + Prettier**: Padrões de código consistentes
- **Estrutura modular**: Fácil navegação e manutenção

## 🛠️ Tecnologias

- **React 18** - Biblioteca principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **ESLint** - Linting de código
- **Prettier** - Formatação de código

## 📁 Estrutura do Projeto

```
src/
├── infinite-scroll/     # Scroll infinito
├── debounced-search/    # Busca com debounce
├── virtualized-list/    # Listas virtualizadas
├── custom-hooks/        # Hooks customizados
├── modal-accessibility/ # Modais acessíveis
├── state-management/    # Gerenciamento de estado
├── forms/              # Formulários complexos
├── performance/        # Otimizações de performance
├── notifications/      # Sistema de notificações
├── chat/              # Interface de chat
└── uploads/           # Upload de arquivos
```

## 🤝 Contribuindo

1. Clone o repositório
2. Crie uma branch para sua feature
3. Implemente o tópico de estudo
4. Adicione testes se aplicável
5. Faça commit das mudanças
6. Abra um Pull Request

## 📝 Licença

Este projeto é para fins educacionais. Sinta-se livre para usar e modificar conforme necessário.
