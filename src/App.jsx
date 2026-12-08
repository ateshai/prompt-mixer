import { useEffect, useMemo, useState } from "react";
import { PRESET_SECTIONS, QUICK_SUBJECTS } from "./data/presets";
import PromptWorkspaceCard from "./components/PromptWorkspaceCard";
import ComfyQuickPanel from "./components/ComfyQuickPanel";
import ComfyRunner from "./components/ComfyRunner";
import { useComfyRunner } from "./hooks/useComfyRunner";
import { useSavedPrompts } from "./hooks/useSavedPrompts";
import { L, TRANSLATIONS } from "./i18n/translations";

const CATEGORY_META = {
  "subject-character": { icon: "☺", short: "SUBJECT & CHAR" },
  "framing-angle": { icon: "⊡", short: "FRAMING & ANGLE" },
  "object-removal": { icon: "⊘", short: "OBJECT REMOVAL" },
  "themes-eras": { icon: "✦", short: "THEMES & ERAS" },
  "art-style": { icon: "◈", short: "ART STYLE" },
  lighting: { icon: "☀", short: "LIGHTING" },
  "color-mood": { icon: "◐", short: "COLOR & MOOD" },
  "camera-details": { icon: "◎", short: "CAMERA & LENS" },
  "composition-ratio": { icon: "⊞", short: "COMPOSITION" },
  "vfx-elements": { icon: "⚡", short: "VFX & DYNAMICS" },
  preservation: { icon: "⊟", short: "PRESERVATION" }
};

function createEmptySelections() {
  const initial = {};
  PRESET_SECTIONS.forEach((section) => {
    section.groups.forEach((group) => {
      initial[group.id] = [];
    });
  });
  return initial;
}

function getSelectedOptions(groupId, selections) {
  const ids = selections[groupId] || [];
  for (const section of PRESET_SECTIONS) {
    const group = section.groups.find((g) => g.id === groupId);
    if (group) {
      return group.options.filter((opt) => ids.includes(opt.id));
    }
  }
  return [];
}

