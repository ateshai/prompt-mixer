import { useEffect, useState } from "react";

export default function PromptWorkspaceCard({
  subject,
  onSubjectChange,
  format,
  onFormatChange,
  finalPrompt,
  activeItems,
  onRemoveTag,
  onClearAll,
  comfy,
  t
}) {
  const [viewMode, setViewMode] = useState("prompt"); // "prompt" | "json"
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let timer;
    if (copied) {
      timer = setTimeout(() => setCopied(false), 1600);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [copied]);

  async function handleCopy() {
    const textToCopy =
      viewMode === "json"
        ? JSON.stringify(
            { format, subject, activeItems, finalPrompt },
            null,
            2
          )
        : finalPrompt;

    if (!textToCopy) return;

    let ok = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      const tmp = document.createElement("textarea");
      tmp.value = textToCopy;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.focus();
      tmp.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(tmp);
    }

    if (ok) {
      setCopied(true);
    }
  }

  const queueTotal =
    comfy.queueState.running.length + comfy.queueState.pending.length;

  const displayedText =
    viewMode === "json"
      ? JSON.stringify(
          {
            format,
            subject,
            tags: activeItems.map((i) => i.label),
            prompt: finalPrompt
          },
          null,
          2
        )
      : finalPrompt;

  return (
    <section className="d01-card d01-prompt-card" aria-label="Prompt Output">
      <div className="d01-prompt-header">
        <div className="d01-prompt-title-group">
          <h2>{t.promptTitle}</h2>
          <div className="d01-subtabs" role="tablist" aria-label="Prompt Format">
            <button
              type="button"
              className={`d01-subtab${
                viewMode === "prompt" && format === "qwen" ? " active" : ""
              }`}
              onClick={() => {
                setViewMode("prompt");
                onFormatChange("qwen");
              }}
            >
              Qwen 2.1
            </button>
            <button
              type="button"
              className={`d01-subtab${
                viewMode === "prompt" && format === "natural" ? " active" : ""
              }`}
              onClick={() => {
                setViewMode("prompt");
                onFormatChange("natural");
              }}
            >
              {t.tabTag}
            </button>
            <button
              type="button"
              className={`d01-subtab${
                viewMode === "prompt" && format === "midjourney" ? " active" : ""
              }`}
              onClick={() => {
                setViewMode("prompt");
                onFormatChange("midjourney");
              }}
            >
              Midjourney
            </button>
            <button
              type="button"
              className={`d01-subtab${viewMode === "json" ? " active" : ""}`}
              onClick={() => setViewMode("json")}
            >
              JSON
            </button>
          </div>
        </div>

        <div className="d01-prompt-actions">
          <button
            type="button"
            className={`d01-mini-btn${copied ? " copied" : ""}`}
            disabled={!displayedText}
            onClick={handleCopy}
          >
            {copied ? t.copied : t.copy}
          </button>
          <button type="button" className="d01-mini-btn" onClick={onClearAll}>
            {t.clear}
          </button>
        </div>
      </div>

      {/* Active Selected Tags */}
      {activeItems.length > 0 && (
        <div className="d01-tag-chips">
          {activeItems.map((item) => (
            <span
              key={`${item.groupId}-${item.optionId}`}
              className="d01-chip"
            >
              <span>{item.label}</span>
              <button
                type="button"
                aria-label={`${item.label} kaldır`}
                onClick={() => onRemoveTag(item.groupId, item.optionId)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Editable User Prompt Input */}
      <div className="d01-input-header">
        <span className="d01-label">{t.promptInputLabel}</span>
        <span className="d01-mono-muted">{t.promptInputHint}</span>
      </div>
      <textarea
        className="d01-prompt-textarea"
        rows={3}
        value={subject}
        onChange={(e) => onSubjectChange(e.target.value)}
        placeholder={t.promptInputPlaceholder}
      />

      {/* Generated Final Prompt Output */}
      <div className="d01-generated-box">
        <div className="d01-generated-header">
          <span className="d01-label">
            {viewMode === "json" ? t.jsonOutput : t.generatedPrompt}
          </span>
          <span className="d01-mono-muted">
            {displayedText.length} {t.chars}
          </span>
        </div>
        <pre className="d01-generated-pre">
          {displayedText || t.emptyGeneratedPrompt}
        </pre>
      </div>

      {/* Bottom Generate Action Bar */}
      <div className="d01-generate-bar">
        <div className="d01-generate-left">
          <button
            type="button"
            className={`d01-copy-prompt-btn${copied ? " copied" : ""}`}
            disabled={!displayedText}
            onClick={handleCopy}
          >
            <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
            <span>{copied ? t.copiedBtn : t.copyPromptBtn}</span>
          </button>

          {comfy.enableGeneration && (
            <button
              type="button"
              className="d01-generate-main"
              disabled={comfy.isSubmitting}
              onClick={comfy.generate}
            >
              <span className="d01-play-icon" aria-hidden="true">
                ▶
              </span>
              <span className="d01-gen-text">
                <strong>
                  {comfy.isSubmitting
                    ? t.queueing
                    : comfy.queueState.running.length > 0
                    ? t.queueAnother
                    : t.generateImage}
                </strong>
                <small>
                  {t.queueToComfy} • {comfy.width}×{comfy.height} •{" "}
                  {comfy.randomizeSeed ? t.randomSeed : t.fixedSeed}
                </small>
              </span>
            </button>
          )}
        </div>

        {comfy.enableGeneration && (
          <div className="d01-generate-right">
            <label className="d01-seed-chip" title={t.rndSeedTitle}>
              <input
                type="checkbox"
                checked={comfy.randomizeSeed}
                onChange={(e) => comfy.setRandomizeSeed(e.target.checked)}
              />
              <span>{t.rndSeed}</span>
            </label>
            <span className="d01-queue-pill">
              {t.queue} {queueTotal}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
