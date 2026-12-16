// Меню, посуда, мебель и персонал — по присланным прайсам и сметам.
// Цены временно обнулены по просьбе заказчика (прежние суммы — в истории git).
// Цена — среднее по всем прайсам, где позиция встречалась (до 100 000 сўм округлено до 500, выше — до 5 000).
// Позиции без цены ни в одном из файлов сюда не включены. Меняйте цены и названия прямо здесь.

export type PriceItem = {
  id: string;
  name: string;
  /** Состав или пояснение — только если оно указано в присланных файлах. */
  note?: string;
  unit: string;
  /** Цена в сўмах за единицу из поля unit. */
  price: number;
  /** id форматов (banquet, buffet…), для которых подходит блюдо; нет поля — подходит всем. Приходит из CRM. */
  formats?: string[];
  /** Фото позиции из CRM. */
  imageUrl?: string;
};

export type PriceSection = {
  id: string;
  title: string;
  /** menu — блюда и напитки; service — посуда, мебель, персонал. */
  group: 'menu' | 'service';
  items: PriceItem[];
};

export const PRICE_SECTIONS: PriceSection[] = [
  {
    "id": "hot",
    "title": "Горячее",
    "group": "menu",
    "items": [
      {
        "id": "hot-samsa-meat",
        "name": "Мини-самса с рубленым мясом",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "hot-samsa-chicken",
        "name": "Мини-самса с курицей",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "hot-samsa-pumpkin",
        "name": "Мини-самса с тыквой",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "hot-samsa-greens",
        "name": "Мини-самса с зеленью",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "hot-crispy-chicken",
        "name": "Курочка в хрустящей панировке",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "hot-shurpa",
        "name": "Шурпа «Илик»",
        "unit": "порция",
        "price": 0
      },
      {
        "id": "hot-pirozhki",
        "name": "Горячие пирожки",
        "unit": "порция",
        "price": 0
      },
      {
        "id": "hot-plov",
        "name": "Праздничный плов",
        "unit": "порция",
        "price": 0
      }
    ]
  },
  {
    "id": "platters",
    "title": "Ассорти и плато",
    "group": "menu",
    "items": [
      {
        "id": "pl-meat-uz",
        "name": "Мясное ассорти по-узбекски",
        "note": "казы, писта-гушт, тандыр-гушт, сырли-гушт, тил-рулет",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "pl-meat-deli",
        "name": "Мясная нарезка",
        "note": "ветчина, копчёная колбаса, индейка, курица, говядина",
        "unit": "большое блюдо",
        "price": 0
      },
      {
        "id": "pl-tandir",
        "name": "Мясо из тандыра",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "pl-cheese",
        "name": "Сырное ассорти",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "pl-cheese-big",
        "name": "Сырное плато «Четыре сыра»",
        "note": "четыре вида сыра",
        "unit": "большое блюдо",
        "price": 0
      },
      {
        "id": "pl-veg",
        "name": "Овощное ассорти",
        "note": "помидоры, огурцы, зелень, редис, перец, брынза, лимон",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "pl-veg-big",
        "name": "Овощное плато",
        "unit": "большое блюдо",
        "price": 0
      },
      {
        "id": "pl-fish",
        "name": "Рыбное ассорти",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "pl-norin",
        "name": "Норин по-домашнему",
        "note": "домашний",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "pl-bread",
        "name": "Хлебная корзина",
        "unit": "хлебница",
        "price": 0
      },
      {
        "id": "pl-olives",
        "name": "Оливки и маслины",
        "unit": "мартинка",
        "price": 0
      }
    ]
  },
  {
    "id": "canapes",
    "title": "Канапе и брускетты",
    "group": "menu",
    "items": [
      {
        "id": "cn-sandwich",
        "name": "Мини-сэндвич «Фирменный»",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-club",
        "name": "Клаб-сэндвич",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-brus-beef",
        "name": "Брускетта с копчёной вырезкой",
        "note": "говядина, огурцы, помидор черри, багет",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-brus-salmon",
        "name": "Брускетта с лососем",
        "note": "лосось, маринованные огурцы, сливочный сыр, багет",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-brus-turkey",
        "name": "Брускетта с индейкой",
        "note": "помидор черри в кисло-сладком соусе, багет, тимьян",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-canape-beef",
        "name": "Канапе с говядиной",
        "note": "говядина, огурцы, помидор, оливки",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-canape-cheese",
        "name": "Канапе «Три сыра»",
        "note": "три вида сыра и маслины",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-canape-greek",
        "name": "Канапе «Греческое»",
        "note": "фета, маслины, огурцы, помидор черри",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-tart-caviar",
        "name": "Тарталетка с красной икрой",
        "note": "красная икра и масло",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "cn-tart-salmon",
        "name": "Тарталетка с лососем",
        "unit": "за 1 шт",
        "price": 0
      }
    ]
  },
  {
    "id": "salads",
    "title": "Салаты",
    "group": "menu",
    "items": [
      {
        "id": "sl-beef",
        "name": "Нежная говядина",
        "note": "говядина, помидор, огурцы, сыр, зелень",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "sl-eggplant",
        "name": "Хрустящий баклажан",
        "note": "баклажан в кляре",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "sl-nest",
        "name": "Гнездо глухаря",
        "note": "индейка, яйцо, картофель пай, майонез",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "sl-spring",
        "name": "Салат «Весна»",
        "note": "брынза, айсберг, помидор, зелень",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "sl-greek",
        "name": "Греческий салат",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "sl-arugula",
        "name": "Салат с рукколой",
        "unit": "тарелка",
        "price": 0
      }
    ]
  },
  {
    "id": "fruits",
    "title": "Фрукты и ягоды",
    "group": "menu",
    "items": [
      {
        "id": "fr-cup",
        "name": "Фрукты в стаканчиках",
        "unit": "стаканчик",
        "price": 0
      },
      {
        "id": "fr-skewers",
        "name": "Фруктовые шпажки",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "fr-strawberry",
        "name": "Клубника в мартинке",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "fr-cherry",
        "name": "Вишня в мартинке",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "fr-apricot",
        "name": "Абрикос (урюк) в мартинке",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "fr-melon",
        "name": "Арбуз и дыня",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "fr-grape",
        "name": "Виноград «Ризамат»",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "fr-peach",
        "name": "Персики белые и красные",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "fr-assorted",
        "name": "Фруктовое ассорти",
        "note": "сезонные фрукты",
        "unit": "тарелка",
        "price": 0
      },
      {
        "id": "fr-platter",
        "name": "Большое фруктовое плато",
        "unit": "плато",
        "price": 0
      },
      {
        "id": "fr-vase",
        "name": "Фруктовая ваза",
        "unit": "ваза",
        "price": 0
      }
    ]
  },
  {
    "id": "nuts",
    "title": "Орехи и сладости",
    "group": "menu",
    "items": [
      {
        "id": "nt-pistachio",
        "name": "Фисташки",
        "note": "турецкие и иранские",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "nt-almond",
        "name": "Миндаль",
        "note": "сорта: ореховый, «Президент», калибр",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "nt-pecan",
        "name": "Орех пекан",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "nt-cashew",
        "name": "Кешью",
        "note": "турецкий: нежареный, жареный, солёный",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "nt-dried",
        "name": "Сухофрукты",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "nt-candy",
        "name": "Конфеты в мартинке",
        "unit": "мартинка",
        "price": 0
      },
      {
        "id": "nt-candy-big",
        "name": "Конфеты ассорти",
        "unit": "большое блюдо",
        "price": 0
      }
    ]
  },
  {
    "id": "desserts",
    "title": "Десерты",
    "group": "menu",
    "items": [
      {
        "id": "ds-fruit",
        "name": "Мини-пирожное «Фруктовое»",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-chocolate",
        "name": "Мини-пирожное «Шоколадное»",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-coffee",
        "name": "Мини-пирожное «Кофейня»",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-eclair",
        "name": "Эклеры в ассортименте",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-macaron",
        "name": "Макаронс в ассортименте",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-croissant",
        "name": "Круассаны",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-hedgehog",
        "name": "Пирожное «Ёжик»",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-citrus-tart",
        "name": "Тарталетка с цитрусовым джемом",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-orange-cookie",
        "name": "Апельсиновое печенье",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-lemon-cookie",
        "name": "Лимонное печенье",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "ds-oat-cookie",
        "name": "Овсяное печенье",
        "unit": "большое блюдо",
        "price": 0
      },
      {
        "id": "ds-cake-plate",
        "name": "Ассорти пирожных",
        "unit": "тарелка",
        "price": 0
      }
    ]
  },
  {
    "id": "drinks",
    "title": "Напитки",
    "group": "menu",
    "items": [
      {
        "id": "dr-espresso",
        "name": "Эспрессо и американо",
        "unit": "чашка",
        "price": 0
      },
      {
        "id": "dr-instant",
        "name": "Кофе Jacobs",
        "unit": "чашка",
        "price": 0
      },
      {
        "id": "dr-tea",
        "name": "Чай Greenfield",
        "unit": "порция",
        "price": 0
      },
      {
        "id": "dr-mojito",
        "name": "Мохито фирменный",
        "unit": "графин",
        "price": 0
      },
      {
        "id": "dr-lemonade",
        "name": "Лимонад фирменный",
        "unit": "графин",
        "price": 0
      },
      {
        "id": "dr-water",
        "name": "Минеральная вода 0,33 л",
        "unit": "бутылка",
        "price": 0
      },
      {
        "id": "dr-juice",
        "name": "Сок, 1 л",
        "unit": "упаковка 1 л",
        "price": 0
      },
      {
        "id": "dr-fanta",
        "name": "Fanta, 1 л",
        "unit": "бутылка 1 л",
        "price": 0
      },
      {
        "id": "dr-cola",
        "name": "Cola, 1 л",
        "unit": "бутылка 1 л",
        "price": 0
      },
      {
        "id": "dr-lemon",
        "name": "Лимон дольками",
        "unit": "тарелка",
        "price": 0
      }
    ]
  },
  {
    "id": "tableware",
    "title": "Посуда и оборудование",
    "group": "service",
    "items": [
      {
        "id": "rent-set-buffet",
        "name": "Комплект посуды для фуршета",
        "note": "тарелка, вилка, хайбол, чашка с блюдцем, чайная и десертная ложки, влажная и бумажная салфетки, сахар",
        "unit": "на 1 гостя",
        "price": 0
      },
      {
        "id": "rent-porcelain",
        "name": "Фарфор и стекло для банкета",
        "note": "комплект фарфоровой посуды и стекла на одного гостя",
        "unit": "на 1 гостя",
        "price": 0
      },
      {
        "id": "rent-eco",
        "name": "Одноразовая посуда",
        "note": "эко-посуда и приборы для лёгкого формата",
        "unit": "на 1 гостя",
        "price": 0
      },
      {
        "id": "rent-chafing",
        "name": "Мармит для горячих блюд",
        "note": "держит горячие блюда тёплыми на всё время события",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "rent-boiler",
        "name": "Барное оборудование: бойлер",
        "note": "горячая вода для кофе и чая",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "rent-vase",
        "name": "Ваза с живыми цветами",
        "note": "живые цветы для оформления стола",
        "unit": "за 1 вазу",
        "price": 0
      }
    ]
  },
  {
    "id": "furniture",
    "title": "Мебель и текстиль",
    "group": "service",
    "items": [
      {
        "id": "rent-wood-table",
        "name": "Деревянный стол 90 × 180 см",
        "note": "для фуршетной линии или рассадки гостей",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "rent-cocktail-table",
        "name": "Коктейльный стол 60 × 110 см",
        "note": "высокий стол для свободного общения",
        "unit": "за 1 шт",
        "price": 0
      },
      {
        "id": "rent-tablecloth",
        "name": "Скатерть для коктейльного стола",
        "note": "оформление коктейльного стола скатертью",
        "unit": "за 1 шт",
        "price": 0
      }
    ]
  },
  {
    "id": "staff",
    "title": "Персонал",
    "group": "service",
    "items": [
      {
        "id": "staff-manager",
        "name": "Менеджер по персоналу",
        "note": "координирует команду и подачу на площадке",
        "unit": "на мероприятие",
        "price": 0
      },
      {
        "id": "staff-waiter",
        "name": "Официант",
        "note": "обслуживание гостей и столов",
        "unit": "на мероприятие",
        "price": 0
      },
      {
        "id": "staff-bartender",
        "name": "Бармен",
        "note": "напитки, кофе и чай на баре",
        "unit": "на мероприятие",
        "price": 0
      },
      {
        "id": "staff-dishwasher",
        "name": "Посудомойка",
        "note": "мойка посуды на площадке",
        "unit": "на мероприятие",
        "price": 0
      }
    ]
  }
];
