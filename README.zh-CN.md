<a name="readme-top"></a>

<div align="center">

![](./docs/assets/studio.zh-CN.jpg)

<h1>LobeHub Live2D Studio</h1>

<h3>一张立绘，变成一个会动的 Live2D 风格角色</h3>

上传角色立绘，拆成图层，在浏览器里看它呼吸、眨眼、转头、摆动头发。<br/>
只用 WebGL2：不依赖 Cubism SDK，不需要后端，不需要任何密钥。

[English](./README.md) · **简体中文** · [反馈问题][github-issues-link] · [功能建议][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-license-shield]][github-license-link]
[![][github-stars-shield]][github-stars-link]
[![][github-forks-shield]][github-forks-link]
[![][github-issues-shield]][github-issues-link]
[![][github-contributors-shield]][github-contributors-link]

</div>

<details>
<summary><kbd>目录</kbd></summary>

#### TOC

- [✨ 特性](#-特性)
- [🚀 快速开始](#-快速开始)
- [🧭 使用方法](#-使用方法)
- [🧩 使用你自己的角色](#-使用你自己的角色)
- [🎞 工作原理](#-工作原理)
- [🤖 用 AI 拆图层](#-用-ai-拆图层)
- [⚖️ 与 Cubism 的差异](#️-与-cubism-的差异)
- [⌨️ 本地开发](#️-本地开发)
- [🤝 参与贡献](#-参与贡献)
- [📄 许可证](#-许可证)
- [🔗 链接](#-链接)

####

</details>

## ✨ 特性

- **一张图变成一套绑定**：上传 PNG 或 JPG，自动拆件、为每个部件生成网格并绑定。所有处理都在浏览器里完成，图片不会上传。
- **细致的面部绑定**：眼睛分层（眼球、虹膜、高光、睫毛），视线始终留在眼眶内；闭眼、笑眼、星星眼；あ、い、う、え、お 五种口型；眉毛；八种表情。
- **会动的头发和衣物**：每组发束都是弹簧链，发梢滞后于发根；裙摆、飘带、耳朵、手臂各有自己的物理。
- **二次元渲染**：刘海会在脸上投下柔和的阴影，睫毛和眉毛能像商业模型那样透过头发看见。
- **基于 Lobe UI**：深色 / 浅色主题跟随系统，中文、日语、英语三种界面，图层面板支持单独显示、透明度和显隐。
- **可以用分层素材**：导入 PNG 图层或 ZIP；把绑定导出为 JSON，把部件导出为 PNG 包。
- **可选：用 Nano Banana 3 拆图层**：附带一份[工作流和 Skill](./.agents/skills/live2d-split)，把一张立绘拆成透明图层。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🚀 快速开始

[![][pnpm-shield]][pnpm-link]

```bash
$ git clone https://github.com/lobehub/lobehub-live2d-studio.git
$ cd lobehub-live2d-studio
$ pnpm install
$ pnpm dev
```

打开 <http://localhost:5173>，示例角色会自动载入并开始动起来。需要 Node.js 20 或更高版本，以及支持 WebGL2 的浏览器。

| 命令                                            | 作用                                                    |
| ----------------------------------------------- | ------------------------------------------------------- |
| `pnpm dev`                                      | 开发服务器，监听 `0.0.0.0:5173`                         |
| `pnpm build` · `pnpm preview`                   | 类型检查并构建到 `dist/` · 在 `:4173` 预览构建结果      |
| `pnpm test`                                     | 单元测试（Vitest）                                      |
| `pnpm typecheck`                                | `tsc --noEmit`                                          |
| `pnpm export-sample [input.png] [out-dir]`      | 在命令行里拆件并绑定一张图（需要 Node 22.6 或更高版本） |

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 📦 作为包使用

编辑器以 `@lobehub/live2d-editor` 发布，用来嵌入到应用里。账号、AI 和存储由应用通过 `setPlatform` 提供（接口见 `src/platform/types.ts`）；不设置时作品保存在浏览器里。平台提供 `store`（`publish`、`listMine`）时，导出面板会出现「发布到 LobePet 商店」按钮；不提供就不显示。

```tsx
import { Editor, configureEditor, setPlatform } from '@lobehub/live2d-editor';
import '@lobehub/ui/theme.css'; import '@lobehub/ui/global.css'; import '@lobehub/ui/style.css';

configureEditor({ assetsBase: '/editor/' }); // sample/ 和 voices/ 所在的地址
setPlatform(myPlatform);                      // 可选
<Editor slots={{ topBar: <MyButtons /> }} />;
```

`pnpm build:package` 输出 `dist-pkg/`。本仓库只包含编辑器；账号、云端存储、发布等托管功能在嵌入它的应用里。

## 🧭 使用方法

| 位置     | 可以做什么                                                                                                   |
| -------- | ------------------------------------------------------------------------------------------------------------ |
| 左侧栏   | 选表情和动作，上传立绘，导入图层，打开拆件结果，导出 JSON 或 PNG 包，切换语言                                |
| 顶栏     | 开关鼠标跟随、自动眨眼、自动呼吸、物理演算、网格显示和主题，或重置视角                                       |
| 右侧面板 | **参数**里有全部滑块（双击滑块重置），**图层**里可以单独显示、隐藏或淡化某个部件，**物理**里调整模拟参数     |
| 画布     | 移动鼠标让角色看向它，点击让它蹦一下，右键拖动平移，滚轮缩放                                                 |

也可以把图片或图层 ZIP 直接拖进页面。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🧩 使用你自己的角色

| 项目     | 要求                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------- |
| 格式     | 单图支持 PNG、JPG、WebP；分层导入只支持 PNG（一个 ZIP 或多个文件）                                   |
| 内容     | 单个正面或微侧的二次元角色，脸部清晰可见，双眼朝前                                                   |
| 背景     | 推荐透明背景的 PNG；不透明的图片需要纯色或近纯色背景，程序会从边缘做泛洪抠除                         |
| 尺寸     | 长边会缩放到 1024 px 以内；建议不小于 512 px，脸宽不小于 80 px                                       |
| JPG 提示 | JPG 没有透明通道，白底图的轮廓处会残留一圈浅色毛边                                                   |

自动拆件是本地启发式算法，假设脸部可见且肤色与发色不接近。如果框定位不准，打开**拆件结果**，拖动脸、眼、嘴和颈线的框，松开后会重新拆件。

### 分层 PNG 与 ZIP

文件名用部件名（不区分大小写，可以带 `03_face.png` 这样的数字前缀）：

`back_hair`、`twintail_l`、`twintail_r`、`body`、`face`、`eye_l`、`eye_r`、`mouth`、`front_hair`

- **没有 manifest** 时，所有 PNG 必须是同一个画布尺寸，每个部件按各自的透明边界裁切并定位。
- **有 `manifest.json`** 时（导出的 ZIP 自带），部件按 `x`/`y` 放置，按 `z` 排序：

  ```json
  { "canvas": { "width": 1664, "height": 2432 }, "parts": [{ "id": "face", "file": "face.png", "x": 612, "y": 382, "z": 7 }] }
  ```

更细的图层集会按名字自动识别，不需要合并。眼睛（`eye_l_sclera`、`eye_l_iris`、`eye_l_highlight`、`eye_l_lashes`、`eye_l_closed`、`eye_l_smile`、`eye_l_starry`）、嘴（`mouth`、`mouth_open`、`mouth_a`、`mouth_i`、`mouth_o`、`mouth_smile`）、眉毛、手臂（`arm_l`、`arm_r`，manifest 里可用 `"pivot": [x, y]` 指定肩部转轴）、`skirt`、`ribbon_*`、`cat_ear_*` 以及 `*_low` 发梢，都会得到对应的变形器或物理链。`tests/sampleLayers.test.ts` 用空白图合成了一套 47 层的图层集来覆盖这些规则。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🎞 工作原理

```
立绘 ─► 拆成部件 ─► 每个部件一张网格 ─► 变形器 ─► 物理 ─► WebGL2
        （本地算法，    （规则网格，        （眼、嘴、   （弹簧、   （模板裁剪的眼睛、
         或图像模型     丢弃全透明格）       头、手臂）   链式）      阴影通道）
         给出的图层）
```

| 阶段 | 位置                       | 做了什么                                                                                                      |
| ---- | -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 拆件 | `src/core/segmentation.ts` | 用透明通道或边缘色泛洪取前景，最大肤色区域定脸，非肤色连通块定眼和嘴，逐像素独占归属                          |
| 绑定 | `src/core/rig.ts`          | 每个部件一张规则网格，并按部件名挑选变形器链                                                                  |
| 变形 | `src/core/deform.ts`       | 睁闭眼、口型、眉毛、绕肩部转动的手臂、按部件深度做视差的转头、呼吸、身体摆动                                  |
| 物理 | `src/core/physics.ts`      | 二阶弹簧 `θ'' = −kθ − cθ' − m·a_root + 风力`，发梢段带滞后地跟随发根                                           |
| 动画 | `src/core/controller.ts`   | 呼吸、随机眨眼（偶尔连眨两下）、鼠标跟随、带一点果冻感的视线、表情和动作                                      |
| 渲染 | `src/render/`              | WebGL2，用模板通道把虹膜裁在眼球内，加刘海投影和透眼透眉通道；不支持时回退 Canvas2D                           |
| 界面 | `src/ui/`                  | React 19 和 [Lobe UI](https://github.com/lobehub/lobe-ui)。不依赖框架的 `Studio` 管理循环和状态，React 订阅它 |

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🤖 用 AI 拆图层

本地拆件不需要密钥。想要细得多的图层，可以用能输出透明 PNG 的图像模型。本仓库附带了通过 LobeHub CLI 使用 [Nano Banana 3](https://ai.google.dev/) 的工作流。

| 资源                                                                                  | 说明                                                                 |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`.agents/skills/live2d-split`](./.agents/skills/live2d-split)                        | 给 coding agent 用的 Skill：工作流、全部提示词，以及我们踩过的坑     |
| [`scripts/nanobanana`](./scripts/nanobanana)                                          | `split.py` 用 `lh generate image` 跑完整拆件，`generate.py` 做单次编辑 |
| [`scripts/assemble-nanobanana-sample.mjs`](./scripts/assemble-nanobanana-sample.mjs)  | 裁剪图层、切出表情补丁、把头发分成发根和发梢，并写出 manifest        |

把下面这段话粘贴给 Claude Code、Cursor 或其他 coding agent：

```text
阅读 .agents/skills/live2d-split/SKILL.md，然后把 ./my-character.png 里的角色拆成适用于这个 studio 的图层。
```

完整拆一次大约要调用 23 次图像模型，按你所用的服务商计费。建议先跑一层，再跑其余的。

studio 也可以在浏览器里直接调用图像模型：在**拆件结果**里填入 Google Gemini API Key。模型处理失败的部件会保留本地结果；不填密钥就不会发出任何请求；密钥只保存在内存里。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## ⚖️ 与 Cubism 的差异

这不是 Cubism 的替代品。

- **不是 Cubism 格式**：不会生成 `.moc3`、`.model3.json` 或 `.physics3.json`；导出的 `rig.json` 是本项目自己的格式。
- **变形能力更简单**：规则网格上的旋转、缩放和剪切；没有贝塞尔曲面变形器、逐顶点的参数关键帧，除眼睛的模板裁剪外也没有剪裁蒙版。
- **物理是近似的**：用的是弹簧，不是 Cubism Physics。
- **没有编辑器**：可以调整拆件框和物理参数，但不能编辑网格和权重，也没有动作时间轴。
- **没有音频口型，也没有面部捕捉。**

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## ⌨️ 本地开发

需要 Node.js 20 或更高版本和 pnpm。依赖版本没有锁定，请在仓库根目录运行 `pnpm install`。

```bash
$ pnpm install
$ pnpm dev          # 开发
$ pnpm test         # 单元测试
$ pnpm build        # 类型检查并生产构建
```

在地址后加 `?renderer=2d` 可以强制使用 Canvas2D 渲染器。

```
lobehub-live2d-studio/
├─ public/sample/          示例角色，透明图层形式
├─ scripts/                命令行导出和 Nano Banana 工作流
├─ src/core/               纯逻辑，可在 Node 里测试：拆件、绑定、变形、物理、控制器
├─ src/render/             WebGL2 和 Canvas2D 渲染器
├─ src/ui/                 界面：runtime、store、components
├─ tests/                  Vitest
└─ .agents/skills/         live2d-split Skill
```

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🤝 参与贡献

欢迎任何形式的贡献。如果想写代码，请先看一看 [Issues][github-issues-link]。

[![][pr-welcome-shield]][pr-welcome-link]

[![][contributors-contrib]][contributors-link]

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 📄 许可证

代码以 [MIT 许可证](./LICENSE) 发布。

示例角色**不在**该许可证范围内：它是为本项目参考一张公开插画生成的角色，仅用于演示软件。这一点，以及本项目所用的第三方软件和借鉴的想法，见 [NOTICE.md](./NOTICE.md)。

<div align="right">

[![][back-to-top]](#readme-top)

</div>

## 🔗 链接

- [LobeHub](https://lobehub.com) · [Lobe UI](https://ui.lobehub.com) · [Lobe Icons](https://icons.lobehub.com)
- 最初的想法来自 [@de_nier_ai](https://x.com/de_nier_ai/status/2130450398960091426) 的一段演示
- 渲染通道与 Studio 界面布局（表情/动作芯片、参数/图层/物理标签、双击滑块重置）借鉴了 [langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) 的思路（代码 AGPL-3.0，立绘 CC BY-NC-ND 4.0），没有拷贝代码或资产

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
