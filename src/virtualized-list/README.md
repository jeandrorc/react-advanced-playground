# Virtualized List

## 🎯 Objetivo

Implementar listas virtualizadas para renderizar milhares de itens com performance otimizada, renderizando apenas os elementos visíveis na tela.

## 🚀 Conceitos Aplicados

- **Virtualização**: Renderiza apenas os itens visíveis na viewport
- **Performance**: Mantém 60fps mesmo com milhares de itens
- **Scroll Position**: Calcula posição baseada no tamanho dos itens
- **Dynamic Height**: Suporta itens com alturas variáveis

## 📚 Recursos de Estudo

- [React Virtual](https://github.com/tannerlinsley/react-virtual)
- [React Window](https://github.com/bvaughn/react-window)
- [Virtual Scrolling](https://developers.google.com/web/updates/2016/07/infinite-scroller)

## 🧪 Como Testar

1. Abra o componente `VirtualizedList.tsx`
2. Role pela lista de 10.000 itens
3. Observe a performance suave
4. Verifique o DevTools para ver quantos DOM nodes existem

## 💡 Implementação

O componente utiliza:
- Cálculo de posição baseado no tamanho dos itens
- Renderização condicional dos itens visíveis
- Scroll event listener para detectar mudanças
- Memoização para evitar re-renders desnecessários
