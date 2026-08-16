// Each category is an ordered list of items. price is language-invariant (numbers).
// name/sub are translated per language below in menuText.
const menuData = {
  kofe: [
    { id: 'americano', price: '20 000' },
    { id: 'espresso', price: '15 000' },
    { id: 'cappuccino', price: '25 000' },
    { id: 'latte', price: '25 000' },
    { id: 'icecappuccino', price: '25 000' },
    { id: 'iceamericano', price: '22 000' },
    { id: 'iceblatte', price: '25 000' },
    { id: 'turkkahvesi', price: '15 000' }
  ],
  choy: [
    { id: 'malina', price: '30 000' },
    { id: 'barbaris', price: '30 000' },
    { id: 'imbir', price: '30 000' },
    { id: 'karkade', price: '30 000' },
    { id: 'limonyalpiz', price: '25 000' },
    { id: 'olmakarista', price: '30 000' },
    { id: 'shipovnik', price: '25 000' },
    { id: 'turkchoyi', price: "5 000 / 35 000 / 50 000", hasSub: true }
  ],
  mangal: [
    { id: 'kuzushish', price: '79 000' },
    { id: 'urfa', price: '75 000' },
    { id: 'adana', price: '75 000' },
    { id: 'kuzupirzola', price: '128 000' },
    { id: 'goshtliassorti', price: '352 000', hasSub: true },
    { id: 'tovuqassorti', price: '185 000', hasSub: true },
    { id: 'streployin', price: '128 000' },
    { id: 'ribeye', price: '158 000' },
    { id: 'tbone', price: '159 000' },
    { id: 'tomahawk', price: '178 000' },
    { id: 'chedarlipirzola', price: '179 000' },
    { id: 'chedarlibonfile', price: '174 000' },
    { id: 'manisakebab', price: '97 000' },
    { id: 'altiezmelikebab', price: '87 000' },
    { id: 'alinaziktovuq', price: '62 000' },
    { id: 'alinazikkuzu', price: '105 000' },
    { id: 'kasharlikofte', price: '85 000' },
    { id: 'tovuqkofte', price: '49 000' },
    { id: 'izgarakofte', price: '80 000' },
    { id: 'chigkofte', price: '59 000' }
  ],
  doner: [
    { id: 'iskander', price: '93 000' },
    { id: 'superiskander', price: '116 000' },
    { id: 'beytisarma', price: '98 000' },
    { id: 'tandirbeyti', price: '102 000' },
    { id: 'barakalidoner', price: '265 000', hasSub: true },
    { id: 'donarburger', price: '59 000' },
    { id: 'makkonburger', price: '69 000' },
    { id: 'kuzukiremit', price: '86 000' },
    { id: 'kasharlikoftekiremit', price: '82 000' },
    { id: 'tovuqkiremit', price: '55 000' },
    { id: 'koftekiremit', price: '79 000' }
  ],
  pizza: [
    { id: 'peperoni', price: '106 000 / 157 000' },
    { id: 'tovuqli', price: '89 000 / 130 000' },
    { id: 'tushyonka', price: '139 000 / 207 000' },
    { id: 'margarita', price: '75 000 / 125 000' },
    { id: 'sujuklipide', price: '62 000' },
    { id: 'kasharlipide', price: '52 000' },
    { id: 'kushbashikasharlipide', price: '89 000' },
    { id: 'qiymalipide', price: '48 000' }
  ],
  shirin: [
    { id: 'klassikbaklava', price: '15 000' },
    { id: 'sutlibaklava', price: '17 000' },
    { id: 'tralicha', price: '20 000' },
    { id: 'havuchdilim', price: '35 000' },
    { id: 'dubayball', price: '42 000' },
    { id: 'dubayballkatta', price: '56 000', hasSub: true },
    { id: 'dubaychizkeyki', price: '55 000' },
    { id: 'klassikkunafe', price: '50 000' },
    { id: 'makkonkunafe', price: '60 000' },
    { id: 'fistikzadekunafe', price: '65 000' }
  ],
  garner: [
    { id: 'ajiliezme', price: '15 000' },
    { id: 'haydari', price: '15 000' },
    { id: 'qizilsous', price: '4 000' },
    { id: 'ball', price: '4 000' },
    { id: 'chilisous', price: '4 000' },
    { id: 'oqsous', price: '4 000' },
    { id: 'qalampir', price: '7 000' }
  ]
};

