export interface OriginalImage {
  data: string; // base64 encoded string
  mimeType: string;
}

export enum EditAction {
  RemoveBackground = 'remove-background',
  Upscale = 'upscale',
  EnhanceQuality = 'enhance-quality',
}
