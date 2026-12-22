import React, { useEffect, useRef, useState } from 'react';

// 「つくったもの」の地球。/assets/atlas/ に置いた同一オリジンの静的ファイルを iframe で表示する。
// 本体は mgc-atlas-public リポジトリで作り、ビルド結果だけを public/assets/atlas/ に入れる。
const SRC = '/assets/atlas/index.html';

type Props = { lang: 'ja' | 'en'; hero?: boolean; title: string; className?: string; onOpen?: () => void };

export const AtlasFrame: React.FC<Props> = ({ lang, hero = false, title, className = '', onOpen }) => {
  const ref = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string>();
  const [ready, setReady] = useState(false);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  // メニューから開いたとき、押したリンクに残るフォーカスを外して、サブメニューが地球に重ならないようにする
  useEffect(() => { if (!hero) (document.activeElement as HTMLElement | null)?.blur(); }, [hero]);

  // 本文の表示を遅らせないよう、ページの読み込みが落ち着いてから読み込む
  useEffect(() => {
    const url = `${SRC}?l=${lang}${hero ? '&hero=1' : ''}`;
    if (!hero) { setSrc(url); return; }
    // 画面幅で2か所を出し分けているため、いま見えているほうだけを読み込む
    const start = () => { if (ref.current?.offsetParent) setSrc(url); };
    const mq = window.matchMedia('(min-width: 1024px)');
    mq.addEventListener('change', start);
    const idle = 'requestIdleCallback' in window;
    const id = idle ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 800);
    return () => {
      mq.removeEventListener('change', start);
      if (idle) window.cancelIdleCallback(id); else window.clearTimeout(id);
    };
  }, [lang, hero]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== ref.current?.contentWindow) return;
      if (e.data?.mgcAtlas === 'ready') setReady(true);
      if (e.data?.mgcAtlas === 'open') onOpenRef.current?.();
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      tabIndex={hero ? -1 : 0}
      className={`block w-full h-full border-0 bg-transparent transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
};
