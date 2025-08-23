import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Item {
  id: number;
  title: string;
  description: string;
}

interface InfiniteScrollProps {
  itemsPerPage?: number;
  delay?: number;
}

const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
  itemsPerPage = 20,
  delay = 500,
}) => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastItemRef = useRef<HTMLDivElement | null>(null);

  // Simula uma API que retorna dados paginados
  const fetchItems = useCallback(
    async (pageNum: number): Promise<Item[]> => {
      // Simula delay de rede
      await new Promise(resolve => setTimeout(resolve, delay));

      const startIndex = (pageNum - 1) * itemsPerPage;
      const newItems: Item[] = [];

      for (let i = 0; i < itemsPerPage; i++) {
        const id = startIndex + i + 1;
        newItems.push({
          id,
          title: `Item ${id}`,
          description: `Descrição do item ${id} - Esta é uma descrição mais longa para demonstrar o comportamento do scroll infinito.`,
        });
      }

      return newItems;
    },
    [itemsPerPage, delay]
  );

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const newItems = await fetchItems(page);

      if (newItems.length < itemsPerPage) {
        setHasMore(false);
      }

      setItems(prev => [...prev, ...newItems]);
      setPage(prev => prev + 1);
    } catch (error) {
      console.error('Erro ao carregar itens:', error);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, page, fetchItems, itemsPerPage]);

  // Configura o Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    observerRef.current = observer;

    if (lastItemRef.current) {
      observer.observe(lastItemRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore, hasMore, loading]);

  // Carrega itens iniciais
  useEffect(() => {
    loadMore();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lastItemRefCallback = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    lastItemRef.current = node;

    if (node && observerRef.current) {
      observerRef.current.observe(node);
    }
  }, []);

  return (
    <div className="infinite-scroll">
      <h2>Infinite Scroll Demo</h2>
      <p>Role para baixo para carregar mais itens automaticamente</p>

      <div className="items-container">
        {items.map((item, index) => (
          <div
            key={item.id}
            ref={index === items.length - 1 ? lastItemRefCallback : undefined}
            className="item"
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      {loading && (
        <div className="loading">
          <p>Carregando mais itens...</p>
        </div>
      )}

      {!hasMore && items.length > 0 && (
        <div className="end-message">
          <p>Você chegou ao final da lista! 🎉</p>
        </div>
      )}

      <style jsx>{`
        .infinite-scroll {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .items-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin: 20px 0;
        }

        .item {
          padding: 16px;
          border: 1px solid #e1e5e9;
          border-radius: 8px;
          background: white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease;
        }

        .item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
        }

        .item h3 {
          margin: 0 0 8px 0;
          color: #333;
        }

        .item p {
          margin: 0;
          color: #666;
          line-height: 1.5;
        }

        .loading,
        .end-message {
          text-align: center;
          padding: 20px;
          color: #666;
        }

        .end-message {
          color: #28a745;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default InfiniteScroll;
