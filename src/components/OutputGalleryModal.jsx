import { useEffect } from "react";

export default function OutputGalleryModal({
  isOpen,
  images,
  selectedIdx,
  onSelectIdx,
  onClose,
  t
}) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        onSelectIdx((selectedIdx - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight" && images.length > 1) {
        onSelectIdx((selectedIdx + 1) % images.length);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length, selectedIdx, onSelectIdx, onClose]);

  if (!isOpen || images.length === 0) return null;

  const current = images[selectedIdx] || images[0];

  return (
    <div
      className="d01-gallery-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Generated Images Gallery"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="d01-gallery-modal">
        <div className="d01-gallery-top">
          <div className="d01-gallery-meta">
            <span className="d01-label">{t.outputGallery}</span>
            <span className="d01-mono-muted">
              {selectedIdx + 1} / {images.length} • {current.filename}
            </span>
          </div>
          <div className="d01-gallery-actions">
            <a
              href={current.url}
              target="_blank"
              rel="noreferrer"
              download={current.filename}
              className="d01-mini-btn"
              style={{ textDecoration: "none" }}
            >
              {t.saveFile}
            </a>
            <button
              type="button"
              className="d01-mini-btn"
              aria-label={t.close}
              onClick={onClose}
            >
              {t.close}
            </button>
          </div>
        </div>

        <div className="d01-gallery-stage">
          {images.length > 1 && (
            <button
              type="button"
              className="d01-gallery-nav prev"
              aria-label={t.prevImage}
              onClick={() =>
                onSelectIdx((selectedIdx - 1 + images.length) % images.length)
              }
            >
              ‹
            </button>
          )}

          <img
            src={current.url}
            alt={current.filename}
            className="d01-gallery-main-img"
          />

          {images.length > 1 && (
            <button
              type="button"
              className="d01-gallery-nav next"
              aria-label={t.nextImage}
              onClick={() => onSelectIdx((selectedIdx + 1) % images.length)}
            >
              ›
            </button>
          )}
        </div>

        {images.length > 1 && (
          <div className="d01-gallery-strip">
            {images.map((img, idx) => (
              <button
                key={`${img.filename}-${idx}`}
                type="button"
                className={`d01-gallery-strip-item${
                  idx === selectedIdx ? " active" : ""
                }`}
                onClick={() => onSelectIdx(idx)}
                title={img.filename}
              >
                <img src={img.url} alt={img.filename} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
