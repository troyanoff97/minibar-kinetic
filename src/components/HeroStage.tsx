import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { barSize, canSize, cutout, scenes, sources } from '../data';
import { mediaUrl } from '../lib/asset';
import { Icon } from './Icons';

const decay = (p: number) => (1 - Math.exp(-5.625 * p)) / (1 - Math.exp(-5.625));
const wrap = (index: number) => (index + scenes.length) % scenes.length;
const prepared = new Map<number, Promise<void>>();
function prepare(index: number) {
  if (!prepared.has(index)) {
    const { bar, can } = scenes[index];
    const loads = [bar, can].map(async (name, i) => {
      const im = new Image();
      im.sizes = i ? canSize : barSize;
      im.srcset = sources(name);
      im.src = cutout(name, 480);
      try {
        await im.decode();
      } catch {
        prepared.delete(index);
      }
    });
    prepared.set(
      index,
      Promise.all(loads).then(() => {}),
    );
  }
  return prepared.get(index);
}
function Objects({ index, old = false }: { index: number; old?: boolean }) {
  const s = scenes[index];
  return (
    <div className={old ? 'objects old' : 'objects current'} aria-hidden={old || undefined}>
      <div className="bar-object">
        <img
          src={cutout(s.bar, 480)}
          srcSet={sources(s.bar)}
          sizes={barSize}
          alt={s.alt}
          width="480"
          height={index === 2 ? 640 : 718}
          fetchPriority={old ? 'auto' : 'high'}
          draggable={false}
          onError={(e) => {
            const img = e.currentTarget;
            if (img.srcset) {
              img.removeAttribute('srcset');
              img.src = mediaUrl('web/' + s.bar + '-480.webp');
            }
          }}
        />
      </div>
      <div className="can-object">
        <img
          src={cutout(s.can, 480)}
          srcSet={sources(s.can)}
          sizes={canSize}
          alt={s.can === 'gravity-can' ? 'Банка Light Gravity' : 'Банка Vienna Lager'}
          width="480"
          height="720"
          draggable={false}
        />
      </div>
    </div>
  );
}

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState({ index: 0, from: -1, dir: 1, seq: 0 });
  const target = useRef(0),
    request = useRef(0);
  const [tone, setTone] = useState(0);
  const [auto, setAuto] = useState(false),
    [paused, setPaused] = useState(false),
    [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false),
    [tab, setTab] = useState(true),
    [reduce, setReduce] = useState(false);
  const touch = useRef<[number, number] | null>(null);
  async function go(index: number, dir: number, manual = true) {
    if (manual) setAuto(false);
    const next = wrap(index),
      seq = ++request.current;
    target.current = next;
    await prepare(next);
    if (seq !== request.current) return;
    setFrame((prev) => (prev.index === next ? prev : { index: next, from: prev.index, dir, seq }));
  }
  useEffect(() => {
    const el = root.current!;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(el);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => {
      setReduce(mq.matches);
      if (mq.matches) setAuto(false);
    };
    const tabChange = () => setTab(!document.hidden);
    motion();
    tabChange();
    mq.addEventListener('change', motion);
    document.addEventListener('visibilitychange', tabChange);
    const warm = window.setTimeout(() => {
      void prepare(1);
      void prepare(2);
    }, 1400);
    return () => {
      ++request.current;
      observer.disconnect();
      clearTimeout(warm);
      mq.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', tabChange);
    };
  }, []);
  useEffect(() => {
    if (!auto || paused || focused || !tab || !visible || reduce) return;
    const id = window.setTimeout(() => void go(target.current + 1, 1, false), 5500);
    return () => clearTimeout(id);
  }, [auto, paused, focused, tab, visible, reduce, frame.seq]);

  useLayoutEffect(() => {
    const stage = root.current!;
    const media = gsap.matchMedia();
    let finish = () => {};
    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        const reset = () => {
          setTone(frame.index);
          setFrame((prev) =>
            prev.seq === frame.seq && prev.from !== -1 ? { ...prev, from: -1 } : prev,
          );
        };
        if (ctx.conditions?.reduced) {
          reset();
          return;
        }
        const tl = gsap.timeline({ defaults: { ease: decay } });
        const dist = stage.querySelector('.art')!.clientHeight + 45;
        finish = () => {
          tl.progress(1);
        };
        if (!frame.seq) {
          tl.from('.word-back', { xPercent: -105, duration: 1 }, 0.23)
            .from('.word-front', { xPercent: 110, duration: 1 }, 0.3)
            .from('.current .can-object', { y: dist, x: 45, rotation: 8, duration: 0.9 }, 0.4)
            .from('.current .bar-object', { y: dist, x: -18, duration: 0.9 }, 0.43);
        } else {
          const d = frame.dir;
          tl.to(
            '.old .can-object',
            { y: -dist * d, x: -50 * d, rotation: -8 * d, duration: 0.28, ease: (p) => p ** 1.5 },
            0,
          )
            .to(
              '.old .bar-object',
              { y: -dist * d, x: 15 * d, rotation: 2 * d, duration: 0.28, ease: (p) => p ** 1.5 },
              0.015,
            )
            .from(
              '.current .can-object',
              { y: dist * d, x: 53 * d, rotation: 8 * d, duration: 0.75 },
              0.12,
            )
            .from(
              '.current .bar-object',
              { y: dist * d, x: -25 * d, rotation: -2 * d, duration: 0.75 },
              0.15,
            )
            .call(() => setTone(frame.index), [], 0.47);
        }
        tl.set('.current > div, .word-back, .word-front', { clearProps: 'transform' }).call(reset);
      },
      stage,
    );
    const orient = () => finish();
    window.addEventListener('orientationchange', orient);
    return () => {
      window.removeEventListener('orientationchange', orient);
      media.revert();
    };
  }, [frame.seq]);

  return (
    <div
      className="poster"
      ref={root}
      data-tone={tone}
      role="region"
      aria-roledescription="карусель"
      aria-label="Три сцены MINI BAR"
      tabIndex={0}
      onKeyDown={(e) => {
        if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
          e.preventDefault();
          const d = e.key === 'ArrowRight' ? 1 : -1;
          void go(target.current + d, d);
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="art"
        onTouchStart={(e) => {
          touch.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current[0],
            dy = e.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            const d = dx < 0 ? 1 : -1;
            void go(target.current + d, d);
          }
        }}
      >
        <div className="screenprint" aria-hidden="true" />
        <div className="plate-line">
          <span className="mono">СЦЕНА 0{tone + 1} / 03</span>
          <span className="cross" aria-hidden="true">
            ✛
          </span>
        </div>
        <div className="word-back" aria-hidden="true">
          МИНИ
        </div>
        {frame.from >= 0 && <Objects key={'old' + frame.from} index={frame.from} old />}
        <Objects key={frame.index} index={frame.index} />
        <div className="word-front" aria-hidden="true">
          БАР
        </div>
        <div className="brew-stamp" aria-hidden="true">
          FIRE BAT
          <br />
          <b>✷</b>
          <br />
          BREWERY
        </div>
      </div>
      <div className="scene-footer">
        <div className="scene-caption" aria-live={auto ? 'off' : 'polite'}>
          <strong>{scenes[tone].title}</strong>
          <span>{scenes[tone].line}</span>
        </div>
        <div className="arrow-set">
          <button
            type="button"
            aria-label="Предыдущая сцена"
            onClick={() => void go(target.current - 1, -1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            aria-label="Следующая сцена"
            onClick={() => void go(target.current + 1, 1)}
          >
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <div className="scene-tools">
        <div className="dots">
          {scenes.map((s, i) => (
            <button
              key={s.bar}
              aria-label={'Сцена ' + (i + 1) + '. ' + s.title}
              aria-pressed={tone === i}
              onClick={() => void go(i, i >= target.current ? 1 : -1)}
            >
              <i />
            </button>
          ))}
        </div>
        <button
          className="auto"
          disabled={reduce}
          aria-pressed={auto}
          onClick={() => setAuto(!auto)}
        >
          <Icon name={auto ? 'pause' : 'play'} size={13} />
          {auto ? 'Остановить показ' : 'Автопоказ'}
        </button>
      </div>
    </div>
  );
}
