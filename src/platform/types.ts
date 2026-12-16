/**
 * What the editor needs from the platform around it: the signed-in account, AI calls, where projects and the gallery are stored,
 * and publishing. The editor only calls the functions exported by ./index.ts; the platform decides how they are served. Without
 * one set, the editor uses the local platform (./local.ts). The LobeHub platform is a separate package built on this interface.
 */
import type { ModelPricing } from '../lib/imageCost.ts';
import type { DetectedPart } from '../lib/splitPlan.ts';
import type {
  DraftDetail, DraftRow, GalleryItem, GenerateRequest, GeneratedImage, ProjectDetail, ProjectRow, SaveInput,
  SessionInfo, SpeechOptions, StorePublishInput, StorePublishResult, StoreSubmission, SubmitInput, VersionRow, WorkshopItem, WorkshopTerms,
} from './contract.ts';

export interface PlatformServices {
  account: {
    fetchSession(): Promise<SessionInfo>;
    signInUrl(to?: string): string;
    signOut(): Promise<void>;
  };
  /** AI generation and understanding. Every call may reject with `NotSignedInError`. */
  ai: {
    askAssistant(messages: { content: string; role: 'assistant' | 'system' | 'user' }[], schema: object): Promise<unknown>;
    createImageTopic(): Promise<string>;
    detectParts(imageUrl: string): Promise<DetectedPart[]>;
    fetchGeneratedBlob(url: string): Promise<Blob>;
    fetchImagePricing(): Promise<ModelPricing | null>;
    /** A link an image tag can show for a generated picture's address. */
    generatedImageUrl(url: string): string;
    generateImage(req: GenerateRequest, opts?: { onStatus?: (s: string) => void; signal?: AbortSignal }): Promise<GeneratedImage>;
    synthesizeSpeech(text: string, opts?: SpeechOptions): Promise<{ blob: Blob; ext: 'mp3' | 'ogg' | 'wav' }>;
    uploadReference(blob: Blob, fileName: string): Promise<string>;
  };
  gallery: {
    addToGallery(file: Blob, meta: { description?: string; name: string; origin: GalleryItem['origin']; sourceId?: string }): Promise<{ created: boolean; item: GalleryItem }>;
    deleteGalleryItem(id: string): Promise<void>;
    fetchGalleryBlob(id: string): Promise<Blob>;
    /** A link usable in an image tag; may be empty until the item has been listed. */
    galleryFileUrl(id: string, kind?: 'full' | 'thumb'): string;
    listGallery(origin?: GalleryItem['origin']): Promise<GalleryItem[]>;
  };
  projects: {
    deleteDraft(id: string): Promise<void>;
    deleteProject(id: string): Promise<void>;
    fetchProjectFile(id: string, name: string, version?: number, draft?: boolean): Promise<Blob>;
    getDraft(id: string): Promise<DraftDetail>;
    getProject(id: string, version?: number): Promise<ProjectDetail>;
    listDrafts(): Promise<DraftRow[]>;
    listProjects(): Promise<ProjectRow[]>;
    listVersions(id: string): Promise<VersionRow[]>;
    newProjectId(): string;
    noteVersion(id: string, version: number, note: string): Promise<void>;
    pinVersion(id: string, version: number, pinned: boolean): Promise<void>;
    projectFileUrl(id: string, name: string, version?: number, draft?: boolean): string;
    removeVersion(id: string, version: number): Promise<void>;
    renameProject(id: string, name: string): Promise<ProjectRow>;
    restoreVersion(id: string, version: number): Promise<ProjectRow>;
    saveDraft(input: SaveInput & { id: string }): Promise<DraftRow>;
    saveProject(input: SaveInput): Promise<ProjectRow>;
  };
  /** Publishing to a community workshop; leave out to hide the entry. */
  workshop?: {
    getTerms(): Promise<WorkshopTerms>;
    listMine(): Promise<WorkshopItem[]>;
    listWorkshop(tag?: string): Promise<WorkshopItem[]>;
    reportItem(input: { contact?: string; itemId: string; reason: string }): Promise<void>;
    submitItem(input: SubmitInput): Promise<WorkshopItem>;
    withdrawItem(id: string): Promise<void>;
    workshopFileUrl(id: string, what: { kind: 'thumb' } | { name: string }): string;
  };
  /** Submitting a finished character pack to the LobePet store; leave out to hide the entry. */
  store?: {
    listMine(): Promise<StoreSubmission[]>;
    /** Uploads the pack and asks the store to check it; rejects with `StorePublishError` when it cannot be sent. */
    publish(input: StorePublishInput, opts?: { onStatus?: (status: string) => void }): Promise<StorePublishResult>;
  };
}
