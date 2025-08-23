# Modal Accessibility

## 🎯 Objetivo

Implementar modais acessíveis seguindo as melhores práticas de acessibilidade web, incluindo navegação por teclado, foco gerenciado e suporte a leitores de tela.

## 🚀 Conceitos Aplicados

- **ARIA Attributes**: Roles, labels e estados para leitores de tela
- **Keyboard Navigation**: Tab, Escape e Enter para navegação
- **Focus Management**: Controle de foco dentro e fora do modal
- **Screen Reader Support**: Anúncios e navegação para usuários com deficiência visual

## 📚 Recursos de Estudo

- [ARIA Modal Dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [Focus Management](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Keyboard-navigable_JavaScript_widgets)
- [React Modal Accessibility](https://reactjs.org/docs/accessibility.html)

## 🧪 Como Testar

1. Abra o componente `Modal.tsx`
2. Use Tab para navegar pelos elementos
3. Pressione Escape para fechar
4. Teste com leitor de tela
5. Verifique o contraste e tamanho dos elementos

## 💡 Implementação

O modal inclui:
- `role="dialog"` e `aria-modal="true"`
- `aria-labelledby` para título acessível
- `aria-describedby` para descrição
- Gerenciamento de foco com `useRef`
- Trap de foco dentro do modal
- Suporte completo ao teclado
