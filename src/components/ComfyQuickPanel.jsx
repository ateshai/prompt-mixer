import { useEffect, useState } from "react";
import { MAX_REF_IMAGES } from "../hooks/useComfyRunner";
import OutputGalleryModal from "./OutputGalleryModal";

export default function ComfyQuickPanel({ comfy, t }) {
  const [isDraggingRef, setIsDraggingRef] = useState(false);
  const [selectedOutputIdx, setSelectedOutputIdx] = useState(0);
  const [isRefsOpen, setIsRefsOpen] = useState(false);
  const [isOutputOpen, setIsOutputOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const {
    width,
    height,
    refImages,
    wsConnected,
    isSubmitting,
    runState,
    queueState,
    liveProgress,
    addRefFiles,
    removeRefImage,
    generate,
    interruptRunning,
    deletePending
  } = comfy;

  // Reset preview index to latest image whenever a new image arrives
  useEffect(() => {
    setSelectedOutputIdx(0);
  }, [runState.images.length]);

  function handleRefDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!isDraggingRef) setIsDraggingRef(true);
  }

  function handleRefDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingRef(false);
  }

  function handleRefDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingRef(false);
    addRefFiles(e.dataTransfer?.files);
  }

  const activeOutput =
    runState.images[selectedOutputIdx] || runState.images[0] || null;
  const thumbs = runState.images.slice(0, 4);
  const runningItem = queueState.running[0] || null;
  const progressPct =
    liveProgress.max > 0
      ? Math.min(100, Math.round((liveProgress.value / liveProgress.max) * 100))
      : 35;

  return (
    <aside className="d01-right-col" aria-label="ComfyUI Studio Panel">
      {/* ComfyUI WS Status & Generate */}
      <div className="d01-card d01-comfy-top-bar">
        <span className="d01-status-pill">
          <span className={`d01-dot${wsConnected ? " green" : " muted"}`} />
          <span>COMFYUI WS</span>
        </span>
        <button
          type="button"
          className="d01-generate-cta"
          disabled={isSubmitting}
          onClick={generate}
        >
          <span aria-hidden="true">▷</span>
          <span>{isSubmitting ? t.sending : t.generate}</span>
        </button>
      </div>

      {/* 1. LIVE QUEUE */}
      <div className="d01-card">
        <div className="d01-card-top">
          <span className="d01-label">{t.liveQueue}</span>
          <div className="d01-queue-top-right">
            {queueState.running.length > 0 && (
              <button
                type="button"
                className="d01-stop-btn"
                onClick={interruptRunning}
              >
                {t.stop}
              </button>
            )}
            <span className="d01-mono-muted">
              {wsConnected ? t.wsLive : t.poll}
            </span>
          </div>
        </div>

        {(runningItem || liveProgress.nodeId) && (
          <div className="d01-queue-running-box">
            <div className="d01-queue-row-top">
              <span className="d01-queue-node">
                {liveProgress.nodeTitle || t.running} • #
                {runningItem?.number ?? "—"}
              </span>
              <span className="d01-queue-steps">
                {liveProgress.max > 0
                  ? `${liveProgress.value} / ${liveProgress.max}`
                  : t.working}
              </span>
            </div>
            <div className="d01-progress-track">
              <div
                className={`d01-progress-fill${
                  liveProgress.max === 0 ? " indeterminate" : ""
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {queueState.pending.length > 0 && (
          <div className="d01-pending-list">
            {queueState.pending.map((item) => (
              <div key={item.promptId} className="d01-pending-item">
                <span className="d01-mono-muted">
                  #{item.number} • {t.queued}
                </span>
                <div className="d01-pending-right">
                  <span className="d01-waiting-txt">{t.waiting}</span>
                  <button
                    type="button"
                    className="d01-pending-del"
                    title={t.removeFromQueue}
                    onClick={() => deletePending(item.promptId)}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!runningItem &&
          !liveProgress.nodeId &&
          queueState.pending.length === 0 && (
            <div className="d01-empty-line">{runState.status}</div>
          )}

        {runState.error && (
          <div className="status-banner status-err" style={{ marginTop: 10 }}>
            {runState.error}
          </div>
        )}
      </div>

      {/* 2. REFERENCE IMAGES (Accordion) */}
      <div
        className={`d01-card${isDraggingRef ? " drag-over-card" : ""}`}
        onDragEnter={handleRefDragOver}
        onDragOver={handleRefDragOver}
        onDragLeave={handleRefDragLeave}
        onDrop={handleRefDrop}
      >
        <button
          type="button"
          className={`d01-acc-trigger${isRefsOpen ? " open" : ""}`}
          aria-expanded={isRefsOpen}
          onClick={() => setIsRefsOpen((prev) => !prev)}
        >
          <span className="d01-acc-left">
            <span className="d01-acc-chevron" aria-hidden="true">
              ▸
            </span>
            <span className="d01-label">{t.referenceImages}</span>
          </span>
          <span className="d01-mono-muted">
            {refImages.length} / {MAX_REF_IMAGES}
          </span>
        </button>

        {isRefsOpen && (
          <div className="d01-ref-slots" style={{ marginTop: 12 }}>
            {[0, 1, 2, 3].map((slotIdx) => {
              const item = refImages[slotIdx];
              if (item) {
                return (
                  <div key={item.id} className="d01-ref-slot filled">
                    <img src={item.previewUrl} alt={item.file.name} />
                    <span className="d01-ref-node-tag">
                      #{item.nodeId || "?"}
                    </span>
                    <button
                      type="button"
                      className="d01-ref-del"
                      aria-label={`${t.removeImage}: ${item.file.name}`}
                      onClick={() => removeRefImage(item.id)}
                    >
                      ×
                    </button>
                  </div>
                );
              }
              return (
                <label key={slotIdx} className="d01-ref-slot empty">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={(e) => {
                      addRefFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <span aria-hidden="true">+</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. OUTPUT PREVIEW (Accordion) */}
      <div className="d01-card d01-output-card">
        <div className="d01-output-acc-header">
          <button
            type="button"
            className={`d01-acc-trigger${isOutputOpen ? " open" : ""}`}
            aria-expanded={isOutputOpen}
            onClick={() => setIsOutputOpen((prev) => !prev)}
          >
            <span className="d01-acc-left">
              <span className="d01-acc-chevron" aria-hidden="true">
                ▸
              </span>
              <span className="d01-label">
                {t.outputPreview} ({runState.images.length})
              </span>
            </span>
            <span className="d01-mono-muted">
              {width}×{height}
            </span>
          </button>
          {runState.images.length > 0 && (
            <button
              type="button"
              className="d01-mini-btn"
              title={t.openGalleryTitle}
              onClick={() => setIsGalleryOpen(true)}
            >
              ⤢
            </button>
          )}
        </div>

        {isOutputOpen && (
          <div style={{ marginTop: 12 }}>
            <div className="d01-preview-frame">
              {!activeOutput ? (
                <div className="d01-preview-empty">
                  {queueState.running.length > 0
                    ? t.generatingImage
                    : t.emptyPreview}
                </div>
              ) : (
                <>
                  <img
                    src={activeOutput.url}
                    alt={activeOutput.filename}
                    style={{ cursor: "zoom-in" }}
                    onClick={() => setIsGalleryOpen(true)}
                  />
                  <div className="d01-preview-badges">
                    <span className="d01-preview-pill">
                      {activeOutput.filename.split(".").pop()?.toUpperCase() ||
                        "PNG"}{" "}
                      • #{selectedOutputIdx + 1}
                    </span>
                    <a
                      href={activeOutput.url}
                      target="_blank"
                      rel="noreferrer"
                      download={activeOutput.filename}
                      className="d01-preview-pill d01-preview-link"
                    >
                      {t.saveFile}
                    </a>
                  </div>
                </>
              )}
            </div>

            {thumbs.length > 0 && (
              <div className="d01-output-thumbs">
                {thumbs.map((img, idx) => (
                  <button
                    key={`${img.filename}-${idx}`}
                    type="button"
                    className={`d01-output-thumb${
                      idx === selectedOutputIdx ? " active" : ""
                    }`}
                    onClick={() => setSelectedOutputIdx(idx)}
                    title={img.filename}
                  >
                    <img src={img.url} alt={img.filename} />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <OutputGalleryModal
        isOpen={isGalleryOpen}
        images={runState.images}
        selectedIdx={selectedOutputIdx}
        onSelectIdx={setSelectedOutputIdx}
        onClose={() => setIsGalleryOpen(false)}
        t={t}
      />
    </aside>
  );
}
