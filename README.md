# PromptMixer — AI Image Prompt Assistant & ComfyUI Studio

**PromptMixer** is an interactive **prompt engineering assistant** designed to help you craft structured, high-precision prompts for image generation and vision-language models (primarily **Qwen Image Edit 2.1**, as well as general tag-based models and Midjourney). With its optional **ComfyUI integration**, it also serves as an **end-to-end image generation studio**—connecting directly to your local ComfyUI instance (`localhost:8188`) to queue workflows, inject reference images, track live step progress, and browse generated outputs.

![PromptMixer Studio Screenshot](samples/screenshot.png)

---

## Sample Outputs

Generated end-to-end using **PromptMixer** + **Qwen Image Edit 2.1** (`flows/pm-flow.json`):

| | |
| :---: | :---: |
| ![Sample 1](samples/img_00115_.png) | ![Sample 2](samples/img_00120_.png) |
| ![Sample 3](samples/img_00121_.png) | ![Sample 4](samples/img_00122_.png) |

---

## Key Features

- **Structured Prompt Builder (`Qwen 2.1` / `Tag` / `Midjourney` / `JSON`)**: Combines your editable base prompt with curated visual presets into a single-paragraph imperative edit instruction for **Qwen Image Edit 2.1**, comma-separated tags, Midjourney flags (`--ar`), or structured JSON.
- **11 Curated Preset Categories**:
  - **Subject Type & Character**: Subject focus, character archetypes (*Battle-Scarred Veteran*, *Cyber / Augmented*, *Noble*, *Nomad*), and 17+ nuanced facial expressions.
  - **Framing & Angle**: Shot framing, camera direction (*Front, Side, Back, Top-Down*), angle degrees (*0°, 30°, 45°, 60°*), and camera angle styles.
  - **Object Removal**: Multi-select removal instructions for handheld objects, animals, children, camera obstructions, backgrounds, bystanders, overlaid text, and watermarks.
  - **Themes & Eras**: Historical palaces (*Ottoman, Ancient Egyptian, Chinese, French*), *Ancient Rome/Greece*, *Viking*, *Feudal Japan*, *Wild West*, *Victorian*, *Cyberpunk*, *Steampunk*, *Solarpunk*, *Dieselpunk*, *Biopunk*, *Atompunk*, *Seljuk*, and more.
  - **Art Style & Medium**: Photorealistic, *Unreal Engine 5*, *Low Poly 3D*, *Voxel*, *Claymation*, *8-Bit / 16-Bit / Modern Pixel Art*, *Studio Ghibli*, *90s Retro Anime*, *Risograph*, *Cyanotype*, *Charcoal Sketch*, and analog film stocks.
  - **Lighting & Atmosphere**: *Film Noir*, *Split Lighting*, *Komorebi*, *Candlelight*, *Volumetric God Rays*, *After Rain*, *Dungeon*, *Sandstorm*, *Snowstorm*, *Underwater*, and more.
  - **Color Palette & Mood**, **Camera, Lens & Quality** (including *Hasselblad*, *ARRI Alexa*, *GoPro*, *Petzval Swirly Bokeh*, *Tilt-Shift*, *Fisheye*), **Composition & Aspect Ratio**, **VFX & Dynamics**, and **Preservation Rules (Qwen 2.1)**.
- **Saved Prompts Library (`prompts/saved-prompts.json`)**: Save, update, search, and reload prompt configurations. In development mode, changes sync directly to `prompts/saved-prompts.json` on disk (with `localStorage` fallback and JSON export).
- **Bilingual UI (`EN | TR`)**: Defaults to English (`EN`) and can be switched to Turkish (`TR`) at any time from the header.
- **Optional End-to-End ComfyUI Studio**:
  - Controlled by the **Enable Image Generation (ComfyUI)** flag in Settings (defaults to `false` so public users can run it as a pure prompt builder with zero console/network errors).
  - Run `npm.cmd run dev:comfy` to launch directly with ComfyUI generation enabled (`VITE_ENABLE_GENERATION=true`).
  - Supports **0 to 4 reference images** via drag-and-drop: `LoadImage` nodes are dynamically created and wired to `TextEncodeQwenImage21` only for uploaded images, allowing seamless **0-reference text-to-image** as well as multi-reference editing.
  - Live WebSocket step progress (`KSampler`), non-blocking queue submissions while jobs are running, automatic random seed per run, and a full-screen **Output Gallery Modal**.

---

## Screens & UI Overview

### 1. Main Workspace

