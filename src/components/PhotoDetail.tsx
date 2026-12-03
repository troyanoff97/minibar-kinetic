import { useState } from 'react';
import { photoProps, scenes } from '../data';

export function PhotoDetail({ index, open }: { index: number; open: boolean }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const visible = open && ready && !failed;
  const photo = photoProps(index);
  return (
    <>
      <div
        className={'photo-spread' + (visible ? ' is-open' : '')}
        id="photo-spread"
        aria-hidden={!visible}
      >
        {(open || ready) && (
          <>
            <figure>
              <img
                {...photo}
                sizes="(max-width:760px) 80vw, 640px"
                alt={scenes[index].alt}
                onLoad={() => {
                  setReady(true);
                  setFailed(false);
                }}
                onError={() => setFailed(true)}
              />
              <figcaption>Общий вид</figcaption>
            </figure>
            <figure className="photo-detail">
              <img
                {...photo}
                sizes="(max-width:760px) 80vw, 640px"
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
