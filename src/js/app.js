/*!
 * Shifa – Clinic Admin Dashboard
 * Core UI: theme, language (LTR/RTL), sidebar, dropdowns, tabs, modals, table search, toasts.
 * No dependencies. Works in all modern browsers.
 */
(function () {
  "use strict";
  var root = document.documentElement;
  var dict = window.SHIFA_I18N || { en: {}, ar: {} };
  var listeners = [];

  var Shifa = {
    get lang() { return root.lang === "ar" ? "ar" : "en"; },
    get isDark() { return root.classList.contains("dark"); },
    get isRTL() { return root.dir === "rtl"; },
    /** Translate a key into the current language (falls back to English, then the key). */
    t: function (key) { return (dict[Shifa.lang] && dict[Shifa.lang][key]) || dict.en[key] || key; },
    /** Pick the right field from a bilingual object: {en:"..", ar:".."}. */
    pick: function (obj) { return obj && typeof obj === "object" ? (obj[Shifa.lang] || obj.en) : obj; },
    /** Register a callback fired whenever language or theme changes (e.g. to redraw charts). */
    onChange: function (fn) { listeners.push(fn); },
    /** Locale used for dates/numbers. Arabic uses Latin digits by default; use "ar-EG" for Eastern Arabic digits. */
    get locale() { return Shifa.lang === "ar" ? "ar-u-nu-latn" : "en-US"; },
    number: function (n) { return new Intl.NumberFormat(Shifa.locale).format(n); },
    money: function (n) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n); },
    toast: toast,
  };
  window.Shifa = Shifa;

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  function emit() { listeners.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }

  /* ---------- i18n ---------- */
  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!el.dataset.i18nDefault) el.dataset.i18nDefault = el.textContent;
      var v = dict[Shifa.lang] && dict[Shifa.lang][el.dataset.i18n];
      el.textContent = v || (Shifa.lang === "en" ? (dict.en[el.dataset.i18n] || el.dataset.i18nDefault) : el.dataset.i18nDefault);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      if (el.dataset.phDefault === undefined) el.dataset.phDefault = el.placeholder;
      var v = dict[Shifa.lang] && dict[Shifa.lang][el.dataset.i18nPlaceholder];
      el.placeholder = Shifa.lang === "en" ? el.dataset.phDefault : (v || el.dataset.phDefault);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) { el.title = Shifa.t(el.dataset.i18nTitle); });
    document.querySelectorAll("[data-lang-label]").forEach(function (el) { el.textContent = Shifa.lang === "ar" ? "EN" : "عربي"; });
    var tk = document.body.dataset.titleKey;
    if (tk) document.title = Shifa.t(tk) + " | " + Shifa.t("brand.full");
  }
  function setLang(l) {
    root.lang = l; root.dir = l === "ar" ? "rtl" : "ltr";
    store("shifa-lang", l);
    applyTranslations(); emit();
  }

  /* ---------- theme ---------- */
  function setTheme(dark) {
    root.classList.toggle("dark", dark);
    store("shifa-theme", dark ? "dark" : "light");
    emit();
  }

  /* ---------- toast ---------- */
  function toast(msg, type) {
    var wrap = document.getElementById("toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div"); wrap.id = "toast-wrap";
      wrap.className = "fixed bottom-4 end-4 z-[100] flex flex-col gap-2";
      document.body.appendChild(wrap);
    }
    var el = document.createElement("div");
    el.setAttribute("role", "status");
    el.className = "card flex items-center gap-3 px-4 py-3 text-sm font-medium shadow-lg transition duration-300 " + (type === "error" ? "text-rose-600" : "text-slate-900 dark:text-white");
    el.innerHTML = '<span class="size-2 rounded-full ' + (type === "error" ? "bg-rose-500" : "bg-emerald-500") + '"></span>';
    el.appendChild(document.createTextNode(msg));
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = "0"; setTimeout(function () { el.remove(); }, 300); }, 2800);
  }

  /* ---------- modal ---------- */
  function openModal(id) {
    var m = document.getElementById(id); if (!m) return;
    m.classList.remove("hidden"); m.classList.add("flex");
    var f = m.querySelector("input,select,textarea,button"); if (f) f.focus();
  }
  function closeModal(m) { m.classList.add("hidden"); m.classList.remove("flex"); }

  document.addEventListener("DOMContentLoaded", function () {
    applyTranslations();
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-theme-toggle]")) setTheme(!Shifa.isDark);
      if (t.closest("[data-lang-toggle]")) setLang(Shifa.lang === "ar" ? "en" : "ar");

      // Sidebar (mobile)
      var sb = document.getElementById("sidebar"), bd = document.getElementById("sidebar-backdrop");
      if (t.closest("[data-sidebar-open]") && sb) { sb.classList.add("sidebar-open"); bd.classList.remove("hidden"); }
      if (t.closest("[data-sidebar-close]") && sb) { sb.classList.remove("sidebar-open"); bd.classList.add("hidden"); }

      // Dropdowns
      var tog = t.closest("[data-dropdown-toggle]");
      document.querySelectorAll("[data-dropdown]").forEach(function (dd) {
        var menu = dd.querySelector("[data-dropdown-menu]");
        if (tog && dd.contains(tog)) menu.classList.toggle("hidden");
        else if (!dd.contains(t)) menu.classList.add("hidden");
      });

      // Modals
      var open = t.closest("[data-modal-open]");
      if (open) { e.preventDefault(); openModal(open.dataset.modalOpen); }
      var close = t.closest("[data-modal-close]");
      if (close) closeModal(close.closest("[data-modal]"));
      if (t.matches("[data-modal]")) closeModal(t);

      // Tabs: <div data-tabs> <button class="tab" data-tab="x"> ... <div data-tab-panel="x">
      var tab = t.closest("[data-tab]");
      if (tab) {
        var group = tab.closest("[data-tabs]");
        group.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.toggle("active", b === tab); b.setAttribute("aria-selected", b === tab); });
        var scope = group.dataset.tabs ? document.querySelector(group.dataset.tabs) : null;
        if (scope) scope.querySelectorAll("[data-tab-panel]").forEach(function (p) { p.classList.toggle("hidden", p.dataset.tabPanel !== tab.dataset.tab); });
        group.dispatchEvent(new CustomEvent("tabchange", { detail: tab.dataset.tab, bubbles: true }));
      }

      // Toggle switches
      var sw = t.closest(".toggle");
      if (sw) sw.setAttribute("aria-checked", sw.getAttribute("aria-checked") !== "true");

      // Print
      if (t.closest("[data-print]")) window.print();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") document.querySelectorAll("[data-modal]:not(.hidden)").forEach(closeModal);
    });

    // Demo forms: <form data-demo-form="i18n.key"> shows a toast instead of submitting
    document.querySelectorAll("form[data-demo-form]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var m = f.closest("[data-modal]"); if (m) closeModal(m);
        toast(Shifa.t(f.dataset.demoForm || "toast.saved"));
        if (f.dataset.redirect) setTimeout(function () { location.href = f.dataset.redirect; }, 700);
      });
    });

    // Live table search: <input data-table-search="#tableId">
    document.querySelectorAll("[data-table-search]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var q = inp.value.trim().toLowerCase();
        document.querySelectorAll(inp.dataset.tableSearch + " tbody tr").forEach(function (tr) {
          tr.classList.toggle("hidden", q && tr.textContent.toLowerCase().indexOf(q) === -1);
        });
      });
    });
  });
})();
