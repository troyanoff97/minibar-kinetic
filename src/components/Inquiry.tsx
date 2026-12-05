import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { packages, money, birthdayPrice, promotion, type BarPackage } from '../data';
import { businessContacts } from '../config/business';
import { Icon, Spark } from './Icons';

export function Inquiry({
  selected,
  choose,
  birthday,
  setBirthday,
}: {
  selected: BarPackage;
  choose: (id: string) => void;
  birthday: boolean;
  setBirthday: (val: boolean) => void;
}) {
  const [message, setMessage] = useState(''),
    [feedback, setFeedback] = useState(''),
    [error, setError] = useState('');
  const output = useRef<HTMLTextAreaElement>(null);
  const reduced = useReducedMotion();
  const clear = () => {
    setMessage('');
    setFeedback('');
    setError('');
  };
  useEffect(() => {
    clear();
  }, [selected.id, birthday]);
  useEffect(() => {
    if (message) output.current?.focus();
  }, [message]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const invalid = (field: string, text: string) => {
      setError(text);
      (f.elements.namedItem(field) as HTMLElement)?.focus();
    };
    if (!get('date') || !(f.elements.namedItem('date') as HTMLInputElement).validity.valid)
      return invalid('date', 'Укажите дату мероприятия.');
    if (!get('occasion')) return invalid('occasion', 'Выберите повод для встречи.');
    if (
      !/^\d+$/.test(get('guests')) ||
      !Number.isSafeInteger(Number(get('guests'))) ||
      Number(get('guests')) < 1
    )
      return invalid('guests', 'Укажите число гостей целым числом больше нуля.');
    if (!get('place')) return invalid('place', 'Укажите площадку или район мероприятия.');
    setError('');
    setFeedback('');
    const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(get('date') + 'T12:00:00Z'),
    );
    setMessage(
      [
        'Здравствуйте! Хочу обсудить выезд MINI BAR в Алматы.',
        '',
        'Дата: ' + date,
        'Повод: ' + get('occasion'),
        'Гостей: ' + get('guests'),
        'Площадка: ' + get('place'),
        'Пакет: ' +
          selected.name +
          ' — ' +
          selected.beerLitres +
          ' л, ' +
          selected.hours +
          ' ч, ' +
          money(selected.price) +
          '.',
        birthday
          ? 'Подскажите, смогу ли я получить цену ' + money(birthdayPrice(selected)) +
            ' с учётом скидки ко дню рождения?'
          : '',
        get('comment') ? 'Комментарий: ' + get('comment') : '',
        'Подскажите, свободна ли дата и какие условия выезда?',
      ]
        .filter((s, i) => s || i === 1)
        .join('\n'),
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback('Сообщение скопировано.');
    } catch {
      output.current?.focus();
      output.current?.select();
      setFeedback('Текст выделен. Выберите «Копировать» в меню или нажмите Ctrl+C (⌘C на Mac).');
    }
  }
  const digits = businessContacts.whatsapp?.replace(/\D/g, '') ?? '';
  const hasWhatsApp = /^[1-9]\d{6,14}$/.test(digits);
  return (
    <section id="inquiry" className="inquiry band">
      <div className="wrap form-grid">
        <div className="form-intro">
          <span className="kicker">
            <Spark /> Запрос на мероприятие
          </span>
          <h2>
            Где <br />
            <em>встречаемся?</em>
          </h2>
          <p>
            Выберите пакет по акции и расскажите, где и когда собираетесь. Мы подготовим
            сообщение{hasWhatsApp ? ' для WhatsApp' : ''} с ценой и деталями вечера.
          </p>
          <p className="form-note">Дату и условия выезда команда подтвердит в переписке.</p>
        </div>
        <form noValidate onChange={clear} onSubmit={submit}>
          <div className="fields">
            <label>
              Дата мероприятия
              <input type="date" name="date" required />
            </label>
            <label>
              Повод
              <select name="occasion" defaultValue="" required>
                <option disabled value="">
                  Выберите повод
                </option>
                {[
                  'День рождения',
                  'Корпоратив',
                  'Свадьба',
                  'Встреча друзей',
                  'Частная вечеринка',
                  'Другое',
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Примерное число гостей
              <input
                type="number"
                name="guests"
                min="1"
                step="1"
                inputMode="numeric"
                placeholder="Например, 25"
                required
              />
            </label>
            <label>
              Пакет
              <select name="package" value={selected.id} onChange={(e) => choose(e.target.value)}>
                {packages.map((p) => (
                  <option value={p.id} key={p.id}>
                    {p.name} · {money(p.price)}
                  </option>
                ))}
              </select>
            </label>
            <label className="wide">
              Площадка или район
              <input name="place" required maxLength={200} placeholder="Где пройдёт вечер?" />
            </label>
            <label className="wide">
              Комментарий <small>по желанию</small>
              <textarea name="comment" maxLength={1200} rows={3} placeholder="Что стоит учесть?" />
            </label>
          </div>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={birthday}
              onChange={(e) => setBirthday(e.target.checked)}
            />
            Хочу уточнить скидку ко дню рождения
          </label>
          {birthday && (
            <p className="birthday-quote" role="status">
              Если команда подтвердит скидку {promotion.discountPercent}%, цена {selected.name} —{' '}
              <b>{money(birthdayPrice(selected))}</b>.
            </p>
          )}
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <motion.button
            whileTap={{ scale: reduced ? 1 : 0.985 }}
            className="btn light"
            type="submit"
          >
            Подготовить сообщение <Icon name="arrow" />
          </motion.button>
          {message && (
            <motion.div
              className="result"
              initial={reduced ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ duration: 0.24 }}
            >
              <label>
                Ваше сообщение
                <textarea ref={output} value={message} readOnly rows={9} />
              </label>
              <p>
                {hasWhatsApp
                  ? 'Проверьте детали. Откройте WhatsApp и нажмите «Отправить» в чате.'
                  : 'Проверьте детали и скопируйте текст для переписки.'}
              </p>
              <div className="result-actions">
                {hasWhatsApp && (
                  <a
                    className="btn light"
                    href={'https://wa.me/' + digits + '?text=' + encodeURIComponent(message)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Открыть WhatsApp <Icon name="up" />
                  </a>
                )}
                <button
                  className={hasWhatsApp ? 'outline' : 'btn light'}
                  type="button"
                  onClick={copy}
                >
                  Скопировать сообщение <Icon name="copy" />
                </button>
              </div>
              <p role="status">{feedback}</p>
            </motion.div>
          )}
        </form>
      </div>
    </section>
  );
}
