/* =========================================================
   ⚙️ الإعدادات — غيّر البيانات دي ببيانات العيادة الحقيقية
   أي تعديل هنا بيتغير في كل الصفحات تلقائيًا
   ========================================================= */
document.documentElement.classList.add("js");

const CONFIG = {
  name: "عيادة الشفاء",                 // اسم العيادة
  doctor: "د. أحمد محمود",              // اسم الطبيب / المدير الطبي
  tagline: "رعاية طبية متكاملة لك ولعائلتك",
  phone: "01000000000",
  whatsapp: "201000000000",             // بصيغة دولية بدون +
  email: "info@clinic.com",
  address: "شارع التحرير، الدقي، الجيزة",
  hours: [["السبت - الخميس", "10 ص - 10 م"], ["الجمعة", "مغلق"]],
  socials: { facebook: "#", instagram: "#", x: "#", youtube: "#" }
};

/* ========== البيانات (الخدمات - الأطباء - الآراء - الأسئلة) ========== */
const SERVICES = [
  { id: "s1", title: "كشف باطنة عام", icon: "fa-stethoscope", cat: "باطنة", price: "300 ج", amount: 300, duration: "20 دقيقة", desc: "فحص شامل وتشخيص دقيق لأمراض الباطنة والجهاز الهضمي." },
  { id: "s2", title: "متابعة السكر والضغط", icon: "fa-heart-pulse", cat: "باطنة", price: "250 ج", amount: 250, duration: "15 دقيقة", desc: "برنامج متابعة دوري للأمراض المزمنة مع خطة علاج مخصصة." },
  { id: "s3", title: "تنظيف وتبييض الأسنان", icon: "fa-tooth", cat: "أسنان", price: "600 ج", amount: 600, duration: "45 دقيقة", desc: "تنظيف عميق وتبييض آمن بأحدث التقنيات لابتسامة مشرقة." },
  { id: "s4", title: "تقويم الأسنان", icon: "fa-teeth", cat: "أسنان", price: "حسب الحالة", amount: 0, duration: "30 دقيقة", desc: "تقويم معدني وشفاف لتصحيح وضع الأسنان والفك." },
  { id: "s5", title: "علاج حب الشباب", icon: "fa-spa", cat: "جلدية", price: "400 ج", amount: 400, duration: "30 دقيقة", desc: "بروتوكولات علاجية فعالة لحب الشباب وآثاره." },
  { id: "s6", title: "جلسات الليزر", icon: "fa-wand-magic-sparkles", cat: "جلدية", price: "800 ج", amount: 800, duration: "40 دقيقة", desc: "إزالة الشعر ونضارة البشرة بأجهزة ليزر حديثة وآمنة." },
  { id: "s7", title: "متابعة نمو الأطفال", icon: "fa-baby", cat: "أطفال", price: "300 ج", amount: 300, duration: "20 دقيقة", desc: "متابعة الطول والوزن والتغذية والتطور الحركي للطفل." },
  { id: "s8", title: "التطعيمات", icon: "fa-syringe", cat: "أطفال", price: "200 ج", amount: 200, duration: "10 دقائق", desc: "جميع التطعيمات الأساسية والإضافية في بيئة آمنة." },
  { id: "s9", title: "تحاليل شاملة", icon: "fa-vial", cat: "تحاليل", price: "450 ج", amount: 450, duration: "15 دقيقة", desc: "باقة تحاليل كاملة بنتائج دقيقة وسريعة أونلاين." }
];

const DOCTORS = [
  { id: "d1", name: "د. أحمد محمود", title: "استشاري الباطنة", cat: "باطنة", exp: 15, rating: 4.9, hue: 178, bio: "زميل الكلية الملكية بلندن، خبرة واسعة في أمراض الباطنة والسكر." },
  { id: "d2", name: "د. سارة علي", title: "أخصائي طب الأسنان", cat: "أسنان", exp: 9, rating: 4.8, hue: 200, bio: "متخصصة في تجميل الأسنان والحشو التجميلي." },
  { id: "d3", name: "د. محمد حسن", title: "استشاري الجلدية والليزر", cat: "جلدية", exp: 12, rating: 4.7, hue: 260, bio: "خبرة في علاج الأمراض الجلدية وجلسات الليزر والتجميل." },
  { id: "d4", name: "د. منى إبراهيم", title: "أخصائية طب الأطفال", cat: "أطفال", exp: 10, rating: 4.9, hue: 330, bio: "متابعة صحة الأطفال وحديثي الولادة والتغذية العلاجية." },
  { id: "d5", name: "د. كريم سامي", title: "أخصائي تقويم الأسنان", cat: "أسنان", exp: 8, rating: 4.6, hue: 150, bio: "متخصص في التقويم الشفاف وتصحيح عيوب الفك." },
  { id: "d6", name: "د. نورا عادل", title: "أخصائية التحاليل الطبية", cat: "تحاليل", exp: 7, rating: 4.8, hue: 25, bio: "إشراف كامل على معمل التحاليل وضمان دقة النتائج." }
];

const TESTIMONIALS = [
  { name: "أحمد سعيد", role: "مريض باطنة", rating: 5, text: "تجربة ممتازة من أول الحجز لحد الكشف، الدكتور شرح لي كل حاجة بالتفصيل والمواعيد مظبوطة جدًا." },
  { name: "ريم كمال", role: "أم لطفلين", rating: 5, text: "دكتورة الأطفال رائعة وصبورة جدًا مع ولادي، والعيادة نظيفة ومريحة." },
  { name: "محمود عادل", role: "مريض أسنان", rating: 4, text: "عملت تقويم وتبييض والنتيجة فاقت توقعاتي. أنصح بيها جدًا." },
  { name: "هبة منصور", role: "مريضة جلدية", rating: 5, text: "جلسات الليزر فرقت معايا جدًا، والتعامل في منتهى الاحترام." }
];