const menuText = {
  uz: {
    americano:{name:"Americano"}, espresso:{name:"Espresso"}, cappuccino:{name:"Cappuccino"}, latte:{name:"Latte"},
    icecappuccino:{name:"Ice cappuccino"}, iceamericano:{name:"Ice Americano"}, iceblatte:{name:"Ice blue latte"}, turkkahvesi:{name:"Turk kahvesi"},
    malina:{name:"Malina"}, barbaris:{name:"Barbaris"}, imbir:{name:"Imbir"}, karkade:{name:"Karkade"},
    limonyalpiz:{name:"Limon & Yalpiz"}, olmakarista:{name:"Olma & karista"}, shipovnik:{name:"Shipovnik"},
    turkchoyi:{name:"Turk choyi", sub:"choynik hajmi bo'yicha"},
    kuzushish:{name:"Kuzu shish"}, urfa:{name:"Urfa"}, adana:{name:"Adana"}, kuzupirzola:{name:"Kuzu pirzola"},
    goshtliassorti:{name:"Go'shtli assorti", sub:"3-4 kishilik"}, tovuqassorti:{name:"Tovuq assorti", sub:"3-4 kishilik"},
    streployin:{name:"Streployin"}, ribeye:{name:"Ribeye"}, tbone:{name:"T-bone"}, tomahawk:{name:"Tomahawk"},
    chedarlipirzola:{name:"Chedarli pirzola"}, chedarlibonfile:{name:"Chedarli bon file"},
    manisakebab:{name:"Manisa kebab"}, altiezmelikebab:{name:"Alti ezmeli kebab"}, alinaziktovuq:{name:"Alinazik tovuq"}, alinazikkuzu:{name:"Alinazik kuzu"},
    kasharlikofte:{name:"Kasharli kofte"}, tovuqkofte:{name:"Tovuq kofte"}, izgarakofte:{name:"Izgara kofte"}, chigkofte:{name:"Chig kofte"},
    iskander:{name:"Iskander"}, superiskander:{name:"Super Iskander"}, beytisarma:{name:"Beyti sarma"}, tandirbeyti:{name:"Tandir beyti"},
    barakalidoner:{name:"Barakali doner", sub:"3-4 kishilik"}, donarburger:{name:"Donar burger"}, makkonburger:{name:"Makkon burger"},
    kuzukiremit:{name:"Kuzu kiremit"}, kasharlikoftekiremit:{name:"Kasharli kofte kiremit"}, tovuqkiremit:{name:"Tovuq kiremit"}, koftekiremit:{name:"Kofte kiremit"},
    peperoni:{name:"Peperoni"}, tovuqli:{name:"Tovuqli"}, tushyonka:{name:"Tushyonka"}, margarita:{name:"Margarita"},
    sujuklipide:{name:"Sujukli pide"}, kasharlipide:{name:"Kasharli pide"}, kushbashikasharlipide:{name:"Kushbashi kasharli pide"}, qiymalipide:{name:"Qiymali pide"},
    klassikbaklava:{name:"Klassik baklava"}, sutlibaklava:{name:"Sutli baklava"}, tralicha:{name:"Tralicha"}, havuchdilim:{name:"Havuch dilim"},
    dubayball:{name:"Dubay ball"}, dubayballkatta:{name:"Dubay ball", sub:"katta"}, dubaychizkeyki:{name:"Dubay chizkeyki"},
    klassikkunafe:{name:"Klassik kunafe"}, makkonkunafe:{name:"Makkon kunafe"}, fistikzadekunafe:{name:"Fistikzade kunafe"},
    ajiliezme:{name:"Ajili ezme"}, haydari:{name:"Haydari"}, qizilsous:{name:"Qizil sous"}, ball:{name:"Ball"}, chilisous:{name:"Chili sous"}, oqsous:{name:"Oq sous"}, qalampir:{name:"Qalampir"}
  },
  ru: {
    americano:{name:"Американо"}, espresso:{name:"Эспрессо"}, cappuccino:{name:"Капучино"}, latte:{name:"Латте"},
    icecappuccino:{name:"Айс капучино"}, iceamericano:{name:"Айс американо"}, iceblatte:{name:"Айс блю латте"}, turkkahvesi:{name:"Турецкий кофе"},
    malina:{name:"Малина"}, barbaris:{name:"Барбарис"}, imbir:{name:"Имбирь"}, karkade:{name:"Каркаде"},
    limonyalpiz:{name:"Лимон и мята"}, olmakarista:{name:"Яблоко и ягода"}, shipovnik:{name:"Шиповник"},
    turkchoyi:{name:"Турецкий чай", sub:"по объёму чайника"},
    kuzushish:{name:"Шиш из баранины"}, urfa:{name:"Урфа кебаб"}, adana:{name:"Адана кебаб"}, kuzupirzola:{name:"Бараньи рёбрышки"},
    goshtliassorti:{name:"Мясное ассорти", sub:"на 3-4 человек"}, tovuqassorti:{name:"Куриное ассорти", sub:"на 3-4 человек"},
    streployin:{name:"Стриплойн"}, ribeye:{name:"Рибай"}, tbone:{name:"Ти-бон"}, tomahawk:{name:"Томагавк"},
    chedarlipirzola:{name:"Рёбрышки с чеддером"}, chedarlibonfile:{name:"Стейк с чеддером"},
    manisakebab:{name:"Маниса кебаб"}, altiezmelikebab:{name:"Кебаб с алти эзме"}, alinaziktovuq:{name:"Алиназик с курицей"}, alinazikkuzu:{name:"Алиназик с бараниной"},
    kasharlikofte:{name:"Кёфте с сыром кашар"}, tovuqkofte:{name:"Куриное кёфте"}, izgarakofte:{name:"Кёфте на гриле"}, chigkofte:{name:"Чиг кёфте"},
    iskander:{name:"Искандер"}, superiskander:{name:"Супер Искандер"}, beytisarma:{name:"Бейти сарма"}, tandirbeyti:{name:"Тандыр бейти"},
    barakalidoner:{name:"Баракали донер", sub:"на 3-4 человек"}, donarburger:{name:"Донер бургер"}, makkonburger:{name:"Маккон бургер"},
    kuzukiremit:{name:"Баранина в кирамите"}, kasharlikoftekiremit:{name:"Кёфте с сыром в кирамите"}, tovuqkiremit:{name:"Курица в кирамите"}, koftekiremit:{name:"Кёфте в кирамите"},
    peperoni:{name:"Пепперони"}, tovuqli:{name:"Куриная"}, tushyonka:{name:"Тушёнка"}, margarita:{name:"Маргарита"},
    sujuklipide:{name:"Пиде с суджуком"}, kasharlipide:{name:"Пиде с сыром кашар"}, kushbashikasharlipide:{name:"Пиде кушбаши с сыром"}, qiymalipide:{name:"Пиде с фаршем"},
    klassikbaklava:{name:"Классическая пахлава"}, sutlibaklava:{name:"Молочная пахлава"}, tralicha:{name:"Трайлеча"}, havuchdilim:{name:"Морковный кусочек"},
    dubayball:{name:"Дубайский шар"}, dubayballkatta:{name:"Дубайский шар", sub:"большая"}, dubaychizkeyki:{name:"Дубайский чизкейк"},
    klassikkunafe:{name:"Классическая кунафе"}, makkonkunafe:{name:"Маккон кунафе"}, fistikzadekunafe:{name:"Фисташковая кунафе"},
    ajiliezme:{name:"Аджили эзме"}, haydari:{name:"Хайдари"}, qizilsous:{name:"Красный соус"}, ball:{name:"Масло"}, chilisous:{name:"Чили соус"}, oqsous:{name:"Белый соус"}, qalampir:{name:"Маринованный перец"}
  },
  en: {
    americano:{name:"Americano"}, espresso:{name:"Espresso"}, cappuccino:{name:"Cappuccino"}, latte:{name:"Latte"},
    icecappuccino:{name:"Iced cappuccino"}, iceamericano:{name:"Iced Americano"}, iceblatte:{name:"Blue ice latte"}, turkkahvesi:{name:"Turkish coffee"},
    malina:{name:"Raspberry"}, barbaris:{name:"Barberry"}, imbir:{name:"Ginger"}, karkade:{name:"Hibiscus (karkade)"},
    limonyalpiz:{name:"Lemon & mint"}, olmakarista:{name:"Apple & berry"}, shipovnik:{name:"Rosehip"},
    turkchoyi:{name:"Turkish tea", sub:"by teapot size"},
    kuzushish:{name:"Lamb shish"}, urfa:{name:"Urfa kebab"}, adana:{name:"Adana kebab"}, kuzupirzola:{name:"Lamb chops"},
    goshtliassorti:{name:"Meat platter", sub:"serves 3-4"}, tovuqassorti:{name:"Chicken platter", sub:"serves 3-4"},
    streployin:{name:"Striploin"}, ribeye:{name:"Ribeye"}, tbone:{name:"T-bone"}, tomahawk:{name:"Tomahawk"},
    chedarlipirzola:{name:"Cheddar lamb chops"}, chedarlibonfile:{name:"Cheddar steak"},
    manisakebab:{name:"Manisa kebab"}, altiezmelikebab:{name:"Alti ezme kebab"}, alinaziktovuq:{name:"Alinazik chicken"}, alinazikkuzu:{name:"Alinazik lamb"},
    kasharlikofte:{name:"Kasharli kofte (cheese)"}, tovuqkofte:{name:"Chicken kofte"}, izgarakofte:{name:"Grilled kofte"}, chigkofte:{name:"Chig kofte"},
    iskander:{name:"Iskander"}, superiskander:{name:"Super Iskander"}, beytisarma:{name:"Beyti sarma"}, tandirbeyti:{name:"Tandir beyti"},
    barakalidoner:{name:"Barakali doner", sub:"serves 3-4"}, donarburger:{name:"Doner burger"}, makkonburger:{name:"Makkon burger"},
    kuzukiremit:{name:"Lamb kiremit"}, kasharlikoftekiremit:{name:"Kasharli kofte kiremit"}, tovuqkiremit:{name:"Chicken kiremit"}, koftekiremit:{name:"Kofte kiremit"},
    peperoni:{name:"Pepperoni"}, tovuqli:{name:"Chicken pizza"}, tushyonka:{name:"Tushyonka (beef)"}, margarita:{name:"Margherita"},
    sujuklipide:{name:"Sujuk pide"}, kasharlipide:{name:"Kasharli pide (cheese)"}, kushbashikasharlipide:{name:"Kushbashi kasharli pide"}, qiymalipide:{name:"Minced meat pide"},
    klassikbaklava:{name:"Classic baklava"}, sutlibaklava:{name:"Milk baklava"}, tralicha:{name:"Tralicha"}, havuchdilim:{name:"Carrot slice"},
    dubayball:{name:"Dubai ball"}, dubayballkatta:{name:"Dubai ball", sub:"large"}, dubaychizkeyki:{name:"Dubai cheesecake"},
    klassikkunafe:{name:"Classic kunafe"}, makkonkunafe:{name:"Makkon kunafe"}, fistikzadekunafe:{name:"Pistachio kunafe"},
    ajiliezme:{name:"Ajili ezme (spicy)"}, haydari:{name:"Haydari"}, qizilsous:{name:"Red sauce"}, ball:{name:"Butter"}, chilisous:{name:"Chili sauce"}, oqsous:{name:"White sauce"}, qalampir:{name:"Pickled pepper"}
  }
};

function renderMenu(lang) {
  const texts = menuText[lang] || menuText.uz;
  Object.keys(menuData).forEach(cat => {
    const container = document.querySelector('.menu-list[data-list="' + cat + '"]');
    if (!container) return;
    container.innerHTML = menuData[cat].map(item => {
      const t = texts[item.id] || { name: item.id };
      const subHTML = t.sub ? ' <span class="sub">' + t.sub + '</span>' : '';
      return '<div class="menu-item"><span class="name">' + t.name + subHTML + '</span><span class="dots"></span><span class="price">' + item.price + '</span></div>';
    }).join('');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.menu-list[data-list]')) {
    const savedLang = localStorage.getItem('makkon_lang') || 'uz';
    renderMenu(savedLang);
  }
});
