import React from 'react';
import type { ArtDensity, HostTier, PaperConfig, ThemeId } from '../types/print';
import { BookClubArtwork, FLYER_PALETTES, THEME_OPTIONS } from './BookClubArtwork';

export { THEME_OPTIONS };

const TITLE_FONT = '"Helvetica", Arial, sans-serif';
const BODY_FONT = '"Helvetica", Arial, sans-serif';

/**
 * Approximate proportional character width factor for Helvetica bold/regular text
 * so word wrapping and arched eyebrow spacing stay reliable in both browser & PDF.
 */
function charWidthFactor(ch: string): number {
  if (ch === ' ') return 0.32;
  if ('ijlI|!.,:;\'"`'.includes(ch)) return 0.34;
  if ('ftrJ()-'.includes(ch)) return 0.44;
  if ('MW@#%&'.includes(ch)) return 0.92;
  if (ch >= 'A' && ch <= 'Z') return 0.72;
  if ('mw'.includes(ch)) return 0.84;
  return 0.56;
}

function estimateTextWidth(text: string, fontSize: number, letterSpacing = 0): number {
  let width = 0;
  for (let i = 0; i < text.length; i += 1) {
    width += charWidthFactor(text[i]) * fontSize;
    if (i < text.length - 1) {
      width += letterSpacing;
    }
  }
  return width;
}

/**
 * Deterministic word wrapper that respects explicit newlines and max line width
 * without ever spilling text into surrounding perimeter illustrations.
 */
function wrapTextLines(
  rawText: string,
  maxWidthPt: number,
  fontSize: number,
  maxLines: number
): string[] {
  const cleaned = rawText.trim();
  if (!cleaned) {
    return [];
  }

  const paragraphs = cleaned.split(/\r?\n/);
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      continue;
    }

    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (estimateTextWidth(candidate, fontSize) <= maxWidthPt || !current) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
        if (lines.length >= maxLines) {
          break;
        }
      }
    }

    if (current && lines.length < maxLines) {
      lines.push(current);
    }

    if (lines.length >= maxLines) {
      break;
    }
  }

  return lines.slice(0, maxLines);
}

/**
 * Renders uppercase eyebrow text along a clean circular arc using explicit (x, y) + rotate
 * coordinates per glyph—100% compatible with svg2pdf.js without <textPath> drift.
 */
function ArchedEyebrow({
  text,
  centerX,
  apexY,
  radius,
  fill,
}: {
  text: string;
  centerX: number;
  apexY: number;
  radius: number;
  fill: string;
}) {
  const upper = text.trim().toUpperCase();
  if (!upper) {
    return null;
  }

  const fontSize = upper.length > 28 ? 13 : upper.length > 20 ? 14.5 : 16.5;
  const tracking = upper.length > 24 ? 1.1 : 1.8;
  const charWidths = Array.from(upper).map((ch) => charWidthFactor(ch) * fontSize + tracking);
  const totalArcLen = charWidths.reduce((sum, w) => sum + w, 0) - tracking;
  const totalAngleRad = totalArcLen / radius;
  const startAngle = -Math.PI / 2 - totalAngleRad / 2;
  const arcCenterY = apexY + radius;

  let cursorLen = 0;
  return (
    <g>
      {Array.from(upper).map((ch, index) => {
        const halfW = (charWidths[index] - tracking) / 2;
        const angle = startAngle + (cursorLen + halfW) / radius;
        cursorLen += charWidths[index];

        const x = centerX + radius * Math.cos(angle);
        const y = arcCenterY + radius * Math.sin(angle);
        const deg = (angle * 180) / Math.PI + 90;

        if (ch === ' ') {
          return null;
        }

        return (
          <text
            key={`${index}-${ch}`}
            x={Number(x.toFixed(2))}
            y={Number(y.toFixed(2))}
            fill={fill}
            fontFamily={TITLE_FONT}
            fontSize={fontSize}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
            transform={`rotate(${deg.toFixed(2)}, ${x.toFixed(2)}, ${y.toFixed(2)})`}
          >
            {ch}
          </text>
        );
      })}
    </g>
  );
}

/**
 * Playful chunky poster headline with subtle per-letter bounce/tilt and layered flat
 * vector silhouette (zero SVG filters or paint-order dependencies).
 */
