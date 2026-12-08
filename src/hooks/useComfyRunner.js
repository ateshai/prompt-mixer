import { useCallback, useEffect, useRef, useState } from "react";
import defaultFlow from "../../flows/pm-flow.json";
import { TRANSLATIONS } from "../i18n/translations";
import {
  ASPECT_RATIO_DIMENSIONS,
  buildWebSocketUrl,
  checkComfyConnection,
  deleteQueueItem,
  extractLoadImageIds,
  fetchComfyQueue,
  injectWorkflowInputs,
  interruptComfyExecution,
  pollHistoryForImages,
  queuePrompt,
  uploadImageToComfy
} from "../utils/comfyui";

const STORAGE_KEY = "prompt-mixer-comfy-config-v2";
export const MAX_REF_IMAGES = 4;
export const DEFAULT_LOAD_IMAGE_IDS = ["34", "36", "37", "38"];

const ENV_ENABLE_GENERATION =
  import.meta.env.VITE_ENABLE_GENERATION === "true";

export const DEFAULT_COMFY_CONFIG = {
  enableGeneration: ENV_ENABLE_GENERATION,
  baseUrl: "/comfyui",
  filenamePrefix: "img",
  nodeIds: {
    loadImage: "34",
    textEncode: "4",
    emptyLatent: "22",
    saveImage: "8"
  },
  workflowJson: JSON.stringify(defaultFlow, null, 2)
};

function loadSavedConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_COMFY_CONFIG;
    const parsed = JSON.parse(raw);
    const mergedNodeIds = {
      loadImage: parsed.nodeIds?.loadImage || DEFAULT_COMFY_CONFIG.nodeIds.loadImage,
      textEncode: parsed.nodeIds?.textEncode || DEFAULT_COMFY_CONFIG.nodeIds.textEncode,
      emptyLatent: parsed.nodeIds?.emptyLatent || DEFAULT_COMFY_CONFIG.nodeIds.emptyLatent,
      saveImage: parsed.nodeIds?.saveImage || DEFAULT_COMFY_CONFIG.nodeIds.saveImage
    };
    return {
      ...DEFAULT_COMFY_CONFIG,
      ...parsed,
      enableGeneration: ENV_ENABLE_GENERATION
        ? true
        : Boolean(parsed.enableGeneration),
      nodeIds: mergedNodeIds,
      workflowJson: parsed.workflowJson?.trim()
        ? parsed.workflowJson
        : DEFAULT_COMFY_CONFIG.workflowJson
    };
  } catch {
    return DEFAULT_COMFY_CONFIG;
  }
}

