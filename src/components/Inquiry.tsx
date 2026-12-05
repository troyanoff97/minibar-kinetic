import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { packages, money, birthdayPrice, promotion, type BarPackage } from '../data';
import { whatsAppUrl } from '../config/business';
import { Icon } from './Icons';

export function Inquiry({
  quickChat,
  selected,
  choose,
  birthday,
  setBirthday,
}: {
  quickChat?: string;
  selected: BarPackage;
  choose: (id: string) => void;
  birthday: boolean;
  setBirthday: (val: boolean) => void;
}) {
  const [message, setMessage] = useState(''),
    [feedback, setFeedback] = useState(''),
    [error, setError] = useState<{ field: string; text: string }>();
  const result = useRef<HTMLDivElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const reduced = useReducedMotion();
  const clear = () => {
    setMessage('');
    setFeedback('');
    setError(undefined);
  };
  useEffect(() => {
    clear();
  }, [selected.id, birthday]);
  useEffect(() => {
    if (message) {
      output.current?.focus({ preventScroll: true });
      result.current?.scrollIntoView({ block: 'center' });
    }
  }, [message]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const invalid = (field: string, text: string) => {
      setError({ field, text });
      const input = f.elements.namedItem(field) as HTMLElement;
      input.focus({ preventScroll: true });
      input.scrollIntoView({ block: 'center' });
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
    setError(undefined);
    setFeedback('');
    const date = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(get('date') + 'T12:00:00Z'),
    );
    setMessage(
      [
        'Здравствуйте! Хочу обсудить выезд MINI BAR в Алматы.',
        '',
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
        'Дата: ' + date,
        'Повод: ' + get('occasion'),
        'Гостей: ' + get('guests'),
        'Площадка: ' + get('place'),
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
  const fieldProps = (name: string) => ({
    name,
    'aria-invalid': error?.field === name,
    'aria-describedby': error?.field === name ? 'inquiry-error' : undefined,
  });
  const fieldError = (name: string) =>
    error?.field === name && (
      <span id="inquiry-error" className="error" role="alert">{error.text}</span>
    );
  const chat = message && whatsAppUrl(message);
  return (
    <section id="inquiry" className="inquiry band">
      <div className="wrap form-grid">
        <div className="form-intro">
          <h2>Заказать <em>бар</em></h2>
          <p>
            Заполните форму, проверьте сообщение и{' '}
            {quickChat ? 'отправьте его в WhatsApp' : 'скопируйте его для переписки'}.
            Дату и условия аренды подтвердим в чате.
          </p>
          {quickChat && (
            <a className="text-link" href={quickChat} target="_blank" rel="noreferrer">
              В WhatsApp без формы <Icon name="up" size={16} />
            </a>
          )}
        </div>
        <form noValidate onChange={clear} onSubmit={submit}>
          <div className="fields">
            <label>
              Дата мероприятия
              <input type="date" {...fieldProps('date')} required />
              {fieldError('date')}
            </label>
            <label>
              Повод
              <select {...fieldProps('occasion')} defaultValue="" required>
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
              {fieldError('occasion')}
            </label>
            <label>
              Число гостей
              <input
                type="number"
                {...fieldProps('guests')}
                min="1"
                step="1"
                inputMode="numeric"
                placeholder="Например, 25"
                required
              />
              {fieldError('guests')}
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
              <input {...fieldProps('place')} required maxLength={200} placeholder="Где пройдёт вечер?" />
              {fieldError('place')}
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
          {!message && (
            <motion.button
              whileTap={{ scale: reduced ? 1 : 0.985 }}
              className="btn light"
              type="submit"
            >
              Подготовить сообщение <Icon name="arrow" />
            </motion.button>
          )}
          {message && (
            <motion.div
              ref={result}
              className="result"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.24 }}
            >
              <label>
                Ваше сообщение
                <textarea ref={output} value={message} readOnly rows={12} />
              </label>
              <p>
                {chat
                  ? 'Проверьте детали. Откройте WhatsApp и нажмите «Отправить» в чате.'
                  : 'Проверьте детали и скопируйте текст для переписки.'}
              </p>
              <div className="result-actions">
                {chat && (
                  <a className="btn light" href={chat} target="_blank" rel="noreferrer">
                    Открыть WhatsApp <Icon name="up" />
                  </a>
                )}
                <button
                  className={chat ? 'outline' : 'btn light'}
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
