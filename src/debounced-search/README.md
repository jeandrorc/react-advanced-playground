# Debounced Search

## 🎯 Objetivo

Implementar busca com debounce para otimizar chamadas de API, evitando requisições desnecessárias enquanto o usuário ainda está digitando.

## 🚀 Conceitos Aplicados

- **Debounce**: Atrasa a execução de uma função até que o usuário pare de digitar
- **Otimização de API**: Reduz o número de chamadas para o servidor
- **UX Melhorada**: Feedback visual durante a busca
- **Performance**: Evita sobrecarga de requisições

## 📚 Recursos de Estudo

- [Debounce vs Throttle](https://css-tricks.com/debouncing-throttling-explained-examples/)
- [React Debounce Hook](https://usehooks.com/useDebounce/)
- [Performance de APIs](https://web.dev/optimize-api-calls/)

## 🧪 Como Testar

1. Abra o componente `DebouncedSearch.tsx`
2. Digite rapidamente na caixa de busca
3. Observe como as requisições são atrasadas
4. Verifique o console para ver as chamadas de API

## 💡 Implementação

O componente utiliza:
- Hook customizado `useDebounce` para atrasar a busca
- Estado local para controlar o input
- Simulação de API com delay configurável
- Feedback visual durante o carregamento
