/* تعاملات اصلی پروژه میهن - JavaScript خالص */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // منوی موبایل و جستجو
  const menuToggle = $('#menuToggle'), mobileMenu = $('#mobileMenu');
  const searchToggle = $('#searchToggle'), searchPanel = $('#searchPanel');
  menuToggle?.addEventListener('click', () => {
    const opening = mobileMenu?.classList.contains('hidden');
    mobileMenu?.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(Boolean(opening)));
    searchPanel?.classList.add('hidden');
  });
  searchToggle?.addEventListener('click', () => {
    searchPanel?.classList.toggle('hidden');
    mobileMenu?.classList.add('hidden');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (!searchPanel?.classList.contains('hidden')) $('#siteSearch')?.focus();
  });
  $$('.menu-link').forEach(link => link.addEventListener('click', () => {
    mobileMenu?.classList.add('hidden'); menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  // اسلایدر اصلی
  const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll("#slideDots button")];
let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle("opacity-100", i === currentSlide);
    slide.classList.toggle("opacity-0", i !== currentSlide);
  });
  dots.forEach((dot, i) => {
    dot.className = i === currentSlide
      ? "h-2.5 w-8 rounded-full bg-white"
      : "h-2.5 w-2.5 rounded-full bg-white/50";
  });
}
function startSlider() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => showSlide(currentSlide + 1), 5500);
}
document.querySelector("#nextSlide").addEventListener("click", () => {
  showSlide(currentSlide + 1); startSlider();
});
document.querySelector("#prevSlide").addEventListener("click", () => {
  showSlide(currentSlide - 1); startSlider();
});
dots.forEach((dot, index) => dot.addEventListener("click", () => {
  showSlide(index); startSlider();
}));
startSlider();



