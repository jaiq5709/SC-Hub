/* ==========================================================================
   BYD 상담 허브 통합 캡처 · 공유 · 인쇄 어댑터 (js/export-share.js)
   - quote.html, installment.html, A안/B안 비교 화면의 캡처/공유/다운로드/인쇄 통합
   - 캡처 직전 대상 요소를 오프스크린 복제하고 .capture-a4-lock(794px · 고정 px 폰트)을
     적용해 갤럭시 큰 글씨 설정이나 좁은 모바일 화면에서도 일정한 1페이지 이미지 생성 보장
   - 공유 순서: Web Share API(카톡/문자/에어드롭) → 미지원 시 PNG 자동 다운로드
   ========================================================================== */
(function (global) {
  const CAPTURE_WIDTH_PX = 794;

  function ensureHtml2CanvasFn() {
    if (typeof global.html2canvas === "function") {
      return Promise.resolve(global.html2canvas);
    }
    if (typeof global.ensureHtml2Canvas === "function") {
      return global.ensureHtml2Canvas();
    }
    return Promise.reject(new Error("LOCAL_HTML2CANVAS_MISSING"));
  }

  function createLockedClone(targetEl, captureWidth) {
    const widthPx = captureWidth || CAPTURE_WIDTH_PX;
    const holder = document.createElement("div");
    holder.setAttribute("aria-hidden", "true");
    holder.style.position = "fixed";
    holder.style.left = "-99999px";
    holder.style.top = "0";
    holder.style.width = `${widthPx}px`;
    holder.style.background = "#ffffff";
    holder.style.zIndex = "-1";
    holder.style.pointerEvents = "none";

    const clone = targetEl.cloneNode(true);
    // cloneNode(true)는 런타임 select/input/textarea 값을 복사하지 못하므로 원본과 1:1 매칭해 먼저 복사
    const origSelects = targetEl.querySelectorAll("select");
    const cloneSelects = clone.querySelectorAll("select");
    origSelects.forEach((origSel, i) => {
      const cSel = cloneSelects[i];
      if (!cSel || !cSel.parentNode) return;
      const selectedOpt = origSel.options[origSel.selectedIndex];
      const text = selectedOpt ? selectedOpt.textContent : origSel.value;
      const span = document.createElement("span");
      span.className = origSel.className;
      span.textContent = text;
      span.style.display = "inline-block";
      cSel.parentNode.replaceChild(span, cSel);
    });

    const origInputs = targetEl.querySelectorAll("input.quote-meta-input");
    const cloneInputs = clone.querySelectorAll("input.quote-meta-input");
    origInputs.forEach((origInp, i) => {
      const cInp = cloneInputs[i];
      if (!cInp || !cInp.parentNode) return;
      const span = document.createElement("span");
      span.className = origInp.className;
      span.textContent = origInp.value || origInp.placeholder || "";
      span.style.display = "inline-block";
      cInp.parentNode.replaceChild(span, cInp);
    });

    const origTextareas = targetEl.querySelectorAll("textarea");
    const cloneTextareas = clone.querySelectorAll("textarea");
    origTextareas.forEach((origTa, i) => {
      const cTa = cloneTextareas[i];
      if (!cTa || !cTa.parentNode) return;
      const div = document.createElement("div");
      div.style.whiteSpace = "pre-wrap";
      div.style.fontSize = "12px";
      div.style.color = "#4e5968";
      div.style.lineHeight = "1.45";
      div.textContent = origTa.value || "";
      cTa.parentNode.replaceChild(div, cTa);
    });

    // 캡처 시 출력 제외 요소 정리
    clone.querySelectorAll(".no-print, .no-export, .hide-in-customer").forEach((el) => {
      el.remove();
    });

    // html2canvas가 오프스크린 position: sticky 셀을 밀어내지 않도록 static 강제 전환
    clone.querySelectorAll("th, td").forEach((cell) => {
      cell.style.position = "static";
      cell.style.left = "auto";
      cell.style.boxShadow = "none";
    });

    // 고정 794px · 고정 px 글자 크기 잠금 클래스 적용
    clone.classList.add("capture-a4-lock");
    clone.style.width = `${widthPx}px`;
    clone.style.maxWidth = `${widthPx}px`;
    clone.style.minWidth = `${widthPx}px`;

    holder.appendChild(clone);
    document.body.appendChild(holder);
    return { holder, clone };
  }

  /**
   * 대상 DOM 요소를 고정 794px(.capture-a4-lock) 비율로 캡처해 canvas 반환
   */
  async function captureToCanvas(targetEl, options) {
    if (!targetEl) throw new Error("CAPTURE_TARGET_MISSING");
    const opts = Object.assign({ scale: 2, width: CAPTURE_WIDTH_PX, backgroundColor: "#ffffff" }, options);
    const h2c = await ensureHtml2CanvasFn();

    let created = null;
    try {
      created = createLockedClone(targetEl, opts.width);
      // 레이아웃 및 이미지(Data URL QR 포함) 안정화 대기
      await new Promise((resolve) => setTimeout(resolve, 60));

      const canvas = await h2c(created.clone, {
        scale: opts.scale,
        width: opts.width,
        windowWidth: opts.width,
        backgroundColor: opts.backgroundColor,
        useCORS: true,
        logging: false
      });
      return canvas;
    } finally {
      if (created && created.holder && created.holder.parentNode) {
        created.holder.parentNode.removeChild(created.holder);
      }
    }
  }

  function canvasToBlob(canvas, mimeType) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob || null), mimeType || "image/png");
    });
  }

  function triggerDownloadDataUrl(dataUrl, filename) {
    const link = document.createElement("a");
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function triggerDownloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    triggerDownloadDataUrl(url, filename);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  /**
   * 이미지 공유(모바일 Web Share API 우선) → 미지원 환경 PNG 파일 다운로드 자동 전환
   */
  async function shareOrDownloadBlob(blob, filename, title) {
    const safeName = filename || "BYD_견적서.png";
    const shareTitle = title || "BYD 상담 견적서";

    // [CAPACITOR_SHARE_HOOK]
    // 추후 Capacitor 앱 패키징 시 아래와 같이 네이티브 Filesystem + Share 플러그인으로 교체합니다:
    // if (global.Capacitor && global.Capacitor.isNativePlatform && global.Capacitor.isNativePlatform()) {
    //   const { Filesystem, Share } = global.Capacitor.Plugins;
    //   const base64Data = await blobToBase64(blob);
    //   const saved = await Filesystem.writeFile({ path: safeName, data: base64Data, directory: "CACHE" });
    //   await Share.share({ title: shareTitle, files: [saved.uri] });
    //   return { ok: true, method: "capacitor" };
    // }

    if (blob && global.navigator && typeof global.navigator.share === "function") {
      try {
        const file = new File([blob], safeName, { type: blob.type || "image/png" });
        if (global.navigator.canShare && global.navigator.canShare({ files: [file] })) {
          await global.navigator.share({
            files: [file],
            title: shareTitle
          });
          return { ok: true, method: "web-share" };
        }
      } catch (err) {
        // 사용자가 공유 시트를 직접 닫은 경우 다운로드로 중복 실행하지 않음
        if (err && err.name === "AbortError") {
          return { ok: false, method: "cancelled" };
        }
      }
    }

    if (blob) {
      triggerDownloadBlob(blob, safeName);
      return { ok: true, method: "download" };
    }
    return { ok: false, method: "none" };
  }

  /**
   * 대상 요소를 캡처해 바로 공유(모바일) 또는 PNG 다운로드(PC) 실행
   */
  async function captureAndShare(targetEl, options) {
    const opts = Object.assign({ filename: "BYD_견적서.png", title: "BYD 상담 견적서", scale: 2 }, options);
    const canvas = await captureToCanvas(targetEl, opts);
    const blob = await canvasToBlob(canvas, "image/png");
    if (!blob) throw new Error("BLOB_CREATE_FAILED");
    const result = await shareOrDownloadBlob(blob, opts.filename, opts.title);
    return Object.assign({ width: canvas.width, height: canvas.height, blob: blob }, result);
  }

  /**
   * 로컬 html2pdf.bundle.min.js를 이용한 PDF 저장 (실패 시 인쇄 창 자동 전환)
   */
  async function savePdf(targetEl, options) {
    const opts = Object.assign({ filename: "BYD_견적서.pdf", width: CAPTURE_WIDTH_PX }, options);
    if (typeof global.html2pdf === "undefined") {
      printDocument(opts.filename.replace(/\.pdf$/i, ""));
      return { ok: true, method: "print-fallback" };
    }

    let created = null;
    try {
      created = createLockedClone(targetEl, opts.width);
      await new Promise((resolve) => setTimeout(resolve, 60));

      const pdfOpt = {
        margin: [6, 6, 6, 6],
        filename: opts.filename,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          width: opts.width,
          windowWidth: opts.width,
          backgroundColor: "#ffffff",
          useCORS: true,
          logging: false
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["avoid-all"] }
      };

      await global.html2pdf().set(pdfOpt).from(created.clone).save();
      return { ok: true, method: "html2pdf" };
    } finally {
      if (created && created.holder && created.holder.parentNode) {
        created.holder.parentNode.removeChild(created.holder);
      }
    }
  }

  /**
   * 브라우저 인쇄 / PDF 저장 보조 함수
   */
  function printDocument(tempTitle) {
    const prevTitle = document.title;
    try {
      if (tempTitle) document.title = tempTitle;
      global.focus();
      global.print();
    } catch (e) {
      alert("현재 브라우저에서 인쇄 창 열기가 제한되어 있습니다. 사진 저장 또는 PDF 저장 기능을 이용해 주세요.");
    } finally {
      if (tempTitle) {
        setTimeout(() => {
          document.title = prevTitle;
        }, 500);
      }
    }
  }

  function isMobileDevice() {
    const ua = (global.navigator && global.navigator.userAgent) || "";
    const isUaMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isIpadOs = global.navigator && global.navigator.platform === "MacIntel" && global.navigator.maxTouchPoints > 1;
    const isNarrowTouch = Boolean(
      global.matchMedia &&
      global.matchMedia("(pointer: coarse)").matches &&
      global.innerWidth <= 900
    );
    return isUaMobile || isIpadOs || isNarrowTouch;
  }

  function isIOSDevice() {
    const ua = (global.navigator && global.navigator.userAgent) || "";
    return /iPhone|iPad|iPod/i.test(ua) ||
      (global.navigator && global.navigator.platform === "MacIntel" && global.navigator.maxTouchPoints > 1);
  }

  global.BydExportShare = {
    CAPTURE_WIDTH_PX,
    isMobileDevice,
    isIOSDevice,
    captureToCanvas,
    canvasToBlob,
    shareOrDownloadBlob,
    captureAndShare,
    triggerDownloadDataUrl,
    triggerDownloadBlob,
    savePdf,
    printDocument
  };
})(window);
