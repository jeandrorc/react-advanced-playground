import { useState } from 'react';

// Importa todos os componentes
import Chat from './chat/Chat';
import DebouncedSearch from './debounced-search/DebouncedSearch';
import ValidationForm from './forms/ValidationForm';
import WizardForm from './forms/WizardForm';
import InfiniteScroll from './infinite-scroll/InfiniteScroll';
import Modal from './modal-accessibility/Modal';
import DragAndDrop from './performance/DragAndDrop';
import LazyImage from './performance/LazyImage';
import FileUpload from './uploads/FileUpload';
import VirtualizedList from './virtualized-list/VirtualizedList';

// Componentes de exemplo para o Wizard Form
const PersonalInfoStep = ({ data, updateData, _errors, _setErrors }: any) => (
  <div>
    <h4>Informações Pessoais</h4>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <input
        type="text"
        placeholder="Nome completo"
        value={data.name || ''}
        onChange={e => updateData({ name: e.target.value })}
        style={{
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
        }}
      />
      <input
        type="email"
        placeholder="Email"
        value={data.email || ''}
        onChange={e => updateData({ email: e.target.value })}
        style={{
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
        }}
      />
    </div>
  </div>
);

const AddressStep = ({ data, updateData, _errors, _setErrors }: any) => (
  <div>
    <h4>Endereço</h4>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <input
        type="text"
        placeholder="Rua"
        value={data.street || ''}
        onChange={e => updateData({ street: e.target.value })}
        style={{
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
        }}
      />
      <input
        type="text"
        placeholder="Cidade"
        value={data.city || ''}
        onChange={e => updateData({ city: e.target.value })}
        style={{
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
        }}
      />
    </div>
  </div>
);

const ConfirmationStep = ({ data, _updateData, _errors, _setErrors }: any) => (
  <div>
    <h4>Confirmação</h4>
    <div
      style={{ background: '#f5f5f5', padding: '16px', borderRadius: '8px' }}
    >
      <p>
        <strong>Nome:</strong> {data.name || 'Não informado'}
      </p>
      <p>
        <strong>Email:</strong> {data.email || 'Não informado'}
      </p>
      <p>
        <strong>Rua:</strong> {data.street || 'Não informado'}
      </p>
      <p>
        <strong>Cidade:</strong> {data.city || 'Não informado'}
      </p>
    </div>
  </div>
);

// Configuração dos campos para o ValidationForm
const formFields = [
  {
    name: 'name',
    label: 'Nome',
    type: 'text' as const,
    validation: { required: true, minLength: 2 },
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email' as const,
    validation: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
  },
  {
    name: 'message',
    label: 'Mensagem',
    type: 'textarea' as const,
    validation: { required: true, minLength: 10 },
  },
];

// Configuração dos passos para o WizardForm
const wizardSteps = [
  {
    id: 'personal',
    title: 'Informações Pessoais',
    description: 'Digite seus dados pessoais',
    component: PersonalInfoStep,
  },
  {
    id: 'address',
    title: 'Endereço',
    description: 'Informe seu endereço',
    component: AddressStep,
  },
  {
    id: 'confirmation',
    title: 'Confirmação',
    description: 'Revise os dados informados',
    component: ConfirmationStep,
  },
];

function App() {
  const [activeComponent, setActiveComponent] = useState('infinite-scroll');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const components = {
    'infinite-scroll': {
      title: 'Infinite Scroll',
      component: <InfiniteScroll />,
    },
    'debounced-search': {
      title: 'Debounced Search',
      component: <DebouncedSearch />,
    },
    'virtualized-list': {
      title: 'Virtualized List',
      component: <VirtualizedList />,
    },
    'modal-accessibility': {
      title: 'Modal Accessibility',
      component: (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Modal de Exemplo"
          description="Este é um modal acessível com todas as funcionalidades implementadas."
        >
          <p>
            Conteúdo do modal aqui. Use Tab para navegar e Escape para fechar.
          </p>
        </Modal>
      ),
    },
    'wizard-form': {
      title: 'Wizard Form',
      component: (
        <WizardForm
          steps={wizardSteps}
          onComplete={data => console.log('Formulário completo:', data)}
        />
      ),
    },
    'validation-form': {
      title: 'Validation Form',
      component: (
        <ValidationForm
          fields={formFields}
          onSubmit={data => console.log('Dados do formulário:', data)}
        />
      ),
    },
    'lazy-image': {
      title: 'Lazy Image',
      component: (
        <LazyImage
          src="https://picsum.photos/400/300"
          alt="Imagem de exemplo"
        />
      ),
    },
    'drag-and-drop': { title: 'Drag & Drop', component: <DragAndDrop /> },
    chat: { title: 'Chat', component: <Chat /> },
    'file-upload': { title: 'File Upload', component: <FileUpload /> },
  };

  const handleComponentChange = (componentName: string) => {
    setActiveComponent(componentName);
    if (componentName === 'modal-accessibility') {
      setIsModalOpen(true);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Advanced Playground</h1>
        <p>Um playground para estudar conceitos avançados de React</p>
      </header>

      <nav className="component-nav">
        <div className="nav-container">
          {Object.entries(components).map(([key, { title }]) => (
            <button
              key={key}
              className={`nav-button ${activeComponent === key ? 'active' : ''}`}
              onClick={() => handleComponentChange(key)}
            >
              {title}
            </button>
          ))}
        </div>
      </nav>

      <main className="component-container">
        <div className="component-header">
          <h2>
            {components[activeComponent as keyof typeof components].title}
          </h2>
        </div>
        <div className="component-content">
          {components[activeComponent as keyof typeof components].component}
        </div>
      </main>

      <style jsx>{`
        .app {
          min-height: 100vh;
          background: #f8fafc;
        }

        .app-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          text-align: center;
          padding: 40px 20px;
        }

        .app-header h1 {
          margin: 0 0 16px 0;
          font-size: 2.5rem;
          font-weight: 700;
        }

        .app-header p {
          margin: 0;
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .component-nav {
          background: white;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-container {
          width: 100%;
          max-width: 100%;
          margin: 0;
          padding: 16px 20px;
          display: flex;
          gap: 8px;
          overflow-x: auto;
          box-sizing: border-box;
        }

        .nav-button {
          padding: 8px 16px;
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          border-radius: 20px;
          color: #374151;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .nav-button:hover {
          background: #e5e7eb;
          border-color: #d1d5db;
        }

        .nav-button.active {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }

        .component-container {
          width: 100%;
          max-width: 100%;
          margin: 0;
          padding: 20px;
          box-sizing: border-box;
        }

        .component-header {
          margin-bottom: 24px;
          text-align: center;
        }

        .component-header h2 {
          margin: 0;
          color: #374151;
          font-size: 1.8rem;
        }

        .component-content {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .app-header h1 {
            font-size: 2rem;
          }

          .nav-container {
            padding: 12px 16px;
          }

          .component-container {
            padding: 16px;
          }
        }

        @media (max-width: 480px) {
          .app-header {
            padding: 20px 16px;
          }

          .app-header h1 {
            font-size: 1.8rem;
          }

          .app-header p {
            font-size: 1rem;
          }

          .nav-container {
            padding: 8px 12px;
            gap: 6px;
          }

          .nav-button {
            padding: 6px 12px;
            font-size: 12px;
          }

          .component-container {
            padding: 12px;
          }

          .component-header h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
