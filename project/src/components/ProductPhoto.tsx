import { useCallback, useState } from 'react';
import { AlertTriangle, Loader2, RotateCw } from 'lucide-react';

type PhotoState = 'loading' | 'ready' | 'error';

interface ProductPhotoProps {
  src: string;
  alt: string;
}

export default function ProductPhoto({ src, alt }: ProductPhotoProps) {
  const [state, setState] = useState<PhotoState>('loading');
  const [attempt, setAttempt] = useState(0);

  const handleRetry = useCallback(() => {
    setState('loading');
    setAttempt((n) => n + 1);
  }, []);

  const handleLoad = useCallback(() => setState('ready'), []);
  const handleError = useCallback(() => setState('error'), []);

  return (
    <div className="relative h-full w-full bg-stone-100">
      {state === 'loading' && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm text-stone-600 shadow-sm">
            <Loader2 className="h-4 w-4 animate-spin" />
            Fotoğraf yükleniyor…
          </div>
        </div>
      )}
      {state === 'error' ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <AlertTriangle className="h-8 w-8 text-stone-400" strokeWidth={1.5} />
          <div>
            <p className="font-medium text-stone-800">Fotoğraf yüklenemedi</p>
            <p className="mt-1 text-sm text-stone-500">Lütfen tekrar deneyin.</p>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-700"
          >
            <RotateCw className="h-4 w-4" />
            Tekrar Dene
          </button>
        </div>
      ) : (
        <img
          key={attempt}
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