const FAQS = [
  { q: "كيف يمكنني حجز موعد؟", a: "من صفحة «احجز موعد» اختر الخدمة والطبيب والتاريخ والوقت المناسب، ثم أكّد الحجز. يمكنك أيضًا الحجز بالاتصال أو عبر واتساب." },
  { q: "هل يمكنني إلغاء أو تعديل الموعد؟", a: "نعم، يمكنك إلغاء الموعد من قائمة «مواعيدي» في صفحة الحجز، أو التواصل معنا قبل الموعد بـ 3 ساعات على الأقل لتعديله." },
  { q: "ما هي مواعيد العمل؟", a: "نعمل من السبت إلى الخميس من 10 صباحًا حتى 10 مساءً، والعيادة مغلقة يوم الجمعة." },
  { q: "هل تقبلون التأمين الطبي؟", a: "نتعامل مع عدد من شركات التأمين الطبي، تواصل معنا لمعرفة إذا كانت شركتك ضمن القائمة." },
  { q: "كم تستغرق مدة الكشف؟", a: "تتراوح مدة الكشف بين 15 و45 دقيقة حسب نوع الخدمة، وتظهر المدة المتوقعة بجوار كل خدمة." },
  { q: "هل يوجد كشف منزلي؟", a: "نعم، نوفر خدمة الكشف المنزلي لكبار السن والحالات الخاصة داخل نطاق المدينة بحجز مسبق." },
  { q: "هل أحتاج لعمل تحاليل قبل الكشف؟", a: "ليس ضروريًا، سيحدد الطبيب التحاليل المطلوبة بعد الكشف، ويمكنك إجراؤها في معمل العيادة." },
  { q: "ما طرق الدفع المتاحة؟", a: "نقبل الدفع النقدي والبطاقات البنكية والمحافظ الإلكترونية." }
];

const NAV = [
  { id: "home", href: "index.html", label: "الرئيسية" },
  { id: "about", href: "about.html", label: "من نحن" },
  { id: "services", href: "services.html", label: "الخدمات" },
  { id: "doctors", href: "doctors.html", label: "الأطباء" },
  { id: "booking", href: "booking.html", label: "احجز موعد" },
  { id: "mybookings", href: "my-bookings.html", label: "حجوزاتي" },
  { id: "faq", href: "faq.html", label: "الأسئلة الشائعة" },
  { id: "contact", href: "contact.html", label: "تواصل معنا" }
];

/* ========== أدوات مساعدة ========== */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const page = document.body.dataset.page;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const stars = r => Array.from({ length: 5 }, (_, i) => `<i class="fa-${i < Math.round(r) ? "solid" : "regular"} fa-star"></i>`).join("");
const initials = n => n.replace("د.", "").trim().split(" ").slice(0, 2).map(w => w[0]).join(" ");
const toISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmtDate = s => new Date(s + "T00:00").toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });
const fmtTime = t => { let [h, m] = t.split(":").map(Number); const s = h >= 12 ? "م" : "ص"; h = h % 12 || 12; return `${h}:${String(m).padStart(2, "0")} ${s}`; };

/* ========== الهيدر والفوتر (بيتبنوا تلقائيًا في كل الصفحات) ========== */
const logoHTML = `<a href="index.html" class="logo"><div class="logo-icon"><i class="fa-solid fa-heart-pulse"></i></div><span>${CONFIG.name}</span></a>`;

function renderHeader() {
  const h = $("#site-header"); if (!h) return;
  h.className = "header";
  h.innerHTML = `
  <div class="container nav">
    ${logoHTML}
    <nav class="nav-links" id="navLinks">
      ${NAV.map(n => `<a href="${n.href}" class="${n.id === page ? "active" : ""}">${n.label}</a>`).join("")}
    </nav>
    <div class="nav-actions">
      <div class="notif-wrap">
        <button class="icon-btn" id="notifBell" aria-label="الإشعارات"><i class="fa-solid fa-bell"></i><span class="count-badge" id="notifCount" hidden>0</span></button>
        <div class="notif-panel" id="notifPanel" hidden>
          <div class="notif-head"><strong>الإشعارات</strong><button class="link-btn" id="notifClear">مسح الكل</button></div>
          <div class="notif-list" id="notifList"></div>
          <button class="notif-perm" id="notifPerm"><i class="fa-solid fa-bell-concierge"></i> تفعيل إشعارات المتصفح</button>
        </div>
      </div>
      <a href="cart.html" class="icon-btn ${page === "cart" ? "active-icon" : ""}" id="cartBtn" aria-label="السلة"><i class="fa-solid fa-cart-shopping"></i><span class="count-badge" id="cartCount" hidden>0</span></a>
      <button class="icon-btn" id="themeToggle" aria-label="تغيير الوضع"><i class="fa-solid fa-moon"></i></button>
      <a href="booking.html" class="btn btn-primary btn-sm"><i class="fa-solid fa-calendar-plus"></i> احجز الآن</a>
      <button class="icon-btn burger" id="burger" aria-label="القائمة"><i class="fa-solid fa-bars"></i></button>
    </div>
  </div>`;
}

function renderFooter() {
  const f = $("#site-footer"); if (!f) return;
  f.className = "footer";
  const s = CONFIG.socials;
  f.innerHTML = `
  <div class="container footer-grid">
    <div>
      ${logoHTML}
      <p>${CONFIG.tagline}. نخبة من الأطباء المتخصصين وأحدث الأجهزة الطبية لخدمتك.</p>
      <div class="socials">
        <a href="${s.facebook}" aria-label="فيسبوك"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="${s.instagram}" aria-label="إنستجرام"><i class="fa-brands fa-instagram"></i></a>
        <a href="${s.x}" aria-label="إكس"><i class="fa-brands fa-x-twitter"></i></a>
        <a href="${s.youtube}" aria-label="يوتيوب"><i class="fa-brands fa-youtube"></i></a>
      </div>
    </div>
    <div>
      <h4>روابط سريعة</h4>
      <ul class="footer-links">${NAV.map(n => `<li><a href="${n.href}"><i class="fa-solid fa-angle-left"></i>${n.label}</a></li>`).join("")}</ul>
    </div>
    <div>
      <h4>مواعيد العمل</h4>
      <ul class="footer-contact">${CONFIG.hours.map(([d, t]) => `<li><i class="fa-regular fa-clock"></i><span>${d}: ${t}</span></li>`).join("")}</ul>
    </div>
    <div>
      <h4>تواصل معنا</h4>
      <ul class="footer-contact">
        <li><i class="fa-solid fa-location-dot"></i><span>${CONFIG.address}</span></li>
        <li><i class="fa-solid fa-phone"></i><a href="tel:${CONFIG.phone}">${CONFIG.phone}</a></li>
        <li><i class="fa-solid fa-envelope"></i><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">© ${new Date().getFullYear()} ${CONFIG.name} — جميع الحقوق محفوظة</div>`;
}