//انیمسشن جایزه
document.addEventListener("DOMContentLoaded", () => {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.remove("opacity-0", "translate-y-12");

                entry.target.classList.add("opacity-100", "translate-y-0");

                observer.unobserve(entry.target);
            }

        });

    });

    document.querySelectorAll(".reveal").forEach((item) => {
        observer.observe(item);
    });

});
  // اسلایدر جشنواره
  const campaigns = [
    { title: 'دنیای میراکس', desc: 'اسکن کن، بازی کن، برنده شو', info: 'این بخش نمونه‌ای تعاملی از معرفی کمپین و جشنواره‌های میهن است.' },
    { title: 'جشنواره لحظه‌های شیرین', desc: 'با میهن همراه شو و لحظه‌های تازه بساز', info: 'در این نمونه، اسلاید جشنواره با دکمه‌های قبلی و بعدی تغییر می‌کند.' },
    { title: 'جشنواره خانواده میهن', desc: 'همراه خانواده، طعم خاطره‌ها را تازه کن', info: 'محتوای جشنواره در این پروژه آموزشی نمایشی است.' }
  ];
  let campaignIndex = 0;
  const campaignDots = $$('#campaignDots .dot');
  function showCampaign(index) {
    campaignIndex = (index + campaigns.length) % campaigns.length;
    const item = campaigns[campaignIndex];
    if ($('#campaignTitle')) $('#campaignTitle').textContent = item.title;
    if ($('#campaignDesc')) $('#campaignDesc').textContent = item.desc;
    campaignDots.forEach((dot, i) => dot.classList.toggle('active', i === campaignIndex));
    const poster = $('.campaign-poster');
    if (poster) { poster.classList.remove('poster-change'); void poster.offsetWidth; poster.classList.add('poster-change'); }
  }
  $('#campaignNext')?.addEventListener('click', () => showCampaign(campaignIndex + 1));
  $('#campaignPrev')?.addEventListener('click', () => showCampaign(campaignIndex - 1));
  campaignDots.forEach((dot, i) => dot.addEventListener('click', () => showCampaign(i)));

  // پنجره جزئیات
  const modal = $('#modal'), modalTitle = $('#modalTitle'), modalText = $('#modalText');
  function openModal(title, description) {
    if (!modal) return;
    modalTitle.textContent = title || 'جزئیات'; modalText.textContent = description || 'اطلاعات بیشتر در این بخش نمایش داده می‌شود.';
    modal.classList.remove('hidden'); modal.classList.add('flex'); document.body.classList.add('no-scroll');
    $('#modalClose')?.focus();
  }
  function closeModal() { modal?.classList.add('hidden'); modal?.classList.remove('flex'); document.body.classList.remove('no-scroll'); }
  $$('.detail-btn').forEach(button => button.addEventListener('click', () => openModal(button.dataset.title, button.dataset.desc)));
  $$('.news-btn').forEach(button => button.addEventListener('click', () => openModal(button.dataset.title, 'این متن نمونه‌ای برای نمایش عملکرد دکمه ادامه مطلب در پروژه تمرینی است.')));
  $('#campaignInfo')?.addEventListener('click', () => openModal(campaigns[campaignIndex].title, campaigns[campaignIndex].info));
  $('#recipeVideo')?.addEventListener('click', () => openModal('ویدیوی دستور پخت', 'این قسمت در نسخه آموزشی نمایشی است و می‌تواند در نسخه بعدی به ویدیوی واقعی متصل شود.'));
  $('#modalClose')?.addEventListener('click', closeModal); $('#modalOk')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  // انتخاب برندها
  const brandMessage = $('#brandMessage');
  $$('.brand-node').forEach(button => button.addEventListener('click', () => {
    if (brandMessage) brandMessage.textContent = `برند ${button.dataset.brand} از خانواده برندهای نمایش‌داده‌شده در این نمونه است.`;
    $$('.brand-node').forEach(node => node.classList.toggle('chosen', node === button));
  }));

  // انتخاب دستورها با خروج مورب و ورود غذای بعدی
  const recipeItems = {
    iranian: {
      title: 'طعم اصیل غذاهای ایرانی با میهن',
      description: 'با الهام از غذاهای اصیل ایرانی و استفاده از محصولات میهن، طعم دلنشین سفره‌های ایرانی را تازه کنیم.',
      image: 'assets/images/recipe-iranian-thumb.webp',
      alt: 'غذای اصیل ایرانی',
      label: 'غذاهای ایرانی'
    },
    international: {
      title: 'سفر به طعم‌های بین‌المللی',
      description: 'با دستورهای متنوع از سراسر جهان، طعم‌های تازه و هیجان‌انگیز را به آشپزخانه خانه بیاورید.',
      image: 'assets/images/recipe-international-thumb.webp',
      alt: 'غذای بین‌المللی',
      label: 'غذاهای بین‌المللی'
    },
    dessert: {
      title: 'دسرهای شیرین و رنگارنگ',
      description: 'برای دورهمی‌ها و لحظه‌های شیرین، دسرهایی خوش‌طعم و چشم‌نواز آماده کنید.',
      image: 'assets/images/recipe-dessert-thumb.webp',
      alt: 'دسر میوه‌ای',
      label: 'دسرها'
    },
    cakes: {
      title: 'کیک‌های خوشمزه خانگی',
      description: 'با چند ماده ساده و محصولات میهن، کیک‌هایی لطیف و خوش‌عطر برای عصرانه آماده کنید.',
      image: 'assets/images/recipe-cake.webp',
      alt: 'کیک شکلاتی خانگی',
      label: 'کیک‌ها'
    }
  };
  const recipeDisplay = $('#recipeDisplay');
  const recipeTabs = $$('.recipe-tab');
  let recipeChanging = false;
  function selectRecipe(key) {
    const item = recipeItems[key];
    if (!item || !recipeDisplay || recipeChanging) return;
    if (recipeTabs.find(tab => tab.dataset.recipe === key)?.classList.contains('active')) return;
    recipeChanging = true;
    recipeTabs.forEach(tab => {
      const active = tab.dataset.recipe === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    recipeDisplay.classList.remove('recipe-entering');
    recipeDisplay.classList.add('recipe-leaving');
    window.setTimeout(() => {
      const title = $('#recipeTitle');
      const description = $('#recipeDesc');
      const image = $('#recipeImage');
      const label = $('#recipeVisualLabel');
      if (title) title.textContent = item.title;
      if (description) description.textContent = item.description;
      if (image) { image.src = item.image; image.alt = item.alt; }
      if (label) label.textContent = item.label;
      recipeDisplay.classList.remove('recipe-leaving');
      recipeDisplay.classList.add('recipe-entering');
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => recipeDisplay.classList.remove('recipe-entering'));
      });
      window.setTimeout(() => { recipeChanging = false; }, 800);
    }, 720);
  }
  recipeTabs.forEach(button => button.addEventListener('click', () => selectRecipe(button.dataset.recipe)));

  // دسته‌های شهر بستنی
  const iceDescriptions = {
    'بستنی': 'میهن با شبکه‌ای قدرتمند از شعب و نمایندگی‌ها، محصولات متنوع بستنی را در دسترس خانواده‌های ایرانی قرار می‌دهد.',
    'لبنیات': 'دنیای لبنیات میهن با محصولاتی متنوع برای وعده‌های روزانه و سفره خانواده.',
    'نوشیدنی': 'از نوشیدنی‌های متنوع برای لحظه‌های پرانرژی و دورهمی‌های دوست‌داشتنی.'
  };
  const iceVisual = $('#iceCategoryVisual');
  const iceProducts = $$('.ice-cream-container .ice');
  const iceCategoryImages = {
    'بستنی': null,
    'لبنیات': 'assets/images/icon-dairy.2zoitglbcordc.webp',
    'نوشیدنی': 'assets/images/icon-drinks.2iu4wxludkyon.webp'
  };
  $$('.ice-category').forEach(button => button.addEventListener('click', () => {
    $$('.ice-category').forEach(item => item.classList.toggle('active', item === button));
    const category = button.dataset.ice;
    $('#iceTitle').textContent = `شهر ${category}`;
    $('#iceDesc').textContent = iceDescriptions[category] || '';
    const isIceCream = category === 'بستنی';
    iceProducts.forEach(image => image.hidden = !isIceCream);
    if (iceVisual) {
      iceVisual.hidden = isIceCream;
      if (!isIceCream) iceVisual.src = iceCategoryImages[category];
      iceVisual.alt = `نماد شهر ${category}`;
    }
  }));
  $('.ice-category[data-ice="بستنی"]')?.classList.add('active');

  // پخش خودکار ویدیوی پس‌زمینه میراکس؛ ویدیو بی‌صداست و کنترل‌های مرورگر نمایش داده نمی‌شوند.
  const mirexVideo = $('#mirexVideo');
  if (mirexVideo) {
    mirexVideo.muted = true;
    mirexVideo.defaultMuted = true;
    mirexVideo.controls = false;
    const startMirexVideo = () => mirexVideo.play().catch(() => {
      // بعضی مرورگرها پخش خودکار را محدود می‌کنند؛ در این حالت ویدیو poster را نمایش می‌دهد.
    });
    if (mirexVideo.readyState >= 2) startMirexVideo();
    else mirexVideo.addEventListener('canplay', startMirexVideo, { once: true });
  }

  // جستجو و فیلتر محصولات
  const productCards = $$('.product-card');
  let activeFilter = 'all', searchTerm = '';
  function updateProducts() {
    let count = 0;
    productCards.forEach(card => {
      const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
      const textMatches = (card.dataset.name || card.textContent).toLocaleLowerCase('fa').includes(searchTerm);
      const visible = categoryMatches && textMatches;
      card.classList.toggle('hidden', !visible); if (visible) count++;
    });
    $('#noProducts')?.classList.toggle('hidden', count !== 0);
  }
  $$('.filter-btn').forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    $$('.filter-btn').forEach(btn => btn.classList.toggle('active', btn === button)); updateProducts();
  }));
  function runSearch() {
    searchTerm = ($('#siteSearch')?.value || '').trim().toLocaleLowerCase('fa');
    activeFilter = 'all';
    $$('.filter-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.filter === 'all'));
    updateProducts(); $('#icecream-city')?.scrollIntoView({ behavior: 'smooth' }); searchPanel?.classList.add('hidden');
  }
  $('#searchSubmit')?.addEventListener('click', runSearch);
  $('#siteSearch')?.addEventListener('keydown', event => { if (event.key === 'Enter') runSearch(); });

  // فرم آزمایشی؛ اطلاعات به سرور ارسال نمی‌شود.
  $('#contactForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#fullName')?.value.trim() || '';
    const status = $('#formMessage');
    if (status) { status.textContent = `ممنون ${name} عزیز! اطلاعات فرم به‌صورت آزمایشی بررسی شد.`; status.classList.remove('hidden'); status.classList.add('text-green-700'); }
    event.currentTarget.reset();
  });

  // بازگشت به بالا و ظاهرشدن عناصر هنگام اسکرول
  const backToTop = $('#backToTop');
  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('hidden', window.scrollY < 500);
    const orbit = $('#brandOrbit');
    if (orbit && orbit.getBoundingClientRect().top < window.innerHeight * .78) orbit.classList.add('in-view');
  }, { passive: true });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    $$('.reveal').forEach(item => observer.observe(item));
  } else $$('.reveal').forEach(item => item.classList.add('is-visible'));

  // انیمیشن مدار برندها بدون وابستگی به GSAP
  const brandOrbit = $('#brandOrbit');
  if (brandOrbit) {
    const revealBrandOrbit = () => {
      if (brandOrbit.getBoundingClientRect().top < window.innerHeight * .9) brandOrbit.classList.add('in-view');
    };
    revealBrandOrbit();
    window.addEventListener('scroll', revealBrandOrbit, { passive: true });
    if ('IntersectionObserver' in window) {
      const brandObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          brandOrbit.classList.add('in-view');
          brandObserver.disconnect();
        }
      }, { threshold: .01 });
      brandObserver.observe(brandOrbit);
    }
  }
  // بهبود دسترس‌پذیری دکمه‌های اسلایدر و مکان‌نما
  $$('.dot').forEach(dot => { if (!dot.hasAttribute('aria-label')) dot.setAttribute('aria-label', 'انتخاب اسلاید'); });

  // خبرنامه نمایشی: این پروژه به سرویس ارسال ایمیل متصل نیست.
  const newsletterForm = $('#newsletterForm');
  newsletterForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = $('#newsletterEmail');
    const message = $('#newsletterMessage');
    if (!email || !message || !email.checkValidity()) {
      email?.reportValidity();
      return;
    }
    message.textContent = 'ایمیل شما در نسخه نمایشی دریافت شد؛ برای ثبت واقعی باید به سرویس خبرنامه متصل شود.';
    newsletterForm.reset();
  });

})();


 
      let swiper = new Swiper('.mySwiper', {
        spaceBetween: 30,
        effect: 'fade',
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
      });

      const productPlayButton = document.querySelector(".product-play");

