/* Requested interactions layered on top of the original project behavior. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const english = document.documentElement.lang.toLowerCase().startsWith('en');

  // Each product city now has its own four-image display. The source project
  // includes one packaged milk image and two juice images, so those genuine
  // supplied assets are arranged as a compact product group for those cities.
  const assets = {
    iceCream: [
      'assets/images/ice-cornita.2ii22vajpy8gr.webp',
      'assets/images/ice-salar-lemon.0xy5ccmnikuq8.webp',
      'assets/images/ice-salar-strawberry.1z29cdz6ygm5p.webp',
      'assets/images/ice-prima-gold.1r7z94ihr5kba.webp'
    ],
    dairy: [
      'assets/images/milk-strawberry.2ob0kuvievso5.webp',
      'assets/images/milk-strawberry.2ob0kuvievso5.webp',
      'assets/images/milk-strawberry.2ob0kuvievso5.webp',
      'assets/images/milk-strawberry.2ob0kuvievso5.webp'
    ],
    drinks: [
      'assets/images/drink-orange.00s76uo2j50xa.webp',
      'assets/images/1784621274884-i6nbfl0rf8q.webp',
      'assets/images/drink-orange.00s76uo2j50xa.webp',
      'assets/images/1784621274884-i6nbfl0rf8q.webp'
    ]
  };
  const cityNames = english
    ? { 'بستنی':'Ice Cream', 'لبنیات':'Dairy', 'نوشیدنی':'Drinks' }
    : { 'بستنی':'بستنی', 'لبنیات':'لبنیات', 'نوشیدنی':'نوشیدنی' };
  const cityDescriptions = english
    ? {
        'بستنی':'Explore Mihan ice creams, from classic favourites to rich and refreshing flavours.',
        'لبنیات':'Discover Mihan dairy products for everyday meals and family moments.',
        'نوشیدنی':'Explore refreshing Mihan fruit drinks and juices for every moment.'
      }
    : {
        'بستنی':'میهن با شبکه‌ای قدرتمند از شعب و نمایندگی‌ها، محصولات متنوع بستنی را در دسترس خانواده‌های ایرانی قرار می‌دهد.',
        'لبنیات':'دنیای لبنیات میهن با محصولاتی متنوع برای وعده‌های روزانه و سفره خانواده.',
        'نوشیدنی':'از نوشیدنی‌های متنوع میهن برای لحظه‌های پرانرژی و دورهمی‌های دوست‌داشتنی.'
      };
  const alts = english
    ? { 'بستنی':'Mihan ice cream product', 'لبنیات':'Mihan dairy product', 'نوشیدنی':'Mihan fruit drink' }
    : { 'بستنی':'بستنی میهن', 'لبنیات':'محصول لبنی میهن', 'نوشیدنی':'آبمیوه میهن' };

  const showcase = $('#iceProductShowcase');
  const products = $$('.ice-cream-container .ice');
  function showCity(category) {
    if (!showcase || !assets) return;
    const kind = category === 'بستنی' ? 'iceCream' : category === 'لبنیات' ? 'dairy' : 'drinks';
    const images = assets[kind];
    showcase.dataset.activeCategory = category;
    products.forEach((img, index) => {
      img.src = images[index % images.length];
      img.alt = `${alts[category]} ${index + 1}`;
      img.hidden = false;
      img.classList.remove('ice1','ice2','ice3','ice4');
      img.classList.add(`ice${index + 1}`);
    });
    const title = $('#iceTitle');
    const desc = $('#iceDesc');
    if (title) title.textContent = english ? `Mihan ${cityNames[category]} City` : `شهر ${category}`;
    if (desc) desc.textContent = cityDescriptions[category];
    $$('.ice-category').forEach(button => {
      const active = button.dataset.ice === category;
      button.classList.toggle('active', active);
      const parent = button.parentElement;
      if (parent) parent.classList.toggle('opacity-100', active);
      if (parent) parent.classList.toggle('opacity-40', !active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  $$('.ice-category').forEach(button => button.addEventListener('click', () => showCity(button.dataset.ice)));
  if (showcase) showCity('بستنی');

  // The highlight ring follows the active recipe tab, including on narrow screens.
  const tabs = $('#recipeTabs');
  const indicator = $('.recipe-tab-indicator', tabs || document);
  function moveRecipeIndicator() {
    if (!tabs || !indicator) return;
    const active = $('.recipe-tab.active', tabs);
    if (!active) return;
    const x = active.offsetLeft + (active.offsetWidth - indicator.offsetWidth) / 2;
    const y = active.offsetTop - 6;
    indicator.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    indicator.classList.add('is-ready');
  }
  const recipeCopy = {
    iranian: {
      title: 'Authentic Iranian Flavours with Mihan',
      desc: 'Inspired by traditional Iranian cuisine and made with Mihan products, bring the warmth of Persian family dining to your table.',
      label: 'Iranian Cuisine', alt: 'Iranian food'
    },
    international: {
      title: 'A Journey Through International Flavours',
      desc: 'Bring exciting tastes from around the world into your kitchen with a variety of delicious recipes.',
      label: 'International Cuisine', alt: 'International food'
    },
    dessert: {
      title: 'Sweet and Colourful Desserts',
      desc: 'Prepare delicious, eye-catching desserts for gatherings and all of life’s sweet moments.',
      label: 'Desserts', alt: 'Fruit dessert'
    },
    cakes: {
      title: 'Delicious Homemade Cakes',
      desc: 'Use a few simple ingredients and Mihan products to make soft, aromatic cakes for an afternoon treat.',
      label: 'Cakes', alt: 'Homemade chocolate cake'
    }
  };
  const recipeCopyFa = {
    iranian: { title:'طعم اصیل غذاهای ایرانی با میهن', desc:'با الهام از غذاهای اصیل ایرانی و استفاده از محصولات میهن، طعم دلنشین سفره‌های ایرانی را تازه کنیم.', label:'غذاهای ایرانی', alt:'غذای اصیل ایرانی' },
    international: { title:'سفر به طعم‌های بین‌المللی', desc:'با دستورهای متنوع از سراسر جهان، طعم‌های تازه و هیجان‌انگیز را به آشپزخانه خانه بیاورید.', label:'غذاهای بین‌المللی', alt:'غذای بین‌المللی' },
    dessert: { title:'دسرهای شیرین و رنگارنگ', desc:'برای دورهمی‌ها و لحظه‌های شیرین، دسرهایی خوش‌طعم و چشم‌نواز آماده کنید.', label:'دسرها', alt:'دسر میوه‌ای' },
    cakes: { title:'کیک‌های خوشمزه خانگی', desc:'با چند ماده ساده و محصولات میهن، کیک‌هایی لطیف و خوش‌عطر برای عصرانه آماده کنید.', label:'کیک‌ها', alt:'کیک شکلاتی خانگی' }
  };
  function syncRecipeCopy(key) {
    const item = (english ? recipeCopy : recipeCopyFa)[key];
    if (!item) return;
    const title = $('#recipeTitle'), desc = $('#recipeDesc'), label = $('#recipeVisualLabel'), image = $('#recipeImage');
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
    if (label) label.textContent = item.label;
    if (image) image.alt = item.alt;
    moveRecipeIndicator();
  }
  $$('.recipe-tab').forEach(tab => tab.addEventListener('click', () => {
    const key = tab.dataset.recipe;
    window.setTimeout(() => syncRecipeCopy(key), 725);
    moveRecipeIndicator();
  }));
  window.addEventListener('resize', moveRecipeIndicator, { passive:true });
  if (tabs) {
    requestAnimationFrame(() => {
      moveRecipeIndicator();
      if (english) syncRecipeCopy($('.recipe-tab.active', tabs)?.dataset.recipe || 'iranian');
    });
  }

  // Keep the small pieces of live UI in the selected page language.
  if (english) {
    $$('.brand-node').forEach(button => {
      if (button.dataset.brand === 'یوگوست') button.textContent = 'Yougost';
      if (button.dataset.brand === 'رویا') button.textContent = 'Roya';
      if (button.dataset.brand === 'سمفونی') button.textContent = 'Symphony';
      if (button.dataset.brand === 'تپشک') button.textContent = 'Tapeshak';
    });
    const brandNamesEn = { 'یوگوست':'Yougost', 'رویا':'Roya', 'سمفونی':'Symphony', 'تپشک':'Tapeshak' };
    $$('.brand-node').forEach(button => button.addEventListener('click', () => {
      const message = $('#brandMessage');
      const brandName = brandNamesEn[button.dataset.brand] || button.dataset.brand;
      if (message) message.textContent = `${brandName} is one of the brands featured in this Mihan family showcase.`;
    }));
    $('#recipeVideo')?.addEventListener('click', () => {
      const title = $('#modalTitle'), text = $('#modalText');
      if (title) title.textContent = 'Recipe Video';
      if (text) text.textContent = 'This is a demo section. It can be connected to a real recipe video in a future version.';
    });
    $('#newsletterForm')?.addEventListener('submit', () => {
      const message = $('#newsletterMessage');
      if (message) message.textContent = 'Your email was received in this demo. A newsletter service is required for real subscriptions.';
    });
  }
})();
