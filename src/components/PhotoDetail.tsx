import { useCallback, useEffect, useRef, useState } from 'react';
import { photoProps, scenes } from '../data';
import { mediaUrl } from '../lib/asset';

export function PhotoDetail({ index, open }: { index: number; open: boolean }) {
  const spread = useRef<HTMLDivElement>(null);
  const [source, setSource] = useState({ src: '', alternate: '' });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const { src: full, width, height } = photoProps(index);
  const small = mediaUrl('web/' + scenes[index].bar + '-480.webp');

  useEffect(() => {
    if (!open || ready) return;
    // The detail enlarges one half of the spread to approximately its full width.
    const pixels = spread.current!.clientWidth * window.devicePixelRatio;
    setSource(pixels > 480 ? { src: full, alternate: small } : { src: small, alternate: full });
    setFailed(false);
  }, [open, ready, full, small]);

  const recover = useCallback(() => {
    if (source.alternate) setSource({ src: source.alternate, alternate: '' });
    else setFailed(true);
  }, [source.alternate]);

  useEffect(() => {
    if (!open || !source.src || ready || failed) return;
    const timer = window.setTimeout(recover, 6000);
    return () => window.clearTimeout(timer);
  }, [open, ready, failed, source.src, recover]);

  const visible = open && ready && !failed;
  return (
    <>
      <div
        ref={spread}
        className={'photo-spread' + (visible ? ' is-open' : '')}
        id="photo-spread"
        aria-hidden={!visible}
      >
        {source.src && (open || ready) && (
          <>
            <figure>
              <img
                src={source.src}
                width={width}
                height={height}
                alt={scenes[index].alt}
                onLoad={() => {
                  setReady(true);
                  setFailed(false);
                }}
                onError={recover}
              />
              <figcaption>Общий вид</figcaption>
            </figure>
            <figure className="photo-detail">
              <img
                src={source.src}
                width={width}
                height={height}
                alt="Деревянная столешница, рейки и вывеска MINI BAR крупным планом"
              />
              <figcaption>Деталь стойки</figcaption>
            </figure>
          </>
        )}
      </div>
      {open && !visible && (
        <span className="photo-status" role="status">
          {failed ? 'Фото не загрузилось' : 'Открываем фото…'}
        </span>
      )}
    </>
  );
}
