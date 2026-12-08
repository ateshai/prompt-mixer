export function L(val, lang = "en") {
  if (val == null) return "";
  if (typeof val === "string") return val;
  return val[lang] ?? val.en ?? "";
}

export const TRANSLATIONS = {
  en: {
    // Header
    save: "SAVE",
    update: "UPDATE",
    confirm: "CONFIRM",
    promptNamePlaceholder: "Prompt name...",
    exportJson: "EXPORT JSON",
    randomizeTitle: "Randomize styles",
    settings: "⚙ SETTINGS",
    backToMixer: "← MIXER",
    generate: "GENERATE",
    sending: "SENDING...",

    // Left Sidebar
    categories: "CATEGORIES",
    active: "ACTIVE",
    savedPrompts: "SAVED PROMPTS",
    searchSaved: "Search saved...",
    noSavedPrompts: "No saved prompts yet.",
    deleteLabel: "Delete",

    // Category labels
    catNames: {
      "subject-character": "SUBJECT & CHAR",
      "framing-angle": "FRAMING & ANGLE",
      "object-removal": "OBJECT REMOVAL",
      "themes-eras": "THEMES & ERAS",
      "art-style": "ART STYLE",
      lighting: "LIGHTING",
      "color-mood": "COLOR & MOOD",
      "camera-details": "CAMERA & LENS",
      "composition-ratio": "COMPOSITION",
      "vfx-elements": "VFX & DYNAMICS",
      preservation: "PRESERVATION"
    },

    // Center Options & Prompt Box
    resetCategory: "RESET CATEGORY",
    promptTitle: "Prompt",
    tabTag: "Tag",
    copy: "COPY",
    copied: "COPIED ✓",
    clear: "CLEAR",
    promptInputLabel: "CUSTOM PROMPT & DETAILS",
    promptInputHint: "Optional • Edit target or extra details",
    promptInputPlaceholder:
      "Write your prompt here (e.g. Edit the portrait subject in <image 1>...)",
    jsonOutput: "JSON OUTPUT",
    generatedPrompt: "GENERATED PROMPT",
    chars: "chars",
    emptyGeneratedPrompt:
      "Your prompt and selected styles will be combined here...",
    copyPromptBtn: "Copy Prompt",
    copiedBtn: "Copied!",
    queueing: "Queueing...",
    queueAnother: "Queue Another Image",
    generateImage: "Generate Image",
    queueToComfy: "Queue to ComfyUI",
    randomSeed: "Random Seed",
    fixedSeed: "Fixed Seed",
    rndSeed: "RND SEED",
    rndSeedTitle: "Use random seed on every generation",
    queue: "QUEUE",

    // Right Sidebar
    liveQueue: "LIVE QUEUE",
    stop: "STOP",
    wsLive: "WS LIVE",
    poll: "POLL",
    running: "Running",
    working: "Working",
    queued: "Queued",
    waiting: "Waiting",
    removeFromQueue: "Remove from queue",
    referenceImages: "REFERENCE IMAGES",
    removeImage: "Remove image",
    outputPreview: "OUTPUT PREVIEW",
    openGalleryTitle: "Open Large Gallery Modal",
    generatingImage: "Generating image...",
    emptyPreview: "Generated image preview will appear here.",
    saveFile: "SAVE ↗",

    // Output Gallery Modal
    outputGallery: "OUTPUT GALLERY",
    close: "ESC ×",
    prevImage: "Previous image",
    nextImage: "Next image",

    // ComfyUI Settings
    enableGenerationLabel: "Enable Image Generation (ComfyUI)",
    enableGenerationHint:
      "When disabled, the app runs as a pure prompt builder without connecting to ComfyUI.",
    serverSettingsTitle: "ComfyUI Server & Output Settings",
    serverSettingsSub:
      "Communicates with local ComfyUI server (localhost:8188)",
    testConnection: "Test Connection",
    comfyEndpoint: "ComfyUI Endpoint",
    savePrefix: "Save Image Path / Prefix",
    selectedRefMappings: "Selected Reference Image Node Mappings",
    workflowTitle: "Workflow API JSON & Node ID Mapping",
    workflowSub:
      "JSON exported via Save (API Format) in ComfyUI and corresponding Node IDs",
    loadDefaultFlow: "Load pm-flow.json",
    selectJsonFile: "Select JSON File",
    loadImageId: "LoadImage Node ID",
    textEncodeId: "Text Encode (Qwen 2.1) ID",
    emptyLatentId: "EmptyLatentImage ID",
    saveImageId: "SaveImage Node ID",
    workflowJsonLabel: "Workflow API JSON",
    workflowJsonPlaceholder:
      'Paste ComfyUI "Save (API Format)" JSON content here...',

    // Runtime Statuses
    statusReady: "Ready",
    statusConnecting: "Connecting...",
    statusConnected: "ComfyUI Connected ✓",
    statusConnFailed: "Connection failed",
    statusMissingFlow: "Please provide a Workflow JSON in ComfyUI Settings.",
    statusInvalidJson: "Workflow JSON is not valid JSON.",
    statusPreparing: "Preparing queue...",
    statusUploadingRef: "Uploading reference image",
    statusSubmitting: "Sending workflow to queue...",
    statusQueued: "Queued",
    statusCompleted: "Completed!",
    statusNewImages: "new image(s)",
    statusError: "Error",
    statusUnknownError: "An unknown error occurred.",
    statusInterruptFailed: "Failed to interrupt running task."
  },

  tr: {
    // Header
    save: "KAYDET",
    update: "GÜNCELLE",
    confirm: "ONAYLA",
    promptNamePlaceholder: "Prompt adı...",
    exportJson: "JSON İNDİR",
    randomizeTitle: "Rastgele stil seç",
    settings: "⚙ AYARLAR",
    backToMixer: "← MİKSER",
    generate: "ÜRET",
    sending: "GÖNDERİLİYOR...",

    // Left Sidebar
    categories: "KATEGORİLER",
    active: "AKTİF",
    savedPrompts: "KAYITLI PROMPTLAR",
    searchSaved: "Kayıtlarda ara...",
    noSavedPrompts: "Henüz kayıtlı prompt yok.",
    deleteLabel: "Sil",

    // Category labels
    catNames: {
      "subject-character": "ÖZNE & KARAKTER",
      "framing-angle": "KADRAJ & AÇI",
      "object-removal": "OBJE KALDIRMA",
      "themes-eras": "TEMALAR & DÖNEMLER",
      "art-style": "SANAT STİLİ",
      lighting: "IŞIK & ATMOSFER",
      "color-mood": "RENK & DUYGU",
      "camera-details": "KAMERA & LENS",
      "composition-ratio": "KOMPOZİSYON",
      "vfx-elements": "EFEKT & DİNAMİK",
      preservation: "KORUMA KURALLARI"
    },

    // Center Options & Prompt Box
    resetCategory: "KATEGORİYİ SIFIRLA",
    promptTitle: "Prompt",
    tabTag: "Etiket",
    copy: "KOPYALA",
    copied: "KOPYALANDI ✓",
    clear: "TEMİZLE",
    promptInputLabel: "ÖZEL PROMPT & DETAYLAR",
    promptInputHint: "İsteğe bağlı • Hedef veya ekstra detay yazın",
    promptInputPlaceholder:
      "Promptunuzu buraya yazın (örn: Edit the portrait subject in <image 1>...)",
    jsonOutput: "JSON ÇIKTISI",
    generatedPrompt: "OLUŞTURULAN PROMPT",
    chars: "karakter",
    emptyGeneratedPrompt:
      "Seçilen stiller ve yazdığınız prompt burada birleştirilecek...",
    copyPromptBtn: "Prompt'u Kopyala",
    copiedBtn: "Kopyalandı!",
    queueing: "Gönderiliyor...",
    queueAnother: "Sıraya Ekle",
    generateImage: "Görsel Üret",
    queueToComfy: "ComfyUI Kuyruğuna Gönder",
    randomSeed: "Rastgele Seed",
    fixedSeed: "Sabit Seed",
    rndSeed: "RST SEED",
    rndSeedTitle: "Her üretimde rastgele seed kullan",
    queue: "SIRA",

    // Right Sidebar
    liveQueue: "CANLI KUYRUK",
    stop: "DURDUR",
    wsLive: "WS CANLI",
    poll: "YOKLAMA",
    running: "Çalışıyor",
    working: "İşleniyor",
    queued: "Sırada",
    waiting: "Bekliyor",
    removeFromQueue: "Kuyruktan çıkar",
    referenceImages: "REFERANS GÖRSELLER",
    removeImage: "Görseli kaldır",
    outputPreview: "ÇIKTI ÖNİZLEMESİ",
    openGalleryTitle: "Büyük Galeri Modalını Aç",
    generatingImage: "Görsel üretiliyor...",
    emptyPreview: "Üretilen görsel önizlemesi burada görüntülenecek.",
    saveFile: "KAYDET ↗",

    // Output Gallery Modal
    outputGallery: "ÇIKTI GALERİSİ",
    close: "ESC ×",
    prevImage: "Önceki görsel",
    nextImage: "Sonraki görsel",

    // ComfyUI Settings
    enableGenerationLabel: "Görsel Üretimini Etkinleştir (ComfyUI)",
    enableGenerationHint:
      "Kapalıyken uygulama ComfyUI'a bağlanmadan yalnızca prompt oluşturucu olarak çalışır.",
    serverSettingsTitle: "ComfyUI Sunucu & Çıktı Ayarları",
    serverSettingsSub:
      "Yerel ComfyUI sunucusu (localhost:8188) ile haberleşir",
    testConnection: "Bağlantıyı Test Et",
    comfyEndpoint: "ComfyUI Endpoint",
    savePrefix: "Save Image Path / Prefix",
    selectedRefMappings: "Seçili Referans Görsel Node Eşleştirmeleri",
    workflowTitle: "Workflow API JSON & Node ID Eşleştirme",
    workflowSub:
      "ComfyUI arayüzünden Save (API Format) ile alınan JSON ve Node ID'ler",
    loadDefaultFlow: "pm-flow.json Yükle",
    selectJsonFile: "JSON Dosyası Seç",
    loadImageId: "LoadImage Node ID",
    textEncodeId: "Text Encode (Qwen 2.1) ID",
    emptyLatentId: "EmptyLatentImage ID",
    saveImageId: "SaveImage Node ID",
    workflowJsonLabel: "Workflow API JSON",
    workflowJsonPlaceholder:
      'ComfyUI "Save (API Format)" JSON içeriğini buraya yapıştırın...',

    // Runtime Statuses
    statusReady: "Hazır",
    statusConnecting: "Bağlanılıyor...",
    statusConnected: "ComfyUI Bağlı ✓",
    statusConnFailed: "Bağlantı başarısız",
    statusMissingFlow: "Lütfen ComfyUI Ayarları sekmesinden Workflow JSON girin.",
    statusInvalidJson: "Workflow JSON geçerli bir JSON formatında değil.",
    statusPreparing: "Kuyruğa hazırlanıyor...",
    statusUploadingRef: "Referans görsel yükleniyor",
    statusSubmitting: "Workflow kuyruğa gönderiliyor...",
    statusQueued: "Kuyruğa eklendi",
    statusCompleted: "Tamamlandı!",
    statusNewImages: "yeni görsel",
    statusError: "Hata",
    statusUnknownError: "Bilinmeyen bir hata oluştu.",
    statusInterruptFailed: "Görev durdurulamadı."
  }
};
