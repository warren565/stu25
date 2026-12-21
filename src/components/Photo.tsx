import type { Photo as PhotoData } from '../data/photos'

type PhotoProps = {
  photo: PhotoData
  className?: string
  priority?: boolean
}

export function Photo({ photo, className = '', priority = false }: PhotoProps) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      className={className}
      loading="eager"
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
