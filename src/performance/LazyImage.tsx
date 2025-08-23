import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  placeholder?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  onLoad?: () => void;
  onError?: () => void;
  threshold?: number;
  fallback?: string;
}

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YWI5YiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkxvYWRpbmcuLi48L3RleHQ+PC9zdmc+',
  width,
  height,
  className = '',
  onLoad,
  onError,
  threshold = 0.1,
  fallback = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmVmMmYyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2RjMjYyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkVycm9yPC90ZXh0Pjwvc3ZnPg==',
}) => {
  const [imageSrc, setImageSrc] = useState<string>(placeholder);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Verifica se a imagem está na viewport
  const checkIfInView = useCallback(() => {
    if (!imgRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold }
    );

    observer.observe(imgRef.current);
    observerRef.current = observer;

    return () => observer.disconnect();
  }, [threshold]);

  // Carrega a imagem quando estiver na viewport
  useEffect(() => {
    if (isInView && !isLoaded && !hasError) {
      const img = new Image();

      img.onload = () => {
        setImageSrc(src);
        setIsLoaded(true);
        onLoad?.();
      };

      img.onerror = () => {
        setImageSrc(fallback);
        setHasError(true);
        onError?.();
      };

      img.src = src;
    }
  }, [isInView, src, isLoaded, hasError, onLoad, onError, fallback]);

  // Configura o observer quando o componente monta
  useEffect(() => {
    checkIfInView();

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [checkIfInView]);

  // Estilos inline para otimização
  const imageStyles = useMemo(
    () => ({
      width: width || 'auto',
      height: height || 'auto',
      objectFit: 'cover' as const,
      transition: 'opacity 0.3s ease-in-out',
      opacity: isLoaded ? 1 : 0.6,
    }),
    [width, height, isLoaded]
  );

  // Classes CSS condicionais
  const imageClasses = useMemo(() => {
    const baseClasses = ['lazy-image'];
    if (className) baseClasses.push(className);
    if (isLoaded) baseClasses.push('loaded');
    if (hasError) baseClasses.push('error');
    return baseClasses.join(' ');
  }, [className, isLoaded, hasError]);

  return (
    <div className="lazy-image-container">
      <img
        ref={imgRef}
        src={imageSrc}
        alt={alt}
        className={imageClasses}
        style={imageStyles}
        loading="lazy"
      />

      {/* Overlay de loading */}
      {!isLoaded && !hasError && (
        <div className="loading-overlay">
          <div className="loading-spinner" />
          <span>Carregando...</span>
        </div>
      )}

      {/* Overlay de erro */}
      {hasError && (
        <div className="error-overlay">
          <span>Erro ao carregar imagem</span>
        </div>
      )}

      <style jsx>{`
        .lazy-image-container {
          position: relative;
          display: inline-block;
          overflow: hidden;
          border-radius: 8px;
        }

        .lazy-image {
          display: block;
          max-width: 100%;
          height: auto;
        }

        .lazy-image.loaded {
          opacity: 1;
        }

        .lazy-image.error {
          opacity: 0.8;
        }

        .loading-overlay,
        .error-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          font-size: 14px;
          font-weight: 500;
        }

        .loading-spinner {
          width: 24px;
          height: 24px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 8px;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .error-overlay {
          background: rgba(220, 38, 38, 0.9);
        }

        .error-overlay span {
          text-align: center;
          padding: 0 16px;
        }
      `}</style>
    </div>
  );
};

export default LazyImage;