function injectExtras() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="scroll-progress" id="progress"></div>
    <a class="whatsapp-float" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener" aria-label="واتساب"><i class="fa-brands fa-whatsapp"></i></a>
    <button class="back-top" id="backTop" aria-label="لأعلى"><i class="fa-solid fa-arrow-up"></i></button>
    <div class="toast" id="toast"><i class="fa-solid fa-circle-check"></i><span></span></div>`);
}

// يملأ أي عنصر عليه data-config ببيانات العيادة
function fillConfig() {
  $$("[data-config]").forEach(el => { const v = CONFIG[el.dataset.config]; if (v) el.textContent = v; });
  $$("[data-tel]").forEach(a => a.href = `tel:${CONFIG.phone}`);
  $$("[data-wa]").forEach(a => { a.href = `https://wa.me/${CONFIG.whatsapp}`; a.target = "_blank"; });
  $$("[data-mail]").forEach(a => a.href = `mailto:${CONFIG.email}`);
  $$("[data-hours]").forEach(ul => ul.innerHTML = CONFIG.hours.map(([d, t]) => `<li><span>${d}</span><strong>${t}</strong></li>`).join(""));
  document.title = `${document.title} | ${CONFIG.name}`;
}

/* ========== الوضع الليلي ========== */
function initTheme() {
  const btn = $("#themeToggle");
  const set = t => {
    document.documentElement.dataset.theme = t;
    btn.innerHTML = `<i class="fa-solid ${t === "dark" ? "fa-sun" : "fa-moon"}"></i>`;
    store.set("theme", t);
  };
  set(store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  btn.addEventListener("click", () => set(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
}

/* ========== قائمة الموبايل ========== */
function initMenu() {
  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
  });
  document.addEventListener("click", e => {
    if (links.classList.contains("open") && !e.target.closest("#navLinks, #burger")) {
      links.classList.remove("open"); burger.innerHTML = `<i class="fa-solid fa-bars"></i>`;
    }
  });
}

/* ========== السكرول: هيدر + شريط التقدم + زر لأعلى ========== */
function initScroll() {
  const header = $(".header"), progress = $("#progress"), back = $("#backTop");
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("scrolled", y > 30 || page !== "home");
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    back.classList.toggle("show", y > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  back.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

/* ========== أنيميشن الظهور ========== */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.12 });
function initReveal() {
  $$(".grid").forEach(g => [...g.children].forEach((c, i) => {
    if (c.classList.contains("reveal") && !c.style.animationDelay) c.style.animationDelay = i * 0.1 + "s";
  }));
  observeReveal();
}
function observeReveal(root = document) { $$(".reveal:not(.visible)", root).forEach(el => revealObserver.observe(el)); }

/* ========== العدادات ========== */
function initCounters() {
  const obs = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.target, suffix = el.dataset.suffix || "", start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / 2000, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target).toLocaleString("en-US") + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    obs.unobserve(el);
  }), { threshold: 0.5 });
  $$("[data-target]").forEach(el => obs.observe(el));
}

/* ========== تأثير الكتابة ========== */
function initTyping() {
  const el = $(".typing"); if (!el) return;
  const words = el.dataset.words.split(",");
  let w = 0, c = 0, del = false;
  (function loop() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c < word.length) { c++; setTimeout(loop, 110); }
    else if (!del) { del = true; setTimeout(loop, 1800); }
    else if (c > 0) { c--; setTimeout(loop, 55); }
    else { del = false; w = (w + 1) % words.length; setTimeout(loop, 300); }
  })();
}

/* ========== أزرار الفلترة ========== */
function buildFilters(box, cats, onChange) {
  box.innerHTML = ["الكل", ...cats].map((c, i) => `<button class="filter-btn ${i ? "" : "active"}" data-cat="${c}">${c}</button>`).join("");
  box.addEventListener("click", e => {
    const b = e.target.closest(".filter-btn"); if (!b) return;
    $$(".filter-btn", box).forEach(x => x.classList.toggle("active", x === b));
    onChange(b.dataset.cat);
  });
}

/* ========== الخدمات ========== */
const serviceCard = (s, i) => `
  <article class="card service-card reveal" style="animation-delay:${i * 0.08}s">
    <div class="service-icon"><i class="fa-solid ${s.icon}"></i></div>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
    <div class="service-meta"><span class="price">${s.price}</span><span><i class="fa-regular fa-clock"></i> ${s.duration}</span></div>
    <div class="card-actions">
      <a href="booking.html?service=${s.id}" class="more-link">احجز الخدمة <i class="fa-solid fa-arrow-left"></i></a>
      ${s.amount ? `<button type="button" class="add-cart" data-add="${s.id}"><i class="fa-solid fa-cart-plus"></i> أضف للسلة</button>` : ""}
    </div>
  </article>`;

function initServices() {
  const grid = $("#servicesGrid"); if (!grid) return;
  const limit = +grid.dataset.limit || SERVICES.length, filters = $("#serviceFilters");
  const draw = (cat = "الكل") => {
    grid.innerHTML = SERVICES.filter(s => cat === "الكل" || s.cat === cat).slice(0, limit).map(serviceCard).join("");
    observeReveal(grid);
  };
  if (filters) buildFilters(filters, [...new Set(SERVICES.map(s => s.cat))], draw);
  draw();
}