export function useComfyRunner(finalPrompt, selectedRatioId, t = TRANSLATIONS.en) {
  const [config, setConfig] = useState(loadSavedConfig);
  const [width, setWidth] = useState(1600);
  const [height, setHeight] = useState(904);
  const [refImages, setRefImages] = useState([]);
  const [connStatus, setConnStatus] = useState({ state: "idle", message: "" });
  const [wsConnected, setWsConnected] = useState(false);
  const [randomizeSeed, setRandomizeSeed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [runState, setRunState] = useState({
    status: t.statusReady,
    error: "",
    images: []
  });
  const [queueState, setQueueState] = useState({ running: [], pending: [] });
  const [liveProgress, setLiveProgress] = useState({
    nodeId: null,
    nodeTitle: "",
    value: 0,
    max: 0
  });

  const activeWatchersRef = useRef(new Set());
  const clientIdRef = useRef(
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `pm-${Date.now()}`
  );

  // Persist config
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors
    }
  }, [config]);

  // Sync dimensions with Aspect Ratio selection
  useEffect(() => {
    if (selectedRatioId && ASPECT_RATIO_DIMENSIONS[selectedRatioId]) {
      const dims = ASPECT_RATIO_DIMENSIONS[selectedRatioId];
      setWidth(dims.width);
      setHeight(dims.height);
    }
  }, [selectedRatioId]);

  const refImagesRef = useRef(refImages);
  refImagesRef.current = refImages;
  useEffect(() => {
    const watchers = activeWatchersRef.current;
    return () => {
      refImagesRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      watchers.forEach((ctrl) => ctrl.abort());
      watchers.clear();
    };
  }, []);

  const resolveNodeTitle = useCallback(
    (nodeId) => {
      if (!nodeId) return "";
      try {
        const parsed = JSON.parse(config.workflowJson);
        const node = parsed?.[nodeId];
        return node?._meta?.title || node?.class_type || `Node ${nodeId}`;
      } catch {
        return `Node ${nodeId}`;
      }
    },
    [config.workflowJson]
  );

  const refreshQueue = useCallback(async () => {
    try {
      const q = await fetchComfyQueue(config.baseUrl);
      setQueueState(q);
    } catch {
      // ComfyUI offline or unreachable
    }
  }, [config.baseUrl]);

  // WebSocket + Queue polling (only when image generation is enabled)
  useEffect(() => {
    if (!config.enableGeneration) {
      setWsConnected(false);
      setQueueState({ running: [], pending: [] });
      setLiveProgress({ nodeId: null, nodeTitle: "", value: 0, max: 0 });
      return;
    }

    refreshQueue();
    const pollTimer = setInterval(refreshQueue, 2000);

    let ws = null;
    try {
      ws = new WebSocket(buildWebSocketUrl(config.baseUrl, clientIdRef.current));
      ws.onopen = () => setWsConnected(true);
      ws.onclose = () => setWsConnected(false);
      ws.onerror = () => setWsConnected(false);
      ws.onmessage = (event) => {
        if (typeof event.data !== "string") return;
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === "progress" && msg.data) {
            setLiveProgress((prev) => ({
              ...prev,
              nodeId: msg.data.node || prev.nodeId,
              nodeTitle: resolveNodeTitle(msg.data.node || prev.nodeId),
              value: msg.data.value || 0,
              max: msg.data.max || 0
            }));
          } else if (msg.type === "executing" && msg.data) {
            const nodeId = msg.data.node;
            if (nodeId === null) {
              setLiveProgress({ nodeId: null, nodeTitle: "", value: 0, max: 0 });
              refreshQueue();
            } else {
              setLiveProgress({
                nodeId,
                nodeTitle: resolveNodeTitle(nodeId),
                value: 0,
                max: 0
              });
            }
          } else if (msg.type === "status") {
            refreshQueue();
          }
        } catch {
          // Ignore malformed frames
        }
      };
    } catch {
      // Ignore WebSocket init failures
    }

    return () => {
      clearInterval(pollTimer);
      setWsConnected(false);
      if (ws && ws.readyState <= WebSocket.OPEN) {
        ws.close();
      }
    };
  }, [config.enableGeneration, config.baseUrl, refreshQueue, resolveNodeTitle]);

  function addRefFiles(fileList) {
    const validFiles = Array.from(fileList || []).filter((f) =>
      f.type.startsWith("image/")
    );
    if (validFiles.length === 0) return;

    const slotIds = extractLoadImageIds(
      config.workflowJson,
      config.nodeIds.textEncode,
      DEFAULT_LOAD_IMAGE_IDS
    );

    setRefImages((prev) => {
      const remainingSlots = MAX_REF_IMAGES - prev.length;
      if (remainingSlots <= 0) return prev;

      const filesToAdd = validFiles.slice(0, remainingSlots);
      const next = [...prev];
      filesToAdd.forEach((file) => {
        const slotIndex = next.length;
        const defaultSlotId =
          slotIndex === 0
            ? config.nodeIds.loadImage || slotIds[0]
            : slotIds[slotIndex] || "";
        next.push({
          id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          previewUrl: URL.createObjectURL(file),
          nodeId: defaultSlotId
        });
      });
      return next;
    });
  }

  function removeRefImage(id) {
    const slotIds = extractLoadImageIds(
      config.workflowJson,
      config.nodeIds.textEncode,
      DEFAULT_LOAD_IMAGE_IDS
    );
    setRefImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev
        .filter((item) => item.id !== id)
        .map((item, idx) => ({
          ...item,
          nodeId:
            idx === 0
              ? config.nodeIds.loadImage || slotIds[0]
              : slotIds[idx] || item.nodeId
        }));
    });
  }

  function clearAllRefImages() {
    setRefImages((prev) => {
      prev.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      return [];
    });
  }

  function updateRefImageNodeId(id, nodeId) {
    setRefImages((prev) =>
      prev.map((item) => (item.id === id ? { ...item, nodeId: nodeId.trim() } : item))
    );
  }

  function updateNodeId(key, value) {
    setConfig((prev) => ({
      ...prev,
      nodeIds: { ...prev.nodeIds, [key]: value.trim() }
    }));
  }

  function resetToDefaultFlow() {
    setConfig(DEFAULT_COMFY_CONFIG);
    setWidth(1600);
    setHeight(904);
  }

  async function testConnection() {
    setConnStatus({ state: "loading", message: t.statusConnecting });
    try {
      await checkComfyConnection(config.baseUrl);
      setConnStatus({ state: "ok", message: t.statusConnected });
    } catch (err) {
      setConnStatus({
        state: "error",
        message: err.message || t.statusConnFailed
      });
    }
  }

  async function generate() {
    if (!config.enableGeneration) return;
    if (!config.workflowJson.trim()) {
      setRunState((prev) => ({
        ...prev,
        error: t.statusMissingFlow
      }));
      return;
    }

    let parsedWorkflow;
    try {
      parsedWorkflow = JSON.parse(config.workflowJson);
    } catch {
      setRunState((prev) => ({
        ...prev,
        error: t.statusInvalidJson
      }));
      return;
    }

    const controller = new AbortController();
    activeWatchersRef.current.add(controller);

    setIsSubmitting(true);
    setRunState((prev) => ({
      ...prev,
      status: t.statusPreparing,
      error: ""
    }));

    try {
      const uploadedImages = [];
      for (let i = 0; i < refImages.length; i++) {
        const item = refImages[i];
        setRunState((prev) => ({
          ...prev,
          status: `${t.statusUploadingRef} (${i + 1}/${refImages.length})...`
        }));
        const uploadRes = await uploadImageToComfy(config.baseUrl, item.file);
        uploadedImages.push({
          nodeId: item.nodeId || config.nodeIds.loadImage,
          name: uploadRes.name
        });
      }

      const modifiedWorkflow = injectWorkflowInputs(parsedWorkflow, {
        finalPrompt,
        width,
        height,
        uploadedImages,
        filenamePrefix: config.filenamePrefix,
        nodeIds: config.nodeIds,
        randomizeSeed
      });

      setRunState((prev) => ({
        ...prev,
        status: t.statusSubmitting
      }));

      const { prompt_id: promptId } = await queuePrompt(
        config.baseUrl,
        modifiedWorkflow,
        clientIdRef.current
      );
      refreshQueue();
      setIsSubmitting(false);

      const usedNodes = uploadedImages.map((u) => u.nodeId).join(", ");
      setRunState((prev) => ({
        ...prev,
        status: usedNodes
          ? `${t.statusQueued} (${promptId.slice(0, 8)} • Node: ${usedNodes}).`
          : `${t.statusQueued} (${promptId.slice(0, 8)}).`
      }));

      pollHistoryForImages(config.baseUrl, promptId, {
        saveNodeId: config.nodeIds.saveImage,
        signal: controller.signal
      })
        .then((images) => {
          setRunState((prev) => ({
            ...prev,
            status: `${t.statusCompleted} (${images.length} ${t.statusNewImages})`,
            images: [...images, ...prev.images]
          }));
          refreshQueue();
        })
        .catch((err) => {
          if (controller.signal.aborted) return;
          setRunState((prev) => ({
            ...prev,
            error: err.message || t.statusUnknownError
          }));
        })
        .finally(() => {
          activeWatchersRef.current.delete(controller);
        });
    } catch (err) {
      activeWatchersRef.current.delete(controller);
      setIsSubmitting(false);
      setRunState((prev) => ({
        ...prev,
        status: t.statusError,
        error: err.message || t.statusUnknownError
      }));
    }
  }

  async function interruptRunning() {
    try {
      await interruptComfyExecution(config.baseUrl);
      refreshQueue();
    } catch (err) {
      setRunState((prev) => ({
        ...prev,
        error: err.message || t.statusInterruptFailed
      }));
    }
  }

  async function deletePending(promptId) {
    try {
      await deleteQueueItem(config.baseUrl, promptId);
      refreshQueue();
    } catch {
      // Ignore
    }
  }

  return {
    enableGeneration: config.enableGeneration,
    setEnableGeneration: (val) =>
      setConfig((prev) => ({ ...prev, enableGeneration: Boolean(val) })),
    config,
    setConfig,
    width,
    setWidth,
    height,
    setHeight,
    refImages,
    connStatus,
    wsConnected,
    randomizeSeed,
    setRandomizeSeed,
    isSubmitting,
    runState,
    queueState,
    liveProgress,
    addRefFiles,
    removeRefImage,
    clearAllRefImages,
    updateRefImageNodeId,
    updateNodeId,
    resetToDefaultFlow,
    testConnection,
    generate,
    interruptRunning,
    deletePending
  };
}
