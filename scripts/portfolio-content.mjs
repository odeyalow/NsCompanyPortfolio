// Content of the static portfolio: interface texts and projects (ru / kz / en).
// The first project with `featured: true` is shown as the flagship block on the home page.

export const SITE_URL = "https://ns-company.kz";

export const locales = ["ru", "kz", "en"];

export const localeMeta = {
  ru: { name: "Русский", short: "RU", lang: "ru", og: "ru_RU" },
  kz: { name: "Қазақша", short: "KZ", lang: "kk", og: "kk_KZ" },
  en: { name: "English", short: "EN", lang: "en", og: "en_US" }
};

export const dictionary = {
  ru: {
    brand: "NS Company",
    skip: "Перейти к содержимому",
    nav: { main: "Разделы сайта", projects: "Проекты", approach: "Подход", contact: "Контакты", cta: "Связаться", languages: "Язык сайта" },
    hero: {
      eyebrow: "Портфолио NS Company",
      title: "Сайты, цифровые сервисы и корпоративные системы",
      lead: "Проекты NS Company для разных задач и направлений — от публичных сайтов и сервисов до внутренних корпоративных продуктов.",
      primary: "Смотреть проекты",
      secondary: "Связаться",
      indexTitle: "В портфолио",
      count: (n) => `${n} ${plural(n, ["проект", "проекта", "проектов"])}`
    },
    flagship: { eyebrow: "Флагманский проект", isNew: "Новое", caseStudy: "Смотреть кейс", visit: "Открыть сайт" },
    projects: {
      eyebrow: "Проекты",
      title: "Другие проекты",
      lead: "Коммерческие сайты, внутренние системы и цифровые инструменты."
    },
    approach: {
      eyebrow: "Подход",
      title: "От задачи к решению, которым удобно пользоваться",
      lead: "В портфолио — разные по типу проекты: от публичных сайтов и сервисов до внутренних корпоративных систем.",
      steps: [
        ["Разбираемся в задаче", "Быстро погружаемся в задачу и учитываем бизнес-контекст."],
        ["Выстраиваем структуру", "Проектируем понятную структуру, навигацию и сценарии."],
        ["Собираем решение", "Делаем продукт, которым удобно пользоваться в реальной работе."]
      ]
    },
    contact: {
      eyebrow: "Контакты",
      title: "Открыты к новым проектам",
      lead: "Внедрения, продуктовые задачи, новые сайты и сервисы — позвоните или напишите нам.",
      phoneLabel: "Телефон",
      emailLabel: "Почта",
      addressLabel: "Адрес",
      address: "г. Алматы, улица Мамыр 7, дом 14а",
      write: "Написать на почту"
    },
    project: {
      breadcrumb: "Проекты",
      visit: "Открыть сайт",
      facts: "Коротко о проекте",
      screens: "Экраны",
      related: "Другие проекты",
      more: "Подробнее",
      newTab: "(откроется в новой вкладке)"
    },
    footer: { top: "Наверх" },
    meta: {
      homeTitle: "NS Company — сайты, цифровые сервисы и корпоративные системы",
      homeDescription:
        "Портфолио NS Company: B2B-магазин NS Shop, сайты, финтех-сервисы и корпоративные системы. Алматы, Казахстан.",
      notFoundTitle: "Страница не найдена",
      notFoundText: "Такой страницы нет. Выберите язык портфолио, чтобы вернуться на главную."
    }
  },
  kz: {
    brand: "NS Company",
    skip: "Негізгі мазмұнға өту",
    nav: { main: "Сайт бөлімдері", projects: "Жобалар", approach: "Тәсіл", contact: "Байланыс", cta: "Байланысу", languages: "Сайт тілі" },
    hero: {
      eyebrow: "NS Company портфолиосы",
      title: "Сайттар, цифрлық сервистер және корпоративтік жүйелер",
      lead: "NS Company-дің әртүрлі міндеттер мен бағыттарға арналған жобалары — ашық сайттар мен сервистерден бастап ішкі корпоративтік өнімдерге дейін.",
      primary: "Жобаларды көру",
      secondary: "Байланысу",
      indexTitle: "Портфолиода",
      count: (n) => `${n} жоба`
    },
    flagship: { eyebrow: "Басты жоба", isNew: "Жаңа", caseStudy: "Кейсті көру", visit: "Сайтты ашу" },
    projects: {
      eyebrow: "Жобалар",
      title: "Басқа жобалар",
      lead: "Коммерциялық сайттар, ішкі жүйелер және цифрлық құралдар."
    },
    approach: {
      eyebrow: "Тәсіл",
      title: "Міндеттен қолдануға ыңғайлы шешімге дейін",
      lead: "Портфолиода әртүрлі форматтағы жобалар бар: ашық сайттар мен сервистерден бастап ішкі корпоративтік жүйелерге дейін.",
      steps: [
        ["Міндетті түсінеміз", "Міндетке тез енеміз және бизнес-контексті ескереміз."],
        ["Құрылым жасаймыз", "Түсінікті құрылымды, навигацияны және сценарийлерді жобалаймыз."],
        ["Шешім құрастырамыз", "Нақты жұмыста қолдануға ыңғайлы өнім жасаймыз."]
      ]
    },
    contact: {
      eyebrow: "Байланыс",
      title: "Жаңа жобаларға ашықпыз",
      lead: "Енгізулер, өнімдік міндеттер, жаңа сайттар мен сервистер — бізге қоңырау шалыңыз немесе жазыңыз.",
      phoneLabel: "Телефон",
      emailLabel: "Пошта",
      addressLabel: "Мекенжай",
      address: "Алматы қ., Мамыр 7 көшесі, 14а үй",
      write: "Поштаға жазу"
    },
    project: {
      breadcrumb: "Жобалар",
      visit: "Сайтты ашу",
      facts: "Жоба туралы қысқаша",
      screens: "Экрандар",
      related: "Басқа жобалар",
      more: "Толығырақ",
      newTab: "(жаңа қойындыда ашылады)"
    },
    footer: { top: "Жоғарыға" },
    meta: {
      homeTitle: "NS Company — сайттар, цифрлық сервистер және корпоративтік жүйелер",
      homeDescription:
        "NS Company портфолиосы: NS Shop B2B-дүкені, сайттар, финтех-сервистер және корпоративтік жүйелер. Алматы, Қазақстан.",
      notFoundTitle: "Бет табылмады",
      notFoundText: "Мұндай бет жоқ. Басты бетке оралу үшін портфолио тілін таңдаңыз."
    }
  },
  en: {
    brand: "NS Company",
    skip: "Skip to content",
    nav: { main: "Site sections", projects: "Projects", approach: "Approach", contact: "Contact", cta: "Get in touch", languages: "Site language" },
    hero: {
      eyebrow: "NS Company portfolio",
      title: "Websites, digital services and business systems",
      lead: "NS Company projects for different tasks and industries — from public websites and services to internal corporate products.",
      primary: "View projects",
      secondary: "Get in touch",
      indexTitle: "In the portfolio",
      count: (n) => `${n} ${n === 1 ? "project" : "projects"}`
    },
    flagship: { eyebrow: "Flagship project", isNew: "New", caseStudy: "View case study", visit: "Visit website" },
    projects: {
      eyebrow: "Projects",
      title: "More projects",
      lead: "Commercial websites, internal systems and digital tools."
    },
    approach: {
      eyebrow: "Approach",
      title: "From the task to a solution people enjoy using",
      lead: "The portfolio spans different kinds of work, from public websites and services to internal corporate systems.",
      steps: [
        ["Understand the task", "We get into the task quickly and take the business context into account."],
        ["Shape the structure", "We design a clear structure, navigation and user flows."],
        ["Build the solution", "We deliver a product that is comfortable to use in real work."]
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Open to new projects",
      lead: "Implementations, product work, new websites and services — call or write to us.",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressLabel: "Address",
      address: "14a Mamyr 7 Street, Almaty",
      write: "Send an email"
    },
    project: {
      breadcrumb: "Projects",
      visit: "Visit website",
      facts: "At a glance",
      screens: "Screens",
      related: "More projects",
      more: "Details",
      newTab: "(opens in a new tab)"
    },
    footer: { top: "Back to top" },
    meta: {
      homeTitle: "NS Company — websites, digital services and business systems",
      homeDescription:
        "NS Company portfolio: the NS Shop B2B store, websites, fintech services and corporate systems. Almaty, Kazakhstan.",
      notFoundTitle: "Page not found",
      notFoundText: "This page does not exist. Choose a language to return to the portfolio."
    }
  }
};

export const contacts = {
  phone: "+7 708 385 85 70",
  phoneHref: "tel:+77083858570",
  email: "team@ns-company.kz"
};

function plural(n, [one, few, many]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

const same = (value) => ({ ru: value, kz: value, en: value });

export const projects = [
  {
    slug: "ns-shop",
    featured: true,
    year: "2026",
    siteUrl: "https://shop.ns-company.kz",
    siteLabel: "shop.ns-company.kz",
    accent: "#2563eb",
    tint: "#e8effd",
    ink: "#1d4ed8",
    mark: "ns-shop",
    screens: [
      {
        file: "ns_shop_home.jpg",
        width: 1280,
        height: 800,
        alt: {
          ru: "Главная страница NS Shop",
          kz: "NS Shop басты беті",
          en: "NS Shop home page"
        },
        caption: { ru: "Главная", kz: "Басты бет", en: "Home page" }
      },
      {
        file: "ns_shop_catalog.jpg",
        width: 1280,
        height: 800,
        alt: {
          ru: "Каталог NS Shop: результаты поиска с фильтрами по цене и брендам",
          kz: "NS Shop каталогы: баға мен бренд сүзгілері бар іздеу нәтижелері",
          en: "NS Shop catalogue: search results with price and brand filters"
        },
        caption: { ru: "Каталог и фильтры", kz: "Каталог және сүзгілер", en: "Catalogue and filters" }
      }
    ],
    tags: ["E-commerce", "B2B portal", "Auto-sync"],
    title: same("NS Shop"),
    category: { ru: "E-commerce и B2B", kz: "E-commerce және B2B", en: "E-commerce and B2B" },
    summary: {
      ru: "Интернет-магазин техники и оборудования для бизнеса с B2B-порталом для партнёров и автоматической синхронизацией каталога поставщика.",
      kz: "Бизнеске арналған техника мен жабдықтар интернет-дүкені: серіктестерге арналған B2B-портал және жеткізуші каталогының автоматты синхрондалуы.",
      en: "An online store of equipment for businesses, with a B2B portal for partners and automatic sync of the supplier's catalogue."
    },
    description: {
      ru: "NS Shop работает только с корпоративными клиентами. Каталог из ~18 000 товаров — ноутбуки, комплектующие, сетевое и серверное оборудование, системы безопасности — загружается от поставщика и обновляется сам. Партнёры заказывают по дилерским ценам в B2B-портале, а заказы и пользователи ведутся в собственной админ-панели.",
      kz: "NS Shop тек корпоративтік клиенттермен жұмыс істейді. ~18 000 тауардан тұратын каталог — ноутбуктер, компоненттер, желілік және серверлік жабдықтар, қауіпсіздік жүйелері — жеткізушіден жүктеліп, өздігінен жаңартылады. Серіктестер B2B-порталда дилерлік бағамен тапсырыс береді, ал тапсырыстар мен пайдаланушылар жеке әкімшілік панельде басқарылады.",
      en: "NS Shop serves corporate customers only. A catalogue of ~18,000 items — laptops, components, networking and server hardware, security systems — is loaded from the supplier and keeps itself up to date. Partners order at dealer prices in the B2B portal, while orders and users are managed in a dedicated admin panel."
    },
    highlights: {
      ru: [
        "B2B-портал с дилерскими ценами",
        "Прайс-лист в Excel и быстрый заказ по артикулам",
        "Каталог, цены и остатки обновляются автоматически",
        "Админ-панель для заказов и партнёров"
      ],
      kz: [
        "Дилерлік бағалары бар B2B-портал",
        "Excel прайс-парағы және артикул бойынша жылдам тапсырыс",
        "Каталог, баға және қалдық автоматты түрде жаңарады",
        "Тапсырыстар мен серіктестерге арналған әкімшілік панель"
      ],
      en: [
        "B2B portal with dealer pricing",
        "Excel price list and quick ordering by SKU",
        "Catalogue, prices and stock update automatically",
        "Admin panel for orders and partners"
      ]
    },
    facts: {
      ru: [
        ["Товаров в каталоге", "~18 000"],
        ["Брендов", "270"],
        ["Разделов каталога", "38"],
        ["Обновление цен и остатков", "30 мин"]
      ],
      kz: [
        ["Каталогтағы тауарлар", "~18 000"],
        ["Брендтер", "270"],
        ["Каталог бөлімдері", "38"],
        ["Баға мен қалдықты жаңарту", "30 мин"]
      ],
      en: [
        ["Products in the catalogue", "~18,000"],
        ["Brands", "270"],
        ["Catalogue sections", "38"],
        ["Price and stock refresh", "30 min"]
      ]
    },
    sections: {
      ru: [
        [
          "Задача",
          "Магазин для корпоративных клиентов, в котором тысячи позиций поставщика не нужно вести вручную: цены, остатки, характеристики и фото появляются и обновляются сами, а партнёры получают свои условия."
        ],
        [
          "Что сделано",
          "Витрина с каталогом, поиском, фильтрами и избранным. B2B-портал для партнёров: дилерские цены и персональные скидки, прайс-лист с выгрузкой в Excel, быстрый заказ по списку артикулов и история заказов. Админ-панель: заказы, пользователи и одобрение партнёров, наценки, журнал синхронизации."
        ],
        [
          "Что выделяет проект",
          "Каталог поддерживает себя сам: остатки и цены обновляются каждые 30 минут, характеристики и фото подгружаются в фоне, а товары без фото перепроверяются ежедневно. Роли покупателя, партнёра и администратора разделены, у каждой свой интерфейс."
        ]
      ],
      kz: [
        [
          "Міндет",
          "Жеткізушінің мыңдаған позициясын қолмен жүргізудің қажеті жоқ корпоративтік клиенттерге арналған дүкен: бағалар, қалдықтар, сипаттамалар мен фотолар өздігінен пайда болып, жаңарып отырады, ал серіктестер өз шарттарын алады."
        ],
        [
          "Не жасалды",
          "Каталогы, іздеуі, сүзгілері және таңдаулылары бар витрина. Серіктестерге арналған B2B-портал: дилерлік бағалар мен жеке жеңілдіктер, Excel-ге жүктелетін прайс-парақ, артикулдар тізімі бойынша жылдам тапсырыс және тапсырыстар тарихы. Әкімшілік панель: тапсырыстар, пайдаланушылар және серіктестерді мақұлдау, үстемелер, синхрондау журналы."
        ],
        [
          "Жобаның ерекшелігі",
          "Каталог өзін-өзі жаңартады: қалдықтар мен бағалар әр 30 минут сайын жаңарады, сипаттамалар мен фотолар фондық режимде жүктеледі, ал фотосы жоқ тауарлар күн сайын қайта тексеріледі. Сатып алушы, серіктес және әкімші рөлдері бөлінген, әрқайсысының өз интерфейсі бар."
        ]
      ],
      en: [
        [
          "The task",
          "A store for corporate customers where thousands of supplier items don't have to be maintained by hand: prices, stock, specifications and photos appear and update on their own, and partners get their own terms."
        ],
        [
          "What was built",
          "A storefront with catalogue, search, filters and favourites. A B2B portal for partners: dealer prices and personal discounts, a price list with Excel export, quick ordering from a list of SKUs and order history. An admin panel: orders, users and partner approval, markups and a sync log."
        ],
        [
          "What stands out",
          "The catalogue maintains itself: stock and prices refresh every 30 minutes, specifications and photos load in the background, and items without photos are rechecked daily. Customer, partner and admin roles are separated, each with its own interface."
        ]
      ]
    }
  },
  {
    slug: "alash-coffee",
    year: "2026",
    siteUrl: "https://alash-coffee.kz/rus",
    siteLabel: "alash-coffee.kz",
    accent: "#1d8cf8",
    tint: "#e9f3fe",
    ink: "#0b5cad",
    logo: { file: "alash_coffee.png", width: 872, height: 306 },
    tags: ["Franchise", "Leadgen", "Retail"],
    title: same("Alash Coffee"),
    category: { ru: "Франшиза и retail", kz: "Франшиза және retail", en: "Franchise and retail" },
    summary: {
      ru: "Сайт кофейной франшизы с фокусом на партнёрскую воронку, форматы запуска и сильную leadgen-подачу.",
      kz: "Серіктестік воронкасына, іске қосу форматтарына және leadgen логикасына бағытталған кофейня франшизасының сайты.",
      en: "A coffee franchise website focused on the partner funnel, launch formats and a strong lead-generation flow."
    },
    description: {
      ru: "По данным сайта Alash Coffee, проект продвигает франшизу и партнёрскую модель вокруг кофейных точек, вендинга и островков. Основа подачи — сильный оффер, цифры сети и понятный путь к заявке.",
      kz: "Alash Coffee сайтының мәліметіне сүйенсек, жоба кофейня нүктелері, вендинг және арал форматтары айналасындағы франшиза мен серіктестік моделін ілгерілетеді. Негізгі екпін — күшті оффер, желі көрсеткіштері және өтінімге апаратын түсінікті жол.",
      en: "According to the Alash Coffee website, the project promotes a franchise and partner model around coffee points, vending and island formats. The presentation is built around a strong offer, network metrics and a clear path to the application."
    },
    facts: {
      ru: [
        ["Партнёры сети", ">250"],
        ["Активные точки", ">270"],
        ["Города присутствия", "38"],
        ["Проданных стаканов", ">3 млн"]
      ],
      kz: [
        ["Желі серіктестері", ">250"],
        ["Белсенді нүктелер", ">270"],
        ["Қалалар саны", "38"],
        ["Сатылған стақандар", ">3 млн"]
      ],
      en: [
        ["Network partners", ">250"],
        ["Active locations", ">270"],
        ["Cities", "38"],
        ["Cups sold", ">3 mln"]
      ]
    },
    sections: {
      ru: [
        [
          "Контекст",
          "Alash Coffee продвигает несколько форматов запуска: вендинг, островок, павильон и кофейню. Для такого продукта критично быстро объяснить бизнес-модель и показать доверие к бренду через цифры и социальное доказательство."
        ],
        [
          "Что выделяет проект",
          "Кейс хорошо показывает связку бренда, партнёрской воронки и коммерческого лендинга. На уровне структуры это пример сайта, который работает и как презентация, и как инструмент продаж."
        ]
      ],
      kz: [
        [
          "Контекст",
          "Alash Coffee бірнеше іске қосу форматын ұсынады: вендинг, арал, павильон және кофехана. Мұндай өнім үшін бизнес-модельді тез түсіндіру және брендке сенімді цифрлар мен әлеуметтік дәлел арқылы көрсету маңызды."
        ],
        [
          "Жобаның ерекшелігі",
          "Бұл кейс бренд, серіктестік воронкасы және коммерциялық лендингтің байланысын жақсы көрсетеді. Құрылым тұрғысынан бұл әрі таныстырылым, әрі сату құралы ретінде жұмыс істейтін сайттың мысалы."
        ]
      ],
      en: [
        [
          "Context",
          "Alash Coffee promotes several launch formats: vending, island, pavilion and coffee shop. For this type of product, it is critical to explain the business model quickly and establish trust through metrics and social proof."
        ],
        [
          "What stands out",
          "This case clearly shows the combination of brand presentation, partner funnel and commercial landing page. Structurally, it is a good example of a website that works as both a presentation and a sales tool."
        ]
      ]
    }
  },
  {
    slug: "forpay-kz",
    year: "2026",
    siteUrl: "https://forpay.kz/#ru",
    siteLabel: "forpay.kz",
    accent: "#64b6f7",
    tint: "#eaf5fe",
    ink: "#075985",
    tags: ["Fintech", "Kaspi QR", "Self-service"],
    title: same("ForPay.kz"),
    category: { ru: "Fintech-сервис", kz: "Fintech сервисі", en: "Fintech service" },
    summary: {
      ru: "Сервис подключения Kaspi QR для аппаратов самообслуживания с мониторингом, статистикой и техподдержкой.",
      kz: "Өзіне-өзі қызмет көрсету аппараттарына арналған Kaspi QR қосу сервисі: мониторинг, статистика және техникалық қолдау.",
      en: "A Kaspi QR connection service for self-service machines with monitoring, statistics and technical support."
    },
    description: {
      ru: "По данным сайта ForPay.kz, продукт ориентирован на бизнесы с аппаратами самообслуживания и помогает внедрять Kaspi QR, отслеживать продажи и получать техническое сопровождение.",
      kz: "ForPay.kz сайтының мәліметіне сәйкес, өнім өзіне-өзі қызмет көрсету аппараттары бар бизнеске арналған және Kaspi QR енгізуге, сатылымды бақылауға және техникалық қолдау алуға көмектеседі.",
      en: "According to the ForPay.kz website, the product is aimed at businesses with self-service machines and helps them implement Kaspi QR, track sales and receive technical support."
    },
    facts: {
      ru: [
        ["Продукт", "Kaspi QR для автоматов"],
        ["Функция", "Удалённый мониторинг"],
        ["Функция", "Статистика продаж"],
        ["Поддержка", "Техническое сопровождение"]
      ],
      kz: [
        ["Өнім", "Автоматтарға арналған Kaspi QR"],
        ["Функция", "Қашықтан мониторинг"],
        ["Функция", "Сатылым статистикасы"],
        ["Қолдау", "Техникалық сүйемелдеу"]
      ],
      en: [
        ["Product", "Kaspi QR for machines"],
        ["Feature", "Remote monitoring"],
        ["Feature", "Sales statistics"],
        ["Support", "Technical support"]
      ]
    },
    sections: {
      ru: [
        [
          "Контекст",
          "ForPay.kz работает в нише аппаратов самообслуживания, где важны безналичная оплата, быстрый запуск и стабильное сопровождение. Сайт объясняет ценность сервиса коротко и по делу."
        ],
        [
          "Что выделяет проект",
          "Проект показывает удобный баланс между B2B-подачей и сервисной логикой: оплата, мониторинг и поддержка соединяются в одном понятном продукте."
        ]
      ],
      kz: [
        [
          "Контекст",
          "ForPay.kz өзіне-өзі қызмет көрсету аппараттары сегментінде жұмыс істейді, мұнда қолма-қолсыз төлем, жылдам іске қосу және тұрақты сүйемелдеу маңызды. Сайт сервистің құндылығын қысқа әрі нақты түсіндіреді."
        ],
        [
          "Жобаның ерекшелігі",
          "Жоба B2B ұсыну мен сервистік логиканың жақсы балансын көрсетеді: төлем, мониторинг және қолдау бір түсінікті өнімде біріктірілген."
        ]
      ],
      en: [
        [
          "Context",
          "ForPay.kz operates in the self-service machine niche, where cashless payments, quick setup and stable support are important. The website explains the value of the service clearly and directly."
        ],
        [
          "What stands out",
          "The project shows a strong balance between B2B communication and service logic: payment, monitoring and support are presented as one clear product."
        ]
      ]
    }
  },
  {
    slug: "iifn",
    year: "2026",
    siteUrl: "https://iifn.kz/ru",
    siteLabel: "iifn.kz",
    accent: "#c9ab4a",
    tint: "#f8f2e1",
    ink: "#73560b",
    tags: ["Education", "Research", "Institution"],
    title: { ru: "ИИФН", kz: "ИИФН", en: "IIFN" },
    category: { ru: "Образование и исследования", kz: "Білім және зерттеу", en: "Education and research" },
    summary: {
      ru: "Сайт института, объединяющего обучение, исследования и практику в инженерии, программировании и робототехнике.",
      kz: "Инженерия, бағдарламалау және робототехника салаларындағы оқу, зерттеу және практиканы біріктіретін институттың сайты.",
      en: "A website for an institute that combines education, research and practice in engineering, programming and robotics."
    },
    description: {
      ru: "По данным сайта iifn.kz, ИИФН позиционируется как Институт Информационных Фундаментальных Технологий с направлениями в образовании, исследованиях, конференциях и журналах.",
      kz: "iifn.kz сайтының мәліметіне сәйкес, ИИФН білім, зерттеу, конференциялар және журналдар бағыттары бар Ақпараттық іргелі технологиялар институты ретінде ұсынылады.",
      en: "According to iifn.kz, IIFN is positioned as the Institute of Information Fundamental Technologies with directions in education, research, conferences and journals."
    },
    facts: {
      ru: [
        ["Формат", "Институт / EdTech"],
        ["Направления", "Инженерия и программирование"],
        ["Дополнительно", "Конференции и журналы"],
        ["Фокус", "Практика и исследования"]
      ],
      kz: [
        ["Формат", "Институт / EdTech"],
        ["Бағыттар", "Инженерия және бағдарламалау"],
        ["Қосымша", "Конференциялар мен журналдар"],
        ["Фокус", "Практика және зерттеу"]
      ],
      en: [
        ["Format", "Institute / EdTech"],
        ["Directions", "Engineering and programming"],
        ["Also", "Conferences and journals"],
        ["Focus", "Practice and research"]
      ]
    },
    sections: {
      ru: [
        [
          "Контекст",
          "ИИФН сочетает образовательную подачу и исследовательский контент. На сайте есть разделы об институте, конференциях, журналах и новостях, поэтому структура должна удерживать доверие и ясную навигацию."
        ],
        [
          "Что выделяет проект",
          "Этот кейс показывает работу с институциональным сайтом, где важно одновременно передать академическую серьёзность и современный технологичный характер."
        ]
      ],
      kz: [
        [
          "Контекст",
          "ИИФН білім беру мазмұны мен зерттеу контентін біріктіреді. Сайтта институт, конференциялар, журналдар және жаңалықтар туралы бөлімдер бар, сондықтан құрылым сенім мен түсінікті навигацияны ұстауы керек."
        ],
        [
          "Жобаның ерекшелігі",
          "Бұл кейс академиялық салмақ пен заманауи технологиялық мінезді қатар жеткізу маңызды болатын институционалдық сайтпен жұмысты көрсетеді."
        ]
      ],
      en: [
        [
          "Context",
          "IIFN combines educational presentation with research content. The site includes sections about the institute, conferences, journals and news, so the structure has to maintain trust and clear navigation."
        ],
        [
          "What stands out",
          "This case demonstrates work on an institutional website where academic credibility and a modern technology-driven character must coexist."
        ]
      ]
    }
  }
];
