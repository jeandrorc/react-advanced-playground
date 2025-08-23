import React, { useState, useCallback, useRef, useMemo } from 'react';

interface UploadedFile {
  id: string;
  file: File;
  progress: number;
  status: 'uploading' | 'completed' | 'error';
  error?: string;
  preview?: string;
}

interface FileUploadProps {
  maxFiles?: number;
  maxFileSize?: number; // em MB
  allowedTypes?: string[];
  onUpload?: (files: File[]) => void;
  onFileComplete?: (file: UploadedFile) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({
  maxFiles = 10,
  maxFileSize = 10, // 10MB
  allowedTypes = ['image/*', 'application/pdf', 'text/*'],
  onUpload,
  onFileComplete,
}) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  // Valida um arquivo
  const validateFile = useCallback(
    (file: File): string | null => {
      // Verifica tamanho
      if (file.size > maxFileSize * 1024 * 1024) {
        return `Arquivo muito grande. Tamanho máximo: ${maxFileSize}MB`;
      }

      // Verifica tipo
      const isValidType = allowedTypes.some(type => {
        if (type.endsWith('/*')) {
          const baseType = type.split('/')[0];
          return file.type.startsWith(baseType);
        }
        return file.type === type;
      });

      if (!isValidType) {
        return `Tipo de arquivo não permitido. Tipos aceitos: ${allowedTypes.join(', ')}`;
      }

      return null;
    },
    [maxFileSize, allowedTypes]
  );