/* ========== الأطباء ========== */
const doctorCard = (d, i) => `
  <article class="card doctor-card reveal" style="animation-delay:${i * 0.08}s">
    <div class="doctor-img" style="--h:${d.hue}">
      <div class="avatar">${initials(d.name)}</div>
      <div class="doctor-social">
        <a href="#" aria-label="فيسبوك"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="#" aria-label="لينكدإن"><i class="fa-brands fa-linkedin-in"></i></a>
        <a href="tel:${CONFIG.phone}" aria-label="اتصال"><i class="fa-solid fa-phone"></i></a>
      </div>
    </div>
    <div class="doctor-info">
      <h3>${d.name}</h3>
      <span class="spec">${d.title}</span>
      <div class="rating">${stars(d.rating)} <small>(${d.rating})</small></div>
      <p>${d.bio}</p>
      <div class="doc-tags"><i class="fa-solid fa-briefcase-medical"></i> ${d.exp} سنة خبرة</div>
      <a href="booking.html?doctor=${d.id}" class="btn btn-outline btn-sm">احجز مع الطبيب</a>
    </div>
  </article>`;

function initDoctors() {
  const grid = $("#doctorsGrid"); if (!grid) return;
  const limit = +grid.dataset.limit || DOCTORS.length, filters = $("#doctorFilters"), search = $("#doctorSearch");
  let cat = "الكل", q = "";
  const draw = () => {
    const list = DOCTORS.filter(d => (cat === "الكل" || d.cat === cat) && (d.name + d.title).includes(q)).slice(0, limit);
    grid.innerHTML = list.length ? list.map(doctorCard).join("") : `<p class="empty"><i class="fa-solid fa-user-doctor"></i>لا توجد نتائج مطابقة</p>`;
    observeReveal(grid);
  };
  if (filters) buildFilters(filters, [...new Set(DOCTORS.map(d => d.cat))], c => { cat = c; draw(); });
  search?.addEventListener("input", e => { q = e.target.value.trim(); draw(); });
  draw();
}

/* ========== سلايدر آراء المرضى ========== */
function initSlider() {
  const slider = $("#testimonials"); if (!slider) return;
  const track = $(".slides", slider), dots = $(".slider-dots", slider), n = TESTIMONIALS.length;
  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="slide"><div class="testimonial">
      <i class="fa-solid fa-quote-right quote"></i>
      <div class="rating">${stars(t.rating)}</div>
      <p>${t.text}</p>
      <div class="t-user"><div class="t-avatar">${t.name[0]}</div><div><strong>${t.name}</strong><small>${t.role}</small></div></div>
    </div></div>`).join("");
  dots.innerHTML = TESTIMONIALS.map((_, i) => `<button class="dot" aria-label="شريحة ${i + 1}"></button>`).join("");
  let i = 0, timer;
  const go = k => {
    i = (k + n) % n;
    track.style.transform = `translateX(${i * 100}%)`;
    $$(".dot", dots).forEach((d, j) => d.classList.toggle("active", j === i));
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 5000); };
  dots.addEventListener("click", e => { const d = e.target.closest(".dot"); if (d) { go($$(".dot", dots).indexOf(d)); auto(); } });
  $(".prev", slider).addEventListener("click", () => { go(i - 1); auto(); });
  $(".next", slider).addEventListener("click", () => { go(i + 1); auto(); });
  let x0 = null;
  slider.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  slider.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) { go(dx > 0 ? i + 1 : i - 1); auto(); }
    x0 = null;
  });
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", auto);
  go(0); auto();
}

/* ========== الأسئلة الشائعة ========== */
function initFAQ() {
  const wrap = $("#faqList"); if (!wrap) return;
  const draw = (q = "") => {
    const list = FAQS.filter(f => (f.q + f.a).includes(q));
    wrap.innerHTML = list.length ? list.map((f, i) => `
      <div class="faq-item reveal" style="animation-delay:${i * 0.06}s">
        <button class="faq-q"><span>${f.q}</span><i class="fa-solid fa-plus"></i></button>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>`).join("") : `<p class="empty"><i class="fa-regular fa-circle-question"></i>لا توجد أسئلة مطابقة لبحثك</p>`;
    observeReveal(wrap);
  };
  wrap.addEventListener("click", e => {
    const q = e.target.closest(".faq-q"); if (!q) return;
    const item = q.parentElement, wasOpen = item.classList.contains("open");
    $$(".faq-item.open", wrap).forEach(it => { it.classList.remove("open"); $(".faq-a", it).style.maxHeight = null; });
    if (!wasOpen) { item.classList.add("open"); const a = $(".faq-a", item); a.style.maxHeight = a.scrollHeight + "px"; }
  });
  $("#faqSearch")?.addEventListener("input", e => draw(e.target.value.trim()));
  draw();
}

/* ========== رسائل التنبيه ========== */
let toastTimer;
function toast(msg, type = "success") {
  const t = $("#toast");
  t.className = `toast ${type} show`;
  $("i", t).className = `fa-solid ${type === "error" ? "fa-circle-xmark" : "fa-circle-check"}`;
  $("span", t).textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3500);
}

/* ========== التحقق من الفورم ========== */
const RULES = {
  name: v => v.trim().length >= 3 || "من فضلك اكتب الاسم بالكامل (3 أحرف على الأقل)",
  phone: v => /^01[0125][0-9]{8}$/.test(v.trim()) || "رقم الموبايل غير صحيح (مثال: 01012345678)",
  email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "البريد الإلكتروني غير صحيح",
  required: v => !!v.trim() || "هذا الحقل مطلوب",
  message: v => v.trim().length >= 10 || "الرسالة قصيرة جدًا (10 أحرف على الأقل)"
};
function validate(form) {
  let ok = true;
  $$("[data-rule]", form).forEach(inp => {
    const g = inp.closest(".form-group"), res = RULES[inp.dataset.rule](inp.value);
    g.classList.remove("error");
    if (res !== true) { ok = false; void g.offsetWidth; g.classList.add("error"); $(".error-msg", g).textContent = res; }
  });
  return ok;
}
function liveValidate(form) {
  form.addEventListener("input", e => {
    const g = e.target.closest(".form-group.error"), rule = e.target.dataset.rule;
    if (g && rule && RULES[rule](e.target.value) === true) g.classList.remove("error");
  });
}
function fakeSubmit(btn, done) {
  const html = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...`;
  setTimeout(() => { done(); btn.disabled = false; btn.innerHTML = html; }, 1200);
}

