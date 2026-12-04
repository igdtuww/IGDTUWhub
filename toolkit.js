(() => {
  const TOOL_CATEGORIES = [
    { id: "pdf", label: "PDF Tools", icon: "fas fa-file-pdf" },
    { id: "image", label: "Image Tools", icon: "fas fa-images" },
    { id: "utility", label: "Daily Utilities", icon: "fas fa-tools" },
  ];

  const TOOL_LIST = [
    { id: "merge-pdf", name: "Merge PDF", icon: "fas fa-object-group", desc: "Combine PDFs in order", category: "pdf", catClass: "cat-pdf", keywords: "combine join append pdf" },
    { id: "split-pdf", name: "Split PDF", icon: "fas fa-cut", desc: "Extract pages or ZIP", category: "pdf", catClass: "cat-pdf", keywords: "extract trim pages remove" },
    { id: "compress-pdf", name: "Compress PDF", icon: "fas fa-compress-arrows-alt", desc: "Shrink large PDFs cleanly", category: "pdf", catClass: "cat-pdf", keywords: "reduce size shrink upload mb kb" },
    { id: "pdf-to-image", name: "PDF to Image", icon: "fas fa-file-image", desc: "Export pages as PNG/JPG", category: "pdf", catClass: "cat-pdf", keywords: "convert render picture page" },
    { id: "watermark", name: "Add Watermark", icon: "fas fa-stamp", desc: "Stamp PDFs & images", category: "pdf", catClass: "cat-pdf", keywords: "watermark stamp logo confidential draft pdf image" },
    { id: "compress-image", name: "Compress Image", icon: "fas fa-compress", desc: "Hit exact KB limits", category: "image", catClass: "cat-image", keywords: "resize jpg png webp shrink photo" },
    { id: "image-to-pdf", name: "Image to PDF", icon: "fas fa-images", desc: "Photos & scans to PDF", category: "image", catClass: "cat-image", keywords: "jpg png scan document create pdf" },
    { id: "qr-generator", name: "QR Generator", icon: "fas fa-qrcode", desc: "Instant downloadable QR", category: "utility", catClass: "cat-utility", keywords: "link wifi code scan png" },
    { id: "zip-creator", name: "ZIP Creator", icon: "fas fa-file-archive", desc: "Bundle files into ZIP", category: "utility", catClass: "cat-utility", keywords: "archive folder compress bundle" },
    { id: "file-renamer", name: "File Renamer", icon: "fas fa-edit", desc: "Single or batch rename", category: "utility", catClass: "cat-amber", keywords: "prefix suffix numbering bulk" },
    { id: "word-case", name: "Word & Case", icon: "fas fa-font", desc: "Word count & case fixer", category: "utility", catClass: "cat-amber", keywords: "character text uppercase title" },
  ];

  const TOOL_STORAGE_ORDER = "igdtuw_toolkit_order";
  const TOOL_STORAGE_PINS = "igdtuw_toolkit_pins";
  const TOOL_STORAGE_RECENT = "igdtuw_toolkit_recent";
  const TOOL_STORAGE_COLLAPSED = "igdtuw_toolkit_collapsed";

  const getStoredList = (key, fallback = []) => {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "null");
      return Array.isArray(raw) ? raw : fallback;
    } catch {
      return fallback;
    }
  };

  const setStoredList = (key, arr) => {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      // ignore storage quota errors
    }
  };

  const getOrderedToolList = () => {
    const defaultIds = TOOL_LIST.map((t) => t.id);
    const saved = getStoredList(TOOL_STORAGE_ORDER, []);
    const validSaved = saved.filter((id) => defaultIds.includes(id));
    const missing = defaultIds.filter((id) => !validSaved.includes(id));
    const mergedIds = [...validSaved, ...missing];
    return mergedIds.map((id) => TOOL_LIST.find((t) => t.id === id)).filter(Boolean);
  };

  const getPinnedToolIds = () => {
    const validIds = new Set(TOOL_LIST.map((t) => t.id));
    return getStoredList(TOOL_STORAGE_PINS, []).filter((id) => validIds.has(id));
  };

  const recordRecentTool = (toolId) => {
    if (!TOOL_LIST.some((t) => t.id === toolId)) return;
    const prev = getStoredList(TOOL_STORAGE_RECENT, []).filter((id) => id !== toolId);
    setStoredList(TOOL_STORAGE_RECENT, [toolId, ...prev].slice(0, 5));
  };

  window.getHomeToolkitQuickPicks = (limit = 6) => {
    const ordered = getOrderedToolList();
    const pins = getPinnedToolIds();
    const recents = getStoredList(TOOL_STORAGE_RECENT, []);
    const byId = new Map(ordered.map((t) => [t.id, t]));
    const picked = [];
    const seen = new Set();

    [...pins, ...recents, ...ordered.map((t) => t.id)].forEach((id) => {
      if (picked.length < limit && !seen.has(id) && byId.has(id)) {
        seen.add(id);
        picked.push({ ...byId.get(id), isPinned: pins.includes(id) });
      }
    });
    return picked;
  };

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatBytes = (bytes) => {
    if (!bytes || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
  };

  const downloadBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const splitFilename = (name) => {
    const lastDot = name.lastIndexOf(".");
    if (lastDot <= 0) return { base: name, ext: "" };
    return { base: name.slice(0, lastDot), ext: name.slice(lastDot) };
  };

  const resolveOutputName = (rawValue, fallbackBase, requiredExt = "") => {
    const cleaned = String(rawValue || "")
      .trim()
      .replace(/[\\/:*?"<>|]+/g, "_");
    if (!cleaned) {
      return requiredExt ? `${fallbackBase}${requiredExt}` : fallbackBase;
    }
    if (!requiredExt) return cleaned;
    return cleaned.toLowerCase().endsWith(requiredExt.toLowerCase())
      ? cleaned
      : `${cleaned}${requiredExt}`;
  };

  const bindAutoOutputName = (inputEl) => {
    if (!inputEl) return;
    inputEl.addEventListener("input", () => {
      inputEl.dataset.userEdited = inputEl.value.trim() ? "1" : "";
    });
  };

  const setDefaultOutputName = (inputEl, defaultName, forceReset = false) => {
    if (!inputEl) return;
    if (forceReset) inputEl.dataset.userEdited = "";
    if (!inputEl.dataset.userEdited) {
      inputEl.value = defaultName;
    }
  };

  const ensureUniqueName = (name, usedSet) => {
    if (!usedSet.has(name)) {
      usedSet.add(name);
      return name;
    }
    const { base, ext } = splitFilename(name);
    let counter = 2;
    while (usedSet.has(`${base} (${counter})${ext}`)) {
      counter++;
    }
    const unique = `${base} (${counter})${ext}`;
    usedSet.add(unique);
    return unique;
  };

  const setStatus = (el, msg, type = "info") => {
    if (!el) return;
    if (!msg) {
      el.innerHTML = "";
      return;
    }
    el.innerHTML = `<div class="calc-status-banner ${type}">${escapeHtml(msg)}</div>`;
  };

  const ensurePdfJsWorker = () => {
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
  };

  const parsePageRanges = (input, totalPages) => {
    const cleaned = (input || "").trim();
    if (!cleaned) throw new Error("Please enter at least one page or range (e.g. 1-3, 5).");
    const tokens = cleaned.split(",").map((t) => t.trim()).filter(Boolean);
    if (tokens.length === 0) throw new Error("Invalid page range format.");

    const selected = [];
    const seen = new Set();

    for (const token of tokens) {
      if (/^\d+$/.test(token)) {
        const pageNum = parseInt(token, 10);
        if (pageNum < 1 || pageNum > totalPages) {
          throw new Error(`Page ${pageNum} is out of range (1–${totalPages}).`);
        }
        if (!seen.has(pageNum)) {
          seen.add(pageNum);
          selected.push(pageNum - 1);
        }
      } else if (/^\d+\s*-\s*\d+$/.test(token)) {
        const [sStr, eStr] = token.split("-").map((x) => x.trim());
        const start = parseInt(sStr, 10);
        const end = parseInt(eStr, 10);
        if (start < 1 || end > totalPages || start > end) {
          throw new Error(`Invalid range "${token}". Use valid pages within 1–${totalPages}.`);
        }
        for (let p = start; p <= end; p++) {
          if (!seen.has(p)) {
            seen.add(p);
            selected.push(p - 1);
          }
        }
      } else {
        throw new Error(`Unrecognized token "${token}". Use formats like 1-3, 5.`);
      }
    }
    return selected;
  };

  const setupDropZone = (zoneEl, inputEl, onFiles) => {
    if (!zoneEl || !inputEl) return;
    zoneEl.addEventListener("click", () => inputEl.click());
    zoneEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        inputEl.click();
      }
    });
    inputEl.addEventListener("change", async () => {
      if (inputEl.files && inputEl.files.length > 0) {
        try {
          await onFiles(Array.from(inputEl.files));
        } finally {
          inputEl.value = "";
        }
      }
    });
    ["dragenter", "dragover"].forEach((evt) => {
      zoneEl.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        zoneEl.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      zoneEl.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        zoneEl.classList.remove("drag-over");
      });
    });
    zoneEl.addEventListener("drop", (e) => {
      const files = Array.from(e.dataTransfer?.files || []);
      if (files.length > 0) onFiles(files);
    });
  };

  const inferImageMime = (name = "") => {
    const ext = splitFilename(String(name).toLowerCase()).ext;
    const map = {
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".webp": "image/webp",
      ".gif": "image/gif",
      ".bmp": "image/bmp",
      ".svg": "image/svg+xml",
      ".avif": "image/avif",
    };
    return map[ext] || "";
  };

  const isSupportedImageFile = (file) =>
    Boolean(file) &&
    ((file.type && file.type.startsWith("image/")) ||
      /\.(png|jpe?g|webp|gif|bmp|avif|svg|heic|heif)$/i.test(file.name || ""));

  const loadImageViaSrc = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "sync";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image decode failed."));
      img.src = src;
    });

  const readBlobAsDataUrl = (blob) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("FileReader failed."));
      reader.readAsDataURL(blob);
    });

  const readBlobHeadAscii = async (blob, len = 32) => {
    try {
      const head = new Uint8Array(await blob.slice(0, len).arrayBuffer());
      return Array.from(head)
        .map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : " "))
        .join("")
        .toLowerCase();
    } catch {
      return "";
    }
  };

  const isHeicSignature = (ascii) => /ftyp(heic|heix|hevc|hevx|mif1|msf1)/.test(ascii || "");

  let heicLoaderPromise = null;
  const heicConvertedCache = new WeakMap();

  const ensureHeic2Any = () => {
    if (typeof window.heic2any === "function") return Promise.resolve(window.heic2any);
    if (heicLoaderPromise) return heicLoaderPromise;
    const cdns = [
      "https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js",
      "https://unpkg.com/heic2any@0.0.4/dist/heic2any.min.js",
    ];
    const loadScript = (url) =>
      new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = url;
        s.async = true;
        s.onload = () =>
          typeof window.heic2any === "function"
            ? resolve(window.heic2any)
            : reject(new Error("HEIC converter script did not initialize."));
        s.onerror = () => reject(new Error("Failed to load HEIC converter script."));
        document.head.appendChild(s);
      });
    heicLoaderPromise = (async () => {
      for (const url of cdns) {
        try {
          return await loadScript(url);
        } catch {
          // try next CDN
        }
      }
      heicLoaderPromise = null;
      throw new Error("Could not load HEIC converter library. Check your internet connection.");
    })();
    return heicLoaderPromise;
  };

  const convertHeicBlob = async (fileOrBlob, name) => {
    if (fileOrBlob && typeof fileOrBlob === "object" && heicConvertedCache.has(fileOrBlob)) {
      return heicConvertedCache.get(fileOrBlob);
    }
    const heic2any = await ensureHeic2Any();
    const heicInput = new Blob([fileOrBlob], { type: "image/heic" });
    const out = await heic2any({
      blob: heicInput,
      toType: "image/jpeg",
      quality: 0.94,
    });
    const converted = Array.isArray(out) ? out[0] : out;
    if (!(converted instanceof Blob) || converted.size === 0) {
      throw new Error(`Could not convert HEIC photo "${name}".`);
    }
    if (fileOrBlob && typeof fileOrBlob === "object") {
      heicConvertedCache.set(fileOrBlob, converted);
    }
    return converted;
  };

  const detectUnsupportedImageReason = async (blob, name) => {
    if (!blob || blob.size === 0) {
      return `"${name}" is empty (0 bytes).`;
    }
    const ascii = await readBlobHeadAscii(blob);
    if (isHeicSignature(ascii)) {
      return `Could not decode Apple HEIC/HEIF photo "${name}". Check your internet connection or try converting to JPG/PNG.`;
    }
    if (ascii.trimStart().startsWith("<!doctype") || ascii.trimStart().startsWith("<html")) {
      return `"${name}" is a webpage/HTML file, not a valid image.`;
    }
    return `Could not load image "${name}" — the file may be corrupted or in an unsupported format.`;
  };

  const decodeStandardBlobToImage = async (blob) => {
    // 1. Standard object URL decode
    const objUrl = URL.createObjectURL(blob);
    try {
      return await loadImageViaSrc(objUrl);
    } catch {
      // Continue to fallback decoders
    } finally {
      URL.revokeObjectURL(objUrl);
    }

    // 2. FileReader Data URL fallback (avoids blob: restrictions or stale handles)
    try {
      const dataUrl = await readBlobAsDataUrl(blob);
      if (dataUrl && dataUrl.startsWith("data:")) {
        return await loadImageViaSrc(dataUrl);
      }
    } catch {
      // Continue to ImageBitmap fallback
    }

    // 3. createImageBitmap fallback (handles certain EXIF/oversized PNG variants)
    if (typeof createImageBitmap === "function") {
      let bitmap = null;
      try {
        bitmap = await createImageBitmap(blob);
        const c = document.createElement("canvas");
        c.width = bitmap.width;
        c.height = bitmap.height;
        c.getContext("2d").drawImage(bitmap, 0, 0);
        const pngDataUrl = c.toDataURL("image/png");
        c.width = 0;
        c.height = 0;
        return await loadImageViaSrc(pngDataUrl);
      } catch {
        // Fall through
      } finally {
        if (bitmap && typeof bitmap.close === "function") bitmap.close();
      }
    }
    return null;
  };

  const loadImageElement = async (fileOrBlob, overrideName) => {
    const name = overrideName || fileOrBlob?.name || "image";
    if (fileOrBlob && typeof fileOrBlob === "object" && heicConvertedCache.has(fileOrBlob)) {
      const cachedImg = await decodeStandardBlobToImage(heicConvertedCache.get(fileOrBlob));
      if (cachedImg) return cachedImg;
    }

    const blob =
      fileOrBlob instanceof Blob && !fileOrBlob.type && inferImageMime(name)
        ? new Blob([fileOrBlob], { type: inferImageMime(name) })
        : fileOrBlob;

    const directImg = await decodeStandardBlobToImage(blob);
    if (directImg) return directImg;

    // 4. Apple HEIC/HEIF fallback decoder (even when renamed to .png/.jpg)
    const ascii = await readBlobHeadAscii(blob);
    const looksHeic =
      isHeicSignature(ascii) ||
      /\.(heic|heif)$/i.test(name) ||
      /image\/(heic|heif)/i.test(fileOrBlob?.type || "");

    if (looksHeic) {
      try {
        const jpegBlob = await convertHeicBlob(fileOrBlob, name);
        const heicImg = await decodeStandardBlobToImage(jpegBlob);
        if (heicImg) return heicImg;
      } catch (err) {
        throw new Error(err?.message || `Could not convert HEIC photo "${name}".`);
      }
    }

    throw new Error(await detectUnsupportedImageReason(blob, name));
  };

  const canvasToBlob = (canvas, mime, quality) =>
    new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    });

  const renderThumbFromImage = (img, maxDim = 160) => {
    const scale = Math.min(1, maxDim / Math.max(1, img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.naturalWidth * scale));
    c.height = Math.max(1, Math.round(img.naturalHeight * scale));
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const url = c.toDataURL("image/jpeg", 0.82);
    c.width = 0;
    c.height = 0;
    return { url, width: img.naturalWidth, height: img.naturalHeight };
  };

  const renderImageThumbMeta = async (file, maxDim = 160) => {
    try {
      const img = await loadImageElement(file);
      return renderThumbFromImage(img, maxDim);
    } catch {
      return { url: null, width: 0, height: 0 };
    }
  };

  const renderPdfPageThumb = async (arrayBuffer, pageNum = 1, maxW = 140) => {
    if (!window.pdfjsLib) return null;
    try {
      ensurePdfJsWorker();
      const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer.slice(0) }).promise;
      if (pageNum < 1 || pageNum > pdf.numPages) return null;
      const page = await pdf.getPage(pageNum);
      const baseVp = page.getViewport({ scale: 1 });
      const scale = Math.max(0.2, maxW / Math.max(1, baseVp.width));
      const vp = page.getViewport({ scale });
      const c = document.createElement("canvas");
      c.width = Math.floor(vp.width);
      c.height = Math.floor(vp.height);
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      const url = c.toDataURL("image/jpeg", 0.8);
      c.width = 0;
      c.height = 0;
      return url;
    } catch {
      return null;
    }
  };

  const fileThumbCache = new WeakMap();

  const ensureGenericFileThumb = async (file) => {
    if (!file) return null;
    if (fileThumbCache.has(file)) return fileThumbCache.get(file);
    let url = null;
    if (isSupportedImageFile(file)) {
      const m = await renderImageThumbMeta(file, 110);
      url = m.url;
    } else if ((file.name && file.name.toLowerCase().endsWith(".pdf")) || file.type === "application/pdf") {
      try {
        const buf = await file.arrayBuffer();
        url = await renderPdfPageThumb(buf, 1, 110);
      } catch {
        url = null;
      }
    }
    fileThumbCache.set(file, url);
    return url;
  };

  // ================= 1. MERGE PDF =================
  const renderMergePdf = (container) => {
    let filesList = [];

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-object-group"></i> Merge PDFs</h3>
          <p>Combine multiple PDF files in your exact order. Reorder files before merging.</p>
        </div>
        <div class="tool-dropzone" id="merge-drop" tabindex="0">
          <i class="fas fa-cloud-upload-alt"></i>
          <strong>Drop PDF files here or click to browse</strong>
          <span>Select 2 or more PDF files</span>
          <input type="file" id="merge-input" accept="application/pdf,.pdf" multiple hidden />
        </div>
        <div id="merge-file-list" class="tool-file-list"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Output Settings</div>
          <div class="tool-options-row">
            <div class="tool-field">
              <label for="merge-filename"><i class="fas fa-file-signature"></i> Output Filename</label>
              <input type="text" id="merge-filename" class="tool-input" value="merged-igdtuwhub.pdf" />
            </div>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="merge-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-layer-group"></i> Merge &amp; Download PDF
          </button>
          <button type="button" id="merge-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="merge-status"></div>
      </div>
    `;

    const dropEl = document.getElementById("merge-drop");
    const inputEl = document.getElementById("merge-input");
    const listEl = document.getElementById("merge-file-list");
    const runBtn = document.getElementById("merge-run-btn");
    const clearBtn = document.getElementById("merge-clear-btn");
    const statusEl = document.getElementById("merge-status");

    const renderList = () => {
      runBtn.disabled = filesList.length < 2;
      if (filesList.length === 0) {
        listEl.innerHTML = "";
        return;
      }
      listEl.innerHTML = filesList
        .map(
          (item, idx) => `
          <div class="tool-file-item">
            <div class="tool-file-meta">
              ${
                item.thumbUrl
                  ? `<img src="${item.thumbUrl}" alt="" class="tool-file-thumb" />`
                  : `<i class="fas fa-file-pdf" style="color:var(--accent-pink);"></i>`
              }
              <div>
                <div class="tool-file-name">${escapeHtml(item.file.name)}</div>
                <div class="tool-file-sub">${formatBytes(item.file.size)} &bull; ${item.pages} page(s)</div>
              </div>
            </div>
            <div class="tool-file-controls">
              <button type="button" class="tool-mini-btn" data-up="${idx}" ${idx === 0 ? "disabled" : ""} title="Move up"><i class="fas fa-arrow-up"></i></button>
              <button type="button" class="tool-mini-btn" data-down="${idx}" ${idx === filesList.length - 1 ? "disabled" : ""} title="Move down"><i class="fas fa-arrow-down"></i></button>
              <button type="button" class="tool-mini-btn danger" data-del="${idx}" title="Remove"><i class="fas fa-times"></i></button>
            </div>
          </div>
        `
        )
        .join("");

      listEl.querySelectorAll("[data-up]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = parseInt(b.dataset.up, 10);
          if (i > 0) {
            [filesList[i - 1], filesList[i]] = [filesList[i], filesList[i - 1]];
            renderList();
          }
        })
      );
      listEl.querySelectorAll("[data-down]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = parseInt(b.dataset.down, 10);
          if (i < filesList.length - 1) {
            [filesList[i], filesList[i + 1]] = [filesList[i + 1], filesList[i]];
            renderList();
          }
        })
      );
      listEl.querySelectorAll("[data-del]").forEach((b) =>
        b.addEventListener("click", () => {
          filesList.splice(parseInt(b.dataset.del, 10), 1);
          renderList();
        })
      );
    };

    setupDropZone(dropEl, inputEl, async (picked) => {
      if (!window.PDFLib) {
        setStatus(statusEl, "PDF library could not load. Please check your internet connection and reload.", "danger");
        return;
      }
      setStatus(statusEl, "");
      for (const file of picked) {
        if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
          setStatus(statusEl, `Skipped "${file.name}" (not a PDF file).`, "warning");
          continue;
        }
        try {
          const bytes = await file.arrayBuffer();
          const pdf = await window.PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
          const thumbUrl = await renderPdfPageThumb(bytes, 1, 120);
          filesList.push({ file, bytes, pages: pdf.getPageCount(), thumbUrl });
        } catch {
          setStatus(statusEl, `Could not read "${file.name}". It may be corrupted or password-protected.`, "danger");
        }
      }
      renderList();
    });

    clearBtn.addEventListener("click", () => {
      filesList = [];
      setStatus(statusEl, "");
      renderList();
    });

    runBtn.addEventListener("click", async () => {
      if (filesList.length < 2) return;
      runBtn.disabled = true;
      setStatus(statusEl, "Merging PDFs...", "info");
      try {
        const { PDFDocument } = window.PDFLib;
        const merged = await PDFDocument.create();
        for (const item of filesList) {
          const src = await PDFDocument.load(item.bytes, { ignoreEncryption: true });
          const copied = await merged.copyPages(src, src.getPageIndices());
          copied.forEach((p) => merged.addPage(p));
        }
        const outBytes = await merged.save();
        const outName = resolveOutputName(document.getElementById("merge-filename")?.value, "merged-igdtuwhub", ".pdf");
        downloadBlob(new Blob([outBytes], { type: "application/pdf" }), outName);
        setStatus(statusEl, `Merged ${filesList.length} PDFs (${merged.getPageCount()} pages) successfully!`, "success");
      } catch (err) {
        setStatus(statusEl, `Failed to merge: ${err.message}`, "danger");
      } finally {
        runBtn.disabled = filesList.length < 2;
      }
    });
  };

  // ================= 2. SPLIT PDF =================
  const renderSplitPdf = (container) => {
    let loaded = null;

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-cut"></i> Split PDF</h3>
          <p>Extract specific pages (e.g. 1-3, 5) or split every page into a ZIP archive.</p>
        </div>
        <div class="tool-dropzone" id="split-drop" tabindex="0">
          <i class="fas fa-file-pdf"></i>
          <strong>Drop a PDF file here or click to browse</strong>
          <span>Single PDF file</span>
          <input type="file" id="split-input" accept="application/pdf,.pdf" hidden />
        </div>
        <div id="split-file-info"></div>
        <div id="split-preview-grid" class="tool-source-thumbs"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Split Settings</div>
          <div class="tool-options-grid">
            <div class="tool-field">
              <label for="split-mode"><i class="fas fa-cut"></i> Split Mode</label>
              <select id="split-mode" class="tool-input">
                <option value="range">Extract custom page range (single PDF)</option>
                <option value="every">Split every page into separate PDFs (ZIP)</option>
              </select>
            </div>
            <div class="tool-field" id="split-range-wrap">
              <label for="split-pages"><i class="fas fa-list-ol"></i> Pages to Extract (e.g. 1-3, 5)</label>
              <input type="text" id="split-pages" class="tool-input" placeholder="e.g. 1-3, 5" />
            </div>
            <div class="tool-field">
              <label for="split-filename"><i class="fas fa-file-signature"></i> Output Filename</label>
              <input type="text" id="split-filename" class="tool-input" placeholder="Auto (e.g. notes_extracted.pdf)" />
            </div>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="split-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-cut"></i> Split &amp; Download
          </button>
          <button type="button" id="split-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="split-status"></div>
      </div>
    `;

    const dropEl = document.getElementById("split-drop");
    const inputEl = document.getElementById("split-input");
    const infoEl = document.getElementById("split-file-info");
    const previewGridEl = document.getElementById("split-preview-grid");
    const modeSelect = document.getElementById("split-mode");
    const rangeWrap = document.getElementById("split-range-wrap");
    const pagesInput = document.getElementById("split-pages");
    const splitNameInput = document.getElementById("split-filename");
    const runBtn = document.getElementById("split-run-btn");
    const clearBtn = document.getElementById("split-clear-btn");
    const statusEl = document.getElementById("split-status");

    bindAutoOutputName(splitNameInput);
    const syncSplitDefaultName = (forceReset = false) => {
      if (!loaded) {
        setDefaultOutputName(splitNameInput, "", true);
        return;
      }
      const { base } = splitFilename(loaded.file.name);
      const def = modeSelect.value === "range" ? `${base}_extracted.pdf` : `${base}_pages.zip`;
      setDefaultOutputName(splitNameInput, def, forceReset);
    };

    clearBtn.addEventListener("click", () => {
      loaded = null;
      infoEl.innerHTML = "";
      previewGridEl.innerHTML = "";
      pagesInput.value = "";
      setDefaultOutputName(splitNameInput, "", true);
      runBtn.disabled = true;
      setStatus(statusEl, "");
    });

    modeSelect.addEventListener("change", () => {
      rangeWrap.style.display = modeSelect.value === "range" ? "flex" : "none";
      syncSplitDefaultName();
    });

    setupDropZone(dropEl, inputEl, async (picked) => {
      const file = picked[0];
      if (!file) return;
      if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
        setStatus(statusEl, `Skipped "${file.name}" — please select a valid PDF file.`, "warning");
        return;
      }
      if (!window.PDFLib) {
        setStatus(statusEl, "PDF library unavailable. Check connection.", "danger");
        return;
      }
      try {
        const bytes = await file.arrayBuffer();
        const pdf = await window.PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
        loaded = { file, bytes, totalPages: pdf.getPageCount() };
        syncSplitDefaultName(true);
        infoEl.innerHTML = `<div class="tool-selected-pill"><i class="fas fa-file-pdf" style="color:var(--accent-pink);"></i> <strong>${escapeHtml(file.name)}</strong> &bull; ${formatBytes(file.size)} &bull; ${loaded.totalPages} pages <span class="tool-pill-hint">(Click page thumbnails below to pick pages)</span></div>`;
        pagesInput.value = `1-${Math.min(2, loaded.totalPages)}`;
        runBtn.disabled = false;
        setStatus(statusEl, "");

        // Render clickable visual page previews (first 16 pages)
        previewGridEl.innerHTML = "";
        if (window.pdfjsLib && loaded.totalPages > 0) {
          ensurePdfJsWorker();
          const pdfJsDoc = await window.pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
          const cap = Math.min(loaded.totalPages, 16);
          for (let p = 1; p <= cap; p++) {
            const page = await pdfJsDoc.getPage(p);
            const vpBase = page.getViewport({ scale: 1 });
            const scale = 110 / Math.max(1, vpBase.width);
            const vp = page.getViewport({ scale });
            const c = document.createElement("canvas");
            c.width = Math.floor(vp.width);
            c.height = Math.floor(vp.height);
            const ctx = c.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, c.width, c.height);
            await page.render({ canvasContext: ctx, viewport: vp }).promise;
            const thumbUrl = c.toDataURL("image/jpeg", 0.78);
            c.width = 0;
            c.height = 0;

            const card = document.createElement("button");
            card.type = "button";
            card.className = "split-thumb-card";
            card.dataset.pageNum = String(p);
            card.title = `Toggle page ${p} in range`;
            card.innerHTML = `<img src="${thumbUrl}" alt="Page ${p}" /><span>Page ${p}</span>`;
            card.addEventListener("click", () => {
              if (modeSelect.value !== "range") {
                modeSelect.value = "range";
                rangeWrap.style.display = "flex";
              }
              card.classList.toggle("picked");
              const pickedPages = Array.from(previewGridEl.querySelectorAll(".split-thumb-card.picked"))
                .map((el) => parseInt(el.dataset.pageNum, 10))
                .sort((a, b) => a - b);
              if (pickedPages.length > 0) {
                pagesInput.value = pickedPages.join(", ");
              }
            });
            previewGridEl.appendChild(card);
          }
          if (loaded.totalPages > cap) {
            const moreEl = document.createElement("div");
            moreEl.className = "split-more-pill";
            moreEl.textContent = `+${loaded.totalPages - cap} more pages`;
            previewGridEl.appendChild(moreEl);
          }
        }
      } catch {
        loaded = null;
        runBtn.disabled = true;
        infoEl.innerHTML = "";
        previewGridEl.innerHTML = "";
        setStatus(statusEl, "Could not load this PDF. Make sure it is valid and not password-locked.", "danger");
      }
    });

    runBtn.addEventListener("click", async () => {
      if (!loaded) return;
      runBtn.disabled = true;
      try {
        const { PDFDocument } = window.PDFLib;
        const src = await PDFDocument.load(loaded.bytes, { ignoreEncryption: true });
        const { base } = splitFilename(loaded.file.name);

        if (modeSelect.value === "range") {
          const indices = parsePageRanges(pagesInput.value, loaded.totalPages);
          setStatus(statusEl, `Extracting ${indices.length} page(s)...`, "info");
          const outDoc = await PDFDocument.create();
          const copied = await outDoc.copyPages(src, indices);
          copied.forEach((p) => outDoc.addPage(p));
          const outBytes = await outDoc.save();
          const outName = resolveOutputName(splitNameInput?.value, `${base}_extracted`, ".pdf");
          downloadBlob(new Blob([outBytes], { type: "application/pdf" }), outName);
          setStatus(statusEl, `Extracted ${indices.length} page(s) as "${outName}"!`, "success");
        } else {
          if (!window.JSZip) throw new Error("ZIP library unavailable.");
          const zip = new window.JSZip();
          const zipName = resolveOutputName(splitNameInput?.value, `${base}_pages`, ".zip");
          const entryBase = splitNameInput?.dataset.userEdited ? splitFilename(zipName).base || base : base;
          for (let i = 0; i < loaded.totalPages; i++) {
            setStatus(statusEl, `Splitting page ${i + 1} of ${loaded.totalPages}...`, "info");
            const single = await PDFDocument.create();
            const [page] = await single.copyPages(src, [i]);
            single.addPage(page);
            const pBytes = await single.save();
            zip.file(`${entryBase}_page_${String(i + 1).padStart(2, "0")}.pdf`, pBytes);
          }
          const zipBlob = await zip.generateAsync({ type: "blob" });
          downloadBlob(zipBlob, zipName);
          setStatus(statusEl, `Split all ${loaded.totalPages} pages into "${zipName}"!`, "success");
        }
      } catch (err) {
        setStatus(statusEl, err.message || "Error splitting PDF.", "danger");
      } finally {
        runBtn.disabled = false;
      }
    });
  };

  // ================= 3. COMPRESS PDF =================
  const renderCompressPdf = (container) => {
    let selectedFile = null;

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-compress-arrows-alt"></i> Compress PDF</h3>
          <p>Shrink large scanned PDFs or optimize PDF structure for college portal uploads.</p>
        </div>
        <div class="tool-dropzone" id="cpdf-drop" tabindex="0">
          <i class="fas fa-file-pdf"></i>
          <strong>Drop a PDF file here or click to browse</strong>
          <span>Works best on scanned notes &amp; image-heavy PDFs</span>
          <input type="file" id="cpdf-input" accept="application/pdf,.pdf" hidden />
        </div>
        <div id="cpdf-info"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Compression Settings</div>
          <div class="tool-options-grid">
            <div class="tool-field">
              <label for="cpdf-preset"><i class="fas fa-tachometer-alt"></i> Compression Mode</label>
              <select id="cpdf-preset" class="tool-input">
                <option value="balanced">Balanced (Clear &amp; compact)</option>
                <option value="strong">Strong (Smallest scan size)</option>
                <option value="lossless">Lossless Cleanup (Keeps text)</option>
                <option value="target">Target Max Size (KB / MB)</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="cpdf-target-val"><i class="fas fa-bullseye"></i> Target Size Limit (Optional)</label>
              <div class="tool-target-row">
                <input type="number" id="cpdf-target-val" class="tool-input" placeholder="e.g. 500" min="20" />
                <select id="cpdf-target-unit" class="tool-input tool-unit-select" aria-label="PDF size unit">
                  <option value="KB" selected>KB</option>
                  <option value="MB">MB</option>
                </select>
              </div>
            </div>
            <div class="tool-field">
              <label for="cpdf-filename"><i class="fas fa-file-signature"></i> Output Filename</label>
              <input type="text" id="cpdf-filename" class="tool-input" placeholder="Auto (e.g. notes_compressed.pdf)" />
            </div>
          </div>
          <div class="tool-preset-chips">
            <span class="tool-preset-label">Quick target:</span>
            <button type="button" class="tool-preset-chip" data-cpdf-preset="200:KB">200 KB</button>
            <button type="button" class="tool-preset-chip" data-cpdf-preset="500:KB">500 KB</button>
            <button type="button" class="tool-preset-chip" data-cpdf-preset="1:MB">1 MB</button>
            <button type="button" class="tool-preset-chip" data-cpdf-preset="2:MB">2 MB</button>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="cpdf-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-compress-arrows-alt"></i> Compress &amp; Download PDF
          </button>
          <button type="button" id="cpdf-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="cpdf-status"></div>
      </div>
    `;

    const dropEl = document.getElementById("cpdf-drop");
    const inputEl = document.getElementById("cpdf-input");
    const infoEl = document.getElementById("cpdf-info");
    const presetEl = document.getElementById("cpdf-preset");
    const targetValEl = document.getElementById("cpdf-target-val");
    const targetUnitEl = document.getElementById("cpdf-target-unit");
    const cpdfNameEl = document.getElementById("cpdf-filename");
    const runBtn = document.getElementById("cpdf-run-btn");
    const clearBtn = document.getElementById("cpdf-clear-btn");
    const statusEl = document.getElementById("cpdf-status");

    bindAutoOutputName(cpdfNameEl);

    targetValEl.addEventListener("input", () => {
      if (targetValEl.value.trim()) {
        presetEl.value = "target";
      }
    });

    container.querySelectorAll("[data-cpdf-preset]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const [v, u] = chip.dataset.cpdfPreset.split(":");
        targetValEl.value = v;
        targetUnitEl.value = u;
        presetEl.value = "target";
        container.querySelectorAll("[data-cpdf-preset]").forEach((c) => c.classList.toggle("active", c === chip));
      });
    });

    clearBtn.addEventListener("click", () => {
      selectedFile = null;
      infoEl.innerHTML = "";
      targetValEl.value = "";
      setDefaultOutputName(cpdfNameEl, "", true);
      container.querySelectorAll("[data-cpdf-preset]").forEach((c) => c.classList.remove("active"));
      runBtn.disabled = true;
      setStatus(statusEl, "");
    });

    setupDropZone(dropEl, inputEl, async (picked) => {
      const file = picked[0];
      if (!file) return;
      if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
        setStatus(statusEl, "Please select a valid PDF file.", "warning");
        return;
      }
      selectedFile = file;
      const { base } = splitFilename(file.name);
      setDefaultOutputName(cpdfNameEl, `${base}_compressed.pdf`, true);
      infoEl.innerHTML = `<div class="tool-selected-pill"><i class="fas fa-file-pdf" style="color:var(--accent-pink);"></i> <strong>${escapeHtml(file.name)}</strong> &bull; Original: ${formatBytes(file.size)}</div>`;
      runBtn.disabled = false;
      setStatus(statusEl, "");
      try {
        const buf = await file.arrayBuffer();
        const thumbUrl = await renderPdfPageThumb(buf, 1, 130);
        if (thumbUrl && selectedFile === file) {
          infoEl.innerHTML = `
            <div class="tool-selected-preview-card">
              <img src="${thumbUrl}" alt="Page 1 preview" />
              <div>
                <div class="tool-file-name">${escapeHtml(file.name)}</div>
                <div class="tool-file-sub">Original size: ${formatBytes(file.size)} &bull; Page 1 Preview</div>
              </div>
            </div>
          `;
        }
      } catch {
        // fallback already displayed
      }
    });

    runBtn.addEventListener("click", async () => {
      if (!selectedFile) return;
      runBtn.disabled = true;
      const mode = presetEl.value;
      const { base } = splitFilename(selectedFile.name);

      try {
        const buffer = await selectedFile.arrayBuffer();
        let outBlob = null;
        const targetNum = parseFloat(targetValEl.value);
        const targetBytes =
          !isNaN(targetNum) && targetNum > 0
            ? targetNum * (targetUnitEl.value === "MB" ? 1024 * 1024 : 1024)
            : 0;

        const renderPdfWithParams = async (pdfDoc, scale, quality, labelPrefix) => {
          const total = pdfDoc.numPages;
          const { jsPDF } = window.jspdf;
          let outPdf = null;
          for (let p = 1; p <= total; p++) {
            setStatus(statusEl, `${labelPrefix} page ${p} of ${total}...`, "info");
            const page = await pdfDoc.getPage(p);
            const origVp = page.getViewport({ scale: 1 });
            const renderVp = page.getViewport({ scale });

            const canvas = document.createElement("canvas");
            canvas.width = Math.floor(renderVp.width);
            canvas.height = Math.floor(renderVp.height);
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            await page.render({ canvasContext: ctx, viewport: renderVp }).promise;
            const imgData = canvas.toDataURL("image/jpeg", quality);

            const orient = origVp.width > origVp.height ? "l" : "p";
            if (!outPdf) {
              outPdf = new jsPDF({
                orientation: orient,
                unit: "pt",
                format: [origVp.width, origVp.height],
                compress: true,
              });
            } else {
              outPdf.addPage([origVp.width, origVp.height], orient);
            }
            outPdf.addImage(imgData, "JPEG", 0, 0, origVp.width, origVp.height, undefined, "FAST");
            canvas.width = 0;
            canvas.height = 0;
          }
          return outPdf.output("blob");
        };

        if (mode === "lossless") {
          if (!window.PDFLib) throw new Error("PDF-Lib unavailable.");
          setStatus(statusEl, "Optimizing PDF structure...", "info");
          const doc = await window.PDFLib.PDFDocument.load(buffer, { ignoreEncryption: true });
          const outBytes = await doc.save({ useObjectStreams: true });
          outBlob = new Blob([outBytes], { type: "application/pdf" });
        } else if (mode === "target" && targetBytes > 0) {
          if (!window.pdfjsLib || !window.jspdf) throw new Error("PDF compression libraries unavailable.");
          ensurePdfJsWorker();
          const pdfDoc = await window.pdfjsLib.getDocument({ data: buffer }).promise;
          if (pdfDoc.numPages === 0) throw new Error("PDF has 0 pages.");

          const tiers = [
            { scale: 1.35, quality: 0.65 },
            { scale: 1.05, quality: 0.48 },
            { scale: 0.85, quality: 0.35 },
            { scale: 0.72, quality: 0.25 },
            { scale: 0.58, quality: 0.18 },
          ];
          let smallest = null;
          for (let t = 0; t < tiers.length; t++) {
            const candidate = await renderPdfWithParams(
              pdfDoc,
              tiers[t].scale,
              tiers[t].quality,
              `Pass ${t + 1}/${tiers.length} — compressing`
            );
            if (!smallest || candidate.size < smallest.size) smallest = candidate;
            if (candidate.size <= targetBytes) {
              outBlob = candidate;
              break;
            }
          }
          if (!outBlob) outBlob = smallest;
        } else {
          if (!window.pdfjsLib || !window.jspdf) throw new Error("PDF compression libraries unavailable.");
          ensurePdfJsWorker();
          const scale = mode === "strong" ? 1.0 : 1.35;
          const quality = mode === "strong" ? 0.44 : 0.65;
          const pdfDoc = await window.pdfjsLib.getDocument({ data: buffer }).promise;
          if (pdfDoc.numPages === 0) throw new Error("PDF has 0 pages.");
          outBlob = await renderPdfWithParams(pdfDoc, scale, quality, "Compressing");
        }

        const savedPct = (((selectedFile.size - outBlob.size) / selectedFile.size) * 100).toFixed(1);
        const outName = resolveOutputName(cpdfNameEl?.value, `${base}_compressed`, ".pdf");
        downloadBlob(outBlob, outName);
        if (mode === "target" && targetBytes > 0 && outBlob.size > targetBytes) {
          setStatus(
            statusEl,
            `Downloaded (${formatBytes(outBlob.size)}) — smallest possible for ${selectedFile.name}, slightly above ${targetNum} ${targetUnitEl.value}.`,
            "warning"
          );
        } else if (outBlob.size < selectedFile.size) {
          setStatus(
            statusEl,
            `Done! ${formatBytes(selectedFile.size)} → ${formatBytes(outBlob.size)} (${savedPct}% smaller).`,
            "success"
          );
        } else {
          setStatus(
            statusEl,
            `Downloaded (${formatBytes(outBlob.size)}). Original PDF (${formatBytes(selectedFile.size)}) was already compact — try Strong mode or a smaller Target Size.`,
            "warning"
          );
        }
      } catch (err) {
        setStatus(statusEl, `Compression error: ${err.message}`, "danger");
      } finally {
        runBtn.disabled = false;
      }
    });
  };

  // ================= 4. COMPRESS IMAGE SIZE =================
  const renderCompressImage = (container) => {
    let sourceImages = [];
    let processedResults = [];
    let previewUrls = [];

    const revokePreviews = () => {
      previewUrls.forEach((u) => URL.revokeObjectURL(u));
      previewUrls = [];
    };

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-compress"></i> Compress Image Size</h3>
          <p>Reduce JPG, PNG, or WebP size or target an exact max KB limit for exam forms.</p>
        </div>
        <div class="tool-dropzone" id="cimg-drop" tabindex="0">
          <i class="fas fa-images"></i>
          <strong>Drop image(s) here or click to browse</strong>
          <span>Supports JPG, PNG, WebP (single or multiple)</span>
          <input type="file" id="cimg-input" accept="image/*,.heic,.heif,image/heic,image/heif" multiple hidden />
        </div>
        <div id="cimg-source-previews" class="tool-source-thumbs"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Image Compression Settings</div>
          <div class="tool-options-grid">
            <div class="tool-field">
              <label for="cimg-quality"><i class="fas fa-adjust"></i> Quality: <strong id="cimg-quality-val">75%</strong></label>
              <input type="range" id="cimg-quality" min="10" max="100" value="75" class="tool-input" />
            </div>
            <div class="tool-field">
              <label for="cimg-format"><i class="fas fa-file-image"></i> Output Format</label>
              <select id="cimg-format" class="tool-input">
                <option value="image/jpeg">JPEG (Smallest for photos)</option>
                <option value="image/webp">WebP (Modern &amp; compact)</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="cimg-maxwidth"><i class="fas fa-arrows-alt-h"></i> Max Width (Resize)</label>
              <select id="cimg-maxwidth" class="tool-input">
                <option value="0">Keep Original Dimensions</option>
                <option value="1920">1920 px (Full HD)</option>
                <option value="1280">1280 px (Web / Portal)</option>
                <option value="800">800 px (Compact)</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="cimg-target-val"><i class="fas fa-bullseye"></i> Target Max Size (Optional)</label>
              <div class="tool-target-row">
                <input type="number" id="cimg-target-val" class="tool-input" placeholder="e.g. 100" min="5" />
                <select id="cimg-target-unit" class="tool-input tool-unit-select" aria-label="Image size unit">
                  <option value="KB" selected>KB</option>
                  <option value="MB">MB</option>
                </select>
              </div>
            </div>
            <div class="tool-field">
              <label for="cimg-filename"><i class="fas fa-file-signature"></i> Output Name / ZIP Name</label>
              <input type="text" id="cimg-filename" class="tool-input" placeholder="Auto (keeps original + _compressed)" />
            </div>
          </div>
          <div class="tool-preset-chips">
            <span class="tool-preset-label">Quick target:</span>
            <button type="button" class="tool-preset-chip" data-cimg-preset="50:KB">50 KB</button>
            <button type="button" class="tool-preset-chip" data-cimg-preset="100:KB">100 KB</button>
            <button type="button" class="tool-preset-chip" data-cimg-preset="200:KB">200 KB</button>
            <button type="button" class="tool-preset-chip" data-cimg-preset="500:KB">500 KB</button>
            <button type="button" class="tool-preset-chip" data-cimg-preset="1:MB">1 MB</button>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="cimg-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-compress"></i> Compress Image(s)
          </button>
          <button type="button" id="cimg-zip-btn" class="add-subject-btn" style="width:auto; display:none;">
            <i class="fas fa-file-archive"></i> Download All (ZIP)
          </button>
          <button type="button" id="cimg-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="cimg-status"></div>
        <div id="cimg-results" class="tool-preview-grid"></div>
      </div>
    `;

    const dropEl = document.getElementById("cimg-drop");
    const inputEl = document.getElementById("cimg-input");
    const srcPreviewsEl = document.getElementById("cimg-source-previews");
    const qualitySlider = document.getElementById("cimg-quality");
    const qualityVal = document.getElementById("cimg-quality-val");
    const formatSel = document.getElementById("cimg-format");
    const maxWidthSel = document.getElementById("cimg-maxwidth");
    const targetValInput = document.getElementById("cimg-target-val");
    const targetUnitSel = document.getElementById("cimg-target-unit");
    const cimgNameEl = document.getElementById("cimg-filename");
    const runBtn = document.getElementById("cimg-run-btn");
    const zipBtn = document.getElementById("cimg-zip-btn");
    const clearBtn = document.getElementById("cimg-clear-btn");
    const statusEl = document.getElementById("cimg-status");
    const resultsEl = document.getElementById("cimg-results");

    bindAutoOutputName(cimgNameEl);
    const syncCimgDefaultName = (forceReset = false) => {
      if (sourceImages.length === 0) {
        setDefaultOutputName(cimgNameEl, "", true);
        return;
      }
      if (sourceImages.length === 1) {
        const mime = formatSel.value;
        const ext = mime === "image/png" ? ".png" : mime === "image/webp" ? ".webp" : ".jpg";
        const { base } = splitFilename(sourceImages[0].name);
        setDefaultOutputName(cimgNameEl, `${base}_compressed${ext}`, forceReset);
      } else {
        setDefaultOutputName(cimgNameEl, "compressed-images.zip", forceReset);
      }
    };
    formatSel.addEventListener("change", () => syncCimgDefaultName());

    container.querySelectorAll("[data-cimg-preset]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const [v, u] = chip.dataset.cimgPreset.split(":");
        targetValInput.value = v;
        targetUnitSel.value = u;
        container.querySelectorAll("[data-cimg-preset]").forEach((c) => c.classList.toggle("active", c === chip));
      });
    });

    clearBtn.addEventListener("click", () => {
      revokePreviews();
      sourceImages = [];
      processedResults = [];
      srcPreviewsEl.innerHTML = "";
      resultsEl.innerHTML = "";
      targetValInput.value = "";
      setDefaultOutputName(cimgNameEl, "", true);
      container.querySelectorAll("[data-cimg-preset]").forEach((c) => c.classList.remove("active"));
      zipBtn.style.display = "none";
      runBtn.disabled = true;
      setStatus(statusEl, "");
    });

    qualitySlider.addEventListener("input", () => {
      qualityVal.textContent = `${qualitySlider.value}%`;
    });

    const renderSourcePreviews = async () => {
      if (sourceImages.length === 0) {
        srcPreviewsEl.innerHTML = "";
        setDefaultOutputName(cimgNameEl, "", true);
        runBtn.disabled = true;
        return;
      }
      syncCimgDefaultName();
      runBtn.disabled = false;
      const metaList = await Promise.all(sourceImages.map((f) => renderImageThumbMeta(f, 150)));
      srcPreviewsEl.innerHTML = sourceImages
        .map((f, idx) => {
          const m = metaList[idx];
          return `
            <div class="tool-source-thumb-card">
              <button type="button" class="tool-thumb-remove" data-src-del="${idx}" title="Remove image"><i class="fas fa-times"></i></button>
              ${m.url ? `<img src="${m.url}" alt="${escapeHtml(f.name)}" />` : `<div class="tool-thumb-fallback"><i class="fas fa-image"></i></div>`}
              <div class="tool-source-thumb-name">${escapeHtml(f.name)}</div>
              <div class="tool-source-thumb-sub">${formatBytes(f.size)}${m.width ? ` &bull; ${m.width}×${m.height}` : ""}</div>
            </div>
          `;
        })
        .join("");

      srcPreviewsEl.querySelectorAll("[data-src-del]").forEach((btn) =>
        btn.addEventListener("click", () => {
          sourceImages.splice(parseInt(btn.dataset.srcDel, 10), 1);
          renderSourcePreviews();
        })
      );
    };

    setupDropZone(dropEl, inputEl, async (picked) => {
      const valid = picked.filter(isSupportedImageFile);
      if (valid.length === 0) {
        setStatus(statusEl, "Please select image files (JPG, PNG, WebP).", "warning");
        return;
      }
      sourceImages = valid;
      processedResults = [];
      revokePreviews();
      zipBtn.style.display = "none";
      resultsEl.innerHTML = "";
      const totalSz = valid.reduce((acc, f) => acc + f.size, 0);
      setStatus(statusEl, `${valid.length} image(s) (${formatBytes(totalSz)}) loaded.`, "info");
      await renderSourcePreviews();
    });

    const compressSingle = async (file, mime, quality, maxWidth, targetBytes) => {
      const img = await loadImageElement(file);
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      if (maxWidth > 0 && w > maxWidth) {
        h = Math.round((h * maxWidth) / w);
        w = maxWidth;
      }

      const drawAndExport = async (tw, th, q) => {
        const canvas = document.createElement("canvas");
        canvas.width = tw;
        canvas.height = th;
        const ctx = canvas.getContext("2d");
        if (mime === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, tw, th);
        }
        ctx.drawImage(img, 0, 0, tw, th);
        return canvasToBlob(canvas, mime, q);
      };

      let blob = await drawAndExport(w, h, quality);

      if (targetBytes > 0 && blob.size > targetBytes) {
        let effectiveMime = mime === "image/png" ? "image/jpeg" : mime;
        let low = 0.08;
        let high = 0.92;
        let bestBlob = blob;

        for (let iter = 0; iter < 6; iter++) {
          const mid = (low + high) / 2;
          const attempt = await (async () => {
            const c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            const ctx = c.getContext("2d");
            if (effectiveMime === "image/jpeg") {
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, w, h);
            }
            ctx.drawImage(img, 0, 0, w, h);
            return canvasToBlob(c, effectiveMime, mid);
          })();
          if (attempt.size <= targetBytes) {
            bestBlob = attempt;
            low = mid;
          } else {
            high = mid;
          }
        }

        // If even min quality is larger than targetBytes, scale dimensions down
        let scaleW = w;
        let scaleH = h;
        while (bestBlob.size > targetBytes && scaleW > 160) {
          scaleW = Math.round(scaleW * 0.8);
          scaleH = Math.round(scaleH * 0.8);
          const c = document.createElement("canvas");
          c.width = scaleW;
          c.height = scaleH;
          const ctx = c.getContext("2d");
          if (effectiveMime === "image/jpeg") {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, scaleW, scaleH);
          }
          ctx.drawImage(img, 0, 0, scaleW, scaleH);
          bestBlob = await canvasToBlob(c, effectiveMime, 0.6);
        }
        blob = bestBlob;
        mime = effectiveMime;
      }

      const ext = mime === "image/png" ? ".png" : mime === "image/webp" ? ".webp" : ".jpg";
      const { base } = splitFilename(file.name);
      return { blob, filename: `${base}_compressed${ext}`, origSize: file.size };
    };

    runBtn.addEventListener("click", async () => {
      if (sourceImages.length === 0) return;
      runBtn.disabled = true;
      processedResults = [];
      revokePreviews();
      resultsEl.innerHTML = "";
      const mime = formatSel.value;
      const quality = parseInt(qualitySlider.value, 10) / 100;
      const maxWidth = parseInt(maxWidthSel.value, 10) || 0;
      const targetNum = parseFloat(targetValInput.value);
      const targetBytes =
        !isNaN(targetNum) && targetNum > 0
          ? targetNum * (targetUnitSel.value === "MB" ? 1024 * 1024 : 1024)
          : 0;

      try {
        for (let i = 0; i < sourceImages.length; i++) {
          setStatus(statusEl, `Compressing image ${i + 1} of ${sourceImages.length}...`, "info");
          const res = await compressSingle(sourceImages[i], mime, quality, maxWidth, targetBytes);
          const extMatch = res.filename.match(/(\.[^.]+)$/);
          const outExt = extMatch ? extMatch[1] : ".jpg";
          if (sourceImages.length === 1 && cimgNameEl?.value.trim()) {
            res.filename = resolveOutputName(cimgNameEl.value, splitFilename(res.filename).base, outExt);
          } else if (sourceImages.length > 1 && cimgNameEl?.dataset.userEdited) {
            const customBase = splitFilename(resolveOutputName(cimgNameEl.value, "compressed", "")).base;
            if (customBase) res.filename = `${customBase}_${String(i + 1).padStart(2, "0")}${outExt}`;
          }
          processedResults.push(res);

          const previewUrl = URL.createObjectURL(res.blob);
          previewUrls.push(previewUrl);
          const diffRaw = res.origSize > 0 ? ((res.origSize - res.blob.size) / res.origSize) * 100 : 0;
          const diffPct = diffRaw.toFixed(1);
          const card = document.createElement("div");
          card.className = "tool-preview-card";
          card.innerHTML = `
            <img src="${previewUrl}" alt="${escapeHtml(res.filename)}" />
            <input type="text" class="tool-input tool-card-rename" data-cimg-rename="${i}" value="${escapeHtml(res.filename)}" aria-label="Output filename" />
            <div class="tool-preview-meta">${formatBytes(res.origSize)} → <strong>${formatBytes(res.blob.size)}</strong> (${diffRaw > 0 ? `-${diffPct}%` : `+${Math.abs(diffRaw).toFixed(1)}%`})</div>
            <button type="button" class="note-mini-btn save" data-dl-idx="${i}"><i class="fas fa-download"></i> Download</button>
          `;
          resultsEl.appendChild(card);
        }

        resultsEl.querySelectorAll("[data-cimg-rename]").forEach((inp) => {
          inp.addEventListener("input", () => {
            const item = processedResults[parseInt(inp.dataset.cimgRename, 10)];
            if (!item) return;
            const extMatch = item.filename.match(/(\.[^.]+)$/);
            const outExt = extMatch ? extMatch[1] : ".jpg";
            item.filename = resolveOutputName(inp.value, splitFilename(item.filename).base, outExt);
          });
        });

        resultsEl.querySelectorAll("[data-dl-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.dlIdx, 10);
            const item = processedResults[idx];
            if (item) downloadBlob(item.blob, item.filename);
          });
        });

        zipBtn.style.display = processedResults.length >= 2 ? "inline-flex" : "none";
        setStatus(statusEl, `Compressed ${processedResults.length} image(s) successfully!`, "success");
      } catch (err) {
        setStatus(statusEl, err.message || "Compression failed.", "danger");
      } finally {
        runBtn.disabled = false;
      }
    });

    zipBtn.addEventListener("click", async () => {
      if (!window.JSZip || processedResults.length === 0) return;
      const zip = new window.JSZip();
      const used = new Set();
      processedResults.forEach((item) => {
        zip.file(ensureUniqueName(item.filename, used), item.blob);
      });
      const blob = await zip.generateAsync({ type: "blob" });
      const zipName = resolveOutputName(cimgNameEl?.value, "compressed-images", ".zip");
      downloadBlob(blob, zipName);
    });
  };

  // ================= 5. IMAGE TO PDF =================
  const renderImageToPdf = (container) => {
    let images = [];

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-images"></i> Image to PDF</h3>
          <p>Turn assignment photos or screenshots into a clean multi-page PDF.</p>
        </div>
        <div class="tool-dropzone" id="i2p-drop" tabindex="0">
          <i class="fas fa-images"></i>
          <strong>Drop images here or click to browse</strong>
          <span>JPG, PNG, WebP — reorder pages below</span>
          <input type="file" id="i2p-input" accept="image/*,.heic,.heif,image/heic,image/heif" multiple hidden />
        </div>
        <div id="i2p-list" class="tool-file-list"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> PDF Layout Settings</div>
          <div class="tool-options-grid">
            <div class="tool-field">
              <label for="i2p-pagesize"><i class="fas fa-expand-arrows-alt"></i> Page Size</label>
              <select id="i2p-pagesize" class="tool-input">
                <option value="a4">A4 (Standard)</option>
                <option value="letter">US Letter</option>
                <option value="fit">Fit to Each Image</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="i2p-orient"><i class="fas fa-compass"></i> Orientation</label>
              <select id="i2p-orient" class="tool-input">
                <option value="auto">Auto (Match Image)</option>
                <option value="p">Portrait</option>
                <option value="l">Landscape</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="i2p-margin"><i class="fas fa-border-style"></i> Margin</label>
              <select id="i2p-margin" class="tool-input">
                <option value="20">Small (Recommended)</option>
                <option value="0">None (Full Bleed)</option>
                <option value="40">Wide</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="i2p-filename"><i class="fas fa-file-signature"></i> Output Filename</label>
              <input type="text" id="i2p-filename" class="tool-input" value="images-igdtuwhub.pdf" />
            </div>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="i2p-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-file-pdf"></i> Create &amp; Download PDF
          </button>
          <button type="button" id="i2p-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="i2p-status"></div>
      </div>
    `;

    const dropEl = document.getElementById("i2p-drop");
    const inputEl = document.getElementById("i2p-input");
    const listEl = document.getElementById("i2p-list");
    const runBtn = document.getElementById("i2p-run-btn");
    const clearBtn = document.getElementById("i2p-clear-btn");
    const statusEl = document.getElementById("i2p-status");

    const renderList = () => {
      runBtn.disabled = images.length === 0;
      if (images.length === 0) {
        listEl.innerHTML = "";
        return;
      }
      listEl.innerHTML = images
        .map(
          (item, idx) => `
          <div class="tool-file-item">
            <div class="tool-file-meta">
              ${
                item.thumbUrl
                  ? `<img src="${item.thumbUrl}" alt="" class="tool-file-thumb" />`
                  : `<i class="fas fa-image" style="color:var(--accent-blue);"></i>`
              }
              <div>
                <div class="tool-file-name">${escapeHtml(item.file.name)}</div>
                <div class="tool-file-sub">${formatBytes(item.file.size)}${item.width ? ` &bull; ${item.width}×${item.height}` : ""} &bull; Page ${idx + 1}</div>
              </div>
            </div>
            <div class="tool-file-controls">
              <button type="button" class="tool-mini-btn" data-up="${idx}" ${idx === 0 ? "disabled" : ""}><i class="fas fa-arrow-up"></i></button>
              <button type="button" class="tool-mini-btn" data-down="${idx}" ${idx === images.length - 1 ? "disabled" : ""}><i class="fas fa-arrow-down"></i></button>
              <button type="button" class="tool-mini-btn danger" data-del="${idx}"><i class="fas fa-times"></i></button>
            </div>
          </div>
        `
        )
        .join("");

      listEl.querySelectorAll("[data-up]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = parseInt(b.dataset.up, 10);
          if (i > 0) {
            [images[i - 1], images[i]] = [images[i], images[i - 1]];
            renderList();
          }
        })
      );
      listEl.querySelectorAll("[data-down]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = parseInt(b.dataset.down, 10);
          if (i < images.length - 1) {
            [images[i], images[i + 1]] = [images[i + 1], images[i]];
            renderList();
          }
        })
      );
      listEl.querySelectorAll("[data-del]").forEach((b) =>
        b.addEventListener("click", () => {
          images.splice(parseInt(b.dataset.del, 10), 1);
          renderList();
        })
      );
    };

    setupDropZone(dropEl, inputEl, async (picked) => {
      const valid = picked.filter(isSupportedImageFile);
      if (valid.length === 0) {
        setStatus(statusEl, "Please choose valid image files (JPG, PNG, WebP).", "warning");
        return;
      }

      setStatus(statusEl, `Loading ${valid.length} image(s)...`, "info");
      const added = [];
      const failedMsgs = [];
      for (const file of valid) {
        try {
          const buf = await file.arrayBuffer();
          const rawBlob = new Blob([buf], { type: file.type || inferImageMime(file.name) });
          const img = await loadImageElement(rawBlob, file.name);
          const sourceBlob = heicConvertedCache.get(rawBlob) || rawBlob;
          const meta = renderThumbFromImage(img, 120);
          added.push({ file, sourceBlob, thumbUrl: meta.url, width: meta.width, height: meta.height });
        } catch (err) {
          failedMsgs.push(err?.message || `Could not load image "${file.name}".`);
        }
      }

      if (added.length > 0) {
        images.push(...added);
        renderList();
      }
      if (failedMsgs.length > 0) {
        setStatus(statusEl, failedMsgs[0], added.length > 0 ? "warning" : "danger");
      } else {
        setStatus(statusEl, "");
      }
    });

    clearBtn.addEventListener("click", () => {
      images = [];
      setStatus(statusEl, "");
      renderList();
    });

    runBtn.addEventListener("click", async () => {
      if (!window.jspdf || images.length === 0) return;
      runBtn.disabled = true;
      const pageSizeMode = document.getElementById("i2p-pagesize").value;
      const orientMode = document.getElementById("i2p-orient").value;
      const margin = parseInt(document.getElementById("i2p-margin").value, 10) || 0;

      try {
        const { jsPDF } = window.jspdf;
        let doc = null;

        for (let i = 0; i < images.length; i++) {
          setStatus(statusEl, `Adding image ${i + 1} of ${images.length}...`, "info");
          const img = await loadImageElement(images[i].sourceBlob || images[i].file, images[i].file.name);

          const maxSide = 2400;
          const rasterScale = Math.min(1, maxSide / Math.max(1, img.naturalWidth, img.naturalHeight));
          const imgW = Math.max(1, Math.round(img.naturalWidth * rasterScale));
          const imgH = Math.max(1, Math.round(img.naturalHeight * rasterScale));

          const canvas = document.createElement("canvas");
          canvas.width = imgW;
          canvas.height = imgH;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, imgW, imgH);
          ctx.drawImage(img, 0, 0, imgW, imgH);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
          if (!dataUrl || dataUrl === "data:,") {
            throw new Error(`Could not encode image "${images[i].file.name}" for PDF.`);
          }

          const orient = orientMode === "auto" ? (imgW > imgH ? "l" : "p") : orientMode;

          if (pageSizeMode === "fit") {
            if (!doc) {
              doc = new jsPDF({ orientation: imgW > imgH ? "l" : "p", unit: "pt", format: [imgW + margin * 2, imgH + margin * 2] });
            } else {
              doc.addPage([imgW + margin * 2, imgH + margin * 2], imgW > imgH ? "l" : "p");
            }
            doc.addImage(dataUrl, "JPEG", margin, margin, imgW, imgH);
          } else {
            if (!doc) {
              doc = new jsPDF({ orientation: orient, unit: "pt", format: pageSizeMode });
            } else {
              doc.addPage(pageSizeMode, orient);
            }
            const pageW = doc.internal.pageSize.getWidth();
            const pageH = doc.internal.pageSize.getHeight();
            const availW = pageW - margin * 2;
            const availH = pageH - margin * 2;
            const scale = Math.min(availW / imgW, availH / imgH);
            const drawW = imgW * scale;
            const drawH = imgH * scale;
            const x = (pageW - drawW) / 2;
            const y = (pageH - drawH) / 2;
            doc.addImage(dataUrl, "JPEG", x, y, drawW, drawH);
          }
          canvas.width = 0;
          canvas.height = 0;
        }

        const i2pOutName = resolveOutputName(document.getElementById("i2p-filename")?.value, "images-igdtuwhub", ".pdf");
        doc.save(i2pOutName);
        setStatus(statusEl, `Created ${images.length}-page PDF "${i2pOutName}" successfully!`, "success");
      } catch (err) {
        setStatus(statusEl, err.message || "Failed to generate PDF.", "danger");
      } finally {
        runBtn.disabled = false;
      }
    });
  };

  // ================= 6. PDF TO IMAGE =================
  const renderPdfToImage = (container) => {
    let loadedFile = null;
    let totalPages = 0;
    let renderedItems = [];
    let previewUrls = [];

    const revokePreviews = () => {
      previewUrls.forEach((u) => URL.revokeObjectURL(u));
      previewUrls = [];
    };

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-file-image"></i> PDF to Image</h3>
          <p>Convert PDF pages into crisp PNG or JPG images and download individually or as ZIP.</p>
        </div>
        <div class="tool-dropzone" id="p2i-drop" tabindex="0">
          <i class="fas fa-file-pdf"></i>
          <strong>Drop a PDF file here or click to browse</strong>
          <span>Single PDF file</span>
          <input type="file" id="p2i-input" accept="application/pdf,.pdf" hidden />
        </div>
        <div id="p2i-info"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Export Settings</div>
          <div class="tool-options-grid">
            <div class="tool-field">
              <label for="p2i-format"><i class="fas fa-file-image"></i> Image Format</label>
              <select id="p2i-format" class="tool-input">
                <option value="image/png">PNG (Sharpest for diagrams)</option>
                <option value="image/jpeg">JPG (Smaller file size)</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="p2i-scale"><i class="fas fa-search-plus"></i> Resolution</label>
              <select id="p2i-scale" class="tool-input">
                <option value="1.5">Standard (1.5x)</option>
                <option value="2.0" selected>HD (2.0x)</option>
              </select>
            </div>
            <div class="tool-field">
              <label for="p2i-pages"><i class="fas fa-list-ol"></i> Pages (blank = all)</label>
              <input type="text" id="p2i-pages" class="tool-input" placeholder="All pages (e.g. 1-3, 5)" />
            </div>
            <div class="tool-field">
              <label for="p2i-filename"><i class="fas fa-file-signature"></i> Output Base / ZIP Name</label>
              <input type="text" id="p2i-filename" class="tool-input" placeholder="Auto (uses PDF filename)" />
            </div>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="p2i-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-magic"></i> Convert to Images
          </button>
          <button type="button" id="p2i-zip-btn" class="add-subject-btn" style="width:auto; display:none;">
            <i class="fas fa-file-archive"></i> Download All (ZIP)
          </button>
          <button type="button" id="p2i-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="p2i-status"></div>
        <div id="p2i-results" class="tool-preview-grid"></div>
      </div>
    `;

    const dropEl = document.getElementById("p2i-drop");
    const inputEl = document.getElementById("p2i-input");
    const infoEl = document.getElementById("p2i-info");
    const p2iNameEl = document.getElementById("p2i-filename");
    const runBtn = document.getElementById("p2i-run-btn");
    const zipBtn = document.getElementById("p2i-zip-btn");
    const clearBtn = document.getElementById("p2i-clear-btn");
    const statusEl = document.getElementById("p2i-status");
    const resultsEl = document.getElementById("p2i-results");

    bindAutoOutputName(p2iNameEl);

    clearBtn.addEventListener("click", () => {
      revokePreviews();
      loadedFile = null;
      totalPages = 0;
      renderedItems = [];
      infoEl.innerHTML = "";
      resultsEl.innerHTML = "";
      setDefaultOutputName(p2iNameEl, "", true);
      zipBtn.style.display = "none";
      runBtn.disabled = true;
      setStatus(statusEl, "");
    });

    setupDropZone(dropEl, inputEl, async (picked) => {
      const file = picked[0];
      if (!file) return;
      if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
        setStatus(statusEl, `Skipped "${file.name}" — please select a PDF file.`, "warning");
        return;
      }
      if (!window.pdfjsLib) {
        setStatus(statusEl, "PDF.js library unavailable. Check internet connection.", "danger");
        return;
      }
      try {
        ensurePdfJsWorker();
        const bytes = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: bytes }).promise;
        loadedFile = file;
        totalPages = pdf.numPages;
        renderedItems = [];
        setDefaultOutputName(p2iNameEl, splitFilename(file.name).base, true);
        revokePreviews();
        resultsEl.innerHTML = "";
        zipBtn.style.display = "none";
        const thumbUrl = await renderPdfPageThumb(bytes, 1, 130);
        if (thumbUrl) {
          infoEl.innerHTML = `
            <div class="tool-selected-preview-card">
              <img src="${thumbUrl}" alt="Page 1 preview" />
              <div>
                <div class="tool-file-name">${escapeHtml(file.name)}</div>
                <div class="tool-file-sub">${formatBytes(file.size)} &bull; ${totalPages} pages &bull; Page 1 Preview</div>
              </div>
            </div>
          `;
        } else {
          infoEl.innerHTML = `<div class="tool-selected-pill"><i class="fas fa-file-pdf"></i> <strong>${escapeHtml(file.name)}</strong> &bull; ${totalPages} pages</div>`;
        }
        runBtn.disabled = false;
        setStatus(statusEl, "");
      } catch {
        loadedFile = null;
        runBtn.disabled = true;
        setStatus(statusEl, "Could not read this PDF.", "danger");
      }
    });

    runBtn.addEventListener("click", async () => {
      if (!loadedFile) return;
      runBtn.disabled = true;
      renderedItems = [];
      revokePreviews();
      resultsEl.innerHTML = "";
      zipBtn.style.display = "none";

      const mime = document.getElementById("p2i-format").value;
      const ext = mime === "image/png" ? "png" : "jpg";
      const scale = parseFloat(document.getElementById("p2i-scale").value) || 2.0;
      const pagesStr = document.getElementById("p2i-pages").value.trim();

      try {
        ensurePdfJsWorker();
        const buffer = await loadedFile.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
        const pageIndices = pagesStr
          ? parsePageRanges(pagesStr, pdf.numPages)
          : Array.from({ length: pdf.numPages }, (_, i) => i);

        const { base } = splitFilename(loadedFile.name);
        const customBase = p2iNameEl?.value.trim()
          ? splitFilename(resolveOutputName(p2iNameEl.value, base, "")).base || base
          : base;

        for (let i = 0; i < pageIndices.length; i++) {
          const pageNum = pageIndices[i] + 1;
          setStatus(statusEl, `Rendering page ${pageNum} (${i + 1} of ${pageIndices.length})...`, "info");
          const page = await pdf.getPage(pageNum);
          const vp = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(vp.width);
          canvas.height = Math.floor(vp.height);
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          await page.render({ canvasContext: ctx, viewport: vp }).promise;
          const blob = await canvasToBlob(canvas, mime, 0.92);
          canvas.width = 0;
          canvas.height = 0;

          const filename = `${customBase}_page_${String(pageNum).padStart(2, "0")}.${ext}`;
          renderedItems.push({ blob, filename, ext: `.${ext}` });

          const url = URL.createObjectURL(blob);
          previewUrls.push(url);
          const card = document.createElement("div");
          card.className = "tool-preview-card";
          card.innerHTML = `
            <img src="${url}" alt="${escapeHtml(filename)}" />
            <input type="text" class="tool-input tool-card-rename" data-p2i-rename="${i}" value="${escapeHtml(filename)}" aria-label="Filename for page ${pageNum}" />
            <div class="tool-preview-meta">Page ${pageNum} &bull; ${formatBytes(blob.size)}</div>
            <button type="button" class="note-mini-btn save" data-p2i-dl="${i}"><i class="fas fa-download"></i> Download</button>
          `;
          resultsEl.appendChild(card);
        }

        resultsEl.querySelectorAll("[data-p2i-rename]").forEach((inp) =>
          inp.addEventListener("input", () => {
            const item = renderedItems[parseInt(inp.dataset.p2iRename, 10)];
            if (item) {
              item.filename = resolveOutputName(inp.value, splitFilename(item.filename).base, item.ext);
            }
          })
        );

        resultsEl.querySelectorAll("[data-p2i-dl]").forEach((b) =>
          b.addEventListener("click", () => {
            const item = renderedItems[parseInt(b.dataset.p2iDl, 10)];
            if (item) downloadBlob(item.blob, item.filename);
          })
        );

        zipBtn.style.display = renderedItems.length >= 2 ? "inline-flex" : "none";
        setStatus(statusEl, `Converted ${renderedItems.length} page(s) to ${ext.toUpperCase()}!`, "success");
      } catch (err) {
        setStatus(statusEl, err.message || "Conversion failed.", "danger");
      } finally {
        runBtn.disabled = false;
      }
    });

    zipBtn.addEventListener("click", async () => {
      if (!window.JSZip || renderedItems.length === 0) return;
      const zip = new window.JSZip();
      const used = new Set();
      renderedItems.forEach((it) => zip.file(ensureUniqueName(it.filename, used), it.blob));
      const zipBlob = await zip.generateAsync({ type: "blob" });
      const { base } = splitFilename(loadedFile?.name || "pdf");
      const zipName = p2iNameEl?.dataset.userEdited
        ? resolveOutputName(p2iNameEl.value, `${base}_images`, ".zip")
        : `${base}_images.zip`;
      downloadBlob(zipBlob, zipName);
    });
  };

  // ================= 7. QR CODE GENERATOR =================
  const renderQrGenerator = (container) => {
    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-qrcode"></i> QR Code Generator</h3>
          <p>Generate instant QR codes for links, portfolios, forms, email, or Wi-Fi.</p>
        </div>
        <div class="qr-layout">
          <div class="qr-controls">
            <div class="tool-field">
              <label for="qr-text">Link or Text</label>
              <input type="text" id="qr-text" class="tool-input" value="https://igdtuww.github.io/IGDTUWhub/" placeholder="Paste URL, text, mailto:, tel:..." />
            </div>
            <div class="qr-quick-templates">
              <button type="button" class="topic-pill" data-qr-tpl="https://">URL</button>
              <button type="button" class="topic-pill" data-qr-tpl="mailto:name@example.com">Email</button>
              <button type="button" class="topic-pill" data-qr-tpl="tel:+91">Phone</button>
              <button type="button" class="topic-pill" data-qr-tpl="WIFI:T:WPA;S:NetworkName;P:Password;;">Wi-Fi</button>
            </div>
            <div class="tool-options-grid">
              <div class="tool-field">
                <label for="qr-size">Size: <strong id="qr-size-val">260 px</strong></label>
                <input type="range" id="qr-size" min="180" max="440" step="20" value="260" style="accent-color:var(--accent-blue);" />
              </div>
              <div class="tool-field">
                <label for="qr-fg">Foreground</label>
                <input type="color" id="qr-fg" value="#121212" class="tool-color-input" />
              </div>
              <div class="tool-field">
                <label for="qr-bg">Background</label>
                <input type="color" id="qr-bg" value="#ffffff" class="tool-color-input" />
              </div>
              <div class="tool-field">
                <label for="qr-filename"><i class="fas fa-file-signature"></i> Output Filename</label>
                <input type="text" id="qr-filename" class="tool-input" value="igdtuwhub-qr.png" />
              </div>
            </div>
            <button type="button" id="qr-download-btn" class="calculate-btn">
              <i class="fas fa-download"></i> Download QR (PNG)
            </button>
            <div id="qr-status"></div>
          </div>
          <div class="qr-preview-box">
            <canvas id="qr-canvas"></canvas>
          </div>
        </div>
      </div>
    `;

    const textEl = document.getElementById("qr-text");
    const sizeEl = document.getElementById("qr-size");
    const sizeValEl = document.getElementById("qr-size-val");
    const fgEl = document.getElementById("qr-fg");
    const bgEl = document.getElementById("qr-bg");
    const canvas = document.getElementById("qr-canvas");
    const dlBtn = document.getElementById("qr-download-btn");
    const statusEl = document.getElementById("qr-status");

    const updateQr = () => {
      sizeValEl.textContent = `${sizeEl.value} px`;
      if (!window.QRious) {
        setStatus(statusEl, "QR library could not load. Check your connection.", "danger");
        return;
      }
      const val = textEl.value.trim();
      if (!val) {
        setStatus(statusEl, "Enter text or URL to generate a QR code.", "warning");
        return;
      }
      setStatus(statusEl, "");
      new window.QRious({
        element: canvas,
        value: val,
        size: parseInt(sizeEl.value, 10),
        foreground: fgEl.value,
        background: bgEl.value,
        level: "M",
      });
    };

    [textEl, sizeEl, fgEl, bgEl].forEach((el) => el.addEventListener("input", updateQr));
    container.querySelectorAll("[data-qr-tpl]").forEach((btn) =>
      btn.addEventListener("click", () => {
        textEl.value = btn.dataset.qrTpl;
        textEl.focus();
        updateQr();
      })
    );

    dlBtn.addEventListener("click", () => {
      if (!textEl.value.trim()) return;
      const qrOutName = resolveOutputName(document.getElementById("qr-filename")?.value, "igdtuwhub-qr", ".png");
      canvas.toBlob((blob) => {
        if (blob) downloadBlob(blob, qrOutName);
      }, "image/png");
    });

    updateQr();
  };

  // ================= 8. ZIP CREATOR =================
  const renderZipCreator = (container) => {
    let files = [];

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-file-archive"></i> ZIP Creator</h3>
          <p>Bundle assignments, code, PDFs, and images into a single .zip archive.</p>
        </div>
        <div class="tool-dropzone" id="zip-drop" tabindex="0">
          <i class="fas fa-folder-plus"></i>
          <strong>Drop any files here or click to add</strong>
          <span>You can add files from multiple folders</span>
          <input type="file" id="zip-input" multiple hidden />
        </div>
        <div id="zip-file-list" class="tool-file-list"></div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Archive Settings</div>
          <div class="tool-options-row">
            <div class="tool-field">
              <label for="zip-filename"><i class="fas fa-file-archive"></i> Archive Name</label>
              <input type="text" id="zip-filename" class="tool-input" value="igdtuwhub-bundle.zip" />
            </div>
          </div>
        </div>
        <div class="tool-actions-bar">
          <button type="button" id="zip-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-file-archive"></i> Create &amp; Download ZIP
          </button>
          <button type="button" id="zip-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="zip-status"></div>
      </div>
    `;

    const dropEl = document.getElementById("zip-drop");
    const inputEl = document.getElementById("zip-input");
    const listEl = document.getElementById("zip-file-list");
    const runBtn = document.getElementById("zip-run-btn");
    const clearBtn = document.getElementById("zip-clear-btn");
    const statusEl = document.getElementById("zip-status");

    const renderList = () => {
      runBtn.disabled = files.length === 0;
      if (files.length === 0) {
        listEl.innerHTML = "";
        return;
      }
      const totalSize = files.reduce((s, f) => s + f.size, 0);
      listEl.innerHTML =
        `<div class="tool-list-summary">${files.length} file(s) &bull; Total ${formatBytes(totalSize)}</div>` +
        files
          .map(
            (f, idx) => `
          <div class="tool-file-item">
            <div class="tool-file-meta">
              ${
                fileThumbCache.get(f)
                  ? `<img src="${fileThumbCache.get(f)}" alt="" class="tool-file-thumb" />`
                  : `<i class="fas fa-file" style="color:var(--accent-blue);"></i>`
              }
              <div>
                <div class="tool-file-name">${escapeHtml(f.name)}</div>
                <div class="tool-file-sub">${formatBytes(f.size)}</div>
              </div>
            </div>
            <button type="button" class="tool-mini-btn danger" data-zip-del="${idx}" title="Remove"><i class="fas fa-times"></i></button>
          </div>
        `
          )
          .join("");

      listEl.querySelectorAll("[data-zip-del]").forEach((b) =>
        b.addEventListener("click", () => {
          files.splice(parseInt(b.dataset.zipDel, 10), 1);
          renderList();
        })
      );
    };

    setupDropZone(dropEl, inputEl, async (picked) => {
      files.push(...picked);
      setStatus(statusEl, "");
      await Promise.all(picked.map((f) => ensureGenericFileThumb(f)));
      renderList();
    });

    clearBtn.addEventListener("click", () => {
      files = [];
      setStatus(statusEl, "");
      renderList();
    });

    runBtn.addEventListener("click", async () => {
      if (!window.JSZip || files.length === 0) return;
      runBtn.disabled = true;
      try {
        const zip = new window.JSZip();
        const used = new Set();
        files.forEach((f) => {
          zip.file(ensureUniqueName(f.name, used), f);
        });
        const blob = await zip.generateAsync(
          { type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } },
          (meta) => {
            setStatus(statusEl, `Compressing ZIP... ${Math.round(meta.percent)}%`, "info");
          }
        );
        const zipName = resolveOutputName(document.getElementById("zip-filename")?.value, "igdtuwhub-bundle", ".zip");
        downloadBlob(blob, zipName);
        setStatus(statusEl, `ZIP ready! (${formatBytes(blob.size)})`, "success");
      } catch (err) {
        setStatus(statusEl, err.message || "Failed to create ZIP.", "danger");
      } finally {
        runBtn.disabled = false;
      }
    });
  };

  // ================= 9. FILE RENAMER =================
  const renderFileRenamer = (container) => {
    let files = [];
    let manualNames = [];

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-edit"></i> File Renamer</h3>
          <p>Rename a single file directly or batch-rename multiple files into a clean ZIP.</p>
        </div>
        <div class="tool-dropzone" id="ren-drop" tabindex="0">
          <i class="fas fa-file-signature"></i>
          <strong>Drop 1 or more files here or click to browse</strong>
          <span>1 file downloads directly &bull; Multiple files download as ZIP</span>
          <input type="file" id="ren-input" multiple hidden />
        </div>
        <div class="tool-settings-panel">
          <div class="tool-settings-heading"><i class="fas fa-sliders-h"></i> Rename Rules</div>
          <div class="tool-options-grid">
            <div class="tool-field">
              <label for="ren-mode"><i class="fas fa-cog"></i> Rename Mode</label>
              <select id="ren-mode" class="tool-input">
                <option value="batch">Batch Rules (Prefix / Replace / Numbering)</option>
                <option value="manual">Manual (Edit each filename)</option>
              </select>
            </div>
            <div class="tool-field ren-batch-field">
              <label for="ren-prefix"><i class="fas fa-caret-right"></i> Prefix</label>
              <input type="text" id="ren-prefix" class="tool-input" placeholder="e.g. IGDTUW_" />
            </div>
            <div class="tool-field ren-batch-field">
              <label for="ren-suffix"><i class="fas fa-caret-left"></i> Suffix (before extension)</label>
              <input type="text" id="ren-suffix" class="tool-input" placeholder="e.g. _final" />
            </div>
            <div class="tool-field ren-batch-field">
              <label for="ren-find"><i class="fas fa-search"></i> Find text</label>
              <input type="text" id="ren-find" class="tool-input" placeholder="Text to replace" />
            </div>
            <div class="tool-field ren-batch-field">
              <label for="ren-replace"><i class="fas fa-exchange-alt"></i> Replace with</label>
              <input type="text" id="ren-replace" class="tool-input" placeholder="Replacement" />
            </div>
            <div class="tool-field ren-batch-field">
              <label for="ren-case"><i class="fas fa-font"></i> Case Style</label>
              <select id="ren-case" class="tool-input">
                <option value="keep">Keep Original</option>
                <option value="lower">lowercase</option>
                <option value="upper">UPPERCASE</option>
                <option value="snake">snake_case_clean</option>
              </select>
            </div>
            <div class="tool-field ren-batch-field">
              <label><input type="checkbox" id="ren-seq" style="accent-color:var(--accent-blue);" /> Sequential Number (_01, _02...)</label>
              <input type="number" id="ren-start" class="tool-input" value="1" min="0" placeholder="Start number" />
            </div>
            <div class="tool-field" id="ren-zip-wrap" style="display:none;">
              <label for="ren-zipname"><i class="fas fa-file-archive"></i> Output ZIP Name (2+ files)</label>
              <input type="text" id="ren-zipname" class="tool-input" value="renamed-files.zip" />
            </div>
          </div>
        </div>
        <div id="ren-list" class="tool-file-list"></div>
        <div class="tool-actions-bar">
          <button type="button" id="ren-run-btn" class="calculate-btn" disabled>
            <i class="fas fa-download"></i> Download Renamed File(s)
          </button>
          <button type="button" id="ren-clear-btn" class="add-subject-btn" style="width:auto;">
            <i class="fas fa-trash-alt"></i> Clear
          </button>
        </div>
        <div id="ren-status"></div>
      </div>
    `;

    const dropEl = document.getElementById("ren-drop");
    const inputEl = document.getElementById("ren-input");
    const modeEl = document.getElementById("ren-mode");
    const prefixEl = document.getElementById("ren-prefix");
    const suffixEl = document.getElementById("ren-suffix");
    const findEl = document.getElementById("ren-find");
    const replaceEl = document.getElementById("ren-replace");
    const caseEl = document.getElementById("ren-case");
    const seqEl = document.getElementById("ren-seq");
    const startEl = document.getElementById("ren-start");
    const renZipWrapEl = document.getElementById("ren-zip-wrap");
    const renZipNameEl = document.getElementById("ren-zipname");
    const listEl = document.getElementById("ren-list");
    const runBtn = document.getElementById("ren-run-btn");
    const clearBtn = document.getElementById("ren-clear-btn");
    const statusEl = document.getElementById("ren-status");

    const computeBatchName = (origName, index) => {
      const { base, ext } = splitFilename(origName);
      let newBase = base;
      const findTxt = findEl.value;
      if (findTxt) {
        newBase = newBase.split(findTxt).join(replaceEl.value);
      }
      if (caseEl.value === "lower") newBase = newBase.toLowerCase();
      else if (caseEl.value === "upper") newBase = newBase.toUpperCase();
      else if (caseEl.value === "snake") newBase = newBase.trim().replace(/\s+/g, "_").toLowerCase();

      const parsedStart = parseInt(startEl.value, 10);
      const startNum = Number.isNaN(parsedStart) ? 1 : parsedStart;
      const seqSuffix = seqEl.checked
        ? `_${String(startNum + index).padStart(2, "0")}`
        : "";
      return `${prefixEl.value}${newBase}${suffixEl.value}${seqSuffix}${ext}`;
    };

    const getFinalNames = () => {
      const used = new Set();
      return files.map((f, idx) => {
        const candidate =
          modeEl.value === "manual"
            ? (manualNames[idx] || f.name).trim() || f.name
            : computeBatchName(f.name, idx);
        return ensureUniqueName(candidate, used);
      });
    };

    const renderPreview = () => {
      runBtn.disabled = files.length === 0;
      if (renZipWrapEl) renZipWrapEl.style.display = files.length >= 2 ? "flex" : "none";
      container.querySelectorAll(".ren-batch-field").forEach((el) => {
        el.style.display = modeEl.value === "batch" ? "flex" : "none";
      });
      if (files.length === 0) {
        listEl.innerHTML = "";
        return;
      }

      const finalNames = getFinalNames();
      listEl.innerHTML = files
        .map((f, idx) => {
          if (modeEl.value === "manual") {
            return `
              <div class="tool-file-item">
                <div class="tool-file-meta" style="flex:1;">
                  ${
                    fileThumbCache.get(f)
                      ? `<img src="${fileThumbCache.get(f)}" alt="" class="tool-file-thumb" />`
                      : `<i class="fas fa-file" style="color:var(--accent-blue);"></i>`
                  }
                  <div style="flex:1;">
                    <div class="tool-file-sub">Original: ${escapeHtml(f.name)}</div>
                    <input type="text" class="tool-input ren-manual-input" data-man-idx="${idx}" value="${escapeHtml(manualNames[idx] || f.name)}" style="margin-top:4px;" />
                  </div>
                </div>
                <button type="button" class="tool-mini-btn danger" data-ren-del="${idx}"><i class="fas fa-times"></i></button>
              </div>
            `;
          }
          return `
            <div class="tool-file-item">
              <div class="tool-file-meta">
                ${
                  fileThumbCache.get(f)
                    ? `<img src="${fileThumbCache.get(f)}" alt="" class="tool-file-thumb" />`
                    : `<i class="fas fa-arrow-right" style="color:var(--accent-blue);"></i>`
                }
                <div>
                  <div class="tool-file-sub">${escapeHtml(f.name)}</div>
                  <div class="tool-file-name" style="color:#6ea8fe;">${escapeHtml(finalNames[idx])}</div>
                </div>
              </div>
              <button type="button" class="tool-mini-btn danger" data-ren-del="${idx}"><i class="fas fa-times"></i></button>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".ren-manual-input").forEach((inp) =>
        inp.addEventListener("input", () => {
          manualNames[parseInt(inp.dataset.manIdx, 10)] = inp.value;
        })
      );
      listEl.querySelectorAll("[data-ren-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = parseInt(b.dataset.renDel, 10);
          files.splice(i, 1);
          manualNames.splice(i, 1);
          renderPreview();
        })
      );
    };

    [modeEl, prefixEl, suffixEl, findEl, replaceEl, caseEl, seqEl, startEl].forEach((el) =>
      el.addEventListener("input", renderPreview)
    );
    modeEl.addEventListener("change", renderPreview);

    setupDropZone(dropEl, inputEl, async (picked) => {
      files.push(...picked);
      manualNames.push(...picked.map((f) => f.name));
      setStatus(statusEl, "");
      await Promise.all(picked.map((f) => ensureGenericFileThumb(f)));
      renderPreview();
    });

    clearBtn.addEventListener("click", () => {
      files = [];
      manualNames = [];
      setStatus(statusEl, "");
      renderPreview();
    });

    runBtn.addEventListener("click", async () => {
      if (files.length === 0) return;
      const finalNames = getFinalNames();
      if (files.length === 1) {
        downloadBlob(files[0], finalNames[0]);
        setStatus(statusEl, `Downloaded "${finalNames[0]}"!`, "success");
      } else {
        if (!window.JSZip) {
          setStatus(statusEl, "ZIP library unavailable.", "danger");
          return;
        }
        const zip = new window.JSZip();
        files.forEach((f, idx) => zip.file(finalNames[idx], f));
        const zipBlob = await zip.generateAsync({ type: "blob" });
        const renZipOut = resolveOutputName(renZipNameEl?.value, "renamed-files", ".zip");
        downloadBlob(zipBlob, renZipOut);
        setStatus(statusEl, `Downloaded ${files.length} renamed files in "${renZipOut}"!`, "success");
      }
    });
  };

  // ================= 10. WORD COUNTER & TEXT CASE =================
  const renderWordCase = (container) => {
    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-font"></i> Word Counter &amp; Case Converter</h3>
          <p>Check word/character limits for resumes, SOPs, and essays, or clean up text formatting.</p>
        </div>
        <div class="word-stats-grid">
          <div class="word-stat-box"><strong id="wc-words">0</strong><span>Words</span></div>
          <div class="word-stat-box"><strong id="wc-chars">0</strong><span>Characters</span></div>
          <div class="word-stat-box"><strong id="wc-nospace">0</strong><span>No Spaces</span></div>
          <div class="word-stat-box"><strong id="wc-sentences">0</strong><span>Sentences</span></div>
          <div class="word-stat-box"><strong id="wc-read">0s</strong><span>Read Time</span></div>
        </div>
        <textarea id="wc-textarea" class="tool-textarea" placeholder="Paste or type your text here..."></textarea>
        <div class="word-action-pills">
          <button type="button" class="topic-pill" data-wc-act="upper">UPPERCASE</button>
          <button type="button" class="topic-pill" data-wc-act="lower">lowercase</button>
          <button type="button" class="topic-pill" data-wc-act="title">Title Case</button>
          <button type="button" class="topic-pill" data-wc-act="sentence">Sentence case</button>
          <button type="button" class="topic-pill" data-wc-act="spaces">Fix Extra Spaces</button>
          <button type="button" class="topic-pill active" id="wc-copy-btn"><i class="fas fa-copy"></i> Copy Text</button>
          <button type="button" class="topic-pill" id="wc-clear-btn">Clear</button>
        </div>
        <div id="wc-status"></div>
      </div>
    `;

    const textarea = document.getElementById("wc-textarea");
    const statusEl = document.getElementById("wc-status");

    const updateStats = () => {
      const txt = textarea.value;
      const trimmed = txt.trim();
      const words = trimmed ? trimmed.split(/\s+/).length : 0;
      const chars = txt.length;
      const noSpace = txt.replace(/\s+/g, "").length;
      const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
      const sec = Math.ceil((words / 200) * 60);
      const readStr = words === 0 ? "0s" : sec < 60 ? `${sec}s` : `${Math.ceil(sec / 60)}m`;

      document.getElementById("wc-words").textContent = words;
      document.getElementById("wc-chars").textContent = chars;
      document.getElementById("wc-nospace").textContent = noSpace;
      document.getElementById("wc-sentences").textContent = sentences;
      document.getElementById("wc-read").textContent = readStr;
    };

    textarea.addEventListener("input", updateStats);

    container.querySelectorAll("[data-wc-act]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const act = btn.dataset.wcAct;
        let t = textarea.value;
        if (act === "upper") t = t.toUpperCase();
        else if (act === "lower") t = t.toLowerCase();
        else if (act === "title") {
          t = t.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
        } else if (act === "sentence") {
          t = t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
        } else if (act === "spaces") {
          t = t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
        }
        textarea.value = t;
        updateStats();
      })
    );

    document.getElementById("wc-copy-btn").addEventListener("click", async () => {
      if (!textarea.value) return;
      try {
        await navigator.clipboard.writeText(textarea.value);
        setStatus(statusEl, "Copied to clipboard!", "success");
      } catch {
        textarea.select();
        document.execCommand("copy");
        setStatus(statusEl, "Copied to clipboard!", "success");
      }
    });

    document.getElementById("wc-clear-btn").addEventListener("click", () => {
      textarea.value = "";
      setStatus(statusEl, "");
      updateStats();
    });
  };

  // ================= 11. ADD WATERMARK (PDF & IMAGES) =================
  const renderWatermark = (container) => {
    let sourceMode = null; // "pdf" | "images" | null
    let sourceFiles = [];
    let pdfTotalPages = 0;
    let logoImage = null;
    let logoBytes = null;
    let logoType = null; // "png" | "jpg"
    let basePreviewCanvas = null;

    container.innerHTML = `
      <div class="tool-workspace card">
        <div class="tool-header">
          <h3><i class="fas fa-stamp"></i> Add Watermark</h3>
          <p>Stamp custom text or logo watermarks onto PDFs or images with live preview.</p>
        </div>
        <div class="tool-dropzone" id="wm-drop" tabindex="0">
          <i class="fas fa-stamp"></i>
          <strong>Drop PDF or Image(s) here or click to browse</strong>
          <span>Supports PDF (single) or Images (JPG, PNG, WebP — single/batch)</span>
          <input type="file" id="wm-input" accept="application/pdf,.pdf,image/*,.heic,.heif,image/heic,image/heif" multiple hidden />
        </div>
        <div id="wm-file-info"></div>

        <div class="wm-layout">
          <div class="wm-controls">
            <div class="tool-options-grid">
              <div class="tool-field">
                <label for="wm-text">Watermark Text</label>
                <input type="text" id="wm-text" class="tool-input" value="IGDTUWHub" placeholder="e.g. CONFIDENTIAL or Name" />
              </div>
              <div class="tool-field">
                <label for="wm-position">Placement</label>
                <select id="wm-position" class="tool-input">
                  <option value="tiled">Tiled Pattern (Anti-Copy)</option>
                  <option value="center" selected>Center Stamp</option>
                  <option value="bottom-right">Bottom Right</option>
                  <option value="bottom-left">Bottom Left</option>
                  <option value="top-right">Top Right</option>
                  <option value="top-left">Top Left</option>
                </select>
              </div>
              <div class="tool-field">
                <label for="wm-size">Text / Stamp Size: <strong id="wm-size-val">42 px</strong></label>
                <input type="range" id="wm-size" min="14" max="96" value="42" class="tool-input" />
              </div>
              <div class="tool-field">
                <label for="wm-opacity">Opacity: <strong id="wm-opacity-val">28%</strong></label>
                <input type="range" id="wm-opacity" min="5" max="90" value="28" class="tool-input" />
              </div>
              <div class="tool-field">
                <label for="wm-angle">Rotation Angle: <strong id="wm-angle-val">-35&deg;</strong></label>
                <input type="range" id="wm-angle" min="-90" max="90" value="-35" class="tool-input" />
              </div>
              <div class="tool-field">
                <label for="wm-color">Text Color</label>
                <input type="color" id="wm-color" value="#4b89dc" class="tool-color-input" />
              </div>
            </div>

            <div class="tool-options-grid">
              <div class="tool-field">
                <label for="wm-logo-input">Optional Logo Stamp (PNG / JPG)</label>
                <div class="wm-logo-row">
                  <input type="file" id="wm-logo-input" accept="image/png,image/jpeg,image/webp" class="tool-input" />
                  <button type="button" id="wm-logo-clear" class="tool-mini-btn danger" title="Remove logo" style="display:none;"><i class="fas fa-times"></i></button>
                </div>
              </div>
              <div class="tool-field" id="wm-pages-wrap" style="display:none;">
                <label for="wm-pages">PDF Pages (blank = all, e.g. 1-3, 5)</label>
                <input type="text" id="wm-pages" class="tool-input" placeholder="All pages" />
              </div>
              <div class="tool-field">
                <label for="wm-filename"><i class="fas fa-file-signature"></i> Output Filename</label>
                <input type="text" id="wm-filename" class="tool-input" placeholder="Auto (e.g. file_watermarked.pdf)" />
              </div>
            </div>

            <div class="tool-actions-bar">
              <button type="button" id="wm-run-btn" class="calculate-btn" disabled>
                <i class="fas fa-stamp"></i> Apply Watermark &amp; Download
              </button>
              <button type="button" id="wm-clear-btn" class="add-subject-btn" style="width:auto;">
                <i class="fas fa-trash-alt"></i> Clear
              </button>
            </div>
            <div id="wm-status"></div>
          </div>

          <div class="wm-preview-box">
            <div class="wm-preview-label"><i class="fas fa-eye"></i> Live Preview</div>
            <canvas id="wm-preview-canvas"></canvas>
          </div>
        </div>
      </div>
    `;

    const dropEl = document.getElementById("wm-drop");
    const inputEl = document.getElementById("wm-input");
    const infoEl = document.getElementById("wm-file-info");
    const textEl = document.getElementById("wm-text");
    const posEl = document.getElementById("wm-position");
    const sizeEl = document.getElementById("wm-size");
    const sizeValEl = document.getElementById("wm-size-val");
    const opacityEl = document.getElementById("wm-opacity");
    const opacityValEl = document.getElementById("wm-opacity-val");
    const angleEl = document.getElementById("wm-angle");
    const angleValEl = document.getElementById("wm-angle-val");
    const colorEl = document.getElementById("wm-color");
    const logoInputEl = document.getElementById("wm-logo-input");
    const logoClearBtn = document.getElementById("wm-logo-clear");
    const pagesWrapEl = document.getElementById("wm-pages-wrap");
    const pagesInputEl = document.getElementById("wm-pages");
    const wmNameEl = document.getElementById("wm-filename");
    const previewCanvas = document.getElementById("wm-preview-canvas");

    bindAutoOutputName(wmNameEl);
    const syncWmDefaultName = (forceReset = false) => {
      if (!sourceMode || sourceFiles.length === 0) {
        setDefaultOutputName(wmNameEl, "", true);
        return;
      }
      if (sourceMode === "pdf") {
        const { base } = splitFilename(sourceFiles[0].name);
        setDefaultOutputName(wmNameEl, `${base}_watermarked.pdf`, forceReset);
      } else if (sourceFiles.length === 1) {
        const { base } = splitFilename(sourceFiles[0].name);
        const ext = sourceFiles[0].type === "image/png" ? ".png" : ".jpg";
        setDefaultOutputName(wmNameEl, `${base}_watermarked${ext}`, forceReset);
      } else {
        setDefaultOutputName(wmNameEl, "watermarked-images.zip", forceReset);
      }
    };
    const runBtn = document.getElementById("wm-run-btn");
    const clearBtn = document.getElementById("wm-clear-btn");
    const statusEl = document.getElementById("wm-status");

    const hexToRgb01 = (hex) => {
      const clean = (hex || "#4b89dc").replace("#", "");
      const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
      return {
        r: ((num >> 16) & 255) / 255,
        g: ((num >> 8) & 255) / 255,
        b: (num & 255) / 255,
      };
    };

    const drawWatermarkOnCanvas = (targetCanvas, bgSource) => {
      const w = bgSource ? bgSource.width : 460;
      const h = bgSource ? bgSource.height : 580;
      targetCanvas.width = w;
      targetCanvas.height = h;
      const ctx = targetCanvas.getContext("2d");

      if (bgSource) {
        ctx.drawImage(bgSource, 0, 0, w, h);
      } else {
        ctx.fillStyle = "#f4f5f7";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#d9dde3";
        for (let line = 0; line < 9; line++) {
          ctx.fillRect(36, 54 + line * 48, line % 3 === 2 ? w * 0.55 : w - 72, 14);
        }
      }

      const txt = textEl.value.trim();
      if (!txt && !logoImage) return;

      const scaleRatio = w / 595;
      const fontSize = Math.max(10, Math.round(parseInt(sizeEl.value, 10) * scaleRatio));
      const alpha = parseInt(opacityEl.value, 10) / 100;
      const angleRad = (parseInt(angleEl.value, 10) * Math.PI) / 180;
      const pos = posEl.value;
      const color = colorEl.value;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.font = `700 ${fontSize}px Poppins, Arial, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const drawStampAt = (cx, cy) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angleRad);
        if (logoImage) {
          const targetH = fontSize * 1.35;
          const targetW = (logoImage.naturalWidth / Math.max(1, logoImage.naturalHeight)) * targetH;
          const yOff = txt ? -fontSize * 0.85 : 0;
          ctx.drawImage(logoImage, -targetW / 2, yOff - targetH / 2, targetW, targetH);
          if (txt) ctx.fillText(txt, 0, targetH * 0.48);
        } else if (txt) {
          ctx.fillText(txt, 0, 0);
        }
        ctx.restore();
      };

      if (pos === "tiled") {
        const textW = txt ? ctx.measureText(txt).width : fontSize * 2;
        const stepX = Math.max(textW * 1.45, fontSize * 4.2, w * 0.32);
        const stepY = Math.max(fontSize * 3.4, h * 0.22);
        for (let row = 0, y = stepY * 0.4; y < h + stepY * 0.4; row++, y += stepY) {
          const offsetX = row % 2 === 1 ? stepX * 0.45 : 0;
          for (let x = offsetX; x < w + stepX * 0.5; x += stepX) {
            drawStampAt(x, y);
          }
        }
      } else {
        const padX = Math.max(fontSize * 2.1, w * 0.16);
        const padY = Math.max(fontSize * 1.4, h * 0.1);
        let cx = w / 2;
        let cy = h / 2;
        if (pos === "bottom-right") {
          cx = w - padX;
          cy = h - padY;
        } else if (pos === "bottom-left") {
          cx = padX;
          cy = h - padY;
        } else if (pos === "top-right") {
          cx = w - padX;
          cy = padY;
        } else if (pos === "top-left") {
          cx = padX;
          cy = padY;
        }
        drawStampAt(cx, cy);
      }

      ctx.restore();
    };

    const refreshPreview = () => {
      sizeValEl.textContent = `${sizeEl.value} px`;
      opacityValEl.textContent = `${opacityEl.value}%`;
      angleValEl.textContent = `${angleEl.value}°`;
      drawWatermarkOnCanvas(previewCanvas, basePreviewCanvas);
    };

    [textEl, posEl, sizeEl, opacityEl, angleEl, colorEl].forEach((el) => {
      el.addEventListener("input", refreshPreview);
      el.addEventListener("change", refreshPreview);
    });

    logoInputEl.addEventListener("change", async () => {
      const f = logoInputEl.files?.[0];
      if (!f) return;
      try {
        const img = await loadImageElement(f);
        const rawBytes = await f.arrayBuffer();
        if (f.type === "image/png" || f.name.toLowerCase().endsWith(".png")) {
          logoBytes = new Uint8Array(rawBytes);
          logoType = "png";
        } else {
          // Convert JPG/WebP to PNG/JPEG cleanly
          const c = document.createElement("canvas");
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          c.getContext("2d").drawImage(img, 0, 0);
          const pngBlob = await canvasToBlob(c, "image/png", 1);
          logoBytes = new Uint8Array(await pngBlob.arrayBuffer());
          logoType = "png";
        }
        logoImage = img;
        logoClearBtn.style.display = "inline-flex";
        refreshPreview();
      } catch (err) {
        setStatus(statusEl, err.message || "Could not load logo image.", "danger");
      }
    });

    logoClearBtn.addEventListener("click", () => {
      logoImage = null;
      logoBytes = null;
      logoType = null;
      logoInputEl.value = "";
      logoClearBtn.style.display = "none";
      refreshPreview();
    });

    const resetFiles = () => {
      sourceMode = null;
      sourceFiles = [];
      pdfTotalPages = 0;
      basePreviewCanvas = null;
      infoEl.innerHTML = "";
      pagesWrapEl.style.display = "none";
      setDefaultOutputName(wmNameEl, "", true);
      runBtn.disabled = true;
      setStatus(statusEl, "");
      refreshPreview();
    };

    clearBtn.addEventListener("click", resetFiles);

    setupDropZone(dropEl, inputEl, async (picked) => {
      if (!picked || picked.length === 0) return;
      const first = picked[0];
      const isPdf = first.name.toLowerCase().endsWith(".pdf") || first.type === "application/pdf";

      if (isPdf) {
        if (!window.PDFLib) {
          setStatus(statusEl, "PDF library unavailable. Check internet connection.", "danger");
          return;
        }
        try {
          const buf = await first.arrayBuffer();
          const pdf = await window.PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
          sourceMode = "pdf";
          sourceFiles = [first];
          pdfTotalPages = pdf.getPageCount();
          syncWmDefaultName(true);
          pagesWrapEl.style.display = "flex";
          infoEl.innerHTML = `<div class="tool-selected-pill"><i class="fas fa-file-pdf" style="color:var(--accent-pink);"></i> <strong>${escapeHtml(first.name)}</strong> &bull; ${formatBytes(first.size)} &bull; ${pdfTotalPages} pages</div>`;
          runBtn.disabled = false;
          setStatus(statusEl, "");

          if (window.pdfjsLib && pdfTotalPages > 0) {
            ensurePdfJsWorker();
            const pdfJsDoc = await window.pdfjsLib.getDocument({ data: buf.slice(0) }).promise;
            const page = await pdfJsDoc.getPage(1);
            const vp = page.getViewport({ scale: 1.0 });
            const c = document.createElement("canvas");
            c.width = Math.floor(vp.width);
            c.height = Math.floor(vp.height);
            const ctx = c.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, c.width, c.height);
            await page.render({ canvasContext: ctx, viewport: vp }).promise;
            basePreviewCanvas = c;
          } else {
            basePreviewCanvas = null;
          }
          refreshPreview();
        } catch {
          resetFiles();
          setStatus(statusEl, "Could not load this PDF. Make sure it is valid and not password-locked.", "danger");
        }
      } else {
        const imgs = picked.filter(isSupportedImageFile);
        if (imgs.length === 0) {
          setStatus(statusEl, "Please select a PDF or image file (JPG, PNG, WebP).", "warning");
          return;
        }
        sourceMode = "images";
        sourceFiles = imgs;
        pdfTotalPages = 0;
        syncWmDefaultName(true);
        pagesWrapEl.style.display = "none";
        const totalSz = imgs.reduce((s, f) => s + f.size, 0);
        infoEl.innerHTML = `<div class="tool-selected-pill"><i class="fas fa-images" style="color:var(--accent-blue);"></i> <strong>${imgs.length} image(s)</strong> &bull; ${formatBytes(totalSz)}</div>`;
        runBtn.disabled = false;
        setStatus(statusEl, "");

        try {
          const previewImg = await loadImageElement(imgs[0]);
          const maxW = 720;
          const scale = previewImg.naturalWidth > maxW ? maxW / previewImg.naturalWidth : 1;
          const c = document.createElement("canvas");
          c.width = Math.round(previewImg.naturalWidth * scale);
          c.height = Math.round(previewImg.naturalHeight * scale);
          c.getContext("2d").drawImage(previewImg, 0, 0, c.width, c.height);
          basePreviewCanvas = c;
          refreshPreview();
        } catch {
          basePreviewCanvas = null;
          refreshPreview();
        }
      }
    });

    runBtn.addEventListener("click", async () => {
      if (!sourceMode || sourceFiles.length === 0) return;
      const txt = textEl.value.trim();
      if (!txt && !logoImage) {
        setStatus(statusEl, "Enter watermark text or upload a logo image first.", "warning");
        return;
      }

      runBtn.disabled = true;
      try {
        if (sourceMode === "pdf") {
          const { PDFDocument, StandardFonts, rgb, degrees } = window.PDFLib;
          setStatus(statusEl, "Applying watermark to PDF...", "info");
          const buf = await sourceFiles[0].arrayBuffer();
          const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
          const font = await doc.embedFont(StandardFonts.HelveticaBold);
          let embeddedLogo = null;
          if (logoBytes && logoType === "png") {
            embeddedLogo = await doc.embedPng(logoBytes);
          }

          const total = doc.getPageCount();
          const pagesStr = pagesInputEl.value.trim();
          const targetIndices = pagesStr
            ? parsePageRanges(pagesStr, total)
            : Array.from({ length: total }, (_, idx) => idx);

          const fontSize = parseInt(sizeEl.value, 10) || 42;
          const opacity = (parseInt(opacityEl.value, 10) || 28) / 100;
          const canvasAngle = parseInt(angleEl.value, 10) || 0;
          const pdfDeg = -canvasAngle;
          const rad = (pdfDeg * Math.PI) / 180;
          const { r, g, b } = hexToRgb01(colorEl.value);
          const pos = posEl.value;
          const safeTxt = txt.replace(/[^\x20-\x7E]/g, " ");
          const textW = safeTxt ? font.widthOfTextAtSize(safeTxt, fontSize) : 0;

          const stampPdfCenter = (page, cx, cy) => {
            if (embeddedLogo) {
              const targetH = fontSize * 1.35;
              const dims = embeddedLogo.scale(1);
              const targetW = (dims.width / Math.max(1, dims.height)) * targetH;
              const yShift = safeTxt ? fontSize * 0.85 : 0;
              const lx = cx - (targetW / 2) * Math.cos(rad) - (yShift - targetH / 2) * Math.sin(rad);
              const ly = cy - (targetW / 2) * Math.sin(rad) + (yShift - targetH / 2) * Math.cos(rad);
              page.drawImage(embeddedLogo, {
                x: lx,
                y: ly,
                width: targetW,
                height: targetH,
                opacity,
                rotate: degrees(pdfDeg),
              });
            }
            if (safeTxt) {
              const yTextShift = embeddedLogo ? -fontSize * 0.48 : 0;
              const tx = cx - (textW / 2) * Math.cos(rad) + (fontSize * 0.35 - yTextShift) * Math.sin(rad);
              const ty = cy - (textW / 2) * Math.sin(rad) - (fontSize * 0.35 - yTextShift) * Math.cos(rad);
              page.drawText(safeTxt, {
                x: tx,
                y: ty,
                size: fontSize,
                font,
                color: rgb(r, g, b),
                opacity,
                rotate: degrees(pdfDeg),
              });
            }
          };

          targetIndices.forEach((pIdx) => {
            const page = doc.getPage(pIdx);
            const { width: w, height: h } = page.getSize();
            if (pos === "tiled") {
              const stepX = Math.max(textW * 1.45, fontSize * 4.2, w * 0.32);
              const stepY = Math.max(fontSize * 3.4, h * 0.22);
              for (let row = 0, y = h - stepY * 0.4; y > -stepY * 0.4; row++, y -= stepY) {
                const offsetX = row % 2 === 1 ? stepX * 0.45 : 0;
                for (let x = offsetX; x < w + stepX * 0.5; x += stepX) {
                  stampPdfCenter(page, x, y);
                }
              }
            } else {
              const padX = Math.max(fontSize * 2.1, w * 0.16);
              const padY = Math.max(fontSize * 1.4, h * 0.1);
              let cx = w / 2;
              let cy = h / 2;
              if (pos === "bottom-right") {
                cx = w - padX;
                cy = padY;
              } else if (pos === "bottom-left") {
                cx = padX;
                cy = padY;
              } else if (pos === "top-right") {
                cx = w - padX;
                cy = h - padY;
              } else if (pos === "top-left") {
                cx = padX;
                cy = h - padY;
              }
              stampPdfCenter(page, cx, cy);
            }
          });

          const outBytes = await doc.save();
          const { base } = splitFilename(sourceFiles[0].name);
          const outPdfName = resolveOutputName(wmNameEl?.value, `${base}_watermarked`, ".pdf");
          downloadBlob(new Blob([outBytes], { type: "application/pdf" }), outPdfName);
          setStatus(statusEl, `Watermarked ${targetIndices.length} PDF page(s) as "${outPdfName}"!`, "success");
        } else {
          const results = [];
          for (let i = 0; i < sourceFiles.length; i++) {
            setStatus(statusEl, `Watermarking image ${i + 1} of ${sourceFiles.length}...`, "info");
            const img = await loadImageElement(sourceFiles[i]);
            const bgC = document.createElement("canvas");
            bgC.width = img.naturalWidth;
            bgC.height = img.naturalHeight;
            bgC.getContext("2d").drawImage(img, 0, 0);

            const outC = document.createElement("canvas");
            drawWatermarkOnCanvas(outC, bgC);
            const isPng = sourceFiles[i].type === "image/png";
            const outMime = isPng ? "image/png" : "image/jpeg";
            const ext = isPng ? ".png" : ".jpg";
            const blob = await canvasToBlob(outC, outMime, 0.92);
            const { base } = splitFilename(sourceFiles[i].name);
            results.push({ blob, filename: `${base}_watermarked${ext}`, ext });
          }

          if (results.length === 1) {
            const outImgName = resolveOutputName(
              wmNameEl?.value,
              splitFilename(results[0].filename).base,
              results[0].ext
            );
            downloadBlob(results[0].blob, outImgName);
            setStatus(statusEl, `Downloaded "${outImgName}"!`, "success");
          } else {
            if (!window.JSZip) throw new Error("ZIP library unavailable.");
            const zip = new window.JSZip();
            const used = new Set();
            const wmZipName = resolveOutputName(wmNameEl?.value, "watermarked-images", ".zip");
            const customZipBase = wmNameEl?.dataset.userEdited ? splitFilename(wmZipName).base : "";
            results.forEach((it, idx) => {
              const entryName = customZipBase
                ? `${customZipBase}_${String(idx + 1).padStart(2, "0")}${it.ext}`
                : it.filename;
              zip.file(ensureUniqueName(entryName, used), it.blob);
            });
            const zipBlob = await zip.generateAsync({ type: "blob" });
            downloadBlob(zipBlob, wmZipName);
            setStatus(statusEl, `Watermarked ${results.length} images into "${wmZipName}"!`, "success");
          }
        }
      } catch (err) {
        setStatus(statusEl, err.message || "Watermark failed.", "danger");
      } finally {
        runBtn.disabled = false;
      }
    });

    refreshPreview();
  };

  // ================= MAIN TOOLKIT RENDERER =================
  const TOOL_RENDERERS = {
    "merge-pdf": renderMergePdf,
    "split-pdf": renderSplitPdf,
    "compress-pdf": renderCompressPdf,
    "compress-image": renderCompressImage,
    "image-to-pdf": renderImageToPdf,
    "pdf-to-image": renderPdfToImage,
    "watermark": renderWatermark,
    "qr-generator": renderQrGenerator,
    "zip-creator": renderZipCreator,
    "file-renamer": renderFileRenamer,
    "word-case": renderWordCase,
  };

  const enhanceToolWorkspace = (stage, toolMeta, navCtx = null) => {
    const header = stage.querySelector(".tool-header");
    if (header && toolMeta) {
      const h3 = header.querySelector("h3");
      const p = header.querySelector("p");
      if (h3) {
        const titleText = h3.textContent.trim();
        const descText = p ? p.textContent.trim() : toolMeta.desc;
        header.innerHTML = `
          <div class="tool-header-left">
            <div class="tool-header-badge ${toolMeta.catClass}">
              <i class="${toolMeta.icon}"></i>
            </div>
            <div class="tool-header-text">
              <h3>${escapeHtml(titleText)}</h3>
              <p>${escapeHtml(descText)}</p>
            </div>
          </div>
          ${
            navCtx
              ? `
          <div class="tool-header-nav">
            <span class="crumb-index">${navCtx.index + 1} / ${navCtx.total}</span>
            <button type="button" class="tool-mini-btn" id="toolkit-prev-btn" title="Previous tool" aria-label="Previous tool">
              <i class="fas fa-chevron-left"></i>
            </button>
            <button type="button" class="tool-mini-btn" id="toolkit-next-btn" title="Next tool" aria-label="Next tool">
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
          `
              : ""
          }
        `;
        if (navCtx) {
          const prevB = header.querySelector("#toolkit-prev-btn");
          const nextB = header.querySelector("#toolkit-next-btn");
          if (prevB) prevB.addEventListener("click", navCtx.onPrev);
          if (nextB) nextB.addEventListener("click", navCtx.onNext);
        }
      }
    }

    const dropzone = stage.querySelector(".tool-dropzone");
    if (dropzone) {
      const iconEl = dropzone.querySelector(":scope > i");
      if (iconEl) {
        const ring = document.createElement("div");
        ring.className = "dropzone-icon-ring";
        iconEl.parentNode.insertBefore(ring, iconEl);
        ring.appendChild(iconEl);
      }
    }

    stage.querySelectorAll(".tool-settings-panel").forEach((panel) => {
      const heading = panel.querySelector(".tool-settings-heading");
      if (!heading || heading.dataset.bound === "1") return;
      heading.dataset.bound = "1";

      const body = document.createElement("div");
      body.className = "tool-settings-body";
      while (heading.nextSibling) {
        body.appendChild(heading.nextSibling);
      }
      panel.appendChild(body);

      const chev = document.createElement("i");
      chev.className = "fas fa-chevron-up tool-settings-chevron";
      heading.appendChild(chev);
      heading.setAttribute("role", "button");
      heading.setAttribute("tabindex", "0");
      heading.setAttribute("aria-expanded", "true");

      const togglePanel = () => {
        const collapsed = panel.classList.toggle("collapsed");
        heading.setAttribute("aria-expanded", String(!collapsed));
      };
      heading.addEventListener("click", togglePanel);
      heading.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          togglePanel();
        }
      });
    });
  };

  window.renderStudentToolkit = (dynamicContent, initialTool = "merge-pdf", onToolChange = null) => {
    let activeTool = TOOL_RENDERERS[initialTool] ? initialTool : "merge-pdf";
    let activeCategory = "all";
    let searchQuery = "";
    let dragSourceToolId = null;

    const getCategoryCount = (catId) =>
      catId === "all" ? TOOL_LIST.length : TOOL_LIST.filter((t) => t.category === catId).length;

    const buildToolCardHtml = (tool, pinnedSet) => {
      const isPinned = pinnedSet.has(tool.id);
      return `
        <div
          role="button"
          tabindex="0"
          draggable="true"
          class="toolkit-tab-card ${tool.catClass} ${tool.id === activeTool ? "active" : ""} ${isPinned ? "is-pinned" : ""}"
          data-tool="${tool.id}"
          data-category="${tool.category}"
          data-search="${escapeHtml(`${tool.name} ${tool.desc} ${tool.keywords}`.toLowerCase())}"
          aria-label="Open ${tool.name}"
          title="${escapeHtml(tool.desc)}"
        >
          <div class="toolkit-tab-icon ${tool.catClass}"><i class="${tool.icon}"></i></div>
          <div class="toolkit-tab-text">
            <strong>${tool.name}</strong>
          </div>
          <div class="toolkit-card-actions">
            <span class="toolkit-drag-handle" title="Drag to reorder"><i class="fas fa-grip-vertical"></i></span>
            <button
              type="button"
              class="toolkit-pin-btn ${isPinned ? "pinned" : ""}"
              data-pin-tool="${tool.id}"
              title="${isPinned ? "Unpin tool" : "Favorite tool"}"
              aria-label="${isPinned ? "Unpin" : "Favorite"} ${tool.name}"
            >
              <i class="${isPinned ? "fas" : "far"} fa-star"></i>
            </button>
          </div>
        </div>
      `;
    };

    dynamicContent.innerHTML = `
      <section class="toolkit-section section section-animate">
        <div class="toolkit-top-header">
          <div>
            <h2>Student Toolkit</h2>
            <p class="toolkit-subtitle">Your all-in-one toolkit for productivity and academics!</p>
          </div>
          <span class="toolkit-privacy-badge">
            <i class="fas fa-shield-alt"></i>
            <span>Browser-Only &bull; No Uploads</span>
          </span>
        </div>

        <div class="toolkit-toolbar">
          <div class="toolkit-cat-pills" id="toolkit-cat-pills">
            <button type="button" class="toolkit-cat-pill active" data-cat="all">
              All <span class="toolkit-count">${getCategoryCount("all")}</span>
            </button>
            ${TOOL_CATEGORIES.map(
              (cat) => `
              <button type="button" class="toolkit-cat-pill" data-cat="${cat.id}">
                <i class="${cat.icon}"></i> ${cat.label.replace(" Tools", "")} <span class="toolkit-count">${getCategoryCount(cat.id)}</span>
              </button>
            `
            ).join("")}
          </div>

          <div class="toolkit-toolbar-right">
            <div class="toolkit-search-wrap">
              <i class="fas fa-search"></i>
              <input type="text" id="toolkit-search-input" class="toolkit-search-input" placeholder="Search tools..." aria-label="Search student tools" />
            </div>
          </div>
        </div>

        <div class="toolkit-workbench">
          <aside class="toolkit-sidebar" id="toolkit-tabs-grid" aria-label="Toolkit navigation"></aside>

          <div class="toolkit-main-pane">
            <div id="toolkit-stage"></div>
          </div>
        </div>
      </section>
    `;

    const sidebarEl = document.getElementById("toolkit-tabs-grid");
    const stage = document.getElementById("toolkit-stage");
    const searchInput = document.getElementById("toolkit-search-input");

    const moveToolOrder = (sourceId, targetId) => {
      if (!sourceId || !targetId || sourceId === targetId) return;
      const orderedIds = getOrderedToolList().map((t) => t.id);
      const fromIdx = orderedIds.indexOf(sourceId);
      const toIdx = orderedIds.indexOf(targetId);
      if (fromIdx === -1 || toIdx === -1) return;
      orderedIds.splice(fromIdx, 1);
      orderedIds.splice(toIdx, 0, sourceId);
      setStoredList(TOOL_STORAGE_ORDER, orderedIds);
      renderSidebar();
    };

    const togglePinTool = (toolId) => {
      const pins = getPinnedToolIds();
      const idx = pins.indexOf(toolId);
      if (idx === -1) pins.unshift(toolId);
      else pins.splice(idx, 1);
      setStoredList(TOOL_STORAGE_PINS, pins);
      renderSidebar();
    };

    const renderSidebar = () => {
      const ordered = getOrderedToolList();
      const pins = getPinnedToolIds();
      const pinnedSet = new Set(pins);
      const q = searchQuery.trim().toLowerCase();

      const matchesFilter = (tool) => {
        const catOk = activeCategory === "all" || tool.category === activeCategory;
        const textOk =
          !q || `${tool.name} ${tool.desc} ${tool.keywords}`.toLowerCase().includes(q);
        return catOk && textOk;
      };

      let collapsedCats = new Set(getStoredList(TOOL_STORAGE_COLLAPSED, []));
      let html = "";
      let visibleCount = 0;

      const pinnedTools = pins
        .map((id) => ordered.find((t) => t.id === id))
        .filter((t) => t && matchesFilter(t));

      if (pinnedTools.length > 0) {
        const isPinnedCollapsed = !q && activeCategory === "all" && collapsedCats.has("__pinned__");
        visibleCount += pinnedTools.length;
        html += `
          <div class="toolkit-nav-group pinned-group ${isPinnedCollapsed ? "collapsed" : ""}">
            <button type="button" class="toolkit-group-toggle" data-toggle-cat="__pinned__" aria-expanded="${!isPinnedCollapsed}">
              <span class="toolkit-group-title">
                <i class="fas fa-star" style="color: var(--accent-amber);"></i>
                <span>Favorites</span>
                <span class="toolkit-group-count">${pinnedTools.length}</span>
              </span>
              <i class="fas fa-chevron-down toolkit-group-chevron"></i>
            </button>
            <div class="toolkit-nav-collapse">
              <div class="toolkit-nav-items">
                ${pinnedTools.map((t) => buildToolCardHtml(t, pinnedSet)).join("")}
              </div>
            </div>
          </div>
        `;
      }

      if (activeCategory !== "all" || q) {
        const filtered = ordered.filter(matchesFilter);
        visibleCount += filtered.length;
        if (filtered.length > 0) {
          const activeCatObj = TOOL_CATEGORIES.find((c) => c.id === activeCategory);
          html += `
            <div class="toolkit-nav-group">
              <div class="toolkit-nav-group-label">
                <i class="${activeCatObj ? activeCatObj.icon : "fas fa-search"}"></i>
                <span>${activeCatObj ? activeCatObj.label : "Results"}</span>
                <span class="toolkit-group-count">${filtered.length}</span>
              </div>
              <div class="toolkit-nav-collapse">
                <div class="toolkit-nav-items">
                  ${filtered.map((t) => buildToolCardHtml(t, pinnedSet)).join("")}
                </div>
              </div>
            </div>
          `;
        }
      } else {
        TOOL_CATEGORIES.forEach((cat) => {
          const groupTools = ordered.filter((t) => t.category === cat.id && matchesFilter(t));
          if (groupTools.length > 0) {
            const isCollapsed = collapsedCats.has(cat.id);
            visibleCount += groupTools.length;
            html += `
              <div class="toolkit-nav-group ${isCollapsed ? "collapsed" : ""}" data-group-cat="${cat.id}">
                <button type="button" class="toolkit-group-toggle" data-toggle-cat="${cat.id}" aria-expanded="${!isCollapsed}">
                  <span class="toolkit-group-title">
                    <i class="${cat.icon}"></i>
                    <span>${cat.label}</span>
                    <span class="toolkit-group-count">${groupTools.length}</span>
                  </span>
                  <i class="fas fa-chevron-down toolkit-group-chevron"></i>
                </button>
                <div class="toolkit-nav-collapse">
                  <div class="toolkit-nav-items">
                    ${groupTools.map((t) => buildToolCardHtml(t, pinnedSet)).join("")}
                  </div>
                </div>
              </div>
            `;
          }
        });
      }

      if (visibleCount === 0) {
        html = `<div class="toolkit-nav-empty"><i class="fas fa-search"></i> No matching tool found.</div>`;
      }

      sidebarEl.innerHTML = html;

      sidebarEl.querySelectorAll(".toolkit-tab-card").forEach((card) => {
        const tid = card.dataset.tool;

        card.addEventListener("click", (e) => {
          if (e.target.closest("[data-pin-tool], .toolkit-drag-handle")) return;
          mountTool(tid);
          if (window.innerWidth <= 960) {
            const pane = document.querySelector(".toolkit-main-pane");
            if (pane) pane.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });

        card.addEventListener("keydown", (e) => {
          if (e.target !== card) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            mountTool(tid);
          }
        });

        card.addEventListener("dragstart", (e) => {
          dragSourceToolId = tid;
          card.classList.add("dragging");
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("application/x-igdtuw-tool", tid);
          }
        });

        card.addEventListener("dragend", () => {
          dragSourceToolId = null;
          sidebarEl.querySelectorAll(".toolkit-tab-card").forEach((c) => {
            c.classList.remove("dragging", "drag-over-target");
          });
        });

        card.addEventListener("dragover", (e) => {
          if (!dragSourceToolId || dragSourceToolId === tid) return;
          e.preventDefault();
          card.classList.add("drag-over-target");
        });

        card.addEventListener("dragleave", () => {
          card.classList.remove("drag-over-target");
        });

        card.addEventListener("drop", (e) => {
          if (!dragSourceToolId || dragSourceToolId === tid) return;
          e.preventDefault();
          e.stopPropagation();
          const src = dragSourceToolId;
          dragSourceToolId = null;
          moveToolOrder(src, tid);
        });
      });

      sidebarEl.querySelectorAll("[data-pin-tool]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          togglePinTool(btn.dataset.pinTool);
        });
      });

      sidebarEl.querySelectorAll("[data-toggle-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const catKey = btn.dataset.toggleCat;
          const groupEl = btn.closest(".toolkit-nav-group");
          const next = new Set(getStoredList(TOOL_STORAGE_COLLAPSED, []));
          const willCollapse = !next.has(catKey);
          if (willCollapse) next.add(catKey);
          else next.delete(catKey);
          setStoredList(TOOL_STORAGE_COLLAPSED, Array.from(next));
          if (groupEl) {
            groupEl.classList.toggle("collapsed", willCollapse);
            btn.setAttribute("aria-expanded", String(!willCollapse));
          }
        });
      });
    };

    const mountTool = (toolId) => {
      activeTool = TOOL_RENDERERS[toolId] ? toolId : "merge-pdf";
      recordRecentTool(activeTool);
      const ordered = getOrderedToolList();
      const toolIdx = ordered.findIndex((t) => t.id === activeTool);
      const toolMeta = ordered[toolIdx] || TOOL_LIST[0];

      sidebarEl.querySelectorAll(".toolkit-tab-card").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === activeTool);
      });

      stage.classList.remove("stage-animating");
      TOOL_RENDERERS[activeTool](stage);
      enhanceToolWorkspace(stage, toolMeta, {
        index: toolIdx,
        total: ordered.length,
        onPrev: () => {
          const prevIdx = (toolIdx - 1 + ordered.length) % ordered.length;
          mountTool(ordered[prevIdx].id);
        },
        onNext: () => {
          const nextIdx = (toolIdx + 1) % ordered.length;
          mountTool(ordered[nextIdx].id);
        },
      });
      void stage.offsetWidth;
      stage.classList.add("stage-animating");

      if (typeof onToolChange === "function") onToolChange(activeTool);
    };

    document.querySelectorAll(".toolkit-cat-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.dataset.cat || "all";
        document.querySelectorAll(".toolkit-cat-pill").forEach((p) => {
          p.classList.toggle("active", p === pill);
        });
        renderSidebar();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderSidebar();
      });
    }

    renderSidebar();
    mountTool(activeTool);
  };
})();
