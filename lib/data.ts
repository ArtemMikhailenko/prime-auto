// Centralized content data.
// When the admin panel is built, replace these constants with API calls
// (e.g., `await fetch('/api/cars')`). The shape of the data should be preserved.

export type Car = {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: string;
  trim: string;
  status: 'in-stock' | 'on-the-way' | 'sold';
  image: string;
  highlight?: string;
};

export const cars: Car[] = [
  {
    id: 'audi-q7-2020',
    brand: 'Audi',
    model: 'Q7',
    year: 2020,
    price: 38800,
    mileage: '64 000 km',
    trim: 'Premium Plus',
    status: 'in-stock',
    image:
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80',
    highlight: 'Quattro · Panoramic',
  },
  {
    id: 'tesla-model-y-2023',
    brand: 'Tesla',
    model: 'Model Y',
    year: 2023,
    price: 29900,
    mileage: '22 400 km',
    trim: 'Long Range AWD',
    status: 'in-stock',
    image:
      'https://images.unsplash.com/photo-1617704548623-340376564e68?auto=format&fit=crop&w=1600&q=80',
    highlight: 'Autopilot · Glass roof',
  },
  {
    id: 'bmw-x5-2022',
    brand: 'BMW',
    model: 'X5',
    year: 2022,
    price: 45900,
    mileage: '38 700 km',
    trim: 'xDrive40i M Sport',
    status: 'in-stock',
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80',
    highlight: 'M Sport · Harman/Kardon',
  },
  {
    id: 'porsche-cayenne-2021',
    brand: 'Porsche',
    model: 'Cayenne',
    year: 2021,
    price: 62500,
    mileage: '41 200 km',
    trim: 'S Coupé',
    status: 'on-the-way',
    image:
      'https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1600&q=80',
    highlight: 'Sport Chrono · Air susp.',
  },
  {
    id: 'mercedes-gle-2021',
    brand: 'Mercedes-Benz',
    model: 'GLE 350',
    year: 2021,
    price: 49500,
    mileage: '52 800 km',
    trim: '4MATIC',
    status: 'on-the-way',
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80',
    highlight: 'Burmester · Night Pack',
  },
  {
    id: 'lexus-rx-2022',
    brand: 'Lexus',
    model: 'RX 350',
    year: 2022,
    price: 41200,
    mileage: '36 500 km',
    trim: 'F Sport',
    status: 'in-stock',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80',
    highlight: 'AWD · Mark Levinson',
  },
];

export const testimonials = [
  {
    name: 'Олександр К.',
    car: 'BMW X5 M Sport · 2022',
    text:
      'Очікував підвоху на кожному етапі — не дочекався. Підбір, торги, доставка, розмитнення. Фіксована ціна, без сюрпризів у фіналі. Авто стояло вже на обліку через 47 днів.',
    rating: 5,
  },
  {
    name: 'Марія В.',
    car: 'Tesla Model Y · 2023',
    text:
      'Це третій імпорт через хлопців. Перший був експеримент, тепер уже система. Дають доступ до трекінгу, можна слідкувати по днях де авто.',
    rating: 5,
  },
  {
    name: 'Дмитро П.',
    car: 'Porsche Cayenne · 2021',
    text:
      'Зробили фото та відео авто на стоянці перед торгами — повністю, кожна подряпина. Потім ще раз перед завантаженням. Усе як обіцяли.',
    rating: 5,
  },
];

export const faq = [
  {
    q: 'Скільки часу займає процес від замовлення до отримання авто?',
    a: 'У середньому 45–65 днів: 1–2 тижні на підбір та аукціон, 30–40 днів морська доставка та 7–10 днів розмитнення в Україні. Точний термін залежить від порту відправлення та черг на терміналах.',
  },
  {
    q: 'Як формується підсумкова ціна?',
    a: 'Фінальна вартість фіксується в договорі до старту аукціонних торгів і складається з: ціни лоту, аукціонних зборів, внутрішнього транспортування в США, морського фрахту, страхування, розмитнення та сервісу. Жодних прихованих доплат після підписання.',
  },
  {
    q: 'Що з технічним станом авто? Як перевіряєте?',
    a: 'До торгів — детальний звіт Carfax / AutoCheck, аналіз історії ДТП та сервісних записів. Перед завантаженням на судно — повна фото- та відеофіксація стану кузова та салону. Опціонально — інспекція незалежним експертом у США (від $300).',
  },
  {
    q: 'Якщо авто пошкоджене і потрібен ремонт — ви цим займаєтесь?',
    a: 'Так. Маємо партнерські СТО в Києві, Львові та Одесі, які спеціалізуються на американських авто. Деталі замовляємо безпосередньо в США, що часто дешевше ніж локальний ринок.',
  },
  {
    q: 'Чи можна відстежувати рух авто?',
    a: 'Так. Після оплати ви отримуєте доступ до особистого кабінету з реальним статусом: лот виграно → транспортування до порту → завантаження на судно → морський трекінг → прибуття в Європу → розмитнення → видача.',
  },
  {
    q: 'Які гарантії, якщо щось піде не так?',
    a: 'Договір укладається з юридичною особою. У ньому зафіксовані терміни, штрафні санкції за зрив строків з нашого боку та умови повернення передоплати у випадку неможливості виграти лот за погодженою ціною.',
  },
];

export const processSteps = [
  {
    num: '01',
    title: 'Підбір та аналіз',
    desc: 'Визначаємо бюджет та цільові моделі. Аналізуємо актуальні лоти Copart, IAAI та дилерські аукціони. Перевіряємо історію кожного авто.',
    duration: '2–5 днів',
  },
  {
    num: '02',
    title: 'Торги та купівля',
    desc: 'Беремо участь у аукціонах від вашого імені у межах погодженої ціни. Виграний лот сплачуємо протягом 24 годин — без затримок та штрафів.',
    duration: '1–7 днів',
  },
  {
    num: '03',
    title: 'Логістика США → ЄС',
    desc: 'Внутрішнє транспортування в порт, завантаження в контейнер, морський фрахт до порту Гданська або Клайпеди. Повне страхування на час перевезення.',
    duration: '30–40 днів',
  },
  {
    num: '04',
    title: 'Розмитнення та видача',
    desc: 'Подаємо документи на митницю, сплачуємо платежі, оформлюємо для постановки на облік. Видаємо авто з повним пакетом документів.',
    duration: '7–10 днів',
  },
];