/* ========== نظام الحجز ========== */
const SLOTS = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];
// محاكاة لمواعيد محجوزة مسبقًا (عشان الشكل يبقى واقعي)
const pseudoBusy = (...k) => [...k.join("|")].reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0) % 5 === 0;

function initBooking() {
  const form = $("#bookingForm"); if (!form) return;
  const sSel = $("#service"), dSel = $("#doctor"), date = $("#date"), slotsBox = $("#timeSlots"), timeInp = $("#time"), myBox = $("#myAppointments");

  sSel.innerHTML = `<option value="">اختر الخدمة</option>` + SERVICES.map(s => `<option value="${s.id}">${s.title} — ${s.price}</option>`).join("");
  const fillDoctors = cat => {
    const list = cat ? DOCTORS.filter(d => d.cat === cat) : DOCTORS;
    dSel.innerHTML = `<option value="">اختر الطبيب</option>` + list.map(d => `<option value="${d.id}">${d.name} — ${d.title}</option>`).join("");
  };
  fillDoctors();
  date.min = toISO(new Date());

  // لو جاي من صفحة الخدمات أو الأطباء
  const params = new URLSearchParams(location.search);
  if (params.get("service")) { sSel.value = params.get("service"); fillDoctors(SERVICES.find(s => s.id === sSel.value)?.cat); }
  if (params.get("doctor")) { dSel.value = params.get("doctor"); }

  function renderSlots() {
    timeInp.value = "";
    if (!date.value || !dSel.value) {
      slotsBox.innerHTML = `<p class="hint"><i class="fa-regular fa-calendar"></i> اختر الطبيب والتاريخ لعرض المواعيد المتاحة</p>`;
      return;
    }
    const booked = store.get("appointments", []).filter(a => a.status !== "cancelled" && a.doctor === dSel.value && a.date === date.value).map(a => a.time);
    const now = new Date(), isToday = date.value === toISO(now), nowMin = now.getHours() * 60 + now.getMinutes();
    slotsBox.innerHTML = SLOTS.map(t => {
      const [h, m] = t.split(":").map(Number);
      const off = (isToday && h * 60 + m <= nowMin) || booked.includes(t) || pseudoBusy(dSel.value, date.value, t);
      return `<button type="button" class="slot" data-time="${t}" ${off ? "disabled" : ""}>${fmtTime(t)}</button>`;
    }).join("");
  }

  function renderAppointments() {
    const all = store.get("appointments", []).filter(a => a.status !== "cancelled").sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    myBox.innerHTML = all.length ? all.map(a => {
      const d = DOCTORS.find(x => x.id === a.doctor), s = SERVICES.find(x => x.id === a.service);
      return `<div class="appt">
        <div><strong>${s?.title || ""}</strong><small>${d?.name || ""}</small>
        <small><i class="fa-regular fa-calendar"></i> ${fmtDate(a.date)} — ${fmtTime(a.time)}</small></div>
        <button class="appt-del" data-id="${a.id}" aria-label="إلغاء الموعد"><i class="fa-solid fa-trash-can"></i></button>
      </div>`;
    }).join("") : `<p class="hint">لا توجد مواعيد محجوزة بعد</p>`;
  }

  sSel.addEventListener("change", () => {
    const cur = dSel.value;
    fillDoctors(SERVICES.find(s => s.id === sSel.value)?.cat);
    if ([...dSel.options].some(o => o.value === cur)) dSel.value = cur;
    renderSlots();
  });
  dSel.addEventListener("change", renderSlots);
  date.addEventListener("change", () => {
    if (date.value && new Date(date.value + "T00:00").getDay() === 5) {
      toast("العيادة مغلقة يوم الجمعة، اختر يومًا آخر", "error");
      date.value = "";
    }
    renderSlots();
  });
  slotsBox.addEventListener("click", e => {
    const b = e.target.closest(".slot:not(:disabled)"); if (!b) return;
    $$(".slot", slotsBox).forEach(s => s.classList.toggle("selected", s === b));
    timeInp.value = b.dataset.time;
    timeInp.closest(".form-group").classList.remove("error");
  });
  myBox.addEventListener("click", e => {
    const b = e.target.closest(".appt-del"); if (!b || !confirm("هل تريد إلغاء هذا الموعد؟")) return;
    cancelAppointment(+b.dataset.id);
    renderAppointments(); renderSlots();
    toast("تم إلغاء الموعد");
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validate(form)) return toast("من فضلك راجع البيانات المطلوبة", "error");
    fakeSubmit($("button[type=submit]", form), () => {
      const appt = {
        id: Date.now(), name: $("#fullname").value.trim(), phone: $("#phone").value.trim(),
        service: sSel.value, doctor: dSel.value, date: date.value, time: timeInp.value, notes: $("#notes").value.trim()
      };
      appt.status = "confirmed"; appt.createdAt = Date.now();
      appt.r24 = new Date(`${appt.date}T${appt.time}`) - Date.now() <= 86400e3;
      store.set("appointments", [...store.get("appointments", []), appt]);
      Notify.push("تم تأكيد حجزك", `${DOCTORS.find(d => d.id === appt.doctor)?.name || ""} — ${fmtDate(appt.date)} الساعة ${fmtTime(appt.time)}`, "success");
      form.reset(); fillDoctors(); renderSlots(); renderAppointments();
      toast(`تم الحجز يوم ${fmtDate(appt.date)} الساعة ${fmtTime(appt.time)}`);
    });
  });

  liveValidate(form);
  renderSlots();
  renderAppointments();
}

/* ========== فورم التواصل ========== */
function initContact() {
  const form = $("#contactForm"); if (!form) return;
  liveValidate(form);
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validate(form)) return toast("من فضلك راجع البيانات المطلوبة", "error");
    fakeSubmit($("button[type=submit]", form), () => {
      form.reset();
      toast("تم إرسال رسالتك بنجاح، سنتواصل معك قريبًا");
    });
  });
}

