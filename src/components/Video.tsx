import { useState } from 'react'
import { Play } from 'lucide-react'

interface VideoProps {
  youtubeId: string
  title: string
  poster: string
  duration: string
}

/** Shows a still image and only loads the YouTube player once it's clicked. */
export function Video({ youtubeId, title, poster, duration }: VideoProps) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative mt-3 aspect-video max-w-xl overflow-hidden rounded-xl border border-portfolio-border bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          aria-label={`Play video: ${title}, ${duration}`}
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 w-full h-full cursor-pointer"
        >
          <img src={poster} alt="" loading="lazy" className="w-full h-full object-cover" />
          <span className="absolute inset-0 m-auto flex items-center justify-center w-14 h-14 rounded-full bg-portfolio-card text-portfolio-text shadow-lg transition-transform motion-safe:group-hover:scale-110">
            <Play size={20} aria-hidden className="ml-0.5 fill-current" />
          </span>
          <span className="absolute bottom-3 right-3 rounded px-1.5 py-0.5 bg-black/70 text-white text-xs">
            {duration}
          </span>
        </button>
      )}
    </div>
  )
}