- **Top Header Bar**: `PromptMixer` brand, `saved-prompts.json` sync indicator, **SAVE / UPDATE**, **EXPORT JSON**, **🎲** (Randomize), **⚙ SETTINGS**, and **EN | TR** language switcher.
- **Left Sidebar**:
  - **CATEGORIES**: All 11 preset categories with live active selection count badges.
  - **SAVED PROMPTS**: Searchable list of saved prompt presets loaded from `prompts/saved-prompts.json`.
- **Center Column**:
  - **Active Category Card**: Displays option pills for the selected category with **RESET CATEGORY**.
  - **Prompt Card**: Format tabs (`Qwen 2.1`, `Tag`, `Midjourney`, `JSON`), **COPY / CLEAR**, removable active tag chips, editable user prompt textarea, **GENERATED PROMPT** preview box, **Copy Prompt** button, and (when ComfyUI is enabled) **Generate Image**, **RND SEED**, and **QUEUE** counter.
- **Right Column (ComfyUI Studio Panel — visible when enabled)**:
  - **Status & Quick Generate Bar**: Live `COMFYUI WS` status indicator and **▷ GENERATE** button.
  - **LIVE QUEUE**: Real-time WebSocket node/step progress bar, **STOP** interrupt button, and pending queue list.
  - **REFERENCE IMAGES** *(collapsible accordion, closed by default)*: 4 drag-and-drop image slots (`0 / 4`).
  - **OUTPUT PREVIEW** *(collapsible accordion, closed by default)*: Latest generated image preview, 4-thumbnail history strip, and **⤢** button to open the **Output Gallery Modal**.

### 2. Output Gallery Modal

Click **⤢** or the preview image to browse all generated images in a large modal viewer with keyboard navigation (`←`, `→`, `ESC`), thumbnail strip, and **SAVE ↗** download link.

### 3. ComfyUI Settings (`⚙ SETTINGS`)

- **Enable Image Generation (ComfyUI)**: Master toggle (defaults to `false` unless started with `--mode comfy`).
- **Server & Output Settings**: ComfyUI endpoint (`/comfyui` proxy → `http://localhost:8188`), connection test, and `SaveImage` filename prefix.
- **Workflow API JSON & Node ID Mapping**: Preconfigured for `flows/pm-flow.json` (`Text Encode`: `4`, `Save Image`: `8`, `Empty Latent`: `22`, `Load Image`: `34`), with JSON file import and **Load pm-flow.json** reset.

---

## Setup & Running

### Prerequisites
- Node.js (v18+ recommended)
- *(Optional)* A local ComfyUI instance running at `http://localhost:8188`

### Commands

```powershell
# Install dependencies
npm.cmd install

# Start in Prompt-Only mode (default, enableGeneration = false)
npm.cmd run dev

# Start with ComfyUI Image Generation enabled (uses .env.comfy -> VITE_ENABLE_GENERATION=true)
npm.cmd run dev:comfy

# Build for production
npm.cmd run build

# Build for production with ComfyUI enabled by default
npm.cmd run build:comfy
```

---

## Project Structure

```text
prompt-mixer/
├── .env.comfy                        # Sets VITE_ENABLE_GENERATION=true for comfy mode
├── flows/
│   └── pm-flow.json                  # Built-in ComfyUI Qwen Image Edit 2.1 API workflow
├── prompts/
│   └── saved-prompts.json            # Persisted saved prompts JSON store
├── samples/                          # UI screenshot and sample generated outputs
├── src/
│   ├── components/
│   │   ├── ComfyQuickPanel.jsx       # Right-column ComfyUI queue, references, and preview
│   │   ├── ComfyRunner.jsx           # ComfyUI Settings view (flag, server, JSON, Node IDs)
│   │   ├── OutputGalleryModal.jsx    # Full-screen generated image gallery modal
│   │   └── PromptWorkspaceCard.jsx   # Center prompt editor, output box, and action bar
│   ├── data/
│   │   └── presets.js                # Bilingual (EN/TR) preset categories and prompt tokens
│   ├── hooks/
│   │   ├── useComfyRunner.js         # ComfyUI state, WebSocket, queue, and flag management
│   │   └── useSavedPrompts.js        # Saved prompts state and JSON API sync
│   ├── i18n/
│   │   └── translations.js           # EN/TR UI dictionary and L() localization helper
│   ├── utils/
│   │   └── comfyui.js                # ComfyUI HTTP/WS API and dynamic LoadImage injection
│   ├── App.jsx                       # Root application and responsive layout
│   ├── index.css                     # Obsidian & emerald theme styles
│   └── main.jsx                      # React entry point
├── index.html
├── package.json
└── vite.config.js                    # /comfyui proxy and /api/saved-prompts middleware
```
