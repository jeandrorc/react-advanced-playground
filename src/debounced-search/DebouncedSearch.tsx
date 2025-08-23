import React, { useState, useEffect, useCallback } from 'react';

interface SearchResult {
  id: number;
  title: string;
  description: string;
  category: string;
}

interface DebouncedSearchProps {
  debounceDelay?: number;
  apiDelay?: number;
}

const DebouncedSearch: React.FC<DebouncedSearchProps> = ({
  debounceDelay = 500,
  apiDelay = 1000,
}) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  // Simula dados de exemplo
  const mockData: SearchResult[] = [
    {
      id: 1,
      title: 'React Hooks',
      description: 'Gerenciamento de estado com hooks',
      category: 'Frontend',
    },
    {
      id: 2,
      title: 'TypeScript',
      description: 'Tipagem estática para JavaScript',
      category: 'Language',
    },
    {
      id: 3,
      title: 'Vite',
      description: 'Build tool rápido para desenvolvimento',
      category: 'Build Tool',
    },
    {
      id: 4,
      title: 'ESLint',
      description: 'Linting de código JavaScript/TypeScript',
      category: 'Quality',
    },
    {
      id: 5,
      title: 'Prettier',
      description: 'Formatador de código automático',
      category: 'Quality',
    },
    {
      id: 6,
      title: 'React Router',
      description: 'Roteamento para aplicações React',
      category: 'Frontend',
    },
    {
      id: 7,
      title: 'Zustand',
      description: 'Gerenciamento de estado simples',
      category: 'State',
    },
    {
      id: 8,
      title: 'React Query',
      description: 'Gerenciamento de estado do servidor',
      category: 'Data',
    },
    {
      id: 9,
      title: 'Tailwind CSS',
      description: 'Framework CSS utilitário',
      category: 'Styling',
    },
    {
      id: 10,
      title: 'Jest',
      description: 'Framework de testes para JavaScript',
      category: 'Testing',
    },
  ];

  // Hook customizado para debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, debounceDelay);

    return () => clearTimeout(timer);
  }, [query, debounceDelay]);

  // Simula chamada de API
  const searchAPI = useCallback(
    async (searchTerm: string): Promise<SearchResult[]> => {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, apiDelay));

      if (!searchTerm.trim()) {
        return [];
      }

      const filteredResults = mockData.filter(
        item =>
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );

      return filteredResults;
    },
    [apiDelay]
  );

  // Executa a busca quando o query debounced muda
  useEffect(() => {
    if (debouncedQuery.trim()) {
      setLoading(true);
      searchAPI(debouncedQuery)
        .then(results => {
          setResults(results);
          setSearchCount(prev => prev + 1);
        })
        .catch(error => {
          console.error('Erro na busca:', error);
          setResults([]);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setResults([]);
    }
  }, [debouncedQuery, searchAPI]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setSearchCount(0);
  };

  return (
    <div className="debounced-search">
      <h2>Debounced Search Demo</h2>
      <p>Digite para ver o debounce em ação (delay: {debounceDelay}ms)</p>

      <div className="search-container">
        <div className="input-group">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Digite para buscar..."
            className="search-input"
          />
          {query && (
            <button onClick={handleClear} className="clear-button">
              ✕
            </button>
          )}
        </div>

        <div className="search-info">
          <p>
            Query atual: <strong>"{query}"</strong>
          </p>
          <p>
            Query debounced: <strong>"{debouncedQuery}"</strong>
          </p>
          <p>
            Buscas realizadas: <strong>{searchCount}</strong>
          </p>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <p>🔍 Buscando...</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="results">
          <h3>Resultados ({results.length})</h3>
          <div className="results-grid">
            {results.map(result => (
              <div key={result.id} className="result-card">
                <h4>{result.title}</h4>
                <p>{result.description}</p>
                <span className="category">{result.category}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && debouncedQuery && results.length === 0 && (
        <div className="no-results">
          <p>Nenhum resultado encontrado para "{debouncedQuery}"</p>
        </div>
      )}

      <style jsx>{`
        .debounced-search {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .search-container {
          margin: 20px 0;
        }

        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-input {
          flex: 1;
          padding: 12px 16px;
          font-size: 16px;
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .search-input:focus {
          border-color: #007bff;
        }

        .clear-button {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          font-size: 18px;
          color: #999;
          cursor: pointer;
          padding: 4px;
          border-radius: 50%;
          transition: background-color 0.2s ease;
        }

        .clear-button:hover {
          background-color: #f0f0f0;
          color: #666;
        }

        .search-info {
          margin-top: 16px;
          padding: 16px;
          background-color: #f8f9fa;
          border-radius: 8px;
          font-size: 14px;
        }

        .search-info p {
          margin: 4px 0;
        }

        .loading {
          text-align: center;
          padding: 20px;
          color: #666;
        }

        .results h3 {
          margin: 20px 0 16px 0;
          color: #333;
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 16px;
        }

        .result-card {
          padding: 16px;
          border: 1px solid #e1e5e9;
          border-radius: 8px;
          background: white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .result-card h4 {
          margin: 0 0 8px 0;
          color: #333;
        }

        .result-card p {
          margin: 0 0 12px 0;
          color: #666;
          line-height: 1.4;
        }

        .category {
          display: inline-block;
          padding: 4px 8px;
          background-color: #e3f2fd;
          color: #1976d2;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
        }

        .no-results {
          text-align: center;
          padding: 40px 20px;
          color: #666;
        }
      `}</style>
    </div>
  );
};

export default DebouncedSearch;
