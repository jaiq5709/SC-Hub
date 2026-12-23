/* ==========================================================================
   BYD 모델 안내 페이지 공통 동기화 헬퍼 (js/models-sync.js)
   - ../data/vehicles.json · version.json 데이터를 불러와 가격 및 기준일 자동 동기화
   - 이미지 미등록/오류 시 개발자 파일 경로 노출 없이 '차량 이미지 준비 중' 그래픽 표시
   ========================================================================== */
(function (global) {
  function formatManwon(won) {
    const num = Number(won);
    if (!isFinite(num) || num <= 0) return "출시 시 공개";
    const man = Math.round(num / 10000);
    return man.toLocaleString("ko-KR") + "만원";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildPreparingSvg() {
    return (
      '<svg class="prep-car-svg" viewBox="0 0 180 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M22 48L36 28C41 21 49 17 58 17H116C125 17 134 21 140 28L155 40C161 41 165 44 165 49V53C165 55.2 163.2 57 161 57H19C16.8 57 15 55.2 15 53V51C15 49.3 16.3 48 18 48H22Z" fill="#cbd5e1" fill-opacity="0.6" stroke="#64748b" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M44 33L53 23H112C119 23 125 26 130 33H44Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="48" cy="56" r="10.5" fill="#ffffff" stroke="#475569" stroke-width="2.4"/>' +
      '<circle cx="48" cy="56" r="4" fill="#94a3b8"/>' +
      '<circle cx="132" cy="56" r="10.5" fill="#ffffff" stroke="#475569" stroke-width="2.4"/>' +
      '<circle cx="132" cy="56" r="4" fill="#94a3b8"/>' +
      '</svg>'
    );
  }

  /**
   * 썸네일/대표 이미지 영역용 깔끔한 '차량 이미지 준비 중' 그래픽 카드 교체
   */
  function showThumbFallback(imgEl, label) {
    if (!imgEl || !imgEl.parentElement) return;
    const parent = imgEl.parentElement;
    imgEl.style.display = "none";
    if (parent.querySelector(".byd-img-prep-card")) return;

    const card = document.createElement("div");
    card.className = "byd-img-prep-card";
    card.innerHTML =
      buildPreparingSvg() +
      '<strong class="prep-title">차량 이미지 준비 중</strong>' +
      (label ? '<span class="prep-sub">' + escapeHtml(label) + '</span>' : '');
    parent.appendChild(card);
  }

  /**
   * 컬러 미리보기 스테이지용 '차량 이미지 준비 중' 그래픽 + 컬러 칩 렌더링
   */
  function renderColorStageFallback(containerEl, item) {
    if (!containerEl) return;
    const swatch = (item && item.swatch) || "#cbd5e1";
    const name = (item && (item.name || item.title)) || "";
    const en = (item && item.en) || "";

    containerEl.innerHTML =
      buildPreparingSvg() +
      '<div class="prep-badge">차량 이미지 준비 중</div>' +
      (name
        ? '<div class="prep-color-chip">' +
          '<span class="prep-color-dot" style="background:' + escapeHtml(swatch) + '"></span>' +
          '<strong>' + escapeHtml(name) + (en ? ' (' + escapeHtml(en) + ')' : '') + '</strong>' +
          '</div>'
        : '');
    containerEl.style.display = "flex";
  }

  function updateNoticeDate(displayDate) {
    if (!displayDate) return;
    document.querySelectorAll(".notice").forEach((el) => {
      el.innerHTML = el.innerHTML.replace(
        /\d{4}\.\d{2}\.\d{2}(\s*기준)?/g,
        displayDate.indexOf("기준") >= 0 ? displayDate : displayDate + " 기준"
      );
    });
  }

  async function loadModelData() {
    if (!global.BydDataLoader) return null;
    try {
      const res = await global.BydDataLoader.loadAll({ basePath: "../data" });
      if (!res || !res.ok || !res.vehicles) return null;
      return res;
    } catch (e) {
      return null;
    }
  }

  /**
   * 개별 모델 상세 페이지 (atto3, dolphin, seal, sealion6, sealion7, ti7) 가격·기준일 동기화
   */
  async function syncDetailPage(modelCode) {
    const res = await loadModelData();
    if (!res) return;

    const displayDate = res.version && res.version.displayDate;
    updateNoticeDate(displayDate);

    if (!modelCode || modelCode === "TI7") return;

    const trims = (res.vehicles.vehicles || []).filter((v) => v.model === modelCode);
    if (!trims.length) return;

    // 1. 상단 KPI 공식 시작가 / 공식 가격 갱신
    const minPrice = Math.min.apply(null, trims.map((t) => Number(t.price) || 0).filter((n) => n > 0));
    if (isFinite(minPrice) && minPrice > 0) {
      const suffix = trims.length > 1 ? "~" : "";
      document.querySelectorAll("#overview .kpi-card").forEach((card) => {
        const label = card.querySelector("span");
        const val = card.querySelector("strong");
        if (label && val && /공식\s*(시작가|가격)/.test(label.textContent)) {
          val.textContent = formatManwon(minPrice) + suffix;
        }
      });
    }

    // 2. 트림별 제원표 '공식 판매 가격' 행 동기화
    document.querySelectorAll("#specs tbody tr").forEach((tr) => {
      const th = tr.querySelector("th");
      if (!th || th.textContent.indexOf("공식 판매 가격") === -1) return;
      const tds = tr.querySelectorAll("td");
      trims.forEach((trimObj, idx) => {
        if (tds[idx]) {
          tds[idx].textContent = formatManwon(trimObj.price);
        }
      });
    });

    // 3. SEALION7 Dynamic AWD 복합 주행거리 동기화 (JSON 단일 소스 유지)
    if (modelCode === "SEALION7") {
      document.querySelectorAll("#specs tbody tr").forEach((tr) => {
        const th = tr.querySelector("th");
        if (!th || th.textContent.indexOf("복합 주행거리") === -1) return;
        const tds = tr.querySelectorAll("td");
        trims.forEach((trimObj, idx) => {
          if (tds[idx] && trimObj.range) {
            tds[idx].textContent = String(trimObj.range).replace(/km/i, "").trim();
          }
        });
      });
    }
  }

  /**
   * models/index.html 라인업 카드 가격·기준일 동기화
   */
  async function syncLineupPage() {
    const res = await loadModelData();
    if (!res) return;

    updateNoticeDate(res.version && res.version.displayDate);

    const vehicles = res.vehicles.vehicles || [];
    const minPriceMap = {};
    vehicles.forEach((v) => {
      const p = Number(v.price) || 0;
      if (p <= 0) return;
      if (!minPriceMap[v.model] || p < minPriceMap[v.model]) {
        minPriceMap[v.model] = p;
      }
    });

    const hrefToModel = {
      "sealion7.html": "SEALION7",
      "sealion6.html": "SEALION6",
      "dolphin.html": "DOLPHIN",
      "atto3.html": "ATTO3",
      "seal.html": "SEAL"
    };

    document.querySelectorAll(".model-card").forEach((card) => {
      const link = card.querySelector("a.card-link-area");
      if (!link) return;
      const code = hrefToModel[link.getAttribute("href")];
      if (!code || !minPriceMap[code]) return;
      const items = card.querySelectorAll(".spec-item");
      items.forEach((item) => {
        const label = item.querySelector("span");
        const val = item.querySelector("strong");
        if (label && val && label.textContent.indexOf("공식 가격") >= 0) {
          val.textContent = formatManwon(minPriceMap[code]) + "부터";
        }
      });
    });
  }

  global.BydModelsSync = {
    formatManwon,
    showThumbFallback,
    renderColorStageFallback,
    updateNoticeDate,
    loadModelData,
    syncDetailPage,
    syncLineupPage
  };
})(window);