/* ========== تأثيرات إضافية ========== */
// موجة عند الضغط على الأزرار
document.addEventListener("click", e => {
  const b = e.target.closest(".btn"); if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), span = document.createElement("span");
  span.className = "ripple";
  span.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(span);
  setTimeout(() => span.remove(), 600);
});
// حركة صورة الهيرو مع الماوس
function initParallax() {
  const v = $(".hero-visual"); if (!v || matchMedia("(hover: none)").matches) return;
  document.addEventListener("mousemove", e => {
    const x = (e.clientX / innerWidth - 0.5) * 24, y = (e.clientY / innerHeight - 0.5) * 24;
    v.style.transform = `translate(${x}px, ${y}px)`;
  });
}
// إخفاء شاشة التحميل
const hideLoader = () => $(".preloader")?.classList.add("hide");
addEventListener("load", () => setTimeout(hideLoader, 400));
setTimeout(hideLoader, 3500);


/* =========================================================
   🔔 الإشعارات
   ========================================================= */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ago = t => {
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 1) return "الآن";
  if (m < 60) return `منذ ${m} دقيقة`;
  const h = Math.floor(m / 60);
  return h < 24 ? `منذ ${h} ساعة` : `منذ ${Math.floor(h / 24)} يوم`;
};
const NOTIF_ICONS = { info: "fa-circle-info", success: "fa-circle-check", warn: "fa-triangle-exclamation", reminder: "fa-bell" };

const Notify = {
  get: () => store.get("notifications", []),
  save(list) { store.set("notifications", list.slice(0, 30)); renderNotify(); },
  push(title, text, type = "info") {
    const list = this.get();
    list.unshift({ id: Date.now() + Math.random(), title, text, type, time: Date.now(), read: false });
    this.save(list);
    if (store.get("browserNotify", false) && "Notification" in window && Notification.permission === "granted") {
      try { new Notification(title, { body: text }); } catch {}
    }
    const bell = $("#notifBell");
    if (bell) { bell.classList.remove("ring"); void bell.offsetWidth; bell.classList.add("ring"); }
  },
  unread() { return this.get().filter(n => !n.read).length; }
};

function renderNotify() {
  const list = $("#notifList"), badge = $("#notifCount"); if (!list) return;
  const items = Notify.get(), n = Notify.unread();
  badge.textContent = n; badge.hidden = n === 0;
  list.innerHTML = items.length ? items.map(i => `
    <div class="notif-item ${i.read ? "" : "unread"} ${i.type}">
      <i class="fa-solid ${NOTIF_ICONS[i.type] || NOTIF_ICONS.info}"></i>
      <div><strong>${esc(i.title)}</strong><p>${esc(i.text)}</p><small>${ago(i.time)}</small></div>
    </div>`).join("") : `<p class="hint"><i class="fa-regular fa-bell-slash"></i> لا توجد إشعارات</p>`;
  const perm = $("#notifPerm");
  if (perm) {
    const on = store.get("browserNotify", false) && "Notification" in window && Notification.permission === "granted";
    perm.hidden = on || !("Notification" in window);
  }
}

function initNotify() {
  const bell = $("#notifBell"), panel = $("#notifPanel"); if (!bell) return;
  const close = () => { panel.hidden = true; };
  bell.addEventListener("click", e => {
    e.stopPropagation();
    panel.hidden = !panel.hidden;
    if (!panel.hidden) setTimeout(() => { Notify.save(Notify.get().map(n => ({ ...n, read: true }))); }, 1200);
  });
  document.addEventListener("click", e => { if (!e.target.closest(".notif-wrap")) close(); });
  $("#notifClear").addEventListener("click", () => Notify.save([]));
  $("#notifPerm").addEventListener("click", async () => {
    if (!("Notification" in window)) return toast("متصفحك لا يدعم الإشعارات", "error");
    const r = await Notification.requestPermission();
    if (r === "granted") { store.set("browserNotify", true); renderNotify(); Notify.push("تم تفعيل الإشعارات", "ستصلك تذكيرات المواعيد على جهازك.", "success"); }
    else toast("لم يتم السماح بالإشعارات من المتصفح", "error");
  });
  if (!store.get("welcomed", false)) {
    store.set("welcomed", true);
    Notify.push(`أهلًا بك في ${CONFIG.name}`, "سنرسل لك هنا تأكيد الحجز وتذكيرات المواعيد.", "info");
  }
  renderNotify();
  setInterval(renderNotify, 60000);
}

// تذكير بالمواعيد: قبلها بـ 24 ساعة، وقبلها بساعة
function checkReminders() {
  const list = store.get("appointments", []); let changed = false;
  list.forEach(a => {
    if (a.status === "cancelled") return;
    const diff = new Date(`${a.date}T${a.time}`) - Date.now(); if (diff <= 0) return;
    const doc = DOCTORS.find(d => d.id === a.doctor)?.name || "", when = `${fmtDate(a.date)} الساعة ${fmtTime(a.time)}`;
    if (diff <= 3600e3 && !a.r1) { a.r1 = a.r24 = true; changed = true; Notify.push("تذكير: موعدك بعد أقل من ساعة", `${doc} — ${when}`, "reminder"); }
    else if (diff <= 86400e3 && !a.r24) { a.r24 = true; changed = true; Notify.push("تذكير: موعدك خلال 24 ساعة", `${doc} — ${when}`, "reminder"); }
  });
  if (changed) store.set("appointments", list);
}

/* =========================================================
   🛒 السلة والدفع (وضع تجريبي — مفيش خصم فلوس حقيقي)
   ========================================================= */
