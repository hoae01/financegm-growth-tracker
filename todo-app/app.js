/* =====================================================================
   FinanceGM — 30-Day Launch Cockpit Application Logic (v2)
   Multi-Cycle 30-Day Planner · 4 Pillars · 4 Key Deliverables
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY_V2 = "financegm_30day_cockpit_v2";
  const STORAGE_KEY_V1 = "financegm_30day_cockpit_v1";

  const STATUS_META = {
    todo: { label: "Chưa làm", className: "status-todo", dot: "#94A3B8" },
    in_progress: { label: "Đang làm", className: "status-in_progress", dot: "#2563EB" },
    blocked: { label: "Bị chặn", className: "status-blocked", dot: "#DC2626" },
    done: { label: "Hoàn thành", className: "status-done", dot: "#059669" }
  };
  const STATUS_ORDER = ["todo", "in_progress", "blocked", "done"];

  const LEAD_STAGES = [
    "Mới",
    "Đã liên hệ",
    "Tiềm năng (Qualified)",
    "Đăng ký Workshop",
    "Tư vấn 1:1",
    "Đã đóng tiền",
    "Follow-up sau",
    "Đóng / Mất"
  ];

  const CONTENT_STATUSES = ["Backlog", "Đang viết kịch bản", "Đã quay", "Đã dựng", "Đã đăng"];

  const ICONS = {
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    megaphone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    "trending-up": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    layout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    list: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`
  };

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatVND(num) {
    return (Number(num) || 0).toLocaleString("vi-VN") + " ₫";
  }

  function parseDateISO(iso) {
    const [y, m, d] = (iso || window.FINANCEGM_DEFAULT_START_DATE).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function toDateISO(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDays(dateObj, days) {
    const res = new Date(dateObj.getTime());
    res.setDate(res.getDate() + days);
    return res;
  }

  function formatDateVN(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, "0");
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const y = dateObj.getFullYear();
    return `${d}/${m}/${y}`;
  }

  function getActiveCycle() {
    let cycle = state.cycles.find((c) => c.id === state.activeCycleId);
    if (!cycle) {
      cycle = state.cycles[0];
      state.activeCycleId = cycle.id;
    }
    return cycle;
  }

  function getDateForDay(dayNum, cycle) {
    const c = cycle || getActiveCycle();
    return addDays(parseDateISO(c.startDate), Math.max(1, Number(dayNum) || 1) - 1);
  }

  function getCurrentCycleDay(cycle) {
    const c = cycle || getActiveCycle();
    const start = parseDateISO(c.startDate);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.floor((today - start) / 86400000) + 1;
    if (diff < 1) return 1;
    if (diff > 30) return 30;
    return diff;
  }

  function getPillar(id) {
    return window.FINANCEGM_PILLARS.find((p) => p.id === id) || window.FINANCEGM_PILLARS[0];
  }

  function getDeliverable(id) {
    return (window.FINANCEGM_DELIVERABLES || []).find((d) => d.id === id) || null;
  }

  function getPhaseForDay(day) {
    if (day > 30) {
      return { id: 5, name: "Gia hạn sau Ngày 30", shortName: "Gia hạn", range: "Ngày 31+", dayStart: 31, dayEnd: 90, goal: "Các đầu việc lùi lịch vượt quá chu kỳ 30 ngày." };
    }
    return window.FINANCEGM_PHASES.find((ph) => day >= ph.dayStart && day <= ph.dayEnd) || window.FINANCEGM_PHASES[0];
  }

  function getTodayMidnight() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function getDayFromDateISO(iso, cycle) {
    const c = cycle || getActiveCycle();
    const start = parseDateISO(c.startDate);
    const target = parseDateISO(iso);
    const diff = Math.floor((target - start) / 86400000) + 1;
    return Math.max(1, Math.min(90, diff));
  }

  function getOverdueDays(task, cycle) {
    if (!task || task.status === "done") return 0;
    const due = getDateForDay(task.day, cycle);
    const today = getTodayMidnight();
    const diff = Math.floor((today - due) / 86400000);
    return diff > 0 ? diff : 0;
  }

  function moveTaskToDay(task, targetDay) {
    const clamped = Math.max(1, Math.min(90, Math.round(Number(targetDay) || 1)));
    if (task.day === clamped) return false;
    if (task.originalDay == null) task.originalDay = task.day;
    task.day = clamped;
    task.rescheduleCount = (Number(task.rescheduleCount) || 0) + 1;
    return true;
  }

  function applyRescheduleBatch(changes, toastMsg) {
    // changes: Array<{ task, oldDay, oldOriginal, oldCount }>
    if (!changes.length) {
      showToast("Không có công việc nào thay đổi ngày.");
      return;
    }
    saveState("Đã cập nhật lịch");
    render();
    showToast(toastMsg, () => {
      changes.forEach((ch) => {
        ch.task.day = ch.oldDay;
        if (ch.oldOriginal == null) delete ch.task.originalDay;
        else ch.task.originalDay = ch.oldOriginal;
        ch.task.rescheduleCount = ch.oldCount;
      });
      saveState("Đã hoàn tác dời lịch");
      render();
    });
  }

  function nextId(prefix, list) {
    let max = 0;
    (list || []).forEach((item) => {
      const m = String(item.id || "").match(/(\d+)$/);
      if (m) max = Math.max(max, parseInt(m[1], 10));
    });
    return `${prefix}${String(max + 1).padStart(2, "0")}`;
  }

  function normalizeSubtasks(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.map((s) => (typeof s === "string" ? { text: s, done: false } : { text: String(s.text || ""), done: Boolean(s.done) }));
  }

  function createDefaultCycle1() {
    return {
      id: "cycle-1",
      name: "Chu kỳ 1 · Launch 4 Outputs",
      northStarTitle: "10 học viên trả phí đầu tiên trong 30 ngày",
      northStarDesc: "Tập trung giao đủ 4 output lớn: Landing Page live, chuỗi Video Marketing, Workshop 60–90 phút và nền tảng E-learning MVP để chốt cohort đầu tiên.",
      startDate: window.FINANCEGM_DEFAULT_START_DATE,
      tasks: clone(window.FINANCEGM_DEFAULT_TASKS).map((t) => ({
        ...t,
        deliverable: t.deliverable || "",
        subtasks: normalizeSubtasks(t.subtasks)
      })),
      kpis: clone(window.FINANCEGM_DEFAULT_KPIS),
      content: clone(window.FINANCEGM_DEFAULT_CONTENT)
    };
  }

  function createDefaultState() {
    const c1 = createDefaultCycle1();
    return {
      theme: "light",
      activeCycleId: c1.id,
      cycles: [c1],
      leads: clone(window.FINANCEGM_DEFAULT_LEADS),
      objections: clone(window.FINANCEGM_DEFAULT_OBJECTIONS)
    };
  }

  function loadState() {
    try {
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        if (Array.isArray(parsed.cycles) && parsed.cycles.length > 0) {
          return {
            theme: parsed.theme === "dark" ? "dark" : "light",
            activeCycleId: parsed.activeCycleId || parsed.cycles[0].id,
            cycles: parsed.cycles.map((c) => ({
              ...c,
              startDate: c.startDate || window.FINANCEGM_DEFAULT_START_DATE,
              tasks: Array.isArray(c.tasks) ? c.tasks.map((t) => ({ ...t, deliverable: t.deliverable || "", subtasks: normalizeSubtasks(t.subtasks) })) : [],
              kpis: Array.isArray(c.kpis) && c.kpis.length ? c.kpis : clone(window.FINANCEGM_DEFAULT_KPIS),
              content: Array.isArray(c.content) ? c.content : []
            })),
            leads: Array.isArray(parsed.leads) ? parsed.leads : [],
            objections: Array.isArray(parsed.objections) ? parsed.objections : []
          };
        }
      }

      // Migrate real leads/objections/theme if user had v1 cached
      const base = createDefaultState();
      const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
      if (rawV1) {
        try {
          const old = JSON.parse(rawV1);
          if (old.theme === "dark") base.theme = "dark";
          if (old.startDate) base.cycles[0].startDate = old.startDate;
          if (Array.isArray(old.leads) && old.leads.length) base.leads = old.leads;
          if (Array.isArray(old.objections) && old.objections.length) base.objections = old.objections;
        } catch (_) {}
      }
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(base));
      return base;
    } catch (e) {
      return createDefaultState();
    }
  }

  let state = loadState();
  let ui = {
    view: "dashboard",
    search: "",
    pillarFilter: "all",
    deliverableFilter: "all",
    phaseFilter: "all",
    priorityFilter: "all",
    statusFilter: "all",
    layoutMode: "by-pillar",
    dashboardFocusDay: getCurrentCycleDay(),
    leadsTab: "leads",
    contentFormatFilter: "all",
    contentStatusFilter: "all",
    editingTaskId: null,
    draggingTaskId: null
  };

  let saveTimer = null;
  function saveState(message) {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
      const statusEl = document.getElementById("saveStatus");
      if (statusEl) {
        statusEl.textContent = message || "Đã lưu tự động lúc " + new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      }
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        if (statusEl) statusEl.textContent = "Đã tự động lưu trên máy";
      }, 2800);
    } catch (e) {
      showToast("Không thể lưu vào trình duyệt (hết dung lượng localStorage).");
    }
  }

  function showToast(text, undoFn) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span>${escapeHtml(text)}</span>`;
    if (undoFn) {
      const btn = document.createElement("button");
      btn.textContent = "Hoàn tác";
      btn.onclick = () => {
        undoFn();
        el.remove();
      };
      el.appendChild(btn);
    }
    container.appendChild(el);
    setTimeout(() => el.remove(), undoFn ? 5000 : 2800);
  }

  function getTaskStats(list) {
    const total = list.length;
    const done = list.filter((t) => t.status === "done").length;
    const inProgress = list.filter((t) => t.status === "in_progress").length;
    const blocked = list.filter((t) => t.status === "blocked").length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const totalMinutes = list.reduce((sum, t) => sum + (Number(t.minutes) || 0), 0);
    const doneMinutes = list.filter((t) => t.status === "done").reduce((sum, t) => sum + (Number(t.minutes) || 0), 0);
    return { total, done, inProgress, blocked, pct, totalMinutes, doneMinutes };
  }

  // ---------- Header & Sidebar Sync ----------
  function updateSidebarAndHeader() {
    const cycle = getActiveCycle();
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeLabel").textContent = state.theme === "dark" ? "Sáng" : "Tối";
    document.getElementById("themeIcon").innerHTML = state.theme === "dark"
      ? `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`
      : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;

    // Cycle selector dropdown
    const cycleSelect = document.getElementById("cycleSelect");
    if (cycleSelect) {
      cycleSelect.innerHTML = state.cycles.map((c) => {
        const s = formatDateVN(parseDateISO(c.startDate));
        const e = formatDateVN(addDays(parseDateISO(c.startDate), 29));
        return `<option value="${escapeHtml(c.id)}" ${c.id === cycle.id ? "selected" : ""}>${escapeHtml(c.name)} (${s.slice(0, 5)}–${e.slice(0, 5)})</option>`;
      }).join("");
    }
    const delCycleBtn = document.getElementById("deleteCycleBtn");
    if (delCycleBtn) delCycleBtn.hidden = state.cycles.length <= 1;

    const startInput = document.getElementById("startDateInput");
    if (startInput && startInput.value !== cycle.startDate) {
      startInput.value = cycle.startDate;
    }

    const allStats = getTaskStats(cycle.tasks);
    const setBadge = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setBadge("badgeAllCount", `${allStats.done}/${allStats.total}`);
    window.FINANCEGM_PILLARS.forEach((p) => {
      const s = getTaskStats(cycle.tasks.filter((t) => t.pillar === p.id));
      const map = { production: "badgeProduction", marketing: "badgeMarketing", sales: "badgeSales", platform: "badgePlatform" };
      setBadge(map[p.id], `${s.pct}%`);
    });
    setBadge("badgeLeads", String(state.leads.length));
    setBadge("badgeContent", String(cycle.content.length));

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === ui.view);
    });

    const startDateObj = parseDateISO(cycle.startDate);
    const endDateObj = addDays(startDateObj, 29);
    const dateRangeStr = `${formatDateVN(startDateObj)} – ${formatDateVN(endDateObj)}`;
    const curDay = getCurrentCycleDay(cycle);
    document.getElementById("todayChip").textContent = `Ngày ${curDay} / 30`;

    const titleMap = {
      dashboard: [cycle.name, `FinanceGM · ACCA P2 SBR · ${dateRangeStr}`],
      "all-tasks": ["To-do 30 ngày", `${allStats.done}/${allStats.total} công việc hoàn thành (${allStats.pct}%) · ${cycle.name}`],
      "pillar-production": ["Production", "Khóa học ACCA P2 SBR, Demo Lesson & giáo án Workshop"],
      "pillar-marketing": ["Marketing", "Video Marketing, truyền thông Workshop & test quảng cáo"],
      "pillar-sales": ["Sales", "Xác thực nhu cầu, chuyển đổi từ Workshop & tư vấn 1:1"],
      "pillar-platform": ["Landing Page (E-learning)", "Landing Page live, trang Workshop & nền tảng E-learning MVP"],
      kpi: ["KPI & Phễu bán hàng", `${cycle.name} · ${dateRangeStr}`],
      leads: ["Khách hàng & Objection Log", "CRM dùng chung xuyên suốt mọi chu kỳ 30 ngày"],
      content: ["Kho nội dung (Content Bank)", `${cycle.content.length} ý tưởng trong ${cycle.name}`]
    };
    const [t, s] = titleMap[ui.view] || titleMap.dashboard;
    document.getElementById("pageTitle").textContent = t;
    document.getElementById("pageSubtitle").textContent = s;
  }

  // ---------- Filtering ----------
  function getFilteredTasks(forcedPillar) {
    const cycle = getActiveCycle();
    const q = ui.search.trim().toLowerCase();
    return cycle.tasks
      .filter((t) => {
        if (forcedPillar) {
          if (t.pillar !== forcedPillar) return false;
        } else if (ui.pillarFilter !== "all" && t.pillar !== ui.pillarFilter) {
          return false;
        }
        if (ui.deliverableFilter !== "all" && t.deliverable !== ui.deliverableFilter) return false;
        if (ui.phaseFilter !== "all") {
          const ph = getPhaseForDay(t.day);
          if (String(ph.id) !== String(ui.phaseFilter)) return false;
        }
        if (ui.priorityFilter !== "all" && t.priority !== ui.priorityFilter) return false;
        if (ui.statusFilter !== "all" && t.status !== ui.statusFilter) return false;
        if (q) {
          const dLabel = t.deliverable && getDeliverable(t.deliverable) ? getDeliverable(t.deliverable).label : "";
          const hay = `${t.id} ${t.title} ${t.dod || ""} ${t.notes || ""} ${getPillar(t.pillar).name} ${dLabel}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => a.day - b.day || (a.priority > b.priority ? 1 : a.priority < b.priority ? -1 : 0));
  }

  // ---------- Task Row ----------
  function renderTaskRowHtml(t, options = {}) {
    const p = getPillar(t.pillar);
    const deliv = t.deliverable ? getDeliverable(t.deliverable) : null;
    const st = STATUS_META[t.status] || STATUS_META.todo;
    const isDone = t.status === "done";
    const subTotal = t.subtasks ? t.subtasks.length : 0;
    const subDone = t.subtasks ? t.subtasks.filter((s) => s.done).length : 0;
    const dateStr = formatDateVN(getDateForDay(t.day));
    const overdue = getOverdueDays(t);
    const showPillarBadge = options.showPillar !== false;

    return `
      <div class="task-row ${isDone ? "is-done" : ""}" data-task-id="${escapeHtml(t.id)}">
        <button class="task-check ${isDone ? "checked" : ""}" data-action="toggle-check" data-id="${escapeHtml(t.id)}" title="${isDone ? "Bỏ đánh dấu hoàn thành" : "Đánh dấu hoàn thành"}">
          ${isDone ? ICONS.check : ""}
        </button>
        <div class="task-body" data-action="open-task" data-id="${escapeHtml(t.id)}">
          <div class="task-title">${escapeHtml(t.title)}</div>
          ${t.dod ? `<div class="task-dod">DoD: ${escapeHtml(t.dod)}</div>` : ""}
          <div class="task-meta-row">
            <button type="button" class="date-action-chip" data-action="quick-date" data-id="${escapeHtml(t.id)}" title="Nhấn để dời ngày thực hiện nhanh">
              <span class="mono-tag" style="padding:1px 5px">D${String(t.day).padStart(2, "0")}</span>
              ${ICONS.calendar} ${dateStr}
            </button>
            ${overdue > 0 ? `<span class="overdue-chip">Trễ ${overdue} ngày</span>` : ""}
            ${t.day > 30 ? `<span class="extended-chip">Gia hạn</span>` : ""}
            ${t.originalDay && t.originalDay !== t.day ? `<span class="moved-chip" title="Đã dời ${t.rescheduleCount || 1} lần">gốc D${String(t.originalDay).padStart(2, "0")}</span>` : ""}
            ${showPillarBadge ? `<span class="pillar-pill" style="--p-color:${p.color};--p-soft:${p.softColor}">${escapeHtml(p.shortName)}</span>` : ""}
            ${deliv ? `<span class="deliv-chip" style="--d-color:${deliv.color};--d-soft:${deliv.softColor}">${escapeHtml(deliv.shortLabel)}</span>` : ""}
            <span class="priority-badge priority-${escapeHtml(t.priority)}">${escapeHtml(t.priority)}</span>
            ${t.minutes ? `<span class="meta-chip">${ICONS.clock} ${Number(t.minutes)}p</span>` : ""}
            ${subTotal > 0 ? `<span class="meta-chip">${ICONS.list} ${subDone}/${subTotal}</span>` : ""}
          </div>
        </div>
        <div class="task-right">
          <button class="status-pill ${st.className}" data-action="cycle-status" data-id="${escapeHtml(t.id)}" title="Nhấn để chuyển nhanh trạng thái">
            ${escapeHtml(st.label)}
          </button>
        </div>
      </div>
    `;
  }

  // ---------- View: Dashboard ----------
  function renderDashboard() {
    const cycle = getActiveCycle();
    const allStats = getTaskStats(cycle.tasks);
    const paidKpi = cycle.kpis.find((k) => k.id === "paid_students") || { actual: 0, target: 10 };
    const revKpi = cycle.kpis.find((k) => k.id === "revenue") || { actual: 0, target: 40000000 };
    const wsKpi = cycle.kpis.find((k) => k.id === "workshop_attendees") || { actual: 0, target: 25 };

    const focusDay = ui.dashboardFocusDay;
    const focusDateStr = formatDateVN(getDateForDay(focusDay, cycle));
    const focusTasks = cycle.tasks.filter((t) => Number(t.day) === Number(focusDay));
    const focusDone = focusTasks.filter((t) => t.status === "done").length;

    const deliverablesHtml = window.FINANCEGM_DELIVERABLES.map((d) => {
      const list = cycle.tasks.filter((t) => t.deliverable === d.id);
      const s = getTaskStats(list);
      return `
        <div class="deliverable-card" style="--d-color:${d.color};--d-soft:${d.softColor}" data-jump-deliverable="${d.id}">
          <div class="deliverable-head">
            <span class="deliverable-tag">${escapeHtml(d.shortLabel)}</span>
            <span class="deliverable-pct">${s.pct}%</span>
          </div>
          <div class="deliverable-title">${escapeHtml(d.label)}</div>
          <div class="deliverable-sub">${escapeHtml(d.subtitle)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${s.pct}%;background:${d.color}"></div>
          </div>
          <div class="pillar-card-foot" style="margin-top:7px">
            <span>${s.done}/${s.total} đầu việc</span>
            <span>${s.inProgress > 0 ? `${s.inProgress} đang làm` : (s.pct === 100 && s.total > 0 ? "Hoàn tất" : "Xem việc →")}</span>
          </div>
        </div>
      `;
    }).join("");

    const pillarCardsHtml = window.FINANCEGM_PILLARS.map((p) => {
      const s = getTaskStats(cycle.tasks.filter((t) => t.pillar === p.id));
      return `
        <div class="pillar-card" style="--p-color:${p.color};--p-soft:${p.softColor}" data-nav="pillar-${p.id}">
          <div class="pillar-card-head">
            <div class="pillar-icon-box">${ICONS[p.icon]}</div>
            <div class="pillar-pct">${s.pct}%</div>
          </div>
          <div class="pillar-card-title">${escapeHtml(p.name)}</div>
          <div class="pillar-card-sub">${escapeHtml(p.subtitle)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${s.pct}%"></div>
          </div>
          <div class="pillar-card-foot">
            <span>${s.done}/${s.total} việc xong</span>
            <span>${s.blocked > 0 ? `${s.blocked} bị chặn` : `${s.inProgress} đang làm`}</span>
          </div>
        </div>
      `;
    }).join("");

    const phasesHtml = window.FINANCEGM_PHASES.map((ph) => {
      const s = getTaskStats(cycle.tasks.filter((t) => t.day >= ph.dayStart && t.day <= ph.dayEnd));
      return `
        <div class="phase-row" data-jump-phase="${ph.id}">
          <div class="phase-row-top">
            <span class="phase-name">${escapeHtml(ph.name)}</span>
            <span class="phase-range">${s.done}/${s.total} (${s.pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${s.pct}%;background:#142B47"></div>
          </div>
          <div class="phase-goal">${escapeHtml(ph.goal)} · <span style="opacity:.78">${formatDateVN(getDateForDay(ph.dayStart))} – ${formatDateVN(getDateForDay(ph.dayEnd))}</span></div>
        </div>
      `;
    }).join("");

    const nextCycleStart = formatDateVN(addDays(parseDateISO(cycle.startDate), 30));
    const overdueTasks = cycle.tasks.filter((t) => getOverdueDays(t, cycle) > 0);
    const overdueDaysList = [...new Set(overdueTasks.map((t) => t.day))].sort((a, b) => a - b);
    const overdueBannerHtml = overdueTasks.length > 0 ? `
      <section class="overdue-alert">
        <div class="overdue-alert-copy">
          <strong>⏰ Bạn có ${overdueTasks.length} công việc chưa xong từ ngày trước (${overdueDaysList.map((d) => "D" + String(d).padStart(2, "0")).join(", ")})</strong>
          <span>Lùi nhanh các việc trễ về hôm nay hoặc tùy chỉnh dời sang ngày khác chỉ với 1 bước.</span>
        </div>
        <div class="overdue-alert-actions">
          <button class="btn-secondary" id="moveOverdueTodayBtn">Dời tất cả về hôm nay</button>
          <button class="btn-primary" id="openOverdueRescheduleBtn">Tùy chỉnh dời lịch</button>
        </div>
      </section>
    ` : "";

    return `
      <section class="hero-banner">
        <div>
          <div class="hero-eyebrow">🎯 ${escapeHtml(cycle.name)} · ACCA P2 SBR</div>
          <h2 class="hero-title">${escapeHtml(cycle.northStarTitle)}</h2>
          <p class="hero-desc">${escapeHtml(cycle.northStarDesc)}</p>
        </div>
        <div class="hero-stats">
          <div class="hero-stat-box">
            <div class="hero-stat-label">Tiến độ công việc</div>
            <div class="hero-stat-val">${allStats.pct}%</div>
            <div class="hero-stat-sub">${allStats.done}/${allStats.total} việc đã xong</div>
          </div>
          <div class="hero-stat-box">
            <div class="hero-stat-label">Học viên trả phí</div>
            <div class="hero-stat-val">${paidKpi.actual} / ${paidKpi.target}</div>
            <div class="hero-stat-sub">Đã xác nhận thanh toán</div>
          </div>
          <div class="hero-stat-box">
            <div class="hero-stat-label">Doanh thu thực thu</div>
            <div class="hero-stat-val" style="font-size:17px">${formatVND(revKpi.actual)}</div>
            <div class="hero-stat-sub">Mục tiêu ${formatVND(revKpi.target)}</div>
          </div>
          <div class="hero-stat-box">
            <div class="hero-stat-label">Tham dự Workshop</div>
            <div class="hero-stat-val">${wsKpi.actual} / ${wsKpi.target}</div>
            <div class="hero-stat-sub">${state.leads.length} lead trong CRM</div>
          </div>
        </div>
      </section>

      ${overdueBannerHtml}

      <div class="section-header" style="margin-bottom:10px">
        <div>
          <h3 class="section-title">4 Output trọng tâm cần bàn giao</h3>
          <div class="section-sub">Nhấn vào từng output để lọc ngay toàn bộ đầu việc liên quan</div>
        </div>
      </div>
      <section class="deliverables-grid">
        ${deliverablesHtml}
      </section>

      <div class="section-header" style="margin-bottom:10px">
        <div>
          <h3 class="section-title">Tiến độ theo 4 phương diện vận hành</h3>
        </div>
      </div>
      <section class="pillars-grid">
        ${pillarCardsHtml}
      </section>

      <section class="dash-grid-2">
        <div class="card">
          <div class="task-group-header" style="background:var(--surface);border-radius:12px 12px 0 0">
            <div>
              <h3 class="section-title">Trọng tâm Ngày ${focusDay} (${focusDateStr})</h3>
              <div class="section-sub">${focusDone}/${focusTasks.length} việc đã xong · ${escapeHtml(getPhaseForDay(focusDay).shortName)}</div>
            </div>
            <div class="focus-day-tabs">
              <button class="mini-btn" data-reschedule-day="${focusDay}" title="Lùi lịch các việc chưa xong của Ngày ${focusDay}">Dời ngày</button>
              <button class="mini-btn" data-shift-day="-1" ${focusDay <= 1 ? "disabled" : ""}>← Trước</button>
              <button class="mini-btn ${focusDay === getCurrentCycleDay(cycle) ? "active" : ""}" data-set-day="${getCurrentCycleDay(cycle)}">Hôm nay</button>
              <button class="mini-btn" data-shift-day="1" ${focusDay >= 90 ? "disabled" : ""}>Sau →</button>
            </div>
          </div>
          <div class="task-list">
            ${focusTasks.length
              ? focusTasks.map((t) => renderTaskRowHtml(t, { showPillar: true })).join("")
              : `<div class="empty-state"><h3>Chưa có công việc nào ở Ngày ${focusDay}</h3><button class="btn-primary" data-quick-add-day="${focusDay}">${ICONS.plus} Thêm việc cho Ngày ${focusDay}</button></div>`
            }
          </div>
        </div>

        <div class="card card-pad">
          <div class="section-header">
            <div>
              <h3 class="section-title">Lộ trình 4 tuần</h3>
              <div class="section-sub">Nhấn vào từng tuần để lọc công việc</div>
            </div>
          </div>
          <div class="phase-list">
            ${phasesHtml}
          </div>
        </div>
      </section>

      <section class="next-cycle-banner">
        <div>
          <h4>Sẵn sàng lập kế hoạch 30 ngày tiếp theo? (Từ ${nextCycleStart})</h4>
          <p>Khởi tạo chu kỳ mới từ mẫu <strong>Vận hành Cohort 1 &amp; Tuyển sinh Cohort 2</strong>, sao chép kế hoạch hiện tại hoặc tự động chuyển các việc chưa xong sang tuần đầu chu kỳ mới.</p>
        </div>
        <button class="btn-primary" id="dashNewCycleBtn">${ICONS.plus} Lên kế hoạch 30 ngày tiếp</button>
      </section>
    `;
  }

  // ---------- View: Tasks List / Pillar / Kanban ----------
  function renderTasksView(forcedPillar) {
    const cycle = getActiveCycle();
    const filtered = getFilteredTasks(forcedPillar);
    const pillarObj = forcedPillar ? getPillar(forcedPillar) : null;

    let bannerHtml = "";
    if (pillarObj) {
      const ps = getTaskStats(cycle.tasks.filter((t) => t.pillar === pillarObj.id));
      const hoursLeft = Math.round(((ps.totalMinutes - ps.doneMinutes) / 60) * 10) / 10;
      bannerHtml = `
        <div class="pillar-banner" style="--p-color:${pillarObj.color};--p-soft:${pillarObj.softColor}">
          <div class="pillar-banner-left">
            <div class="pillar-icon-box" style="width:46px;height:46px">${ICONS[pillarObj.icon]}</div>
            <div>
              <h2 class="pillar-banner-title">${escapeHtml(pillarObj.name)}</h2>
              <p class="pillar-banner-desc">${escapeHtml(pillarObj.description)}</p>
            </div>
          </div>
          <div class="pillar-banner-stats">
            <div class="banner-stat"><div class="banner-stat-num">${ps.pct}%</div><div class="banner-stat-lbl">Hoàn thành</div></div>
            <div class="banner-stat"><div class="banner-stat-num" style="color:var(--text)">${ps.done}/${ps.total}</div><div class="banner-stat-lbl">Công việc</div></div>
            <div class="banner-stat"><div class="banner-stat-num" style="color:var(--text-secondary)">${hoursLeft}h</div><div class="banner-stat-lbl">Còn lại</div></div>
          </div>
        </div>
      `;
    }

    let pillarPillsHtml = "";
    if (!forcedPillar) {
      const counts = { all: cycle.tasks.length };
      window.FINANCEGM_PILLARS.forEach((p) => { counts[p.id] = cycle.tasks.filter((t) => t.pillar === p.id).length; });
      pillarPillsHtml = `
        <div class="filter-pills">
          <button class="pill-btn ${ui.pillarFilter === "all" ? "active" : ""}" data-pillar-filter="all">Tất cả <span class="pill-count">${counts.all}</span></button>
          ${window.FINANCEGM_PILLARS.map((p) => `
            <button class="pill-btn ${ui.pillarFilter === p.id ? "active" : ""}" data-pillar-filter="${p.id}">
              <span class="pillar-dot" style="--dot:${p.color};margin:0;box-shadow:none"></span>
              ${escapeHtml(p.shortName)} <span class="pill-count">${counts[p.id]}</span>
            </button>
          `).join("")}
        </div>
      `;
    } else {
      pillarPillsHtml = `
        <div class="filter-pills">
          <button class="pill-btn ${ui.phaseFilter === "all" ? "active" : ""}" data-phase-pill="all">Cả 30 ngày</button>
          ${window.FINANCEGM_PHASES.map((ph) => `
            <button class="pill-btn ${String(ui.phaseFilter) === String(ph.id) ? "active" : ""}" data-phase-pill="${ph.id}">${escapeHtml(ph.shortName)}</button>
          `).join("")}
        </div>
      `;
    }

    const modeOptions = forcedPillar
      ? `
        <button class="${ui.layoutMode !== "kanban" && ui.layoutMode !== "by-day" ? "active" : ""}" data-layout-mode="by-pillar">Theo tuần</button>
        <button class="${ui.layoutMode === "by-day" ? "active" : ""}" data-layout-mode="by-day">Theo ngày</button>
        <button class="${ui.layoutMode === "kanban" ? "active" : ""}" data-layout-mode="kanban">Kanban</button>
      `
      : `
        <button class="${ui.layoutMode === "by-pillar" ? "active" : ""}" data-layout-mode="by-pillar">4 phương diện</button>
        <button class="${ui.layoutMode === "by-day" ? "active" : ""}" data-layout-mode="by-day">Theo ngày</button>
        <button class="${ui.layoutMode === "kanban" ? "active" : ""}" data-layout-mode="kanban">Kanban</button>
      `;

    const toolbarHtml = `
      <div class="toolbar">
        ${pillarPillsHtml}
        <div class="filter-controls">
          <select class="select-sm" id="deliverableFilterSelect" title="Lọc theo Output trọng tâm">
            <option value="all" ${ui.deliverableFilter === "all" ? "selected" : ""}>Mọi Output</option>
            ${window.FINANCEGM_DELIVERABLES.map((d) => `<option value="${d.id}" ${ui.deliverableFilter === d.id ? "selected" : ""}>${escapeHtml(d.label)}</option>`).join("")}
          </select>
          ${!forcedPillar ? `
            <select class="select-sm" id="phaseFilterSelect">
              <option value="all" ${ui.phaseFilter === "all" ? "selected" : ""}>Tất cả tuần</option>
              ${window.FINANCEGM_PHASES.map((ph) => `<option value="${ph.id}" ${String(ui.phaseFilter) === String(ph.id) ? "selected" : ""}>${escapeHtml(ph.name)}</option>`).join("")}
            </select>
          ` : ""}
          <select class="select-sm" id="priorityFilterSelect">
            <option value="all" ${ui.priorityFilter === "all" ? "selected" : ""}>Mọi ưu tiên</option>
            <option value="P0" ${ui.priorityFilter === "P0" ? "selected" : ""}>P0 — Quan trọng</option>
            <option value="P1" ${ui.priorityFilter === "P1" ? "selected" : ""}>P1 — Nên làm</option>
            <option value="P2" ${ui.priorityFilter === "P2" ? "selected" : ""}>P2 — Mở rộng</option>
          </select>
          <select class="select-sm" id="statusFilterSelect">
            <option value="all" ${ui.statusFilter === "all" ? "selected" : ""}>Mọi trạng thái</option>
            <option value="todo" ${ui.statusFilter === "todo" ? "selected" : ""}>Chưa làm</option>
            <option value="in_progress" ${ui.statusFilter === "in_progress" ? "selected" : ""}>Đang làm</option>
            <option value="blocked" ${ui.statusFilter === "blocked" ? "selected" : ""}>Bị chặn</option>
            <option value="done" ${ui.statusFilter === "done" ? "selected" : ""}>Hoàn thành</option>
          </select>
          <div class="view-switcher">${modeOptions}</div>
        </div>
      </div>
    `;

    let bodyHtml = "";
    if (filtered.length === 0) {
      bodyHtml = `
        <div class="card empty-state">
          <h3>Không tìm thấy công việc phù hợp</h3>
          <p>Thử nới bộ lọc hoặc thêm công việc mới vào ${escapeHtml(cycle.name)}.</p>
          <div style="display:flex;gap:10px;justify-content:center">
            <button class="btn-secondary" id="clearFiltersBtn">Xóa bộ lọc</button>
            <button class="btn-primary" data-quick-add-pillar="${forcedPillar || (ui.pillarFilter !== "all" ? ui.pillarFilter : "production")}">${ICONS.plus} Thêm việc mới</button>
          </div>
        </div>
      `;
    } else if (ui.layoutMode === "kanban") {
      bodyHtml = renderKanbanHtml(filtered);
    } else if (ui.layoutMode === "by-day") {
      const days = [...new Set(filtered.map((t) => t.day))].sort((a, b) => a - b);
      bodyHtml = days.map((day) => {
        const dayTasks = filtered.filter((t) => t.day === day);
        const ds = getTaskStats(dayTasks);
        return `
          <div class="task-group">
            <div class="task-group-header">
              <div class="task-group-title-wrap">
                <div class="task-group-accent" style="--p-color:#142B47"></div>
                <div>
                  <span class="task-group-title">Ngày ${day} · ${formatDateVN(getDateForDay(day))}</span>
                  <span class="task-group-meta"> · ${escapeHtml(getPhaseForDay(day).shortName)} · ${ds.done}/${ds.total} xong</span>
                </div>
              </div>
              <div class="task-group-right">
                <div class="mini-progress"><div class="progress-fill" style="width:${ds.pct}%;background:#142B47"></div></div>
                <button class="mini-btn" data-reschedule-day="${day}" title="Dời các việc chưa xong của ngày này">Dời ngày</button>
                <button class="mini-btn" data-quick-add-day="${day}" data-quick-add-pillar="${forcedPillar || ""}">+ Việc</button>
              </div>
            </div>
            <div class="task-list">${dayTasks.map((t) => renderTaskRowHtml(t, { showPillar: !forcedPillar })).join("")}</div>
          </div>
        `;
      }).join("");
    } else if (forcedPillar) {
      bodyHtml = window.FINANCEGM_PHASES.map((ph) => {
        const phTasks = filtered.filter((t) => t.day >= ph.dayStart && t.day <= ph.dayEnd);
        if (!phTasks.length) return "";
        const s = getTaskStats(phTasks);
        return `
          <div class="task-group" style="--p-color:${pillarObj.color}">
            <div class="task-group-header">
              <div class="task-group-title-wrap">
                <div class="task-group-accent"></div>
                <div>
                  <span class="task-group-title">${escapeHtml(ph.name)}</span>
                  <span class="task-group-meta"> · ${formatDateVN(getDateForDay(ph.dayStart))} – ${formatDateVN(getDateForDay(ph.dayEnd))} · ${s.done}/${s.total} xong</span>
                </div>
              </div>
              <div class="task-group-right">
                <div class="mini-progress"><div class="progress-fill" style="width:${s.pct}%"></div></div>
                <button class="mini-btn" data-quick-add-day="${ph.dayStart}" data-quick-add-pillar="${pillarObj.id}">+ Việc</button>
              </div>
            </div>
            <div class="task-list">${phTasks.map((t) => renderTaskRowHtml(t, { showPillar: false })).join("")}</div>
          </div>
        `;
      }).join("");
    } else {
      bodyHtml = window.FINANCEGM_PILLARS.map((p) => {
        const pTasks = filtered.filter((t) => t.pillar === p.id);
        if (!pTasks.length) return "";
        const s = getTaskStats(pTasks);
        return `
          <div class="task-group" style="--p-color:${p.color}">
            <div class="task-group-header">
              <div class="task-group-title-wrap">
                <div class="task-group-accent"></div>
                <div>
                  <span class="task-group-title">${escapeHtml(p.name)}</span>
                  <span class="task-group-meta"> · ${s.done}/${s.total} xong (${s.pct}%)</span>
                </div>
              </div>
              <div class="task-group-right">
                <div class="mini-progress"><div class="progress-fill" style="width:${s.pct}%"></div></div>
                <button class="mini-btn" data-quick-add-pillar="${p.id}">+ Việc</button>
              </div>
            </div>
            <div class="task-list">${pTasks.map((t) => renderTaskRowHtml(t, { showPillar: false })).join("")}</div>
          </div>
        `;
      }).join("");
    }

    return bannerHtml + toolbarHtml + bodyHtml;
  }

  function renderKanbanHtml(tasks) {
    return `
      <div class="kanban-board">
        ${STATUS_ORDER.map((status) => {
          const meta = STATUS_META[status];
          const colTasks = tasks.filter((t) => t.status === status);
          return `
            <div class="kanban-col" data-kanban-status="${status}">
              <div class="kanban-col-head">
                <div class="kanban-col-title">
                  <span style="width:9px;height:9px;border-radius:50%;background:${meta.dot};display:inline-block"></span>
                  ${escapeHtml(meta.label)}
                </div>
                <span class="pill-count">${colTasks.length}</span>
              </div>
              <div class="kanban-cards">
                ${colTasks.map((t) => {
                  const p = getPillar(t.pillar);
                  const deliv = t.deliverable ? getDeliverable(t.deliverable) : null;
                  return `
                    <div class="kanban-card" draggable="true" data-task-id="${escapeHtml(t.id)}" data-action="open-task" data-id="${escapeHtml(t.id)}" style="--p-color:${p.color};--p-soft:${p.softColor}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
                        <span class="pillar-pill">${escapeHtml(p.shortName)}</span>
                        <span class="priority-badge priority-${escapeHtml(t.priority)}">${escapeHtml(t.priority)}</span>
                      </div>
                      <div class="kanban-card-title">${escapeHtml(t.title)}</div>
                      <div class="kanban-card-foot">
                        <span class="mono-tag">D${String(t.day).padStart(2, "0")}</span>
                        ${deliv ? `<span class="deliv-chip" style="--d-color:${deliv.color};--d-soft:${deliv.softColor}">${escapeHtml(deliv.shortLabel)}</span>` : `<span class="meta-chip">${t.minutes || 30}p</span>`}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ---------- View: KPI & Funnel ----------
  function renderKpiView() {
    const cycle = getActiveCycle();
    const getActual = (id) => (cycle.kpis.find((k) => k.id === id) || { actual: 0 }).actual || 0;
    const getTarget = (id) => (cycle.kpis.find((k) => k.id === id) || { target: 1 }).target || 1;

    const funnelStages = [
      { label: "Leads thu được", actual: getActual("leads_captured"), target: getTarget("leads_captured") },
      { label: "Tham dự Workshop", actual: getActual("workshop_attendees"), target: getTarget("workshop_attendees") },
      { label: "Qualified Leads", actual: getActual("qualified_leads"), target: getTarget("qualified_leads") },
      { label: "Tư vấn 1:1 / Calls", actual: getActual("consultations"), target: getTarget("consultations") },
      { label: "Học viên trả phí", actual: getActual("paid_students"), target: getTarget("paid_students") }
    ];
    const maxVal = Math.max(1, ...funnelStages.map((s) => Math.max(s.actual, s.target)));

    const leadToQual = getActual("leads_captured") > 0 ? Math.round((getActual("qualified_leads") / getActual("leads_captured")) * 100) : 0;
    const qualToCall = getActual("qualified_leads") > 0 ? Math.round((getActual("consultations") / getActual("qualified_leads")) * 100) : 0;
    const callToPaid = getActual("consultations") > 0 ? Math.round((getActual("paid_students") / getActual("consultations")) * 100) : 0;

    return `
      <div class="card card-pad" style="margin-bottom:18px">
        <div class="section-header">
          <div>
            <h3 class="section-title">Phễu chuyển đổi — ${escapeHtml(cycle.name)}</h3>
            <div class="section-sub">Lead → Qualified (${leadToQual}%) · Qualified → Tư vấn (${qualToCall}%) · Tư vấn → Thanh toán (${callToPaid}%)</div>
          </div>
          <button class="btn-secondary" id="syncKpiFromDataBtn">Đồng bộ từ CRM &amp; Kho nội dung</button>
        </div>
        <div class="funnel-chart">
          ${funnelStages.map((s) => {
            const pctWidth = Math.max(4, Math.round((s.actual / maxVal) * 100));
            return `
              <div class="funnel-row">
                <div class="funnel-label">${escapeHtml(s.label)}</div>
                <div class="funnel-bar-track">
                  <div class="funnel-bar-fill" style="width:${s.actual > 0 ? pctWidth : 0}%;${s.actual === 0 ? "padding:0;min-width:0" : ""}">${s.actual > 0 ? s.actual : ""}</div>
                </div>
                <div class="funnel-val">${s.actual} / ${s.target}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="kpi-cards-grid">
        ${cycle.kpis.map((k) => {
          const pct = k.target > 0 ? Math.min(100, Math.round((k.actual / k.target) * 100)) : 0;
          return `
            <div class="card kpi-card">
              <div class="kpi-top">
                <div>
                  <div class="kpi-label">${escapeHtml(k.label)}</div>
                  <div class="kpi-note">${escapeHtml(k.note)}</div>
                </div>
                <div class="kpi-pct">${pct}%</div>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%;background:${pct >= 100 ? "var(--done)" : "var(--navy)"}"></div>
              </div>
              <div class="kpi-edit-row">
                <label class="muted-text" for="kpi-${k.id}">Thực tế:</label>
                ${k.type === "boolean"
                  ? `<select id="kpi-${k.id}" class="kpi-input" data-kpi-id="${k.id}">
                      <option value="0" ${k.actual == 0 ? "selected" : ""}>Chưa hoàn thành</option>
                      <option value="1" ${k.actual >= 1 ? "selected" : ""}>Đã hoàn thành</option>
                     </select>`
                  : `<input id="kpi-${k.id}" type="number" min="0" step="${k.type === "currency" ? 100000 : 1}" class="kpi-input" data-kpi-id="${k.id}" value="${Number(k.actual) || 0}" />`
                }
                <span class="kpi-target-text">/ Mục tiêu: ${k.type === "currency" ? formatVND(k.target) : `${k.target} ${k.unit}`}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  // ---------- View: Leads & Objections ----------
  function renderLeadsView() {
    const tabsHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px">
        <div class="subtabs" style="margin:0">
          <button class="subtab ${ui.leadsTab === "leads" ? "active" : ""}" data-leads-tab="leads">Danh sách Lead (${state.leads.length})</button>
          <button class="subtab ${ui.leadsTab === "objections" ? "active" : ""}" data-leads-tab="objections">Objection Log (${state.objections.length})</button>
        </div>
        ${ui.leadsTab === "leads"
          ? `<button class="btn-primary" id="addLeadBtn">${ICONS.plus} Thêm Lead mới</button>`
          : `<button class="btn-primary" id="addObjectionBtn">${ICONS.plus} Ghi nhận Objection</button>`
        }
      </div>
    `;

    if (ui.leadsTab === "leads") {
      if (!state.leads.length) {
        return tabsHtml + `
          <div class="card empty-state">
            <h3>Chưa có dữ liệu Lead thực tế</h3>
            <p>Chỉ nhập khách hàng thật từ Video Marketing, Landing Page, Workshop hoặc phỏng vấn.</p>
            <button class="btn-primary" id="addLeadBtnEmpty">${ICONS.plus} Thêm Lead đầu tiên</button>
          </div>
        `;
      }
      return tabsHtml + `
        <div class="card table-wrap">
          <table class="data-table">
            <thead><tr><th>Mã</th><th>Họ tên &amp; liên hệ</th><th>Nguồn</th><th>Kỳ thi / Nhu cầu</th><th>Giai đoạn</th><th>Hẹn follow-up</th><th>Số tiền (₫)</th><th></th></tr></thead>
            <tbody>
              ${state.leads.map((l) => `
                <tr>
                  <td><span class="mono-tag">${escapeHtml(l.id)}</span></td>
                  <td><strong>${escapeHtml(l.name)}</strong><div class="muted-text">${escapeHtml(l.contact || "")}</div></td>
                  <td>${escapeHtml(l.source || "-")}</td>
                  <td>${escapeHtml(l.need || "-")}</td>
                  <td><select class="select-sm" data-lead-stage="${escapeHtml(l.id)}">${LEAD_STAGES.map((st) => `<option value="${escapeHtml(st)}" ${l.stage === st ? "selected" : ""}>${escapeHtml(st)}</option>`).join("")}</select></td>
                  <td style="font-variant-numeric:tabular-nums">${escapeHtml(l.nextFollowUp || "-")}</td>
                  <td style="font-variant-numeric:tabular-nums;font-weight:600">${formatVND(l.amount)}</td>
                  <td><button class="icon-btn danger" data-delete-lead="${escapeHtml(l.id)}" title="Xóa lead">${ICONS.trash}</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else {
      if (!state.objections.length) {
        return tabsHtml + `
          <div class="card empty-state">
            <h3>Chưa có ghi nhận Objection nào</h3>
            <p>Ghi lại nguyên nhân khách do dự (giá, thời gian, trình độ, Workshop, E-learning...) để tối ưu chu kỳ tiếp theo.</p>
            <button class="btn-primary" id="addObjBtnEmpty">${ICONS.plus} Ghi nhận Objection đầu tiên</button>
          </div>
        `;
      }
      return tabsHtml + `
        <div class="card table-wrap">
          <table class="data-table">
            <thead><tr><th>Ngày</th><th>Phân khúc</th><th>Vấn đề chính</th><th>Lời từ chối / băn khoăn</th><th>Phản ứng giá</th><th>Bước tiếp</th><th></th></tr></thead>
            <tbody>
              ${state.objections.map((o) => `
                <tr>
                  <td style="white-space:nowrap;font-variant-numeric:tabular-nums">${escapeHtml(o.date)}</td>
                  <td>${escapeHtml(o.segment || "-")}</td>
                  <td>${escapeHtml(o.pain || "-")}</td>
                  <td><strong>${escapeHtml(o.objection)}</strong></td>
                  <td>${escapeHtml(o.priceReaction || "-")}</td>
                  <td>${escapeHtml(o.nextAction || "-")}</td>
                  <td><button class="icon-btn danger" data-delete-obj="${escapeHtml(o.id)}" title="Xóa">${ICONS.trash}</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  // ---------- View: Content Bank ----------
  function renderContentView() {
    const cycle = getActiveCycle();
    const filtered = cycle.content.filter((c) => {
      if (ui.contentFormatFilter !== "all" && c.format !== ui.contentFormatFilter) return false;
      if (ui.contentStatusFilter !== "all" && c.status !== ui.contentStatusFilter) return false;
      if (ui.search.trim()) {
        const hay = `${c.title} ${c.theme} ${c.cta} ${c.channel}`.toLowerCase();
        if (!hay.includes(ui.search.trim().toLowerCase())) return false;
      }
      return true;
    });

    const pubVideos = cycle.content.filter((c) => c.format === "Video" && c.status === "Đã đăng").length;
    const pubPosts = cycle.content.filter((c) => c.format === "Post" && c.status === "Đã đăng").length;

    return `
      <div class="toolbar">
        <div class="filter-pills">
          <button class="pill-btn ${ui.contentFormatFilter === "all" ? "active" : ""}" data-cf="all">Tất cả (${cycle.content.length})</button>
          <button class="pill-btn ${ui.contentFormatFilter === "Video" ? "active" : ""}" data-cf="Video">Video (${cycle.content.filter((c) => c.format === "Video").length})</button>
          <button class="pill-btn ${ui.contentFormatFilter === "Post" ? "active" : ""}" data-cf="Post">Bài viết (${cycle.content.filter((c) => c.format === "Post").length})</button>
          <span class="meta-chip" style="margin-left:8px">Đã đăng: <strong>${pubVideos} video</strong> · <strong>${pubPosts} bài</strong></span>
        </div>
        <div class="filter-controls">
          <select class="select-sm" id="contentStatusFilterSelect">
            <option value="all" ${ui.contentStatusFilter === "all" ? "selected" : ""}>Mọi trạng thái</option>
            ${CONTENT_STATUSES.map((s) => `<option value="${escapeHtml(s)}" ${ui.contentStatusFilter === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
          </select>
          <button class="btn-primary" id="addContentBtn">${ICONS.plus} Thêm ý tưởng</button>
        </div>
      </div>

      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>Định dạng</th><th>Chủ đề / Tiêu đề</th><th>Mục tiêu phễu</th><th>CTA</th><th>Ngày dự kiến</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>
            ${filtered.length ? filtered.map((c) => `
              <tr>
                <td><span class="pillar-pill" style="--p-color:${c.format === "Video" ? "#0D9488" : "#2563EB"};--p-soft:${c.format === "Video" ? "#F0FDFA" : "#EFF6FF"}">${escapeHtml(c.format)}</span></td>
                <td><strong>${escapeHtml(c.title)}</strong><div class="muted-text">${escapeHtml(c.theme)} · ${escapeHtml(c.channel)}</div></td>
                <td>${escapeHtml(c.objective)}</td>
                <td class="muted-text" style="max-width:220px">${escapeHtml(c.cta)}</td>
                <td style="white-space:nowrap;font-variant-numeric:tabular-nums">D${String(c.dayOffset || 1).padStart(2, "0")} · ${formatDateVN(getDateForDay(c.dayOffset || 1))}</td>
                <td><select class="select-sm" data-content-status="${escapeHtml(c.id)}">${CONTENT_STATUSES.map((s) => `<option value="${escapeHtml(s)}" ${c.status === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}</select></td>
                <td><button class="icon-btn danger" data-delete-content="${escapeHtml(c.id)}" title="Xóa">${ICONS.trash}</button></td>
              </tr>
            `).join("") : `<tr><td colspan="7" class="empty-state">Chưa có ý tưởng nội dung trong chu kỳ này.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  // ---------- Main Render ----------
  function render() {
    updateSidebarAndHeader();
    const container = document.getElementById("mainContent");
    if (ui.view === "dashboard") container.innerHTML = renderDashboard();
    else if (ui.view === "all-tasks") container.innerHTML = renderTasksView(null);
    else if (ui.view.startsWith("pillar-")) container.innerHTML = renderTasksView(ui.view.replace("pillar-", ""));
    else if (ui.view === "kpi") container.innerHTML = renderKpiView();
    else if (ui.view === "leads") container.innerHTML = renderLeadsView();
    else if (ui.view === "content") container.innerHTML = renderContentView();
    bindDynamicEvents();
  }

  // ---------- Task Actions ----------
  function toggleTaskDone(id) {
    const cycle = getActiveCycle();
    const task = cycle.tasks.find((t) => t.id === id);
    if (!task) return;
    task.status = task.status === "done" ? "todo" : "done";
    saveState();
    render();
    showToast(task.status === "done" ? `Đã hoàn thành ${task.id}!` : `Đã mở lại ${task.id}`);
  }

  function cycleTaskStatus(id) {
    const cycle = getActiveCycle();
    const task = cycle.tasks.find((t) => t.id === id);
    if (!task) return;
    const idx = STATUS_ORDER.indexOf(task.status);
    task.status = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
    saveState();
    render();
  }

  // ---------- Task Detail Drawer ----------
  function openTaskDrawer(id) {
    const cycle = getActiveCycle();
    const task = cycle.tasks.find((t) => t.id === id);
    if (!task) return;
    ui.editingTaskId = id;
    const p = getPillar(task.pillar);

    document.getElementById("drawerTaskId").textContent = task.id;
    const badge = document.getElementById("drawerPillarBadge");
    badge.textContent = p.name;
    badge.style.setProperty("--p-color", p.color);
    badge.style.setProperty("--p-soft", p.softColor);

    document.getElementById("editTitle").value = task.title;
    document.getElementById("editPillar").value = task.pillar;
    document.getElementById("editStatus").value = task.status;
    document.getElementById("editDay").value = task.day;
    document.getElementById("editCalendarDate").value = toDateISO(getDateForDay(task.day));
    document.getElementById("editPriority").value = task.priority;
    document.getElementById("editMinutes").value = task.minutes || 30;
    document.getElementById("editDeliverable").value = task.deliverable || "";
    document.getElementById("editDod").value = task.dod || "";
    document.getElementById("editEvidence").value = task.evidence || "";
    document.getElementById("editNotes").value = task.notes || "";
    updateDrawerDateHint();
    renderDrawerSubtasks(task);

    document.getElementById("drawerToggleDoneBtn").textContent =
      task.status === "done" ? "Chuyển về Chưa làm" : "Đánh dấu hoàn thành";

    document.getElementById("drawerBackdrop").hidden = false;
    document.getElementById("taskDrawer").hidden = false;
  }

  function updateDrawerDateHint() {
    const d = Math.min(90, Math.max(1, Number(document.getElementById("editDay").value) || 1));
    const dateObj = getDateForDay(d);
    const calEl = document.getElementById("editCalendarDate");
    if (calEl && calEl.value !== toDateISO(dateObj)) calEl.value = toDateISO(dateObj);
    const ph = getPhaseForDay(d);
    const task = getActiveCycle().tasks.find((t) => t.id === ui.editingTaskId);
    const movedText = task && task.originalDay && task.originalDay !== task.day
      ? ` · Gốc: D${String(task.originalDay).padStart(2, "0")} (đã dời ${task.rescheduleCount || 1} lần)`
      : "";
    const extWarn = d > 30 ? " · Vượt quá 30 ngày của chu kỳ" : "";
    document.getElementById("editDateHint").textContent = `Ngày ${d}${d <= 30 ? "/30" : ""} · ${formatDateVN(dateObj)} · ${ph.shortName}${movedText}${extWarn}`;
  }

  function renderDrawerSubtasks(task) {
    const listEl = document.getElementById("subtaskList");
    const subs = task.subtasks || [];
    const done = subs.filter((s) => s.done).length;
    document.getElementById("subtaskProgressText").textContent = `${done}/${subs.length}`;
    if (!subs.length) {
      listEl.innerHTML = `<div class="muted-text">Chưa có bước con nào.</div>`;
      return;
    }
    listEl.innerHTML = subs.map((s, idx) => `
      <div class="subtask-item ${s.done ? "done" : ""}">
        <button class="task-check ${s.done ? "checked" : ""}" data-sub-toggle="${idx}" style="width:17px;height:17px;margin:0">${s.done ? ICONS.check : ""}</button>
        <span>${escapeHtml(s.text)}</span>
        <button class="icon-btn danger" style="width:26px;height:26px" data-sub-del="${idx}" title="Xóa bước con">×</button>
      </div>
    `).join("");

    listEl.querySelectorAll("[data-sub-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.subToggle);
        task.subtasks[idx].done = !task.subtasks[idx].done;
        saveState();
        renderDrawerSubtasks(task);
        render();
      };
    });
    listEl.querySelectorAll("[data-sub-del]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.subDel);
        task.subtasks.splice(idx, 1);
        saveState();
        renderDrawerSubtasks(task);
        render();
      };
    });
  }

  function closeTaskDrawer() {
    ui.editingTaskId = null;
    document.getElementById("drawerBackdrop").hidden = true;
    document.getElementById("taskDrawer").hidden = true;
  }

  function saveDrawerTask() {
    const cycle = getActiveCycle();
    const task = cycle.tasks.find((t) => t.id === ui.editingTaskId);
    if (!task) return;
    const title = document.getElementById("editTitle").value.trim();
    if (!title) {
      showToast("Tên công việc không được để trống.");
      return;
    }
    task.title = title;
    task.pillar = document.getElementById("editPillar").value;
    task.status = document.getElementById("editStatus").value;
    const newDay = Math.min(90, Math.max(1, Number(document.getElementById("editDay").value) || 1));
    if (newDay !== task.day) moveTaskToDay(task, newDay);
    task.priority = document.getElementById("editPriority").value;
    task.minutes = Math.max(5, Number(document.getElementById("editMinutes").value) || 30);
    task.deliverable = document.getElementById("editDeliverable").value;
    task.dod = document.getElementById("editDod").value.trim();
    task.evidence = document.getElementById("editEvidence").value.trim();
    task.notes = document.getElementById("editNotes").value.trim();
    saveState();
    closeTaskDrawer();
    render();
    showToast(`Đã lưu ${task.id}`);
  }

  // ---------- Modals ----------
  function openModal(title, bodyHtml, options = {}) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = bodyHtml;
    document.getElementById("modalDialog").classList.toggle("wide", Boolean(options.wide));
    document.getElementById("modalBackdrop").hidden = false;
  }

  function closeModal() {
    document.getElementById("modalDialog").classList.remove("wide");
    document.getElementById("modalBackdrop").hidden = true;
  }

  // ---------- Quick Single-Task Date Rescheduler ----------
  function openQuickDateModal(taskId) {
    const cycle = getActiveCycle();
    const task = cycle.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const curISO = toDateISO(getDateForDay(task.day, cycle));

    openModal(`Dời ngày thực hiện · ${task.id}`, `
      <form id="quickDateForm" style="display:flex;flex-direction:column;gap:12px">
        <div style="font-weight:600;font-size:14px">${escapeHtml(task.title)}</div>
        <div class="muted-text">
          Lịch hiện tại: <strong>D${String(task.day).padStart(2, "0")} · ${formatDateVN(getDateForDay(task.day, cycle))}</strong>
          ${task.originalDay && task.originalDay !== task.day ? ` · (Gốc: D${String(task.originalDay).padStart(2, "0")}, đã dời ${task.rescheduleCount || 1} lần)` : ""}
        </div>
        <div class="quick-shift-row">
          <span class="muted-text" style="margin-right:4px">Chọn nhanh:</span>
          <button type="button" class="mini-btn" data-qd-shift="1">+1 ngày</button>
          <button type="button" class="mini-btn" data-qd-shift="2">+2 ngày</button>
          <button type="button" class="mini-btn" data-qd-shift="3">+3 ngày</button>
          <button type="button" class="mini-btn" data-qd-shift="7">+1 tuần</button>
          <button type="button" class="mini-btn" id="qdTodayBtn">Về hôm nay</button>
        </div>
        <div class="field-grid-2">
          <div class="field-group">
            <label class="field-label">Ngày mới trong chu kỳ</label>
            <input id="qdDayInput" type="number" min="1" max="90" class="input-control" value="${task.day}" />
          </div>
          <div class="field-group">
            <label class="field-label">Hoặc chọn ngày trên lịch</label>
            <input id="qdDateInput" type="date" class="input-control" value="${curISO}" />
          </div>
        </div>
        <div id="qdPreview" class="reschedule-preview"></div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button>
          <button type="submit" class="btn-primary">Cập nhật ngày</button>
        </div>
      </form>
    `);

    const dayIn = document.getElementById("qdDayInput");
    const dateIn = document.getElementById("qdDateInput");
    const preview = document.getElementById("qdPreview");

    function syncPreview() {
      const targetDay = Math.max(1, Math.min(90, Number(dayIn.value) || 1));
      const dt = getDateForDay(targetDay, cycle);
      dateIn.value = toDateISO(dt);
      const isExt = targetDay > 30;
      preview.classList.toggle("warn", isExt);
      preview.innerHTML = isExt
        ? `Chuyển sang <strong>D${String(targetDay).padStart(2, "0")} (${formatDateVN(dt)})</strong> — vượt mốc 30 ngày của chu kỳ (sẽ gắn nhãn <em>Gia hạn</em>).`
        : `Lịch mới: <strong>D${String(targetDay).padStart(2, "0")} · ${formatDateVN(dt)}</strong> (${escapeHtml(getPhaseForDay(targetDay).shortName)}).`;
    }

    dayIn.oninput = syncPreview;
    dateIn.onchange = () => {
      if (!dateIn.value) return;
      dayIn.value = getDayFromDateISO(dateIn.value, cycle);
      syncPreview();
    };
    document.querySelectorAll("[data-qd-shift]").forEach((btn) => {
      btn.onclick = () => {
        dayIn.value = Math.min(90, Math.max(1, (Number(dayIn.value) || task.day) + Number(btn.dataset.qdShift)));
        syncPreview();
      };
    });
    document.getElementById("qdTodayBtn").onclick = () => {
      dayIn.value = getCurrentCycleDay(cycle);
      syncPreview();
    };
    document.getElementById("modalCancelBtn").onclick = closeModal;
    syncPreview();

    document.getElementById("quickDateForm").onsubmit = (e) => {
      e.preventDefault();
      const targetDay = Math.max(1, Math.min(90, Number(dayIn.value) || task.day));
      const snap = { task, oldDay: task.day, oldOriginal: task.originalDay, oldCount: task.rescheduleCount || 0 };
      if (moveTaskToDay(task, targetDay)) {
        closeModal();
        applyRescheduleBatch([snap], `Đã dời ${task.id} → D${String(targetDay).padStart(2, "0")} (${formatDateVN(getDateForDay(targetDay, cycle))})`);
      } else {
        closeModal();
      }
    };
  }

  // ---------- Bulk & Cascade Day Rescheduler ----------
  function openBulkRescheduleModal(preselectedDays = []) {
    const cycle = getActiveCycle();
    const maxDay = Math.max(30, ...cycle.tasks.map((t) => Number(t.day) || 1));
    const selectedSet = new Set(preselectedDays.map(Number));
    let mode = "selected"; // selected | cascade
    let destMode = "shift"; // shift | exact

    const overdueDays = [...new Set(cycle.tasks.filter((t) => getOverdueDays(t, cycle) > 0).map((t) => t.day))].sort((a, b) => a - b);
    const defaultFromDay = preselectedDays.length ? Math.min(...preselectedDays) : getCurrentCycleDay(cycle);
    const defaultExactISO = toDateISO(getDateForDay(Math.min(60, defaultFromDay + 2), cycle));

    function renderDayChips() {
      const chips = [];
      for (let d = 1; d <= maxDay; d++) {
        const dt = getDateForDay(d, cycle);
        const undoneCount = cycle.tasks.filter((t) => t.day === d && t.status !== "done").length;
        const totalCount = cycle.tasks.filter((t) => t.day === d).length;
        chips.push(`
          <button type="button" class="day-select-chip ${selectedSet.has(d) ? "selected" : ""} ${totalCount === 0 ? "empty" : ""}" data-rs-day="${d}">
            <span class="day-chip-title">D${String(d).padStart(2, "0")}</span>
            <span class="day-chip-sub">${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")} · ${undoneCount} việc</span>
          </button>
        `);
      }
      return chips.join("");
    }

    openModal("Dời ngày / Lùi lịch hàng loạt", `
      <form id="bulkRescheduleForm" style="display:flex;flex-direction:column;gap:13px">
        <div class="subtabs" style="margin:0;align-self:flex-start">
          <button type="button" class="subtab active" data-rs-mode="selected">Chọn từng ngày cụ thể</button>
          <button type="button" class="subtab" data-rs-mode="cascade">Dời dây chuyền (từ ngày X trở đi)</button>
        </div>

        <div id="rsSelectedPanel">
          <div class="field-label-row" style="margin-bottom:6px">
            <span class="field-label">Chọn 1 hoặc nhiều ngày cần dời (VD: D01, D02 hoặc D21, D22)</span>
            <div style="display:flex;gap:6px">
              ${overdueDays.length ? `<button type="button" class="mini-btn" id="rsPickOverdueBtn">Chọn ngày trễ (${overdueDays.length})</button>` : ""}
              <button type="button" class="mini-btn" id="rsClearDaysBtn">Xóa chọn</button>
            </div>
          </div>
          <div id="rsDaysGrid" class="reschedule-days-grid">${renderDayChips()}</div>
        </div>

        <div id="rsCascadePanel" hidden>
          <div class="field-grid-2">
            <div class="field-group">
              <label class="field-label">Bắt đầu dời từ ngày nào?</label>
              <input id="rsFromDay" type="number" min="1" max="${maxDay}" class="input-control" value="${defaultFromDay}" />
            </div>
            <div class="field-group">
              <label class="field-label">Tương ứng ngày lịch</label>
              <input id="rsFromDate" type="date" class="input-control" value="${toDateISO(getDateForDay(defaultFromDay, cycle))}" />
            </div>
          </div>
          <div class="muted-text" style="margin-top:6px">
            Tất cả công việc phù hợp từ ngày này trở về sau sẽ được giữ nguyên khoảng cách và tịnh tiến cùng số ngày.
          </div>
        </div>

        <div class="field-grid-2">
          <div class="field-group">
            <label class="field-label">Phạm vi phương diện</label>
            <select id="rsPillarScope" class="input-control">
              <option value="all">Tất cả 4 phương diện</option>
              ${window.FINANCEGM_PILLARS.map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">Phạm vi Output trọng tâm</label>
            <select id="rsDelivScope" class="input-control">
              <option value="all">Tất cả Output</option>
              ${window.FINANCEGM_DELIVERABLES.map((d) => `<option value="${d.id}">${escapeHtml(d.label)}</option>`).join("")}
            </select>
          </div>
        </div>

        <label class="template-option" style="padding:9px 12px">
          <input type="checkbox" id="rsOnlyUndone" checked />
          <div>
            <strong>Chỉ dời các việc CHƯA hoàn thành</strong>
            <span>Giữ nguyên ngày của những công việc đã đánh dấu Hoàn thành.</span>
          </div>
        </label>

        <div id="rsDestBlock" class="field-group">
          <div class="field-label-row">
            <span class="field-label">Cách dời lịch</span>
            <div class="quick-shift-row" id="rsDestModeRow">
              <button type="button" class="mini-btn active" data-rs-dest="shift">Lùi thêm +N ngày</button>
              <button type="button" class="mini-btn" data-rs-dest="exact">Gom về 1 ngày đích</button>
            </div>
          </div>
          <div id="rsShiftBox">
            <div class="quick-shift-row" style="margin-top:6px">
              <button type="button" class="mini-btn" data-rs-delta="1">+1 ngày</button>
              <button type="button" class="mini-btn active" data-rs-delta="2">+2 ngày</button>
              <button type="button" class="mini-btn" data-rs-delta="3">+3 ngày</button>
              <button type="button" class="mini-btn" data-rs-delta="5">+5 ngày</button>
              <button type="button" class="mini-btn" data-rs-delta="7">+1 tuần</button>
              <input id="rsDeltaInput" type="number" min="-15" max="30" value="2" class="input-control" style="width:90px" />
              <span class="muted-text">ngày</span>
            </div>
          </div>
          <div id="rsExactBox" hidden style="margin-top:6px">
            <div class="field-grid-2">
              <div class="field-group">
                <label class="field-label">Gom về ngày lịch</label>
                <input id="rsExactDate" type="date" class="input-control" value="${defaultExactISO}" />
              </div>
              <div class="field-group">
                <label class="field-label">Hoặc ngày chu kỳ</label>
                <input id="rsExactDay" type="number" min="1" max="90" class="input-control" value="${getDayFromDateISO(defaultExactISO, cycle)}" />
              </div>
            </div>
          </div>
        </div>

        <div id="rsPreview" class="reschedule-preview"></div>

        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button>
          <button type="submit" id="rsSubmitBtn" class="btn-primary">Áp dụng dời lịch</button>
        </div>
      </form>
    `, { wide: true });

    const onlyUndoneEl = document.getElementById("rsOnlyUndone");
    const pillarScopeEl = document.getElementById("rsPillarScope");
    const delivScopeEl = document.getElementById("rsDelivScope");
    const fromDayEl = document.getElementById("rsFromDay");
    const fromDateEl = document.getElementById("rsFromDate");
    const deltaEl = document.getElementById("rsDeltaInput");
    const exactDateEl = document.getElementById("rsExactDate");
    const exactDayEl = document.getElementById("rsExactDay");
    const previewEl = document.getElementById("rsPreview");
    const submitBtn = document.getElementById("rsSubmitBtn");

    function computeAffected() {
      const onlyUndone = onlyUndoneEl.checked;
      const pScope = pillarScopeEl.value;
      const dScope = delivScopeEl.value;
      const fromDay = Math.max(1, Number(fromDayEl.value) || 1);
      const delta = Number(deltaEl.value) || 0;
      const exactDay = Math.max(1, Math.min(90, Number(exactDayEl.value) || 1));

      return cycle.tasks.filter((t) => {
        if (onlyUndone && t.status === "done") return false;
        if (pScope !== "all" && t.pillar !== pScope) return false;
        if (dScope !== "all" && t.deliverable !== dScope) return false;
        if (mode === "selected") return selectedSet.has(Number(t.day));
        return Number(t.day) >= fromDay;
      }).map((t) => {
        const targetDay = (mode === "selected" && destMode === "exact")
          ? exactDay
          : Math.max(1, Math.min(90, Number(t.day) + delta));
        return { task: t, oldDay: t.day, targetDay };
      }).filter((x) => x.targetDay !== x.oldDay);
    }

    function refreshPreview() {
      const list = computeAffected();
      const willExtend = list.some((x) => x.targetDay > 30);
      previewEl.classList.toggle("warn", willExtend);

      if (mode === "selected" && selectedSet.size === 0) {
        previewEl.innerHTML = "Hãy chọn ít nhất 1 ngày (ví dụ D01, D02 hoặc D21, D22) để xem trước lịch mới.";
        submitBtn.disabled = true;
        return;
      }
      if (!list.length) {
        previewEl.innerHTML = "Không có công việc nào bị thay đổi với bộ lọc hiện tại.";
        submitBtn.disabled = true;
        return;
      }
      submitBtn.disabled = false;
      const sample = list.slice(0, 3).map((x) =>
        `<strong>${x.task.id}</strong> (D${String(x.oldDay).padStart(2, "0")} → D${String(x.targetDay).padStart(2, "0")} · ${formatDateVN(getDateForDay(x.targetDay, cycle))})`
      ).join(", ");
      const more = list.length > 3 ? ` và ${list.length - 3} việc khác` : "";
      const extNote = willExtend
        ? `<br/><span style="font-weight:600">Lưu ý:</span> Có công việc vượt quá Ngày 30 — hệ thống sẽ gắn nhãn <em>Gia hạn</em> để bạn dễ theo dõi (hoặc dùng nút <em>Lên kế hoạch 30 ngày tiếp</em>).`
        : "";
      previewEl.innerHTML = `Sẽ dời <strong>${list.length} công việc</strong>: ${sample}${more}.${extNote}`;
    }

    function bindChipEvents() {
      document.querySelectorAll("[data-rs-day]").forEach((btn) => {
        btn.onclick = () => {
          const d = Number(btn.dataset.rsDay);
          if (selectedSet.has(d)) selectedSet.delete(d);
          else selectedSet.add(d);
          btn.classList.toggle("selected", selectedSet.has(d));
          refreshPreview();
        };
      });
    }
    bindChipEvents();

    // Mode tabs
    document.querySelectorAll("[data-rs-mode]").forEach((btn) => {
      btn.onclick = () => {
        mode = btn.dataset.rsMode;
        document.querySelectorAll("[data-rs-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("rsSelectedPanel").hidden = mode !== "selected";
        document.getElementById("rsCascadePanel").hidden = mode !== "cascade";
        document.getElementById("rsDestModeRow").hidden = mode !== "selected";
        if (mode === "cascade") {
          destMode = "shift";
          document.getElementById("rsShiftBox").hidden = false;
          document.getElementById("rsExactBox").hidden = true;
        }
        refreshPreview();
      };
    });

    // Dest mode buttons
    document.querySelectorAll("[data-rs-dest]").forEach((btn) => {
      btn.onclick = () => {
        destMode = btn.dataset.rsDest;
        document.querySelectorAll("[data-rs-dest]").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("rsShiftBox").hidden = destMode !== "shift";
        document.getElementById("rsExactBox").hidden = destMode !== "exact";
        refreshPreview();
      };
    });

    document.querySelectorAll("[data-rs-delta]").forEach((btn) => {
      btn.onclick = () => {
        deltaEl.value = btn.dataset.rsDelta;
        document.querySelectorAll("[data-rs-delta]").forEach((b) => b.classList.toggle("active", b === btn));
        refreshPreview();
      };
    });
    deltaEl.oninput = () => {
      document.querySelectorAll("[data-rs-delta]").forEach((b) => b.classList.toggle("active", b.dataset.rsDelta === deltaEl.value));
      refreshPreview();
    };

    fromDayEl.oninput = () => {
      const d = Math.max(1, Math.min(90, Number(fromDayEl.value) || 1));
      fromDateEl.value = toDateISO(getDateForDay(d, cycle));
      refreshPreview();
    };
    fromDateEl.onchange = () => {
      if (!fromDateEl.value) return;
      fromDayEl.value = getDayFromDateISO(fromDateEl.value, cycle);
      refreshPreview();
    };
    exactDayEl.oninput = () => {
      const d = Math.max(1, Math.min(90, Number(exactDayEl.value) || 1));
      exactDateEl.value = toDateISO(getDateForDay(d, cycle));
      refreshPreview();
    };
    exactDateEl.onchange = () => {
      if (!exactDateEl.value) return;
      exactDayEl.value = getDayFromDateISO(exactDateEl.value, cycle);
      refreshPreview();
    };

    const pickOverdueBtn = document.getElementById("rsPickOverdueBtn");
    if (pickOverdueBtn) {
      pickOverdueBtn.onclick = () => {
        overdueDays.forEach((d) => selectedSet.add(d));
        document.getElementById("rsDaysGrid").innerHTML = renderDayChips();
        bindChipEvents();
        refreshPreview();
      };
    }
    document.getElementById("rsClearDaysBtn").onclick = () => {
      selectedSet.clear();
      document.getElementById("rsDaysGrid").innerHTML = renderDayChips();
      bindChipEvents();
      refreshPreview();
    };

    onlyUndoneEl.onchange = refreshPreview;
    pillarScopeEl.onchange = refreshPreview;
    delivScopeEl.onchange = refreshPreview;
    document.getElementById("modalCancelBtn").onclick = closeModal;
    refreshPreview();

    document.getElementById("bulkRescheduleForm").onsubmit = (e) => {
      e.preventDefault();
      const affected = computeAffected();
      if (!affected.length) return;
      const changes = [];
      affected.forEach((item) => {
        const snap = { task: item.task, oldDay: item.task.day, oldOriginal: item.task.originalDay, oldCount: item.task.rescheduleCount || 0 };
        if (moveTaskToDay(item.task, item.targetDay)) changes.push(snap);
      });
      closeModal();
      applyRescheduleBatch(changes, `Đã dời ${changes.length} công việc sang lịch mới`);
    };
  }

  function openNewCycleModal() {
    const curCycle = getActiveCycle();
    const nextNum = state.cycles.length + 1;
    const defaultStartISO = toDateISO(addDays(parseDateISO(curCycle.startDate), 30));
    const unfinished = curCycle.tasks.filter((t) => t.status !== "done");

    openModal("Lên kế hoạch 30 ngày tiếp theo", `
      <form id="newCycleForm" style="display:flex;flex-direction:column;gap:12px">
        <div class="field-grid-2">
          <div class="field-group">
            <label class="field-label">Tên chu kỳ mới *</label>
            <input name="name" required class="input-control" value="Chu kỳ ${nextNum} · Vận hành & Tăng trưởng" />
          </div>
          <div class="field-group">
            <label class="field-label">Ngày bắt đầu (30 ngày)</label>
            <input name="startDate" type="date" required class="input-control" value="${defaultStartISO}" />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Mục tiêu North Star của chu kỳ mới *</label>
          <input name="northStarTitle" required class="input-control" value="Vận hành tốt Cohort 1 & tuyển sinh Cohort 2 (15 học viên)" />
        </div>
        <div class="field-grid-2">
          <div class="field-group">
            <label class="field-label">Mục tiêu học viên trả phí</label>
            <input name="targetStudents" type="number" min="1" class="input-control" value="15" />
          </div>
          <div class="field-group">
            <label class="field-label">Mục tiêu doanh thu gộp (₫)</label>
            <input name="targetRevenue" type="number" min="0" step="1000000" class="input-control" value="60000000" />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Khởi tạo danh sách công việc bằng:</label>
          <label class="template-option">
            <input type="radio" name="template" value="growth" checked />
            <div>
              <strong>Mẫu đề xuất: Vận hành Cohort 1, Workshop đợt 2 &amp; Cohort 2 (25 việc)</strong>
              <span>Hoàn thiện Module 2–4, tối ưu E-learning &amp; LP từ feedback thật, chạy Workshop đợt 2 và chuỗi Video Marketing mới.</span>
            </div>
          </label>
          <label class="template-option">
            <input type="radio" name="template" value="clone" />
            <div>
              <strong>Nhân bản kế hoạch 30 ngày của chu kỳ hiện tại (${curCycle.tasks.length} việc)</strong>
              <span>Giữ nguyên cấu trúc 4 phương diện &amp; 4 output, đặt lại toàn bộ trạng thái về "Chưa làm".</span>
            </div>
          </label>
          <label class="template-option">
            <input type="radio" name="template" value="blank" />
            <div>
              <strong>Bắt đầu từ kế hoạch trống</strong>
              <span>Tự thêm từng công việc theo ưu tiên mới của bạn.</span>
            </div>
          </label>
        </div>
        ${unfinished.length > 0 ? `
          <label class="template-option" style="border-style:dashed;background:var(--navy-soft)">
            <input type="checkbox" name="carryOver" checked />
            <div>
              <strong>Chuyển ${unfinished.length} việc chưa hoàn thành từ ${escapeHtml(curCycle.name)}</strong>
              <span>Tự động đưa sang Tuần 1 (Ngày 1–7) của chu kỳ mới để không bị rơi rớt đầu việc.</span>
            </div>
          </label>
        ` : ""}
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button>
          <button type="submit" class="btn-primary">${ICONS.plus} Tạo chu kỳ 30 ngày mới</button>
        </div>
      </form>
    `);

    document.getElementById("modalCancelBtn").onclick = closeModal;
    document.getElementById("newCycleForm").onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const template = fd.get("template");
      const carryOver = fd.get("carryOver") === "on";
      const targetStudents = Math.max(1, Number(fd.get("targetStudents")) || 15);
      const targetRevenue = Math.max(0, Number(fd.get("targetRevenue")) || 60000000);

      let newTasks = [];
      let counter = 1;
      const makeId = () => `T${String(counter++).padStart(2, "0")}`;

      if (template === "growth") {
        newTasks = window.FINANCEGM_NEXT_CYCLE_TEMPLATE.map((t) => ({
          id: makeId(),
          day: t.day,
          pillar: t.pillar,
          priority: t.priority,
          minutes: t.minutes,
          status: "todo",
          deliverable: t.deliverable || "",
          title: t.title,
          dod: t.dod || "",
          subtasks: [],
          evidence: "",
          notes: ""
        }));
      } else if (template === "clone") {
        newTasks = curCycle.tasks.map((t) => ({
          ...clone(t),
          id: makeId(),
          status: "todo",
          evidence: "",
          subtasks: normalizeSubtasks(t.subtasks).map((s) => ({ ...s, done: false }))
        }));
      }

      if (carryOver && template !== "clone") {
        const carryItems = curCycle.tasks.filter((t) => t.status !== "done");
        carryItems.forEach((t, idx) => {
          newTasks.push({
            ...clone(t),
            id: makeId(),
            day: (idx % 7) + 1,
            status: t.status === "blocked" ? "blocked" : "todo",
            notes: t.notes ? `${t.notes}\n[Chuyển từ ${curCycle.name}]` : `[Chuyển từ ${curCycle.name}]`
          });
        });
      }

      const newKpis = clone(window.FINANCEGM_DEFAULT_KPIS).map((k) => {
        if (k.id === "paid_students") return { ...k, target: targetStudents, actual: 0 };
        if (k.id === "revenue") return { ...k, target: targetRevenue, actual: 0 };
        return { ...k, actual: 0 };
      });

      const newCycle = {
        id: `cycle-${Date.now()}`,
        name: fd.get("name").trim(),
        northStarTitle: fd.get("northStarTitle").trim(),
        northStarDesc: `Chu kỳ 30 ngày tiếp nối ${curCycle.name}. Dựa trên dữ liệu thật, giữ những kênh tạo lead tốt nhất và tối ưu 4 phương diện.`,
        startDate: fd.get("startDate"),
        tasks: newTasks,
        kpis: newKpis,
        content: template === "clone" ? curCycle.content.map((c) => ({ ...clone(c), status: "Backlog" })) : []
      };

      state.cycles.push(newCycle);
      state.activeCycleId = newCycle.id;
      ui.dashboardFocusDay = 1;
      ui.view = "dashboard";
      ui.pillarFilter = "all";
      ui.deliverableFilter = "all";
      ui.phaseFilter = "all";
      closeTaskDrawer();
      saveState("Đã tạo chu kỳ 30 ngày mới");
      closeModal();
      render();
      showToast(`Đã khởi tạo ${newCycle.name} (${newTasks.length} công việc)!`);
    };
  }

  function openAddTaskModal(defaultPillar, defaultDay) {
    const cycle = getActiveCycle();
    const pillar = defaultPillar || (ui.view.startsWith("pillar-") ? ui.view.replace("pillar-", "") : "production");
    const day = Number(defaultDay) || (ui.view === "dashboard" ? ui.dashboardFocusDay : getCurrentCycleDay(cycle));
    const defaultDeliv = ui.deliverableFilter !== "all" ? ui.deliverableFilter : "";

    openModal("Thêm công việc mới", `
      <form id="addTaskForm" style="display:flex;flex-direction:column;gap:12px">
        <div class="field-group">
          <label class="field-label">Tên công việc *</label>
          <input name="title" class="input-control" required placeholder="VD: Thiết kế slide Workshop phần case study..." />
        </div>
        <div class="field-grid-2">
          <div class="field-group">
            <label class="field-label">Phương diện</label>
            <select name="pillar" class="input-control">
              ${window.FINANCEGM_PILLARS.map((p) => `<option value="${p.id}" ${p.id === pillar ? "selected" : ""}>${escapeHtml(p.name)}</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">Gắn Output trọng tâm</label>
            <select name="deliverable" class="input-control">
              <option value="">— Không gắn —</option>
              ${window.FINANCEGM_DELIVERABLES.map((d) => `<option value="${d.id}" ${d.id === defaultDeliv ? "selected" : ""}>${escapeHtml(d.label)}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="field-grid-3">
          <div class="field-group">
            <label class="field-label">Ngày (1–30)</label>
            <input name="day" type="number" min="1" max="30" value="${day}" class="input-control" />
          </div>
          <div class="field-group">
            <label class="field-label">Ưu tiên</label>
            <select name="priority" class="input-control">
              <option value="P0">P0 — Quan trọng</option>
              <option value="P1" selected>P1 — Nên làm</option>
              <option value="P2">P2 — Mở rộng</option>
            </select>
          </div>
          <div class="field-group">
            <label class="field-label">Phút</label>
            <input name="minutes" type="number" min="5" step="5" value="35" class="input-control" />
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Tiêu chí hoàn thành (DoD)</label>
          <textarea name="dod" rows="2" class="input-control" placeholder="Kết quả cụ thể cần bàn giao..."></textarea>
        </div>
        <div class="field-group">
          <label class="field-label">Ghi chú</label>
          <textarea name="notes" rows="2" class="input-control"></textarea>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button>
          <button type="submit" class="btn-primary">Tạo công việc</button>
        </div>
      </form>
    `);

    document.getElementById("modalCancelBtn").onclick = closeModal;
    document.getElementById("addTaskForm").onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const newTask = {
        id: nextId("T", cycle.tasks),
        title: fd.get("title").trim(),
        pillar: fd.get("pillar"),
        deliverable: fd.get("deliverable"),
        priority: fd.get("priority"),
        day: Math.min(30, Math.max(1, Number(fd.get("day")) || 1)),
        minutes: Math.max(5, Number(fd.get("minutes")) || 30),
        status: "todo",
        dod: fd.get("dod").trim(),
        subtasks: [],
        evidence: "",
        notes: fd.get("notes").trim()
      };
      cycle.tasks.push(newTask);
      saveState();
      closeModal();
      render();
      showToast(`Đã thêm ${newTask.id} vào ${getPillar(newTask.pillar).shortName}`);
    };
  }

  function openAddLeadModal() {
    openModal("Thêm Lead khách hàng", `
      <form id="addLeadForm" style="display:flex;flex-direction:column;gap:12px">
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Họ tên *</label><input name="name" required class="input-control" placeholder="Tên học viên tiềm năng" /></div>
          <div class="field-group"><label class="field-label">Liên hệ</label><input name="contact" class="input-control" placeholder="Zalo / Email / Link FB" /></div>
        </div>
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Nguồn Lead</label><input name="source" class="input-control" placeholder="Video MKT / LP / Workshop / Referral..." /></div>
          <div class="field-group"><label class="field-label">Giai đoạn</label><select name="stage" class="input-control">${LEAD_STAGES.map((st) => `<option value="${escapeHtml(st)}">${escapeHtml(st)}</option>`).join("")}</select></div>
        </div>
        <div class="field-group"><label class="field-label">Kỳ thi &amp; Nhu cầu</label><input name="need" class="input-control" placeholder="VD: Thi SBR tháng 3/2027, yếu phần hợp nhất BCTC..." /></div>
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Ngày hẹn follow-up</label><input name="nextFollowUp" type="date" class="input-control" /></div>
          <div class="field-group"><label class="field-label">Số tiền dự kiến / thực thu (₫)</label><input name="amount" type="number" min="0" step="100000" value="4000000" class="input-control" /></div>
        </div>
        <div class="modal-footer"><button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button><button type="submit" class="btn-primary">Lưu Lead</button></div>
      </form>
    `);
    document.getElementById("modalCancelBtn").onclick = closeModal;
    document.getElementById("addLeadForm").onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.leads.unshift({
        id: nextId("L", state.leads),
        date: formatDateVN(new Date()),
        name: fd.get("name").trim(),
        contact: fd.get("contact").trim(),
        source: fd.get("source").trim(),
        need: fd.get("need").trim(),
        stage: fd.get("stage"),
        nextFollowUp: fd.get("nextFollowUp") ? formatDateVN(parseDateISO(fd.get("nextFollowUp"))) : "",
        amount: Number(fd.get("amount")) || 0
      });
      saveState();
      closeModal();
      render();
      showToast("Đã thêm Lead mới vào CRM");
    };
  }

  function openAddObjectionModal() {
    openModal("Ghi nhận Objection (Lời từ chối)", `
      <form id="addObjForm" style="display:flex;flex-direction:column;gap:12px">
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Phân khúc</label><input name="segment" class="input-control" placeholder="Người đi làm Big 4 / Sinh viên..." /></div>
          <div class="field-group"><label class="field-label">Phản ứng giá</label><input name="priceReaction" class="input-control" placeholder="Hợp lý / Cao / Cần trả góp..." /></div>
        </div>
        <div class="field-group"><label class="field-label">Nỗi đau chính</label><input name="pain" class="input-control" /></div>
        <div class="field-group"><label class="field-label">Lời từ chối / băn khoăn *</label><textarea name="objection" required rows="2" class="input-control"></textarea></div>
        <div class="field-group"><label class="field-label">Hành động tiếp theo</label><input name="nextAction" class="input-control" /></div>
        <div class="modal-footer"><button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button><button type="submit" class="btn-primary">Lưu Objection</button></div>
      </form>
    `);
    document.getElementById("modalCancelBtn").onclick = closeModal;
    document.getElementById("addObjForm").onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      state.objections.unshift({
        id: nextId("OB", state.objections),
        date: formatDateVN(new Date()),
        segment: fd.get("segment").trim(),
        pain: fd.get("pain").trim(),
        objection: fd.get("objection").trim(),
        priceReaction: fd.get("priceReaction").trim(),
        nextAction: fd.get("nextAction").trim()
      });
      saveState();
      closeModal();
      render();
      showToast("Đã ghi nhận Objection");
    };
  }

  function openAddContentModal() {
    const cycle = getActiveCycle();
    openModal("Thêm ý tưởng nội dung", `
      <form id="addContentForm" style="display:flex;flex-direction:column;gap:12px">
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Định dạng</label><select name="format" class="input-control"><option value="Video">Video ngắn</option><option value="Post">Bài viết chuyên môn</option></select></div>
          <div class="field-group"><label class="field-label">Ngày dự kiến (1–30)</label><input name="dayOffset" type="number" min="1" max="30" value="${getCurrentCycleDay(cycle)}" class="input-control" /></div>
        </div>
        <div class="field-group"><label class="field-label">Tiêu đề / Chủ đề *</label><input name="title" required class="input-control" /></div>
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Nhóm chủ đề</label><input name="theme" class="input-control" placeholder="Mời Workshop / Highlight / IFRS..." /></div>
          <div class="field-group"><label class="field-label">Kênh</label><input name="channel" class="input-control" value="TikTok / Reels / Shorts" /></div>
        </div>
        <div class="field-grid-2">
          <div class="field-group"><label class="field-label">Mục tiêu phễu</label><input name="objective" class="input-control" value="Đăng ký Workshop" /></div>
          <div class="field-group"><label class="field-label">CTA</label><input name="cta" class="input-control" placeholder="Link Landing Page / Workshop" /></div>
        </div>
        <div class="modal-footer"><button type="button" class="btn-secondary" id="modalCancelBtn">Hủy</button><button type="submit" class="btn-primary">Lưu ý tưởng</button></div>
      </form>
    `);
    document.getElementById("modalCancelBtn").onclick = closeModal;
    document.getElementById("addContentForm").onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      cycle.content.push({
        id: nextId("C", cycle.content),
        format: fd.get("format"),
        dayOffset: Math.min(30, Math.max(1, Number(fd.get("dayOffset")) || 1)),
        title: fd.get("title").trim(),
        theme: fd.get("theme").trim() || "ACCA / SBR",
        channel: fd.get("channel").trim() || "TikTok / Reels / Shorts",
        objective: fd.get("objective").trim() || "Tin tưởng",
        cta: fd.get("cta").trim(),
        status: "Backlog"
      });
      saveState();
      closeModal();
      render();
      showToast("Đã thêm vào Kho nội dung");
    };
  }

  function openDataModal() {
    const cycle = getActiveCycle();
    openModal("Sao lưu & quản lý dữ liệu", `
      <div class="data-action-card">
        <div><strong>Xuất bản sao lưu JSON (Tất cả chu kỳ)</strong><span>Lưu toàn bộ ${state.cycles.length} chu kỳ, KPI, Lead, Objection &amp; Content Bank.</span></div>
        <button class="btn-primary" id="exportJsonBtn">Xuất JSON</button>
      </div>
      <div class="data-action-card">
        <div><strong>Xuất CSV của ${escapeHtml(cycle.name)}</strong><span>Mở trực tiếp bằng Microsoft Excel / Google Sheets (UTF-8 tiếng Việt).</span></div>
        <button class="btn-secondary" id="exportCsvBtn">Xuất CSV</button>
      </div>
      <div class="data-action-card">
        <div><strong>Khôi phục từ file JSON</strong><span>Hỗ trợ cả bản sao lưu v1 và v2.</span></div>
        <button class="btn-secondary" id="triggerImportBtn">Nhập JSON</button>
      </div>
      <div class="data-action-card">
        <div><strong>Đặt lại mặc định (Reset)</strong><span>Khôi phục kế hoạch gốc Chu kỳ 1 (Landing Page, Video MKT, Workshop, E-learning).</span></div>
        <button class="btn-danger" id="resetDataBtn">Đặt lại</button>
      </div>
    `);

    document.getElementById("exportJsonBtn").onclick = () => {
      downloadBlob(new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" }), `FinanceGM_MultiCycle_Backup_${cycle.startDate}.json`);
      showToast("Đã xuất file sao lưu JSON");
    };

    document.getElementById("exportCsvBtn").onclick = () => {
      const headers = ["ID", "Chu kỳ", "Ngày", "Lịch", "Tuần", "Phương diện", "Output", "Ưu tiên", "Trạng thái", "Phút", "Tên công việc", "DoD", "Bằng chứng", "Ghi chú"];
      const csvCell = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
      const rows = cycle.tasks.slice().sort((a, b) => a.day - b.day).map((t) => [
        t.id, cycle.name, `D${String(t.day).padStart(2, "0")}`, formatDateVN(getDateForDay(t.day)),
        getPhaseForDay(t.day).shortName, getPillar(t.pillar).name,
        t.deliverable && getDeliverable(t.deliverable) ? getDeliverable(t.deliverable).label : "",
        t.priority, STATUS_META[t.status].label, t.minutes || 30, t.title, t.dod || "", t.evidence || "", t.notes || ""
      ].map(csvCell).join(","));
      downloadBlob(new Blob(["\uFEFF" + [headers.map(csvCell).join(","), ...rows].join("\r\n")], { type: "text/csv;charset=utf-8" }), `FinanceGM_${cycle.id}_${cycle.startDate}.csv`);
      showToast("Đã xuất file CSV cho Excel");
    };

    document.getElementById("triggerImportBtn").onclick = () => document.getElementById("importJsonInput").click();
    document.getElementById("resetDataBtn").onclick = () => {
      if (confirm("Bạn có chắc muốn đặt lại toàn bộ về kế hoạch gốc? Hãy xuất JSON trước nếu muốn giữ tiến độ.")) {
        state = createDefaultState();
        ui.view = "dashboard";
        ui.dashboardFocusDay = getCurrentCycleDay();
        closeTaskDrawer();
        saveState("Đã khôi phục mặc định");
        closeModal();
        render();
        showToast("Đã đặt lại kế hoạch gốc v2");
      }
    };
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---------- Dynamic Events ----------
  function bindDynamicEvents() {
    const cycle = getActiveCycle();

    document.querySelectorAll("[data-action='toggle-check']").forEach((btn) => {
      btn.onclick = (e) => { e.stopPropagation(); toggleTaskDone(btn.dataset.id); };
    });
    document.querySelectorAll("[data-action='cycle-status']").forEach((btn) => {
      btn.onclick = (e) => { e.stopPropagation(); cycleTaskStatus(btn.dataset.id); };
    });
    document.querySelectorAll("[data-action='open-task']").forEach((el) => {
      el.onclick = () => openTaskDrawer(el.dataset.id);
    });
    document.querySelectorAll("[data-action='quick-date']").forEach((btn) => {
      btn.onclick = (e) => { e.stopPropagation(); openQuickDateModal(btn.dataset.id); };
    });
    document.querySelectorAll("[data-reschedule-day]").forEach((btn) => {
      btn.onclick = () => openBulkRescheduleModal([Number(btn.dataset.rescheduleDay)]);
    });
    const moveOverdueTodayBtn = document.getElementById("moveOverdueTodayBtn");
    if (moveOverdueTodayBtn) {
      moveOverdueTodayBtn.onclick = () => {
        const todayDay = getCurrentCycleDay(cycle);
        const changes = [];
        cycle.tasks.filter((t) => getOverdueDays(t, cycle) > 0).forEach((t) => {
          const snap = { task: t, oldDay: t.day, oldOriginal: t.originalDay, oldCount: t.rescheduleCount || 0 };
          if (moveTaskToDay(t, todayDay)) changes.push(snap);
        });
        applyRescheduleBatch(changes, `Đã dời ${changes.length} việc quá hạn về hôm nay (D${String(todayDay).padStart(2, "0")})`);
      };
    }
    const openOverdueRescheduleBtn = document.getElementById("openOverdueRescheduleBtn");
    if (openOverdueRescheduleBtn) {
      openOverdueRescheduleBtn.onclick = () => {
        const oDays = [...new Set(cycle.tasks.filter((t) => getOverdueDays(t, cycle) > 0).map((t) => t.day))];
        openBulkRescheduleModal(oDays);
      };
    }

    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.onclick = () => { ui.view = el.dataset.nav; ui.phaseFilter = "all"; ui.deliverableFilter = "all"; render(); };
    });
    document.querySelectorAll("[data-jump-phase]").forEach((el) => {
      el.onclick = () => { ui.view = "all-tasks"; ui.pillarFilter = "all"; ui.deliverableFilter = "all"; ui.phaseFilter = el.dataset.jumpPhase; render(); };
    });
    document.querySelectorAll("[data-jump-deliverable]").forEach((el) => {
      el.onclick = () => { ui.view = "all-tasks"; ui.pillarFilter = "all"; ui.phaseFilter = "all"; ui.deliverableFilter = el.dataset.jumpDeliverable; ui.layoutMode = "by-day"; render(); };
    });

    document.querySelectorAll("[data-shift-day]").forEach((btn) => {
      btn.onclick = () => { ui.dashboardFocusDay = Math.min(90, Math.max(1, ui.dashboardFocusDay + Number(btn.dataset.shiftDay))); render(); };
    });
    document.querySelectorAll("[data-set-day]").forEach((btn) => {
      btn.onclick = () => { ui.dashboardFocusDay = Number(btn.dataset.setDay); render(); };
    });

    const dashNewCycleBtn = document.getElementById("dashNewCycleBtn");
    if (dashNewCycleBtn) dashNewCycleBtn.onclick = openNewCycleModal;

    document.querySelectorAll("[data-quick-add-day], [data-quick-add-pillar]").forEach((btn) => {
      btn.onclick = () => openAddTaskModal(btn.dataset.quickAddPillar || null, btn.dataset.quickAddDay || null);
    });

    document.querySelectorAll("[data-pillar-filter]").forEach((btn) => {
      btn.onclick = () => { ui.pillarFilter = btn.dataset.pillarFilter; render(); };
    });
    document.querySelectorAll("[data-phase-pill]").forEach((btn) => {
      btn.onclick = () => { ui.phaseFilter = btn.dataset.phasePill; render(); };
    });
    document.querySelectorAll("[data-layout-mode]").forEach((btn) => {
      btn.onclick = () => { ui.layoutMode = btn.dataset.layoutMode; render(); };
    });

    const delivSel = document.getElementById("deliverableFilterSelect");
    if (delivSel) delivSel.onchange = (e) => { ui.deliverableFilter = e.target.value; render(); };
    const phaseSel = document.getElementById("phaseFilterSelect");
    if (phaseSel) phaseSel.onchange = (e) => { ui.phaseFilter = e.target.value; render(); };
    const prioSel = document.getElementById("priorityFilterSelect");
    if (prioSel) prioSel.onchange = (e) => { ui.priorityFilter = e.target.value; render(); };
    const statusSel = document.getElementById("statusFilterSelect");
    if (statusSel) statusSel.onchange = (e) => { ui.statusFilter = e.target.value; render(); };

    const clearBtn = document.getElementById("clearFiltersBtn");
    if (clearBtn) {
      clearBtn.onclick = () => {
        ui.search = ""; document.getElementById("globalSearch").value = "";
        ui.pillarFilter = "all"; ui.deliverableFilter = "all"; ui.phaseFilter = "all"; ui.priorityFilter = "all"; ui.statusFilter = "all";
        render();
      };
    }

    // Kanban drag & drop
    document.querySelectorAll(".kanban-card").forEach((card) => {
      card.addEventListener("dragstart", () => { ui.draggingTaskId = card.dataset.taskId; card.classList.add("dragging"); });
      card.addEventListener("dragend", () => { ui.draggingTaskId = null; card.classList.remove("dragging"); });
    });
    document.querySelectorAll(".kanban-col").forEach((col) => {
      col.addEventListener("dragover", (e) => { e.preventDefault(); col.classList.add("drag-over"); });
      col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
      col.addEventListener("drop", (e) => {
        e.preventDefault();
        col.classList.remove("drag-over");
        if (!ui.draggingTaskId) return;
        const task = cycle.tasks.find((t) => t.id === ui.draggingTaskId);
        if (task && task.status !== col.dataset.kanbanStatus) {
          task.status = col.dataset.kanbanStatus;
          saveState();
          render();
          showToast(`Đã chuyển ${task.id} → ${STATUS_META[task.status].label}`);
        }
      });
    });

    // KPI inputs
    document.querySelectorAll("[data-kpi-id]").forEach((input) => {
      input.onchange = () => {
        const kpi = cycle.kpis.find((k) => k.id === input.dataset.kpiId);
        if (!kpi) return;
        kpi.actual = Math.max(0, Number(input.value) || 0);
        saveState();
        render();
      };
    });
    const syncKpiBtn = document.getElementById("syncKpiFromDataBtn");
    if (syncKpiBtn) {
      syncKpiBtn.onclick = () => {
        const setK = (id, val) => { const k = cycle.kpis.find((item) => item.id === id); if (k) k.actual = val; };
        setK("leads_captured", state.leads.length);
        setK("workshop_attendees", state.leads.filter((l) => l.stage === "Đăng ký Workshop").length);
        setK("qualified_leads", state.leads.filter((l) => ["Tiềm năng (Qualified)", "Đăng ký Workshop", "Tư vấn 1:1", "Đã đóng tiền"].includes(l.stage)).length);
        setK("consultations", state.leads.filter((l) => ["Tư vấn 1:1", "Đã đóng tiền"].includes(l.stage)).length);
        const paidLeads = state.leads.filter((l) => l.stage === "Đã đóng tiền");
        setK("paid_students", paidLeads.length);
        setK("revenue", paidLeads.reduce((s, l) => s + (Number(l.amount) || 0), 0));
        setK("short_videos", cycle.content.filter((c) => c.format === "Video" && c.status === "Đã đăng").length);
        setK("expert_posts", cycle.content.filter((c) => c.format === "Post" && c.status === "Đã đăng").length);
        saveState();
        render();
        showToast("Đã đồng bộ KPI từ CRM & Kho nội dung");
      };
    }

    // Leads & Objections
    document.querySelectorAll("[data-leads-tab]").forEach((btn) => { btn.onclick = () => { ui.leadsTab = btn.dataset.leadsTab; render(); }; });
    const addLeadBtn = document.getElementById("addLeadBtn") || document.getElementById("addLeadBtnEmpty");
    if (addLeadBtn) addLeadBtn.onclick = openAddLeadModal;
    const addObjBtn = document.getElementById("addObjectionBtn") || document.getElementById("addObjBtnEmpty");
    if (addObjBtn) addObjBtn.onclick = openAddObjectionModal;

    document.querySelectorAll("[data-lead-stage]").forEach((sel) => {
      sel.onchange = () => {
        const lead = state.leads.find((l) => l.id === sel.dataset.leadStage);
        if (lead) { lead.stage = sel.value; saveState(); showToast(`Cập nhật ${lead.name} → ${lead.stage}`); }
      };
    });
    document.querySelectorAll("[data-delete-lead]").forEach((btn) => {
      btn.onclick = () => {
        const idx = state.leads.findIndex((l) => l.id === btn.dataset.deleteLead);
        if (idx >= 0) {
          const removed = state.leads.splice(idx, 1)[0];
          saveState(); render();
          showToast(`Đã xóa ${removed.name}`, () => { state.leads.splice(idx, 0, removed); saveState(); render(); });
        }
      };
    });
    document.querySelectorAll("[data-delete-obj]").forEach((btn) => {
      btn.onclick = () => {
        const idx = state.objections.findIndex((o) => o.id === btn.dataset.deleteObj);
        if (idx >= 0) {
          const removed = state.objections.splice(idx, 1)[0];
          saveState(); render();
          showToast("Đã xóa objection", () => { state.objections.splice(idx, 0, removed); saveState(); render(); });
        }
      };
    });

    // Content Bank
    document.querySelectorAll("[data-cf]").forEach((btn) => { btn.onclick = () => { ui.contentFormatFilter = btn.dataset.cf; render(); }; });
    const cStatusFilter = document.getElementById("contentStatusFilterSelect");
    if (cStatusFilter) cStatusFilter.onchange = (e) => { ui.contentStatusFilter = e.target.value; render(); };
    const addContentBtn = document.getElementById("addContentBtn");
    if (addContentBtn) addContentBtn.onclick = openAddContentModal;

    document.querySelectorAll("[data-content-status]").forEach((sel) => {
      sel.onchange = () => {
        const item = cycle.content.find((c) => c.id === sel.dataset.contentStatus);
        if (item) { item.status = sel.value; saveState(); render(); }
      };
    });
    document.querySelectorAll("[data-delete-content]").forEach((btn) => {
      btn.onclick = () => {
        const idx = cycle.content.findIndex((c) => c.id === btn.dataset.deleteContent);
        if (idx >= 0) {
          const removed = cycle.content.splice(idx, 1)[0];
          saveState(); render();
          showToast("Đã xóa ý tưởng nội dung", () => { cycle.content.splice(idx, 0, removed); saveState(); render(); });
        }
      };
    });
  }

  // ---------- Init ----------
  function init() {
    // Ensure drawer and modal are closed on startup
    closeTaskDrawer();
    closeModal();

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.onclick = () => {
        ui.view = btn.dataset.view;
        ui.phaseFilter = "all";
        ui.deliverableFilter = "all";
        closeMobileSidebar();
        render();
      };
    });

    const sidebar = document.getElementById("sidebar");
    const sbBackdrop = document.getElementById("sidebarBackdrop");
    function closeMobileSidebar() { sidebar.classList.remove("open"); sbBackdrop.hidden = true; }
    document.getElementById("openSidebarBtn").onclick = () => { sidebar.classList.add("open"); sbBackdrop.hidden = false; };
    document.getElementById("closeSidebarBtn").onclick = closeMobileSidebar;
    sbBackdrop.onclick = closeMobileSidebar;

    // Cycle switcher controls
    document.getElementById("cycleSelect").onchange = (e) => {
      state.activeCycleId = e.target.value;
      ui.dashboardFocusDay = getCurrentCycleDay();
      ui.phaseFilter = "all";
      ui.deliverableFilter = "all";
      closeTaskDrawer();
      saveState();
      render();
      showToast(`Đang xem ${getActiveCycle().name}`);
    };
    document.getElementById("newCycleBtn").onclick = openNewCycleModal;
    document.getElementById("deleteCycleBtn").onclick = () => {
      if (state.cycles.length <= 1) return;
      const cur = getActiveCycle();
      if (confirm(`Xóa "${cur.name}"? Các công việc & KPI trong chu kỳ này sẽ bị xóa (CRM Lead vẫn giữ nguyên).`)) {
        state.cycles = state.cycles.filter((c) => c.id !== cur.id);
        state.activeCycleId = state.cycles[0].id;
        ui.dashboardFocusDay = getCurrentCycleDay();
        closeTaskDrawer();
        saveState("Đã xóa chu kỳ");
        render();
        showToast("Đã xóa chu kỳ");
      }
    };

    document.getElementById("startDateInput").onchange = (e) => {
      if (e.target.value) {
        getActiveCycle().startDate = e.target.value;
        ui.dashboardFocusDay = getCurrentCycleDay();
        saveState();
        render();
        showToast("Đã cập nhật ngày bắt đầu chu kỳ");
      }
    };

    document.getElementById("themeToggleBtn").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      updateSidebarAndHeader();
    };

    document.getElementById("dataMenuBtn").onclick = openDataModal;

    document.getElementById("importJsonInput").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (Array.isArray(imported.cycles) && imported.cycles.length) {
            state = imported;
          } else if (Array.isArray(imported.tasks)) {
            state = {
              theme: imported.theme === "dark" ? "dark" : "light",
              activeCycleId: "cycle-import",
              cycles: [{
                id: "cycle-import",
                name: "Chu kỳ nhập từ JSON",
                northStarTitle: "Mục tiêu 30 ngày",
                northStarDesc: "Dữ liệu nhập từ bản sao lưu v1.",
                startDate: imported.startDate || window.FINANCEGM_DEFAULT_START_DATE,
                tasks: imported.tasks.map((t) => ({ ...t, deliverable: t.deliverable || "", subtasks: normalizeSubtasks(t.subtasks) })),
                kpis: Array.isArray(imported.kpis) ? imported.kpis : clone(window.FINANCEGM_DEFAULT_KPIS),
                content: Array.isArray(imported.content) ? imported.content : []
              }],
              leads: Array.isArray(imported.leads) ? imported.leads : [],
              objections: Array.isArray(imported.objections) ? imported.objections : []
            };
          } else {
            throw new Error("Định dạng không hợp lệ");
          }
          saveState("Đã nhập bản sao lưu");
          closeModal();
          closeTaskDrawer();
          render();
          showToast("Khôi phục dữ liệu thành công!");
        } catch (err) {
          showToast("File JSON không hợp lệ.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    };

    const searchInput = document.getElementById("globalSearch");
    searchInput.oninput = (e) => {
      ui.search = e.target.value;
      if (["dashboard", "kpi", "leads"].includes(ui.view) && ui.search.trim()) {
        ui.view = "all-tasks";
      }
      render();
    };

    document.getElementById("addTaskBtn").onclick = () => openAddTaskModal();
    document.getElementById("rescheduleBtn").onclick = () => openBulkRescheduleModal();

    document.getElementById("drawerCloseBtn").onclick = closeTaskDrawer;
    document.getElementById("drawerBackdrop").onclick = closeTaskDrawer;
    document.getElementById("drawerSaveBtn").onclick = saveDrawerTask;
    document.getElementById("editDay").oninput = updateDrawerDateHint;
    document.getElementById("editCalendarDate").onchange = (e) => {
      if (!e.target.value) return;
      document.getElementById("editDay").value = getDayFromDateISO(e.target.value);
      updateDrawerDateHint();
    };
    document.querySelectorAll("[data-drawer-shift]").forEach((btn) => {
      btn.onclick = () => {
        const el = document.getElementById("editDay");
        el.value = Math.min(90, Math.max(1, (Number(el.value) || 1) + Number(btn.dataset.drawerShift)));
        updateDrawerDateHint();
      };
    });
    document.getElementById("drawerTodayBtn").onclick = () => {
      document.getElementById("editDay").value = getCurrentCycleDay();
      updateDrawerDateHint();
    };
    document.getElementById("drawerToggleDoneBtn").onclick = () => {
      const task = getActiveCycle().tasks.find((t) => t.id === ui.editingTaskId);
      if (!task) return;
      task.status = task.status === "done" ? "todo" : "done";
      document.getElementById("editStatus").value = task.status;
      document.getElementById("drawerToggleDoneBtn").textContent =
        task.status === "done" ? "Chuyển về Chưa làm" : "Đánh dấu hoàn thành";
      saveState();
      render();
    };
    document.getElementById("drawerDeleteBtn").onclick = () => {
      const cycle = getActiveCycle();
      const idx = cycle.tasks.findIndex((t) => t.id === ui.editingTaskId);
      if (idx < 0) return;
      const removed = cycle.tasks.splice(idx, 1)[0];
      saveState();
      closeTaskDrawer();
      render();
      showToast(`Đã xóa ${removed.id}`, () => { cycle.tasks.splice(idx, 0, removed); saveState(); render(); });
    };
    document.getElementById("addSubtaskBtn").onclick = () => {
      const task = getActiveCycle().tasks.find((t) => t.id === ui.editingTaskId);
      const input = document.getElementById("newSubtaskInput");
      if (!task || !input.value.trim()) return;
      task.subtasks = task.subtasks || [];
      task.subtasks.push({ text: input.value.trim(), done: false });
      input.value = "";
      saveState();
      renderDrawerSubtasks(task);
      render();
    };
    document.getElementById("newSubtaskInput").onkeydown = (e) => {
      if (e.key === "Enter") { e.preventDefault(); document.getElementById("addSubtaskBtn").click(); }
    };

    document.getElementById("modalCloseBtn").onclick = closeModal;
    document.getElementById("modalBackdrop").onclick = (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    };

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeTaskDrawer(); closeModal(); closeMobileSidebar(); }
      else if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
