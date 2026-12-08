import { MAX_REF_IMAGES } from "../hooks/useComfyRunner";

export default function ComfyRunner({ comfy, t }) {
  const {
    enableGeneration,
    setEnableGeneration,
    config,
    setConfig,
    refImages,
    connStatus,
    updateNodeId,
    updateRefImageNodeId,
    removeRefImage,
    resetToDefaultFlow,
    testConnection
  } = comfy;

  function handleJsonFileImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setConfig((prev) => ({ ...prev, workflowJson: reader.result }));
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <main className="comfy-settings-layout">
      <section className="form-column" aria-label="ComfyUI Ayarları">
        <article className="card d01-flag-card">
          <div className="d01-flag-row">
            <div>
              <h2>{t.enableGenerationLabel}</h2>
              <p className="card-subtitle">{t.enableGenerationHint}</p>
            </div>
            <label className="d01-toggle-switch">
              <input
                type="checkbox"
                checked={enableGeneration}
                onChange={(e) => setEnableGeneration(e.target.checked)}
              />
              <span className="d01-toggle-slider" />
            </label>
          </div>
        </article>

        <article className="card">
          <div className="card-header">
            <div>
              <h2>{t.serverSettingsTitle}</h2>
              <p className="card-subtitle">{t.serverSettingsSub}</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={testConnection}
            >
              {t.testConnection}
            </button>
          </div>

          <div className="comfy-grid-2">
            <label className="field-label">
              <span>{t.comfyEndpoint}</span>
              <input
                type="text"
                className="text-input single-line"
                value={config.baseUrl}
                onChange={(e) =>
                  setConfig((prev) => ({ ...prev, baseUrl: e.target.value }))
                }
                placeholder="/comfyui"
              />
            </label>

            <label className="field-label">
              <span>{t.savePrefix}</span>
              <input
                type="text"
                className="text-input single-line"
                value={config.filenamePrefix}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    filenamePrefix: e.target.value
                  }))
                }
                placeholder="img"
              />
            </label>
          </div>

          {connStatus.state !== "idle" && (
            <div
              className={`status-banner ${
                connStatus.state === "ok"
                  ? "status-ok"
                  : connStatus.state === "error"
                  ? "status-err"
                  : ""
              }`}
            >
              {connStatus.message}
            </div>
          )}

          {refImages.length > 0 && (
            <div className="ref-upload-block">
              <div className="group-header">
                <span className="group-title">
                  {t.selectedRefMappings} ({refImages.length}/{MAX_REF_IMAGES})
                </span>
              </div>
              <div className="ref-gallery">
                {refImages.map((item, idx) => (
                  <div key={item.id} className="ref-card">
                    <img
                      src={item.previewUrl}
                      alt={item.file.name}
                      className="ref-thumb"
                    />
                    <div className="ref-card-info">
                      <span className="ref-card-name" title={item.file.name}>
                        {idx + 1}. {item.file.name}
                      </span>
                      <label className="ref-node-inline">
                        <span>Node ID:</span>
                        <input
                          type="text"
                          className="text-input single-line ref-node-input"
                          value={item.nodeId}
                          onChange={(e) =>
                            updateRefImageNodeId(item.id, e.target.value)
                          }
                          placeholder={config.nodeIds.loadImage || "34"}
                        />
                      </label>
                    </div>
                    <button
                      type="button"
                      className="ref-remove-btn"
                      aria-label={`${item.file.name} görselini kaldır`}
                      onClick={() => removeRefImage(item.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        <article className="card">
          <div className="card-header">
            <div>
              <h2>{t.workflowTitle}</h2>
              <p className="card-subtitle">{t.workflowSub}</p>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={resetToDefaultFlow}
              >
                {t.loadDefaultFlow}
              </button>
              <label className="btn btn-secondary btn-sm" style={{ cursor: "pointer" }}>
                {t.selectJsonFile}
                <input
                  type="file"
                  accept=".json,application/json"
                  hidden
                  onChange={handleJsonFileImport}
                />
              </label>
            </div>
          </div>

          <div className="comfy-grid-4">
            <label className="field-label">
              <span>{t.loadImageId}</span>
              <input
                type="text"
                className="text-input single-line"
                value={config.nodeIds.loadImage}
                onChange={(e) => updateNodeId("loadImage", e.target.value)}
                placeholder="34"
              />
            </label>
            <label className="field-label">
              <span>{t.textEncodeId}</span>
              <input
                type="text"
                className="text-input single-line"
                value={config.nodeIds.textEncode}
                onChange={(e) => updateNodeId("textEncode", e.target.value)}
                placeholder="4"
              />
            </label>
            <label className="field-label">
              <span>{t.emptyLatentId}</span>
              <input
                type="text"
                className="text-input single-line"
                value={config.nodeIds.emptyLatent}
                onChange={(e) => updateNodeId("emptyLatent", e.target.value)}
                placeholder="22"
              />
            </label>
            <label className="field-label">
              <span>{t.saveImageId}</span>
              <input
                type="text"
                className="text-input single-line"
                value={config.nodeIds.saveImage}
                onChange={(e) => updateNodeId("saveImage", e.target.value)}
                placeholder="8"
              />
            </label>
          </div>

          <label className="field-label" style={{ marginTop: 14 }}>
            <span>{t.workflowJsonLabel}</span>
            <textarea
              className="text-input json-textarea"
              rows={12}
              value={config.workflowJson}
              onChange={(e) =>
                setConfig((prev) => ({ ...prev, workflowJson: e.target.value }))
              }
              placeholder={t.workflowJsonPlaceholder}
            />
          </label>
        </article>
      </section>
    </main>
  );
}
