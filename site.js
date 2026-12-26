(() => {
  "use strict";

  const WEB3FORMS_ACCESS_KEY = "9cd30c6e-e2b0-4636-9478-f7c610752891";
  const WHATSAPP_NUMBER = "5491176445565";
  // Activate only after supplying a verified GA4 Measurement ID for this site.
  // First disable automatic outbound/form/search measurement in that GA4 stream.
  const GA4_MEASUREMENT_ID = "";

  const localeConfigs = {
    es: {
      numberLocale: "es-AR",
      mobileMenu: "Menú móvil",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      routes: {
        home: "/",
        onDemand: "/impresion-3d-a-pedido/",
        spares: "/repuestos-impresos-3d/",
        custom: "/productos-personalizados/",
        shop: "/tienda/",
        contact: "/contacto/",
        policies: "/politicas-de-impresion-3d/",
      },
      calculator: {
        reset: "restaurar valores base",
        resultAnnouncement: "Resultado estimado:",
        restored: "Se restauraron los valores de ejemplo.",
        invalidNumber: "Ingresá un número igual o mayor que 0.",
        invalidMinutes: "Ingresá minutos entre 0 y 59.",
        moneyLabels: {
          filamentKg: "Precio KG",
          kwh: "Precio kWh",
          spareParts: "Precio repuestos",
          supplies: "Insumos",
        },
      },
      contact: {
        unavailable: "El formulario no está configurado. Escribinos por WhatsApp y te respondemos ahí.",
        sending: "Enviando consulta...",
        success: "Consulta enviada. Te respondemos apenas podamos.",
        error: "No pudimos enviar el email. Tu consulta sigue en el formulario: podés reintentar o continuar por WhatsApp.",
        subject: "Nueva consulta desde Eze en 3D",
        prepared: "Tu consulta está preparada. Revisá el mensaje en WhatsApp y tocá enviar. Después podés adjuntar tu archivo o tus fotos en ese chat.",
        continue: "Continuar en WhatsApp",
        emailRequired: "Para recibir la respuesta por email, completá tu correo.",
        messageRequired: "Contanos qué necesitás imprimir; el mensaje no puede quedar vacío.",
        labels: ["Nombre", "Proyecto", "Cantidad", "Medidas, material o fecha", "Consulta"],
        greeting: "Hola Eze, quisiera pedir un presupuesto de impresión 3D.",
        attachment: "Voy a adjuntar el archivo STL, 3MF u OBJ, o fotos con medidas, en este chat.",
      },
      whatsapp: {
        label: "Pedir presupuesto por WhatsApp (abre una pestaña nueva)",
        title: "¿Tenés un archivo o una idea? Hablemos por WhatsApp",
        messages: {
          home: "Hola Eze, quiero pedir presupuesto para una impresión 3D. Puedo enviar un archivo STL, 3MF u OBJ, o una foto con medidas.",
          onDemand: "Hola Eze, quiero cotizar una impresión 3D a pedido. Te comparto el archivo o los detalles de la pieza por este chat.",
          spares: "Hola Eze, necesito un repuesto impreso en 3D. Te voy a compartir fotos, medidas y el uso de la pieza.",
          custom: "Hola Eze, quiero consultar por un producto personalizado. Te cuento mi idea, cantidad y fecha aproximada.",
          shop: "Hola Eze, tengo una consulta sobre un producto de la tienda.",
          contact: "Hola Eze, quiero pedir un presupuesto. Te cuento qué necesito imprimir y puedo adjuntar archivos o fotos en este chat.",
          policies: "Hola Eze, tengo una consulta sobre las condiciones de un pedido de impresión 3D.",
        },
      },
    },
    en: {
      numberLocale: "en-US",
      mobileMenu: "Mobile menu",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      routes: {
        home: "/en/",
        onDemand: "/en/3d-printing-on-demand/",
        spares: "/en/3d-printed-spare-parts/",
        custom: "/en/custom-3d-printed-products/",
        shop: "/en/shop/",
        contact: "/en/contact/",
        policies: "/en/3d-printing-policies/",
      },
      calculator: {
        reset: "restore default values",
        resultAnnouncement: "Estimated result:",
        restored: "Example values restored.",
        invalidNumber: "Enter a number greater than or equal to 0.",
        invalidMinutes: "Enter minutes between 0 and 59.",
        moneyLabels: {
          filamentKg: "Price per kg",
          kwh: "Price per kWh",
          spareParts: "Spare-parts cost",
          supplies: "Supplies",
        },
      },
      contact: {
        unavailable: "The form is not configured. Message us on WhatsApp and we will reply there.",
        sending: "Sending inquiry...",
        success: "Inquiry sent. We will reply as soon as possible.",
        error: "We could not send the email. Your inquiry is still in the form: try again or continue in WhatsApp.",
        subject: "New inquiry from Eze en 3D",
        prepared: "Your inquiry is ready. Review the message in WhatsApp and tap send. Then attach your file or photos in that chat.",
        continue: "Continue in WhatsApp",
        emailRequired: "Enter your email address to receive a reply by email.",
        messageRequired: "Tell us what you need to print; the message cannot be empty.",
        labels: ["Name", "Project", "Quantity", "Dimensions, material or date", "Inquiry"],
        greeting: "Hi Eze, I would like a quote for a 3D print.",
        attachment: "I will attach the STL, 3MF or OBJ file, or photos with measurements, in this chat.",
      },
      whatsapp: {
        label: "Request a quote on WhatsApp (opens a new tab)",
        title: "Have a file or an idea? Chat with us on WhatsApp",
        messages: {
          home: "Hi Eze, I would like a 3D printing quote. I can send an STL, 3MF or OBJ file, or a photo with measurements.",
          onDemand: "Hi Eze, I would like an on-demand 3D printing quote. I will share the file or part details in this chat.",
          spares: "Hi Eze, I need a 3D-printed spare part. I will share photos, measurements and how the part is used.",
          custom: "Hi Eze, I would like a custom product. I will share my idea, quantity and approximate deadline.",
          shop: "Hi Eze, I have a question about a product in your shop.",
          contact: "Hi Eze, I would like a quote. I will explain what I need to print and can attach files or photos in this chat.",
          policies: "Hi Eze, I have a question about your 3D printing order policies.",
        },
      },
    },
    pt: {
      numberLocale: "pt-BR",
      mobileMenu: "Menu móvel",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      routes: {
        home: "/pt/",
        onDemand: "/pt/impressao-3d-sob-demanda/",
        spares: "/pt/pecas-de-reposicao-impressas-em-3d/",
        custom: "/pt/produtos-personalizados-impressos-em-3d/",
        shop: "/pt/loja/",
        contact: "/pt/contato/",
        policies: "/pt/politicas-de-impressao-3d/",
      },
      calculator: {
        reset: "restaurar valores padrão",
        resultAnnouncement: "Resultado estimado:",
        restored: "Os valores de exemplo foram restaurados.",
        invalidNumber: "Digite um número maior ou igual a 0.",
        invalidMinutes: "Digite os minutos entre 0 e 59.",
        moneyLabels: {
          filamentKg: "Preço por kg",
          kwh: "Preço por kWh",
          spareParts: "Custo de reposição",
          supplies: "Insumos",
        },
      },
      contact: {
        unavailable: "O formulário não está configurado. Fale pelo WhatsApp e responderemos por lá.",
        sending: "Enviando consulta...",
        success: "Consulta enviada. Responderemos assim que possível.",
        error: "Não foi possível enviar o email. Sua consulta continua no formulário: tente novamente ou continue no WhatsApp.",
        subject: "Nova consulta pelo site Eze en 3D",
        prepared: "Sua consulta está pronta. Revise a mensagem no WhatsApp e toque em enviar. Depois, anexe seu arquivo ou fotos nessa conversa.",
        continue: "Continuar no WhatsApp",
        emailRequired: "Preencha seu email para receber a resposta por email.",
        messageRequired: "Conte o que precisa imprimir; a mensagem não pode ficar vazia.",
        labels: ["Nome", "Projeto", "Quantidade", "Medidas, material ou data", "Consulta"],
        greeting: "Olá Eze, gostaria de pedir um orçamento de impressão 3D.",
        attachment: "Vou anexar o arquivo STL, 3MF ou OBJ, ou fotos com medidas, nesta conversa.",
      },
      whatsapp: {
        label: "Pedir orçamento pelo WhatsApp (abre uma nova aba)",
        title: "Tem um arquivo ou uma ideia? Fale conosco pelo WhatsApp",
        messages: {
          home: "Olá Eze, gostaria de um orçamento de impressão 3D. Posso enviar um arquivo STL, 3MF ou OBJ, ou uma foto com medidas.",
          onDemand: "Olá Eze, gostaria de um orçamento de impressão 3D sob demanda. Vou compartilhar o arquivo ou os detalhes da peça nesta conversa.",
          spares: "Olá Eze, preciso de uma peça de reposição impressa em 3D. Vou compartilhar fotos, medidas e o uso da peça.",
          custom: "Olá Eze, gostaria de um produto personalizado. Vou contar minha ideia, quantidade e prazo aproximado.",
          shop: "Olá Eze, tenho uma dúvida sobre um produto da loja.",
          contact: "Olá Eze, gostaria de pedir um orçamento. Vou contar o que preciso imprimir e posso anexar arquivos ou fotos nesta conversa.",
          policies: "Olá Eze, tenho uma dúvida sobre as condições de um pedido de impressão 3D.",
        },
      },
    },
    ru: {
      numberLocale: "ru-RU",
      mobileMenu: "Мобильное меню",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      routes: {
        home: "/ru/",
        onDemand: "/ru/3d-pechat-na-zakaz/",
        spares: "/ru/zapchasti-3d-pechat/",
        custom: "/ru/individualnye-izdeliya-3d-pechat/",
        shop: "/ru/magazin/",
        contact: "/ru/kontakty/",
        policies: "/ru/politika-3d-pechati/",
      },
      calculator: {
        reset: "восстановить значения",
        resultAnnouncement: "Расчётная сумма:",
        restored: "Примерные значения восстановлены.",
        invalidNumber: "Введите число больше или равное 0.",
        invalidMinutes: "Введите минуты от 0 до 59.",
        moneyLabels: {
          filamentKg: "Цена за кг",
          kwh: "Цена за кВт·ч",
          spareParts: "Стоимость запчастей",
          supplies: "Расходники",
        },
      },
      contact: {
        unavailable: "Форма не настроена. Напишите нам в WhatsApp, и мы ответим там.",
        sending: "Отправка запроса...",
        success: "Запрос отправлен. Мы ответим как можно скорее.",
        error: "Не удалось отправить email. Ваш запрос сохранен в форме: попробуйте снова или продолжите в WhatsApp.",
        subject: "Новый запрос с сайта Eze en 3D",
        prepared: "Ваш запрос готов. Проверьте сообщение в WhatsApp и нажмите «Отправить». Затем прикрепите файл или фотографии в этом чате.",
        continue: "Продолжить в WhatsApp",
        emailRequired: "Укажите электронную почту, чтобы получить ответ по email.",
        messageRequired: "Расскажите, что нужно напечатать; сообщение не может быть пустым.",
        labels: ["Имя", "Проект", "Количество", "Размеры, материал или дата", "Запрос"],
        greeting: "Здравствуйте, Эзе! Я хочу узнать стоимость 3D-печати.",
        attachment: "Я прикреплю файл STL, 3MF или OBJ либо фотографии с размерами в этом чате.",
      },
      whatsapp: {
        label: "Запросить расчет в WhatsApp (откроется новая вкладка)",
        title: "Есть файл или идея? Напишите нам в WhatsApp",
        messages: {
          home: "Здравствуйте, Эзе! Я хочу узнать стоимость 3D-печати. Могу прислать файл STL, 3MF или OBJ либо фото с размерами.",
          onDemand: "Здравствуйте, Эзе! Мне нужен расчет 3D-печати на заказ. Я пришлю файл или описание детали в этом чате.",
          spares: "Здравствуйте, Эзе! Мне нужна запчасть, напечатанная на 3D-принтере. Я пришлю фото, размеры и описание назначения детали.",
          custom: "Здравствуйте, Эзе! Хочу заказать индивидуальное изделие. Я расскажу об идее, количестве и желаемом сроке.",
          shop: "Здравствуйте, Эзе! У меня вопрос о товаре из вашего магазина.",
          contact: "Здравствуйте, Эзе! Хочу узнать стоимость печати. Расскажу о проекте и прикреплю файлы или фото в этом чате.",
          policies: "Здравствуйте, Эзе! У меня вопрос об условиях заказа 3D-печати.",
        },
      },
    },
  };

  const siteLocale = getSiteLocale();
  const localeConfig = localeConfigs[siteLocale];
  const analyticsHosts = new Set(["ezeen3d.com.ar", "www.ezeen3d.com.ar"]);
  const sentClarityTags = new Set();
  let trackingInitialized = false;
  let ga4Initialized = false;
  let ga4Active = false;
  let ga4PageContext = null;

  // Banco Nación, billetes / compra, 20-10-2026. Fuente: https://www.bna.com.ar/Personas/
  const currencyData = {
    ARS: {
      label: "ARS $",
      locale: "es-AR",
      rate: 1,
      defaults: {
        filamentKg: 26500,
        kwh: 140,
        spareParts: 150000,
        supplies: 0,
      },
    },
    USD: {
      label: "USD US$",
      locale: "en-US",
      rate: 1495,
      defaults: {
        filamentKg: 17.73,
        kwh: 0.09,
        spareParts: 100.33,
        supplies: 0,
      },
    },
    EUR: {
      label: "EUR €",
      locale: "de-DE",
      rate: 1680,
      defaults: {
        filamentKg: 15.77,
        kwh: 0.08,
        spareParts: 89.29,
        supplies: 0,
      },
    },
  };

  const fieldOrder = [
    "filamentKg",
    "kwh",
    "watts",
    "machineHours",
    "spareParts",
    "errorMargin",
    "printHours",
    "printMinutes",
    "grams",
    "supplies",
    "profitMultiplier",
  ];
  const moneyFields = ["filamentKg", "kwh", "spareParts", "supplies"];
  const fieldSteps = {
    filamentKg: { ARS: "100", foreign: "0.01" },
    kwh: { ARS: "10", foreign: "0.01" },
    watts: "10",
    machineHours: "100",
    spareParts: { ARS: "100", foreign: "0.01" },
    errorMargin: "1",
    printHours: "1",
    printMinutes: "5",
    grams: "10",
    supplies: { ARS: "100", foreign: "0.01" },
    profitMultiplier: "0.1",
  };
  const moneyLabelByField = localeConfig.calculator.moneyLabels;

  const baseForm = {
    filamentKg: currencyData.ARS.defaults.filamentKg,
    kwh: 140,
    watts: 120,
    machineHours: 4300,
    spareParts: 150000,
    errorMargin: 15,
    printHours: 1,
    printMinutes: 0,
    grams: 100,
    supplies: 0,
    profitMultiplier: 3,
  };

  const menuIcon =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 7h16"></path><path d="M4 12h16"></path><path d="M4 17h16"></path></svg>';
  const closeIcon =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

  document.addEventListener("DOMContentLoaded", () => {
    initWhatsappLink();
    initMobileMenu();
    initModels();
    checkPriceDate();
    initGA4();
    initTracking();
    initCalculator();
    initContactForm();
  }, { once: true });

  function initMobileMenu() {
    const button = document.querySelector(".menu-button");
    const header = document.querySelector(".site-header");
    const navContainer = document.querySelector(".site-header .nav");
    if (!button || !header || !navContainer) return;

    let menu = document.getElementById("mobile-menu");
    if (!menu) {
      menu = document.createElement("nav");
      menu.id = "mobile-menu";
      menu.className = "mobile-menu";
      menu.setAttribute("aria-label", localeConfig.mobileMenu);
      menu.hidden = true;

      // Reuse the localized links and fragment targets of the desktop menu.
      for (const item of navContainer.querySelectorAll(".nav-links a")) {
        const link = item.cloneNode(true);
        link.addEventListener("click", () => setMenuOpen(false, "navigation"));
        menu.append(link);
      }

      const chat = document.querySelector(".whatsapp-float");
      if (chat) {
        const link = chat.cloneNode(true);
        link.className = "menu-quote";
        link.hidden = false;
        link.dataset.analyticsLocation = "mobile_menu";
        link.append("WhatsApp");
        link.addEventListener("click", () => setMenuOpen(false, "navigation"));
        menu.append(link);
      }
      header.insertBefore(menu, navContainer.nextSibling);
    }

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      setMenuOpen(button.getAttribute("aria-expanded") !== "true", "button");
    });

    document.addEventListener("click", (event) => {
      if (
        button.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false, "outside_click");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || button.getAttribute("aria-expanded") !== "true") return;
      setMenuOpen(false, "escape");
      button.focus({ preventScroll: true });
    });

    document.addEventListener("focusin", (event) => {
      if (button.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
        setMenuOpen(false, "focus_out");
      }
    });

    const desktop = window.matchMedia("(min-width: 981px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenuOpen(false, "viewport_change");
    };
    if (desktop.addEventListener) desktop.addEventListener("change", closeOnDesktop);
    else desktop.addListener(closeOnDesktop);

    function setMenuOpen(open, reason) {
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? localeConfig.closeMenu : localeConfig.openMenu);
      button.innerHTML = open ? closeIcon : menuIcon;
      menu.hidden = !open;
      if (open === wasOpen) return;
      trackConversion(open ? "mobile_menu_open" : "mobile_menu_close", open
        ? { mobile_menu_used: "true" }
        : { mobile_menu_close_reason: reason });
    }
  }

  function initWhatsappLink() {
    const link = document.querySelector(".whatsapp-float");
    if (!link) return;
    const page = document.body.dataset.page || "home";
    // The calculator is a resource for printer owners, not a quote funnel.
    if (page === "calculator") {
      link.remove();
      return;
    }
    const content = localeConfig.whatsapp;
    link.href = whatsappUrl(content.messages[page] || content.messages.home);
    link.setAttribute("aria-label", content.label);
    link.title = content.title;
    // On small screens reuse the shortcut in the sticky header so it never
    // covers the gallery, product links or form.
    const primary = document.querySelector('.hero-actions a[href^="https://wa.me/"]');
    const nav = document.querySelector(".site-header .nav");
    if (primary && nav) {
      link.hidden = true;
      nav.querySelector(".nav-action")?.before(link);
      // A jump to a fragment can skip over the entire CTA between two frames.
      // Compare the actual positions, including when the header changes height.
      const updateShortcut = () => {
        const hide = primary.getBoundingClientRect().bottom > nav.getBoundingClientRect().bottom;
        if (link.hidden !== hide) {
          link.hidden = hide;
          nav.classList.toggle("has-chat", !hide);
        }
      };
      updateShortcut();
      window.addEventListener("scroll", updateShortcut, { passive: true });
      window.addEventListener("resize", updateShortcut);
      window.addEventListener("pageshow", updateShortcut);
      document.fonts?.ready.then(updateShortcut);
    }
    link.dataset.analyticsAction = "whatsapp";
    link.dataset.analyticsLocation = "floating_button";
    link.dataset.analyticsService = page;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  function initModels() {
    const gallery = document.querySelector(".model-gallery");
    if (!gallery) return;
    const models = [...gallery.querySelectorAll(".model")];
    const controls = gallery.querySelector(".model-controls");
    if (models.length < 2 || !controls) return;
    let current = 0;
    const turnModel = modelMotion(gallery);
    turnModel(models[current]);
    function changeModel(step) {
      models[current].hidden = true;
      current = (current + step + models.length) % models.length;
      models[current].hidden = false;
      turnModel(models[current]);
    }
    controls.hidden = false;
    const [previous, next] = controls.querySelectorAll("button");
    previous.addEventListener("click", () => changeModel(-1));
    next.addEventListener("click", () => changeModel(1));

    let start = null;
    gallery.addEventListener("touchstart", (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    gallery.addEventListener("touchcancel", () => { start = null; });
    gallery.addEventListener("touchend", (event) => {
      if (!start) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        if (event.cancelable) event.preventDefault();
        changeModel(dx < 0 ? 1 : -1);
      }
    });
  }

  // Each clip stores 49 evenly spaced views, with the still image at the center.
  // Move the playhead only in response to input. Never play the clip on a timer.
  function modelMotion(gallery) {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const network = navigator.connection;
    const probe = document.createElement("video");
    if (!motion.addEventListener || !probe.requestVideoFrameCallback || !probe.canPlayType('video/mp4; codecs="avc1.64001F"') ||
        !("IntersectionObserver" in window) || navigator.hardwareConcurrency < 4 || navigator.deviceMemory < 4) return () => {};

    const center = 24;
    const fps = 30;
    let touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let ready = document.readyState === "complete";
    let visible = false;
    let image, drawing, clip, download, pointer, startY, stalled, request;
    let position = 0, goal = 0, previous = 0, lastSeek = 0, slowSeeks = 0;
    let failed = false;

    function release() {
      cancelAnimationFrame(request);
      clearTimeout(stalled);
      request = position = goal = previous = lastSeek = 0;
      if (!clip) return;
      drawing.classList.remove("turning");
      const old = clip;
      clip = null;
      download.abort();
      if (old.src) URL.revokeObjectURL(old.src);
      old.remove();
      old.removeAttribute("src");
      old.load();
    }

    function queue() {
      if (!request) request = requestAnimationFrame(render);
    }

    async function prepare() {
      const video = document.createElement("video");
      clip = video;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.disablePictureInPicture = true;
      video.setAttribute("aria-hidden", "true");
      function fallback() {
        if (clip !== video) return;
        failed = true;
        release();
      }
      video.addEventListener("error", fallback);
      video.addEventListener("loadedmetadata", () => {
        if (clip !== video) return;
        if (Math.abs(video.duration * fps - (2 * center + 1)) > .5) return fallback();
        clearTimeout(stalled);
        queue();
      });
      video.addEventListener("seeked", () => {
        if (clip !== video) return;
        clearTimeout(stalled);
        slowSeeks = performance.now() - lastSeek > 120 ? slowSeeks + 1 : 0;
        lastSeek = 0;
        if (slowSeeks >= 3 || video.readyState < 2) return fallback();
        drawing.classList.toggle("turning", position !== 0 || goal !== 0);
        if (position !== goal) queue();
      });
      drawing.append(video);
      stalled = setTimeout(fallback, 4500);
      // One small, seekable source even when the server ignores Range requests.
      download = new AbortController();
      try {
        const response = await fetch(image.dataset.turn, { signal: download.signal });
        if (!response.ok) return fallback();
        const file = await response.blob();
        if (clip === video) video.src = URL.createObjectURL(file);
      } catch {
        fallback();
      }
    }

    // Seek once per repaint at most. While the decoder is busy, keep only
    // the latest target so a quick reversal never queues a series of old views.
    function render(now) {
      request = 0;
      if (!ready || !visible || !image?.naturalWidth || document.hidden || failed || !motion.matches ||
          network?.saveData || /2g|3g/.test(network?.effectiveType) || network?.downlink < 3) return release();
      const box = drawing.getBoundingClientRect();
      let amount = 0;
      if (pointer && pointer.y >= box.top && pointer.y <= box.bottom) {
        const x = (pointer.x - box.left) / box.width - .5;
        const y = (pointer.y - box.top) / box.height - .5;
        amount = -2.25 * x + .55 * y;
      } else if (touch) {
        amount = (window.scrollY - startY) / box.height;
      }
      goal = Math.round(center * Math.max(-1, Math.min(1, amount)));
      if (!clip) {
        if (goal) prepare();
        return;
      }
      if (!clip.readyState || lastSeek) return;
      if (position === goal) {
        if (!goal) drawing.classList.remove("turning");
        return;
      }
      const elapsed = Math.max(8, Math.min(40, now - previous));
      previous = now;
      const delta = goal - position;
      const step = Math.max(1, Math.round(Math.abs(delta) * (1 - Math.exp(-elapsed / 75))));
      position += Math.sign(delta) * Math.min(5, step);
      lastSeek = performance.now();
      stalled = setTimeout(() => { failed = true; release(); }, 1800);
      clip.currentTime = (center + position + .25) / fps;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
      else release();
    });
    observer.observe(gallery);
    gallery.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      touch = false;
      pointer = { x: event.clientX, y: event.clientY };
      queue();
    });
    gallery.addEventListener("pointerleave", () => { pointer = null; queue(); });
    window.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") {
        touch = true;
        pointer = null;
      }
    }, { passive: true });
    window.addEventListener("scroll", () => {
      if (visible && (touch || pointer)) queue();
    }, { passive: true });
    document.addEventListener("visibilitychange", () => document.hidden ? release() : queue());
    motion.addEventListener("change", queue);
    network?.addEventListener?.("change", queue);
    if (!ready) window.addEventListener("load", () => { ready = true; queue(); }, { once: true });
    return (model) => {
      release();
      image = model.querySelector("img[data-turn]");
      drawing = model.querySelector(".model-drawing");
      pointer = null;
      startY = window.scrollY;
      failed = false;
      slowSeeks = 0;
      if (image && !image.complete) image.addEventListener("load", queue, { once: true });
    };
  }

  // Keep the links but retire prices if scheduled refreshes stop.
  function checkPriceDate() {
    const date = document.querySelector("time[data-price-date]");
    if (!date) return;
    const checked = Date.parse(date.dateTime + "T00:00:00-03:00");
    const age = Date.now() - checked;
    if (age >= 0 && age < 3 * 86400000 && document.querySelector(".price:not([hidden])")) return;
    document.querySelectorAll(".price, .price-note").forEach((item) => { item.hidden = true; });
  }

  function initTracking() {
    if (!analyticsEnabled() || trackingInitialized) return;
    trackingInitialized = true;
    initSessionContext();
    document.addEventListener("click", (event) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || event.defaultPrevented || link.classList.contains("quote-fallback")) return;
      let destination;
      try {
        destination = new URL(link.href, window.location.origin);
      } catch (error) {
        return;
      }
      const hostname = destination.hostname;
      const location = link.dataset.analyticsLocation || getLinkLocation(link);
      if (hostname === "wa.me") {
        trackWhatsappHandoff(link);
        return;
      }
      if (hostname === "www.instagram.com" || hostname === "instagram.com") {
        trackConversion("instagram_click", { location });
        return;
      }
      if (hostname === "ezeen3d.mitiendanube.com") {
        const tags = {
          store_location: location,
          cta_text: link.dataset.analyticsLabel || "store",
          service_interest: "tienda",
          conversion_type: "store_visit",
          outcome: "handoff",
        };
        trackConversion("store_click", tags);
        // Retain both historical event names; neither represents a completed purchase.
        trackConversion("online_shop_click", { location });
        trackConversion("conversion_store_visit", { conversion_type: "store_visit" });
        return;
      }
      if (link.dataset.analyticsAction === "reviews") {
        trackConversion("google_reviews_click", { location });
        return;
      }
      if (destination.origin !== window.location.origin) return;
      const context = getNavigationContext(destination);
      if (link.dataset.analyticsAction === "service") {
        trackConversion("service_click", {
          cta_location: location,
          service_card: link.dataset.analyticsTarget || context?.target,
          service_interest: link.dataset.analyticsService || context?.service,
        });
        return;
      }
      if (!context && link.dataset.analyticsAction !== "navigation") return;
      trackConversion("navigation_click", {
        navigation_location: location,
        navigation_target: link.dataset.analyticsTarget || context?.target,
        service_interest: link.dataset.analyticsService || context?.service,
      });
    });
    initFaqTracking();
    initSectionVisibility();
    initScrollMilestones();
  }

  function trackWhatsappHandoff(link) {
    trackConversion("whatsapp_click", {
      cta_location: link?.matches(".nav .whatsapp-float") && window.matchMedia("(max-width: 1240px)").matches
        ? "header_whatsapp" : link?.dataset.analyticsLocation || (link ? getLinkLocation(link) : "contact_form"),
      cta_text: link?.dataset.analyticsLabel || "whatsapp",
      service_interest: link?.dataset.analyticsService || document.body.dataset.page || "general",
      conversion_type: "whatsapp",
      outcome: "handoff_attempt",
    });
    trackConversion("conversion_whatsapp", { conversion_type: "whatsapp", outcome: "handoff_attempt" });
  }

  function getNavigationContext(destination) {
    const anchors = { "#servicios": "services", "#como-pedir": "process", "#datos-para-cotizar": "quote_requirements", "#preguntas": "faq", "#resenas": "reviews", "#presupuesto": "quote_form", "#contenido": "content" };
    if (anchors[destination.hash]) return { target: anchors[destination.hash] };
    if (["/calculadora", "/en/3d-printing-cost-calculator", "/pt/calculadora-de-custos-de-impressao-3d", "/ru/kalkulyator-stoimosti-3d-pechati"].includes(normalizePath(destination.pathname))) {
      return { target: "calculadora" };
    }
    const targets = { home: "home", onDemand: "impresion_3d", spares: "repuestos", custom: "personalizados", shop: "tienda", contact: "contacto", policies: "politicas" };
    for (const config of Object.values(localeConfigs)) {
      for (const [key, route] of Object.entries(config.routes)) {
        if (normalizePath(destination.pathname) !== normalizePath(route)) continue;
        const target = targets[key];
        return { target, ...(key !== "home" ? { service: target } : {}) };
      }
    }
    return null;
  }

  function initSessionContext() {
    let trafficContext = "direct";
    if (document.referrer) {
      try {
        trafficContext = new URL(document.referrer).hostname.replace(/^www\./, "") === window.location.hostname.replace(/^www\./, "") ? "internal" : "external";
      } catch (error) {
        trafficContext = "external";
      }
    }
    setClarityTag("page_type", document.body.dataset.page === "home" ? "homepage" : document.body.dataset.page || "page");
    setClarityTag("page_audience", getPageAudience());
    if (getPageAudience() === "commercial") setClarityTag("site_version", "catalogo_202612");
    setClarityTag("language", siteLocale);
    setClarityTag("traffic_context", trafficContext);
  }

  function initFaqTracking() {
    document.querySelectorAll("details.faq-item").forEach((item, index) => {
      let wasOpen = item.open;
      item.addEventListener("toggle", () => {
        if (item.open === wasOpen) return;
        wasOpen = item.open;
        trackConversion(item.open ? "faq_open" : "faq_close", {
          faq_question: analyticsToken(item.id) || `faq_${index + 1}`,
        });
      });
    });
  }

  function initSectionVisibility() {
    if (!("IntersectionObserver" in window)) return;
    const sections = new Map();
    const viewed = new Set();
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const name = sections.get(entry.target);
        if (!name || viewed.has(name) || !entry.isIntersecting || entry.intersectionRatio < 0.6) return;
        viewed.add(name);
        trackConversion(`section_view_${name}`, { section_reached: name });
        observer.unobserve(entry.target);
      });
    }, { threshold: [0.6], rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll("main > section, main section[data-analytics-section]").forEach((section, index) => {
      const name = (analyticsToken(section.dataset.analyticsSection) || `section_${index + 1}`).toLowerCase().replace(/-/g, "_");
      const target = section.querySelector(".section-heading, h1, h2") || section;
      sections.set(target, name);
      observer.observe(target);
    });
  }

  function initScrollMilestones() {
    const reached = new Set();
    let ticking = false;
    let hasScrolled = false;
    function checkDepth() {
      ticking = false;
      if (!hasScrolled) return;
      const height = document.documentElement.scrollHeight;
      if (height <= 0) return;
      const depth = Math.min(100, ((window.scrollY + window.innerHeight) / height) * 100);
      [25, 50, 75, 90].forEach((milestone) => {
        if (depth < milestone || reached.has(milestone)) return;
        reached.add(milestone);
        trackConversion(`scroll_${milestone}`, { scroll_depth: String(milestone) });
      });
    }
    function schedule() {
      if (ticking || !hasScrolled) return;
      ticking = true;
      window.requestAnimationFrame(checkDepth);
    }
    window.addEventListener("scroll", () => { hasScrolled = true; schedule(); }, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }

  function initCalculator() {
    const resultsPanel = document.getElementById("calculator-results");
    const inputs = [...document.querySelectorAll(".calculator-section input")];
    const currencyButtons = [
      ...document.querySelectorAll(".currency-switch button"),
    ];
    if (!resultsPanel || inputs.length < fieldOrder.length) return;

    let currency = "ARS";
    let calculations = 0;
    const feedback = document.querySelector(".calculator-feedback");
    let form = { ...baseForm };

    inputs.slice(0, fieldOrder.length).forEach((input, index) => {
      const field = fieldOrder[index];
      input.dataset.field = field;
      input.addEventListener("input", () => {
        updateField(field, input.value);
        updateResults();
      });
    });

    currencyButtons.forEach((button, index) => {
      const code = ["ARS", "USD", "EUR"][index];
      if (!code) return;
      button.dataset.currency = code;
      button.addEventListener("click", () => {
        if (!validateForAction()) return;
        currency = code;
        currencyButtons.forEach((item) => {
          item.classList.toggle("active", item === button);
          item.setAttribute("aria-pressed", String(item === button));
        });
        updateInputs();
        updateLabels();
        updateResults();
      });
    });

    document.querySelector(".calculate-button")?.addEventListener("click", () => {
      if (!validateForAction()) return;
      calculations += 1;
      resultsPanel.dataset.calculations = String(calculations);
      trackConversion("calculator_use", { currency, interaction_type: "resource_use" });
      const total = resultsPanel.querySelector(".total-card strong")?.textContent || "";
      if (feedback) feedback.textContent = `${localeConfig.calculator.resultAnnouncement} ${total}`;
      resultsPanel.focus({ preventScroll: true });
      resultsPanel.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
    });

    [...document.querySelectorAll(".calculator-section button")]
      .find((button) =>
        button.textContent.toLocaleLowerCase().includes(localeConfig.calculator.reset)
      )
      ?.addEventListener("click", () => {
        form = { ...baseForm };
        updateInputs();
        updateResults();
        if (feedback) feedback.textContent = localeConfig.calculator.restored;
        trackConversion("calculator_reset", { currency, interaction_type: "resource_use" });
      });

    updateLabels();
    updateResults();

    function updateField(field, value) {
      form = {
        ...form,
        [field]: moneyFields.includes(field)
          ? convertMoneyToARS(value, currency)
          : value,
      };
    }

    function updateInputs() {
      inputs.slice(0, fieldOrder.length).forEach((input) => {
        const field = input.dataset.field;
        input.value = moneyFields.includes(field)
          ? convertMoneyFromARS(form[field], currency)
          : form[field];
        const step = fieldSteps[field];
        input.step =
          typeof step === "string"
            ? step
            : currency === "ARS"
              ? step.ARS
              : step.foreign;
      });
    }

    function updateLabels() {
      inputs.slice(0, fieldOrder.length).forEach((input) => {
        const field = input.dataset.field;
        const label = input.closest("label")?.querySelector("span");
        if (!label || !moneyFields.includes(field)) return;
        label.textContent = `${moneyLabelByField[field]} (${currencyData[currency].label})`;
      });
    }

    function validateForAction() {
      if (updateResults()) return true;
      const invalid = invalidInputs()[0];
      invalid?.focus();
      invalid?.reportValidity();
      return false;
    }

    function invalidInputs() {
      return inputs.slice(0, fieldOrder.length).filter((input) =>
        input.validity.badInput || input.validity.rangeUnderflow || input.validity.rangeOverflow,
      );
    }

    function updateResults() {
      if (feedback) feedback.textContent = "";
      const invalid = invalidInputs();
      inputs.slice(0, fieldOrder.length).forEach((input) => {
        const hasError = invalid.includes(input);
        if (hasError) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
        const descriptions = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== "calculator-feedback");
        if (hasError && input === invalid[0]) descriptions.push("calculator-feedback");
        if (descriptions.length) input.setAttribute("aria-describedby", descriptions.join(" "));
        else input.removeAttribute("aria-describedby");
      });
      if (invalid.length) {
        document.querySelectorAll("#calculator-results .result-line strong, #calculator-results .total-card strong").forEach((node) => { node.textContent = "—"; });
        const first = invalid[0];
        const label = first.closest("label")?.querySelector("span")?.textContent || "";
        const message = first.dataset.field === "printMinutes" ? localeConfig.calculator.invalidMinutes : localeConfig.calculator.invalidNumber;
        if (feedback) feedback.textContent = `${label}: ${message}`;
        return false;
      }
      const results = calculateResults(form, currency);
      const resultValues = [
        results.materialCost,
        results.electricityCost,
        results.machineWear,
        results.errorMarginCost,
        results.supplies,
        results.costLightAndMaterial,
        results.totalCost,
      ];

      document
        .querySelectorAll("#calculator-results .result-line strong")
        .forEach((node, index) => {
          node.textContent = formatMoney(resultValues[index], currency);
        });

      const total = document.querySelector("#calculator-results .total-card strong");
      if (total) total.textContent = formatMoney(results.totalToCharge, currency);
      return true;
    }
  }

  function initContactForm() {
    const form = document.querySelector(".contact-form");
    if (!form) return;
    const isQuoteForm = form.hasAttribute("data-whatsapp-quote");
    let formStarted = false;
    function markFormStarted() {
      if (formStarted) return;
      formStarted = true;
      trackConversion("quote_form_start", { location: "contact_form" });
    }
    function trackFormError(reason, channel, field) {
      const fieldNames = new Set(["name", "project", "quantity", "message", "details", "email"]);
      trackConversion("quote_form_error", {
        location: "contact_form",
        channel,
        error_reason: reason,
        ...(fieldNames.has(field) ? { form_field: field } : {}),
      });
    }

    let status = form.querySelector(".form-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "form-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      form.append(status);
    }
    status.id = status.id || "quote-status";
    status.tabIndex = -1;
    status.setAttribute("aria-atomic", "true");
    // Validation is shared by both channels so optional email cannot block WhatsApp.
    form.noValidate = true;

    const fallback = form.querySelector(".quote-fallback");
    if (fallback) {
      fallback.textContent = localeConfig.contact.continue;
      fallback.addEventListener("click", (event) => {
        event.preventDefault();
        if (!validateFields("whatsapp")) return;
        // Keep personal details out of DOM attributes and session recordings.
        const message = buildQuoteMessage(new FormData(form), form, "whatsapp");
        trackWhatsappHandoff(fallback);
        window.location.assign(whatsappUrl(message));
      });
    }
    const submitButtons = [...form.querySelectorAll('button[type="submit"]')];
    let clickedSubmitter;
    submitButtons.forEach((button) => {
      button.disabled = false;
      // Older WebKit has no SubmitEvent.submitter and may not focus buttons.
      button.addEventListener("click", () => { clickedSubmitter = button; });
    });

    const emailInput = form.querySelector('input[name="email"]');
    const emailButton = form.querySelector('button[type="submit"][value="email"]');
    emailInput?.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || event.isComposing || !emailButton || emailButton.disabled) return;
      event.preventDefault();
      if (form.requestSubmit) form.requestSubmit(emailButton);
      else emailButton.click();
    });

    // The fallback builds the latest message at click time, so edits cannot make it stale.
    form.addEventListener("input", (event) => {
      markFormStarted();
      event.target.removeAttribute("aria-invalid");
      event.target.setCustomValidity?.("");
      status.textContent = "";
    });

    form.addEventListener("invalid", (event) => {
      event.target.setAttribute("aria-invalid", "true");
    }, true);

    function showStatus(message, focus = false) {
      status.textContent = message;
      if (focus) status.focus();
    }

    function validateFields(channel) {
      const message = form.querySelector('textarea[name="message"]');
      if (message) {
        message.setCustomValidity(message.value.trim() ? "" : localeConfig.contact.messageRequired);
      }
      const fields = [...form.querySelectorAll("input, select, textarea")]
        .filter((field) => !(channel === "whatsapp" && field.name === "email"));
      const invalidField = fields.find((field) => !field.checkValidity());
      if (!invalidField) return true;
      trackFormError("validation", channel, invalidField.name);
      invalidField.setAttribute("aria-invalid", "true");
      invalidField.focus();
      invalidField.reportValidity();
      return false;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      markFormStarted();
      const submitButton = event.submitter || clickedSubmitter || submitButtons[0];
      clickedSubmitter = null;
      const channel = submitButton?.value === "email" || !isQuoteForm ? "email" : "whatsapp";
      if (!validateFields(channel)) return;
      const formData = new FormData(form);
      const message = isQuoteForm ? buildQuoteMessage(formData, form, channel) : String(formData.get("message") || "");

      if (channel === "whatsapp") {
        const url = whatsappUrl(message);
        if (fallback) {
          fallback.hidden = false;
        }
        showStatus(localeConfig.contact.prepared);
        window.open(url, "_blank", "noopener,noreferrer");
        trackConversion("quote_whatsapp_prepare", {
          location: "contact_form",
          project_type: ["file", "spare", "custom", "advice"].includes(formData.get("project")) ? formData.get("project") : "general",
          channel: "whatsapp",
          outcome: "prepared",
        });
        trackWhatsappHandoff();
        return;
      }

      const email = form.querySelector('input[name="email"]');
      if (email && !email.value.trim()) {
        trackFormError("email_required", "email", "email");
        showStatus(localeConfig.contact.emailRequired);
        email.setAttribute("aria-invalid", "true");
        email.setAttribute("aria-describedby", status.id);
        email.required = true;
        email.focus();
        email.reportValidity();
        email.required = false;
        return;
      }

      if (!WEB3FORMS_ACCESS_KEY) {
        trackFormError("not_configured", "email");
        if (fallback) fallback.hidden = false;
        showStatus(localeConfig.contact.unavailable, true);
        return;
      }

      const emailData = new FormData();
      emailData.set("name", String(formData.get("name") || "Website inquiry"));
      emailData.set("email", String(formData.get("email") || ""));
      emailData.set("message", message);
      emailData.set("access_key", WEB3FORMS_ACCESS_KEY);
      emailData.set("subject", localeConfig.contact.subject);

      showStatus(localeConfig.contact.sending);
      trackConversion("quote_email_attempt", { location: "contact_form", channel: "email", outcome: "attempt" });
      form.setAttribute("aria-busy", "true");
      submitButtons.forEach((button) => { button.disabled = true; });
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      let resultMessage;
      let errorReason = "network";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: emailData,
          signal: controller.signal,
        });
        errorReason = "response";
        const data = await response.json();
        if (!response.ok || !data.success) {
          errorReason = "response";
          throw new Error("No se pudo enviar el formulario");
        }
        form.reset();
        if (fallback) fallback.hidden = true;
        resultMessage = localeConfig.contact.success;
        trackConversion("quote_form_submit", { location: "contact_form", channel: "email", outcome: "confirmed" });
      } catch (error) {
        trackFormError(controller.signal.aborted ? "timeout" : errorReason, "email");
        // Retain every field so a retry or the WhatsApp alternative uses the same inquiry.
        if (fallback) fallback.hidden = false;
        resultMessage = localeConfig.contact.error;
      } finally {
        window.clearTimeout(timeout);
        form.removeAttribute("aria-busy");
        let clickedSubmitter;
    submitButtons.forEach((button) => {
      button.disabled = false;
      // Older WebKit has no SubmitEvent.submitter and may not focus buttons.
      button.addEventListener("click", () => { clickedSubmitter = button; });
    });
        showStatus(resultMessage, true);
      }
    });
  }

  function buildQuoteMessage(formData, form, channel) {
    const content = localeConfig.contact;
    const project = form.querySelector('select[name="project"]');
    const values = [
      channel === "email" ? formData.get("name") : null,
      project?.selectedOptions[0]?.textContent,
      formData.get("quantity"),
      formData.get("details"),
      formData.get("message"),
    ];
    const lines = values
      .map((value, index) => {
        const text = String(value || "").trim();
        return text ? `${content.labels[index]}: ${text}` : "";
      })
      .filter(Boolean);
    return [content.greeting, "", ...lines, ...(channel === "whatsapp" ? ["", content.attachment] : [])].join("\n");
  }

  function whatsappUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function calculateResults(form, currency) {
    const currencyConfig = currencyData[currency];
    const money = (field) => toNumber(form[field]) / currencyConfig.rate;
    const totalHours =
      toNumber(form.printHours) + Math.min(toNumber(form.printMinutes), 59) / 60;
    const materialCost = (money("filamentKg") / 1000) * toNumber(form.grams);
    const electricityCost =
      (toNumber(form.watts) / 1000) * totalHours * money("kwh");
    const machineWear =
      toNumber(form.machineHours) > 0
        ? (money("spareParts") / toNumber(form.machineHours)) * totalHours
        : 0;
    const errorMarginCost =
      (materialCost + electricityCost + machineWear) *
      (toNumber(form.errorMargin) / 100);
    const costLightAndMaterial = materialCost + electricityCost;
    const costBeforeSupplies =
      materialCost + electricityCost + machineWear + errorMarginCost;
    const totalCost = costBeforeSupplies + money("supplies");
    const totalToCharge =
      costBeforeSupplies * toNumber(form.profitMultiplier) + money("supplies");

    return {
      materialCost,
      electricityCost,
      machineWear,
      errorMarginCost,
      supplies: money("supplies"),
      costLightAndMaterial,
      totalCost,
      totalToCharge,
    };
  }

  function getPageAudience() {
    return document.body.dataset.page === "calculator" ? "printer_resource" : "commercial";
  }

  function analyticsEnabled() {
    return analyticsHosts.has(window.location.hostname);
  }

  function initGA4() {
    if (ga4Initialized || !analyticsEnabled() || !/^G-[A-Z0-9]{10}$/.test(GA4_MEASUREMENT_ID)) return;
    ga4Initialized = true;
    try {
      ga4PageContext = getGA4PageContext();
      window.dataLayer = window.dataLayer || [];
      if (typeof window.gtag !== "function") {
        window.gtag = function () { window.dataLayer.push(arguments); };
      }
      window.gtag("js", new Date());
      window.gtag("set", ga4PageContext);
      // One config sends the initial page_view; no additional manual page_view.
      window.gtag("config", GA4_MEASUREMENT_ID);
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
      script.onerror = () => { ga4Active = false; };
      document.head.appendChild(script);
      ga4Active = true;
    } catch (error) {
      ga4Active = false;
      // A blocked tag, unavailable queue or loader error must not affect the site.
    }
  }

  function getGA4PageContext() {
    const page = document.body.dataset.page || "home";
    const calculatorRoutes = { es: "/calculadora/", en: "/en/3d-printing-cost-calculator/", pt: "/pt/calculadora-de-custos-de-impressao-3d/", ru: "/ru/kalkulyator-stoimosti-3d-pechati/" };
    const notFoundRoute = siteLocale === "es" ? "/404.html" : `/${siteLocale}/404.html`;
    const route = localeConfig.routes[page] || (page === "calculator" ? calculatorRoutes[siteLocale] : page === "notFound" ? notFoundRoute : localeConfig.routes.home);
    let pageLocation = new URL(route, window.location.origin).href;
    try {
      const href = document.querySelector('link[rel="canonical"]')?.href;
      if (href) {
        const canonical = new URL(href, window.location.origin);
        if (canonical.origin === window.location.origin) {
          pageLocation = `${canonical.origin}${canonical.pathname}`;
        }
      }
    } catch (error) {}
    let pageReferrer = "";
    try {
      const referrer = new URL(document.referrer);
      if (["http:", "https:"].includes(referrer.protocol)) pageReferrer = referrer.origin;
    } catch (error) {}
    const debug = new URLSearchParams(window.location.search).get("analytics_debug") === "1";
    return {
      page_location: pageLocation,
      page_referrer: pageReferrer,
      page_type: page === "home" ? "homepage" : analyticsToken(page) || "page",
      page_audience: getPageAudience(),
      site_language: siteLocale,
      ...(debug ? { debug_mode: true } : {}),
    };
  }

  function sendGA4Event(eventName, context) {
    if (!ga4Active || !analyticsEnabled() || typeof window.gtag !== "function") return;
    const resourceEvents = new Set(["calculator_use", "calculator_reset"]);
    const commercialEvents = new Set(["whatsapp_click", "store_click", "quote_form_start", "quote_form_error", "quote_whatsapp_prepare", "quote_email_attempt", "quote_form_submit"]);
    const audience = getPageAudience();
    if (resourceEvents.has(eventName) ? audience !== "printer_resource" : !commercialEvents.has(eventName) || audience !== "commercial") return;
    const params = {
      ...ga4PageContext,
      page_audience: audience,
      send_to: GA4_MEASUREMENT_ID,
    };
    // Only categorical metadata is forwarded; legacy aliases remain Clarity-only.
    const keys = ["service_interest", "channel", "outcome", "interaction_type", "project_type", "form_field", "error_reason", "currency"];
    for (const key of keys) {
      const token = analyticsToken(context[key]);
      if (token) params[key] = token;
    }
    const location = analyticsToken(context.cta_location || context.store_location || context.location);
    const id = analyticsToken(context.cta_text);
    if (location) params.cta_location = location;
    if (id) params.cta_id = id;
    try { window.gtag("event", eventName, params); } catch (error) {}
  }

  function analyticsToken(value) {
    return typeof value === "string" && /^[a-zA-Z0-9_-]{1,64}$/.test(value) ? value : undefined;
  }

  function setClarityTag(key, value) {
    if (!analyticsEnabled() || typeof window.clarity !== "function") return;
    const token = analyticsToken(value);
    if (!token) return;
    const fingerprint = `${key}:${token}`;
    if (sentClarityTags.has(fingerprint)) return;
    try {
      window.clarity("set", key, token);
      sentClarityTags.add(fingerprint);
    } catch (error) {
      // Analytics must never interrupt navigation or a quote request.
    }
  }

  function trackConversion(eventName, params = {}) {
    if (!analyticsEnabled() || !/^[a-z][a-z0-9_]{1,79}$/.test(eventName)) return;
    // No text, contact information, paths, referrers or URL queries enter this API.
    const allowedKeys = new Set(["page_type", "page_audience", "interaction_type", "language", "location", "cta_location", "cta_text", "service_interest", "conversion_type", "outcome", "store_location", "service_card", "navigation_location", "navigation_target", "mobile_menu_used", "mobile_menu_close_reason", "section_reached", "scroll_depth", "faq_question", "channel", "project_type", "form_field", "error_reason", "currency"]);
    const context = { page_type: document.body.dataset.page === "home" ? "homepage" : analyticsToken(document.body.dataset.page) || "page", page_audience: getPageAudience(), language: siteLocale };
    for (const [key, value] of Object.entries(params)) {
      const token = analyticsToken(value);
      if (allowedKeys.has(key) && token) context[key] = token;
    }
    sendGA4Event(eventName, context);
    Object.entries(context).forEach(([key, value]) => setClarityTag(key, value));
    try { if (typeof window.clarity === "function") window.clarity("event", eventName); } catch (error) {}
  }

  function normalizePath(pathname) {
    return pathname.replace(/\/+$/, "") || "/";
  }

  function getSiteLocale() {
    const lang = document.documentElement.lang.toLowerCase();
    if (lang.startsWith("en")) return "en";
    if (lang.startsWith("pt")) return "pt";
    if (lang.startsWith("ru")) return "ru";
    return "es";
  }

  function getLinkLocation(link) {
    if (link.closest("#mobile-menu")) return "mobile_menu";
    if (link.closest(".site-header")) return "header";
    if (link.closest(".whatsapp-float")) return "floating_button";
    if (link.closest(".hero-actions")) return "hero";
    if (link.closest(".contact-form")) return "contact_form";
    if (link.closest(".cta-actions")) return "cta";
    if (link.closest(".contact-actions")) return "contact";
    if (link.closest(".site-footer")) return "footer";
    return "body";
  }

  function toNumber(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  function convertMoneyFromARS(value, targetCurrency) {
    if (value === "") return "";
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return "";
    const converted = parsed / currencyData[targetCurrency].rate;
    return targetCurrency === "ARS"
      ? Math.round(converted)
      : Number(converted.toFixed(2));
  }

  function convertMoneyToARS(value, sourceCurrency) {
    if (value === "") return "";
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return "";
    return parsed * currencyData[sourceCurrency].rate;
  }

  function formatMoney(value, currency) {
    const config = currencyData[currency];
    return `${config.label} ${new Intl.NumberFormat(localeConfig.numberLocale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)}`;
  }
})();