const money = n => `${n.toLocaleString("en-US")} ج`;
const Cart = {
  get: () => store.get("cart", []),
  save(c) { store.set("cart", c); updateCartBadge(); },
  count() { return this.get().reduce((a, i) => a + i.qty, 0); },
  total() { return this.get().reduce((a, i) => a + (SERVICES.find(s => s.id === i.id)?.amount || 0) * i.qty, 0); },
  add(id) {
    const s = SERVICES.find(x => x.id === id); if (!s || !s.amount) return;
    const c = this.get(), it = c.find(i => i.id === id);
    if (it) it.qty = Math.min(it.qty + 1, 5); else c.push({ id, qty: 1 });
    this.save(c);
    toast(`تمت إضافة «${s.title}» إلى السلة`);
  },
  setQty(id, q) { this.save(this.get().map(i => i.id === id ? { ...i, qty: Math.min(q, 5) } : i).filter(i => i.qty > 0)); },
  clear() { this.save([]); }
};
function updateCartBadge() {
  const b = $("#cartCount"); if (!b) return;
  const n = Cart.count(); b.textContent = n; b.hidden = n === 0;
  if (n) { b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); }
}
document.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (b) Cart.add(b.dataset.add); });

const luhn = n => { let s = 0, d = false; for (let i = n.length - 1; i >= 0; i--) { let x = +n[i]; if (d) { x *= 2; if (x > 9) x -= 9; } s += x; d = !d; } return s % 10 === 0; };
RULES.cardnum = v => { const n = v.replace(/\s/g, ""); return (/^\d{16}$/.test(n) && luhn(n)) || "رقم البطاقة غير صحيح"; };
RULES.expiry = v => {
  const m = /^(\d{2})\/(\d{2})$/.exec(v.trim()); if (!m) return "اكتب التاريخ بصيغة MM/YY";
  const mm = +m[1]; if (mm < 1 || mm > 12) return "الشهر غير صحيح";
  return new Date(2000 + +m[2], mm, 1) > new Date() || "البطاقة منتهية";
};
RULES.cvc = v => /^\d{3,4}$/.test(v.trim()) || "الرمز غير صحيح";

const PAY_LABEL = { card: "بطاقة بنكية", wallet: "محفظة إلكترونية", cash: "الدفع في العيادة" };

function initCart() {
  const list = $("#cartItems"); if (!list) return;
  const wrap = $("#checkoutWrap"), form = $("#checkoutForm"), receipt = $("#receipt");

  function draw() {
    const c = Cart.get();
    if (!c.length) {
      list.innerHTML = `<div class="empty-cart"><i class="fa-solid fa-cart-shopping"></i><h3>السلة فارغة</h3><p>أضف خدمة من صفحة الخدمات لتبدأ.</p><a href="services.html" class="btn btn-primary">تصفح الخدمات</a></div>`;
      wrap.hidden = true; return;
    }
    wrap.hidden = false;
    list.innerHTML = c.map(i => {
      const s = SERVICES.find(x => x.id === i.id); if (!s) return "";
      return `<div class="cart-item">
        <div class="service-icon"><i class="fa-solid ${s.icon}"></i></div>
        <div class="ci-info"><h4>${s.title}</h4><small>${s.duration} · ${money(s.amount)}</small></div>
        <div class="qty">
          <button type="button" data-qty="-1" data-id="${s.id}" aria-label="إنقاص">−</button>
          <span>${i.qty}</span>
          <button type="button" data-qty="1" data-id="${s.id}" aria-label="زيادة">+</button>
        </div>
        <strong class="ci-total">${money(s.amount * i.qty)}</strong>
        <button type="button" class="appt-del" data-del="${s.id}" aria-label="حذف"><i class="fa-solid fa-trash-can"></i></button>
      </div>`;
    }).join("");
    $("#itemsCount").textContent = Cart.count();
    $("#grandTotal").textContent = money(Cart.total());
    updatePayBtn();
  }

  list.addEventListener("click", e => {
    const q = e.target.closest("[data-qty]"), d = e.target.closest("[data-del]");
    if (q) { const it = Cart.get().find(i => i.id === q.dataset.id); Cart.setQty(q.dataset.id, it.qty + +q.dataset.qty); draw(); }
    if (d) { Cart.setQty(d.dataset.del, 0); draw(); }
  });

  // طريقة الدفع
  const cardF = $("#cardFields"), walletF = $("#walletFields"), cashN = $("#cashNote"), payBtn = $("#payBtn");
  function updatePayBtn() {
    const m = form.pay.value;
    cardF.hidden = m !== "card"; walletF.hidden = m !== "wallet"; cashN.hidden = m !== "cash";
    payBtn.innerHTML = m === "cash"
      ? `<i class="fa-solid fa-check"></i> تأكيد الطلب`
      : `<i class="fa-solid fa-lock"></i> ادفع ${money(Cart.total())}`;
  }
  form.addEventListener("change", e => { if (e.target.name === "pay") updatePayBtn(); });

  // تنسيق رقم البطاقة والتاريخ أثناء الكتابة
  $("#cardnum").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); });
  $("#expiry").addEventListener("input", e => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
    e.target.value = v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  });
  $("#cvc").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4); });
  liveValidate(form);

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!Cart.count()) return;
    const m = form.pay.value;
    const results = [validate($("#custInfo")), m === "card" ? validate(cardF) : true, m === "wallet" ? validate(walletF) : true];
    if (!results.every(Boolean)) return toast("من فضلك راجع البيانات المطلوبة", "error");
    fakeSubmit(payBtn, () => {
      const order = {
        id: "CL-" + String(Date.now()).slice(-6), date: new Date().toISOString(), method: m,
        paid: m !== "cash", name: $("#cname").value.trim(), phone: $("#cphone").value.trim(),
        total: Cart.total(), items: Cart.get().map(i => { const s = SERVICES.find(x => x.id === i.id); return { title: s.title, qty: i.qty, amount: s.amount }; })
      };
      store.set("orders", [order, ...store.get("orders", [])]); // لا نحفظ أي بيانات بطاقة
      Cart.clear(); form.reset(); form.pay.value = "card"; draw(); drawOrders(); showReceipt(order);
      Notify.push(order.paid ? "تم الدفع بنجاح" : "تم تأكيد طلبك", `طلب رقم \u2066${order.id}\u2069 — المبلغ ${money(order.total)}${order.paid ? "" : " (الدفع عند الحضور)"}`, "success");
      toast(order.paid ? "تمت عملية الدفع بنجاح" : "تم تأكيد الطلب");
    });
  });

  function showReceipt(o) {
    receipt.hidden = false;
    receipt.innerHTML = `
      <div class="receipt-head"><i class="fa-solid fa-circle-check"></i><div><h3>${o.paid ? "تم الدفع بنجاح" : "تم تأكيد طلبك"}</h3><p>رقم الطلب: <strong>${o.id}</strong></p></div></div>
      <ul class="receipt-items">${o.items.map(i => `<li><span>${i.title} × ${i.qty}</span><strong>${money(i.amount * i.qty)}</strong></li>`).join("")}</ul>
      <div class="sum-row total"><span>الإجمالي</span><strong>${money(o.total)}</strong></div>
      <p class="muted">${esc(o.name)} · ${PAY_LABEL[o.method]}${o.paid ? "" : " — يتم الدفع عند الحضور"}</p>
      <div class="hero-btns"><a href="booking.html" class="btn btn-primary"><i class="fa-solid fa-calendar-plus"></i> احجز موعدك الآن</a><button type="button" class="btn btn-outline" onclick="print()"><i class="fa-solid fa-print"></i> طباعة الإيصال</button></div>`;
    receipt.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function drawOrders() {
    const orders = store.get("orders", []), card = $("#ordersCard"), box = $("#ordersList");
    card.hidden = !orders.length;
    box.innerHTML = orders.slice(0, 5).map(o => `
      <div class="appt"><div><strong>${o.id}</strong><small>${new Date(o.date).toLocaleDateString("ar-EG", { day: "numeric", month: "long" })} — ${PAY_LABEL[o.method]}</small></div>
      <div class="order-side"><strong>${money(o.total)}</strong><span class="status ${o.paid ? "paid" : "unpaid"}">${o.paid ? "مدفوع" : "عند الحضور"}</span></div></div>`).join("");
  }

  draw(); drawOrders();
}

