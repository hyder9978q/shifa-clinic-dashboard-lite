/*!
 * Shifa – dashboard charts (Chart.js 4, MIT). Adapts to language (RTL) and theme (dark).
 */
(function () {
  "use strict";
  var S = window.Shifa, charts = {}, range = "year";
  var C = { primary: "#12b0a7", primaryDark: "#0b8e88", sky: "#38bdf8", violet: "#8b5cf6", amber: "#f59e0b", rose: "#f43f5e", emerald: "#10b981", slate: "#94a3b8" };

  function months() {
    var f = new Intl.DateTimeFormat(S.locale, { month: "short" });
    return Array.from({ length: 12 }, function (_, i) { return f.format(new Date(2026, i, 1)); });
  }
  function days(n) { return Array.from({ length: n }, function (_, i) { return S.number(i + 1); }); }
  function weekdays() {
    var f = new Intl.DateTimeFormat(S.locale, { weekday: S.lang === "ar" ? "narrow" : "short" });
    return Array.from({ length: 7 }, function (_, i) { return f.format(new Date(2026, 11, 6 + i)); });
  }
  function theme() {
    var dark = S.isDark;
    return { grid: dark ? "rgba(148,163,184,.12)" : "rgba(148,163,184,.18)", text: dark ? "#94a3b8" : "#64748b", card: dark ? "#0f172a" : "#ffffff", font: S.lang === "ar" ? "IBM Plex Sans Arabic" : "Inter" };
  }
  function base(t) {
    Chart.defaults.font.family = t.font; Chart.defaults.color = t.text;
    return {
      responsive: true, maintainAspectRatio: false, locale: S.locale,
      interaction: { mode: "index", intersect: false },
      plugins: { legend: { display: false, rtl: S.isRTL }, tooltip: { rtl: S.isRTL, textDirection: S.isRTL ? "rtl" : "ltr", padding: 10, cornerRadius: 10, boxPadding: 4, usePointStyle: true } },
    };
  }
  function axes(t) {
    return {
      x: { reverse: S.isRTL, grid: { display: false }, border: { display: false }, ticks: { color: t.text } },
      y: { position: S.isRTL ? "right" : "left", grid: { color: t.grid }, border: { display: false }, ticks: { color: t.text, maxTicksLimit: 5, callback: function (v) { return S.number(v); } } },
    };
  }
  var visitData = {
    year: { n: [210, 245, 260, 238, 290, 320, 305, 340, 362, 390, 410, 436], r: [480, 510, 530, 498, 560, 590, 605, 630, 660, 702, 690, 731] },
    month: { n: Array.from({ length: 30 }, function (_, i) { return 9 + Math.round(6 * Math.sin(i / 3) + i / 4); }), r: Array.from({ length: 30 }, function (_, i) { return 18 + Math.round(7 * Math.cos(i / 4) + i / 3); }) },
  };

  function draw() {
    Object.keys(charts).forEach(function (k) { charts[k].destroy(); });
    var t = theme();
    var el = document.getElementById("chart-visits");
    if (el) {
      var ctx = el.getContext("2d"), g1 = ctx.createLinearGradient(0, 0, 0, 280), g2 = ctx.createLinearGradient(0, 0, 0, 280);
      g1.addColorStop(0, "rgba(18,176,167,.28)"); g1.addColorStop(1, "rgba(18,176,167,0)");
      g2.addColorStop(0, "rgba(56,189,248,.18)"); g2.addColorStop(1, "rgba(56,189,248,0)");
      var d = visitData[range];
      var opt = base(t); opt.scales = axes(t);
      opt.plugins.legend = { display: true, position: "top", align: S.isRTL ? "start" : "end", rtl: S.isRTL, labels: { usePointStyle: true, pointStyle: "circle", boxWidth: 8, boxHeight: 8, padding: 16, color: t.text } };
      charts.visits = new Chart(el, {
        type: "line",
        data: { labels: range === "year" ? months() : days(30), datasets: [
          { label: S.t("chart.returning"), data: d.r, borderColor: C.primary, backgroundColor: g1, fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 5 },
          { label: S.t("chart.new"), data: d.n, borderColor: C.sky, backgroundColor: g2, fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 5 },
        ] },
        options: opt,
      });
    }
    el = document.getElementById("chart-depts");
    if (el) {
      var D = window.SHIFA_DATA, keys = ["cardio", "pedia", "dental", "derma", "ortho", "gyn"], vals = [24, 19, 17, 14, 13, 13];
      var cols = [C.primary, C.sky, C.violet, C.amber, C.rose, C.emerald];
      var o = base(t); o.cutout = "72%"; delete o.interaction;
      charts.depts = new Chart(el, { type: "doughnut", data: { labels: keys.map(function (k) { return S.pick(D.depts[k]); }), datasets: [{ data: vals, backgroundColor: cols, borderColor: t.card, borderWidth: 3, hoverOffset: 6 }] }, options: o });
      var lg = document.getElementById("depts-legend");
      if (lg) lg.innerHTML = keys.map(function (k, i) { return '<li class="flex items-center gap-2"><span class="size-2.5 rounded-full" style="background:' + cols[i] + '"></span><span class="truncate text-slate-600 dark:text-slate-400">' + S.pick(D.depts[k]) + '</span><span class="ms-auto font-semibold text-slate-900 dark:text-white">' + S.number(vals[i]) + "%</span></li>"; }).join("");
    }
    el = document.getElementById("chart-revenue");
    if (el) {
      var ro = base(t); ro.scales = axes(t); ro.scales.y.display = false; ro.scales.x.ticks.maxRotation = 0; ro.scales.x.ticks.autoSkip = false;
      ro.plugins.tooltip.callbacks = { label: function (c) { return " " + S.money(c.parsed.y); } };
      charts.revenue = new Chart(el, { type: "bar", data: { labels: weekdays(), datasets: [{ data: [9200, 12400, 11100, 14800, 13200, 8600, 6100], backgroundColor: function (c) { return c.dataIndex === 3 ? C.primaryDark : (S.isDark ? "rgba(18,176,167,.35)" : "#a2f1e7"); }, borderRadius: 8, borderSkipped: false, maxBarThickness: 28 }] }, options: ro });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.Chart) return;
    draw();
    S.onChange(draw);
    document.addEventListener("tabchange", function (e) {
      if (e.detail === "year" || e.detail === "month") { range = e.detail; draw(); }
    });
  });
})();
