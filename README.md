<a name="readme-top"></a>

<div align="center">

![](./docs/assets/studio.jpg)

<h1>LobeHub Live2D Studio</h1>

<h3>One illustration in, a Live2D-style character out</h3>

Upload a character illustration, split it into layers, and watch it breathe, blink, turn its head and sway its hair in the browser.<br/>
WebGL2 only. No Cubism SDK, no backend, no API key.

**English** · [简体中文](./README.zh-CN.md) · [Report Bug][github-issues-link] · [Request Feature][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-license-shield]][github-license-link]
[![][github-stars-shield]][github-stars-link]
[![][github-forks-shield]][github-forks-link]
[![][github-issues-shield]][github-issues-link]
[![][github-contributors-shield]][github-contributors-link]

</div>

<details>
<summary><kbd>Table of contents</kbd></summary>

#### TOC

- [✨ Features](#-features)
- [🚀 Getting Started](#-getting-started)
- [🧭 Using the Studio](#-using-the-studio)
- [🧩 Bring Your Own Character](#-bring-your-own-character)
- [🎞 How It Works](#-how-it-works)
- [🤖 AI-Powered Layer Splitting](#-ai-powered-layer-splitting)
- [⚖️ Compared with Cubism](#️-compared-with-cubism)
- [⌨️ Local Development](#️-local-development)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🔗 Links](#-links)

####

</details>

## ✨ Features

- **From one image to a rig**: upload a PNG or JPG and the studio splits it into parts, builds a mesh for each, and rigs them. Nothing leaves your browser.
- **Rich face rigging**: layered eyes (eyeball, iris, highlights, lashes) with a gaze that stays inside the eye, closed, smiling and starry eyes, five mouth shapes for A, I, U, E and O, brows, and eight expressions.
- **Hair and cloth that move**: every strand group is a spring chain, tips lag behind roots, and skirts, ribbons, ears and arms have their own physics.
- **Anime-style rendering**: bangs cast a soft shadow on the face, and lashes and brows read through the hair like they do in commercial models.
- **Made for Lobe UI**: dark and light themes that follow the system, Chinese, Japanese and English, and a layers panel with solo, opacity and visibility.
- **Bring layered art**: import PNG layers or a ZIP, or export the rig as JSON and the parts as a PNG pack.
- **Split with Nano Banana 3** (optional): a [workflow and skill](./.agents/skills/live2d-split) for turning one illustration into transparent layers.

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🚀 Getting Started

[![][pnpm-shield]][pnpm-link]

```bash
$ git clone https://github.com/lobehub/lobehub-live2d-studio.git
$ cd lobehub-live2d-studio
$ pnpm install
$ pnpm dev
```

Open <http://localhost:5173>. The sample character loads and starts moving right away. Requires Node.js 20 or later and a browser with WebGL2.

| Command                                         | What it does                                                           |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`                                      | Dev server on `0.0.0.0:5173`                                           |
| `pnpm build` · `pnpm preview`                   | Type-check and build to `dist/` · preview the build on `:4173`         |
| `pnpm test`                                     | Unit tests (Vitest)                                                    |
| `pnpm typecheck`                                | `tsc --noEmit`                                                         |
| `pnpm export-sample [input.png] [out-dir]`      | Split and rig an image from the command line (Node 22.6 or later)      |

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 📦 Use it as a package

The editor is published as `@lobehub/live2d-editor` and is meant to be embedded in an app. The app supplies the account, AI and storage through `setPlatform` (see `src/platform/types.ts`); without one the editor keeps works in the browser. A platform that provides `store` (`publish`, `listMine`) makes the export panel show a "Publish to the LobePet store" button; without it the button is hidden.

```tsx
import { Editor, configureEditor, setPlatform } from '@lobehub/live2d-editor';
import '@lobehub/ui/theme.css'; import '@lobehub/ui/global.css'; import '@lobehub/ui/style.css';

configureEditor({ assetsBase: '/editor/' }); // where sample/ and voices/ are served
setPlatform(myPlatform);                      // optional
<Editor slots={{ topBar: <MyButtons /> }} />;
```

`pnpm build:package` writes `dist-pkg/`. This repository contains only the editor; hosted features (accounts, cloud storage, publishing) live in the app that embeds it.

## 🧭 Using the Studio

| Where        | What you can do                                                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Left column  | Pick an expression or a motion, upload an illustration, import layers, open the split result, export JSON or a PNG pack, switch language |
| Top bar      | Toggle pointer follow, auto blink, auto breath, physics, the mesh overlay and the theme, or reset the view                           |
| Right panel  | **Params** for every slider (double-click to reset), **Layers** to solo, hide or fade a part, **Physics** for the simulation settings |
| Canvas       | Move the pointer to make the character look at it, click to hop, right-drag to pan, scroll to zoom                                   |

You can also drop an image or a layer ZIP anywhere on the page.

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🧩 Bring Your Own Character

| Item        | Requirement                                                                                                                  |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Format      | PNG, JPG or WebP for a single image. Layered import takes PNG only (one ZIP or several files)                                |
| Content     | One front-facing or slightly turned anime-style character, face clearly visible, eyes looking forward                         |
| Background  | A transparent PNG is best. Opaque images need a solid or near-solid background, which is removed by flood fill from the edges |
| Size        | Scaled to at most 1024 px on the long side. At least 512 px, with a face at least 80 px wide, works well                      |
| JPG caveat  | JPG has no alpha channel, so a white background leaves a faint light fringe around the outline                               |

The automatic split is a local heuristic. It assumes a visible face and a skin tone that is not close to the hair colour. If a box lands wrong, open **Split result**, drag the face, eye, mouth and neck boxes, and release to re-split.

### Layered PNG and ZIP

Name files after the part, in any case and with an optional numeric prefix such as `03_face.png`:

`back_hair`, `twintail_l`, `twintail_r`, `body`, `face`, `eye_l`, `eye_r`, `mouth`, `front_hair`

- **Without a manifest**, all PNGs must share one canvas size. Each part is cropped to its alpha bounds and placed from that.
- **With a `manifest.json`** (the ZIP you export includes one), parts are placed at their `x`/`y` and ordered by `z`:

  ```json
  { "canvas": { "width": 1664, "height": 2432 }, "parts": [{ "id": "face", "file": "face.png", "x": 612, "y": 382, "z": 7 }] }
  ```

Finer layer sets are recognised by name, so you do not need to merge them. Eyes (`eye_l_sclera`, `eye_l_iris`, `eye_l_highlight`, `eye_l_lashes`, `eye_l_closed`, `eye_l_smile`, `eye_l_starry`), mouths (`mouth`, `mouth_open`, `mouth_a`, `mouth_i`, `mouth_o`, `mouth_smile`), brows, arms (`arm_l`, `arm_r`, with an optional `"pivot": [x, y]` in the manifest for the shoulder), `skirt`, `ribbon_*`, `cat_ear_*` and `*_low` hair tips each get the right deformer or physics chain. `tests/sampleLayers.test.ts` covers a 47-layer set built from blank images.

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🎞 How It Works

```
illustration ─► split into parts ─► mesh per part ─► deformers ─► physics ─► WebGL2
                (local, or layers     (grid, empty      (eyes, mouth,  (springs,    (stencil-clipped
                 from an image model)  cells dropped)    head, arms)    chains)      eyes, shadow pass)
```

| Stage       | Where                          | What happens                                                                                                                                       |
| ----------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Split       | `src/core/segmentation.ts`     | Foreground from alpha or an edge-colour flood fill, face from the largest skin region, eyes and mouth from non-skin blobs, per-pixel ownership      |
| Rig         | `src/core/rig.ts`              | A grid mesh per part, and a deformer chain chosen from each part's name                                                                            |
| Deform      | `src/core/deform.ts`           | Eye open, mouth shapes, brows, arms about the shoulder, head turn with per-part depth, breath, body sway                                           |
| Physics     | `src/core/physics.ts`          | Second-order springs `θ'' = −kθ − cθ' − m·a_root + wind`. A tip segment follows its root with a lag                                                 |
| Animate     | `src/core/controller.ts`       | Breathing, random blinks (sometimes two in a row), pointer follow, gaze with a little jelly, expressions and motions                               |
| Render      | `src/render/`                  | WebGL2 with a stencil pass that clips the iris to the eyeball, a bangs shadow, and a see-through pass for lashes and brows. Canvas2D fallback      |
| Interface   | `src/ui/`                      | React 19 and [Lobe UI](https://github.com/lobehub/lobe-ui). A framework-free `Studio` owns the loop and state, and React subscribes to it          |

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🤖 AI-Powered Layer Splitting

The local split works with no key. For much finer layers, use an image model that can output transparent PNGs. This repository includes a workflow for [Nano Banana 3](https://ai.google.dev/) through the LobeHub CLI.

| Resource                                                                | What it is                                                                                                  |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`.agents/skills/live2d-split`](./.agents/skills/live2d-split)          | A skill for coding agents: the workflow, every prompt, and the pitfalls we hit                              |
| [`scripts/nanobanana`](./scripts/nanobanana)                            | `split.py` runs the full split with `lh generate image`, and `generate.py` makes one edit                   |
| [`scripts/assemble-nanobanana-sample.mjs`](./scripts/assemble-nanobanana-sample.mjs) | Trims layers, cuts expression patches, splits hair into root and tip, and writes the manifest |

Paste this into Claude Code, Cursor or any other coding agent:

```text
Read .agents/skills/live2d-split/SKILL.md, then split my character at ./my-character.png into layers for this studio.
```

A full split is about 23 image calls and is billed by your provider. Run one layer first, then the rest.

The studio can also call an image model from the browser: in **Split result**, enter a Google Gemini API key. Any part the model fails on keeps the local result. Without a key nothing is sent. The key stays in memory.

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## ⚖️ Compared with Cubism

This is not a Cubism replacement.

- **Not the Cubism format**: it does not write `.moc3`, `.model3.json` or `.physics3.json`. The exported `rig.json` is this project's own format.
- **Simpler deformation**: grid meshes with rotation, scale and shear. There are no Bézier surface deformers, per-vertex parameter keyframes or clipping masks beyond the eye stencil.
- **Approximate physics**: springs, not Cubism Physics.
- **No editor**: you can adjust the split boxes and the physics settings, not edit meshes or weights, and there is no motion timeline.
- **No audio lip sync and no face tracking.**

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## ⌨️ Local Development

You need Node.js 20 or later and pnpm. The dependencies are not locked, so run `pnpm install` from the repository root.

```bash
$ pnpm install
$ pnpm dev          # develop
$ pnpm test         # unit tests
$ pnpm build        # type-check and production build
```

Use `?renderer=2d` in the URL to force the Canvas2D renderer.

```
lobehub-live2d-studio/
├─ public/sample/          the sample character, as transparent layers
├─ scripts/                command-line export and the Nano Banana workflow
├─ src/core/               pure logic, tested in Node: split, rig, deform, physics, controller
├─ src/render/             WebGL2 and Canvas2D renderers
├─ src/ui/                 the interface: runtime, store, components
├─ tests/                  Vitest
└─ .agents/skills/         the live2d-split skill
```

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🤝 Contributing

Contributions of all kinds are welcome. If you would like to write code, look through the [issues][github-issues-link] first.

[![][pr-welcome-shield]][pr-welcome-link]

[![][contributors-contrib]][contributors-link]

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 📄 License

The code is released under the [MIT license](./LICENSE).

The sample character is **not** covered by that license. It is a character generated for this project from a public reference illustration, and it is there to demonstrate the software. See [NOTICE.md](./NOTICE.md) for this and for the third-party software and ideas the project builds on.

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🔗 Links

- [LobeHub](https://lobehub.com) · [Lobe UI](https://ui.lobehub.com) · [Lobe Icons](https://icons.lobehub.com)
- The idea comes from a demo by [@de_nier_ai](https://x.com/de_nier_ai/status/2130450398960091426)
- The rendering passes and the Studio layout (expression chips, Params / Layers / Physics tabs, double-click-to-reset sliders) follow ideas from [langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) (AGPL-3.0 code, CC BY-NC-ND 4.0 art). No code or assets were copied

<div align="right">

[![][back-to-top]](#readme-top)

</div>

---

Copyright © 2026 [LobeHub][profile-link].<br />
This project is [MIT](./LICENSE) licensed.

<!-- LINK GROUP -->

[back-to-top]: https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square
[contributors-contrib]: https://contrib.rocks/image?repo=lobehub/lobehub-live2d-studio
[contributors-link]: https://github.com/lobehub/lobehub-live2d-studio/graphs/contributors
[github-contributors-link]: https://github.com/lobehub/lobehub-live2d-studio/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/lobehub/lobehub-live2d-studio?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/lobehub/lobehub-live2d-studio/network/members
[github-forks-shield]: https://img.shields.io/github/forks/lobehub/lobehub-live2d-studio?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/lobehub/lobehub-live2d-studio/issues
[github-issues-shield]: https://img.shields.io/github/issues/lobehub/lobehub-live2d-studio?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/lobehub/lobehub-live2d-studio/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/lobehub/lobehub-live2d-studio?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/lobehub/lobehub-live2d-studio/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/lobehub/lobehub-live2d-studio?color=ffcb47&labelColor=black&style=flat-square
[pnpm-link]: https://pnpm.io
[pnpm-shield]: https://img.shields.io/badge/-pnpm-F69220?logo=pnpm&style=for-the-badge
[pr-welcome-link]: https://github.com/lobehub/lobehub-live2d-studio/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[profile-link]: https://github.com/lobehub