/* =========================================================
   📋 صفحة حجوزاتي (كل الحجوزات + الإلغاء)
   ========================================================= */
function cancelAppointment(id) {
  const list = store.get("appointments", []), a = list.find(x => x.id === id); if (!a) return;
  a.status = "cancelled"; a.cancelledAt = Date.now();
  store.set("appointments", list);
  Notify.push("تم إلغاء الموعد", `${DOCTORS.find(d => d.id === a.doctor)?.name || ""} — ${fmtDate(a.date)} الساعة ${fmtTime(a.time)}`, "warn");
}
const apptState = a => a.status === "cancelled" ? "cancelled" : (new Date(`${a.date}T${a.time}`) < new Date() ? "past" : "upcoming");
const STATE_LABEL = { upcoming: "قادم", past: "منتهي", cancelled: "ملغي" };

function initMyBookings() {
  const box = $("#bookingsList"); if (!box) return;
  let filter = "all";
  function draw() {
    const all = store.get("appointments", []).slice().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
    const counts = { all: all.length, upcoming: 0, past: 0, cancelled: 0 };
    all.forEach(a => counts[apptState(a)]++);
    $$("[data-count]").forEach(el => el.textContent = counts[el.dataset.count]);
    const list = all.filter(a => filter === "all" || apptState(a) === filter);
    if (!list.length) {
      box.innerHTML = `<div class="empty-cart"><i class="fa-regular fa-calendar-xmark"></i><h3>${all.length ? "لا توجد حجوزات في هذا القسم" : "لا توجد حجوزات بعد"}</h3><p>${all.length ? "جرّب قسمًا آخر من التبويبات." : "احجز أول موعد لك الآن وسيظهر هنا."}</p><a href="booking.html" class="btn btn-primary"><i class="fa-solid fa-calendar-plus"></i> احجز موعد</a></div>`;
      return;
    }
    box.innerHTML = list.map(a => {
      const d = DOCTORS.find(x => x.id === a.doctor), s = SERVICES.find(x => x.id === a.service), st = apptState(a);
      return `<article class="booking-card ${st}">
        <div class="bk-date"><strong>${new Date(a.date + "T00:00").getDate()}</strong><span>${new Date(a.date + "T00:00").toLocaleDateString("ar-EG", { month: "long" })}</span></div>
        <div class="bk-main">
          <h3>${s?.title || "خدمة"}</h3>
          <p><i class="fa-solid fa-user-doctor"></i> ${d?.name || ""} — ${d?.title || ""}</p>
          <p><i class="fa-regular fa-clock"></i> ${fmtDate(a.date)} الساعة ${fmtTime(a.time)}</p>
          ${a.notes ? `<p><i class="fa-regular fa-note-sticky"></i> ${esc(a.notes)}</p>` : ""}
          <small class="muted">رقم الحجز: <span dir="ltr">#${String(a.id).slice(-6)}</span>${s?.amount ? ` · الكشف ${money(s.amount)}` : ""}</small>
        </div>
        <div class="bk-side">
          <span class="status-pill ${st}">${STATE_LABEL[st]}</span>
          ${st === "upcoming" ? `<button type="button" class="btn btn-outline btn-sm cancel-btn" data-cancel="${a.id}"><i class="fa-solid fa-xmark"></i> إلغاء الحجز</button>` : ""}
        </div>
      </article>`;
    }).join("");
  }
  $("#bookingTabs").addEventListener("click", e => {
    const b = e.target.closest(".filter-btn"); if (!b) return;
    $$(".filter-btn", e.currentTarget).forEach(x => x.classList.toggle("active", x === b));
    filter = b.dataset.f; draw();
  });
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-cancel]"); if (!b || !confirm("هل أنت متأكد من إلغاء هذا الحجز؟")) return;
    cancelAppointment(+b.dataset.cancel); draw(); toast("تم إلغاء الحجز");
  });
  draw();
}

/* ========== التشغيل ========== */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader(); renderFooter(); injectExtras(); fillConfig();
  initTheme(); initMenu(); initScroll();
  initServices(); initDoctors(); initFAQ();
  initReveal(); initCounters(); initTyping(); initSlider();
  initBooking(); initContact(); initParallax();
  initNotify(); updateCartBadge(); initCart(); initMyBookings();
  checkReminders(); setInterval(checkReminders, 60000);
});
