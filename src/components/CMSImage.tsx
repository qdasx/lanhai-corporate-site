'use client'

import Image from 'next/image'

export interface CMSImageProps {
  src?: string
  alt?: string
  size?: 'thumbnail' | 'card' | 'hero' | 'og' | 'full'
  fill?: boolean
  className?: string
  priority?: boolean
  placeholder?: 'blur' | 'empty'
  blurDataURL?: string
  onLoad?: () => void
  onError?: () => void
}

const SIZE_MAP: Record<string, { width: number; height: number }> = {
  thumbnail: { width: 300, height: 200 },
  card: { width: 600, height: 400 },
  hero: { width: 1920, height: 1080 },
  og: { width: 1200, height: 630 },
  full: { width: 2000, height: 1200 },
}

const DEFAULT_BLUR = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

export function CMSImage({
  src,
  alt = '',
  size = 'card',
  fill = false,
  className = '',
  priority = false,
  placeholder = 'blur',
  blurDataURL = DEFAULT_BLUR,
  onLoad,
  onError,
}: CMSImageProps) {
  if (!src) {
    return (
      <div
        className={`cms-image-placeholder ${className}`}
        style={{
          aspectRatio: '16 / 9',
          background: 'linear-gradient(135deg, #1A1916 0%, #0B0B0A 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#7D776E',
          fontSize: '0.85rem',
        }}
      >
        图片未设置
      </div>
    )
  }

  const dimensions = SIZE_MAP[size] || SIZE_MAP.card

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={`cms-image-fill ${className}`}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        onLoad={onLoad}
        onError={onError}
        quality={85}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={dimensions.width}
      height={dimensions.height}
      className={`cms-image-fixed ${className}`}
      priority={priority}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      onLoad={onLoad}
      onError={onError}
      quality={85}
    />
  )
}

export function CMSImageGallery({
  images,
  size = 'card',
  className = '',
}: {
  images: Array<{ src: string; alt?: string; caption?: string }>
  size?: 'thumbnail' | 'card' | 'hero' | 'og'
  className?: string
}) {
  if (!images || images.length === 0) return null

  return (
    <div className={`cms-image-gallery ${className}`} style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1rem',
    }}>
      {images.map((image, index) => (
        <figure key={index} className="gallery-item">
          <CMSImage src={image.src} alt={image.alt || ''} size={size} fill />
          {image.caption && (
            <figcaption style={{
              padding: '0.75rem',
              fontSize: '0.85rem',
              color: '#A9A59C',
              textAlign: 'center',
            }}>
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}