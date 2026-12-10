import { useState } from 'react';
import { Play } from 'lucide-react';
import {
  VideoItem,
  formatCompactNumber,
  formatDuration,
  getThumbnailUrl,
} from '../data/channelData';

interface VideoCardProps {
  video: VideoItem;
  onSelect: (video: VideoItem) => void;
}

export function VideoCard({ video, onSelect }: VideoCardProps) {
  const [imgStage, setImgStage] = useState<'yt' | 'proxy' | 'fallback'>('yt');

  const imgSrc =
    imgStage === 'yt' ? getThumbnailUrl(video.id) : `/api/thumb/${video.id}`;

  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      className="group block w-full text-left focus-visible:rounded-xl"
      aria-label={`Play ${video.title}`}
    >
      <div className="relative overflow-hidden rounded-xl bg-muted aspect-video">
        {imgStage !== 'fallback' ? (
          <img
            src={imgSrc}
            alt={video.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => {
              if (imgStage === 'yt') setImgStage('proxy');
              else setImgStage('fallback');
            }}
            className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-card via-secondary to-card p-4 text-center">
            <Play className="h-7 w-7 text-accent mb-2" />
            <span className="line-clamp-2 font-hand text-sm text-foreground/85">
              {video.title}
            </span>
          </div>
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/20 flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
            <Play className="h-4 w-4 fill-current ml-0.5" />
          </span>
        </div>

        <span className="absolute bottom-2 right-2 rounded-md bg-background/85 px-1.5 py-0.5 text-xs font-medium text-foreground tabular-nums">
          {formatDuration(video.duration)}
        </span>
      </div>

      <p className="mt-2.5 line-clamp-2 font-hand text-base leading-snug text-foreground group-hover:text-cream transition-colors">
        {video.title}
      </p>
      <p className="mt-0.5 font-hand text-sm text-muted-foreground tabular-nums">
        {formatCompactNumber(video.views)} views
        {video.published ? ` · ${video.published}` : ''}
      </p>
    </button>
  );
}
