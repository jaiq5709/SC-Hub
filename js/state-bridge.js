/* ==========================================================================
   BYD 상담 허브 페이지 간 조건 전달 브리지 (js/state-bridge.js)
   - quote.html → installment.html / charging.html 조건 자동 전달
   - sessionStorage(우선 저장) + URL 쿼리 파라미터(예비 지원)
   - 수신 페이지 상단에 "견적서 조건이 자동 반영되었습니다 [초기화]" 알림 배지 제공
   ========================================================================== */
(function (global) {
  const BRIDGE_KEY = "byd_quote_bridge_v1";

  // quote.html 트림명 → charging.html <select id="carModel"> 값 매핑
  const TRIM_TO_CHARGING_MAP = {
    "DOLPHIN": "DOLPHIN STANDARD",
    "DOLPHIN Active": "DOLPHIN ACTIVE",
    "ATTO3 Plus": "ATTO 3",
    "SEAL RWD 스탠다드": "SEAL RWD",
    "SEAL Plus RWD": "SEAL RWD",
    "SEAL Dynamic AWD": "SEAL AWD",
    "SEALION7 RWD": "SEALION 7 RWD",
    "SEALION7 Plus": "SEALION 7 RWD",
    "SEALION7 AWD": "SEALION 7 AWD",
    "SEALION6 FWD": "SEALION 6 FWD",
    "SEALION6 AWD": "SEALION 6 AWD"
  };

  function toNum(v) {
    const n = Number(v);
    return isNaN(n) ? 0 : Math.max(0, Math.round(n));
  }

  function mapTrimToChargingKey(trimId) {
    return TRIM_TO_CHARGING_MAP[trimId] || "SEALION 7 RWD";
  }

  function normalizePayload(raw) {
    if (!raw || typeof raw !== "object") return null;
    const trimId = String(raw.trimId || "").trim();
    const modelId = String(raw.modelId || "").trim();
    if (!trimId && !modelId && !raw.basePrice && !raw.netPrice) return null;

    const powertrain = String(raw.powertrain || (modelId === "SEALION6" ? "PHEV" : "EV")).toUpperCase();
    const basePrice = toNum(raw.basePrice);
    const netPrice = toNum(raw.netPrice || basePrice);
    const downPayment = toNum(raw.downPayment);
    const estimatedPrincipal = raw.estimatedPrincipal !== undefined
      ? toNum(raw.estimatedPrincipal)
      : Math.max(0, netPrice - downPayment);

    return {
      modelId: modelId,
      trimId: trimId,
      chargingModelKey: raw.chargingModelKey || mapTrimToChargingKey(trimId),
      powertrain: powertrain === "PHEV" ? "PHEV" : "EV",
      basePrice: basePrice,
      netPrice: netPrice,
      downPayment: downPayment,
      estimatedPrincipal: estimatedPrincipal,
      source: String(raw.source || "quote"),
      createdAt: String(raw.createdAt || new Date().toISOString())
    };
  }

  function save(payload) {
    const norm = normalizePayload(payload);
    if (!norm) return null;
    try {
      global.sessionStorage.setItem(BRIDGE_KEY, JSON.stringify(norm));
    } catch (e) {}
    return norm;
  }

  function readFromUrl() {
    try {
      const params = new URLSearchParams(global.location.search || "");
      if (params.get("from") !== "quote") return null;
      return normalizePayload({
        modelId: params.get("model") || "",
        trimId: params.get("trim") || "",
        chargingModelKey: params.get("car") || "",
        powertrain: params.get("pt") || "",
        basePrice: params.get("basePrice") || 0,
        netPrice: params.get("netPrice") || 0,
        downPayment: params.get("downPay") || 0,
        estimatedPrincipal: params.get("principal") || 0,
        source: "quote"
      });
    } catch (e) {
      return null;
    }
  }

  function load() {
    // 1) URL 파라미터 우선 확인 (공유 링크 / 직접 이동 대비)
    const fromUrl = readFromUrl();
    if (fromUrl) {
      try {
        global.sessionStorage.setItem(BRIDGE_KEY, JSON.stringify(fromUrl));
      } catch (e) {}
      return fromUrl;
    }

    // 2) sessionStorage 확인
    try {
      const raw = global.sessionStorage.getItem(BRIDGE_KEY);
      if (!raw) return null;
      return normalizePayload(JSON.parse(raw));
    } catch (e) {
      return null;
    }
  }

  function clear() {
    try {
      global.sessionStorage.removeItem(BRIDGE_KEY);
    } catch (e) {}
    try {
      if (global.history && global.history.replaceState && global.location.search) {
        const cleanUrl = global.location.pathname + (global.location.hash || "");
        global.history.replaceState(null, "", cleanUrl);
      }
    } catch (e) {}
  }

  function buildLink(targetPage, payload) {
    const norm = save(payload);
    if (!norm) return targetPage;
    const params = new URLSearchParams({
      from: "quote",
      model: norm.modelId,
      trim: norm.trimId,
      car: norm.chargingModelKey,
      pt: norm.powertrain,
      basePrice: String(norm.basePrice),
      netPrice: String(norm.netPrice),
      downPay: String(norm.downPayment),
      principal: String(norm.estimatedPrincipal)
    });
    return `${targetPage}?${params.toString()}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderAppliedBanner(containerEl, payload, onReset) {
    if (!containerEl) return;
    if (!payload) {
      containerEl.innerHTML = "";
      containerEl.style.display = "none";
      return;
    }
    const label = payload.trimId || payload.modelId || "견적서 조건";
    containerEl.style.display = "block";
    containerEl.innerHTML = `
      <div class="byd-bridge-banner no-print no-export hide-in-customer" role="status">
        <span class="byd-bridge-banner-text">
          ✓ <strong>견적서 조건이 자동 반영되었습니다</strong> (${escapeHtml(label)})
        </span>
        <button type="button" class="byd-bridge-reset-btn" data-role="bridge-reset">초기화</button>
      </div>
    `;
    const btn = containerEl.querySelector('[data-role="bridge-reset"]');
    if (btn && typeof onReset === "function") {
      btn.addEventListener("click", () => {
        clear();
        onReset();
      });
    }
  }

  // ===== 하나캐피탈 전용 독립 브리지 (삼성카드 BRIDGE_KEY와 완전 분리) =====
  const HANA_BRIDGE_KEY = "byd_hana_bridge_v1";

  function normalizeHanaPayload(raw) {
    if (!raw || typeof raw !== "object") return null;
    const modelId = String(raw.modelId || "").trim();
    const trimId = String(raw.trimId || "").trim();
    if (!modelId && !trimId && !raw.basePrice) return null;

    return {
      modelId: modelId,
      trimId: trimId,
      colorExt: String(raw.colorExt || "").trim(),
      colorInt: String(raw.colorInt || "").trim(),
      customerName: String(raw.customerName || "VIP 고객님").trim(),
      basePrice: toNum(raw.basePrice),
      optionPrice: toNum(raw.optionPrice),
      discountAmount: toNum(raw.discountAmount),
      subsidyAmount: toNum(raw.subsidyAmount),
      acqTax: raw.acqTax !== undefined ? toNum(raw.acqTax) : null,
      deliveryCost: raw.deliveryCost !== undefined ? toNum(raw.deliveryCost) : null,
      regCost: raw.regCost !== undefined ? toNum(raw.regCost) : null,
      downPayment: toNum(raw.downPayment),
      source: String(raw.source || "quote"),
      createdAt: String(raw.createdAt || new Date().toISOString())
    };
  }

  function saveHana(payload) {
    const norm = normalizeHanaPayload(payload);
    if (!norm) return null;
    try {
      global.sessionStorage.setItem(HANA_BRIDGE_KEY, JSON.stringify(norm));
    } catch (e) {}
    return norm;
  }

  function loadHana() {
    try {
      const params = new URLSearchParams(global.location.search || "");
      const from = params.get("from");
      const model = params.get("model") || "";
      if (from === "quote") {
        const fromUrl = normalizeHanaPayload({
          modelId: model,
          trimId: params.get("trim") || "",
          colorExt: params.get("ext") || "",
          colorInt: params.get("int") || "",
          customerName: params.get("cust") || "VIP 고객님",
          basePrice: params.get("basePrice") || 0,
          optionPrice: params.get("opt") || 0,
          discountAmount: params.get("disc") || 0,
          subsidyAmount: params.get("sub") || 0,
          acqTax: params.has("tax") ? params.get("tax") : undefined,
          deliveryCost: params.has("deliv") ? params.get("deliv") : undefined,
          regCost: params.has("reg") ? params.get("reg") : undefined,
          downPayment: params.get("downPay") || 0,
          source: "quote"
        });
        if (fromUrl) {
          try {
            global.sessionStorage.setItem(HANA_BRIDGE_KEY, JSON.stringify(fromUrl));
          } catch (e) {}
          return fromUrl;
        }
      } else if (model) {
        // 모델 상세페이지(?model=SEALION7 등) 직접 이동 시 차량만 반영
        return normalizeHanaPayload({
          modelId: model,
          source: "model"
        });
      }
    } catch (e) {}

    try {
      const raw = global.sessionStorage.getItem(HANA_BRIDGE_KEY);
      if (!raw) return null;
      return normalizeHanaPayload(JSON.parse(raw));
    } catch (e) {
      return null;
    }
  }

  function clearHana() {
    try {
      global.sessionStorage.removeItem(HANA_BRIDGE_KEY);
    } catch (e) {}
    try {
      if (global.history && global.history.replaceState && global.location.search) {
        const cleanUrl = global.location.pathname + (global.location.hash || "");
        global.history.replaceState(null, "", cleanUrl);
      }
    } catch (e) {}
  }

  function buildHanaLink(targetPage, payload) {
    const norm = saveHana(payload);
    if (!norm) return targetPage;
    const params = new URLSearchParams({
      from: "quote",
      model: norm.modelId,
      trim: norm.trimId,
      ext: norm.colorExt,
      int: norm.colorInt,
      cust: norm.customerName,
      basePrice: String(norm.basePrice),
      opt: String(norm.optionPrice),
      disc: String(norm.discountAmount),
      sub: String(norm.subsidyAmount),
      downPay: String(norm.downPayment)
    });
    if (norm.acqTax !== null) params.set("tax", String(norm.acqTax));
    if (norm.deliveryCost !== null) params.set("deliv", String(norm.deliveryCost));
    if (norm.regCost !== null) params.set("reg", String(norm.regCost));
    return `${targetPage}?${params.toString()}`;
  }

  global.BydStateBridge = {
    BRIDGE_KEY,
    HANA_BRIDGE_KEY,
    TRIM_TO_CHARGING_MAP,
    mapTrimToChargingKey,
    save,
    load,
    clear,
    buildLink,
    saveHana,
    loadHana,
    clearHana,
    buildHanaLink,
    renderAppliedBanner
  };
})(window);
