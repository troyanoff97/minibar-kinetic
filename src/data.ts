import content from './config/content.json';
import { mediaUrl } from './lib/asset';

export const { packages, beers, promotion } = content;
export type BarPackage = (typeof packages)[number];
export const money = (value: number) => new Intl.NumberFormat('ru-RU').format(value) + ' ₸';

export const birthdayPrice = (pkg: BarPackage) =>
  Math.round(pkg.price * (100 - promotion.discountPercent) / 100);

export const scenes = [
  {
    title: 'Бар приехал',
    line: 'Теперь у хорошего вечера есть место встречи.',
    bar: 'bar-bartender',
    can: 'gravity-can',
    alt: 'Бармен за подсвеченной стойкой MINI BAR с деревянной столешницей',
  },
  {
    title: 'Вечеринка началась',
    line: 'Серьёзная стойка. Несерьёзные лица. Ваша компания.',
    bar: 'bar-playful',
    can: 'vienna-can',
    alt: 'Бармен выглядывает из-за стойки MINI BAR с рок-жестом',
  },
  {
    title: 'Красиво собрались',
    line: 'Этот вечер заслуживает своего кадра у бара.',
    bar: 'bar-portrait',
    can: 'gravity-can',
    alt: 'Девушка в платье в горошек сидит на стойке MINI BAR',
  },
];
export function photoProps(index: number) {
  const { bar } = scenes[index];
  const width = index === 2 ? 960 : 855;
  const src = mediaUrl('photos/' + bar + '.webp');
  return {
    src,
    srcSet: mediaUrl('web/' + bar + '-480.webp') + ' 480w, ' + src + ' ' + width + 'w',
    width,
    height: 1280,
  };
}

export const cutout = (name: string, width: number) =>
  mediaUrl('web/' + name + '-cutout-' + width + '.webp');
export const sources = (name: string) =>
  cutout(name, 480) + ' 480w, ' + cutout(name, 960) + ' 960w';
export const barSize = '(max-width: 760px) 56vw, (max-width: 1100px) 30vw, 340px';
export const canSize = '(max-width: 760px) 19vw, 120px';

export const questions = [
  [
    'Чем отличаются LIGHT и HARD?',
    'LIGHT — 30 литров на 3 часа, HARD — 50 литров на 4 часа. Если хочется ещё час на разговоры у стойки, присмотритесь к HARD. Состав обслуживания и команду согласуем для вашей площадки.',
  ],
  [
    'Какой сорт будет на кране?',
    'Light Gravity или Vienna Lager от алматинской Fire Bat Brewery. Наличие сорта и возможность сочетать сорта уточним на вашу дату.',
  ],
  [
    'Как получить скидку ко дню рождения?',
    'Укажите дату праздника и отметьте скидку в запросе. Если отмечаете в день рождения, за 3 дня до него или в течение 3 дней после, можно получить ещё 10% скидки от цены по акции. Команда подтвердит условия в переписке.',
  ],
  [
    'Как согласовать выезд и дополнительные часы?',
    'Напишите адрес или район площадки и ваши пожелания. Доставку, монтаж, посуду, дополнительные часы и объём пива обсудим до подтверждения.',
  ],
  [
    'Что будет после заполнения формы?',
    'Вы получите готовый текст с деталями вечера. Проверьте детали и передайте сообщение команде бара. Бронь появится только после согласования даты и условий с командой.',
  ],
];
