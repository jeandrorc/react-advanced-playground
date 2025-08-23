# React Advanced Playground

A comprehensive React project showcasing advanced concepts and best practices for modern web development.

## 🎯 Project Objectives

This project serves as a learning platform for React developers who want to explore advanced concepts, patterns, and techniques. Each topic is implemented as a standalone component with detailed documentation and examples.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd react-advanced-playground

# Install dependencies
npm install
# or
yarn install

# Start development server
npm run dev
# or
yarn dev
```

The application will open automatically at `http://localhost:3000`

## 📚 Study Topics

### 1. **Infinite Scroll** (`src/infinite-scroll/`)
- Efficient rendering of large lists
- Intersection Observer API
- Pagination and lazy loading
- Performance optimization

### 2. **Debounced Search** (`src/debounced-search/`)
- API call optimization
- User experience improvement
- Search input debouncing
- Real-time filtering

### 3. **Virtualized List** (`src/virtualized-list/`)
- Rendering thousands of items efficiently
- Viewport-based rendering
- Dynamic height calculation
- Scroll position management

### 4. **Custom Hooks** (`src/custom-hooks/`)
- Reusable logic extraction
- Hook composition patterns
- State management utilities
- API integration helpers

### 5. **Modal Accessibility** (`src/modal-accessibility/`)
- ARIA attributes implementation
- Keyboard navigation
- Focus management
- Screen reader support

### 6. **State Management** (`src/state-management/`)
- Context API patterns
- useReducer implementation
- Immutability practices
- Performance optimization

### 7. **Forms** (`src/forms/`)
- Complex form validation
- Multi-step wizard forms
- Controlled components
- Error handling patterns

### 8. **Performance** (`src/performance/`)
- Lazy loading techniques
- Drag & drop implementation
- Memoization strategies
- Code splitting

### 9. **Notifications** (`src/notifications/`)
- Toast notification system
- State management
- Animation handling
- Auto-dismiss functionality

### 10. **Chat Interface** (`src/chat/`)
- Real-time communication simulation
- Message threading
- User management
- Responsive design

### 11. **File Uploads** (`src/uploads/`)
- File validation
- Drag & drop support
- Progress tracking
- Preview generation

## 🏗️ Architecture Overview

This project follows clean architecture principles:

- **Separation of Concerns**: Each component has a single responsibility
- **Reusable Components**: Modular design for easy integration
- **Type Safety**: Full TypeScript implementation with strict mode
- **Performance**: Optimized rendering and state management
- **Accessibility**: WCAG compliance and best practices
- **Testing**: Ready for unit and integration tests

## 🛠️ Technologies Used

- **React 18** - Latest React features and concurrent rendering
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and development server
- **ESLint** - Code quality and consistency
- **Prettier** - Code formatting
- **CSS-in-JS** - Scoped styling with styled-jsx

## 📁 Project Structure

```
src/
├── infinite-scroll/          # Infinite scroll implementation
├── debounced-search/         # Debounced search with API optimization
├── virtualized-list/         # Virtualized list for performance
├── custom-hooks/            # Reusable custom hooks
├── modal-accessibility/     # Accessible modal component
├── state-management/        # Global state management
├── forms/                   # Form components and validation
├── performance/             # Performance optimization techniques
├── notifications/           # Toast notification system
├── chat/                    # Chat interface simulation
├── uploads/                 # File upload system
└── App.tsx                 # Main application component
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report
- `npm run preview` - Preview production build

## 🧪 Testing

The project includes testing setup with Vitest:

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 📖 Learning Path

1. **Start with Basic Concepts**: Infinite Scroll, Debounced Search
2. **Move to Advanced Patterns**: Custom Hooks, State Management
3. **Explore Performance**: Virtualized List, Lazy Loading
4. **Master User Experience**: Forms, Modals, Notifications
5. **Build Complex Features**: Chat, File Uploads

## 🤝 Contributing

Feel free to contribute by:
- Adding new topics and examples
- Improving existing implementations
- Fixing bugs or accessibility issues
- Enhancing documentation

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

If you have questions or need help:
- Check the README files in each topic folder
- Review the component implementations
- Test the examples in the browser
- Check the browser console for any errors

---

**Happy Learning! 🚀**
