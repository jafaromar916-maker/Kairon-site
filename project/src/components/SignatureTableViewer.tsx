import { useCallback, useRef, useState } from 'react';
import { AlertTriangle, RotateCw, Loader2 } from 'lucide-react';

const MODEL_VIEWER_SCRIPT =
  'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';

type ViewerState = 'loading' | 'ready' | 'error';

interface SignatureTableViewerProps {
  glbUrl: string;
  posterUrl?: string;
  alt: string;
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${src}"]`,
    );
    if (existing?.dataset.loaded === 'true') {
      resolve();
      return;
    }
    const script = existing ?? document.createElement('script');
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      resolve();
    });
    script.addEventListener('error', () => reject(new Error('load-failed')));
    if (!existing) {
      script.src = src;
      document.head.appendChild(script);
    }
  });
}

export default function SignatureTableViewer({
  glbUrl,
  posterUrl,
  alt,
}: SignatureTableViewerProps) {
  const [state, setState] = useState<ViewerState>('loading');
  const [attempt, setAttempt] = useState(0);
  const viewerRef = useRef<HTMLElement | null>(null);

  const handleRetry = useCallback(() => {
    setState('loading');
    setAttempt((n) => n + 1);
  }, []);

  const handleLoad = useCallback(() => setState('ready'), []);
  const handleError = useCallback(() => setState('error'), []);

  if (state === 'error') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-stone-100 px-6 py-16 text-center">
        <AlertTriangle className="h-8 w-8 text-stone-400" strokeWidth={1.5} />
        <div>
          <p className="font-medium text-stone-800">3D model yüklenemedi</p>
          <p className="mt-1 text-sm text-stone-500">
            Lütfen tekrar deneyin.
          </p>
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
    );
  }

  return (
    <div className="relative h-full w-full bg-stone-100">
      {state === 'loading' && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
          {posterUrl && (
            <img
              src={posterUrl}
              alt={alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-white/40" />
          <div className="relative z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm text-stone-600 shadow-sm">
            <Loader2 className="h-4 w-4 animate-spin" />
            3D model yükleniyor…
          </div>
        </div>
      )}
      <model-viewer
        key={attempt}
        ref={(el) => {
          viewerRef.current = el;
          if (el && !el.dataset.bound) {
            el.dataset.bound = 'true';
            el.addEventListener('load', handleLoad);
            el.addEventListener('error', handleError);
          }
        }}
        src={glbUrl}
        poster={posterUrl}
        alt={alt}
        camera-controls
        auto-rotate
        ar
        shadow-intensity="1"
        exposure="1"
        loading="eager"
        className="h-full w-full"
      />
      <noscript>{MODEL_VIEWER_SCRIPT}</noscript>
    </div>
  );
}
