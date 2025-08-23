import React, { useState, useCallback, useRef, useMemo } from 'react';

interface DraggableItem {
  id: string;
  content: string;
  type: string;
  color: string;
}

interface DragAndDropProps {
  items?: DraggableItem[];
  onReorder?: (items: DraggableItem[]) => void;
  onDrop?: (item: DraggableItem, targetType: string) => void;
  allowReordering?: boolean;
  allowTypeChange?: boolean;
}

const DragAndDrop: React.FC<DragAndDropProps> = ({
  items: initialItems = [],
  onReorder,
  onDrop,
  allowReordering = true,
  allowTypeChange = true,
}) => {
  const [items, setItems] = useState<DraggableItem[]>(initialItems);
  const [draggedItem, setDraggedItem] = useState<DraggableItem | null>(null);
  const [dragOverType, setDragOverType] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Gera itens de exemplo se não fornecidos
  const defaultItems = useMemo(
    () => [
      { id: '1', content: 'Item 1', type: 'todo', color: '#3b82f6' },
      { id: '2', content: 'Item 2', type: 'todo', color: '#10b981' },
      { id: '3', content: 'Item 3', type: 'in-progress', color: '#f59e0b' },
      { id: '4', content: 'Item 4', type: 'done', color: '#8b5cf6' },
      { id: '5', content: 'Item 5', type: 'todo', color: '#ef4444' },
    ],
    []
  );

  const displayItems = items.length > 0 ? items : defaultItems;

  // Agrupa itens por tipo
  const groupedItems = useMemo(() => {
    const groups: Record<string, DraggableItem[]> = {
      todo: [],
      'in-progress': [],
      done: [],
    };

    displayItems.forEach(item => {
      if (groups[item.type]) {
        groups[item.type].push(item);
      }
    });

    return groups;
  }, [displayItems]);

  // Inicia o drag
  const handleDragStart = useCallback(
    (e: React.DragEvent, item: DraggableItem) => {
      setDraggedItem(item);
      setIsDragging(true);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', item.id);

      // Adiciona classe de drag ao elemento
      if (e.currentTarget) {
        e.currentTarget.classList.add('dragging');
      }
    },
    []
  );

  // Finaliza o drag
  const handleDragEnd = useCallback((e: React.DragEvent) => {
    setIsDragging(false);
    setDraggedItem(null);
    setDragOverType(null);

    // Remove classe de drag
    if (e.currentTarget) {
      e.currentTarget.classList.remove('dragging');
    }
  }, []);

  // Drag over em uma área
  const handleDragOver = useCallback((e: React.DragEvent, type: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverType(type);
  }, []);

  // Drag leave de uma área
  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOverType(null);
  }, []);

  // Drop em uma área
  const handleDrop = useCallback(
    (e: React.DragEvent, targetType: string) => {
      e.preventDefault();

      if (!draggedItem) return;

      const draggedId = e.dataTransfer.getData('text/plain');
      const item = displayItems.find(i => i.id === draggedId);

      if (!item) return;

      if (allowTypeChange && targetType !== item.type) {
        // Muda o tipo do item
        const updatedItems = displayItems.map(i =>
          i.id === draggedId ? { ...i, type: targetType } : i
        );
        setItems(updatedItems);
        onDrop?.(item, targetType);
      } else if (allowReordering) {
        // Reordena os itens
        const sourceItems = groupedItems[item.type];
        const targetItems = groupedItems[targetType];

        if (sourceItems && targetItems) {
          const newSourceItems = sourceItems.filter(i => i.id !== draggedId);
          const newTargetItems = [
            ...targetItems,
            { ...item, type: targetType },
          ];

          const updatedItems = displayItems.map(i => {
            if (i.id === draggedId) {
              return { ...i, type: targetType };
            }
            return i;
          });

          setItems(updatedItems);
          onReorder?.(updatedItems);
        }
      }

      setDragOverType(null);
    },
    [
      draggedItem,
      displayItems,
      groupedItems,
      allowTypeChange,
      allowReordering,
      onDrop,
      onReorder,
    ]
  );

  // Renderiza um item arrastável
  const renderDraggableItem = useCallback(
    (item: DraggableItem) => (
      <div
        key={item.id}
        draggable
        className="draggable-item"
        style={{ borderLeftColor: item.color }}
        onDragStart={e => handleDragStart(e, item)}
        onDragEnd={handleDragEnd}
      >
        <div className="item-content">
          <span className="item-text">{item.content}</span>
          <span className="item-type">{item.type}</span>
        </div>
        <div className="drag-handle">⋮⋮</div>
      </div>
    ),
    [handleDragStart, handleDragEnd]
  );

  // Renderiza uma área de drop
  const renderDropZone = useCallback(
    (type: string, title: string, items: DraggableItem[]) => (
      <div
        key={type}
        className={`drop-zone ${dragOverType === type ? 'drag-over' : ''}`}
        onDragOver={e => handleDragOver(e, type)}
        onDragLeave={handleDragLeave}
        onDrop={e => handleDrop(e, type)}
      >
        <h3 className="zone-title">{title}</h3>
        <div className="zone-content">
          {items.map(renderDraggableItem)}
          {items.length === 0 && (
            <div className="empty-zone">Arraste itens para cá</div>
          )}
        </div>
      </div>
    ),
    [
      dragOverType,
      handleDragOver,
      handleDragLeave,
      handleDrop,
      renderDraggableItem,
    ]
  );

  return (
    <div className="drag-and-drop">
      <h2>Drag & Drop Demo</h2>
      <p>Arraste os itens entre as diferentes áreas para reorganizá-los</p>

      <div className="drop-zones">
        {renderDropZone('todo', '📝 A Fazer', groupedItems.todo)}
        {renderDropZone(
          'in-progress',
          '🔄 Em Progresso',
          groupedItems['in-progress']
        )}
        {renderDropZone('done', '✅ Concluído', groupedItems.done)}
      </div>

      <div className="drag-info">
        <p>
          <strong>Itens arrastáveis:</strong> {displayItems.length} |
          <strong>Arrastando:</strong> {isDragging ? 'Sim' : 'Não'}
        </p>
      </div>

      <style jsx>{`
        .drag-and-drop {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .drag-and-drop h2 {
          text-align: center;
          margin: 0 0 16px 0;
          color: #333;
        }

        .drag-and-drop > p {
          text-align: center;
          margin: 0 0 30px 0;
          color: #666;
        }

        .drop-zones {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .drop-zone {
          background: white;
          border: 2px dashed #e5e7eb;
          border-radius: 12px;
          padding: 20px;
          min-height: 200px;
          transition: all 0.2s ease;
        }

        .drop-zone.drag-over {
          border-color: #3b82f6;
          background-color: #eff6ff;
          transform: scale(1.02);
        }

        .zone-title {
          margin: 0 0 16px 0;
          color: #374151;
          font-size: 18px;
          text-align: center;
        }

        .zone-content {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .draggable-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: white;
          border: 1px solid #e5e7eb;
          border-left: 4px solid;
          border-radius: 8px;
          cursor: grab;
          transition: all 0.2s ease;
          user-select: none;
        }

        .draggable-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .draggable-item.dragging {
          opacity: 0.5;
          transform: rotate(5deg);
          cursor: grabbing;
        }

        .item-content {
          flex: 1;
        }

        .item-text {
          display: block;
          font-weight: 500;
          color: #374151;
          margin-bottom: 4px;
        }

        .item-type {
          display: block;
          font-size: 12px;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .drag-handle {
          color: #9ca3af;
          font-size: 18px;
          cursor: grab;
          padding: 4px;
        }

        .drag-handle:active {
          cursor: grabbing;
        }

        .empty-zone {
          text-align: center;
          color: #9ca3af;
          font-style: italic;
          padding: 40px 20px;
          border: 2px dashed #e5e7eb;
          border-radius: 8px;
          background: #f9fafb;
        }

        .drag-info {
          text-align: center;
          padding: 16px;
          background: #f8f9fa;
          border-radius: 8px;
          font-size: 14px;
          color: #6b7280;
        }

        .drag-info p {
          margin: 0;
        }

        @media (max-width: 768px) {
          .drop-zones {
            grid-template-columns: 1fr;
          }

          .draggable-item {
            padding: 10px 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default DragAndDrop;
