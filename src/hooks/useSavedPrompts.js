import { useEffect, useState } from "react";

const LOCAL_KEY = "prompt-mixer-saved-prompts-v1";

export function useSavedPrompts() {
  const [prompts, setPrompts] = useState([]);
  const [activeSavedId, setActiveSavedId] = useState(null);
  const [syncOk, setSyncOk] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (import.meta.env.DEV) {
        try {
          const res = await fetch("/api/saved-prompts");
          const contentType = res.headers.get("content-type") || "";
          if (res.ok && contentType.includes("application/json")) {
            const data = await res.json();
            if (!cancelled && Array.isArray(data)) {
              setPrompts(data);
              setSyncOk(true);
              localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
              return;
            }
          }
        } catch {
          // Fallback to localStorage
        }
      }
      setSyncOk(false);
      try {
        const raw = localStorage.getItem(LOCAL_KEY);
        if (!cancelled && raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setPrompts(parsed);
        }
      } catch {
        // Ignore
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function persistPrompts(nextList) {
    setPrompts(nextList);
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore
    }
    if (!import.meta.env.DEV) {
      setSyncOk(false);
      return;
    }
    try {
      const res = await fetch("/api/saved-prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextList)
      });
      setSyncOk(res.ok);
    } catch {
      setSyncOk(false);
    }
  }

  function savePrompt({ name, currentState, finalPrompt }) {
    if (!finalPrompt.trim()) return;
    const cleanName = name?.trim() || `Prompt #${prompts.length + 1}`;
    const entry = {
      id: `pm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      subject: currentState.subject,
      extra: currentState.extra,
      format: currentState.format,
      selections: currentState.selections,
      finalPrompt,
      updatedAt: new Date().toISOString()
    };
    const next = [entry, ...prompts];
    persistPrompts(next);
    setActiveSavedId(entry.id);
    return entry;
  }

  function updatePrompt(id, { name, currentState, finalPrompt }) {
    if (!id || !finalPrompt.trim()) return;
    const next = prompts.map((item) =>
      item.id === id
        ? {
            ...item,
            name: name?.trim() || item.name,
            subject: currentState.subject,
            extra: currentState.extra,
            format: currentState.format,
            selections: currentState.selections,
            finalPrompt,
            updatedAt: new Date().toISOString()
          }
        : item
    );
    persistPrompts(next);
  }

  function deletePrompt(id) {
    const next = prompts.filter((item) => item.id !== id);
    if (activeSavedId === id) {
      setActiveSavedId(null);
    }
    persistPrompts(next);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(prompts, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "saved-prompts.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        if (Array.isArray(parsed)) {
          persistPrompts(parsed);
        }
      } catch {
        // Ignore invalid JSON
      }
    };
    reader.readAsText(file);
  }

  return {
    prompts,
    activeSavedId,
    setActiveSavedId,
    syncOk,
    savePrompt,
    updatePrompt,
    deletePrompt,
    exportJson,
    importJson
  };
}