function joinList(items) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function ensureSentence(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

function buildQwenPrompt(subject, extra, selections) {
  const sentences = [];
  const trimmedSubject = subject.replace(/\s+/g, " ").trim();

  if (trimmedSubject) {
    sentences.push(ensureSentence(trimmedSubject));
  }

  // Subject Type & Character
  const subjectFocus = getSelectedOptions("subject-focus", selections).map(
    (o) => o.prompt
  );
  const archetypeTypes = getSelectedOptions(
    "character-archetype-type",
    selections
  ).map((o) => o.prompt);
  const expressions = getSelectedOptions("character-archetype", selections).map(
    (o) => o.prompt
  );
  const charDetails = [...archetypeTypes, ...expressions];
  if (subjectFocus.length && charDetails.length) {
    sentences.push(
      `Frame a ${subjectFocus[0]} featuring a ${joinList(charDetails)}.`
    );
  } else if (subjectFocus.length) {
    sentences.push(`Frame a ${subjectFocus[0]}.`);
  } else if (charDetails.length) {
    sentences.push(`Give the character ${joinList(charDetails)}.`);
  }

  // Framing, Direction, Degree & Angle
  const framing = getSelectedOptions("framing", selections).map((o) => o.prompt);
  const viewpoint = getSelectedOptions("viewpoint", selections).map((o) => o.prompt);
  const degree = getSelectedOptions("angle-degree", selections).map((o) => o.prompt);
  const angle = getSelectedOptions("angle", selections).map((o) => o.prompt);
  const perspectiveParts = [...viewpoint, ...degree, ...angle];

  if (framing.length && perspectiveParts.length) {
    sentences.push(
      `Reframe the scene to a ${framing[0]} from a ${joinList(perspectiveParts)}.`
    );
  } else if (framing.length) {
    sentences.push(`Reframe the scene to a ${framing[0]}.`);
  } else if (perspectiveParts.length) {
    sentences.push(
      `Change the camera perspective to a ${joinList(perspectiveParts)}.`
    );
  }

  // Object Removal
  const removals = getSelectedOptions("remove-items", selections).map(
    (o) => o.prompt
  );
  if (removals.length) {
    sentences.push(
      `Remove ${joinList(removals)}, seamlessly inpainting any occluded areas.`
    );
  }

  // Themes & Eras
  const themes = getSelectedOptions("theme", selections).map((o) => o.prompt);
  if (themes.length) {
    sentences.push(`Apply a ${joinList(themes)} theme.`);
  }

  // Art Style & Medium
  const mediums = getSelectedOptions("medium", selections).map((o) => o.prompt);
  if (mediums.length) {
    sentences.push(`Transform the visual style into ${joinList(mediums)}.`);
  }

  // Lighting & Atmosphere
  const lighting = getSelectedOptions("lighting-type", selections).map(
    (o) => o.prompt
  );
  const atmosphere = getSelectedOptions("atmosphere", selections).map(
    (o) => o.prompt
  );
  if (lighting.length && atmosphere.length) {
    sentences.push(
      `Adjust the lighting to ${joinList(lighting)} with ${joinList(atmosphere)}.`
    );
  } else if (lighting.length) {
    sentences.push(`Adjust the lighting to ${joinList(lighting)}.`);
  } else if (atmosphere.length) {
    sentences.push(`Add ${joinList(atmosphere)} to the atmosphere.`);
  }

  // Color Palette & Mood
  const palette = getSelectedOptions("palette", selections).map((o) => o.prompt);
  if (palette.length) {
    sentences.push(`Apply ${joinList(palette)}.`);
  }

  // Camera, Lens & Quality
  const gear = getSelectedOptions("camera-gear", selections).map((o) => o.prompt);
  const lens = getSelectedOptions("lens", selections).map((o) => o.prompt);
  const quality = getSelectedOptions("quality", selections).map((o) => o.prompt);
  const optics = [...gear, ...lens, ...quality];
  if (optics.length) {
    sentences.push(`Render with ${joinList(optics)}.`);
  }

  // Composition & Aspect Ratio
  const comp = getSelectedOptions("composition", selections).map(
    (o) => o.prompt
  );
  const ratio = getSelectedOptions("aspect-ratio", selections).map(
    (o) => o.label
  );
  if (comp.length && ratio.length) {
    sentences.push(`Use a ${joinList(comp)} in a ${ratio[0]} aspect ratio.`);
  } else if (comp.length) {
    sentences.push(`Use a ${joinList(comp)}.`);
  } else if (ratio.length) {
    sentences.push(`Output in a ${ratio[0]} aspect ratio.`);
  }

  // VFX, Elements & Dynamics
  const vfx = getSelectedOptions("elemental-powers", selections).map(
    (o) => o.prompt
  );
  if (vfx.length) {
    sentences.push(`Add dynamic visual effects with ${joinList(vfx)}.`);
  }

  // Additional Details
  const trimmedExtra = extra.replace(/\s+/g, " ").trim();
  if (trimmedExtra) {
    sentences.push(ensureSentence(trimmedExtra));
  }

  // Preservation Rules
  const preserve = getSelectedOptions("preserve", selections).map(
    (o) => o.prompt
  );
  if (preserve.length) {
    sentences.push(`Keep ${joinList(preserve)} completely unchanged.`);
  }

  return sentences.join(" ");
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const savedLang = localStorage.getItem("prompt-mixer-lang");
      return savedLang === "tr" ? "tr" : "en";
    } catch {
      return "en";
    }
  });
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("prompt-mixer-lang", lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  const [activeTab, setActiveTab] = useState("mixer"); // "mixer" | "comfy"
  const [activeCategoryId, setActiveCategoryId] = useState(
    PRESET_SECTIONS[0].id
  );
  const [subject, setSubject] = useState("");
  const [extra, setExtra] = useState("");
  const [format, setFormat] = useState("qwen");
  const [selections, setSelections] = useState(createEmptySelections);

  const [savedSearch, setSavedSearch] = useState("");
  const [saveTitle, setSaveTitle] = useState("");
  const [showSaveInput, setShowSaveInput] = useState(false);

  const saved = useSavedPrompts();

  function handleToggleOption(group, optionId) {
    setSelections((prev) => {
      const current = prev[group.id] || [];
      let next;
      if (group.mode === "single") {
        next = current.includes(optionId) ? [] : [optionId];
      } else {
        next = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId];
      }
      return { ...prev, [group.id]: next };
    });
  }

  function handleClearSection(section) {
    setSelections((prev) => {
      const next = { ...prev };
      section.groups.forEach((g) => {
        next[g.id] = [];
      });
      return next;
    });
  }

  function handleRemoveTag(groupId, optionId) {
    setSelections((prev) => ({
      ...prev,
      [groupId]: (prev[groupId] || []).filter((id) => id !== optionId)
    }));
  }

  function handleClearAll() {
    setSubject("");
    setExtra("");
    setSelections(createEmptySelections());
  }

  function handleRandomize() {
    if (!subject.trim()) {
      const randomSubj =
        QUICK_SUBJECTS[Math.floor(Math.random() * QUICK_SUBJECTS.length)];
      setSubject(randomSubj);
    }

    const next = createEmptySelections();
    PRESET_SECTIONS.forEach((section) => {
      section.groups.forEach((group) => {
        if (group.mode === "single") {
          const pick =
            group.options[Math.floor(Math.random() * group.options.length)];
          next[group.id] = [pick.id];
        } else {
          const count = Math.random() > 0.45 ? 1 : 2;
          const pool = [...group.options];
          const picked = [];
          for (let i = 0; i < count && pool.length > 0; i++) {
            const idx = Math.floor(Math.random() * pool.length);
            picked.push(pool.splice(idx, 1)[0].id);
          }
          next[group.id] = picked;
        }
      });
    });
    setSelections(next);
  }

  function handleLoadSavedPrompt(entry) {
    setSubject(entry.subject || "");
    setExtra(entry.extra || "");
    if (entry.format) setFormat(entry.format);
    const merged = createEmptySelections();
    if (entry.selections) {
      Object.keys(merged).forEach((key) => {
        if (Array.isArray(entry.selections[key])) {
          merged[key] = [...entry.selections[key]];
        }
      });
    }
    setSelections(merged);
    saved.setActiveSavedId(entry.id);
    setSaveTitle(entry.name || "");
  }

  const { finalPrompt, activeItems } = useMemo(() => {
    const items = [];
    PRESET_SECTIONS.forEach((section) => {
      section.groups.forEach((group) => {
        const selectedIds = selections[group.id] || [];
        group.options.forEach((opt) => {
          if (selectedIds.includes(opt.id)) {
            items.push({
              groupId: group.id,
              optionId: opt.id,
              label: L(opt.label, lang)
            });
          }
        });
      });
    });

    if (format === "qwen") {
      return {
        finalPrompt: buildQwenPrompt(subject, extra, selections),
        activeItems: items
      };
    }

    const parts = [];
    const paramParts = [];

    const trimmedSubject = subject.trim();
    if (trimmedSubject) {
      parts.push(trimmedSubject);
    }

    PRESET_SECTIONS.forEach((section) => {
      section.groups.forEach((group) => {
        const selectedIds = selections[group.id] || [];
        group.options.forEach((opt) => {
          if (!selectedIds.includes(opt.id)) return;

          if (group.isParam) {
            if (format === "midjourney") {
              paramParts.push(opt.prompt);
            } else {
              parts.push(`${opt.label} aspect ratio`);
            }
          } else if (group.isRemoval) {
            parts.push(`remove ${opt.prompt}`);
          } else if (group.isPreservation) {
            parts.push(`keep ${opt.prompt} unchanged`);
          } else {
            parts.push(opt.prompt);
          }
        });
      });
    });

    const trimmedExtra = extra.trim();
    if (trimmedExtra) {
      parts.push(trimmedExtra);
    }

    let prompt = parts.join(", ");
    if (paramParts.length > 0) {
      prompt = prompt
        ? `${prompt} ${paramParts.join(" ")}`
        : paramParts.join(" ");
    }

    return { finalPrompt: prompt, activeItems: items };
  }, [subject, extra, format, selections, lang]);

  const comfy = useComfyRunner(
    finalPrompt,
    selections["aspect-ratio"]?.[0] || "",
    t
  );

  const activeSection =
    PRESET_SECTIONS.find((s) => s.id === activeCategoryId) ||
    PRESET_SECTIONS[0];

  const filteredSaved = saved.prompts.filter((p) => {
    const q = savedSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.finalPrompt || "").toLowerCase().includes(q)
    );
  });

  function handleHeaderSaveClick() {
    if (!finalPrompt.trim()) return;
    if (showSaveInput) {
      if (saved.activeSavedId) {
        saved.updatePrompt(saved.activeSavedId, {
          name: saveTitle,
          currentState: { subject, extra, format, selections },
          finalPrompt
        });
      } else {
        saved.savePrompt({
          name: saveTitle,
          currentState: { subject, extra, format, selections },
          finalPrompt
        });
      }
      setShowSaveInput(false);
    } else {
      setShowSaveInput(true);
    }
  }

  return (
    <div className="d01-shell">
      {/* Top Header Bar */}
      <header className="d01-topbar">
        <div
          className="d01-brand"
          role="button"
          tabIndex={0}
          onClick={() => setActiveTab("mixer")}
          onKeyDown={(e) => {
            if (e.key === "Enter") setActiveTab("mixer");
          }}
        >
          <div className="d01-brand-icon" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="d01-brand-name">PromptMixer</span>
        </div>

        <div className="d01-header-center">
          <span className="d01-status-pill">
            <span
              className={`d01-dot${saved.syncOk ? " green" : " amber"}`}
            />
            <span>saved-prompts.json</span>
          </span>

          {showSaveInput && (
            <input
              type="text"
              className="d01-header-save-input"
              value={saveTitle}
              onChange={(e) => setSaveTitle(e.target.value)}
              placeholder={t.promptNamePlaceholder}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleHeaderSaveClick();
                if (e.key === "Escape") setShowSaveInput(false);
              }}
            />
          )}

          <button
            type="button"
            className="d01-header-btn"
            disabled={!finalPrompt.trim()}
            onClick={handleHeaderSaveClick}
          >
            {showSaveInput
              ? saved.activeSavedId
                ? t.update
                : t.confirm
              : t.save}
          </button>

          <button
            type="button"
            className="d01-header-btn"
            disabled={saved.prompts.length === 0}
            onClick={saved.exportJson}
          >
            {t.exportJson}
          </button>

          <button
            type="button"
            className="d01-header-btn"
            title={t.randomizeTitle}
            onClick={handleRandomize}
          >
            🎲
          </button>

          <button
            type="button"
            className={`d01-header-btn${
              activeTab === "comfy" ? " active-tab" : ""
            }`}
            onClick={() =>
              setActiveTab((tab) => (tab === "mixer" ? "comfy" : "mixer"))
            }
          >
            {activeTab === "comfy" ? t.backToMixer : t.settings}
          </button>

          <div className="d01-lang-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={`d01-lang-btn${lang === "en" ? " active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={`d01-lang-btn${lang === "tr" ? " active" : ""}`}
              onClick={() => setLang("tr")}
            >
              TR
            </button>
          </div>
        </div>
      </header>

      {activeTab === "comfy" ? (
        <ComfyRunner comfy={comfy} t={t} />
      ) : (
        <main
          className={`d01-workspace${
            comfy.enableGeneration ? "" : " no-comfy"
          }`}
        >
          {/* Left Column: Categories + Saved Prompts */}
          <aside className="d01-left-col">
            <div className="d01-sidebar-block">
              <div className="d01-card-top">
                <span className="d01-label">{t.categories}</span>
                <span className="d01-mono-muted">
                  {activeItems.length} {t.active}
                </span>
              </div>

              <nav className="d01-cat-list" aria-label="Style Categories">
                {PRESET_SECTIONS.map((section) => {
                  const count = section.groups.reduce(
                    (sum, g) => sum + (selections[g.id]?.length || 0),
                    0
                  );
                  const meta = CATEGORY_META[section.id] || {
                    icon: "•",
                    short: L(section.title, lang).toUpperCase()
                  };
                  const catLabel = t.catNames?.[section.id] || meta.short;
                  const isActive = section.id === activeSection.id;

                  return (
                    <button
                      key={section.id}
                      type="button"
                      className={`d01-cat-btn${isActive ? " active" : ""}`}
                      onClick={() => setActiveCategoryId(section.id)}
                    >
                      <span className="d01-cat-left">
                        <span className="d01-cat-icon" aria-hidden="true">
                          {meta.icon}
                        </span>
                        <span className="d01-cat-name">{catLabel}</span>
                      </span>
                      <span
                        className={`d01-cat-badge${count > 0 ? " has" : ""}`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="d01-card d01-saved-box">
              <div className="d01-card-top">
                <span className="d01-label">{t.savedPrompts}</span>
                <span className="d01-mono-muted">{saved.prompts.length}</span>
              </div>

              <input
                type="text"
                className="d01-search-input"
                value={savedSearch}
                onChange={(e) => setSavedSearch(e.target.value)}
                placeholder={t.searchSaved}
              />

              <div className="d01-saved-list">
                {filteredSaved.length === 0 ? (
                  <div className="d01-empty-line">{t.noSavedPrompts}</div>
                ) : (
                  filteredSaved.map((entry) => (
                    <div
                      key={entry.id}
                      role="button"
                      tabIndex={0}
                      className={`d01-saved-row${
                        saved.activeSavedId === entry.id ? " active" : ""
                      }`}
                      onClick={() => handleLoadSavedPrompt(entry)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleLoadSavedPrompt(entry);
                      }}
                    >
                      <span className="d01-saved-name">{entry.name}</span>
                      <div className="d01-saved-right">
                        <span className="d01-saved-meta">
                          {entry.format === "qwen" ? "Qwen" : entry.format}
                        </span>
                        <button
                          type="button"
                          className="d01-saved-del"
                          aria-label={`${t.deleteLabel} ${entry.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            saved.deletePrompt(entry.id);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </aside>

          {/* Center Column: Active Category Options + Prompt Box */}
          <section className="d01-center-col">
            <article className="d01-card d01-options-card">
              <div className="d01-options-header">
                <div>
                  <h2>{L(activeSection.title, lang)}</h2>
                  {activeSection.subtitle && (
                    <p className="d01-options-sub">
                      {L(activeSection.subtitle, lang)}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="d01-mini-btn"
                  onClick={() => handleClearSection(activeSection)}
                >
                  {t.resetCategory}
                </button>
              </div>

              <div className="d01-groups-wrap">
                {activeSection.groups.map((group) => {
                  const selectedIds = selections[group.id] || [];
                  return (
                    <div key={group.id} className="d01-group">
                      <div className="d01-group-label">
                        {L(group.label, lang).toUpperCase()}
                      </div>
                      <div className="d01-pills-row">
                        {group.options.map((opt) => {
                          const isSelected = selectedIds.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              title={L(opt.hint, lang)}
                              aria-pressed={isSelected}
                              className={`d01-pill${
                                isSelected ? " selected" : ""
                              }`}
                              onClick={() => handleToggleOption(group, opt.id)}
                            >
                              <span className="d01-pill-dot" />
                              <span>{L(opt.label, lang)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>

            <PromptWorkspaceCard
              subject={subject}
              extra={extra}
              onSubjectChange={setSubject}
              onExtraChange={setExtra}
              format={format}
              onFormatChange={setFormat}
              finalPrompt={finalPrompt}
              activeItems={activeItems}
              onRemoveTag={handleRemoveTag}
              onClearAll={handleClearAll}
              comfy={comfy}
              t={t}
            />
          </section>

          {/* Right Column: Reference Images, Live Queue, Output Preview */}
          {comfy.enableGeneration && <ComfyQuickPanel comfy={comfy} t={t} />}
        </main>
      )}
    </div>
  );
}
