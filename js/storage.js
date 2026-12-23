/* ==========================================================================
   BYD 상담 허브 기기 내부 저장소 관리 모듈 (js/storage.js)
   - localStorage 기반 영업사원 프로필(명함) 저장 · 불러오기 · 초기화
   - 카카오톡 오픈채팅 QR 이미지 Canvas 자동 축소(최대 240px 이하)
   - 견적서 · 할부 계산서 하단 담당자 명함 · 고정 면책 조항 · 미등록 배너 공통 렌더링
   - 외부 서버 전송 없이 현재 사용 중인 기기 내부에만 저장됩니다.
   ========================================================================== */
(function (global) {
  const PROFILE_KEY = "byd_sales_profile";

  // 프로필 미등록 시 상단 헤더 공백 방지용 기본 예시값 (공개 저장소 안전 더미 데이터)
  const LEGACY_HEADER_DEFAULT = {
    dealer: "BYD 공식 딜러",
    showroom: "OO전시장",
    name: "홍길동",
    title: "",
    phone: "010-1234-5678"
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    return "https://" + raw;
  }

  function normalizeProfile(rawObj) {
    if (!rawObj || typeof rawObj !== "object") return null;
    return {
      name: String(rawObj.name || "").trim(),
      title: String(rawObj.title || "").trim(),
      dealer: String(rawObj.dealer || "").trim(),
      showroom: String(rawObj.showroom || "").trim(),
      phone: String(rawObj.phone || "").trim(),
      kakaoLink: String(rawObj.kakaoLink || "").trim(),
      qrImage: typeof rawObj.qrImage === "string" ? rawObj.qrImage : "",
      tagline: String(rawObj.tagline || "").trim(),
      updatedAt: String(rawObj.updatedAt || "")
    };
  }

  function loadProfile() {
    try {
      const raw = global.localStorage.getItem(PROFILE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return normalizeProfile(parsed);
    } catch (e) {
      return null;
    }
  }

  function hasProfile(profile) {
    const p = profile !== undefined ? profile : loadProfile();
    if (!p) return false;
    return Boolean(p.name || p.title || p.dealer || p.showroom || p.phone || p.kakaoLink || p.qrImage || p.tagline);
  }

  function saveProfile(data) {
    const profile = normalizeProfile(data);
    profile.updatedAt = new Date().toISOString();
    try {
      global.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      return { ok: true, profile: profile };
    } catch (err) {
      const isQuota = err && (err.name === "QuotaExceededError" || err.code === 22);
      return {
        ok: false,
        error: isQuota
          ? "기기 저장 공간이 부족해 저장하지 못했습니다. QR 이미지를 삭제하거나 더 작은 이미지로 다시 시도해 주세요."
          : "프로필을 저장하는 중 오류가 발생했습니다."
      };
    }
  }

  function resetProfile() {
    try {
      global.localStorage.removeItem(PROFILE_KEY);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: "프로필 초기화 중 오류가 발생했습니다." };
    }
  }

  function formatDisplayName(profile) {
    if (!profile) return "";
    const parts = [profile.name, profile.title].filter(Boolean);
    return parts.join(" ");
  }

  /**
   * QR 이미지를 Canvas로 가로·세로 최대 240px 이하로 자동 축소해 Data URL로 반환
   */
  function resizeQrImage(file, maxSize) {
    const limit = maxSize || 240;
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith("image/")) {
        reject(new Error("이미지 파일(PNG, JPG, WebP 등)만 업로드할 수 있습니다."));
        return;
      }

      const reader = new FileReader();
      reader.onerror = () => reject(new Error("이미지 파일을 읽는 중 오류가 발생했습니다."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("이미지를 불러올 수 없습니다. 다른 파일로 시도해 주세요."));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w <= 0 || h <= 0) {
            reject(new Error("올바르지 않은 이미지 크기입니다."));
            return;
          }

          if (w > limit || h > limit) {
            if (w >= h) {
              h = Math.max(1, Math.round((h * limit) / w));
              w = limit;
            } else {
              w = Math.max(1, Math.round((w * limit) / h));
              h = limit;
            }
          }

          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          // 투명 PNG QR 코드도 인식률이 높도록 흰색 배경 채우기
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, w, h);

          // QR 선명도를 위해 PNG 우선 저장, 용량이 크면 JPEG로 자동 압축
          let dataUrl = canvas.toDataURL("image/png");
          if (dataUrl.length > 90000) {
            dataUrl = canvas.toDataURL("image/jpeg", 0.85);
          }

          const approxBytes = Math.round((dataUrl.length * 3) / 4);
          resolve({
            dataUrl: dataUrl,
            width: w,
            height: h,
            approxBytes: approxBytes
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * 견적서 · 할부 계산서 하단 담당자 명함 블록 HTML 생성 (A4 1페이지 콤팩트 규격)
   */
  function renderBusinessCardHtml(profile) {
    if (!hasProfile(profile)) return "";

    const fullName = formatDisplayName(profile) || "담당 영업사원";
    const orgParts = [profile.dealer, profile.showroom].filter(Boolean);
    const orgText = orgParts.join(" · ");
    const phoneText = profile.phone || "";
    const taglineText = profile.tagline || "";
    const safeKakaoUrl = sanitizeUrl(profile.kakaoLink);
    const hasQr = Boolean(profile.qrImage);

    const qrHtml = hasQr
      ? `<div class="byd-biz-qr">
           <img src="${escapeHtml(profile.qrImage)}" alt="카카오톡 상담 QR 코드" />
           <span>카톡 상담 QR</span>
         </div>`
      : "";

    const orgHtml = orgText ? `<span class="byd-biz-org">${escapeHtml(orgText)}</span>` : "";
    const phoneHtml = phoneText
      ? `<span class="byd-biz-phone">${escapeHtml(phoneText)}</span>`
      : "";
    const taglineHtml = taglineText
      ? `<p class="byd-biz-tagline">${escapeHtml(taglineText)}</p>`
      : "";
    const kakaoHtml = safeKakaoUrl
      ? `<div class="byd-biz-kakao">오픈채팅: <a href="${escapeHtml(safeKakaoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(profile.kakaoLink)}</a></div>`
      : "";

    return `
      <div class="byd-biz-card${hasQr ? " has-qr" : ""}">
        <div class="byd-biz-info">
          <div class="byd-biz-head">
            <span class="byd-biz-label">담당자</span>
            <strong class="byd-biz-name">${escapeHtml(fullName)}</strong>
            ${orgHtml}
          </div>
          <div class="byd-biz-meta">
            ${phoneHtml}
            ${kakaoHtml}
          </div>
          ${taglineHtml}
        </div>
        ${qrHtml}
      </div>
    `;
  }

  /**
   * 삭제·편집 불가 고정 면책 조항 HTML 생성 (version.json 데이터 기준일 자동 표시)
   */
  function renderDisclaimerHtml(displayDate) {
    const dateText = String(displayDate || "").trim() || "최신 기준일 확인 필요";
    return `
      <div class="byd-disclaimer-box" role="note" aria-label="고정 면책 조항">
        <span class="byd-disclaimer-date">※ 데이터 기준일: <strong>${escapeHtml(dateText)}</strong></span>
        <span>본 견적은 상담 참고용이며 실제 계약 시점의 공식 차량가, 지자체 보조금 잔여 현황 및 금융사 심사 결과에 따라 변동될 수 있습니다.</span>
      </div>
    `;
  }

  /**
   * 프로필 미등록 시 상단 안내 배너 렌더링 (인쇄/캡처/고객 보기 자동 숨김)
   */
  function renderProfilePromptBanner(containerEl, profile, settingsUrl) {
    if (!containerEl) return;
    const url = settingsUrl || "settings.html";
    if (hasProfile(profile)) {
      containerEl.innerHTML = "";
      containerEl.style.display = "none";
      return;
    }
    containerEl.style.display = "block";
    containerEl.innerHTML = `
      <div class="byd-profile-prompt no-print no-export hide-in-customer" role="status">
        <span class="byd-profile-prompt-text">담당자 명함을 등록하면 견적서에 자동 표시됩니다</span>
        <a class="byd-profile-prompt-btn" href="${escapeHtml(url)}">설정하기</a>
      </div>
    `;
  }

  /**
   * 상단 헤더 담당자 정보 표시용 값 반환 (미등록 시 기존 기본값 유지)
   */
  function getHeaderDisplayProfile(profile) {
    const p = profile !== undefined ? profile : loadProfile();
    if (!hasProfile(p)) {
      return Object.assign({}, LEGACY_HEADER_DEFAULT);
    }
    return {
      dealer: p.dealer || LEGACY_HEADER_DEFAULT.dealer,
      showroom: p.showroom || LEGACY_HEADER_DEFAULT.showroom,
      name: formatDisplayName(p) || LEGACY_HEADER_DEFAULT.name,
      phone: p.phone || LEGACY_HEADER_DEFAULT.phone
    };
  }

  // ===== 커스텀 금융 프리셋 (타 카드사 · 캐피탈 · 유예할부) 저장소 =====
  const PRESETS_KEY = "byd_finance_presets";

  function normalizePreset(raw) {
    if (!raw || typeof raw !== "object") return null;
    const repayType = ["equal-payment", "equal-principal", "deferred"].includes(raw.repayType)
      ? raw.repayType
      : "equal-payment";
    const months = Math.max(1, Math.min(120, parseInt(raw.months, 10) || 36));
    const annualRate = Math.max(0, Math.min(30, Number(raw.annualRate) || 0));
    const residualRate = repayType === "deferred"
      ? Math.max(0, Math.min(70, Number(raw.residualRate) || 0))
      : 0;
    const cashbackRate = Math.max(0, Math.min(20, Number(raw.cashbackRate) || 0));

    return {
      id: String(raw.id || ("preset_" + Date.now() + "_" + Math.floor(Math.random() * 1000))),
      name: String(raw.name || "내 금융 프리셋").trim(),
      provider: String(raw.provider || "기타 금융사").trim(),
      repayType: repayType,
      months: months,
      annualRate: Math.round(annualRate * 100) / 100,
      residualRate: Math.round(residualRate * 10) / 10,
      cashbackRate: Math.round(cashbackRate * 10) / 10,
      memo: String(raw.memo || "").trim(),
      updatedAt: new Date().toISOString()
    };
  }

  function loadPresets() {
    try {
      const raw = global.localStorage.getItem(PRESETS_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map(normalizePreset).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function writePresets(list) {
    try {
      global.localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
      return { ok: true, presets: list };
    } catch (err) {
      return { ok: false, error: "금융 프리셋 저장 공간이 부족하거나 저장에 실패했습니다." };
    }
  }

  function savePreset(presetInput) {
    const preset = normalizePreset(presetInput);
    if (!preset) return { ok: false, error: "올바르지 않은 프리셋 정보입니다." };
    const list = loadPresets();
    const idx = list.findIndex((item) => item.id === preset.id);
    if (idx >= 0) {
      list[idx] = preset;
    } else {
      list.push(preset);
    }
    const res = writePresets(list);
    return res.ok ? { ok: true, preset: preset, presets: list } : res;
  }

  function deletePreset(id) {
    const next = loadPresets().filter((item) => item.id !== id);
    return writePresets(next);
  }

  // ===== 견적 저장함 (기기 내부 localStorage 전용 · 최대 50건) =====
  const SAVED_QUOTES_KEY = "byd_saved_quotes";
  const MAX_SAVED_QUOTES = 50;

  function loadQuotes() {
    try {
      const raw = global.localStorage.getItem(SAVED_QUOTES_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")));
    } catch (e) {
      return [];
    }
  }

  function writeQuotes(list) {
    try {
      global.localStorage.setItem(SAVED_QUOTES_KEY, JSON.stringify(list));
      return { ok: true, quotes: list };
    } catch (err) {
      const isQuota = err && (err.name === "QuotaExceededError" || err.code === 22);
      return {
        ok: false,
        error: isQuota
          ? "기기 저장 공간이 부족합니다. 오래된 견적을 삭제한 뒤 다시 시도해 주세요."
          : "견적을 저장하는 중 오류가 발생했습니다."
      };
    }
  }

  function saveQuote(quoteObj) {
    if (!quoteObj || typeof quoteObj !== "object") {
      return { ok: false, error: "저장할 견적 정보가 올바르지 않습니다." };
    }
    const list = loadQuotes();
    if (list.length >= MAX_SAVED_QUOTES) {
      return {
        ok: false,
        error: `저장함이 가득 찼습니다(최대 ${MAX_SAVED_QUOTES}건). 사용하지 않는 견적을 삭제한 뒤 저장해 주세요.`
      };
    }
    const entry = Object.assign({}, quoteObj, {
      id: "quote_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
      savedAt: new Date().toISOString()
    });
    list.unshift(entry);
    const res = writeQuotes(list);
    return res.ok ? { ok: true, quote: entry, quotes: list } : res;
  }

  function duplicateQuote(id) {
    const list = loadQuotes();
    if (list.length >= MAX_SAVED_QUOTES) {
      return {
        ok: false,
        error: `저장함이 가득 찼습니다(최대 ${MAX_SAVED_QUOTES}건). 사용하지 않는 견적을 삭제한 뒤 복제해 주세요.`
      };
    }
    const src = list.find((item) => item.id === id);
    if (!src) return { ok: false, error: "복제할 견적을 찾지 못했습니다." };
    const copy = Object.assign({}, src, {
      id: "quote_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
      customerName: `${src.customerName || "VIP 고객님"} (복사본)`,
      savedAt: new Date().toISOString()
    });
    list.unshift(copy);
    const res = writeQuotes(list);
    return res.ok ? { ok: true, quote: copy, quotes: list } : res;
  }

  function deleteQuote(id) {
    const next = loadQuotes().filter((item) => item.id !== id);
    return writeQuotes(next);
  }

  function clearAllQuotes() {
    try {
      global.localStorage.removeItem(SAVED_QUOTES_KEY);
      return { ok: true, quotes: [] };
    } catch (e) {
      return { ok: false, error: "전체 삭제 중 오류가 발생했습니다." };
    }
  }

  /**
   * 기기 내부에 저장된 모든 앱 데이터(프로필 · 견적함 · 금융 프리셋 · JSON 캐시 · 세션 · 오프라인 캐시) 완전 초기화
   */
  async function clearAllAppData() {
    const removedKeys = [];
    const localKeys = [
      PROFILE_KEY,
      PRESETS_KEY,
      SAVED_QUOTES_KEY,
      "byd_data_cache_v1"
    ];
    try {
      localKeys.forEach((key) => {
        if (global.localStorage.getItem(key) !== null) {
          removedKeys.push(key);
        }
        global.localStorage.removeItem(key);
      });
    } catch (err) {
      return { ok: false, error: "저장소를 초기화하는 중 오류가 발생했습니다." };
    }

    try {
      global.sessionStorage.removeItem("byd_quote_bridge_v1");
    } catch (e) {}

    let clearedCaches = 0;
    try {
      if ("caches" in global && global.caches && typeof global.caches.keys === "function") {
        const cacheNames = await global.caches.keys();
        const targets = cacheNames.filter((name) => name.indexOf("byd-hub") === 0);
        await Promise.all(targets.map((name) => global.caches.delete(name)));
        clearedCaches = targets.length;
      }
    } catch (e) {}

    return { ok: true, removedKeys: removedKeys, clearedCaches: clearedCaches };
  }

  global.BydStorage = {
    PROFILE_KEY,
    PRESETS_KEY,
    SAVED_QUOTES_KEY,
    MAX_SAVED_QUOTES,
    LEGACY_HEADER_DEFAULT,
    loadProfile,
    hasProfile,
    saveProfile,
    resetProfile,
    formatDisplayName,
    getHeaderDisplayProfile,
    resizeQrImage,
    renderBusinessCardHtml,
    renderDisclaimerHtml,
    renderProfilePromptBanner,
    loadPresets,
    savePreset,
    deletePreset,
    loadQuotes,
    saveQuote,
    duplicateQuote,
    deleteQuote,
    clearAllQuotes,
    clearAllAppData
  };
})(window);