  // Gera preview para imagens
  const generatePreview = useCallback((file: File): Promise<string> => {
    return new Promise(resolve => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      } else {
        resolve('');
      }
    });
  }, []);

  // Adiciona arquivos
  const addFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files);
      const validFiles = fileArray.filter(file => !validateFile(file));
      const invalidFiles = fileArray.filter(file => validateFile(file));

      // Mostra erros para arquivos inválidos
      invalidFiles.forEach(file => {
        const error = validateFile(file);
        if (error) {
          console.error(`Erro no arquivo ${file.name}:`, error);
        }
      });

      // Limita número de arquivos
      const remainingSlots = maxFiles - uploadedFiles.length;
      const filesToAdd = validFiles.slice(0, remainingSlots);

      if (filesToAdd.length === 0) return;

      // Cria objetos de arquivo
      const newUploadedFiles: UploadedFile[] = await Promise.all(
        filesToAdd.map(async file => {
          const preview = await generatePreview(file);
          return {
            id: Date.now().toString() + Math.random(),
            file,
            progress: 0,
            status: 'uploading' as const,
            preview,
          };
        })
      );

      setUploadedFiles(prev => [...prev, ...newUploadedFiles]);

      // Simula upload para cada arquivo
      newUploadedFiles.forEach(uploadedFile => {
        simulateUpload(uploadedFile);
      });

      onUpload?.(filesToAdd);
    },
    [maxFiles, uploadedFiles.length, validateFile, generatePreview, onUpload]
  );

  // Simula upload com progress bar
  const simulateUpload = useCallback(
    (uploadedFile: UploadedFile) => {
      const interval = setInterval(() => {
        setUploadedFiles(prev =>
          prev.map(file => {
            if (file.id === uploadedFile.id) {
              const newProgress = Math.min(
                file.progress + Math.random() * 20,
                100
              );

              if (newProgress >= 100) {
                clearInterval(interval);
                const completedFile = {
                  ...file,
                  progress: 100,
                  status: 'completed' as const,
                };
                onFileComplete?.(completedFile);
                return completedFile;
              }

              return { ...file, progress: newProgress };
            }
            return file;
          })
        );
      }, 200);
    },
    [onFileComplete]
  );

  // Handlers de drag & drop
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(prev => prev + 1);
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragCounter(prev => prev - 1);
      if (dragCounter <= 1) {
        setIsDragOver(false);
      }
    },
    [dragCounter]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);
      setDragCounter(0);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        addFiles(files);
      }
    },
    [addFiles]
  );

  // Handler de clique no input
  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files) {
        addFiles(files);
        // Reset do input para permitir selecionar o mesmo arquivo novamente
        e.target.value = '';
      }
    },
    [addFiles]
  );

  // Remove um arquivo
  const removeFile = useCallback((id: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== id));
  }, []);

  // Limpa todos os arquivos
  const clearAll = useCallback(() => {
    setUploadedFiles([]);
  }, []);

  // Calcula estatísticas
  const stats = useMemo(() => {
    const total = uploadedFiles.length;
    const completed = uploadedFiles.filter(
      f => f.status === 'completed'
    ).length;
    const uploading = uploadedFiles.filter(
      f => f.status === 'uploading'
    ).length;
    const errors = uploadedFiles.filter(f => f.status === 'error').length;

    return { total, completed, uploading, errors };
  }, [uploadedFiles]);

  // Renderiza um arquivo
  const renderFile = useCallback(
    (uploadedFile: UploadedFile) => (
      <div key={uploadedFile.id} className="file-item">
        <div className="file-preview">
          {uploadedFile.preview ? (
            <img src={uploadedFile.preview} alt={uploadedFile.file.name} />
          ) : (
            <div className="file-icon">
              {uploadedFile.file.type.startsWith('image/')
                ? '🖼️'
                : uploadedFile.file.type.startsWith('application/pdf')
                  ? '📄'
                  : uploadedFile.file.type.startsWith('text/')
                    ? '📝'
                    : '📁'}
            </div>
          )}
        </div>

        <div className="file-info">
          <div className="file-name">{uploadedFile.file.name}</div>
          <div className="file-size">
            {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
          </div>
          <div className="file-status">
            {uploadedFile.status === 'uploading' && 'Enviando...'}
            {uploadedFile.status === 'completed' && 'Concluído'}
            {uploadedFile.status === 'error' && uploadedFile.error}
          </div>
        </div>

        <div className="file-actions">
          {uploadedFile.status === 'uploading' && (
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${uploadedFile.progress}%` }}
              />
            </div>
          )}

          <button
            className="remove-button"
            onClick={() => removeFile(uploadedFile.id)}
            aria-label="Remover arquivo"
          >
            ×
          </button>
        </div>

        <style jsx>{`
          .file-item {
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 16px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            background: white;
            transition: all 0.2s ease;
          }

          .file-item:hover {
            border-color: #3b82f6;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .file-preview {
            width: 60px;
            height: 60px;
            flex-shrink: 0;
            border-radius: 8px;
            overflow: hidden;
            background: #f3f4f6;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .file-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .file-icon {
            font-size: 24px;
          }

          .file-info {
            flex: 1;
            min-width: 0;
          }

          .file-name {
            font-weight: 500;
            color: #374151;
            margin-bottom: 4px;
            word-break: break-word;
          }

          .file-size {
            font-size: 12px;
            color: #6b7280;
            margin-bottom: 4px;
          }

          .file-status {
            font-size: 12px;
            color: #6b7280;
          }

          .file-actions {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
          }

          .progress-bar {
            width: 100px;
            height: 6px;
            background: #e5e7eb;
            border-radius: 3px;
            overflow: hidden;
          }

          .progress-fill {
            height: 100%;
            background: #3b82f6;
            transition: width 0.3s ease;
          }

          .remove-button {
            background: none;
            border: none;
            font-size: 20px;
            color: #ef4444;
            cursor: pointer;
            padding: 4px;
            border-radius: 4px;
            transition: all 0.2s ease;
          }

          .remove-button:hover {
            background: #fef2f2;
          }
        `}</style>
      </div>
    ),
    [removeFile]
  );

  return (
    <div className="file-upload">
      <h2>Upload de Arquivos</h2>

      {/* Estatísticas */}
      <div className="upload-stats">
        <div className="stat">
          <span className="stat-number">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat">
          <span className="stat-number">{stats.completed}</span>
          <span className="stat-label">Concluídos</span>
        </div>
        <div className="stat">
          <span className="stat-number">{stats.uploading}</span>
          <span className="stat-label">Enviando</span>
        </div>
        <div className="stat">
          <span className="stat-number">{stats.errors}</span>
          <span className="stat-label">Erros</span>
        </div>
      </div>

      {/* Zona de drop */}
      <div
        ref={dropZoneRef}
        className={`drop-zone ${isDragOver ? 'drag-over' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <div className="drop-content">
          <div className="drop-icon">📁</div>
          <h3>Arraste arquivos aqui ou clique para selecionar</h3>
          <p>Tipos aceitos: {allowedTypes.join(', ')}</p>
          <p>Tamanho máximo: {maxFileSize}MB por arquivo</p>
          <button
            type="button"
            className="select-files-button"
            onClick={() => fileInputRef.current?.click()}
          >
            Selecionar Arquivos
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={allowedTypes.join(',')}
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />
      </div>

      {/* Lista de arquivos */}
      {uploadedFiles.length > 0 && (
        <div className="files-section">
          <div className="files-header">
            <h3>Arquivos ({uploadedFiles.length})</h3>
            <button
              type="button"
              className="clear-all-button"
              onClick={clearAll}
            >
              Limpar Todos
            </button>
          </div>

          <div className="files-list">{uploadedFiles.map(renderFile)}</div>
        </div>
      )}

      <style jsx>{`
        .file-upload {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .file-upload h2 {
          text-align: center;
          margin: 0 0 24px 0;
          color: #333;
        }

        .upload-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }

        .stat {
          text-align: center;
          padding: 16px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
        }

        .stat-number {
          display: block;
          font-size: 24px;
          font-weight: 600;
          color: #3b82f6;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 12px;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .drop-zone {
          border: 2px dashed #e5e7eb;
          border-radius: 12px;
          padding: 40px 20px;
          text-align: center;
          background: #f9fafb;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .drop-zone:hover {
          border-color: #3b82f6;
          background: #eff6ff;
        }

        .drop-zone.drag-over {
          border-color: #3b82f6;
          background: #eff6ff;
          transform: scale(1.02);
        }

        .drop-content {
          pointer-events: none;
        }

        .drop-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }

        .drop-content h3 {
          margin: 0 0 12px 0;
          color: #374151;
          font-size: 18px;
        }

        .drop-content p {
          margin: 0 0 8px 0;
          color: #6b7280;
          font-size: 14px;
        }

        .select-files-button {
          margin-top: 16px;
          padding: 12px 24px;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          pointer-events: auto;
        }

        .select-files-button:hover {
          background: #2563eb;
          transform: translateY(-1px);
        }

        .files-section {
          margin-top: 24px;
        }

        .files-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .files-header h3 {
          margin: 0;
          color: #374151;
        }

        .clear-all-button {
          padding: 8px 16px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .clear-all-button:hover {
          background: #dc2626;
        }

        .files-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        @media (max-width: 640px) {
          .upload-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .drop-zone {
            padding: 24px 16px;
          }

          .drop-content h3 {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default FileUpload;
