(() => {
  const $ = (q, el=document) => el.querySelector(q);
  const $$ = (q, el=document) => [...el.querySelectorAll(q)];

  // Mobile menu
  const burger = $("#burger");
  const mobile = $("#mobile");
  if (burger && mobile) {
    burger.addEventListener("click", () => {
      const open = mobile.style.display === "block";
      mobile.style.display = open ? "none" : "block";
      burger.setAttribute("aria-expanded", String(!open));
    });
    $$("#mobile a").forEach(a => a.addEventListener("click", () => {
      mobile.style.display = "none";
      burger.setAttribute("aria-expanded", "false");
    }));
  }

  // Smooth scroll
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  
  // Cursor glow (desktop only)
  const isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  if (!isTouch) {
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    let gx = window.innerWidth * 0.5, gy = window.innerHeight * 0.25;
    const move = (e) => { gx = e.clientX; gy = e.clientY; };
    window.addEventListener("mousemove", move, { passive: true });

    const tick = () => {
      glow.style.transform = `translate(${gx}px, ${gy}px)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

// Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((ent) => {
      if (ent.isIntersecting) ent.target.classList.add("is-in");
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));

  // Count-up (only for elements that still have data-count)
  const counted = new WeakSet();
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(ent => {
      if (!ent.isIntersecting) return;
      const el = ent.target;
      if (counted.has(el)) return;
      counted.add(el);

      const to = parseFloat(el.dataset.count || "0");
      const dur = 900 + Math.random() * 700;
      const start = performance.now();

      const step = (t) => {
        const p = Math.min(1, (t - start) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        const v = (to * e);
        if (to >= 10) el.textContent = Math.round(v).toString();
        else el.textContent = (Math.round(v * 10) / 10).toString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.35 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  // Telegram link
  const tgUsername = "Your_support_contact"; // контакт для связи (без @)
  const botUsername = "starsiky_bot"; // бот (без @)

  const tgLink = $("#tgLink");
  if (tgLink) tgLink.href = tgUsername ? `https://t.me/${tgUsername}` : "https://t.me/";
  // Bot links
  const botUrl = botUsername ? `https://t.me/${botUsername}` : "https://t.me/";
  ["#botTopLink","#botHeroLink","#botContactLink","#botMobileLink"].forEach(sel => {
    const el = $(sel);
    if (el) el.href = botUrl;
  });

  // Contact lead text + copy
  const leadText = $("#leadText");
  const copyBtn = $("#copyBtn");
  const toast = $("#toast");
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const templates = {
    ru:
`Здравствуйте! Хочу разместиться в Starsiky.

Формат: (ОП / Задания / Микс)
Объём: (от 500)
Ссылка на канал/пост:
ТЗ/требования:`,

    en:
`Hi! I’d like to run a campaign in Starsiky.

Format: (Mandatory subscription / Tasks / Mix)
Volume: (from 500)
Channel/Post link:
Brief / requirements:`
  };

  const showToast = (txt="Copied") => {
    if (!toast) return;
    toast.textContent = txt;
    toast.classList.add("is-on");
    setTimeout(() => toast.classList.remove("is-on"), 1200);
  };

  if (copyBtn && leadText) {
    copyBtn.addEventListener("click", async () => {
      try{
        await navigator.clipboard.writeText(leadText.value);
        showToast(currentLang === "ru" ? "Скопировано" : "Copied");
      }catch(e){
        leadText.select();
        document.execCommand("copy");
        showToast(currentLang === "ru" ? "Скопировано" : "Copied");
      }
    });
  }

  // Language switch
  const i18n = {
    ru: {
      title: "Starsiky — реклама и задания в Telegram (для рекламодателей)",
      desc: "Премиальная витрина Starsiky для рекламодателей: задания, обязательные подписки, прайсы, условия и быстрый запуск.",
      tagline: "для рекламодателей",
      nav_formats: "Форматы",
      nav_pricing: "Прайс",
      nav_proof: "Доверие",
      nav_contact: "Запустить размещение",
      nav_bot: "Открыть бот",
      nav_mobile_contact: "Запустить размещение",
      nav_mobile_bot: "Открыть бот",

      pill: "активный Telegram‑трафик из TikTok",
      hero_h1: "Реклама и задания в <span class=\"grad\">Starsiky</span><br/>когда нужна <span class=\"grad2\">реальная активность</span>, а не «пустые подписки»",
      hero_lead: "Мы приводим людей в ваш канал и даём гарантированный объём действий — подписки и выполнения — через игровую механику Starsiky. Рост аудитории стабильно <b>+750 пользователей в сутки</b> за счёт TikTok‑воронки.",
      cta_pricing: "Посмотреть прайс",
      cta_contact: "Связаться и запустить",
      cta_bot: "Открыть бот",

      badge1_txt: "новых пользователей / сутки",
      badge2_txt: "минимальный объём",
      badge3_kpi: "24–48 ч",
      badge3_txt: "срок выполнения",

      note: "Работаем по предоплате <b>50%</b> (или как договоримся). Объёмы — от <b>500</b> действий. Чем больше объём — тем выгоднее цена. <b>Всегда можем договориться.</b>",

      dash_src: "Источник трафика",
      dash_mech: "Механика",
      dash_mech_val: "Игровые задания + мотивация ⭐",
      dash_quality: "Контроль качества",
      dash_quality_val: "Аудит подписок + антифрод",
      dash_term: "Скорость залива",
      dash_term_val: "в среднем 24–48 часов",
      dash_volume: "Объём",
      dash_volume_val: "От 500 действий",

      logos1:"Telegram", logos2:"TikTok", logos3:"Performance‑подход", logos4:"Прозрачный отчёт", logos5:"Anti‑Fraud",

      formats_h2:"Форматы продвижения",
      formats_p:"Выбирайте то, что нужно: подписки в канал или действия по ТЗ. Мы подстроим механику под вашу задачу.",
      card_op:"Обязательная подписка (ОП)",
      card_op_p:"Пользователь подписывается на ваш канал, иначе не получает доступ к механикам. Есть периодические проверки и аудит.",
      card_op_li1:"Качественные подписки", card_op_li2:"Контроль отписок", card_op_li3:"Отчёт по объёму",

      card_tasks:"Задания",
      card_tasks_p:"Выполнение целевого действия: подписка, реакция, комментарий, переход — любое простое действие по ТЗ.",
      card_tasks_li1:"Гибкое ТЗ", card_tasks_li2:"Плавная выдача объёма", card_tasks_li3:"Фиксация выполнений",

      pricing_h2:"Прайс и условия",
      pricing_p:"Чётко, просто, без «скрытых условий». Минимальный объём — от 500.",

      per_action:"/ выполнение",
      per_sub:"/ подписка",
      top_ribbon:"ТОП",

      price_tasks:"Задания",
      price_tasks_li1:"Любое простое действие по ТЗ",
      price_tasks_li2:"Контроль качества выполнения",
      price_tasks_li3:"Отчёт по объёму",
      price_tasks_meta1:"<b>Минимум:</b> 500 выполнений",
      price_tasks_meta2:"<b>Оплата:</b> предоплата 50% (или как договоримся)",
      price_tasks_btn:"Заказать задания",

      price_op:"Обязательная подписка",
      price_op_li1:"Гейтинг доступом в механике",
      price_op_li2:"Периодический аудит подписки",
      price_op_li3:"Снижение «мёртвых» подписок",
      price_op_meta1:"<b>Минимум:</b> 500 подписок",
      price_op_meta2:"<b>Оплата:</b> предоплата 50% (или как договоримся)",
      price_op_btn:"Заказать ОП",

      price_mix:"Пакет “Микс”",
      price_mix_li1:"ОП + задания под вашу цель",
      price_mix_li2:"Плавная выдача объёма",
      price_mix_li3:"Сценарий под вашу нишу",
      price_mix_price:"индивидуально",
      price_mix_meta1:"<b>Минимум:</b> от 500",
      price_mix_meta2:"<b>Оплата:</b> предоплата 50% (или как договоримся)",
      price_mix_btn:"Обсудить микс",

      deal_note:"Чем больше объём — тем выгоднее цена. <b>Всегда можем договориться</b>.",
      launch_h3:"Как проходит запуск",
      launch_p:"1) ТЗ → 2) согласование → 3) предоплата 50%/по договоренности → 4) запуск → 5) выдача объёма → 6) отчёт.",
      launch_btn:"Запустить сейчас",
      proof_btn:"Посмотреть доверие",

      proof_h2:"Почему нам доверяют",
      proof_p:"Performance‑подход в Telegram: прозрачные правила, аудит и антифрод. Вам важны не «красивые цифры», а действия.",
      proof1t:"Anti‑Fraud & модерация", proof1p:"Аномалии по рефам/тапам/комментам и заданиям отлавливаются и разбираются админом.",
      proof2t:"Отчётность", proof2p:"Фиксация выполнений/подписок + понятная статистика по кампании.",
      proof3t:"Трафик из TikTok", proof3p:"Стабильный приток аудитории. Средний ежедневный прирост — <b>+750</b> пользователей.",
      proof4t:"Гибкая механика", proof4p:"ОП, задания, миксы. Настраиваем под вашу нишу и требования.",

      metrics_h3:"Коротко о главном",
      metrics_p:"Сфокусировано на том, что важно рекламодателю: скорость, объём, прозрачность и контроль.",
      m1v:"+750/сутки", m1t:"стабильный прирост аудитории",
      m2v:"24–48 ч", m2t:"срок выполнения (в среднем)",
      m3v:"от 500", m3t:"минимальный объём размещения",
      m4v:"предоплата 50%", m4t:"или как договоримся",
      proofcard_title:"Доказательства по запросу", proofcard_chip:"скрины / отчёты", proofcard_p:"Покажем статистику из админки, примеры выдачи объёма и отчёты по размещениям — в переписке.", proofcard_f1:"Прозрачные условия", proofcard_f2:"Контроль качества", proofcard_f3:"Anti‑Fraud",
      chart_title:"Рост аудитории", chart_chip:"+750 / день", chart_foot:"Иллюстрация. Можно заменить на скрин статистики из админки.",

      contact_h2:"Срок выполнения — в среднем 24–48 часов",
      contact_p:"Напиши нам, и мы быстро согласуем формат, объём и сроки. Чем точнее ТЗ — тем быстрее старт.",
      contact_k1:"Минимум", contact_v1:"от 500",
      contact_k2:"Оплата", contact_v2:"предоплата 50% / по договоренности",
      contact_k3:"Форматы", contact_v3:"ОП / Задания",
      tg_btn:"Написать в Telegram",
      bot_btn:"Открыть бота",
      copy_btn:"Скопировать текст заявки",
      toast:"Скопировано",
      form_title:"Заявка (шаблон)",
      form_chip:"для копирования",
      form_foot1:"Совет: прикрепи ссылку на канал и краткое ТЗ.",
      form_foot2:"Ответ обычно быстро.",

      footer_top:"Наверх",
      footer_price:"Прайс",
      footer_contact:"Контакты",

      dl_txt:"<b>Бонус:</b> в архиве лежит “animations pack” (SVG‑анимации). Их можно использовать в других страницах."
    },
    en: {
      title: "Starsiky — Telegram ads & tasks (for advertisers)",
      desc: "Premium Starsiky showcase for advertisers: tasks, mandatory subscriptions, pricing, terms and fast launch.",
      tagline: "for advertisers",
      nav_formats: "Formats",
      nav_pricing: "Pricing",
      nav_proof: "Trust",
      nav_contact: "Launch campaign",
      nav_mobile_contact: "Launch campaign",

      pill: "active Telegram traffic from TikTok",
      hero_h1: "Ads & Tasks in <span class=\"grad\">Starsiky</span><br/>when you need <span class=\"grad2\">real actions</span>, not empty subs",
      hero_lead: "We drive people to your channel and deliver a guaranteed volume of actions — subscriptions and completions — using Starsiky’s game mechanics. Growth is stable at <b>+750 users per day</b> via a TikTok funnel.",
      cta_pricing: "See pricing",
      cta_contact: "Contact & launch",
      cta_bot: "Open the bot",

      badge1_txt: "new users / day",
      badge2_txt: "minimum volume",
      badge3_kpi: "24–48h",
      badge3_txt: "avg. delivery",

      note: "Prepayment <b>50%</b> (or as agreed). Minimum volume — <b>500</b> actions. Bigger volume → better price. <b>We can always agree.</b>",

      dash_src: "Traffic source",
      dash_mech: "Mechanics",
      dash_mech_val: "Game tasks + incentive ⭐",
      dash_quality: "Quality control",
      dash_quality_val: "Subscription audits + anti‑fraud",
      dash_term: "Delivery speed",
      dash_term_val: "Usually 24–48 hours",
      dash_volume: "Volume",
      dash_volume_val: "From 500 actions",

      logos1:"Telegram", logos2:"TikTok", logos3:"Performance", logos4:"Transparent reports", logos5:"Anti‑Fraud",

      formats_h2:"Promotion formats",
      formats_p:"Pick what you need: channel subscriptions or actions per brief. We tailor mechanics to your goal.",
      card_op:"Mandatory subscription",
      card_op_p:"A user subscribes to your channel to access the mechanics. Periodic checks and audits are included.",
      card_op_li1:"Higher quality subs", card_op_li2:"Unsub control", card_op_li3:"Volume reporting",

      card_tasks:"Tasks",
      card_tasks_p:"Target action: subscription, reaction, comment, click — any simple action per your brief.",
      card_tasks_li1:"Flexible brief", card_tasks_li2:"Smooth delivery", card_tasks_li3:"Completions tracking",

      pricing_h2:"Pricing & terms",
      pricing_p:"Simple and transparent. Minimum volume — from 500.",

      per_action:"/ completion",
      per_sub:"/ subscription",
      top_ribbon:"TOP",

      price_tasks:"Tasks",
      price_tasks_li1:"Any simple action per brief",
      price_tasks_li2:"Quality control",
      price_tasks_li3:"Volume reporting",
      price_tasks_meta1:"<b>Min:</b> 500 completions",
      price_tasks_meta2:"<b>Payment:</b> prepaid",
      price_tasks_btn:"Order tasks",

      price_op:"Mandatory subscription",
      price_op_li1:"Access gating inside mechanics",
      price_op_li2:"Periodic subscription audit",
      price_op_li3:"Less “dead” subs",
      price_op_meta1:"<b>Min:</b> 500 subscriptions",
      price_op_meta2:"<b>Payment:</b> prepaid",
      price_op_btn:"Order subs",

      price_mix:"Mix package",
      price_mix_li1:"Subs + tasks to match your goal",
      price_mix_li2:"Smooth delivery",
      price_mix_li3:"Scenario tailored to your niche",
      price_mix_price:"custom",
      price_mix_meta1:"<b>Min:</b> from 500",
      price_mix_meta2:"<b>Payment:</b> prepaid",
      price_mix_btn:"Discuss mix",

      deal_note:"Higher volume = better price. <b>We can always negotiate</b>.",
      launch_h3:"How it works",
      launch_p:"1) Brief → 2) approval → 3) prepaid → 4) launch → 5) delivery → 6) report.",
      launch_btn:"Launch now",
      proof_btn:"See trust",

      proof_h2:"Why advertisers trust us",
      proof_p:"Performance approach in Telegram: clear rules, audits and anti‑fraud. What matters is actions.",
      proof1t:"Anti‑Fraud & moderation", proof1p:"We detect anomalies in referrals/taps/comments/tasks and review them in admin panel.",
      proof2t:"Reporting", proof2p:"Tracking of completions/subscriptions with simple campaign stats.",
      proof3t:"TikTok traffic", proof3p:"Stable inflow. Average daily growth — <b>+750</b> users.",
      proof4t:"Flexible mechanics", proof4p:"Subs, tasks, mixes — tailored to your niche and requirements.",

      metrics_h3:"Key facts",
      metrics_p:"Focused on what advertisers care about: speed, volume, transparency and control.",
      m1v:"+750/day", m1t:"stable audience growth",
      m2v:"24–48h", m2t:"average delivery time",
      m3v:"500+", m3t:"minimum order volume",
      m4v:"prepaid", m4t:"we work prepaid only",
      proofcard_title:"Proof on request", proofcard_chip:"screens / reports", proofcard_p:"We can show admin stats, delivery examples and campaign reports in chat.", proofcard_f1:"Transparent terms", proofcard_f2:"Quality control", proofcard_f3:"Anti‑Fraud",
      chart_title:"Audience growth", chart_chip:"+750 / day", chart_foot:"Illustration. Replace with a screenshot from admin stats.",

      contact_h2:"Average delivery — 24–48 hours",
      contact_p:"Message us to confirm format, volume and timeline. The clearer the brief, the faster the launch.",
      contact_k1:"Minimum", contact_v1:"500+",
      contact_k2:"Payment", contact_v2:"prepaid",
      contact_k3:"Formats", contact_v3:"Subs / Tasks",
      tg_btn:"Message on Telegram",
      bot_btn:"Open bot",
      copy_btn:"Copy request text",
      toast:"Copied",
      form_title:"Request template",
      form_chip:"copy & paste",
      form_foot1:"Tip: attach your channel link and a short brief.",
      form_foot2:"We reply fast.",

      footer_top:"Top",
      footer_price:"Pricing",
      footer_contact:"Contact",

      dl_txt:"<b>Bonus:</b> the archive includes an “animations pack” (SVG animations). Use them on other pages."
    }
  };

  const titleEl = document.querySelector('title');
  const metaDesc = document.querySelector('meta[name="description"]');
  let currentLang = (localStorage.getItem('lang') || 'ru').toLowerCase();
  if (!i18n[currentLang]) currentLang = 'ru';

  const applyLang = (lang) => {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    const dict = i18n[lang];
    if (titleEl) titleEl.textContent = dict.title;
    if (metaDesc) metaDesc.setAttribute('content', dict.desc);

    // textContent
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!key || !(key in dict)) return;
      el.textContent = dict[key];
    });

    // innerHTML
    $$('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (!key || !(key in dict)) return;
      el.innerHTML = dict[key];
    });

    // update lead template
    if (leadText) leadText.value = templates[lang] || templates.ru;

    // update buttons state
    $$('.lang__btn').forEach(b => {
      b.classList.toggle('is-active', (b.dataset.lang || 'ru') === lang);
    });
  };

  // wire buttons
  $$('.lang__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = (btn.dataset.lang || 'ru').toLowerCase();
      if (!i18n[lang]) return;
      applyLang(lang);
    });
  });

  // Set initial language (prefer saved, fallback by browser)
  const browserPref = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'ru';
  applyLang(localStorage.getItem('lang') ? currentLang : browserPref);

  // Premium background: starfield canvas
  const canvas = $("#stars");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  let W=0, H=0;

  const resize = () => {
    W = canvas.width = Math.floor(innerWidth * DPR);
    H = canvas.height = Math.floor(innerHeight * DPR);
    canvas.style.width = innerWidth + "px";
    canvas.style.height = innerHeight + "px";
  };
  window.addEventListener("resize", resize);
  resize();

  const rand = (a,b) => a + Math.random()*(b-a);
  const stars = Array.from({length: 140}, () => ({
    x: rand(0, W),
    y: rand(0, H),
    r: rand(0.6, 1.8) * DPR,
    s: rand(0.10, 0.40) * DPR,
    o: rand(0.15, 0.75),
    tw: rand(0, Math.PI*2),
  }));

  let last = performance.now();
  const loop = (t) => {
    const dt = Math.min(32, t-last); last = t;
    ctx.clearRect(0,0,W,H);

    const g = ctx.createRadialGradient(W*0.25, H*0.2, 0, W*0.25, H*0.2, Math.max(W,H));
    g.addColorStop(0, "rgba(255,211,110,0.08)");
    g.addColorStop(0.6, "rgba(119,168,255,0.05)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0,0,W,H);

    for (const p of stars){
      p.y += p.s * (dt/16);
      p.x += 0.05 * Math.sin((t/1000) + p.tw) * DPR;
      if (p.y > H + 10*DPR){ p.y = -10*DPR; p.x = rand(0,W); }

      const tw = 0.35 + 0.65*Math.sin((t/900) + p.tw);
      const alpha = Math.max(0, Math.min(1, p.o * (0.65 + 0.35*tw)));

      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
