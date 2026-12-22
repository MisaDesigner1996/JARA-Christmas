import { useEffect, useRef, useState } from 'react';
import { ASSET_PATHS, type PostConfig } from '../types/post';

const SIZE = 1080;

interface LoadedImages {
  bg: HTMLImageElement;
  logo: HTMLImageElement;
  script: HTMLImageElement;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

/**
 * Crisp vector Santa hat matching JARA's blue-to-violet 3D shopping bag gradient.
 * Drawn directly on canvas so edges, fluffy white cuff, and pom-pom stay razor-sharp at 1080x1080.
 */
function drawJaraSantaHat(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale = 1,
  rotationDeg = -18
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((rotationDeg * Math.PI) / 180);
  ctx.scale(scale, scale);

  // Subtle ambient contact shadow underneath hat onto bag
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(2, 24, 48, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(30, 27, 75, 0.22)';
  ctx.filter = 'blur(4px)';
  ctx.fill();
  ctx.restore();

  // Main curved hat cone
  const coneGrad = ctx.createLinearGradient(-56, -42, 48, 22);
  coneGrad.addColorStop(0, '#7C3AED');
  coneGrad.addColorStop(0.32, '#5B4CF5');
  coneGrad.addColorStop(0.75, '#006BFF');
  coneGrad.addColorStop(1, '#38BDF8');

  ctx.beginPath();
  ctx.moveTo(-42, 16);
  ctx.bezierCurveTo(-48, -28, -2, -52, 22, -40);
  ctx.bezierCurveTo(38, -32, 46, -8, 42, 16);
  ctx.closePath();
  ctx.fillStyle = coneGrad;
  ctx.fill();

  // Drooping tail toward left tip
  const tailGrad = ctx.createLinearGradient(-72, 10, -28, -36);
  tailGrad.addColorStop(0, '#8B5CF6');
  tailGrad.addColorStop(0.55, '#5B4CF5');
  tailGrad.addColorStop(1, '#2563EB');

  ctx.beginPath();
  ctx.moveTo(-36, -12);
  ctx.bezierCurveTo(-56, -24, -68, -4, -70, 18);
  ctx.bezierCurveTo(-58, 12, -48, 4, -40, 12);
  ctx.closePath();
  ctx.fillStyle = tailGrad;
  ctx.fill();

  // Soft fold shadow
  ctx.beginPath();
  ctx.moveTo(-24, -22);
  ctx.bezierCurveTo(-36, -8, -40, 4, -36, 14);
  ctx.bezierCurveTo(-28, 8, -22, -4, -18, -18);
  ctx.closePath();
  ctx.fillStyle = 'rgba(30, 27, 75, 0.22)';
  ctx.fill();

  // Subtle rim highlight along top arch
  ctx.beginPath();
  ctx.moveTo(-16, -34);
  ctx.bezierCurveTo(2, -44, 22, -40, 32, -26);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Fluffy faux-fur cuff brim
  const drawFluffyCuff = () => {
    ctx.beginPath();
    ctx.moveTo(-48, 18);
    ctx.bezierCurveTo(-50, 8, -38, 4, -30, 9);
    ctx.bezierCurveTo(-24, 3, -10, 2, -2, 7);
    ctx.bezierCurveTo(8, 2, 22, 3, 28, 9);
    ctx.bezierCurveTo(38, 4, 50, 9, 48, 19);
    ctx.bezierCurveTo(50, 29, 36, 33, 28, 29);
    ctx.bezierCurveTo(18, 34, 4, 34, -2, 29);
    ctx.bezierCurveTo(-14, 34, -26, 33, -32, 29);
    ctx.bezierCurveTo(-42, 33, -52, 28, -48, 18);
    ctx.closePath();
  };

  drawFluffyCuff();
  const furGrad = ctx.createLinearGradient(0, 4, 0, 34);
  furGrad.addColorStop(0, '#FFFFFF');
  furGrad.addColorStop(0.68, '#F8FAFC');
  furGrad.addColorStop(1, '#DCE6F2');
  ctx.fillStyle = furGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Plump fluffy white pom-pom at left drooping tip
  ctx.save();
  ctx.translate(-70, 20);
  const pomGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, 15);
  pomGrad.addColorStop(0, '#FFFFFF');
  pomGrad.addColorStop(0.7, '#F1F5F9');
  pomGrad.addColorStop(1, '#CBD5E1');
  ctx.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = i % 2 === 0 ? 13.5 : 11.4;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else {
      const prevA = ((i - 0.5) / 12) * Math.PI * 2;
      ctx.quadraticCurveTo(Math.cos(prevA) * 14.5, Math.sin(prevA) * 14.5, px, py);
    }
  }
  ctx.closePath();
  ctx.fillStyle = pomGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Top-right scalloped medallion seal mirroring the reference badge's placement and rhythm,
 * styled in JARA's cool brushed silver, electric blue, and deep indigo palette.
 */
function drawJaraBadge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  config: PostConfig
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Soft ambient shadow
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 4, 58, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
  ctx.filter = 'blur(8px)';
  ctx.fill();
  ctx.restore();

