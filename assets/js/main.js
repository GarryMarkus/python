/* =========================================================
   Python & AI/ML Study Hub — Interactive Helpers (fanout.sh style)
   ========================================================= */

(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("studyhub-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const sun =
        '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>';
      const moon =
        '<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>';
      btn.innerHTML = theme === "dark" ? sun + "<span>Light</span>" : moon + "<span>Dark</span>";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      applyTheme(root.getAttribute("data-theme"));
      themeBtn.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem("studyhub-theme", next);
        applyTheme(next);
      });
    }

    // 2. Back-to-Top button
    const backTopBtn = document.getElementById("back-to-top");
    function updateScrollUI() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (backTopBtn) {
        backTopBtn.classList.toggle("visible", scrollTop > 340);
      }
    }
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();
    if (backTopBtn) {
      backTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // 3. Copy code buttons
    document.querySelectorAll(".copy-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const block = btn.closest(".code-block");
        const code = block ? block.querySelector("pre code") : null;
        if (!code) return;
        navigator.clipboard.writeText(code.textContent).then(function () {
          const old = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () {
            btn.textContent = old;
          }, 1400);
        });
      });
    });

    // 4. Persistent checklist + live checkpoint meter per scope
    const scopeChecklists = {
      day1: ["d1-git", "d1-venv", "d1-cs50p", "d1-scripts", "d1-push"],
      day2: ["d2-types", "d2-ops", "d2-round", "d2-scripts", "d2-commit"],
      day3: ["d3-def", "d3-return", "d3-defaults", "d3-scripts", "d3-venv-git"],
      day4: ["d4-scope", "d4-docstrings", "d4-hints", "d4-pep8", "d4-refactor"]
    };

    function refreshCheckpoint() {
      document.querySelectorAll("[data-cp-scope]").forEach(function (container) {
        const scope = container.getAttribute("data-cp-scope");
        const ids = scopeChecklists[scope] || scopeChecklists.day4;
        const doneCount = ids.filter(function (id) {
          return localStorage.getItem("studyhub-check-" + id) === "true";
        }).length;

        const countEl = container.querySelector("[data-cp-count]");
        if (countEl) {
          countEl.textContent = doneCount + " / " + ids.length + " done";
        }
        const bars = container.querySelectorAll(".cp-bar");
        bars.forEach(function (b, idx) {
          b.classList.toggle("done", idx < doneCount);
        });
      });
    }

    document.querySelectorAll(".checklist input[type='checkbox']").forEach(function (box) {
      const key = "studyhub-check-" + box.id;
      const saved = localStorage.getItem(key) === "true";
      box.checked = saved;
      if (saved) box.closest("li").classList.add("checked");

      box.addEventListener("change", function () {
        localStorage.setItem(key, String(box.checked));
        box.closest("li").classList.toggle("checked", box.checked);
        refreshCheckpoint();
      });
    });
    refreshCheckpoint();

    // 5. Resource Filter Tabs (.res-tabs + .res-compact-list)
    document.querySelectorAll("[data-res-group]").forEach(function (group) {
      const tabs = group.querySelectorAll(".res-tab");
      const rows = group.querySelectorAll(".res-row");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          const kind = tab.getAttribute("data-kind") || "all";
          tabs.forEach(function (t) {
            t.classList.toggle("active", t === tab);
          });
          rows.forEach(function (row) {
            const rowKind = row.getAttribute("data-kind") || "";
            row.style.display = kind === "all" || rowKind === kind ? "" : "none";
          });
        });
      });
    });

    // 6. 1-at-a-Time Quiz Stepper (with fallback for standalone quiz items)
    document.querySelectorAll(".quiz-stepper").forEach(function (stepper) {
      const items = Array.from(stepper.querySelectorAll(".quiz-item"));
      const dotsWrap = stepper.querySelector(".quiz-dots");
      const counterEl = stepper.querySelector("[data-quiz-counter]");
      const scoreEl = stepper.querySelector("[data-quiz-score]");
      const prevBtn = stepper.querySelector("[data-quiz-prev]");
      const nextBtn = stepper.querySelector("[data-quiz-next]");
      let currentIdx = 0;
      const results = new Array(items.length).fill(null);

      // Build dots
      const dots = items.map(function (_, idx) {
        const d = document.createElement("button");
        d.type = "button";
        d.className = "q-dot";
        d.setAttribute("aria-label", "Question " + (idx + 1));
        d.addEventListener("click", function () {
          showQuestion(idx);
        });
        if (dotsWrap) dotsWrap.appendChild(d);
        return d;
      });

      function updateScore() {
        const correctCount = results.filter(function (r) {
          return r === true;
        }).length;
        if (scoreEl) {
          scoreEl.textContent = "Score: " + correctCount + " / " + items.length;
        }
      }

      function showQuestion(idx) {
        currentIdx = Math.max(0, Math.min(items.length - 1, idx));
        items.forEach(function (it, i) {
          it.classList.toggle("active", i === currentIdx);
        });
        dots.forEach(function (d, i) {
          d.classList.toggle("active", i === currentIdx);
          d.classList.toggle("done-ok", results[i] === true);
          d.classList.toggle("done-err", results[i] === false);
        });
        if (counterEl) {
          counterEl.textContent = "Question " + (currentIdx + 1) + " of " + items.length;
        }
        if (prevBtn) prevBtn.disabled = currentIdx === 0;
        if (nextBtn) nextBtn.disabled = currentIdx === items.length - 1;
      }

      items.forEach(function (item, idx) {
        const feedback = item.querySelector(".quiz-feedback");
        const explanation = item.getAttribute("data-explanation") || "";
        const options = item.querySelectorAll(".quiz-opt");

        options.forEach(function (opt) {
          opt.addEventListener("click", function () {
            const isCorrect = opt.getAttribute("data-correct") === "true";
            options.forEach(function (o) {
              o.classList.remove("correct", "wrong");
              if (o.getAttribute("data-correct") === "true") {
                o.classList.add("correct");
              }
            });
            if (!isCorrect) {
              opt.classList.add("wrong");
              if (feedback) feedback.textContent = "Not quite — " + explanation;
            } else {
              if (feedback) feedback.textContent = "Correct — " + explanation;
            }
            if (results[idx] === null) {
              results[idx] = isCorrect;
            }
            updateScore();
            showQuestion(currentIdx);
          });
        });
      });

      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          showQuestion(currentIdx - 1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          showQuestion(currentIdx + 1);
        });
      }

      updateScore();
      showQuestion(0);
    });

    // 7. Hub search filter, Track filter tabs & Roadmap card jump
    const searchInput = document.getElementById("day-search");
    const trackTabs = document.querySelectorAll("[data-track-filter]");
    const modulePanels = document.querySelectorAll(".module-panel");
    const roadmapCards = document.querySelectorAll("[data-roadmap-track]");
    let activeTrack = "all";

    function applyHubFilters() {
      const q = searchInput ? searchInput.value.trim().toLowerCase() : "";

      modulePanels.forEach(function (panel) {
        const panelTrack = panel.getAttribute("data-track") || "all";
        const matchesTrack = activeTrack === "all" || panelTrack === activeTrack;
        if (!matchesTrack) {
          panel.style.display = "none";
          return;
        }
        const rows = panel.querySelectorAll(".lesson-row");
        let anyRowVisible = false;
        rows.forEach(function (row) {
          const match = !q || row.textContent.toLowerCase().includes(q);
          row.style.display = match ? "" : "none";
          if (match) anyRowVisible = true;
        });
        panel.style.display = anyRowVisible ? "" : "none";
        if (q && anyRowVisible) {
          panel.open = true;
        }
      });
    }

    function setTrackFilter(track) {
      activeTrack = track || "all";
      trackTabs.forEach(function (t) {
        t.classList.toggle("active", t.getAttribute("data-track-filter") === activeTrack);
      });
      applyHubFilters();
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyHubFilters);
    }

    trackTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        setTrackFilter(tab.getAttribute("data-track-filter"));
      });
    });

    roadmapCards.forEach(function (card) {
      card.addEventListener("click", function () {
        const tr = card.getAttribute("data-roadmap-track") || "all";
        setTrackFilter(tr);
        modulePanels.forEach(function (p) {
          if (p.getAttribute("data-track") === tr) p.open = true;
        });
        const curr = document.getElementById("curriculum");
        if (curr) curr.scrollIntoView({ behavior: "smooth" });
      });
    });

    // 8. Cmd+K / Ctrl+K Command Palette
    const backdrop = document.getElementById("cmd-backdrop");
    const cmdOpenBtn = document.getElementById("cmd-open");
    const cmdInput = document.getElementById("cmd-input");
    const cmdItems = document.querySelectorAll(".cmd-item");

    function openPalette() {
      if (!backdrop) return;
      backdrop.classList.add("open");
      if (cmdInput) {
        cmdInput.value = "";
        cmdItems.forEach(function (it) {
          it.style.display = "";
        });
        setTimeout(function () {
          cmdInput.focus();
        }, 20);
      }
    }

    function closePalette() {
      if (!backdrop) return;
      backdrop.classList.remove("open");
    }

    if (cmdOpenBtn) {
      cmdOpenBtn.addEventListener("click", openPalette);
    }

    if (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) closePalette();
      });
    }

    if (cmdInput) {
      cmdInput.addEventListener("input", function () {
        const q = cmdInput.value.trim().toLowerCase();
        cmdItems.forEach(function (it) {
          it.style.display = it.textContent.toLowerCase().includes(q) ? "" : "none";
        });
      });
    }

    cmdItems.forEach(function (it) {
      it.addEventListener("click", closePalette);
    });

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop && backdrop.classList.contains("open")) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (e.key === "Escape") {
        closePalette();
      }
    });
  });
})();
