import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';

interface VirtualizedItem {
  id: number;
  title: string;
  description: string;
  height: number;
}

interface VirtualizedListProps {
  itemHeight?: number;
  containerHeight?: number;
  totalItems?: number;
}

const VirtualizedList: React.FC<VirtualizedListProps> = ({
  itemHeight = 80,
  containerHeight = 400,
  totalItems = 10000,
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerRef, setContainerRef] = useState<HTMLDivElement | null>(null);
  const [items, setItems] = useState<VirtualizedItem[]>([]);

  // Gera dados de exemplo
  useEffect(() => {
    const generatedItems: VirtualizedItem[] = [];
    for (let i = 0; i < totalItems; i++) {
      generatedItems.push({
        id: i + 1,
        title: `Item ${i + 1}`,
        description: `Esta é a descrição do item ${i + 1}. Contém texto adicional para demonstrar diferentes alturas e conteúdo variado.`,
        height: itemHeight + Math.floor(Math.random() * 40), // Altura variável
      });
    }
    setItems(generatedItems);
  }, [totalItems, itemHeight]);

  // Calcula quais itens devem ser renderizados
  const visibleItems = useMemo(() => {
    if (!containerRef) return [];

    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      totalItems
    );

    return items.slice(startIndex, endIndex).map((item, index) => ({
      ...item,
      index: startIndex + index,
      top: (startIndex + index) * itemHeight,
    }));
  }, [scrollTop, containerHeight, itemHeight, totalItems, items]);

  // Calcula a altura total do scroll
  const totalHeight = useMemo(
    () => totalItems * itemHeight,
    [totalItems, itemHeight]
  );

  // Handler para scroll
  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  // Renderiza um item individual
  const renderItem = useCallback(
    (item: VirtualizedItem & { index: number; top: number }) => (
      <div
        key={item.id}
        className="virtualized-item"
        style={{
          position: 'absolute',
          top: item.top,
          height: item.height,
          width: '100%',
        }}
      >
        <div className="item-content">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="item-meta">
            <span>ID: {item.id}</span>
            <span>Posição: {item.index + 1}</span>
            <span>Altura: {item.height}px</span>
          </div>
        </div>
      </div>
    ),
    []
  );

  return (
    <div className="virtualized-list">
      <h2>Virtualized List Demo</h2>
      <p>
        Lista com {totalItems.toLocaleString()} itens - apenas os visíveis são
        renderizados
      </p>

      <div className="stats">
        <div className="stat">
          <strong>Total de itens:</strong> {totalItems.toLocaleString()}
        </div>
        <div className="stat">
          <strong>Itens visíveis:</strong> {visibleItems.length}
        </div>
        <div className="stat">
          <strong>Scroll position:</strong> {Math.round(scrollTop)}px
        </div>
        <div className="stat">
          <strong>Performance:</strong>{' '}
          {Math.round((visibleItems.length / totalItems) * 100)}% dos itens
          renderizados
        </div>
      </div>

      <div
        ref={setContainerRef}
        className="virtualized-container"
        style={{ height: containerHeight }}
        onScroll={handleScroll}
      >
        <div
          className="virtualized-content"
          style={{ height: totalHeight, position: 'relative' }}
        >
          {visibleItems.map(renderItem)}
        </div>
      </div>

      <div className="info">
        <h3>Como funciona:</h3>
        <ul>
          <li>✅ Apenas {visibleItems.length} itens são renderizados no DOM</li>
          <li>✅ Scroll suave mesmo com {totalItems.toLocaleString()} itens</li>
          <li>✅ Performance otimizada para grandes listas</li>
          <li>✅ Suporte a itens com alturas variáveis</li>
        </ul>
      </div>

      <style jsx>{`
        .virtualized-list {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin: 20px 0;
        }

        .stat {
          padding: 12px;
          background-color: #f8f9fa;
          border-radius: 8px;
          text-align: center;
          font-size: 14px;
        }

        .virtualized-container {
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          overflow-y: auto;
          background: white;
          margin: 20px 0;
        }

        .virtualized-item {
          border-bottom: 1px solid #f0f0f0;
          transition: background-color 0.2s ease;
        }

        .virtualized-item:hover {
          background-color: #f8f9fa;
        }

        .item-content {
          padding: 16px;
        }

        .item-content h3 {
          margin: 0 0 8px 0;
          color: #333;
          font-size: 16px;
        }

        .item-content p {
          margin: 0 0 12px 0;
          color: #666;
          font-size: 14px;
          line-height: 1.4;
        }

        .item-meta {
          display: flex;
          gap: 16px;
          font-size: 12px;
          color: #999;
        }

        .info {
          margin-top: 20px;
          padding: 20px;
          background-color: #e3f2fd;
          border-radius: 8px;
        }

        .info h3 {
          margin: 0 0 16px 0;
          color: #1976d2;
        }

        .info ul {
          margin: 0;
          padding-left: 20px;
        }

        .info li {
          margin: 8px 0;
          color: #1976d2;
        }
      `}</style>
    </div>
  );
};

export default VirtualizedList;
