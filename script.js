/* ==========================================================================
   AURELIO HOTELS & RESORTS — SCRIPT
   Data → Utilities → Feature modules → Init
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * DATA
   * ------------------------------------------------------------------ */
  const HOTELS = [
    { id: 'h1', name: 'Aurelio Santorini Cliffs', location: 'Santorini, Greece', category: 'beach', rating: 4.9, price: 420, img: 'https://images.unsplash.com/photo-1570213489059-0aac6626cade?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'pool', 'spa'], badge: "Editor's Pick" },
    { id: 'h2', name: 'Aurelio Kyoto Garden House', location: 'Kyoto, Japan', category: 'city', rating: 4.8, price: 310, img: 'https://images.unsplash.com/photo-1553653924-39b70295f8da?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'restaurant', 'spa'], badge: 'New' },
    { id: 'h3', name: 'Aurelio Malé Overwater', location: 'Malé, Maldives', category: 'beach', rating: 5.0, price: 890, img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'pool', 'spa'], badge: 'Best Seller' },
    { id: 'h4', name: 'Aurelio Aspen Lodge', location: 'Aspen, Colorado', category: 'mountain', rating: 4.7, price: 540, img: 'https://images.unsplash.com/photo-1518602164578-cd0074062767?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'gym', 'restaurant'], badge: null },
    { id: 'h5', name: 'Aurelio Marrakech Riad', location: 'Marrakech, Morocco', category: 'desert', rating: 4.6, price: 260, img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'pool', 'spa'], badge: null },
    { id: 'h6', name: 'Aurelio Amalfi Terrace', location: 'Amalfi Coast, Italy', category: 'beach', rating: 4.9, price: 610, img: 'https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'pool', 'restaurant'], badge: 'Editor\u2019s Pick' },
    { id: 'h7', name: 'Aurelio Manhattan Skyline', location: 'New York, USA', category: 'city', rating: 4.7, price: 480, img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'gym', 'conference'], badge: null },
    { id: 'h8', name: 'Aurelio Swiss Alpine Chalet', location: 'Zermatt, Switzerland', category: 'mountain', rating: 4.9, price: 720, img: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'spa', 'restaurant'], badge: 'Luxury' },
    { id: 'h9', name: 'Aurelio Cape Town Bay', location: 'Cape Town, South Africa', category: 'beach', rating: 4.5, price: 300, img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'pool', 'gym'], badge: null },
    { id: 'h10', name: 'Aurelio Sahara Dunes Camp', location: 'Merzouga, Morocco', category: 'desert', rating: 4.6, price: 340, img: 'https://images.unsplash.com/photo-1517401258302-8c50f7829b1b?auto=format&fit=crop&w=700&q=80', amenities: ['wifi', 'restaurant', 'spa'], badge: 'New' }
  ];

  const AMENITY_ICON = { wifi: 'fa-wifi', pool: 'fa-person-swimming', spa: 'fa-spa', gym: 'fa-dumbbell', restaurant: 'fa-utensils', conference: 'fa-people-group' };

  const ROOMS = [
    { name: 'Deluxe Room', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80', size: '32 m²', guests: 2, price: 220, desc: 'A refined base camp with a plush king bed, city views, and a marble en-suite bath.' },
    { name: 'Executive Room', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80', size: '46 m²', guests: 2, price: 340, desc: 'Extra square footage, a private lounge nook, and complimentary lounge access.' },
    { name: 'Family Suite', img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=700&q=80', size: '68 m²', guests: 4, price: 480, desc: 'Two connected sleeping areas designed for families who like their own space.' },
    { name: 'Presidential Suite', img: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=700&q=80', size: '120 m²', guests: 4, price: 950, desc: 'A private terrace, dedicated butler service, and the best view in the house.' }
  ];

  const AMENITIES = [
    { icon: 'fa-wifi', name: 'Free WiFi' },
    { icon: 'fa-person-swimming', name: 'Swimming Pool' },
    { icon: 'fa-spa', name: 'Spa & Wellness' },
    { icon: 'fa-dumbbell', name: 'Fitness Studio' },
    { icon: 'fa-utensils', name: 'Fine Dining' },
    { icon: 'fa-shuttle-van', name: 'Airport Shuttle' },
    { icon: 'fa-square-parking', name: 'Valet Parking' },
    { icon: 'fa-people-group', name: 'Conference Hall' },
    { icon: 'fa-concierge-bell', name: 'Room Service' },
    { icon: 'fa-shirt', name: 'Laundry Care' },
    { icon: 'fa-mug-saucer', name: 'Breakfast Included' },
    { icon: 'fa-tv', name: 'Smart TV' }
  ];

  const OFFERS = [
    { tag: 'Save 20%', title: 'Early Bird Getaway', desc: 'Book 60 days ahead and save on any beach property.', img: 'https://images.unsplash.com/photo-1519449556851-5720b33024e7?auto=format&fit=crop&w=700&q=80' },
    { tag: '3 Nights, Pay 2', title: 'Mountain Escape', desc: 'A third night on us at select alpine lodges.', img: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&w=700&q=80' },
    { tag: 'Free Spa Day', title: 'Wellness Package', desc: 'Complimentary spa access with any suite booking.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80' }
  ];

  const GALLERY = [
    { img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=80', h: 260, cap: 'Golden hour, poolside' },
    { img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=700&q=80', h: 340, cap: 'Deluxe room detail' },
    { img: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=700&q=80', h: 220, cap: 'Spa & wellness' },
    { img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=700&q=80', h: 300, cap: 'Aurelio Amalfi Terrace' },
    { img: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=700&q=80', h: 250, cap: 'Evening dining' },
    { img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=700&q=80', h: 320, cap: 'Cape Town Bay' },
    { img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=80', h: 240, cap: 'Executive suite' },
    { img: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=700&q=80', h: 300, cap: 'Alpine chalet' },
    { img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=700&q=80', h: 280, cap: 'Marrakech riad courtyard' },
    { img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=700&q=80', h: 230, cap: 'Fitness studio' }
  ];

  const TESTIMONIALS = [
    { name: 'Elena Marsh', role: 'Traveled to Santorini', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', rating: 5, quote: 'Every detail felt considered, from the welcome note to the view we didn\u2019t know we needed.' },
    { name: 'Jonah Pierce', role: 'Traveled to Kyoto', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', rating: 5, quote: 'The quietest, most restorative week I\u2019ve had in years. I\u2019m already planning the next one.' },
    { name: 'Amara Osei', role: 'Traveled to Cape Town', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', rating: 4, quote: 'The staff remembered our anniversary without being asked twice. That\u2019s the whole brand, really.' },
    { name: 'Marco Dubois', role: 'Traveled to Zermatt', img: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=200&q=80', rating: 5, quote: 'Woke up to the Matterhorn every morning. Hard to go back to ordinary hotels after this.' }
  ];

  const FAQS = [
    { q: 'What time is check-in and check-out?', a: 'Standard check-in begins at 3:00 PM and check-out is by 11:00 AM. Early check-in and late check-out can be arranged based on availability.' },
    { q: 'Is breakfast included in the room rate?', a: 'Most room categories include a daily breakfast for two. This is confirmed at the time of booking and shown in your payment summary.' },
    { q: 'Can I cancel or modify my reservation?', a: 'Reservations can be modified or cancelled free of charge up to 5 days before check-in. Within 5 days, one night\u2019s rate applies.' },
    { q: 'Do you offer airport transfers?', a: 'Yes, complimentary shuttle service is available at most properties. Add it as an extra service during checkout, or ask your concierge on arrival.' },
    { q: 'Are pets allowed?', a: 'Select properties are pet-friendly. Look for the amenity tag on the hotel listing, or contact us directly to confirm before booking.' }
  ];

  const SERVICES = [
    { id: 'breakfast', name: 'Daily Breakfast', price: 18 },
    { id: 'transfer', name: 'Airport Transfer', price: 45 },
    { id: 'spa', name: 'Spa Access Pass', price: 60 },
    { id: 'lateCheckout', name: 'Late Check-out', price: 25 }
  ];

  const COUPONS = { AURELIO10: 0.10, WELCOME15: 0.15, GOLD20: 0.20 };

  /* ------------------------------------------------------------------ *
   * UTILITIES
   * ------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const fmt = n => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  const stars = n => Array.from({ length: 5 }, (_, i) => `<i class="fa-${i < n ? 'solid' : 'regular'} fa-star"></i>`).join('');

  function showToast(message, icon = 'fa-circle-check') {
    const stack = $('#toastStack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 400);
    }, 3400);
  }

  function attachRipple(selector) {
    document.addEventListener('click', e => {
      const btn = e.target.closest(selector);
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.style.position = btn.style.position || 'relative';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  }

  /* ------------------------------------------------------------------ *
   * LOADER
   * ------------------------------------------------------------------ */
  window.addEventListener('load', () => {
    setTimeout(() => $('#loader').classList.add('is-hidden'), 500);
  });

  /* ------------------------------------------------------------------ *
   * STICKY NAV + MOBILE MENU
   * ------------------------------------------------------------------ */
  function initNav() {
    const nav = $('#siteNav');
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const burger = $('#navBurger');
    const mobile = $('#navMobile');
    burger.addEventListener('click', () => {
      const open = mobile.classList.toggle('is-open');
      burger.classList.toggle('is-active', open);
      burger.setAttribute('aria-expanded', open);
    });
    $$('.nav__mobile-link').forEach(a => a.addEventListener('click', () => {
      mobile.classList.remove('is-open');
      burger.classList.remove('is-active');
    }));

    // active link highlight
    const sections = $$('main section[id], main#home');
    const links = $$('.nav__link');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => obs.observe(s));
  }

  /* ------------------------------------------------------------------ *
   * DARK / LIGHT MODE
   * ------------------------------------------------------------------ */
  function initTheme() {
    const toggle = $('#themeToggle');
    const icon = toggle.querySelector('i');
    const saved = localStorage.getItem('aurelio-theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      icon.className = 'fa-solid fa-sun';
    }
    toggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        icon.className = 'fa-solid fa-moon';
        localStorage.setItem('aurelio-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.className = 'fa-solid fa-sun';
        localStorage.setItem('aurelio-theme', 'dark');
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * SCROLL REVEAL + COUNTERS
   * ------------------------------------------------------------------ */
  function initReveal() {
    const items = $$('.reveal-up');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('is-visible'), delay * 120);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(el => obs.observe(el));
  }

  function initCardReveal(selector) {
    const items = $$(selector);
    const obs = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), i % 8 * 70);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(el => obs.observe(el));
  }

  function initCounters() {
    const counters = $$('.counter-num');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString('en-US') + (progress === 1 ? suffix : '');
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(c => obs.observe(c));
  }

  /* ------------------------------------------------------------------ *
   * BOOKING BAR (hero) — guest popover + dates + submit
   * ------------------------------------------------------------------ */
  function initBookingBar() {
    const toggle = $('#guestToggle');
    const popover = $('#guestPopover');
    const done = $('#guestDone');
    const summary = $('#guestSummary');
    let adults = 2, children = 0;

    toggle.addEventListener('click', () => popover.classList.toggle('is-open'));
    done.addEventListener('click', () => popover.classList.remove('is-open'));
    document.addEventListener('click', e => {
      if (!e.target.closest('.booking-bar__field--guests')) popover.classList.remove('is-open');
    });

    $$('.counter__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.counter;
        const op = btn.dataset.op;
        if (type === 'adults') {
          adults = Math.max(1, Math.min(8, adults + (op === 'inc' ? 1 : -1)));
          $('#adultsCount').textContent = adults;
        } else {
          children = Math.max(0, Math.min(6, children + (op === 'inc' ? 1 : -1)));
          $('#childrenCount').textContent = children;
        }
        summary.textContent = `${adults} Adult${adults > 1 ? 's' : ''}, ${children} Child${children !== 1 ? 'ren' : ''}`;
      });
    });

    const checkin = $('#bbCheckin');
    const checkout = $('#bbCheckout');
    const today = new Date().toISOString().split('T')[0];
    checkin.min = today;
    checkin.addEventListener('change', () => { checkout.min = checkin.value; });

    $('#bookingBar').addEventListener('submit', e => {
      e.preventDefault();
      if (checkout.value && checkin.value && checkout.value <= checkin.value) {
        showToast('Check-out must be after check-in.', 'fa-circle-exclamation');
        return;
      }
      const dest = $('#bbDestination').value || 'Anywhere';
      showToast(`Searching stays in ${dest}\u2026`, 'fa-magnifying-glass');
      $('#hotels').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------ *
   * FEATURED HOTELS — render, filter, sort, favorite
   * ------------------------------------------------------------------ */
  const favorites = new Set();

  function hotelCardHTML(hotel) {
    const amenityIcons = hotel.amenities.map(a => `<span><i class="fa-solid ${AMENITY_ICON[a]}"></i></span>`).join('');
    return `
    <article class="hotel-card" data-category="${hotel.category}" data-price="${hotel.price}" data-rating="${hotel.rating}">
      <div class="hotel-card__media">
        <img src="${hotel.img}" alt="${hotel.name}" loading="lazy">
        ${hotel.badge ? `<span class="hotel-card__badge">${hotel.badge}</span>` : ''}
        <button class="hotel-card__fav ${favorites.has(hotel.id) ? 'is-active' : ''}" data-fav="${hotel.id}" aria-label="Save to favorites"><i class="fa-${favorites.has(hotel.id) ? 'solid' : 'regular'} fa-heart"></i></button>
      </div>
      <div class="hotel-card__body">
        <div class="hotel-card__top">
          <h3 class="hotel-card__name">${hotel.name}</h3>
          <span class="hotel-card__rating"><i class="fa-solid fa-star"></i> ${hotel.rating}</span>
        </div>
        <p class="hotel-card__location"><i class="fa-solid fa-location-dot"></i> ${hotel.location}</p>
        <div class="hotel-card__amenities">${amenityIcons}</div>
        <div class="hotel-card__foot">
          <p class="hotel-card__price">${fmt(hotel.price)} <span>/ night</span></p>
          <button class="btn btn--gold hotel-card__book" data-book-hotel="${hotel.id}">Book Now</button>
        </div>
      </div>
    </article>`;
  }

  function renderHotels(list) {
    const grid = $('#hotelGrid');
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-hotel"></i>No hotels match these filters just yet.</div>`;
      return;
    }
    grid.innerHTML = list.map(hotelCardHTML).join('');
    initCardReveal('.hotel-card');
  }

  function initHotels() {
    // skeleton first
    const grid = $('#hotelGrid');
    grid.innerHTML = Array.from({ length: 8 }).map(() => `
      <div class="hotel-card">
        <div class="hotel-card__media skeleton" style="height:200px;"></div>
        <div class="hotel-card__body">
          <div class="skeleton" style="height:18px;width:70%;border-radius:6px;"></div>
          <div class="skeleton" style="height:12px;width:50%;border-radius:6px;margin-top:8px;"></div>
        </div>
      </div>`).join('');

    setTimeout(() => {
      renderHotels(HOTELS);

      let activeFilter = 'all';
      $$('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          $$('.filter-tab').forEach(t => t.classList.remove('is-active'));
          tab.classList.add('is-active');
          activeFilter = tab.dataset.filter;
          applyFilters();
        });
      });

      $('#hotelSort').addEventListener('change', applyFilters);

      function applyFilters() {
        let list = activeFilter === 'all' ? [...HOTELS] : HOTELS.filter(h => h.category === activeFilter);
        const sort = $('#hotelSort').value;
        if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
        if (sort === 'rating-desc') list.sort((a, b) => b.rating - a.rating);
        renderHotels(list);
      }

      grid.addEventListener('click', e => {
        const favBtn = e.target.closest('[data-fav]');
        if (favBtn) {
          const id = favBtn.dataset.fav;
          if (favorites.has(id)) { favorites.delete(id); } else { favorites.add(id); showToast('Saved to your favorites', 'fa-heart'); }
          favBtn.classList.toggle('is-active');
          favBtn.querySelector('i').className = `fa-${favorites.has(id) ? 'solid' : 'regular'} fa-heart`;
          return;
        }
        const bookBtn = e.target.closest('[data-book-hotel]');
        if (bookBtn) openBookingModal(bookBtn.dataset.bookHotel);
      });
    }, 650);
  }

  /* ------------------------------------------------------------------ *
   * ROOM CATEGORIES
   * ------------------------------------------------------------------ */
  function initRooms() {
    const grid = $('#roomGrid');
    grid.innerHTML = ROOMS.map(r => `
      <article class="room-card">
        <div class="room-card__media"><img src="${r.img}" alt="${r.name}" loading="lazy"></div>
        <div class="room-card__body">
          <h3 class="room-card__name">${r.name}</h3>
          <div class="room-card__meta">
            <span><i class="fa-solid fa-ruler-combined"></i> ${r.size}</span>
            <span><i class="fa-solid fa-user-group"></i> ${r.guests} guests</span>
          </div>
          <p class="room-card__desc">${r.desc}</p>
          <div class="room-card__foot">
            <p class="room-card__price">${fmt(r.price)}<span> / night</span></p>
            <button class="btn btn--outline btn--sm" data-book-room="${r.name}">Book</button>
          </div>
        </div>
      </article>`).join('');
    initCardReveal('.room-card');

    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-book-room]');
      if (btn) openBookingModal(null, btn.dataset.bookRoom);
    });
  }

  /* ------------------------------------------------------------------ *
   * AMENITIES
   * ------------------------------------------------------------------ */
  function initAmenities() {
    $('#amenityGrid').innerHTML = AMENITIES.map(a => `
      <div class="amenity-card">
        <i class="fa-solid ${a.icon}"></i>
        <h3>${a.name}</h3>
      </div>`).join('');
    initCardReveal('.amenity-card');
  }

  /* ------------------------------------------------------------------ *
   * OFFERS
   * ------------------------------------------------------------------ */
  function initOffers() {
    $('#offerGrid').innerHTML = OFFERS.map(o => `
      <div class="offer-card">
        <div class="offer-card__media"><img src="${o.img}" alt="${o.title}" loading="lazy"></div>
        <div class="offer-card__body">
          <span class="offer-card__tag">${o.tag}</span>
          <h3 class="offer-card__title">${o.title}</h3>
          <p class="offer-card__desc">${o.desc}</p>
          <button class="btn btn--gold btn--sm" data-open-booking>Claim Offer</button>
        </div>
      </div>`).join('');
    initCardReveal('.offer-card');
  }

  /* ------------------------------------------------------------------ *
   * GALLERY + LIGHTBOX
   * ------------------------------------------------------------------ */
  let lightboxIndex = 0;
  function initGallery() {
    $('#masonryGallery').innerHTML = GALLERY.map((g, i) => `
      <div class="masonry__item" data-index="${i}">
        <img src="${g.img}" alt="${g.cap}" loading="lazy" style="height:${g.h}px;object-fit:cover;">
        <div class="masonry__overlay">${g.cap}</div>
      </div>`).join('');
    initCardReveal('.masonry__item');

    $('#masonryGallery').addEventListener('click', e => {
      const item = e.target.closest('.masonry__item');
      if (item) openLightbox(parseInt(item.dataset.index, 10));
    });

    $('#lightboxClose').addEventListener('click', closeLightbox);
    $('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
    $('#lightboxPrev').addEventListener('click', () => stepLightbox(-1));
    $('#lightboxNext').addEventListener('click', () => stepLightbox(1));
    document.addEventListener('keydown', e => {
      if (!$('#lightbox').classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function openLightbox(index) {
    lightboxIndex = index;
    updateLightbox();
    $('#lightbox').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    $('#lightbox').classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function stepLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + GALLERY.length) % GALLERY.length;
    updateLightbox();
  }
  function updateLightbox() {
    const g = GALLERY[lightboxIndex];
    const img = $('#lightboxImg');
    img.src = g.img.replace('w=700', 'w=1400');
    img.alt = g.cap;
  }

  /* ------------------------------------------------------------------ *
   * TESTIMONIAL SLIDER
   * ------------------------------------------------------------------ */
  function initTestimonials() {
    const track = $('#testimonialTrack');
    const dots = $('#testimonialDots');
    let index = 0;

    track.innerHTML = TESTIMONIALS.map(t => `
      <div class="testimonial-slide">
        <img src="${t.img}" alt="${t.name}" loading="lazy">
        <div class="testimonial-slide__stars">${stars(t.rating)}</div>
        <p class="testimonial-slide__quote">&ldquo;${t.quote}&rdquo;</p>
        <p class="testimonial-slide__name">${t.name}</p>
        <p class="testimonial-slide__role">${t.role}</p>
      </div>`).join('');

    dots.innerHTML = TESTIMONIALS.map((_, i) => `<button data-dot="${i}" aria-label="Go to testimonial ${i + 1}"></button>`).join('');

    const slides = $$('.testimonial-slide', track);
    const dotEls = $$('button', dots);

    function update() {
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
      dotEls.forEach((d, i) => d.classList.toggle('is-active', i === index));
    }
    update();

    $('#testimonialPrev').addEventListener('click', () => { index = (index - 1 + slides.length) % slides.length; update(); resetAuto(); });
    $('#testimonialNext').addEventListener('click', () => { index = (index + 1) % slides.length; update(); resetAuto(); });
    dots.addEventListener('click', e => {
      const btn = e.target.closest('[data-dot]');
      if (!btn) return;
      index = parseInt(btn.dataset.dot, 10);
      update(); resetAuto();
    });

    let auto = setInterval(() => { index = (index + 1) % slides.length; update(); }, 6000);
    function resetAuto() { clearInterval(auto); auto = setInterval(() => { index = (index + 1) % slides.length; update(); }, 6000); }
  }

  /* ------------------------------------------------------------------ *
   * FAQ ACCORDION
   * ------------------------------------------------------------------ */
  function initAccordion() {
    const wrap = $('#accordion');
    wrap.innerHTML = FAQS.map((f, i) => `
      <div class="accordion-item ${i === 0 ? 'is-open' : ''}">
        <button class="accordion-item__q"><span>${f.q}</span><i class="fa-solid fa-plus"></i></button>
        <div class="accordion-item__a"><p>${f.a}</p></div>
      </div>`).join('');

    $$('.accordion-item', wrap).forEach(item => {
      const q = $('.accordion-item__q', item);
      const a = $('.accordion-item__a', item);
      if (item.classList.contains('is-open')) a.style.maxHeight = a.scrollHeight + 'px';
      q.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        $$('.accordion-item', wrap).forEach(other => {
          other.classList.remove('is-open');
          $('.accordion-item__a', other).style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('is-open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * CONTACT FORM + NEWSLETTER
   * ------------------------------------------------------------------ */
  function initForms() {
    $('#contactForm').addEventListener('submit', e => {
      e.preventDefault();
      showToast('Message sent — we\u2019ll reply within one business day.', 'fa-paper-plane');
      e.target.reset();
    });
    $('#newsletterForm').addEventListener('submit', e => {
      e.preventDefault();
      showToast('Subscribed! Watch your inbox for offers.', 'fa-envelope-circle-check');
      e.target.reset();
    });
  }

  /* ------------------------------------------------------------------ *
   * BACK TO TOP + FLOATING BOOK BUTTON
   * ------------------------------------------------------------------ */
  function initFloatingButtons() {
    const backToTop = $('#backToTop');
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    $('#floatingBook').addEventListener('click', () => openBookingModal());
    $('#navBookBtn').addEventListener('click', () => openBookingModal());
    $('#navMobileBookBtn').addEventListener('click', () => { $('#navMobile').classList.remove('is-open'); openBookingModal(); });
    $('#heroExploreBtn').addEventListener('click', () => $('#hotels').scrollIntoView({ behavior: 'smooth' }));
    document.addEventListener('click', e => {
      if (e.target.closest('[data-open-booking]')) openBookingModal();
    });
  }

  /* ------------------------------------------------------------------ *
   * BOOKING MODAL — multi-step, price calculator, coupon, confirmation
   * ------------------------------------------------------------------ */
  let selectedServices = new Set();
  let appliedDiscount = 0;

  function populateHotelSelect() {
    $('#modHotel').innerHTML = HOTELS.map(h => `<option value="${h.id}">${h.name} — ${fmt(h.price)}/night</option>`).join('');
  }

  function populateServiceGrid() {
    $('#serviceGrid').innerHTML = SERVICES.map(s => `
      <label class="service-item" data-service="${s.id}">
        <input type="checkbox" value="${s.id}">
        <span class="service-item__name">${s.name}</span>
        <span class="service-item__price">+${fmt(s.price)}</span>
      </label>`).join('');

    $$('.service-item').forEach(item => {
      item.addEventListener('click', e => {
        if (e.target.tagName !== 'INPUT') { const cb = $('input', item); cb.checked = !cb.checked; }
        const id = item.dataset.service;
        const checked = $('input', item).checked;
        item.classList.toggle('is-checked', checked);
        if (checked) selectedServices.add(id); else selectedServices.delete(id);
      });
    });
  }

  function nightsBetween(inDate, outDate) {
    const a = new Date(inDate), b = new Date(outDate);
    const diff = (b - a) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  }

  function goToStep(step) {
    $$('.booking-step').forEach(s => s.classList.toggle('is-active', s.dataset.step === String(step)));
    $$('.step', $('#bookingSteps')).forEach(s => {
      const n = parseInt(s.dataset.step, 10);
      s.classList.toggle('is-active', n === step);
      s.classList.toggle('is-done', n < step);
    });
    if (step === 3) renderSummary();
  }

  function renderSummary() {
    const hotelId = $('#modHotel').value;
    const hotel = HOTELS.find(h => h.id === hotelId) || HOTELS[0];
    const [roomName, roomPriceStr] = $('#modRoom').value.split('|');
    const roomPrice = parseInt(roomPriceStr, 10);
    const nights = Math.max(1, nightsBetween($('#modCheckin').value, $('#modCheckout').value));
    const servicesTotal = [...selectedServices].reduce((sum, id) => sum + SERVICES.find(s => s.id === id).price, 0);
    const roomSubtotal = roomPrice * nights;
    const subtotal = roomSubtotal + servicesTotal;
    const discount = subtotal * appliedDiscount;
    const total = subtotal - discount;

    $('#summaryCard').innerHTML = `
      <div class="summary-card__row"><span>${hotel.name}</span><strong>${roomName}</strong></div>
      <div class="summary-card__row"><span>${nights} night${nights > 1 ? 's' : ''} \u00d7 ${fmt(roomPrice)}</span><strong>${fmt(roomSubtotal)}</strong></div>
      ${servicesTotal ? `<div class="summary-card__row"><span>Extra services</span><strong>${fmt(servicesTotal)}</strong></div>` : ''}
      ${appliedDiscount ? `<div class="summary-card__row"><span>Discount (${Math.round(appliedDiscount * 100)}%)</span><strong>&minus;${fmt(discount)}</strong></div>` : ''}
      <div class="summary-card__total"><span>Total</span><span>${fmt(total)}</span></div>`;
  }

  function openBookingModal(hotelId, roomName) {
    if (hotelId) $('#modHotel').value = hotelId;
    if (roomName) {
      const opt = $$('#modRoom option').find(o => o.value.startsWith(roomName));
      if (opt) $('#modRoom').value = opt.value;
    }
    selectedServices = new Set();
    appliedDiscount = 0;
    $('#modCoupon').value = '';
    $('#couponMsg').textContent = '';
    $$('.service-item').forEach(i => { i.classList.remove('is-checked'); $('input', i).checked = false; });
    goToStep(1);
    $('#bookingModalOverlay').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeBookingModal() {
    $('#bookingModalOverlay').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initBookingModal() {
    populateHotelSelect();
    populateServiceGrid();

    const checkin = $('#modCheckin');
    const checkout = $('#modCheckout');
    const today = new Date().toISOString().split('T')[0];
    checkin.min = today;
    checkin.addEventListener('change', () => { checkout.min = checkin.value; });

    $('#bookingModalClose').addEventListener('click', closeBookingModal);
    $('#bookingModalOverlay').addEventListener('click', e => { if (e.target.id === 'bookingModalOverlay') closeBookingModal(); });

    $$('[data-next]').forEach(btn => btn.addEventListener('click', () => {
      const target = parseInt(btn.dataset.next, 10);
      if (target === 2) {
        const err = $('#dateError');
        if (!checkin.value || !checkout.value || checkout.value <= checkin.value) {
          err.hidden = false;
          return;
        }
        err.hidden = true;
      }
      goToStep(target);
    }));
    $$('[data-prev]').forEach(btn => btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.prev, 10))));

    $('#applyCoupon').addEventListener('click', () => {
      const code = $('#modCoupon').value.trim().toUpperCase();
      const msg = $('#couponMsg');
      if (COUPONS[code]) {
        appliedDiscount = COUPONS[code];
        msg.style.color = '#2f8f4e';
        msg.textContent = `Code applied — ${Math.round(appliedDiscount * 100)}% off.`;
        showToast('Coupon applied successfully', 'fa-tag');
      } else if (code) {
        appliedDiscount = 0;
        msg.style.color = '#d0475a';
        msg.textContent = 'That code isn\u2019t valid. Try AURELIO10, WELCOME15, or GOLD20.';
      }
    });

    $('#bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      closeBookingModal();
      $('#confirmRef').textContent = 'AU-' + Math.floor(100000 + Math.random() * 900000);
      $('#confirmOverlay').classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });

    $('#confirmClose').addEventListener('click', () => {
      $('#confirmOverlay').classList.remove('is-open');
      document.body.style.overflow = '';
      $('#bookingForm').reset();
    });
  }

  /* ------------------------------------------------------------------ *
   * INIT
   * ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    $('#year').textContent = new Date().getFullYear();

    initNav();
    initTheme();
    initBookingBar();
    initHotels();
    initRooms();
    initAmenities();
    initOffers();
    initGallery();
    initTestimonials();
    initAccordion();
    initForms();
    initFloatingButtons();
    initBookingModal();
    initReveal();
    initCounters();
    attachRipple('.btn');
  });
})();
