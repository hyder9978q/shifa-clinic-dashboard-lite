/*!
 * Shifa – renders demo data into any element with data-render="<name>".
 * Re-renders automatically when the language changes.
 */
(function () {
  "use strict";
  var D = window.SHIFA_DATA, S = window.Shifa;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var colors = ["emerald", "sky", "violet", "rose", "amber", "indigo", "teal", "pink"];
  var avClass = {
    emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    sky: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    rose: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    indigo: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
    teal: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
    pink: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300",
  };
  function initials(name) {
    var p = name.replace(/^(Dr\.|د\.)\s*/, "").split(" ");
    return (p[0][0] + (p[1] ? p[1][0] : "")).toUpperCase();
  }
  function avatar(name, color, size) {
    return '<span class="avatar ' + (size || "size-9 text-xs") + " " + avClass[color || "teal"] + '">' + esc(initials(name)) + "</span>";
  }
  function colorFor(id) { var n = 0; for (var i = 0; i < id.length; i++) n += id.charCodeAt(i); return colors[n % colors.length]; }
  var patient = function (id) { return D.patients.filter(function (p) { return p.id === id; })[0]; };
  var doctor = function (id) { return D.doctors.filter(function (d) { return d.id === id; })[0]; };
  function date(s) {
    var d = new Date(s + (s.length === 7 ? "-01" : "") + "T00:00:00");
    return new Intl.DateTimeFormat(S.locale, s.length === 7 ? { month: "short", year: "numeric" } : { day: "numeric", month: "short", year: "numeric" }).format(d);
  }
  function time(t) {
    var d = new Date("2026-01-01T" + t + ":00");
    return new Intl.DateTimeFormat(S.locale, { hour: "numeric", minute: "2-digit" }).format(d);
  }
  var statusBadge = {
    completed: "badge-success", confirmed: "badge-info", inprogress: "badge-warning", pending: "badge-neutral", cancelled: "badge-danger",
    active: "badge-success", followup: "badge-warning", admitted: "badge-info", discharged: "badge-neutral",
    paid: "badge-success", overdue: "badge-danger",
    available: "badge-success", busy: "badge-warning", off: "badge-neutral",
  };
  var badge = function (s) { return '<span class="' + statusBadge[s] + '">' + esc(S.t("status." + s)) + "</span>"; };
  var personCell = function (name, sub, color, href) {
    var inner = avatar(name, color) + '<div class="min-w-0"><p class="truncate font-medium text-slate-900 dark:text-white">' + esc(name) + '</p><p class="truncate text-xs text-slate-500">' + esc(sub) + "</p></div>";
    return href ? '<a href="' + href + '" class="flex items-center gap-3 hover:opacity-80">' + inner + "</a>" : '<div class="flex items-center gap-3">' + inner + "</div>";
  };
  var ICON = {
    eye: '<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    edit: '<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.38 2.62a2.12 2.12 0 1 1 3 3L12 15l-4 1 1-4Z"/></svg>',
    star: '<svg class="size-4 fill-amber-400 text-amber-400" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    msg: '<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  };
  var actions = function (href) {
    return '<div class="flex justify-end gap-1"><a href="' + (href || "#") + '" class="btn-icon size-8" title="' + esc(S.t("action.view")) + '">' + ICON.eye + '</a><button type="button" class="btn-icon size-8" title="' + esc(S.t("action.edit")) + '" data-modal-open="modal-edit">' + ICON.edit + "</button></div>";
  };

  var R = {
    "appointments-today": function (el) {
      var rows = D.appointments.filter(function (a) { return a.date === "2026-12-08"; });
      el.innerHTML = rows.map(function (a) {
        var p = patient(a.patient), d = doctor(a.doctor);
        return '<li class="flex items-center gap-3 px-5 py-3">' +
          '<div class="w-16 shrink-0 text-sm font-semibold text-slate-900 dark:text-white">' + esc(time(a.time)) + "</div>" +
          avatar(S.pick(p.name), colorFor(p.id)) +
          '<div class="min-w-0 flex-1"><p class="truncate text-sm font-medium text-slate-900 dark:text-white">' + esc(S.pick(p.name)) + '</p><p class="truncate text-xs text-slate-500">' + esc(S.pick(d.name)) + " · " + esc(S.t("type." + a.type)) + "</p></div>" +
          badge(a.status) + "</li>";
      }).join("");
    },
    "appointments-table": function (el) {
      var filter = el.dataset.filter || "all";
      var rows = D.appointments.filter(function (a) { return filter === "all" || a.status === filter; });
      el.innerHTML = rows.map(function (a) {
        var p = patient(a.patient), d = doctor(a.doctor);
        return "<tr><td class=\"font-medium text-slate-900 dark:text-white\">" + a.id + "</td><td>" + personCell(S.pick(p.name), p.id, colorFor(p.id), "https://shifa-clinic-demo.vercel.app/patient-profile.html") +
          "</td><td>" + esc(S.pick(d.name)) + '<p class="text-xs text-slate-500">' + esc(S.pick(D.depts[d.dept])) + "</p></td><td>" + esc(date(a.date)) + '<p class="text-xs text-slate-500">' + esc(time(a.time)) + "</p></td><td>" + esc(S.t("type." + a.type)) + "</td><td>" + badge(a.status) + "</td><td>" + actions("https://shifa-clinic-demo.vercel.app/patient-profile.html") + "</td></tr>";
      }).join("") || '<tr><td colspan="7" class="py-10 text-center text-slate-500">' + esc(S.t("table.empty")) + "</td></tr>";
    },
    "patients-table": function (el) {
      var limit = +el.dataset.limit || 99;
      el.innerHTML = D.patients.slice(0, limit).map(function (p) {
        var d = doctor(p.doctor);
        return "<tr><td>" + personCell(S.pick(p.name), p.id, colorFor(p.id), "https://shifa-clinic-demo.vercel.app/patient-profile.html") + "</td><td>" + S.number(p.age) + " · " + esc(S.t("gender." + p.gender)) +
          '</td><td><span class="font-mono text-xs" dir="ltr">' + esc(p.phone) + '</span></td><td><span class="badge-danger">' + esc(p.blood) + "</span></td><td>" + esc(S.pick(p.cond)) + "</td><td>" + esc(S.pick(d.name)) + "</td><td>" + esc(date(p.last)) + "</td><td>" + badge(p.status) + "</td><td>" + actions("https://shifa-clinic-demo.vercel.app/patient-profile.html") + "</td></tr>";
      }).join("");
    },
    "recent-patients": function (el) {
      el.innerHTML = D.patients.slice(0, 5).map(function (p) {
        var d = doctor(p.doctor);
        return "<tr><td>" + personCell(S.pick(p.name), p.id, colorFor(p.id), "https://shifa-clinic-demo.vercel.app/patient-profile.html") + "</td><td>" + esc(S.pick(p.cond)) + "</td><td>" + esc(S.pick(d.name)) + "</td><td>" + esc(date(p.last)) + "</td><td>" + badge(p.status) + "</td></tr>";
      }).join("");
    },
    "doctors-duty": function (el) {
      el.innerHTML = D.doctors.slice(0, 5).map(function (d) {
        return '<li class="flex items-center gap-3 px-5 py-3">' + avatar(S.pick(d.name), d.color) + '<div class="min-w-0 flex-1"><p class="truncate text-sm font-medium text-slate-900 dark:text-white">' + esc(S.pick(d.name)) + '</p><p class="truncate text-xs text-slate-500">' + esc(S.pick(D.depts[d.dept])) + "</p></div>" + badge(d.status) + "</li>";
      }).join("");
    },
    "doctors-grid": function (el) {
      el.innerHTML = D.doctors.map(function (d) {
        return '<div class="card p-5 text-center transition hover:-translate-y-0.5 hover:shadow-md">' +
          '<div class="flex justify-end">' + badge(d.status) + "</div>" +
          '<div class="-mt-2 flex justify-center">' + avatar(S.pick(d.name), d.color, "size-20 text-xl") + "</div>" +
          '<h3 class="mt-3 font-semibold">' + esc(S.pick(d.name)) + '</h3><p class="text-sm text-primary-600 dark:text-primary-400">' + esc(S.pick(D.depts[d.dept])) + "</p>" +
          '<div class="mt-4 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 py-3 rtl:divide-x-reverse dark:divide-slate-700 dark:bg-slate-800/60">' +
          '<div><p class="font-semibold text-slate-900 dark:text-white">' + S.number(d.patients) + '</p><p class="text-xs text-slate-500">' + esc(S.t("doc.patients")) + "</p></div>" +
          '<div><p class="font-semibold text-slate-900 dark:text-white">' + S.number(d.exp) + '</p><p class="text-xs text-slate-500">' + esc(S.t("doc.years")) + "</p></div>" +
          '<div><p class="flex items-center justify-center gap-1 font-semibold text-slate-900 dark:text-white">' + ICON.star + S.number(d.rating) + '</p><p class="text-xs text-slate-500">' + esc(S.t("doc.rating")) + "</p></div></div>" +
          '<div class="mt-4 grid grid-cols-2 gap-2"><a href="https://shifa-clinic-demo.vercel.app/messages.html" target="_blank" class="btn-light py-2">' + ICON.msg + esc(S.t("doc.message")) + '</a><a href="https://shifa-clinic-demo.vercel.app/calendar.html" target="_blank" class="btn-primary py-2">' + esc(S.t("doc.book")) + "</a></div></div>";
      }).join("");
    },
    "invoices-table": function (el) {
      var limit = +el.dataset.limit || 99;
      el.innerHTML = D.invoices.slice(0, limit).map(function (i) {
        var p = patient(i.patient);
        return '<tr><td><a href="https://shifa-clinic-demo.vercel.app/invoice.html" class="font-medium text-primary-600 hover:underline dark:text-primary-400">' + i.id + "</a></td><td>" + personCell(S.pick(p.name), p.id, colorFor(p.id)) + "</td><td>" + esc(date(i.date)) + "</td><td>" + esc(S.t("pay." + i.method)) +
          '</td><td class="font-semibold text-slate-900 dark:text-white">' + S.money(i.amount) + "</td><td>" + badge(i.status) + "</td><td>" + actions("https://shifa-clinic-demo.vercel.app/invoice.html") + "</td></tr>";
      }).join("");
    },
    "medicines-table": function (el) {
      el.innerHTML = D.medicines.map(function (m) {
        var pct = Math.min(100, Math.round((m.stock / (m.min * 3)) * 100));
        var lvl = m.stock === 0 ? "out" : m.stock < m.min ? "low" : "ok";
        var bar = { out: "bg-rose-500", low: "bg-amber-500", ok: "bg-emerald-500" }[lvl];
        var b = { out: "badge-danger", low: "badge-warning", ok: "badge-success" }[lvl];
        return '<tr><td class="font-mono text-xs">' + m.sku + '</td><td class="font-medium text-slate-900 dark:text-white">' + esc(S.pick(m.name)) + "</td><td>" + esc(S.t("cat." + m.cat)) +
          '</td><td><div class="flex items-center gap-3"><div class="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div class="h-full rounded-full ' + bar + '" style="width:' + pct + '%"></div></div><span class="text-xs">' + S.number(m.stock) + "</span></div></td><td>" + S.money(m.price) +
          "</td><td>" + esc(date(m.expiry)) + '</td><td><span class="' + b + '">' + esc(S.t("stock." + lvl)) + "</span></td><td>" + actions("#") + "</td></tr>";
      }).join("");
    },
    "doctor-options": function (el) {
      el.innerHTML = D.doctors.map(function (d) { return '<option value="' + d.id + '">' + esc(S.pick(d.name)) + " — " + esc(S.pick(D.depts[d.dept])) + "</option>"; }).join("");
    },
    "patient-options": function (el) {
      el.innerHTML = D.patients.map(function (p) { return '<option value="' + p.id + '">' + esc(S.pick(p.name)) + " (" + p.id + ")</option>"; }).join("");
    },
  };

  function renderAll() {
    document.querySelectorAll("[data-num]").forEach(function (el) { el.textContent = S.number(+el.dataset.num); });
    document.querySelectorAll("[data-money]").forEach(function (el) { el.textContent = S.money(+el.dataset.money); });
    document.querySelectorAll("[data-render]").forEach(function (el) { if (R[el.dataset.render]) R[el.dataset.render](el); });
  }
  window.ShifaRender = { renderAll: renderAll, avatar: avatar, date: date, time: time, badge: badge, patient: patient, doctor: doctor, colorFor: colorFor };
  document.addEventListener("DOMContentLoaded", function () {
    renderAll();
    var last = S.lang;
    S.onChange(function () { if (S.lang !== last) { last = S.lang; renderAll(); } });
    // Status filter tabs for appointments table
    document.addEventListener("tabchange", function (e) {
      var t = document.querySelector('[data-render="appointments-table"]');
      if (t && e.target.closest("[data-filter-tabs]")) { t.dataset.filter = e.detail; renderAll(); }
    });
  });
})();