  // Outer scalloped metallic rosette
  const spikes = 28;
  const rOuter = 60;
  const rInner = 54;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const rimGrad = ctx.createLinearGradient(-56, -56, 56, 56);
  rimGrad.addColorStop(0, '#E2ECFA');
  rimGrad.addColorStop(0.28, '#FFFFFF');
  rimGrad.addColorStop(0.55, '#93C5FD');
  rimGrad.addColorStop(0.82, '#C7D2FE');
  rimGrad.addColorStop(1, '#64748B');
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(30, 27, 75, 0.18)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Inner midnight indigo medallion disc
  const coreGrad = ctx.createRadialGradient(-16, -18, 6, 0, 0, 50);
  coreGrad.addColorStop(0, '#3B82F6');
  coreGrad.addColorStop(0.45, '#2E2A87');
  coreGrad.addColorStop(1, '#16143B');
  ctx.beginPath();
  ctx.arc(0, 0, 47, 0, Math.PI * 2);
  ctx.fillStyle = coreGrad;
  ctx.fill();

  // Delicate inner hairline ring
  ctx.beginPath();
  ctx.arc(0, 0, 42.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(226, 236, 250, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Top label (clean tracked sans)
  ctx.fillStyle = '#DCE8FF';
  ctx.font = '700 8.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(config.badgeTop.toUpperCase().slice(0, 14), 0, -24);

  // Center "jara" wordmark
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('jara', 0, -4);

  // Tiny crisp ribbon crossing lower third
  const ribbonW = 122;
  const ribbonH = 20;
  const ribbonY = 17;

  // Folded ribbon tails
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.moveTo(-ribbonW / 2 - 4, ribbonY - ribbonH / 2 + 4);
  ctx.lineTo(-ribbonW / 2 + 12, ribbonY - ribbonH / 2 + 4);
  ctx.lineTo(-ribbonW / 2 + 12, ribbonY + ribbonH / 2 + 4);
  ctx.lineTo(-ribbonW / 2 - 4, ribbonY + ribbonH / 2 + 4);
  ctx.lineTo(-ribbonW / 2 + 3, ribbonY + 4);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(ribbonW / 2 + 4, ribbonY - ribbonH / 2 + 4);
  ctx.lineTo(ribbonW / 2 - 12, ribbonY - ribbonH / 2 + 4);
  ctx.lineTo(ribbonW / 2 - 12, ribbonY + ribbonH / 2 + 4);
  ctx.lineTo(ribbonW / 2 + 4, ribbonY + ribbonH / 2 + 4);
  ctx.lineTo(ribbonW / 2 - 3, ribbonY + 4);
  ctx.closePath();
  ctx.fill();

  // Front crisp silver ribbon band
  const bandGrad = ctx.createLinearGradient(-ribbonW / 2, ribbonY, ribbonW / 2, ribbonY);
  bandGrad.addColorStop(0, '#DCE6F4');
  bandGrad.addColorStop(0.5, '#FFFFFF');
  bandGrad.addColorStop(1, '#DCE6F4');
  ctx.fillStyle = bandGrad;
  ctx.beginPath();
  ctx.roundRect(-ribbonW / 2 + 4, ribbonY - ribbonH / 2, ribbonW - 8, ribbonH, 2.5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30, 27, 75, 0.16)';
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.fillStyle = '#0B1A2B';
  ctx.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(config.badgeRibbon.toUpperCase().slice(0, 16), 0, ribbonY + 0.5);

  // Bottom year
  ctx.fillStyle = '#DCE8FF';
  ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(config.badgeYear.slice(0, 8), 0, 35.5);

  ctx.restore();
}

/**
 * Sleek tapered arc divider echoing the curved accent stroke under "Christmas" in the reference.
 */
function drawGreetingArc(ctx: CanvasRenderingContext2D, cx: number, peakY: number, halfWidth: number) {
  ctx.save();
  const arcGrad = ctx.createLinearGradient(cx - halfWidth, peakY, cx + halfWidth, peakY);
  arcGrad.addColorStop(0, 'rgba(0, 107, 255, 0.08)');
  arcGrad.addColorStop(0.28, '#006BFF');
  arcGrad.addColorStop(0.55, '#4F46E5');
  arcGrad.addColorStop(0.8, '#1E1B4B');
  arcGrad.addColorStop(1, 'rgba(30, 27, 75, 0.08)');

  ctx.beginPath();
  ctx.moveTo(cx - halfWidth, peakY + 34);
  ctx.quadraticCurveTo(cx, peakY - 12, cx + halfWidth, peakY + 34);
  ctx.quadraticCurveTo(cx, peakY - 5, cx - halfWidth, peakY + 34);
  ctx.closePath();
  ctx.fillStyle = arcGrad;
  ctx.fill();
  ctx.restore();
}

/**
 * Deterministic fine foreground snow shimmer (only rendered when user toggles extra snow).
 */
function drawExtraSnow(ctx: CanvasRenderingContext2D) {
  const flakes = [
    [120, 290, 3.2, 0.55], [240, 180, 4.5, 0.42], [360, 230, 2.4, 0.65],
    [480, 120, 3.8, 0.45], [610, 280, 2.8, 0.6], [760, 175, 4.2, 0.45],
    [880, 320, 3.0, 0.55], [160, 510, 2.5, 0.45], [690, 560, 3.6, 0.5],
    [82, 690, 3.1, 0.52], [540, 690, 2.2, 0.48], [970, 430, 3.4, 0.55],
    [640, 420, 2.6, 0.5], [295, 890, 3.2, 0.4], [520, 910, 2.8, 0.45],
    [720, 810, 3.8, 0.48], [190, 360, 2.2, 0.6], [420, 310, 3.5, 0.4],
    [840, 240, 2.5, 0.58], [68, 180, 3.0, 0.45], [990, 260, 2.8, 0.52],
    [515, 410, 2.1, 0.55], [320, 640, 2.2, 0.42], [755, 650, 3.1, 0.55],
  ];

  ctx.save();
  for (const [x, y, r, alpha] of flakes) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.2);
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(0.5, `rgba(235, 245, 255, ${alpha * 0.45})`);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function renderPostToCanvas(
  ctx: CanvasRenderingContext2D,
  imgs: LoadedImages,
  config: PostConfig
) {
  ctx.clearRect(0, 0, SIZE, SIZE);

  // 1. Background plate (exact reference composition restyled to JARA cool frosty blues & silvers)
  ctx.drawImage(imgs.bg, 0, 0, SIZE, SIZE);

  if (config.extraSnow) {
    drawExtraSnow(ctx);
  }

  // 2. Subtle top-left misty clarity cushion for razor-sharp JARA wordmark contrast
  const topLeftMist = ctx.createRadialGradient(240, 160, 30, 240, 160, 260);
  topLeftMist.addColorStop(0, 'rgba(244, 249, 253, 0.36)');
  topLeftMist.addColorStop(1, 'rgba(244, 249, 253, 0)');
  ctx.fillStyle = topLeftMist;
  ctx.fillRect(0, 0, 520, 360);

  // 3. Top-left JARA official logo (exact footprint of reference Green Delta Insurance lockup)
  const logoX = 112;
  const logoY = 108;
  const logoW = 304;
  const logoH = (imgs.logo.height / imgs.logo.width) * logoW; // ~108.6px
  ctx.drawImage(imgs.logo, logoX, logoY, logoW, logoH);

  // 4. Optional playful JARA blue-to-violet Santa hat perched on top-left corner of the shopping bag
  if (config.showSantaHat) {
    drawJaraSantaHat(ctx, logoX + 30, logoY + 20, 0.78, -22);
  }

  // 5. Top-right JARA scalloped medallion seal (exact reference badge coordinate & scale)
  if (config.showBadge) {
    drawJaraBadge(ctx, 912, 148, config);
  }

  // 6. Center-left hero hand-lettered "Merry Christmas" with reindeer antlers
  // Positioned slightly left of center to mirror the reference balance against the right Christmas tree.
  const scriptW = 556;
  const scriptH = (imgs.script.height / imgs.script.width) * scriptW; // ~394px
  const lockupCx = 386;
  const scriptX = lockupCx - scriptW / 2;
  const scriptY = 360;
  ctx.save();
  ctx.shadowColor = 'rgba(220, 232, 248, 0.65)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 2;
  ctx.drawImage(imgs.script, scriptX, scriptY, scriptW, scriptH);
  ctx.restore();

  // 7. Curved tapered divider arc beneath "Christmas"
  drawGreetingArc(ctx, lockupCx, 770, 174);

  // 8. Clean sans-serif "Wishing you" line
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0B1A2B';
  ctx.font = '600 42px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(config.wishingLine.trim() || 'Wishing you', lockupCx, 815);
  ctx.restore();

  // 9. Flowing delicate signature script "happy holidays"
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0056D2';
  ctx.font = '400 78px "Sacramento", cursive';
  ctx.fillText(config.scriptLine.trim() || 'happy holidays', lockupCx, 868);
  ctx.restore();

  // 10. Optional Arabic festive line for Bilingual GCC edition
  if (config.edition === 'bilingual' && config.arabicLine.trim()) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#1E1B4B';
    ctx.font = '600 26px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(config.arabicLine.trim(), lockupCx, 928);
    ctx.direction = 'ltr';
    ctx.restore();
  }
}

interface JaraPostCanvasProps {
  config: PostConfig;
  className?: string;
  onDataUrlChange?: (url: string) => void;
}

export function JaraPostCanvas({
  config,
  className = '',
  onDataUrlChange,
}: JaraPostCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [images, setImages] = useState<LoadedImages | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      loadImage(ASSET_PATHS.background),
      loadImage(ASSET_PATHS.logo),
      loadImage(ASSET_PATHS.script),
      document.fonts.ready,
    ])
      .then(([bg, logo, script]) => {
        if (!active) return;
        setImages({ bg, logo, script });
        setLoadError(null);
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Unable to load artwork assets.');
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !images) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    // Wait for font faces matching active config to ensure zero fallback rendering
    Promise.all([
      document.fonts.load('600 40px "Plus Jakarta Sans"'),
      document.fonts.load('800 22px "Plus Jakarta Sans"'),
      document.fonts.load('400 74px "Sacramento"'),
      document.fonts.load('600 24px "IBM Plex Sans Arabic"'),
    ]).finally(() => {
      if (cancelled) return;
      renderPostToCanvas(ctx, images, config);
      if (onDataUrlChange) {
        try {
          onDataUrlChange(canvas.toDataURL('image/png'));
        } catch {
          // Ignore tainted canvas if triggered unexpectedly
        }
      }
    });

    return () => {
      cancelled = true;
    };
  }, [images, config, onDataUrlChange]);

  if (loadError) {
    return (
      <div
        className={`flex aspect-square w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#DCE8F5] to-[#F3F7FC] p-8 text-center text-sm text-[#476788] ${className}`}
      >
        <div>
          <p className="font-semibold text-[#0B1A2B]">Artwork preview unavailable</p>
          <p className="mt-1">{loadError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative aspect-square w-full overflow-hidden bg-[#DDE8F3] ${className}`}>
      {!images && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#E8F1F8] text-sm font-medium text-[#476788]">
          Rendering 1080 × 1080 artwork…
        </div>
      )}
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        aria-label="JARA Christmas Instagram post preview at 1080 by 1080 pixels"
        className="block h-full w-full"
      />
    </div>
  );
}

export async function exportPostImage(
  config: PostConfig,
  format: 'png' | 'jpeg' = 'png'
): Promise<void> {
  const [bg, logo, script] = await Promise.all([
    loadImage(ASSET_PATHS.background),
    loadImage(ASSET_PATHS.logo),
    loadImage(ASSET_PATHS.script),
    document.fonts.ready,
    document.fonts.load('600 42px "Plus Jakarta Sans"'),
    document.fonts.load('800 28px "Plus Jakarta Sans"'),
    document.fonts.load('400 78px "Sacramento"'),
    document.fonts.load('600 26px "IBM Plex Sans Arabic"'),
  ]);

  const offscreen = document.createElement('canvas');
  offscreen.width = SIZE;
  offscreen.height = SIZE;
  const ctx = offscreen.getContext('2d');
  if (!ctx) throw new Error('Could not initialize export canvas');

  renderPostToCanvas(ctx, { bg, logo, script }, config);

  const mime = format === 'png' ? 'image/png' : 'image/jpeg';
  const quality = format === 'jpeg' ? 0.94 : undefined;
  const suffix = config.edition === 'bilingual' ? 'bilingual' : 'en';

  await new Promise<void>((resolve, reject) => {
    offscreen.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Image export failed'));
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `jara-christmas-1080x1080-${suffix}.${format === 'jpeg' ? 'jpg' : 'png'}`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        resolve();
      },
      mime,
      quality
    );
  });
}
