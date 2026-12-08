export const ASPECT_RATIO_DIMENSIONS = {
  "ar-16-9": { width: 1344, height: 768 },
  "ar-9-16": { width: 768, height: 1344 },
  "ar-1-1": { width: 1024, height: 1024 },
  "ar-4-3": { width: 1152, height: 896 },
  "ar-3-2": { width: 1216, height: 832 },
  "ar-21-9": { width: 1536, height: 640 },
  "ar-239-1": { width: 1600, height: 672 },
  "ar-185-1": { width: 1408, height: 760 },
  "ar-4-5": { width: 896, height: 1120 },
  "ar-9-18": { width: 720, height: 1440 }
};

function normalizeBaseUrl(baseUrl) {
  return (baseUrl || "/comfyui").replace(/\/+$/, "");
}

export async function checkComfyConnection(baseUrl) {
  const url = `${normalizeBaseUrl(baseUrl)}/system_stats`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`ComfyUI bağlantı hatası (${res.status})`);
  }
  return res.json();
}

export async function uploadImageToComfy(baseUrl, file) {
  const uniqueName = `pm_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 6)}_${file.name}`;
  const formData = new FormData();
  formData.append("image", file, uniqueName);
  formData.append("type", "input");
  formData.append("overwrite", "true");

  let res;
  try {
    res = await fetch(`${normalizeBaseUrl(baseUrl)}/upload/image`, {
      method: "POST",
      body: formData
    });
  } catch (err) {
    throw new Error(
      `Görsel yüklenemedi: ComfyUI sunucusuna (${baseUrl}) ulaşılamadı. (${err.message})`
    );
  }

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`Görsel yüklenemedi (HTTP ${res.status}): ${msg}`);
  }

  return res.json(); // { name, subfolder, type }
}

export function extractLoadImageIds(workflowJson, textEncodeId, fallbackIds = ["34", "36", "37", "38"]) {
  try {
    const parsed = typeof workflowJson === "string" ? JSON.parse(workflowJson) : workflowJson;
    const textNode = parsed?.[textEncodeId];
    if (textNode?.inputs) {
      const detected = ["images.image_1", "images.image_2", "images.image_3", "images.image_4"]
        .map((key) => {
          const val = textNode.inputs[key];
          return Array.isArray(val) && val[0] ? String(val[0]) : null;
        })
        .filter(Boolean);
      if (detected.length > 0) return detected;
    }
  } catch {
    // Fallback
  }
  return fallbackIds;
}

export function injectWorkflowInputs(
  rawWorkflow,
  {
    finalPrompt,
    width,
    height,
    uploadedImages,
    filenamePrefix,
    nodeIds,
    randomizeSeed = true
  }
) {
  const workflow = JSON.parse(JSON.stringify(rawWorkflow));

  // 0. Randomize seed(s) so identical inputs still trigger a new generation
  if (randomizeSeed) {
    Object.values(workflow).forEach((node) => {
      if (!node?.inputs) return;
      if (typeof node.inputs.seed === "number") {
        node.inputs.seed = Math.floor(Math.random() * 999999999999999);
      }
      if (typeof node.inputs.noise_seed === "number") {
        node.inputs.noise_seed = Math.floor(Math.random() * 999999999999999);
      }
    });
  }

  // 1. Dynamically create/update LoadImage node(s) and wire them to TextEncode
  const textEncodeNode = nodeIds.textEncode ? workflow[nodeIds.textEncode] : null;
  if (Array.isArray(uploadedImages) && uploadedImages.length > 0) {
    const defaultSlots = ["34", "36", "37", "38"];
    uploadedImages.forEach(({ nodeId, name }, idx) => {
      if (!name) return;
      const targetId = nodeId || defaultSlots[idx] || String(100 + idx);
      if (!workflow[targetId]) {
        workflow[targetId] = {
          inputs: { image: name },
          class_type: "LoadImage",
          _meta: { title: `Load Image ${idx + 1}` }
        };
      } else {
        workflow[targetId].inputs = workflow[targetId].inputs || {};
        workflow[targetId].inputs.image = name;
      }

      if (textEncodeNode?.inputs) {
        textEncodeNode.inputs[`images.image_${idx + 1}`] = [targetId, 0];
      }
    });
  }

  // 1b. Prune any LoadImage nodes that still have an empty `image` input
  // and unlink them from downstream nodes (e.g. TextEncodeQwenImage21)
  const emptyLoadImageIds = new Set(
    Object.entries(workflow)
      .filter(
        ([, node]) =>
          node?.class_type === "LoadImage" &&
          (!node.inputs?.image || !String(node.inputs.image).trim())
      )
      .map(([id]) => id)
  );

  if (emptyLoadImageIds.size > 0) {
    emptyLoadImageIds.forEach((id) => {
      delete workflow[id];
    });
    Object.values(workflow).forEach((node) => {
      if (!node?.inputs) return;
      Object.entries(node.inputs).forEach(([key, val]) => {
        if (Array.isArray(val) && emptyLoadImageIds.has(String(val[0]))) {
          delete node.inputs[key];
        }
      });
    });
  }

  // 2. Text Encode (Qwen Image 2.1) Node
  if (nodeIds.textEncode) {
    const node = workflow[nodeIds.textEncode];
    if (!node || !node.inputs) {
      throw new Error(`Text Encode node ID (${nodeIds.textEncode}) workflow içinde bulunamadı.`);
    }
    if (finalPrompt) {
      const candidateKeys = ["prompt", "text", "conditioning_text", "positive"];
      const matchedKey = candidateKeys.find((k) => k in node.inputs) || "prompt";
      node.inputs[matchedKey] = finalPrompt;
    }
  }

  // 3. EmptyLatentImage Node
  if (nodeIds.emptyLatent) {
    const node = workflow[nodeIds.emptyLatent];
    if (!node || !node.inputs) {
      throw new Error(`EmptyLatentImage node ID (${nodeIds.emptyLatent}) workflow içinde bulunamadı.`);
    }
    const w = Number(width);
    const h = Number(height);
    if (w > 0 && h > 0) {
      node.inputs.width = w;
      node.inputs.height = h;
    }
  }

  // 4. SaveImage Node
  if (nodeIds.saveImage && filenamePrefix?.trim()) {
    const node = workflow[nodeIds.saveImage];
    if (!node || !node.inputs) {
      throw new Error(`SaveImage node ID (${nodeIds.saveImage}) workflow içinde bulunamadı.`);
    }
    node.inputs.filename_prefix = filenamePrefix.trim();
  }

  return workflow;
}