function PlayfulHeadlineLine({
  text,
  centerX,
  baselineY,
  fontSize,
  fill,
  shadowFill,
  isInkSaver,
  inkStroke,
}: {
  text: string;
  centerX: number;
  baselineY: number;
  fontSize: number;
  fill: string;
  shadowFill: string | null;
  isInkSaver: boolean;
  inkStroke: string;
}) {
  const upper = text.trim().toUpperCase();
  if (!upper) {
    return null;
  }

  const chars = Array.from(upper);
  const tracking = fontSize * 0.045;
  const widths = chars.map((ch) => charWidthFactor(ch) * fontSize * 1.04);
  const totalW = widths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, chars.length - 1);

  let cursorX = centerX - totalW / 2;
  const tiltPattern = [-5.5, -1.8, 2.2, 5.2, -3.5, 3.2, -2.4, 4.1];
  const yOffsetPattern = [1.8, -2.2, -1.6, 2.1, -1.4, 1.6, -2.0, 1.4];

  const placements = chars.map((ch, idx) => {
    const w = widths[idx];
    const cx = cursorX + w / 2;
    cursorX += w + tracking;
    const mid = (chars.length - 1) / 2;
    const archLift = chars.length > 2 ? -Math.cos(((idx - mid) / Math.max(1, mid)) * 0.9) * (fontSize * 0.06) : 0;
    const cy = baselineY + yOffsetPattern[idx % yOffsetPattern.length] + archLift;
    const rot = tiltPattern[idx % tiltPattern.length];
    return { ch, cx, cy, rot };
  });

  return (
    <g>
      {placements.map(({ ch, cx, cy, rot }, idx) => {
        if (ch === ' ') {
          return null;
        }
        const transform = `rotate(${rot.toFixed(1)}, ${cx.toFixed(2)}, ${cy.toFixed(2)})`;
        return (
          <g key={`${idx}-${ch}`} transform={transform}>
            {/* Layered flat silhouette for chunky poster depth on Pro themes */}
            {shadowFill ? (
              <text
                x={Number((cx + 1.8).toFixed(2))}
                y={Number((cy + 2.4).toFixed(2))}
                fill={shadowFill}
                stroke={shadowFill}
                strokeWidth={2.2}
                strokeLinejoin="round"
                fontFamily={TITLE_FONT}
                fontSize={fontSize}
                fontWeight={900}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {ch}
              </text>
            ) : null}

            {/* Primary chunky letterform (rendered with subtle outline weight for playful plumpness) */}
            <text
              x={Number(cx.toFixed(2))}
              y={Number(cy.toFixed(2))}
              fill={fill}
              stroke={isInkSaver ? inkStroke : fill}
              strokeWidth={isInkSaver ? 0.9 : 2.2}
              strokeLinejoin="round"
              fontFamily={TITLE_FONT}
              fontSize={fontSize}
              fontWeight={900}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {ch}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export interface BookClubFlyerCanvasProps {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  schedule: string;
  location: string;
  artDensity: ArtDensity;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function BookClubFlyerCanvas({
  eyebrow,
  headlineLine1,
  headlineLine2,
  description,
  schedule,
  location,
  artDensity,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: BookClubFlyerCanvasProps) {
  const palette = FLYER_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;

  // Design artboard is 540 × 720 pt (matches US Letter 612 × 792 minus 36pt margins exactly).
  // On A4, scale uniformly so circles stay round and all ribbon-to-book joins stay seamless.
  const artW = 540;
  const artH = 720;
  const artScale = Math.min(innerW / artW, innerH / artH);
  const offsetX = (widthPt - artW * artScale) / 2;
  const offsetY = (heightPt - artH * artScale) / 2;

  const centerX = artW / 2; // 270
  const line1 = headlineLine1.trim();
  const line2 = headlineLine2.trim();
  const hasTwoHeadlineLines = Boolean(line1 && line2);
  const longestHeadlineChars = Math.max(line1.length, line2.length, 4);

  const maxHeadlineWidth = artDensity === 'minimal' ? 350 : 272;
  const rawHeadlineSize =
    longestHeadlineChars <= 4
      ? 68
      : longestHeadlineChars <= 6
        ? 54
        : longestHeadlineChars <= 8
          ? 44
          : longestHeadlineChars <= 11
            ? 34
            : 27;
  const estimatedHeadlineW = estimateTextWidth(
    'W'.repeat(Math.min(longestHeadlineChars, 16)),
    rawHeadlineSize
  );
  const headlineFontSize =
    estimatedHeadlineW > maxHeadlineWidth
      ? Math.max(22, Math.floor((rawHeadlineSize * maxHeadlineWidth) / estimatedHeadlineW))
      : rawHeadlineSize;

  const headlineLineGap = Math.round(headlineFontSize * 1.04);
  const eyebrowApexY = artDensity === 'minimal' ? 168 : 176;
  const headline1Y = hasTwoHeadlineLines
    ? eyebrowApexY + 72
    : eyebrowApexY + 96;
  const headline2Y = headline1Y + headlineLineGap;

  const bodyMaxWidth = artDensity === 'minimal' ? 344 : 262;
  const descFontSize = artDensity === 'minimal' ? 16.5 : 15.5;
  const descLineHeight = artDensity === 'minimal' ? 24 : 22.5;
  const descLines = wrapTextLines(description, bodyMaxWidth, descFontSize, 5);

  const scheduleFontSize = 13.5;
  const scheduleLineHeight = 19.5;
  const scheduleLines = wrapTextLines(schedule, bodyMaxWidth, scheduleFontSize, 2);

  const locationFontSize = 14.5;
  const locationLineHeight = 20.5;
  const locationLines = wrapTextLines(location, bodyMaxWidth, locationFontSize, 3);

  const bodyStartY = hasTwoHeadlineLines
    ? Math.max(362, headline2Y + 46)
    : Math.max(346, headline1Y + 52);

  const scheduleStartY =
    bodyStartY +
    (descLines.length > 0 ? descLines.length * descLineHeight + 12 : 0);

  const locationStartY =
    scheduleStartY +
    (scheduleLines.length > 0 ? scheduleLines.length * scheduleLineHeight + 12 : 0);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const accessibleTitle = [line1, line2].filter(Boolean).join(' ') || 'Book Club Flyer';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${accessibleTitle} - Printable Vector Flyer`}
      >
        {/* Full-bleed flat pastel/white sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Scaled safe-margin illustration & typography artboard (540 × 720 canonical) */}
        <g transform={`translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${artScale.toFixed(4)})`}>
          {/* Perimeter Book Wreath, Looping Ribbon & Seated Readers */}
          <BookClubArtwork palette={palette} artDensity={artDensity} />

          {/* Arched Welcome Eyebrow */}
          <ArchedEyebrow
            text={eyebrow}
            centerX={centerX}
            apexY={eyebrowApexY}
            radius={285}
            fill={palette.eyebrowFill}
          />

          {/* Chunky Stacked Poster Headline */}
          {line1 ? (
            <PlayfulHeadlineLine
              text={line1}
              centerX={centerX}
              baselineY={headline1Y}
              fontSize={headlineFontSize}
              fill={palette.headlineFill}
              shadowFill={palette.headlineShadow}
              isInkSaver={palette.isInkSaver}
              inkStroke={palette.ink}
            />
          ) : null}

          {line2 ? (
            <PlayfulHeadlineLine
              text={line2}
              centerX={centerX}
              baselineY={headline2Y}
              fontSize={headlineFontSize}
              fill={palette.headlineFill}
              shadowFill={palette.headlineShadow}
              isInkSaver={palette.isInkSaver}
              inkStroke={palette.ink}
            />
          ) : null}

          {/* Club Description Paragraph */}
          {descLines.map((line, idx) => (
            <text
              key={`desc-${idx}`}
              x={centerX}
              y={bodyStartY + idx * descLineHeight}
              fill={palette.bodyFill}
              fontFamily={BODY_FONT}
              fontSize={descFontSize}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}

          {/* Meeting Schedule Highlight */}
          {scheduleLines.length > 0 ? (
            <g>
              {/* Subtle tiny divider dots when description precedes schedule */}
              {descLines.length > 0 ? (
                <g fill={palette.ribbonStroke}>
                  <circle cx={centerX - 10} cy={scheduleStartY - 15} r={1.8} />
                  <circle cx={centerX} cy={scheduleStartY - 15} r={1.8} />
                  <circle cx={centerX + 10} cy={scheduleStartY - 15} r={1.8} />
                </g>
              ) : null}
              {scheduleLines.map((line, idx) => (
                <text
                  key={`sched-${idx}`}
                  x={centerX}
                  y={scheduleStartY + idx * scheduleLineHeight}
                  fill={palette.scheduleFill}
                  fontFamily={BODY_FONT}
                  fontSize={scheduleFontSize}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {line}
                </text>
              ))}
            </g>
          ) : null}

          {/* Venue / Location Lines */}
          {locationLines.map((line, idx) => (
            <text
              key={`loc-${idx}`}
              x={centerX}
              y={locationStartY + idx * locationLineHeight}
              fill={palette.bodyFill}
              fontFamily={BODY_FONT}
              fontSize={locationFontSize}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* Conditional Free-Theme Centered Footer Watermark (NEVER on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={widthPt / 2}
            y={heightPt - 16}
            fill="#888888"
            fontFamily={BODY_FONT}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
