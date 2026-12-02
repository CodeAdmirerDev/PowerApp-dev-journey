(function () {
  const STORAGE_KEY = "pp_architect_hub_v1";

  const defaultState = {
    theme: "dark",
    activeTab: "curriculum",
    activeItemId: "day-1",
    progress: {}, // { "day-1": { concept: bool, practice: bool, interview: bool } }
    notes: {},    // { "day-1": "text..." }
    bookmarks: {},// { "day-1": true }
    jobChecklist: {} // { "job-1": true }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getCurriculum() {
    return [
      ...(window.CURRICULUM_M1 || []),
      ...(window.CURRICULUM_M2 || []),
      ...(window.CURRICULUM_M3 || [])
    ];
  }

  function flattenItems(modules) {
    const list = [];
    modules.forEach((mod) => {
      mod.items.forEach((item) => {
        list.push({ ...item, moduleId: mod.id, moduleTitle: mod.title, month: mod.month });
      });
    });
    return list;
  }

  function getItemProgress(id) {
    return state.progress[id] || { concept: false, practice: false, interview: false };
  }

  function isItemComplete(id) {
    const p = getItemProgress(id);
    return p.concept && p.practice && p.interview;
  }

  function updateOverallProgress(allItems) {
    const totalTasks = allItems.length * 3;
    let doneTasks = 0;
    allItems.forEach((it) => {
      const p = getItemProgress(it.id);
      if (p.concept) doneTasks++;
      if (p.practice) doneTasks++;
      if (p.interview) doneTasks++;
    });
    const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
    document.getElementById("overall-pct").textContent = `${pct}% (${doneTasks}/${totalTasks})`;
    document.getElementById("overall-bar").style.width = `${pct}%`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function renderSidebar() {
    const modules = getCurriculum();
    const allItems = flattenItems(modules);
    updateOverallProgress(allItems);

    const search = (document.getElementById("search-input").value || "").trim().toLowerCase();
    const onlyBookmarks = document.getElementById("bookmark-filter").checked;
    const nav = document.getElementById("sidebar-nav");
    nav.innerHTML = "";

    const months = ["Month 1", "Month 2", "Month 3"];
    months.forEach((monthName) => {
      const monthMods = modules.filter((m) => m.month === monthName);
      if (!monthMods.length) return;

      const monthEl = document.createElement("div");
      monthEl.className = "month-group";
      monthEl.innerHTML = `<div class="month-title">${monthName}</div>`;

      let monthHasVisible = false;
      monthMods.forEach((mod) => {
        const filteredItems = mod.items.filter((it) => {
          if (onlyBookmarks && !state.bookmarks[it.id]) return false;
          if (!search) return true;
          const hay = `${it.label} ${it.title} ${it.concept} ${it.practice.join(" ")}`.toLowerCase();
          return hay.includes(search);
        });

        if (!filteredItems.length) return;
        monthHasVisible = true;

        let modDone = 0;
        mod.items.forEach((it) => {
          const p = getItemProgress(it.id);
          if (p.concept) modDone++;
          if (p.practice) modDone++;
          if (p.interview) modDone++;
        });
        const modTotal = mod.items.length * 3;
        const modPct = modTotal ? Math.round((modDone / modTotal) * 100) : 0;

        const modEl = document.createElement("div");
        modEl.className = "module-block";

        const headerBtn = document.createElement("button");
        headerBtn.className = "module-header";
        headerBtn.innerHTML = `
          <div class="module-header-top">
            <span>${mod.title}</span>
            <span>${modPct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${modPct}%"></div></div>
        `;

        const itemsWrap = document.createElement("div");
        itemsWrap.className = "module-items";

        headerBtn.addEventListener("click", () => {
          itemsWrap.classList.toggle("collapsed");
        });

        filteredItems.forEach((it) => {
          const btn = document.createElement("button");
          const isActive = state.activeTab === "curriculum" && state.activeItemId === it.id;
          btn.className = `day-nav-item ${it.isLab ? "lab-item" : ""} ${isActive ? "active" : ""}`;
          const doneIcon = isItemComplete(it.id) ? "✅" : "";
          const starIcon = state.bookmarks[it.id] ? "★" : "";
          btn.innerHTML = `
            <span class="day-nav-title"><strong>${it.label}:</strong> ${it.title}</span>
            <span class="day-nav-icons">${starIcon}${doneIcon}</span>
          `;
          btn.addEventListener("click", () => {
            state.activeTab = "curriculum";
            state.activeItemId = it.id;
            saveState();
            updateTabsUI();
            renderSidebar();
            renderMain();
            document.getElementById("sidebar").classList.remove("open");
          });
          itemsWrap.appendChild(btn);
        });

        modEl.appendChild(headerBtn);
        modEl.appendChild(itemsWrap);
        monthEl.appendChild(modEl);
      });

      if (monthHasVisible) nav.appendChild(monthEl);
    });
  }

  function renderLesson(item, allItems) {
    const idx = allItems.findIndex((x) => x.id === item.id);
    const prev = idx > 0 ? allItems[idx - 1] : null;
    const next = idx < allItems.length - 1 ? allItems[idx + 1] : null;
    const p = getItemProgress(item.id);
    const isBookmarked = !!state.bookmarks[item.id];
    const savedNote = state.notes[item.id] || "";

    const main = document.getElementById("main-content");
    main.innerHTML = `
      <div class="lesson-header">
        <div>
          <div class="badges-row">
            <span class="badge ${item.isLab ? "lab" : ""}">${item.month} · ${item.moduleTitle}</span>
            <span class="badge ${item.isLab ? "lab" : ""}">${item.label}</span>
            <span class="badge time">⏱ ${item.duration || (item.isLab ? "4 Hours" : "1.5–2 Hours")}</span>
          </div>
          <h2>${item.title}</h2>
        </div>
        <div class="lesson-actions">
          <button id="bookmark-btn" class="btn-secondary bookmark-btn ${isBookmarked ? "active" : ""}">
            ${isBookmarked ? "★ Bookmarked" : "☆ Bookmark for Review"}
          </button>
          <button id="prev-btn" class="btn-secondary" ${!prev ? "disabled" : ""}>← Prev</button>
          <button id="next-btn" class="btn-primary" ${!next ? "disabled" : ""}>Next →</button>
        </div>
      </div>

      <div class="tracker-bar">
        <label class="tracker-check">
          <input type="checkbox" data-field="concept" ${p.concept ? "checked" : ""} />
          <span>Concept Overview (15m)</span>
        </label>
        <label class="tracker-check">
          <input type="checkbox" data-field="practice" ${p.practice ? "checked" : ""} />
          <span>Hands-On Practice (45–60m)</span>
        </label>
        <label class="tracker-check">
          <input type="checkbox" data-field="interview" ${p.interview ? "checked" : ""} />
          <span>Senior Interview Q&amp;A (15m)</span>
        </label>
      </div>

      <section class="card">
        <h3 class="card-title">
          <span>1. Concept Overview</span>
          <span class="card-tag">15 mins</span>
        </h3>
        <p>${item.concept}</p>
        <div class="mindset-box">
          <strong>SharePoint &amp; Canvas → Senior Architect Mindset Shift</strong>
          <span>${item.mindsetShift}</span>
        </div>
      </section>

      <section class="card">
        <h3 class="card-title">
          <span>2. Hands-On Practice Task — Employee Onboarding &amp; Offboarding Hub</span>
          <span class="card-tag">${item.isLab ? "4 hrs" : "45–60 mins"}</span>
        </h3>
        <ol class="practice-steps">
          ${item.practice.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </section>

      <section class="card">
        <h3 class="card-title">
          <span>3. Senior Interview Q&amp;A</span>
          <span class="card-tag">15 mins</span>
        </h3>
        <div class="qa-question">Q: ${item.interviewQ}</div>
        <button id="reveal-answer-btn" class="btn-secondary btn-sm">Show Architect Model Answer</button>
        <div id="qa-answer" class="qa-answer">
          <strong>Architect Model Answer:</strong>
          <p style="margin:6px 0 0">${item.interviewA}</p>
        </div>
      </section>

      <section class="card">
        <h3 class="card-title">
          <span>4. Quick Self-Check (Click cards to reveal)</span>
          <span class="card-tag">${item.selfCheck.length} checks</span>
        </h3>
        <div class="flashcards-grid">
          ${item.selfCheck
            .map(
              (fc) => `
            <div class="flashcard" tabindex="0">
              <div class="flashcard-q">${fc.q}</div>
              <div class="flashcard-a">${fc.a}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <section class="card">
        <div class="notes-header">
          <h3 class="card-title" style="margin:0">Personal Study Notes</h3>
          <span id="notes-status" class="notes-status">${savedNote ? "Saved in browser" : ""}</span>
        </div>
        <textarea id="notes-area" class="notes-area" placeholder="Write your key takeaways, Power Fx formulas, Dataverse column notes, or questions to revisit...">${savedNote}</textarea>
      </section>
    `;

    // Wire events
    main.querySelectorAll(".tracker-check input").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const field = e.target.dataset.field;
        state.progress[item.id] = { ...getItemProgress(item.id), [field]: e.target.checked };
        saveState();
        renderSidebar();
      });
    });

    document.getElementById("bookmark-btn").addEventListener("click", () => {
      state.bookmarks[item.id] = !state.bookmarks[item.id];
      if (!state.bookmarks[item.id]) delete state.bookmarks[item.id];
      saveState();
      renderSidebar();
      renderMain();
    });

    if (prev) {
      document.getElementById("prev-btn").addEventListener("click", () => {
        state.activeItemId = prev.id;
        saveState();
        renderSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (next) {
      document.getElementById("next-btn").addEventListener("click", () => {
        state.activeItemId = next.id;
        saveState();
        renderSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const ansEl = document.getElementById("qa-answer");
    const ansBtn = document.getElementById("reveal-answer-btn");
    ansBtn.addEventListener("click", () => {
      const open = ansEl.classList.toggle("visible");
      ansBtn.textContent = open ? "Hide Model Answer" : "Show Architect Model Answer";
    });

    main.querySelectorAll(".flashcard").forEach((card) => {
      card.addEventListener("click", () => card.classList.toggle("open"));
    });

    const notesArea = document.getElementById("notes-area");
    const notesStatus = document.getElementById("notes-status");
    notesArea.addEventListener("input", () => {
      state.notes[item.id] = notesArea.value;
      saveState();
      notesStatus.textContent = "Saved just now";
    });
  }

  function renderMain() {
    const main = document.getElementById("main-content");
    const refs = window.REFERENCE_TABS || {};

    if (state.activeTab === "curriculum") {
      const allItems = flattenItems(getCurriculum());
      const current = allItems.find((x) => x.id === state.activeItemId) || allItems[0];
      if (current) renderLesson(current, allItems);
      return;
    }

    if (state.activeTab === "capstone") {
      main.innerHTML = refs.capstoneHtml || "<p>Capstone data missing.</p>";
      return;
    }

    if (state.activeTab === "setup") {
      main.innerHTML = refs.setupHtml || "<p>Setup data missing.</p>";
      return;
    }

    if (state.activeTab === "jobtracker") {
      main.innerHTML = refs.jobTrackerHtml || "<p>Job tracker data missing.</p>";
      main.querySelectorAll(".job-check").forEach((cb) => {
        const key = cb.dataset.jobKey;
        cb.checked = !!state.jobChecklist[key];
        cb.addEventListener("change", () => {
          state.jobChecklist[key] = cb.checked;
          saveState();
        });
      });
    }
  }

  function updateTabsUI() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });
  }

  function init() {
    applyTheme();
    updateTabsUI();
    renderSidebar();
    renderMain();

    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("sidebar-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        saveState();
        updateTabsUI();
        renderSidebar();
        renderMain();
      });
    });

    document.getElementById("search-input").addEventListener("input", renderSidebar);
    document.getElementById("bookmark-filter").addEventListener("change", renderSidebar);

    document.getElementById("export-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "power-platform-upskilling-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("import-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...structuredClone(defaultState), ...parsed };
          saveState();
          applyTheme();
          updateTabsUI();
          renderSidebar();
          renderMain();
        } catch {
          alert("Invalid JSON progress file.");
        }
      };
      reader.readAsText(file);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