const productSwiper = new Swiper(".products-swiper", {

    loop: true,

    speed: 900,

    effect: "slide",

    slidesPerView: 1,

    spaceBetween: 20,

    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    // تغییر محصول با اسکرول موس
    mousewheel: {
        enabled: true,
        sensitivity: 1,
        thresholdDelta: 30,
        releaseOnEdges: true,
    },

    // حرکت با انگشت در موبایل
    touchEventsTarget: "container",

    simulateTouch: true,

    grabCursor: true,

    navigation: {
        nextEl: ".product-next",
        prevEl: ".product-prev",
    },

    pagination: {
        el: ".product-pagination",
        clickable: true,
    },

    on: {
        init: function () {
            productPlayButton?.classList.add("is-playing");
        },

        autoplayStart: function () {
            productPlayButton?.classList.add("is-playing");
        },

        autoplayStop: function () {
            productPlayButton?.classList.remove("is-playing");
        }
    }

});


// دکمه توقف و پخش
productPlayButton?.addEventListener("click", () => {

    if (productSwiper.autoplay.running) {

        productSwiper.autoplay.stop();

    } else {

        productSwiper.autoplay.start();

    }

});

const mihSwiper = new Swiper(".mihSwiper", {
    loop: true,
    speed: 850,
    slidesPerView: 1,
    spaceBetween: 0,
    centeredSlides: false,
    autoplay: { delay: 4500, disableOnInteraction: false },
    navigation: { nextEl: ".mih-next", prevEl: ".mih-prev" },
    pagination: { el: ".mih-pagination", clickable: true },
    on: {
      init: function () { updateMihOverlay(this); },
      slideChangeTransitionStart: function () { updateMihOverlay(this); }
    }
  });

  function updateMihOverlay(swiper) {
    const activeSlide = swiper.slides[swiper.activeIndex];
    if (!activeSlide) return;
    const label = document.querySelector("#mihLabel");
    const title = document.querySelector("#mihTitle");
    const link = document.querySelector("#mihLinkText");
    if (label) label.textContent = activeSlide.dataset.label || "جشنواره‌های میهن";
    if (title) title.textContent = activeSlide.dataset.title || "دنیایی از طعم‌های میهن";
    if (link) link.textContent = activeSlide.dataset.link || "اطلاعات بیشتر";
  }
   