import { useCallback, useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { CompareSlider } from './components/CompareSlider';
import { InstagramFeedMockup } from './components/InstagramFeedMockup';
import { exportPostImage, JaraPostCanvas } from './components/JaraPostCanvas';
import {
  BRAND_SWATCHES,
  CAPTION_VARIANTS,
  DEFAULT_POST_CONFIG,
  type LanguageEdition,
  type PostConfig,
  type PreviewMode,
} from './types/post';

export default function App() {
  const [config, setConfig] = useState<PostConfig>(DEFAULT_POST_CONFIG);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('artwork');
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [exportingFormat, setExportingFormat] = useState<'png' | 'jpeg' | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<'caption' | 'hashtags' | null>(null);

  const handleDataUrlChange = useCallback((url: string) => {
    setPreviewDataUrl(url);
  }, []);

  const updateField = <K extends keyof PostConfig>(key: K, value: PostConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleDownload = async (format: 'png' | 'jpeg') => {
    setExportingFormat(format);
    setExportError(null);
    try {
      await exportPostImage(config, format);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Unable to export artwork.');
    } finally {
      setExportingFormat(null);
    }
  };

  const handleCopy = async (target: 'caption' | 'hashtags') => {
    const text = CAPTION_VARIANTS[config.edition][target];
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      setExportError('Clipboard copy was blocked by your browser.');
    }
  };

  const activeCopy = CAPTION_VARIANTS[config.edition];

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0B1A2B]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E2E9F2] bg-[#F6F8FB]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#studio"
            className="shrink-0 whitespace-nowrap text-lg font-extrabold tracking-tight text-[#1E1B4B]"
          >
            JARA Studio
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#476788] md:flex">
            <a
              href="#studio"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0B1A2B]"
            >
              Preview
            </a>
            <a
              href="#caption"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0B1A2B]"
            >
              Caption
            </a>
            <a
              href="#brand-spec"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-[#0B1A2B]"
            >
              Brand Spec
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleDownload('png')}
            disabled={exportingFormat !== null}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#006BFF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0056D2] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{exportingFormat === 'png' ? 'Exporting…' : 'Download PNG'}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-12">
        {/* Intro Heading */}
        <section id="studio" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E9F2] pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-[#476788] tabular-nums">
                Instagram Post <span aria-hidden="true">·</span> 1080 × 1080 px{' '}
                <span aria-hidden="true">·</span> 1:1 Square
              </p>
              <h1 className="mt-1.5 max-w-2xl text-3xl font-bold tracking-tight text-[#0B1A2B] [text-wrap:balance] sm:text-4xl">
                Christmas post recreated for JARA
              </h1>
            </div>

            {/* Interactive View Mode Segmented Control */}
            <div
              role="tablist"
              aria-label="Preview mode"
              className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg bg-[#E9EFF6] p-1 md:self-auto"
            >
              {(
                [
                  { id: 'artwork', label: 'Artwork' },
                  { id: 'mobile', label: 'Mobile Feed' },
                  { id: 'compare', label: 'Compare' },
                ] as { id: PreviewMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={previewMode === tab.id}
                  onClick={() => setPreviewMode(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    previewMode === tab.id
                      ? 'bg-white text-[#0B1A2B] shadow-sm'
                      : 'text-[#476788] hover:text-[#0B1A2B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dominant 2-Column Studio Stage */}
          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Dominant Anchor: 1080 × 1080 Canvas / Mobile Mockup / Compare Slider */}
            <div className="lg:col-span-7">
              <div className={previewMode === 'artwork' ? 'block' : 'hidden'}>
                <div className="overflow-hidden rounded-xl border border-[#DCE5F0] bg-white shadow-sm">
                  <JaraPostCanvas config={config} onDataUrlChange={handleDataUrlChange} />
                </div>
                <p className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#476788] tabular-nums">
                  <span>Exact 1:1 composition matching reference layout</span>
                  <span>Output: 1080 × 1080 px</span>
                </p>
              </div>

              {previewMode === 'mobile' && (
                <div className="py-2">
                  <InstagramFeedMockup
                    previewUrl={previewDataUrl}
                    edition={config.edition}
                  />
                </div>
              )}

              {previewMode === 'compare' && (
                <CompareSlider jaraPreviewUrl={previewDataUrl} />
              )}
            </div>

            {/* Right Controls Rail */}
            <aside className="rounded-xl border border-[#E2E9F2] bg-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#EEF2F7] pb-4">
                <h2 className="text-base font-bold text-[#0B1A2B]">Post details</h2>
                <button
                  type="button"
                  onClick={() => setConfig(DEFAULT_POST_CONFIG)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#476788] transition-colors hover:text-[#0B1A2B]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {/* Edition Toggle */}
                <div>
                  <span className="block text-xs font-semibold text-[#476788]">
                    Language edition
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-[#F1F5F9] p-1">
                    {(
                      [
                        { id: 'en', label: 'English' },
                        { id: 'bilingual', label: 'EN + Arabic' },
                      ] as { id: LanguageEdition; label: string }[]
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateField('edition', item.id)}
                        className={`shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                          config.edition === item.id
                            ? 'bg-white text-[#0B1A2B] shadow-sm'
                            : 'text-[#476788] hover:text-[#0B1A2B]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Editable Greeting Copy */}
                <div className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="wishing-line"
                      className="block text-xs font-semibold text-[#476788]"
                    >
                      Greeting line
                    </label>
                    <input
                      id="wishing-line"
                      type="text"
                      value={config.wishingLine}
                      onChange={(e) => updateField('wishingLine', e.target.value)}
                      maxLength={32}
                      className="mt-1.5 w-full rounded-lg border border-[#DCE5F0] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1A2B] transition-colors focus:border-[#006BFF] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="script-line"
                      className="block text-xs font-semibold text-[#476788]"
                    >
                      Script line
                    </label>
                    <input
                      id="script-line"
                      type="text"
                      value={config.scriptLine}
                      onChange={(e) => updateField('scriptLine', e.target.value)}
                      maxLength={28}
                      className="mt-1.5 w-full rounded-lg border border-[#DCE5F0] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#0B1A2B] transition-colors focus:border-[#006BFF] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {config.edition === 'bilingual' && (
                    <div>
                      <label
                        htmlFor="arabic-line"
                        className="block text-xs font-semibold text-[#476788]"
                      >
                        Arabic greeting
                      </label>
                      <input
                        id="arabic-line"
                        type="text"
                        dir="rtl"
                        value={config.arabicLine}
                        onChange={(e) => updateField('arabicLine', e.target.value)}
                        maxLength={44}
                        className="mt-1.5 w-full rounded-lg border border-[#DCE5F0] bg-[#FAFBFD] px-3.5 py-2.5 font-[family-name:var(--font-arabic)] text-sm text-[#0B1A2B] transition-colors focus:border-[#006BFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Badge Text Controls */}
                {config.showBadge && (
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label
                        htmlFor="badge-ribbon"
                        className="block text-xs font-semibold text-[#476788]"
                      >
                        Badge ribbon
                      </label>
                      <input
                        id="badge-ribbon"
                        type="text"
                        value={config.badgeRibbon}
                        onChange={(e) => updateField('badgeRibbon', e.target.value)}
                        maxLength={16}
                        className="mt-1.5 w-full rounded-lg border border-[#DCE5F0] bg-[#FAFBFD] px-3 py-2 text-xs text-[#0B1A2B] focus:border-[#006BFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="badge-year"
                        className="block text-xs font-semibold text-[#476788]"
                      >
                        Year
                      </label>
                      <input
                        id="badge-year"
                        type="text"
                        value={config.badgeYear}
                        onChange={(e) => updateField('badgeYear', e.target.value)}
                        maxLength={6}
                        className="mt-1.5 w-full rounded-lg border border-[#DCE5F0] bg-[#FAFBFD] px-3 py-2 text-xs tabular-nums text-[#0B1A2B] focus:border-[#006BFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Visual Element Toggles */}
                <div className="space-y-3 border-t border-[#EEF2F7] pt-5">
                  <ToggleRow
                    id="toggle-hat"
                    label="Festive hat on JARA logo"
                    checked={config.showSantaHat}
                    onChange={(v) => updateField('showSantaHat', v)}
                  />
                  <ToggleRow
                    id="toggle-badge"
                    label="Top-right JARA seal"
                    checked={config.showBadge}
                    onChange={(v) => updateField('showBadge', v)}
                  />
                  <ToggleRow
                    id="toggle-snow"
                    label="Extra snow shimmer"
                    checked={config.extraSnow}
                    onChange={(v) => updateField('extraSnow', v)}
                  />
                </div>

                {/* Export Actions */}
                <div className="space-y-2.5 border-t border-[#EEF2F7] pt-5">
                  <button
                    type="button"
                    onClick={() => handleDownload('png')}
                    disabled={exportingFormat !== null}
                    className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#006BFF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0056D2] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {exportingFormat === 'png'
                        ? 'Generating PNG…'
                        : 'Download PNG (1080 × 1080)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownload('jpeg')}
                    disabled={exportingFormat !== null}
                    className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DCE5F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1A2B] transition-colors hover:bg-[#F6F8FB] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {exportingFormat === 'jpeg'
                        ? 'Generating JPG…'
                        : 'Download JPG (Mobile Upload)'}
                    </span>
                  </button>

                  {exportError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {exportError}
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Instagram Caption & Hashtags */}
        <section
          id="caption"
          className="mt-16 scroll-mt-24 border-t border-[#E2E9F2] pt-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1A2B]">
                Instagram caption
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#476788]">
                Ready-to-publish post copy aligned with JARA’s tone for the{' '}
                {activeCopy.label} edition. Switch editions above to update the copy.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-xl border border-[#E2E9F2] bg-white p-6">
                <div className="flex items-center justify-between gap-4 border-b border-[#EEF2F7] pb-3.5">
                  <span className="text-xs font-semibold text-[#476788]">
                    Caption · {activeCopy.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('caption')}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#006BFF] transition-colors hover:bg-[#EFF5FF]"
                  >
                    {copiedTarget === 'caption' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy caption</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#1E293B]">
                  {activeCopy.caption}
                </p>
              </div>

              <div className="rounded-xl border border-[#E2E9F2] bg-white p-6">
                <div className="flex items-center justify-between gap-4 border-b border-[#EEF2F7] pb-3.5">
                  <span className="text-xs font-semibold text-[#476788]">
                    Hashtags
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy('hashtags')}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#006BFF] transition-colors hover:bg-[#EFF5FF]"
                  >
                    {copiedTarget === 'hashtags' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy hashtags</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#476788]">
                  {activeCopy.hashtags}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Palette & Typography Spec */}
        <section
          id="brand-spec"
          className="mt-16 scroll-mt-24 border-t border-[#E2E9F2] pt-12"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0B1A2B]">
                Applied brand specification
              </h2>
              <p className="mt-1 text-sm text-[#476788]">
                Colors and typefaces pulled directly from jaraweb.vercel.app.
              </p>
            </div>
            <p className="text-xs text-[#476788] tabular-nums">
              Plus Jakarta Sans <span aria-hidden="true">·</span> Sacramento{' '}
              <span aria-hidden="true">·</span> IBM Plex Sans Arabic
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_SWATCHES.map((swatch) => (
              <div
                key={swatch.hex}
                className="overflow-hidden rounded-xl border border-[#E2E9F2] bg-white"
              >
                <div
                  className="h-20 w-full border-b border-[#EEF2F7]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="p-3.5">
                  <p className="text-sm font-semibold text-[#0B1A2B]">{swatch.name}</p>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-[#476788]">
                    {swatch.hex}
                  </p>
                  <p className="mt-1.5 text-xs leading-snug text-[#64748B]">
                    {swatch.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-[#E2E9F2] bg-white py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-4 text-xs text-[#64748B] sm:flex-row sm:px-6">
          <span>JARA Christmas Instagram Post Studio</span>
          <span>1080 × 1080 px square asset ready for upload</span>
        </div>
      </footer>
    </div>
  );
}

interface ToggleRowProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

function ToggleRow({ id, label, checked, onChange }: ToggleRowProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center justify-between gap-4 py-0.5 text-sm text-[#1E293B]"
    >
      <span>{label}</span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? 'bg-[#006BFF]' : 'bg-[#CBD5E1]'
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-5.5' : 'translate-x-1'
          }`}
        />
      </button>
    </label>
  );
}
