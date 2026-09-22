(() => {
  "use strict";

  const WEB3FORMS_ACCESS_KEY = "9cd30c6e-e2b0-4636-9478-f7c610752891";
  const SHOP_URL = "https://ezeen3d.mitiendanube.com/";
  const SHOP_PRODUCTS_URL = "https://ezeen3d.mitiendanube.com/productos/";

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
      nav: ["Inicio", "Impresión 3D a pedido", "Repuestos", "Personalizados", "Tienda", "Contacto"],
      policy: "Políticas de impresión 3D",
      shopKeywords: ["tienda"],
      readyKeywords: ["productos listos para comprar"],
      openShop: "Abrir tienda online",
      calculator: {
        reset: "restaurar valores base",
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
        error: "No pudimos enviar el formulario. Probá por WhatsApp o Instagram.",
        subject: "Nueva consulta desde Eze en 3D",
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
      nav: ["Home", "On-demand 3D printing", "Spare parts", "Custom products", "Shop", "Contact"],
      policy: "3D printing policies",
      shopKeywords: ["shop"],
      readyKeywords: ["ready-to-buy products"],
      openShop: "Open online shop",
      calculator: {
        reset: "restore default values",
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
        error: "We could not send the form. Please try WhatsApp or Instagram.",
        subject: "New inquiry from Eze en 3D",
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
      nav: ["Início", "Impressão 3D sob demanda", "Peças de reposição", "Personalizados", "Loja", "Contato"],
      policy: "Políticas de impressão 3D",
      shopKeywords: ["loja"],
      readyKeywords: ["produtos prontos"],
      openShop: "Abrir loja online",
      calculator: {
        reset: "restaurar valores padrão",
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
        error: "Não foi possível enviar o formulário. Tente pelo WhatsApp ou Instagram.",
        subject: "Nova consulta pelo site Eze en 3D",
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
      nav: ["Главная", "3D-печать на заказ", "Запчасти", "Индивидуальные изделия", "Магазин", "Контакты"],
      policy: "Правила 3D-печати",
      shopKeywords: ["магазин"],
      readyKeywords: ["готовые товары"],
      openShop: "Открыть интернет-магазин",
      calculator: {
        reset: "восстановить значения",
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
        error: "Не удалось отправить форму. Напишите нам в WhatsApp или Instagram.",
        subject: "Новый запрос с сайта Eze en 3D",
      },
    },
  };

  const siteLocale = getSiteLocale();
  const localeConfig = localeConfigs[siteLocale];

  const primaryNavItems = [
    [localeConfig.nav[0], localeConfig.routes.home],
    [localeConfig.nav[1], localeConfig.routes.onDemand],
    [localeConfig.nav[2], localeConfig.routes.spares],
    [localeConfig.nav[3], localeConfig.routes.custom],
    [localeConfig.nav[4], localeConfig.routes.shop],
    [localeConfig.nav[5], localeConfig.routes.contact],
  ];

  const currencyData = {
    ARS: {
      label: "ARS $",
      locale: "es-AR",
      rate: 1,
      defaults: {
        filamentKg: 25000,
        kwh: 140,
        spareParts: 150000,
        supplies: 0,
      },
    },
    USD: {
      label: "USD US$",
      locale: "en-US",
      rate: 1200,
      defaults: {
        filamentKg: 20.83,
        kwh: 0.12,
        spareParts: 125,
        supplies: 0,
      },
    },
    EUR: {
      label: "EUR €",
      locale: "de-DE",
      rate: 1300,
      defaults: {
        filamentKg: 19.23,
        kwh: 0.11,
        spareParts: 115.38,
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
    filamentKg: 25000,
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
    initMobileMenu();
    initPolicyLink();
    initTracking();
    initShopLinks();
    initCalculator();
    initContactForm();
  });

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

      for (const [label, href] of primaryNavItems) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        if (normalizePath(window.location.pathname) === normalizePath(href)) {
          link.classList.add("active");
        }
        link.addEventListener("click", () => setMenuOpen(false));
        menu.append(link);
      }

      header.insertBefore(menu, navContainer.nextSibling);
    }

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      setMenuOpen(button.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("click", (event) => {
      if (
        button.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    function setMenuOpen(open) {
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? localeConfig.closeMenu : localeConfig.openMenu);
      button.innerHTML = open ? closeIcon : menuIcon;
      menu.hidden = !open;
    }
  }

  function initPolicyLink() {
    if (normalizePath(window.location.pathname) !== normalizePath(localeConfig.routes.home)) return;

    const footerNav = document.querySelector(".site-footer nav");
    if (!footerNav) return;
    if (footerNav.querySelector(`a[href="${localeConfig.routes.policies}"]`)) return;

    const link = document.createElement("a");
    link.href = localeConfig.routes.policies;
    link.textContent = localeConfig.policy;
    footerNav.append(link);
  }

  function initTracking() {
    document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
      link.addEventListener("click", () => {
        trackConversion("whatsapp_click", {
          location: getLinkLocation(link),
        });
      });
    });

    document
      .querySelectorAll('a[href*="instagram.com"]')
      .forEach((link) => {
        link.addEventListener("click", () => {
          trackConversion("instagram_click", {
            location: getLinkLocation(link),
          });
        });
      });
  }

  function initShopLinks() {
    const shopButtons = [...document.querySelectorAll("a")].filter((link) =>
      localeConfig.shopKeywords.some((keyword) =>
        link.textContent.toLocaleLowerCase().includes(keyword)
      )
    );
    const productButtons = [...document.querySelectorAll("a")].filter((link) =>
      localeConfig.readyKeywords.some((keyword) =>
        link.textContent.toLocaleLowerCase().includes(keyword)
      )
    );

    [...shopButtons, ...productButtons].forEach((link) => {
      link.addEventListener("click", () => {
        trackConversion("online_shop_click", {
          location: getLinkLocation(link),
        });
      });
    });

    productButtons.forEach((link) => {
      link.href = SHOP_PRODUCTS_URL;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
      if (!localeConfig.shopKeywords.some((keyword) => link.textContent.toLocaleLowerCase().includes(keyword))) return;
      link.href = SHOP_URL;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.firstChild.textContent = localeConfig.openShop;
    });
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
        currency = code;
        currencyButtons.forEach((item) =>
          item.classList.toggle("active", item === button)
        );
        updateInputs();
        updateLabels();
        updateResults();
      });
    });

    document.querySelector(".calculate-button")?.addEventListener("click", () => {
      calculations += 1;
      resultsPanel.dataset.calculations = String(calculations);
      trackConversion("calculator_use", { currency });
      resultsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    [...document.querySelectorAll(".calculator-section button")]
      .find((button) =>
        button.textContent.toLocaleLowerCase().includes(localeConfig.calculator.reset)
      )
      ?.addEventListener("click", () => {
        form = { ...baseForm };
        updateInputs();
        updateResults();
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

    function updateResults() {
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
    }
  }

  function initContactForm() {
    const form = document.querySelector(".contact-form");
    if (!form) return;

    let status = form.querySelector(".form-status");
    if (!status) {
      status = document.createElement("p");
      status.className = "form-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      form.append(status);
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = form.querySelector('button[type="submit"]');
      const formData = new FormData(form);

      if (!WEB3FORMS_ACCESS_KEY) {
        status.textContent = localeConfig.contact.unavailable;
        return;
      }

      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("subject", localeConfig.contact.subject);

      status.textContent = localeConfig.contact.sending;
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error("No se pudo enviar el formulario");
        }
        form.reset();
        status.textContent = localeConfig.contact.success;
        trackConversion("quote_form_submit", { location: "contact_form" });
      } catch (error) {
        status.textContent = localeConfig.contact.error;
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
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

  function trackConversion(eventName, params = {}) {
    window.dataLayer?.push({ event: eventName, ...params });
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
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
    if (link.closest(".site-header")) return "header";
    if (link.closest(".whatsapp-float")) return "floating_button";
    if (link.closest(".hero-actions")) return "hero";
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
