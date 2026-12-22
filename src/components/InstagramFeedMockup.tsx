import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send } from 'lucide-react';
import { CAPTION_VARIANTS, type LanguageEdition } from '../types/post';

interface InstagramFeedMockupProps {
  previewUrl: string | null;
  edition: LanguageEdition;
}

export function InstagramFeedMockup({ previewUrl, edition }: InstagramFeedMockupProps) {
  const activeCopy = CAPTION_VARIANTS[edition];

  return (
    <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[2rem] border border-[#DCE5F0] bg-white shadow-sm">
      {/* Subtle phone top bar */}
      <div className="flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-[#0B1A2B]">
        <span className="tabular-nums">9:41</span>
        <div className="h-4 w-20 rounded-full bg-[#0B1A2B]/90" aria-hidden="true" />
        <span className="text-[10px] text-[#476788]">5G</span>
      </div>

      {/* Instagram post header */}
      <div className="flex items-center justify-between border-t border-[#F1F5F9] px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F4F7FC] ring-1 ring-[#DCE5F4]">
            <img
              src="/brand/jara_logo_dark.png"
              alt="JARA avatar"
              referrerPolicy="no-referrer"
              className="h-5 w-auto object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="text-[12.5px] font-bold text-[#0B1A2B]">jaracommerce</p>
            <p className="text-[10.5px] text-[#64748B]">Smart AI E-Commerce</p>
          </div>
        </div>
        <MoreHorizontal className="h-4 w-4 text-[#476788]" aria-hidden="true" />
      </div>

      {/* Exact 1:1 square post rendered at mobile feed scale */}
      <div className="aspect-square w-full overflow-hidden bg-[#E5EFF8]">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="JARA Christmas Instagram post in mobile feed"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-[#476788]">
            Preparing mobile preview…
          </div>
        )}
      </div>

      {/* Engagement row (non-interactive mockup icons) */}
      <div className="px-3.5 pt-2.5 pb-4">
        <div className="flex items-center justify-between text-[#0B1A2B]">
          <div className="flex items-center gap-4">
            <Heart className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            <MessageCircle className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            <Send className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <Bookmark className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </div>

        <p className="mt-2.5 text-[12px] font-semibold text-[#0B1A2B]">
          1,248 likes
        </p>

        <p className="mt-1 line-clamp-3 text-[12px] leading-[1.45] text-[#1E293B]">
          <span className="mr-1.5 font-bold text-[#0B1A2B]">jaracommerce</span>
          {activeCopy.caption.replace(/\n+/g, ' ')}
        </p>

        <p className="mt-1.5 text-[10px] text-[#64748B]">
          1080 × 1080 px mobile feed preview
        </p>
      </div>
    </div>
  );
}
