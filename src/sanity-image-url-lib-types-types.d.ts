declare module '@sanity/image-url/lib/types/types' {
  export interface SanityProjectDetails {
    projectId: string
    dataset: string
    apiHost?: string
  }

  export interface SanityClientConfig {
    projectId?: string
    dataset?: string
    apiHost?: string
  }

  export interface SanityClientLike {
    clientConfig: SanityClientConfig
  }

  export interface SanityModernClientLike {
    config(): { projectId?: string; dataset?: string; apiHost?: string }
  }

  export type SanityImageSource =
    | string
    | { _ref: string }
    | { asset: { _id: string; url: string } }
    | { asset: { _id: string; url: string }; crop?: any; hotspot?: any }

  export interface ImageUrlBuilder {
    image(source: SanityImageSource): ImageUrlBuilder
    width(width: number): ImageUrlBuilder
    height(height: number): ImageUrlBuilder
    url(): string
    toString(): string
    withOptions(options: ImageUrlBuilderOptionsWithAliases): ImageUrlBuilder
    dataset(dataset: string): ImageUrlBuilder
    projectId(projectId: string): ImageUrlBuilder
    withClient(client: any): ImageUrlBuilder
    bg(bg: string): ImageUrlBuilder
    dpr(dpr: number): ImageUrlBuilder
    width(width: number): ImageUrlBuilder
    height(height: number): ImageUrlBuilder
    focalPoint(x: number, y: number): ImageUrlBuilder
    maxWidth(maxWidth: number): ImageUrlBuilder
    minWidth(minWidth: number): ImageUrlBuilder
    maxHeight(maxHeight: number): ImageUrlBuilder
    minHeight(minHeight: number): ImageUrlBuilder
    size(width: number, height: number): ImageUrlBuilder
    blur(blur: number): ImageUrlBuilder
    sharpen(sharpen: number): ImageUrlBuilder
    rect(left: number, top: number, width: number, height: number): ImageUrlBuilder
    format(format: string): ImageUrlBuilder
    invert(invert: boolean): ImageUrlBuilder
    orientation(orientation: number): ImageUrlBuilder
    quality(quality: number): ImageUrlBuilder
    forceDownload(download: boolean | string): ImageUrlBuilder
    flipHorizontal(): ImageUrlBuilder
    flipVertical(): ImageUrlBuilder
    ignoreImageParams(): ImageUrlBuilder
    fit(value: string): ImageUrlBuilder
    crop(value: string): ImageUrlBuilder
    saturation(saturation: number): ImageUrlBuilder
    auto(value: string): ImageUrlBuilder
    pad(pad: number): ImageUrlBuilder
    vanityName(value: string): ImageUrlBuilder
    frame(frame: number): ImageUrlBuilder
  }

  export interface ImageUrlBuilderOptions {
    baseUrl?: string
    mediaLibraryId?: string
    canvasId?: string
    source?: any
    bg?: string
    dpr?: number
    width?: number
    height?: number
    focalPoint?: { x: number; y: number }
    maxWidth?: number
    maxHeight?: number
    minWidth?: number
    minHeight?: number
    blur?: number
    sharpen?: number
    rect?: { left: number; top: number; width: number; height: number }
    format?: string
    invert?: boolean
    orientation?: number
    quality?: number
    download?: boolean | string
    flipHorizontal?: boolean
    flipVertical?: boolean
    ignoreImageParams?: boolean
    fit?: string
    crop?: string
    saturation?: number
    auto?: string
    pad?: number
    vanityName?: string
    frame?: number
  }

  export interface ImageUrlBuilderOptionsWithAliases extends ImageUrlBuilderOptions {
    w?: number
    h?: number
    q?: number
    fm?: number
    dl?: boolean | string
    or?: number
    sharp?: number
    'min-h'?: number
    'max-h'?: number
    'min-w'?: number
    'max-w'?: number
    sat?: number
    [key: string]: any
  }

  export function createImageUrlBuilder(options?: {
    projectId: string
    dataset: string
    apiHost?: string
  } | any): ImageUrlBuilder

  export type SanityImageSource =
    | string
    | { _ref: string }
    | { asset: { _id: string; url: string } }
    | { asset: { _id: string; url: string }; crop?: any; hotspot?: any }

  export interface ImageUrlBuilderOptionsWithAliases extends ImageUrlBuilderOptions {
    w?: number
    h?: number
    q?: number
    fm?: number
    dl?: boolean | string
    or?: number
    sharp?: number
    'min-h'?: number
    'max-h'?: number
    'min-w'?: number
    'max-w'?: number
    sat?: number
    [key: string]: any
  }
}