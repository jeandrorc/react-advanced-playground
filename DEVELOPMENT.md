# Development Setup Guide

This guide will help you set up your development environment for the React Advanced Playground project.

## Prerequisites

- Node.js 18+ or 20+
- VSCode (recommended)
- Git

## VSCode Setup

### Required Extensions

The project includes a `.vscode/extensions.json` file with recommended extensions. When you open the project in VSCode, you'll be prompted to install them:

**Essential Extensions:**

- ESLint (`dbaeumer.vscode-eslint`)
- Prettier (`esbenp.prettier-vscode`)
- EditorConfig (`editorconfig.editorconfig`)
- TypeScript Hero (`rbbit.typescript-hero`)

**Recommended Extensions:**

- ES7+ React/Redux/React-Native snippets (`dsznajder.es7-react-js-snippets`)
- Auto Rename Tag (`formulahendry.auto-rename-tag`)
- GitLens (`eamodio.gitlens`)
- Material Icon Theme (`pkief.material-icon-theme`)

### VSCode Settings

The project includes `.vscode/settings.json` with optimized settings for:

- **Format on Save**: Automatically formats code using Prettier
- **Auto Fix on Save**: Runs ESLint fixes automatically
- **TypeScript Integration**: Enhanced TypeScript support
- **Consistent Indentation**: 2 spaces, no tabs

## Project Configuration

### EditorConfig

The `.editorconfig` file ensures consistent coding styles across different editors:

- UTF-8 encoding
- LF line endings
- 2-space indentation for JS/TS/JSON/CSS
- Trim trailing whitespace
- Insert final newline

### ESLint Configuration

Located in `eslint.config.js`:

- TypeScript-specific rules
- React hooks validation
- Import organization
- Accessibility checks
- Performance optimizations

### Prettier Configuration

Located in `.prettierrc.json`:

- Single quotes
- Semicolons
- 2-space indentation
- 80 character line width
- Trailing commas (ES5)

### TypeScript Configuration

Located in `tsconfig.json`:

- Strict mode enabled
- Modern ES2022 target
- React JSX support
- Path mapping with `@/*` alias
- Comprehensive type checking

## Development Workflow

### Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# The app will automatically open at http://localhost:3000
```

### Code Quality Scripts

```bash
# Type checking
npm run type-check

# Linting
npm run lint          # Check for linting errors
npm run lint:fix      # Auto-fix linting errors

# Formatting
npm run format        # Format all files
npm run format:check  # Check if files are formatted

# Validation (runs all checks)
npm run validate      # Type check + lint + format check

# Fix everything
npm run fix-all       # Auto-fix linting and formatting
```

### Testing

```bash
# Run tests
npm run test          # Run tests in watch mode
npm run test:run      # Run tests once
npm run test:ui       # Run tests with UI
npm run test:coverage # Run tests with coverage
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Real-time Development Features

### VSCode Integration

- **Format on Save**: Code is automatically formatted when you save
- **ESLint Integration**: Errors and warnings show in real-time
- **TypeScript Errors**: Type errors appear as you type
- **Auto Import**: Imports are automatically organized
- **IntelliSense**: Full TypeScript intellisense and autocomplete

### Hot Module Replacement

- Changes are reflected instantly in the browser
- Component state is preserved during updates
- Fast refresh for React components

### Error Reporting

- TypeScript errors in the terminal and VSCode
- ESLint errors with auto-fix suggestions
- Runtime errors with stack traces
- Build errors with helpful messages

## File Organization

```
src/
├── infinite-scroll/     # Infinite scroll implementation
├── debounced-search/    # Debounced search with API optimization
├── virtualized-list/    # Virtualized list for performance
├── custom-hooks/        # Reusable custom hooks
├── modal-accessibility/ # Accessible modal component
├── state-management/    # Global state management
├── forms/              # Form components and validation
├── performance/        # Performance optimization techniques
├── notifications/      # Toast notification system
├── chat/               # Chat interface simulation
├── uploads/            # File upload system
└── App.tsx            # Main application component
```

## Troubleshooting

### Common Issues

1. **VSCode not auto-formatting:**
   - Check that Prettier extension is installed and enabled
   - Verify `.vscode/settings.json` is present
   - Try reloading VSCode window (`Cmd/Ctrl + Shift + P` → "Reload Window")

2. **ESLint errors not showing:**
   - Ensure ESLint extension is installed
   - Check that `eslint.config.js` is valid
   - Restart ESLint server (`Cmd/Ctrl + Shift + P` → "ESLint: Restart ESLint Server")

3. **TypeScript errors not appearing:**
   - Verify TypeScript extension is enabled
   - Check `tsconfig.json` is valid
   - Restart TypeScript server (`Cmd/Ctrl + Shift + P` → "TypeScript: Restart TS Server")

4. **Dependencies issues:**
   - Clear node_modules: `rm -rf node_modules package-lock.json`
   - Reinstall: `npm install`

### Reset Development Environment

```bash
# Clean everything
rm -rf node_modules package-lock.json dist coverage

# Reinstall
npm install

# Verify setup
npm run validate
```

## Git Hooks (Optional)

You can add pre-commit hooks to ensure code quality:

```bash
# Install husky (optional)
npm install --save-dev husky lint-staged

# Add to package.json
{
  "lint-staged": {
    "src/**/*.{ts,tsx}": ["npm run lint:fix", "npm run format"],
    "src/**/*.{json,css,md}": ["npm run format"]
  }
}
```

## Performance Tips

1. **Use TypeScript strictly** - Enable all strict mode options
2. **Follow ESLint rules** - They prevent common React pitfalls
3. **Use Prettier consistently** - Maintains code readability
4. **Leverage VSCode features** - Auto-imports, refactoring, debugging
5. **Run validation regularly** - Catch issues early

## Contributing

1. Follow the established code style (enforced by Prettier/ESLint)
2. Write TypeScript with strict typing
3. Include tests for new features
4. Update documentation when needed
5. Run `npm run validate` before committing

## Additional Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [Prettier Configuration](https://prettier.io/docs/en/configuration.html)
- [VSCode React Setup](https://code.visualstudio.com/docs/nodejs/reactjs-tutorial)
