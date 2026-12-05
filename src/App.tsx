import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  packages,
  type BarPackage,
  birthdayPrice,
  money,
  beers,
  scenes,
  photoProps,
  cutout,
  sources,
  promotion,
  questions,
} from './data';
import { mediaUrl } from './lib/asset';
import { Icon, Logo, Spark } from './components/Icons';
import { VolumeGlass } from './components/VolumeGlass';
import { HeroStage } from './components/HeroStage';
import { Inquiry } from './components/Inquiry';
import { developerCredit, whatsAppUrl } from './config/business';

const nav = [
  ['packages', 'Пакеты и акции'],
  ['beer', 'Пиво'],
  ['atmosphere', 'Атмосфера'],
  ['faq', 'Вопросы'],
];
function PackagePrice({ pkg }: { pkg: BarPackage }) {
  return (
    <div className="promo-price">
      <s>
        <span className="visually-hidden">Цена без акции </span>
        {money(pkg.regularPrice)}
      </s>
      <span className="visually-hidden">Цена по акции </span>
      <strong>{money(pkg.price)}</strong>
    </div>
  );
}

function Header({ quickChat }: { quickChat?: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header id="top">
      <div className="wrap head">
        <Logo />
        <nav aria-label="Основная навигация">
          {nav.map(([id, t]) => (
            <a key={id} href={'#' + id}>
              {t}
            </a>
          ))}
        </nav>
        {quickChat ? (
          <a className="head-cta" href={quickChat} target="_blank" rel="noreferrer">
            В WhatsApp <Icon name="up" size={16} />
          </a>
        ) : (
          <a className="head-cta" href="#inquiry">Заказать бар</a>
        )}
        <button
          ref={trigger}
          className="menu-button"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      {open && (
        <nav
          className="mobile-nav"
          id="mobile-nav"
          aria-label="Мобильная навигация"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              trigger.current?.focus();
            }
          }}
        >
          {nav.map(([id, t]) => (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}>
              {t}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
function Gallery() {
  const [joke, setJoke] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function show() {
    setJoke(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setJoke(false), 2400);
  }
  return (
    <section id="atmosphere" className="wrap band">
      <span className="kicker">
        <Spark /> Атмосфера
      </span>
      <div className="section-head">
        <h2>
          У этого бара
          <br />
          <em>есть характер.</em>
        </h2>
        <p>
          Тёплый свет, деревянная столешница и свой круг людей. Вот как MINI BAR выглядит в кадре.
        </p>
      </div>
      <div className="gallery">
        {scenes.map((s, i) => (
          <figure key={s.bar} className="reveal">
            <img
              loading="lazy"
              {...photoProps(i)}
              sizes={
                i === 0
                  ? '(max-width:760px) 95vw, (max-width:1467px) 30vw, 425px'
                  : '(max-width:760px) 47vw, (max-width:1467px) 30vw, 425px'
              }
              alt={s.alt}
            />
            <figcaption>
              <span>0{i + 1} / 03</span> {s.title}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="humor">
        <img
          loading="lazy"
          src={mediaUrl('crops/service-diplomacy.webp')}
          width="96"
          height="56"
          alt=""
        />
        <div className="folklore">
          <span className="kicker">Из барного фольклора</span>
          <p>
            У стойки найдутся пивной дипломат, кризисный менеджер по пустым кегам и специалист по
            поднятию бокалов. А утром — тот, кто скажет: «Я пережил эту вечеринку».
          </p>
        </div>
        <div className="joke-slot">
          <button className="text-link" onClick={show}>
            Показать характер <Icon name="up" size={17} />
          </button>
          <div role="status">
            {joke && (
              <div className="joke">
                <img
                  src={cutout('bar-playful', 480)}
                  width="58"
                  height="68"
                  alt="Бармен с рок-жестом"
                />
                <b>«Ну всё, последняя!»</b>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
function FAQ() {
  const [active, setActive] = useState(-1);
  const reduced = useReducedMotion();
  return (
    <section className="faq wrap band" id="faq">
      <div>
        <span className="kicker">
          <Spark /> Перед встречей
        </span>
        <h2>
          Есть <br />
          <em>вопросы?</em>
        </h2>
      </div>
      <div className="faq-list">
        {questions.map(([q, a], i) => (
          <div className="faq-item" key={q}>
            <h3>
              <button
                aria-expanded={active === i}
                aria-controls={'answer-' + i}
                onClick={() => setActive(active === i ? -1 : i)}
              >
                {q}
                <Icon name={active === i ? 'minus' : 'plus'} size={18} />
              </button>
            </h3>
            <motion.div
              id={'answer-' + i}
              aria-hidden={active !== i}
              initial={false}
              animate={{ height: active === i ? 'auto' : 0, opacity: active === i ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
            >
              <p>{a}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default function App() {
  const [pkg, choose] = useState(packages[0].id);
  const selected = packages.find((p) => p.id === pkg) ?? packages[0];
  const [birthday, setBirthday] = useState(false),
    [mobileCTA, setMobileCTA] = useState(false);
  const quickChat = whatsAppUrl(
    `Здравствуйте! Хочу заказать MINI BAR в Алматы. Интересует пакет ${selected.name} за ${money(selected.price)}.` +
      (birthday ? ' Можно ли получить скидку ко дню рождения?' : ' Подскажите условия выезда.'),
  );
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      for (const parent of document.querySelectorAll('.tickets,.beer-grid,.gallery')) {
        gsap.from(parent.querySelectorAll('.reveal'), {
          y: 20,
          opacity: 0.65,
          duration: 0.55,
          stagger: 0.09,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: parent, start: 'top 95%', once: true },
        });
      }
    });
    const hero = document.getElementById('hero')!,
      form = document.getElementById('inquiry')!;
    const update = () =>
      setMobileCTA(
        hero.getBoundingClientRect().bottom <= 0 &&
          form.getBoundingClientRect().top > window.innerHeight,
      );
    const io = new IntersectionObserver(update, { threshold: [0, 0.01, 1] });
    io.observe(hero);
    io.observe(form);
    update();
    return () => {
      io.disconnect();
      mm.revert();
    };
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        К содержанию
      </a>
      <Header quickChat={quickChat} />
      <main id="main">
        <section className="hero wrap" id="hero">
          <div className="hero-title">
            <span className="kicker saving">
              <Spark /> Выгода {money(selected.regularPrice - selected.price)} на аренде
            </span>
            <h1>
              Выездной <br />
              <span>мини-бар</span> <br />
              <em>в Алматы</em>
            </h1>
          </div>
          <div className="hero-details">
            <p className="slogan">Маленький бар. Большой повод.</p>
            <p className="intro-copy">
              Привезём стойку и разливное пиво Fire Bat на ваш праздник.
            </p>
            <div className="hero-offer">
              <div role="group" aria-label="Выбор пакета" className="switch">
                {packages.map((p) => (
                  <button key={p.id} aria-pressed={pkg === p.id} onClick={() => choose(p.id)}>
                    {p.name}
                  </button>
                ))}
              </div>
              <div className="volume-price">
                <VolumeGlass litres={selected.beerLitres} />
                <div className="hero-price" aria-live="polite" aria-atomic="true">
                  <PackagePrice pkg={selected} />
                  <span>
                    {selected.beerLitres} л <b>·</b> {selected.hours} часа
                  </span>
                </div>
              </div>
            </div>
            <div className="hero-actions">
              <a href="#inquiry" className="btn red">
                Заказать бар <Icon name="down" size={17} />
              </a>
              <a href="#packages" className="text-link">
                Пакеты и акции <Icon name="down" size={15} />
              </a>
            </div>
          </div>
          <HeroStage />
        </section>
        <div className="occasions">
          <div className="wrap">
            {['Дни рождения', 'Корпоративы', 'Свадьбы', 'Встречи друзей'].map((t) => (
              <span key={t}>
                <Spark />
                {t}
              </span>
            ))}
          </div>
        </div>
        <section id="packages" className="wrap band">
          <span className="kicker">
            <Spark /> Пакеты аренды
          </span>
          <div className="section-head">
            <h2>
              Два пакета <em>по акции.</em>
            </h2>
            <p>
              В HARD на {packages[1].beerLitres - packages[0].beerLitres} литров больше пива
              и на час больше времени для тостов. Разница с LIGHT —{' '}
              {money(packages[1].price - packages[0].price)}.
            </p>
          </div>
          <div className="tickets">
            {packages.map((p) => (
              <article className={'ticket reveal ' + (pkg === p.id ? 'chosen' : '')} key={p.id}>
                <div className="ticket-top">
                  <span className="mono saving">Выгода {money(p.regularPrice - p.price)}</span>
                  <motion.button
                    type="button"
                    className="ticket-state"
                    whileTap={{ scale: 0.98 }}
                    aria-label={'Выбрать пакет ' + p.name}
                    aria-pressed={pkg === p.id}
                    onClick={() => choose(p.id)}
                  >
                    <Icon name={pkg === p.id ? 'check' : 'plus'} size={15} />
                    {pkg === p.id ? 'Выбран' : 'Выбрать'}
                  </motion.button>
                </div>
                <div className="ticket-middle">
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                  </div>
                  <img
                    src={mediaUrl('crops/package-' + p.id + '-illustration.webp')}
                    width="560"
                    height="408"
                    alt=""
                    loading="lazy"
                  />
                </div>
                <div className="ticket-facts">
                  <span>
                    <VolumeGlass litres={p.beerLitres} /> {p.beerLitres} литров
                  </span>
                  <span>
                    <Icon name="clock" /> {p.hours} часа
                  </span>
                </div>
                <div className="ticket-bottom">
                  <PackagePrice pkg={p} />
                  <a className="pick" href="#inquiry" onClick={() => choose(p.id)}>
                    Заказать {p.name} <Icon name="down" size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="package-note">
            <p>Доставку, состав команды и условия площадки согласуем перед заказом.</p>
          </div>
          <aside className="birthday">
            <strong className="discount">−{promotion.discountPercent}%</strong>
            <div>
              <h3>Подарок ко дню рождения</h3>
              <p>
                Отмечаете в день рождения или в пределах {promotion.daysBefore} дней до
                и {promotion.daysAfter} дней после? Попросите дополнительную скидку.
                Условия подтвердим в переписке.
              </p>
              <div className="birthday-prices">
                {packages.map((p) => (
                  <b key={p.id}>{p.name} · {money(birthdayPrice(p))}</b>
                ))}
              </div>
            </div>
            <a href="#inquiry" className="outline" onClick={() => setBirthday(true)}>
              Уточнить скидку <Icon name="up" size={16} />
            </a>
          </aside>
        </section>
        <section className="beer band" id="beer">
          <div className="wrap">
            <span className="kicker">
              <Spark /> Пиво на розлив
            </span>
            <div className="section-head">
              <h2>
                На кране — <em>Fire Bat.</em>
              </h2>
              <p>
                Два сорта от локальной пивоварни Fire Bat Brewery из Алматы. Наличие на вашу дату
                уточним при согласовании.
              </p>
            </div>
            <div className="beer-grid">
              {beers.map((b, i) => {
                const can = i ? 'vienna-can' : 'gravity-can';
                const val = (v: number) => v.toFixed(1).replace('.', ',');
                return (
                  <article key={b.id} className="beer-item reveal">
                    <div className="beer-art">
                      <img
                        src={cutout(can, 480)}
                        srcSet={sources(can)}
                        sizes="(max-width:760px) 116px, 160px"
                        loading="lazy"
                        alt={'Банка ' + b.name}
                        width="480"
                        height="720"
                      />
                    </div>
                    <div>
                      <span className="mono">{b.style}</span>
                      <h3>{b.name}</h3>
                      <p>{b.description}</p>
                      <dl>
                        {[
                          ['Алк.', val(b.abvPercent) + '%'],
                          ['IBU', b.ibu],
                          ['ЭНС', val(b.originalExtractPercent) + '%'],
                        ].map(([key, v]) => (
                          <div key={key}>
                            <dt>{key}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                );
              })}
            </div>
            <figure className="pour-film">
              <figcaption>
                <h3>От крана до бокала</h3>
                <p>Бармен наполняет бокал и закрывает кран, когда поднимается пена.</p>
                <small>
                  15 секунд · Без звука<br />
                  Иллюстрация розлива ·{' '}
                  <a href="https://mixkit.co/free-stock-video/bartender-serving-beer-from-a-tap-in-a-glass-in-8710/">
                    Mixkit
                  </a>
                </small>
              </figcaption>
              <video
                controls
                playsInline
                muted
                preload="none"
                width="960"
                height="540"
                poster={mediaUrl('video/tap-pour.webp')}
                src={mediaUrl('video/tap-pour.mp4')}
                aria-label="Бармен наливает пиво из крана в бокал"
              />
            </figure>
          </div>
        </section>
        <Gallery />
        <section className="steps band">
          <div className="wrap">
            <span className="kicker">
              <Spark /> Аренда мини-бара в Алматы
            </span>
            <h2>
              От идеи <em>до вечера.</em>
            </h2>
            <div className="steps-grid">
              {[
                [
                  'Расскажите о вечере',
                  'День рождения, корпоратив, свадьба или встреча друзей? Укажите дату, район и сколько человек соберётся у стойки.',
                ],
                [
                  'Выберите формат',
                  'Сравните объём и время LIGHT и HARD. Добавьте пожелания к сорту пива и уточните скидку, если готовите день рождения.',
                ],
                [
                  'Согласуйте детали',
                  'Подготовьте сообщение с деталями вечера. В переписке команда уточнит площадку, условия выезда и подтвердит дату.',
                ],
              ].map(([t, d], i) => (
                <div key={t}>
                  <span className="step-number">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <FAQ />
        <Inquiry
          quickChat={quickChat}
          selected={selected}
          choose={choose}
          birthday={birthday}
          setBirthday={setBirthday}
        />
      </main>
      <footer>
        <div className="wrap foot">
          <div>
            <Logo />
            <p>Выездной бар · Алматы</p>
          </div>
          <div>
            <span>{developerCredit.label}</span>
            <b>{developerCredit.name}</b>
            <a href={'mailto:' + developerCredit.email}>{developerCredit.email}</a>
            <a href={'tel:' + developerCredit.phone}>+7 705 583 74 74</a>
          </div>
          <a className="text-link" href="#top">
            Наверх ↑
          </a>
        </div>
      </footer>
      {mobileCTA && (
        <div className="mobile-cta">
          <div>
            <small>
              {selected.name} · {selected.beerLitres} л · {selected.hours} ч
            </small>
            <b>{money(selected.price)}</b>
          </div>
          <a className="btn red" href="#inquiry">
            Заказать бар <Icon name="down" size={15} />
          </a>
        </div>
      )}
    </MotionConfig>
  );
}
