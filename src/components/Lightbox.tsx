import { useEffect } from 'react'

// Full-screen image viewer. Click anywhere (or press Esc) to close.
export default function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <img src={src} alt={alt} className="max-h-full max-w-full rounded-lg" />
    </div>
  )
}
