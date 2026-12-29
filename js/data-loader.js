/* ==========================================================================
   BYD 상담 허브 공통 데이터 로더 (js/data-loader.js)
   - data/version.json, vehicles.json, subsidies.json, finance.json 4종을 통합 로드
   - 작동 순서:
     1) file:// 직접 열기(로컬 테스트) → CORS 오류 방지를 위해 BYD_FALLBACK_DATA 사용
     2) 일반 웹(http/https) 및 Capacitor → fetch로 최신 JSON 병렬 로드 → 성공 시 localStorage 캐시 저장
     3) 네트워크 오류 / 오프라인 → localStorage 캐시 사용
     4) 캐시도 없음 → 화면에 명확한 안내 메시지 표시 (재시도 버튼 제공)
   ========================================================================== */
(function (global) {
  const CACHE_KEY = "byd_data_cache_v1";
  const DEFAULT_BASE_PATH = "./data";

  function readCache() {
    try {
      const raw = global.localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version && parsed.vehicles && parsed.subsidies && parsed.finance) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function writeCache(payload) {
    try {
      global.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  async function fetchJson(url, forceRefresh) {
    const reqUrl = forceRefresh ? `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}` : url;
    const res = await fetch(reqUrl, {
      cache: forceRefresh ? "no-store" : "default"
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} (${url})`);
    }
    return res.json();
  }

  function formatCachedTime(isoString) {
    if (!isoString) return "";
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return "";
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    return `${mm}.${dd} ${hh}:${mi}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let inFlightPromise = null;
  let lastLoadedResult = null;

  async function loadAll(options) {
    const opts = Object.assign({ forceRefresh: false, basePath: DEFAULT_BASE_PATH }, options);

    // 1. file:// 직접 열기 시 브라우저 CORS 차단 예방
    if (global.location && global.location.protocol === "file:") {
      if (global.BYD_FALLBACK_DATA) {
        const result = {
          ok: true,
          source: "file-fallback",
          version: global.BYD_FALLBACK_DATA.version,
          vehicles: global.BYD_FALLBACK_DATA.vehicles,
          subsidies: global.BYD_FALLBACK_DATA.subsidies,
          finance: global.BYD_FALLBACK_DATA.finance,
          cachedAt: null,
          message: "로컬 파일(file://) 열기 모드입니다. CORS 차단을 피해 내장 백업 데이터로 표시 중입니다."
        };
        lastLoadedResult = result;
        return result;
      }
      const errRes = {
        ok: false,
        source: "error",
        error: "로컬 파일(file://) 환경에서는 JSON 파일을 직접 읽을 수 없습니다. 로컬 웹 서버로 실행해 주세요."
      };
      lastLoadedResult = errRes;
      return errRes;
    }

    if (!opts.forceRefresh && inFlightPromise) {
      return inFlightPromise;
    }

    const base = opts.basePath.replace(/\/$/, "");

    inFlightPromise = (async () => {
      try {
        // 2. fetch로 4개 JSON 병렬 로드
        const [version, vehicles, subsidies, finance] = await Promise.all([
          fetchJson(`${base}/version.json`, opts.forceRefresh),
          fetchJson(`${base}/vehicles.json`, opts.forceRefresh),
          fetchJson(`${base}/subsidies.json`, opts.forceRefresh),
          fetchJson(`${base}/finance.json`, opts.forceRefresh)
        ]);

        const cachedAt = new Date().toISOString();
        const payload = { version, vehicles, subsidies, finance, cachedAt };
        writeCache(payload);

        const result = {
          ok: true,
          source: "network",
          version,
          vehicles,
          subsidies,
          finance,
          cachedAt,
          message: ""
        };
        lastLoadedResult = result;
        return result;
      } catch (networkErr) {
        // 3. 네트워크 오류 / 오프라인 → localStorage 캐시 사용
        const cached = readCache();
        if (cached) {
          const result = {
            ok: true,
            source: "cache",
            version: cached.version,
            vehicles: cached.vehicles,
            subsidies: cached.subsidies,
            finance: cached.finance,
            cachedAt: cached.cachedAt || null,
            message: `오프라인 상태입니다. 저장된 캐시 데이터(${formatCachedTime(cached.cachedAt) || "이전 버전"})로 표시 중입니다.`
          };
          lastLoadedResult = result;
          return result;
        }

        // 4. 캐시도 없음 → 화면 안내 메시지 반환
        const errRes = {
          ok: false,
          source: "error",
          error: "최신 데이터를 불러오지 못했고 저장된 오프라인 캐시도 없습니다. 네트워크 연결을 확인한 뒤 다시 시도해 주세요."
        };
        lastLoadedResult = errRes;
        return errRes;
      } finally {
        inFlightPromise = null;
      }
    })();

    return inFlightPromise;
  }

  async function refresh(options) {
    return loadAll(Object.assign({}, options, { forceRefresh: true }));
  }

  /**
   * 상단 '데이터 기준일 배지 + 최신 데이터 새로고침 버튼 + 공지 배너 + 오프라인/오류 안내' 공통 렌더링
   */
  function renderStatusBar(containerEl, result, options) {
    if (!containerEl) return;
    const opts = Object.assign({ onRefresh: null, showNotice: true }, options);

    if (!result || !result.ok) {
      const errText = (result && result.error) || "데이터를 불러오지 못했습니다.";
      containerEl.innerHTML = `
        <div class="byd-data-alert is-error" role="alert">
          <div class="byd-data-alert-text">⚠ ${escapeHtml(errText)}</div>
          <button type="button" class="byd-refresh-btn" data-role="refresh">다시 시도</button>
        </div>
      `;
      const retryBtn = containerEl.querySelector('[data-role="refresh"]');
      if (retryBtn && typeof opts.onRefresh === "function") {
        retryBtn.addEventListener("click", () => opts.onRefresh(retryBtn));
      }
      return;
    }

    const displayDate = (result.version && result.version.displayDate) || "기준일 미지정";
    const notice = result.version && result.version.notice;
    const isOffline = result.source === "cache";
    const isFallback = result.source === "file-fallback";

    let sourceChip = "";
    if (isOffline) {
      sourceChip = `<span class="byd-source-chip is-offline">오프라인 캐시</span>`;
    } else if (isFallback) {
      sourceChip = `<span class="byd-source-chip is-fallback">로컬 백업</span>`;
    }

    const noticeHtml = (opts.showNotice && notice && notice.enabled && notice.text)
      ? `<div class="byd-notice-banner is-${escapeHtml(notice.type || "info")}">
           <span class="byd-notice-dot" aria-hidden="true">안내</span>
           <span class="byd-notice-text">${escapeHtml(notice.text)}</span>
         </div>`
      : "";

    const statusAlertHtml = (isOffline || isFallback)
      ? `<div class="byd-data-alert ${isOffline ? "is-warning" : "is-info"}">${escapeHtml(result.message)}</div>`
      : "";

    containerEl.innerHTML = `
      <div class="byd-data-meta-bar">
        <div class="byd-data-badges">
          <span class="byd-date-badge">데이터 기준일: <strong>${escapeHtml(displayDate)}</strong></span>
          ${sourceChip}
        </div>
        <button type="button" class="byd-refresh-btn" data-role="refresh">↻ 최신 데이터 새로고침</button>
      </div>
      ${noticeHtml}
      ${statusAlertHtml}
    `;

    const btn = containerEl.querySelector('[data-role="refresh"]');
    if (btn && typeof opts.onRefresh === "function") {
      btn.addEventListener("click", () => opts.onRefresh(btn));
    }
  }

  function showToast(containerEl, msg, isError) {
    if (!containerEl) return;
    const existing = containerEl.querySelector(".byd-inline-toast");
    if (existing) existing.remove();
    const el = document.createElement("div");
    el.className = "byd-inline-toast" + (isError ? " is-error" : "");
    el.textContent = msg;
    containerEl.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 2800);
  }

  async function loadExtraJson(fileName, cacheKey, fallbackKey, options) {
    const opts = Object.assign({ forceRefresh: false, basePath: DEFAULT_BASE_PATH }, options);
    if (global.location && global.location.protocol === "file:") {
      if (global.BYD_FALLBACK_DATA && global.BYD_FALLBACK_DATA[fallbackKey]) {
        return { ok: true, source: "file-fallback", data: global.BYD_FALLBACK_DATA[fallbackKey] };
      }
      return { ok: false, source: "error", data: null };
    }
    const base = opts.basePath.replace(/\/$/, "");
    try {
      const data = await fetchJson(`${base}/${fileName}`, opts.forceRefresh);
      try {
        global.localStorage.setItem(cacheKey, JSON.stringify({ data, cachedAt: new Date().toISOString() }));
      } catch (e) {}
      return { ok: true, source: "network", data };
    } catch (err) {
      try {
        const raw = global.localStorage.getItem(cacheKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.data) {
            return { ok: true, source: "cache", data: parsed.data, cachedAt: parsed.cachedAt };
          }
        }
      } catch (e) {}
      if (global.BYD_FALLBACK_DATA && global.BYD_FALLBACK_DATA[fallbackKey]) {
        return { ok: true, source: "fallback", data: global.BYD_FALLBACK_DATA[fallbackKey] };
      }
      return { ok: false, source: "error", data: null };
    }
  }

  global.BydDataLoader = {
    CACHE_KEY,
    loadAll,
    refresh,
    loadExtraJson,
    readCache,
    getLastResult: () => lastLoadedResult,
    renderStatusBar,
    showToast
  };
})(window);
