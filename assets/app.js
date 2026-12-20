/* ==========================================================================
   AI Fundamentals Syllabus — Shared Navigation, Accordions, Quiz & Progress
   ========================================================================== */

(function () {
  const SYLLABUS = [
    {
      id: "index",
      href: "index.html",
      num: "Trang chủ",
      group: "Tổng quan",
      title: "Lộ trình & Bản đồ Kiến thức",
      short: "Tổng quan toàn bộ 9 bài học"
    },
    {
      id: "01",
      href: "01-ai-foundations.html",
      num: "Bài 01",
      group: "Phần I — Nền tảng & Bức tranh tổng thể",
      title: "Kiến thức nền: AI Model & Cơ chế Input → Output",
      short: "Model, Token, xác suất, biến thiên output & anti-patterns"
    },
    {
      id: "02",
      href: "02-model-skill-harness.html",
      num: "Bài 02",
      group: "Phần I — Nền tảng & Bức tranh tổng thể",
      title: "Phân biệt Model, Skill và Harness",
      short: "3 lớp cấu thành hệ thống AI, thử nghiệm 'Giữ 2 đổi 1' & đọc tin tức"
    },
    {
      id: "03",
      href: "03-deep-dive-model.html",
      num: "Bài 03",
      group: "Phần II — Đi sâu vào từng lớp",
      title: "Đi sâu vào Model: Huấn luyện, Cuộc đua AI, Thông số & Chi phí",
      short: "Data, phần cứng, lợi thế các hãng, pricing, MoE & phân loại model"
    },
    {
      id: "04",
      href: "04-deep-dive-skill.html",
      num: "Bài 04",
      group: "Phần II — Đi sâu vào từng lớp",
      title: "Đi sâu vào Skill: Đóng gói Chuyên môn & Quy trình",
      short: "Bản chất Skill, Progressive Disclosure, so sánh Prompt vs Skill"
    },
    {
      id: "05",
      href: "05-deep-dive-harness.html",
      num: "Bài 05",
      group: "Phần II — Đi sâu vào từng lớp",
      title: "Đi sâu vào Harness: Tool Call, Agent Loop & Token Economics",
      short: "Cơ chế gốc của Tool Call, vòng lặp token vào/ra & quyền hạn Harness"
    },
    {
      id: "06",
      href: "06-ai-building-web.html",
      num: "Bài 06",
      group: "Phần III — Ứng dụng Thực tế",
      title: "Ứng dụng AI tạo Website: Bản chất HTML, CSS, JavaScript",
      short: "Giải phẫu trang web, vì sao AI làm web tốt & demo tương tác"
    },
    {
      id: "07",
      href: "07-ai-office-files.html",
      num: "Bài 07",
      group: "Phần III — Ứng dụng Thực tế",
      title: "Ứng dụng AI tạo file Word, Excel & Tài liệu Văn phòng",
      short: "Bản chất file .docx/.xlsx, viết script tạo file & công thức thật"
    },
    {
      id: "08",
      href: "08-ai-gmail-mcp.html",
      num: "Bài 08",
      group: "Phần III — Ứng dụng Thực tế",
      title: "Ứng dụng AI đọc Gmail & Chuẩn kết nối MCP",
      short: "MCP là Tool Call chuẩn hóa, luồng đọc/soạn nháp Gmail & bảo mật"
    },
    {
      id: "09",
      href: "09-ai-safety-and-workflow.html",
      num: "Bài 09",
      group: "Phần III — Ứng dụng Thực tế",
      title: "Kiểm chứng, Quyền riêng tư & Phối hợp cùng AI",
      short: "Kiểm chứng Hallucination, Data Privacy, Prompt Injection & Human-in-the-loop"
    },
    {
      id: "glossary",
      href: "glossary.html",
      num: "Tra cứu",
      group: "Tài liệu tham khảo",
      title: "Tóm tắt Thuật ngữ (Glossary)",
      short: "Bảng tra cứu nhanh thuật ngữ chuẩn ngành"
    }
  ];

  const STORAGE_KEY = "ai_syllabus_progress_v1";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCurrentPageId() {
    return document.body.dataset.page || "index";
  }

  /* ------------------------------------------------------------------------
     1. Build Sticky Top Navigation Bar & Slide-Out Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const currentId = getCurrentPageId();
    const progress = loadProgress();
    const currentIdx = SYLLABUS.findIndex((item) => item.id === currentId);
    const currentItem = SYLLABUS[currentIdx] || SYLLABUS[0];

    const nav = document.createElement("header");
    nav.className = "top-nav";
    nav.innerHTML = `
      <div class="top-nav-inner">
        <a class="nav-brand" href="index.html">
          <span class="nav-brand-badge">AI</span>
          <span>Hiểu bản chất AI</span>
        </a>
        <div class="nav-controls">
          <a class="nav-link-pill nav-hide-mobile ${currentId === "index" ? "active" : ""}" href="index.html">Lộ trình</a>
          <a class="nav-link-pill nav-hide-mobile ${currentId === "glossary" ? "active" : ""}" href="glossary.html">Glossary</a>
          <button type="button" class="nav-menu-btn" id="openDrawerBtn" aria-label="Mở danh sách bài học">
            <span>☰ Danh mục bài (${currentItem.num})</span>
          </button>
        </div>
      </div>
      <div class="reading-progress" id="readingProgress"></div>
    `;
    document.body.prepend(nav);

    // Drawer + Backdrop
    const backdrop = document.createElement("div");
    backdrop.className = "drawer-backdrop";
    backdrop.id = "drawerBackdrop";

    const drawer = document.createElement("aside");
    drawer.className = "nav-drawer";
    drawer.id = "navDrawer";
    drawer.setAttribute("aria-label", "Danh sách bài học");

    let drawerBodyHtml = "";
    let lastGroup = "";
    SYLLABUS.forEach((item) => {
      if (item.group !== lastGroup) {
        drawerBodyHtml += `<div class="drawer-group-label">${item.group}</div>`;
        lastGroup = item.group;
      }
      const isActive = item.id === currentId;
      const p = progress[item.id];
      const isDone = p && p.total > 0 && p.answered >= p.total;
      const scoreText =
        p && p.total > 0
          ? `Đã làm ${p.answered}/${p.total} câu • Đúng ${p.correct}/${p.total}`
          : item.short;

      drawerBodyHtml += `
        <a class="drawer-item ${isActive ? "active" : ""} ${isDone ? "done" : ""}" href="${item.href}">
          <span class="drawer-num">${isDone ? "✓" : item.id === "index" ? "⌂" : item.id === "glossary" ? "Aa" : item.id}</span>
          <span class="drawer-item-text">
            <span class="drawer-item-title">${item.title}</span>
            <span class="drawer-item-meta">${scoreText}</span>
          </span>
        </a>
      `;
    });

    drawer.innerHTML = `
      <div class="drawer-header">
        <h3 class="drawer-title">Danh mục Syllabus</h3>
        <button type="button" class="drawer-close" id="closeDrawerBtn" aria-label="Đóng">✕</button>
      </div>
      <div class="drawer-body">${drawerBodyHtml}</div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    function openDrawer() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
    }

    document.getElementById("openDrawerBtn").addEventListener("click", openDrawer);
    document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });

    // Reading progress bar
    const progressEl = document.getElementById("readingProgress");
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        progressEl.style.width = pct + "%";
      },
      { passive: true }
    );

    // Build Bottom Prev/Next Navigation automatically if container exists
    const footerSlot = document.getElementById("lessonFooterNav");
    if (footerSlot && currentIdx !== -1) {
      const prev = currentIdx > 0 ? SYLLABUS[currentIdx - 1] : null;
      const next = currentIdx < SYLLABUS.length - 1 ? SYLLABUS[currentIdx + 1] : null;
      footerSlot.className = "lesson-footer-nav";
      footerSlot.innerHTML = `
        ${
          prev
            ? `<a class="footer-nav-card prev" href="${prev.href}">
                 <span class="footer-nav-dir">← Bài trước</span>
                 <span class="footer-nav-title">${prev.num}: ${prev.title}</span>
               </a>`
            : `<div></div>`
        }
        ${
          next
            ? `<a class="footer-nav-card next" href="${next.href}">
                 <span class="footer-nav-dir">Bài tiếp theo →</span>
                 <span class="footer-nav-title">${next.num}: ${next.title}</span>
               </a>`
            : `<div></div>`
        }
      `;
    }
  }

  /* ------------------------------------------------------------------------
     2. Wrap-up Accordions
     ------------------------------------------------------------------------ */
  function initAccordions() {
    const items = document.querySelectorAll(".accordion-item");
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });

    const expandAllBtn = document.getElementById("expandAllWrapup");
    const collapseAllBtn = document.getElementById("collapseAllWrapup");

    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        items.forEach((item) => {
          item.classList.add("open");
          const t = item.querySelector(".accordion-trigger");
          if (t) t.setAttribute("aria-expanded", "true");
        });
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        items.forEach((item) => {
          item.classList.remove("open");
          const t = item.querySelector(".accordion-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Interactive Card-Stack Quiz Engine
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const container = document.getElementById("quizContainer");
    const data = window.QUIZ_DATA;
    if (!container || !Array.isArray(data) || !data.length) return;

    const pageId = getCurrentPageId();
    const letters = ["A", "B", "C", "D", "E"];
    const state = {
      current: 0,
      finished: false,
      answered: new Map() // index -> chosenIndex
    };

    function getCounts() {
      const total = data.length;
      const answeredCount = state.answered.size;
      let correctCount = 0;
      state.answered.forEach((chosen, qIdx) => {
        if (chosen === data[qIdx].correct) correctCount++;
      });
      return { total, answeredCount, correctCount };
    }

    function updateScoreUI() {
      const { total, answeredCount, correctCount } = getCounts();
      const scoreEl = document.getElementById("quizScoreText");
      if (scoreEl) {
        scoreEl.textContent = `Điểm: ${correctCount}/${total} • Đã trả lời: ${answeredCount}/${total}`;
      }

      const progress = loadProgress();
      progress[pageId] = {
        correct: correctCount,
        answered: answeredCount,
        total
      };
      saveProgress(progress);
    }

    function renderStack() {
      container.innerHTML = "";
      const total = data.length;

      // Top dot indicator bar
      const dotsBar = document.createElement("div");
      dotsBar.className = "quiz-stack-dots";
      for (let i = 0; i < total; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "quiz-stack-dot";
        const isAnswered = state.answered.has(i);
        const isCorrect = isAnswered && state.answered.get(i) === data[i].correct;
        if (!state.finished && i === state.current) dot.classList.add("active");
        if (isAnswered) dot.classList.add(isCorrect ? "is-correct" : "is-wrong");
        dot.textContent = isAnswered ? (isCorrect ? "✓" : "✗") : String(i + 1);
        dot.title = `Câu ${i + 1}`;
        dot.addEventListener("click", () => {
          state.finished = false;
          state.current = i;
          renderStack();
        });
        dotsBar.appendChild(dot);
      }
      container.appendChild(dotsBar);

      // Stack stage
      const stage = document.createElement("div");
      stage.className = "quiz-stack-stage";

      if (state.finished) {
        const { correctCount } = getCounts();
        const pct = Math.round((correctCount / total) * 100);
        const summary = document.createElement("div");
        summary.className = "quiz-stack-card quiz-summary-card";
        summary.innerHTML = `
          <div class="quiz-summary-badge">HOÀN THÀNH ${total}/${total} CÂU</div>
          <h3 class="quiz-summary-score">${correctCount} / ${total} câu đúng (${pct}%)</h3>
          <p class="quiz-summary-msg">
            ${
              correctCount === total
                ? "Xuất sắc! Bạn đã nắm chắc toàn bộ nguyên lý cốt lõi của bài học này."
                : correctCount >= Math.ceil(total * 0.6)
                  ? "Khá vững rồi! Bạn có thể bấm lại các ô số phía trên để xem kỹ hơn những câu vừa nhầm."
                  : "Bạn nên liếc lại Mindmap tổng kết phía trên rồi làm lại bộ thẻ một lượt để nhớ chắc bản chất."
            }
          </p>
          <div class="quiz-stack-actions" style="justify-content: center;">
            <button type="button" class="btn" id="quizReviewFirstBtn">← Xem lại từng câu</button>
            <button type="button" class="btn btn-primary" id="quizRetryInsideBtn">Làm lại từ đầu</button>
          </div>
        `;
        stage.appendChild(summary);
        container.appendChild(stage);

        summary.querySelector("#quizReviewFirstBtn").addEventListener("click", () => {
          state.finished = false;
          state.current = 0;
          renderStack();
        });
        summary.querySelector("#quizRetryInsideBtn").addEventListener("click", resetQuiz);
        return;
      }

      const remaining = total - 1 - state.current;
      if (remaining >= 2) {
        const back2 = document.createElement("div");
        back2.className = "quiz-stack-layer layer-2";
        back2.setAttribute("aria-hidden", "true");
        stage.appendChild(back2);
      }
      if (remaining >= 1) {
        const back1 = document.createElement("div");
        back1.className = "quiz-stack-layer layer-1";
        back1.setAttribute("aria-hidden", "true");
        stage.appendChild(back1);
      }

      const qIdx = state.current;
      const q = data[qIdx];
      const chosenIdx = state.answered.has(qIdx) ? state.answered.get(qIdx) : null;

      const card = document.createElement("div");
      card.className = "quiz-stack-card";

      const title = document.createElement("div");
      title.className = "quiz-question-title";
      title.innerHTML = `<span class="quiz-q-num">Thẻ ${qIdx + 1}/${total}</span>${q.question}`;
      card.appendChild(title);

      const optionsWrap = document.createElement("div");
      optionsWrap.className = "quiz-options";

      const feedbackBox = document.createElement("div");
      feedbackBox.className = "quiz-feedback";

      function showFeedback(picked) {
        const isRight = picked === q.correct;
        const correctOpt = q.options[q.correct];
        const pickedOpt = q.options[picked];

        let summaryHtml = `
          <div class="quiz-feedback-status ${isRight ? "is-correct" : "is-wrong"}">
            ${
              isRight
                ? `✓ Chính xác! Đáp án đúng là ${letters[q.correct]}.`
                : `✗ Chưa đúng. Bạn chọn ${letters[picked]}, đáp án đúng là ${letters[q.correct]}.`
            }
          </div>
          <p class="quiz-feedback-main"><strong>Vì sao ${letters[q.correct]} đúng:</strong> ${correctOpt.explanation}</p>
        `;

        if (!isRight) {
          summaryHtml += `<p class="quiz-feedback-main"><strong>Vì sao ${letters[picked]} chưa đúng:</strong> ${pickedOpt.explanation}</p>`;
        }

        const otherHtml = q.options
          .map((o, idx) => {
            const prefix = idx === q.correct ? `✓ ${letters[idx]}` : `✗ ${letters[idx]}`;
            return `<li><strong>${prefix}:</strong> ${o.explanation}</li>`;
          })
          .join("");

        summaryHtml += `
          <details class="quiz-all-reasons">
            <summary>Xem giải thích đầy đủ cả ${q.options.length} phương án</summary>
            <ul>${otherHtml}</ul>
          </details>
        `;

        feedbackBox.innerHTML = summaryHtml;
        feedbackBox.classList.add("show");
      }

      q.options.forEach((opt, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.innerHTML = `
          <span class="quiz-opt-letter">${letters[optIdx]}</span>
          <span>${opt.text}</span>
        `;

        if (chosenIdx !== null) {
          btn.disabled = true;
          if (optIdx === q.correct) btn.classList.add("correct");
          else if (optIdx === chosenIdx) btn.classList.add("wrong");
        }

        btn.addEventListener("click", () => {
          if (state.answered.has(qIdx)) return;
          state.answered.set(qIdx, optIdx);
          updateScoreUI();
          renderStack();
        });

        optionsWrap.appendChild(btn);
      });

      card.appendChild(optionsWrap);
      if (chosenIdx !== null) {
        showFeedback(chosenIdx);
      }
      card.appendChild(feedbackBox);

      // Navigation footer inside card
      const navRow = document.createElement("div");
      navRow.className = "quiz-stack-actions";

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "btn";
      prevBtn.textContent = "← Thẻ trước";
      prevBtn.disabled = qIdx === 0;
      prevBtn.addEventListener("click", () => {
        if (state.current > 0) {
          state.current--;
          renderStack();
        }
      });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = chosenIdx !== null ? "btn btn-primary" : "btn";
      nextBtn.textContent = qIdx === total - 1 ? "Xem tổng kết →" : "Thẻ tiếp theo →";
      nextBtn.addEventListener("click", () => {
        if (qIdx === total - 1) {
          state.finished = true;
        } else {
          state.current++;
        }
        renderStack();
      });

      navRow.appendChild(prevBtn);
      navRow.appendChild(nextBtn);
      card.appendChild(navRow);

      stage.appendChild(card);
      container.appendChild(stage);
    }

    function resetQuiz() {
      state.current = 0;
      state.finished = false;
      state.answered.clear();
      updateScoreUI();
      renderStack();
    }

    updateScoreUI();
    renderStack();

    const resetBtn = document.getElementById("quizResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetQuiz);
    }
  }

  /* ------------------------------------------------------------------------
     4. Index Progress Dashboard Hydrator
     ------------------------------------------------------------------------ */
  function initIndexDashboard() {
    if (getCurrentPageId() !== "index") return;
    const progress = loadProgress();
    const lessonIds = ["01", "02", "03", "04", "05", "06", "07", "08", "09"];
    let completedLessons = 0;
    let totalAnswered = 0;
    let totalCorrect = 0;

    lessonIds.forEach((id) => {
      const p = progress[id];
      const statusEl = document.querySelector(`[data-lesson-status="${id}"]`);
      if (p && p.total > 0) {
        totalAnswered += p.answered;
        totalCorrect += p.correct;
        if (p.answered >= p.total) {
          completedLessons++;
          if (statusEl) {
            statusEl.textContent = `✓ Hoàn thành (${p.correct}/${p.total} đúng)`;
            statusEl.classList.add("done");
          }
        } else if (statusEl) {
          statusEl.textContent = `Đang làm (${p.answered}/${p.total} câu)`;
        }
      }
    });

    const summaryEl = document.getElementById("overallProgressText");
    const fillEl = document.getElementById("overallProgressFill");
    if (summaryEl && fillEl) {
      const pct = Math.round((completedLessons / lessonIds.length) * 100);
      summaryEl.textContent = `Đã hoàn thành bài tập ${completedLessons}/${lessonIds.length} bài (${pct}%) • Tổng điểm đã làm: ${totalCorrect}/${totalAnswered}`;
      fillEl.style.width = pct + "%";
    }

    const clearBtn = document.getElementById("resetAllProgressBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Mermaid Safe Init
     ------------------------------------------------------------------------ */
  function initMermaid() {
    if (window.mermaid) {
      window.mermaid.initialize({
        startOnLoad: true,
        theme: "base",
        themeVariables: {
          fontFamily: "'Be Vietnam Pro', sans-serif",
          fontSize: "15px",
          primaryColor: "#eff6ff",
          primaryTextColor: "#0f172a",
          primaryBorderColor: "#2563eb",
          lineColor: "#475569",
          secondaryColor: "#f5f3ff",
          tertiaryColor: "#f8fafc"
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initAccordions();
    initQuiz();
    initIndexDashboard();
    initMermaid();
  });
})();