export async function queuePrompt(baseUrl, workflow, clientId) {
  const id =
    clientId ||
    (typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `pm-${Date.now()}`);

  const res = await fetch(`${normalizeBaseUrl(baseUrl)}/prompt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt: workflow, client_id: id })
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Workflow kuyruğa eklenemedi (${res.status}): ${errText}`);
  }

  return res.json(); // { prompt_id, number, node_errors }
}

export async function fetchComfyQueue(baseUrl) {
  const res = await fetch(`${normalizeBaseUrl(baseUrl)}/queue`);
  if (!res.ok) {
    throw new Error(`Kuyruk alınamadı (${res.status})`);
  }
  const data = await res.json();
  const mapItem = (entry, status) => ({
    number: entry?.[0],
    promptId: entry?.[1] || "",
    status
  });
  return {
    running: (data.queue_running || []).map((e) => mapItem(e, "running")),
    pending: (data.queue_pending || []).map((e) => mapItem(e, "pending"))
  };
}

export async function interruptComfyExecution(baseUrl) {
  const res = await fetch(`${normalizeBaseUrl(baseUrl)}/interrupt`, {
    method: "POST"
  });
  if (!res.ok) {
    throw new Error(`Durdurma başarısız (${res.status})`);
  }
}

export async function deleteQueueItem(baseUrl, promptId) {
  const res = await fetch(`${normalizeBaseUrl(baseUrl)}/queue`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ delete: [promptId] })
  });
  if (!res.ok) {
    throw new Error(`Kuyruk öğesi silinemedi (${res.status})`);
  }
}

export function buildWebSocketUrl(baseUrl, clientId) {
  const base = normalizeBaseUrl(baseUrl);
  const query = `clientId=${encodeURIComponent(clientId)}`;
  if (base.startsWith("http://") || base.startsWith("https://")) {
    return `${base.replace(/^http/, "ws")}/ws?${query}`;
  }
  const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
  const prefix = base.startsWith("/") ? base : `/${base}`;
  return `${proto}//${window.location.host}${prefix}/ws?${query}`;
}

export function buildViewUrl(baseUrl, img) {
  const params = new URLSearchParams({
    filename: img.filename,
    subfolder: img.subfolder || "",
    type: img.type || "output"
  });
  return `${normalizeBaseUrl(baseUrl)}/view?${params.toString()}`;
}

export async function pollHistoryForImages(
  baseUrl,
  promptId,
  { saveNodeId, onStatus, signal } = {}
) {
  const base = normalizeBaseUrl(baseUrl);
  const maxAttempts = 240; // ~4.8 minutes

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (signal?.aborted) {
      throw new Error("İşlem iptal edildi.");
    }

    const res = await fetch(`${base}/history/${encodeURIComponent(promptId)}`, {
      signal
    });

    if (res.ok) {
      const data = await res.json();
      const entry = data?.[promptId];

      if (entry?.status?.status_str === "error") {
        throw new Error("ComfyUI workflow çalıştırılırken hata oluştu.");
      }

      if (entry?.outputs) {
        const outputs = entry.outputs;
        const images = [];

        if (saveNodeId && outputs[saveNodeId]?.images?.length) {
          images.push(...outputs[saveNodeId].images);
        } else {
          Object.values(outputs).forEach((nodeOut) => {
            if (Array.isArray(nodeOut?.images)) {
              images.push(...nodeOut.images);
            }
          });
        }

        if (images.length > 0) {
          return images.map((img) => ({
            ...img,
            url: buildViewUrl(baseUrl, img)
          }));
        }
      }
    }

    onStatus?.(`ComfyUI işliyor... (${attempt + 1})`);
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }

  throw new Error("Zaman aşımı: ComfyUI çıktısı alınamadı.");
}
