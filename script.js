// ==========================================
// XIGSAN WEBSITE — LIVE SUPABASE CONTENT
// ==========================================

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const cfg = window.XIGSAN_CONFIG;
const supabaseReady = !!(
  cfg &&
  cfg.supabaseUrl &&
  cfg.supabaseAnonKey &&
  window.supabase
);

const db = supabaseReady
  ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey)
  : null;


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '×' : '☰';
});

navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');

    if (menuToggle) menuToggle.textContent = '☰';
  });
});


// ==========================================
// SCROLL ANIMATIONS
// ==========================================

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));

} else {
  revealItems.forEach(item => item.classList.add('visible'));
}


// ==========================================
// SCROLL PROGRESS
// ==========================================

const progress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  if (!progress) return;

  const max =
    document.documentElement.scrollHeight - window.innerHeight;

  progress.style.width =
    `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;

}, { passive: true });


// ==========================================
// CREATE CONTENT CARDS
// ==========================================

function makeCard(item, category, index) {

  const article = document.createElement('article');

  article.className =
    `${category === 'about' ? 'feature-card' : 'program-card'} reveal visible live-content-card`;

  article.tabIndex = 0;
  article.setAttribute('role', 'button');

  article.setAttribute(
    'aria-label',
    `Read more about ${item.title}`
  );

  if (category === 'about') {

    const icon = document.createElement('div');
    icon.className = 'icon-box';
    icon.textContent = item.icon || '✦';

    const title = document.createElement('h3');
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    const line = document.createElement('span');
    line.className = 'card-line';

    article.append(icon, title, desc, line);

  } else {

    const number = document.createElement('span');
    number.className = 'program-number';

    number.textContent =
      `${String(index + 1).padStart(2, '0')} — XIGSAN SKILLS`;

    const art = document.createElement('div');
    art.className = 'program-art';
    art.textContent = item.icon || '✦';

    const title = document.createElement('h3');
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    article.append(number, art, title, desc);
  }

  const open = () => showContentDetail(item);

  article.addEventListener('click', open);

  article.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });

  return article;
}


// ==========================================
// CONTENT DETAIL POPUP
// ==========================================

function showContentDetail(item) {

  let modal = document.getElementById('xigsanContentModal');

  if (!modal) {

    modal = document.createElement('div');

    modal.id = 'xigsanContentModal';
    modal.className = 'xigsan-modal';

    modal.innerHTML = `
      <div class="xigsan-modal-panel"
           role="dialog"
           aria-modal="true"
           aria-labelledby="xigsanModalTitle">

        <button class="xigsan-modal-close"
                type="button"
                aria-label="Close">×</button>

        <span class="eyebrow">ABOUT XIGSAN</span>

        <h2 id="xigsanModalTitle"></h2>

        <p class="xigsan-modal-description"></p>

        <button class="btn xigsan-modal-action"
                type="button">
          Explore membership ↗
        </button>

      </div>
    `;

    document.body.append(modal);

    modal.addEventListener('click', e => {
      if (
        e.target === modal ||
        e.target.closest('.xigsan-modal-close')
      ) {
        modal.classList.remove('is-open');
      }
    });

    modal.querySelector('.xigsan-modal-action')
      .addEventListener('click', () => {

        modal.classList.remove('is-open');

        document.getElementById('join')
          ?.scrollIntoView({ behavior: 'smooth' });

      });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        modal.classList.remove('is-open');
      }
    });
  }

  modal.querySelector('#xigsanModalTitle').textContent =
    item.title;

  modal.querySelector('.xigsan-modal-description').textContent =
    item.description;

  modal.classList.add('is-open');
}


// ==========================================
// PROFESSIONAL POPUP STYLES
// ==========================================

function addContentStyles() {

  if (document.getElementById('xigsanContentStyles')) return;

  const style = document.createElement('style');

  style.id = 'xigsanContentStyles';

  style.textContent = `

    .live-content-card {
      cursor: pointer;
    }

    .live-content-card:focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: 4px;
    }

    .xigsan-modal {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-items: center;
      padding: 22px;
      background: #020916c9;
      backdrop-filter: blur(9px);
      opacity: 0;
      visibility: hidden;
      transition: opacity .25s, visibility .25s;
    }

    .xigsan-modal.is-open {
      opacity: 1;
      visibility: visible;
    }

    .xigsan-modal-panel {
      position: relative;
      width: min(520px, 100%);
      padding: 34px;
      border: 1px solid #e3c27b66;
      border-radius: 18px;
      background: linear-gradient(145deg,#183453,#091a2d);
      box-shadow: 0 25px 90px #0008;
      transform: translateY(14px);
      transition: transform .25s;
    }

    .xigsan-modal.is-open .xigsan-modal-panel {
      transform: translateY(0);
    }

    .xigsan-modal-panel h2 {
      font-size: clamp(27px,5vw,40px);
      margin: 18px 0 12px;
    }

    .xigsan-modal-description {
      color: var(--muted);
      font-size: 14px;
      line-height: 1.9;
    }

    .xigsan-modal-close {
      position: absolute;
      right: 15px;
      top: 12px;
      border: 0;
      background: transparent;
      color: #fff;
      font-size: 30px;
      cursor: pointer;
    }

    .xigsan-modal-action {
      margin-top: 14px;
    }

  `;

  document.head.append(style);
}


// ==========================================
// LOAD CONTENT FROM SUPABASE
// ==========================================

async function loadSiteContent() {

  if (!db) {
    console.warn(
      'XIGSAN Supabase config not found; showing built-in page content.'
    );
    return;
  }

  const { data, error } = await db
    .from('site_content')
    .select(
      'slug,category,title,description,icon,sort_order'
    )
    .eq('is_active', true)
    .order('sort_order');

  if (error) {
    console.error(
      'Could not load XIGSAN content:',
      error.message
    );
    return;
  }

  const about = (data || []).filter(
    x => x.category === 'about'
  );

  const programs = (data || []).filter(
    x => x.category === 'program'
  );

  const featureGrid =
    document.querySelector('.feature-grid');

  const programGrid =
    document.querySelector('.program-grid');

  if (featureGrid && about.length) {
    featureGrid.replaceChildren(
      ...about.map((x, i) => makeCard(x, 'about', i))
    );
  }

  if (programGrid && programs.length) {
    programGrid.replaceChildren(
      ...programs.map((x, i) => makeCard(x, 'program', i))
    );
  }

  if (about.length || programs.length) {
    addContentStyles();
  }
}

loadSiteContent();


// ==========================================
// ENGLISH / SOMALI LANGUAGE SWITCH
// ==========================================

const translations = {

  en: {
    nav: ['About', 'Programs', 'Community', 'Join us'],

    hero: 'Learn skills.<br><em>Change the world.</em>',

    lead: 'XIGSAN brings students, builders and technology professionals together to learn, create and build a better connected future.',

    join: 'Become a member',
    discover: 'Discover XIGSAN',
    proof: 'The skills for changing the world.',

    about: 'A community for the people <em>building tomorrow.</em>',

    aboutText: 'XIGSAN is a non-profit technology community based in Hargeisa, Somaliland. We create space for learners and experienced professionals to exchange knowledge, build useful skills and collaborate on ideas that matter.',

    programs: 'Skills for a <em>changing world.</em>',

    programText: 'Explore, experiment and develop skills that turn curiosity into capability.',

    community: 'Different journeys.<br><em>One shared direction.</em>',

    communityText: "Whether you're taking your first steps in tech or bringing years of experience, there's room to contribute, learn and grow with XIGSAN.",

    joinTitle: 'Your next chapter <em>starts with a connection.</em>',

    joinText: 'Tell us a little about yourself. Our team will review your application and get in touch.',

    form: 'Join XIGSAN',
    submit: 'Send application'
  },

  so: {
    nav: ['Nagu Saabsan', 'Barnaamijyada', 'Bulshada', 'Nagu soo biir'],

    hero: 'Baro xirfado.<br><em>Adduunka wax ka beddel.</em>',

    lead: 'XIGSAN waxay isu keentaa ardayda, hal-abuurayaasha iyo xirfadlayaasha tignoolajiyadda si ay wax u bartaan, wax u abuuraan una dhisaan mustaqbal isku xidhan.',

    join: 'Xubin noqo',
    discover: 'Baro XIGSAN',
    proof: 'Xirfadaha adduunka wax ka beddela.',

    about: 'Bulsho loogu talagalay dadka <em>dhisaya berrito.</em>',

    aboutText: 'XIGSAN waa bulsho aan faa’iido doon ahayn oo ku saabsan tignoolajiyadda, kuna salaysan Hargeysa, Somaliland. Waxaan abuurnaa fursado ay ardayda iyo xirfadlayaashu ku wadaagaan aqoon, ku dhistaan xirfado, kuna kaashadaan fikrado muhiim ah.',

    programs: 'Xirfadaha <em>adduun isbeddelaya.</em>',

    programText: 'Baadh, tijaabi oo kobci xirfado xiisaha u beddela karti.',

    community: 'Safarro kala duwan.<br><em>Hal jiho oo wadaag ah.</em>',

    communityText: 'Haddii aad hadda tignoolajiyadda bilaabayso ama aad leedahay waayo-aragnimo sannado ah, XIGSAN waxaad ka heli kartaa meel aad wax ku biiriso, wax ku barato kuna korto.',

    joinTitle: 'Cutubkaaga xiga <em>wuxuu ka bilaabmaa xidhiidh.</em>',

    joinText: 'Wax yar nooga sheeg naftaada. Kooxdayadu way eegi doontaa codsigaaga wayna kula soo xidhiidhi doontaa.',

    form: 'Ku soo biir XIGSAN',
    submit: 'Dir codsiga'
  }
};

let currentLanguage = 'en';

const langButton = document.getElementById('lang');

langButton?.addEventListener('click', () => {

  currentLanguage =
    currentLanguage === 'en' ? 'so' : 'en';

  const t = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  langButton.textContent =
    currentLanguage === 'en' ? 'SO' : 'EN';

  navLinks?.querySelectorAll('a').forEach((a, i) => {
    if (t.nav[i]) a.textContent = t.nav[i];
  });

  const set = (selector, value, html = false) => {
    const el = document.querySelector(selector);

    if (el) {
      html
        ? el.innerHTML = value
        : el.textContent = value;
    }
  };

  set('.hero h1', t.hero, true);
  set('.lead', t.lead);
  set('.hero-actions .btn', `${t.join} ↗`);
  set('.text-link', `${t.discover} →`);
  set('.proof', `✦ ${t.proof}`);

  set('#about .section-heading h2', t.about, true);
  set('#about .section-heading p', t.aboutText);

  set('#programs .section-heading h2', t.programs, true);
  set('#programs .section-heading p', t.programText);

  set('.community-band h2', t.community, true);
  set('.community-band p', t.communityText);

  set('.join-copy h2', t.joinTitle, true);
  set('.join-copy > p', t.joinText);

  set('.form-heading h3', t.form);
  set('.submit-label', t.submit);

});


// ==========================================
// MEMBERSHIP APPLICATION
// ==========================================

const form = document.getElementById('apply');
const status = document.getElementById('status');

if (form && status) {

  const submitButton =
    form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async event => {

    event.preventDefault();

    if (!db) {
      status.textContent =
        'The application service is not configured. Please contact abuujama@gmail.com.';
      return;
    }

    submitButton.disabled = true;

    const label =
      submitButton.querySelector('.submit-label');

    const original = label?.textContent;

    if (label) label.textContent = 'Sending…';

    status.textContent = '';

    try {

      const { error } = await db.functions.invoke(
        cfg.applicationFunctionName || 'submit-application',
        {
          body: Object.fromEntries(new FormData(form))
        }
      );

      if (error) throw error;

      status.textContent =
        'Thank you — your application has been received.';

      form.reset();

    } catch (err) {

      console.error('XIGSAN application error:', err);

      status.textContent =
        'We could not submit your application. Please email abuujama@gmail.com.';

    } finally {

      submitButton.disabled = false;

      if (label) {
        label.textContent = original || 'Send application';
      }

    }
/* =========================================
   XIGSAN CARD CLICK FIX
   Works with both HTML and Supabase cards
========================================= */

(function () {
  // Add popup design
  if (!document.getElementById('xigsan-popup-style')) {
    const style = document.createElement('style');
    style.id = 'xigsan-popup-style';

    style.textContent = `
      .feature-card, .program-card {
        cursor: pointer;
      }

      .feature-card:focus-visible,
      .program-card:focus-visible {
        outline: 2px solid #e3c27b;
        outline-offset: 4px;
      }

      .xigsan-info-overlay {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(2, 9, 22, .88);
        backdrop-filter: blur(10px);
        opacity: 0;
        visibility: hidden;
        transition: .25s ease;
      }

      .xigsan-info-overlay.active {
        opacity: 1;
        visibility: visible;
      }

      .xigsan-info-box {
        position: relative;
        width: 100%;
        max-width: 500px;
        padding: 35px;
        border: 1px solid #e3c27b66;
        border-radius: 18px;
        background: linear-gradient(145deg,#183453,#091a2d);
        box-shadow: 0 25px 80px #0008;
        transform: translateY(20px);
        transition: .3s ease;
      }

      .xigsan-info-overlay.active .xigsan-info-box {
        transform: translateY(0);
      }

      .xigsan-info-box h2 {
        color: #f7f8fb;
        font-size: 30px;
        margin: 18px 0;
      }

      .xigsan-info-box p {
        color: #aab8ca;
        line-height: 1.9;
        font-size: 14px;
      }

      .xigsan-info-close {
        position: absolute;
        top: 12px;
        right: 17px;
        border: 0;
        background: none;
        color: #e3c27b;
        font-size: 30px;
        cursor: pointer;
      }

      .xigsan-info-tag {
        color: #e3c27b;
        font-size: 10px;
        letter-spacing: 3px;
      }

      .xigsan-info-link {
        display: inline-block;
        margin-top: 18px;
        padding: 13px 18px;
        border-radius: 8px;
        background: #e3c27b;
        color: #10233b;
        font-weight: bold;
        text-decoration: none;
      }
    `;

    document.head.appendChild(style);
  }

  // Create popup once
  let popup = document.getElementById('xigsanInfoPopup');

  if (!popup) {
    popup = document.createElement('div');
    popup.id = 'xigsanInfoPopup';
    popup.className = 'xigsan-info-overlay';

    popup.innerHTML = `
      <div class="xigsan-info-box" role="dialog"
           aria-modal="true" aria-labelledby="xigsanInfoTitle">

        <button class="xigsan-info-close"
                type="button" aria-label="Close">×</button>

        <span class="xigsan-info-tag">XIGSAN COMMUNITY</span>

        <h2 id="xigsanInfoTitle"></h2>

        <p id="xigsanInfoDescription"></p>

        <a href="#join" class="xigsan-info-link">
          Become a member ↗
        </a>
      </div>
    `;

    document.body.appendChild(popup);
  }

  function closePopup() {
    popup.classList.remove('active');
  }

  function openPopup(card) {
    const title = card.querySelector('h3')?.textContent?.trim();
    const description = card.querySelector('p')?.textContent?.trim();

    if (!title || !description) return;

    document.getElementById('xigsanInfoTitle').textContent = title;
    document.getElementById('xigsanInfoDescription').textContent = description;

    popup.classList.add('active');
  }

  // Event delegation: works for original and database-loaded cards
  document.addEventListener('click', function (event) {
    const card = event.target.closest(
      '.feature-grid .feature-card, .program-grid .program-card'
    );

    if (card) {
      openPopup(card);
      return;
    }

    if (
      event.target === popup ||
      event.target.closest('.xigsan-info-close')
    ) {
      closePopup();
    }
  });

  // Keyboard support
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closePopup();

    if (
      (event.key === 'Enter' || event.key === ' ') &&
      event.target.matches(
        '.feature-grid .feature-card, .program-grid .program-card'
      )
    ) {
      event.preventDefault();
      openPopup(event.target);
    }
  });

  // Make cards keyboard accessible
  document.querySelectorAll(
    '.feature-grid .feature-card, .program-grid .program-card'
  ).forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
  });

})();
  });

}
