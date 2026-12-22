import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ASSET_PATHS } from '../types/post';

interface CompareSliderProps {
  jaraPreviewUrl: string | null;
}

export function CompareSlider({ jaraPreviewUrl }: CompareSliderProps) {
  const [splitPercent, setSplitPercent] = useState(50);

  return (
    <div className="space-y-3">
      <div className="relative aspect-square w-full select-none overflow-hidden rounded-xl border border-[#DCE5F0] bg-[#DDE8F3]">
        {/* Recreated JARA artwork (right/under layer) */}
        {jaraPreviewUrl ? (
          <img
            src={jaraPreviewUrl}
            alt="Recreated JARA Christmas post"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-[#476788]">
            Rendering JARA artwork…
          </div>
        )}

        {/* Reference artwork clipped cleanly from left */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <img
            src={ASSET_PATHS.reference}
            alt="Original reference layout"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Crisp split divider line */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(11,26,43,0.4)]"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0B1A2B] shadow-md ring-1 ring-[#CBD5E1]">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        {/* Clean subtle corner captions */}
        <div className="pointer-events-none absolute top-3 left-3 rounded bg-[#0B1A2B]/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          Reference
        </div>
        <div className="pointer-events-none absolute top-3 right-3 rounded bg-[#006BFF]/90 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          JARA 1080 × 1080
        </div>

        {/* Native accessible range slider stretched over canvas for smooth drag/touch */}
        <input
          type="range"
          min={0}
          max={100}
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label="Compare reference image with JARA Christmas post"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <p className="text-center text-xs text-[#476788]">
        Drag across the image to compare layout alignment between the original reference and JARA’s recreated artwork.
      </p>
    </div>
  );
}
