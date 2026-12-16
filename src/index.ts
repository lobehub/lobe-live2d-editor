/**
 * @lobehub/live2d-editor: the Live2D-style editor as a React component.
 *
 *   import { Editor, setPlatform, configureEditor } from '@lobehub/live2d-editor';
 *   import '@lobehub/ui/theme.css'; import '@lobehub/ui/global.css'; import '@lobehub/ui/style.css';
 *   setPlatform(myPlatform);                       // account, AI, storage; default: works are kept in this browser
 *   configureEditor({ assetsBase: '/editor/' });   // where sample/ and voices/ are served
 *   <Editor />
 *
 * The editor talks to the outside world only through `PlatformServices` (see ./platform/types.ts).
 */
export { App as Editor } from './ui/App.tsx';
export type { EditorSlots } from './ui/slots.tsx';
export { addMessages, getLang, t, type Lang } from './ui/i18n.ts';
export { type Account, useAccount } from './ui/account.tsx';
export { configureEditor, type EditorConfig } from './config.ts';
export * from './platform/contract.ts';
export { getPlatform, hasStore, hasWorkshop, setPlatform } from './platform/index.ts';
export type { PlatformServices } from './platform/types.ts';
export { sniffAudioType, sniffFileType, sniffImageType, withRealType } from './lib/imageType.ts';
export type { ModelPricing } from './lib/imageCost.ts';
export * from './lib/splitPlan.ts';
export {
  assemblePsdLayers,
  buildPartsPsd,
  buildSeeThroughSidecar,
  encodePackBitsRow,
  readPsd,
  writePsd,
  type BuildPartsPsdOptions,
  type PsdDocument,
  type PsdLayer,
  type PsdWriteDocument,
  type PsdWriteLayer,
  type SeeThroughSidecar,
} from './core/psd.ts';
export {
  alignLayerToSource,
  dropStrayNoise,
  inferOcclusionZOrder,
  isDynamicVariantId,
  padAlphaEdges,
  refinePlacedLayer,
  shrinkBackHairCrown,
  splitLeftRightCC,
  transferSourceRgb,
  type AlignOptions,
  type OcclusionZOptions,
  type RestoreLayerInput,
} from './core/splitRefine.ts';
export { createLocalPlatform, type LocalPlatformOptions } from './platform/local.ts';
export { indexedDb, type LocalDb, memoryDb } from './platform/localDb.ts';
