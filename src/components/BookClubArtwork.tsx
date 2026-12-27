import React from 'react';
import type { ArtDensity, ThemeId, ThemeOption } from '../types/print';

export interface FlyerThemePalette {
  pageFill: string;
  ink: string;
  headlineFill: string;
  headlineShadow: string | null;
  eyebrowFill: string;
  bodyFill: string;
  scheduleFill: string;
  ribbonStroke: string;
  paperLight: string;
  paperTint: string;
  pink: string;
  orange: string;
  yellow: string;
  green: string;
  navy: string;
  lilac: string;
  skin1: string;
  skin2: string;
  hair1: string;
  hair2: string;
  shoeLight: string;
  flowerCenter: string;
  isInkSaver: boolean;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp monochrome line art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#71717A]'],
  },
  {
    id: 'blush-carnival',
    name: 'Blush Carnival',
    description: 'Playful pink, coral orange & emerald green poster',
    isPro: true,
    swatchClasses: ['bg-[#FFD7D1]', 'bg-[#F365B5]', 'bg-[#00B59B]'],
  },
  {
    id: 'forest-sage',
    name: 'Forest Sage',
    description: 'Botanical sage mist, pine green & warm terracotta',
    isPro: true,
    swatchClasses: ['bg-[#E9F1E7]', 'bg-[#24664B]', 'bg-[#DF7543]'],
  },
  {
    id: 'sunset-vintage',
    name: 'Sunset Vintage',
    description: 'Warm apricot cream, burnt orange & retro plum',
    isPro: true,
    swatchClasses: ['bg-[#FCECD4]', 'bg-[#DE542C]', 'bg-[#2A9288]'],
  },
];

export const FLYER_PALETTES: Record<ThemeId, FlyerThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    ink: '#18181B',
    headlineFill: '#18181B',
    headlineShadow: null,
    eyebrowFill: '#27272A',
    bodyFill: '#27272A',
    scheduleFill: '#18181B',
    ribbonStroke: '#52525B',
    paperLight: '#FFFFFF',
    paperTint: '#F4F4F5',
    pink: '#FFFFFF',
    orange: '#F4F4F5',
    yellow: '#FFFFFF',
    green: '#E4E4E7',
    navy: '#D4D4D8',
    lilac: '#F4F4F5',
    skin1: '#E4E4E7',
    skin2: '#F4F4F5',
    hair1: '#27272A',
    hair2: '#52525B',
    shoeLight: '#FFFFFF',
    flowerCenter: '#18181B',
    isInkSaver: true,
  },
  'blush-carnival': {
    pageFill: '#FFD7D1',
    ink: '#261F2D',
    headlineFill: '#F365B5',
    headlineShadow: '#DE489C',
    eyebrowFill: '#E16A36',
    bodyFill: '#DA6838',
    scheduleFill: '#C25124',
    ribbonStroke: '#EC797D',
    paperLight: '#FFFDF9',
    paperTint: '#F7EDE5',
    pink: '#F16BB8',
    orange: '#F15D22',
    yellow: '#F9DD38',
    green: '#00B59B',
    navy: '#313A7A',
    lilac: '#C8B0D4',
    skin1: '#96542B',
    skin2: '#F4B082',
    hair1: '#241C24',
    hair2: '#D48A34',
    shoeLight: '#F4E1F5',
    flowerCenter: '#F15D22',
    isInkSaver: false,
  },
  'forest-sage': {
    pageFill: '#E9F1E7',
    ink: '#1E2D24',
    headlineFill: '#24664B',
    headlineShadow: '#184A35',
    eyebrowFill: '#C45F36',
    bodyFill: '#355342',
    scheduleFill: '#B34E27',
    ribbonStroke: '#6CA082',
    paperLight: '#FCFDF9',
    paperTint: '#ECF2E8',
    pink: '#E78A93',
    orange: '#DF7543',
    yellow: '#F0C646',
    green: '#3B8E6C',
    navy: '#2C4959',
    lilac: '#B6C7B5',
    skin1: '#8F522D',
    skin2: '#F0B287',
    hair1: '#1E2620',
    hair2: '#B8732F',
    shoeLight: '#F3F6EE',
    flowerCenter: '#DF7543',
    isInkSaver: false,
  },
  'sunset-vintage': {
    pageFill: '#FCECD4',
    ink: '#2E1E26',
    headlineFill: '#DE542C',
    headlineShadow: '#B43918',
    eyebrowFill: '#5C3246',
    bodyFill: '#543241',
    scheduleFill: '#C54822',
    ribbonStroke: '#E3973B',
    paperLight: '#FFFBF3',
    paperTint: '#F6E9D5',
    pink: '#E57A8D',
    orange: '#E35B2B',
    yellow: '#F2BE3B',
    green: '#2A9288',
    navy: '#4E345A',
    lilac: '#D9B4C6',
    skin1: '#8D4D28',
    skin2: '#F2AC7D',
    hair1: '#2B1B22',
    hair2: '#C87C2A',
    shoeLight: '#FBE7E4',
    flowerCenter: '#DE542C',
    isInkSaver: false,
  },
};

interface ArtworkProps {
  palette: FlyerThemePalette;
  artDensity: ArtDensity;
}

/**
 * Top-left seated reader in hoodie, crossed pants, teal sneakers, holding an open book.
 */
function ReaderTopLeft({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.3;
  return (
    <g transform="translate(8, 6)">
      {/* Back crossed legs / navy pants */}
      <path
        d="M 18 118 C 6 124, 2 146, 20 156 C 42 168, 92 162, 128 144 C 154 132, 166 106, 152 88 C 142 74, 122 76, 108 86 L 28 112 Z"
        fill={palette.navy}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Subtle pant crease */}
      <path
        d="M 88 124 C 106 116, 124 104, 138 92"
        fill="none"
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinecap="round"
      />

      {/* Right sneaker (pointing right) */}
      <g transform="translate(106, 106) rotate(4)">
        <path
          d="M 6 24 C 14 14, 34 10, 56 10 C 70 10, 78 20, 74 30 C 70 40, 48 44, 24 44 C 8 44, 0 34, 6 24 Z"
          fill={palette.green}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Toe cap */}
        <path
          d="M 52 10 C 68 10, 78 20, 74 30 C 70 38, 58 42, 48 42 C 44 30, 46 18, 52 10 Z"
          fill={palette.shoeLight}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        {/* Laces */}
        <line x1={30} y1={17} x2={34} y2={26} stroke={palette.paperLight} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={39} y1={15} x2={42} y2={24} stroke={palette.paperLight} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={47} y1={14} x2={49} y2={22} stroke={palette.paperLight} strokeWidth={2.2} strokeLinecap="round" />
        {/* Sole ridges */}
        <line x1={62} y1={34} x2={68} y2={38} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={55} y1={36} x2={59} y2={41} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      </g>

      {/* Left sneaker (front, pointing down-left) */}
      <g transform="translate(14, 138) rotate(-26)">
        <path
          d="M 0 22 C 2 10, 22 4, 48 4 C 66 4, 78 14, 76 26 C 74 38, 54 44, 28 44 C 8 44, -2 34, 0 22 Z"
          fill={palette.green}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Toe cap */}
        <path
          d="M 0 22 C 2 10, 14 5, 26 5 C 24 18, 25 32, 28 44 C 10 44, -2 34, 0 22 Z"
          fill={palette.shoeLight}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        {/* Laces */}
        <line x1={34} y1={12} x2={38} y2={22} stroke={palette.paperLight} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={44} y1={10} x2={48} y2={20} stroke={palette.paperLight} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={54} y1={10} x2={58} y2={19} stroke={palette.paperLight} strokeWidth={2.2} strokeLinecap="round" />
        {/* Sole lines */}
        <line x1={8} y1={32} x2={4} y2={38} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={16} y1={34} x2={13} y2={42} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      </g>

      {/* Hoodie torso */}
      <path
        d="M 28 40 C 14 54, 10 88, 22 114 C 32 134, 62 136, 86 124 C 106 114, 118 82, 104 52 C 94 34, 70 28, 48 30 C 38 31, 32 35, 28 40 Z"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Hood collar fold */}
      <path
        d="M 32 42 C 36 58, 60 62, 74 52 C 82 46, 80 34, 72 30"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      {/* Hoodie drawstrings */}
      <path d="M 52 58 L 54 78" fill="none" stroke={palette.ink} strokeWidth={1.1} strokeLinecap="round" />
      <path d="M 60 58 L 63 76" fill="none" stroke={palette.ink} strokeWidth={1.1} strokeLinecap="round" />

      {/* Head & curly hair */}
      <g transform="translate(46, 18)">
        {/* Hair puff */}
        <path
          d="M -4 14 C -8 4, -2 -4, 8 -4 C 16 -6, 22 0, 22 8 C 16 6, 8 10, 4 16 Z"
          fill={palette.hair1}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Face */}
        <ellipse cx={12} cy={17} rx={11.5} ry={12.5} fill={palette.skin1} stroke={palette.ink} strokeWidth={1.2} />
        {/* Hairline curls */}
        <path
          d="M 1 13 C 3 6, 14 4, 21 8 C 19 3, 10 0, 3 4 C -1 7, -1 12, 1 13 Z"
          fill={palette.hair1}
        />
        {/* Ear */}
        <circle cx={1} cy={17} r={3} fill={palette.skin1} stroke={palette.ink} strokeWidth={1} />
        {/* Eyes & warm smile */}
        <circle cx={10} cy={17} r={1.3} fill={palette.ink} />
        <circle cx={17} cy={16.5} r={1.3} fill={palette.ink} />
        <path d="M 12 22 C 14 24, 17 23.5, 18.5 21.5" fill="none" stroke={palette.ink} strokeWidth={1.1} strokeLinecap="round" />
      </g>

      {/* Open lilac book held up */}
      <g transform="translate(64, 34)">
        {/* Right side white pages fanned */}
        <path
          d="M 48 14 L 74 -8 L 80 34 L 54 54 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Back/left lilac cover */}
        <path
          d="M 2 22 L 50 12 L 56 58 L 10 70 Z"
          fill={palette.lilac}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Spine crease */}
        <line x1={50} y1={12} x2={56} y2={58} stroke={palette.ink} strokeWidth={1.2} />
      </g>

      {/* Left sleeve & hand gripping book */}
      <path
        d="M 24 84 C 34 102, 54 112, 68 106 L 74 90 C 60 92, 46 84, 38 72"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <path
        d="M 60 94 C 66 84, 78 74, 88 76 C 94 78, 94 86, 86 92 C 92 94, 90 102, 82 104 C 76 112, 62 114, 56 106 Z"
        fill={palette.skin1}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Finger lines */}
      <line x1={76} y1={84} x2={87} y2={82} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={75} y1={91} x2={86} y2={89} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />

      {/* Right hand gripping far side of book */}
      <path
        d="M 116 62 C 122 52, 134 52, 140 60 C 148 70, 144 86, 132 94 C 122 98, 110 92, 108 82 C 106 72, 110 66, 116 62 Z"
        fill={palette.skin1}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <line x1={114} y1={72} x2={125} y2={68} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={114} y1={79} x2={126} y2={76} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
}

/**
 * Bottom-right reclining reader with wavy golden hair, patterned lilac sweater,
 * pleated orange skirt, floral socks, and light lilac sneakers reading a pink book.
 */
function ReaderBottomRight({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.3;
  return (
    <g transform="translate(298, 520)">
      {/* Upper sneaker (left side, pointing up-left) */}
      <g transform="translate(10, 62) rotate(24)">
        <path
          d="M 2 22 C 6 10, 26 4, 52 8 C 70 10, 82 22, 76 34 C 70 44, 44 46, 20 42 C 4 38, -2 32, 2 22 Z"
          fill={palette.shoeLight}
          stroke={palette.ink}
          strokeWidth={1.15}
          strokeLinejoin="round"
        />
        {/* Laces */}
        <line x1={26} y1={13} x2={30} y2={23} stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
        <line x1={35} y1={13} x2={38} y2={23} stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
        <line x1={44} y1={14} x2={46} y2={24} stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
        {/* Sole ticks */}
        <line x1={16} y1={38} x2={14} y2={42} stroke={palette.ink} strokeWidth={0.9} />
        <line x1={26} y1={40} x2={24} y2={44} stroke={palette.ink} strokeWidth={0.9} />
        <line x1={36} y1={41} x2={34} y2={45} stroke={palette.ink} strokeWidth={0.9} />
      </g>

      {/* Floral sock peeking out */}
      <path
        d="M 68 106 L 94 94 L 106 122 L 74 134 Z"
        fill={palette.ink}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Tiny flower on sock */}
      <circle cx={86} cy={118} r={3.2} fill={palette.pink} />
      <circle cx={91} cy={115} r={3.2} fill={palette.pink} />
      <circle cx={88} cy={123} r={3.2} fill={palette.pink} />
      <circle cx={83} cy={121} r={3.2} fill={palette.pink} />
      <circle cx={87} cy={119} r={2.2} fill={palette.yellow} />

      {/* Lower sneaker (bottom, pointing left) */}
      <g transform="translate(8, 128) rotate(-4)">
        <path
          d="M 2 22 C 6 10, 28 4, 56 8 C 72 10, 82 22, 76 34 C 70 44, 44 46, 18 42 C 4 38, -2 32, 2 22 Z"
          fill={palette.shoeLight}
          stroke={palette.ink}
          strokeWidth={1.15}
          strokeLinejoin="round"
        />
        <line x1={26} y1={13} x2={29} y2={23} stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
        <line x1={35} y1={13} x2={38} y2={23} stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
        <line x1={44} y1={14} x2={46} y2={24} stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
        <line x1={18} y1={37} x2={16} y2={42} stroke={palette.ink} strokeWidth={0.9} />
        <line x1={28} y1={39} x2={26} y2={44} stroke={palette.ink} strokeWidth={0.9} />
        <line x1={38} y1={40} x2={36} y2={45} stroke={palette.ink} strokeWidth={0.9} />
      </g>

      {/* Flowing wavy golden hair backdrop */}
      <path
        d="M 152 24 C 166 10, 192 14, 200 32 C 216 34, 224 52, 218 68 C 232 80, 226 104, 208 106 C 194 114, 168 106, 152 88 C 138 72, 138 38, 152 24 Z"
        fill={palette.hair2}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />

      {/* Terracotta orange pleated skirt */}
      <path
        d="M 66 76 C 84 48, 118 44, 146 66 L 154 110 C 138 128, 118 148, 108 158 C 100 132, 90 106, 66 76 Z"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Skirt pleats */}
      <path d="M 80 72 C 98 76, 114 90, 128 118" fill="none" stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
      <path d="M 92 64 C 110 70, 126 86, 138 112" fill="none" stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
      <path d="M 106 60 C 122 68, 134 82, 146 104" fill="none" stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />

      {/* Lilac knit sweater */}
      <path
        d="M 134 56 C 146 38, 178 36, 196 52 C 212 66, 218 92, 202 108 C 188 122, 154 118, 138 98 C 126 84, 126 68, 134 56 Z"
        fill={palette.lilac}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Knit scalloped collar pattern */}
      <path
        d="M 148 56 C 154 64, 162 64, 164 56 C 168 65, 176 65, 179 56 C 184 65, 192 64, 195 56"
        fill="none"
        stroke={palette.navy}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      {/* Sleeve cuff */}
      <path
        d="M 164 82 C 174 88, 184 96, 188 106"
        fill="none"
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinecap="round"
      />

      {/* Head & headband */}
      <g transform="translate(158, 18)">
        <ellipse cx={16} cy={17} rx={11.5} ry={12.5} fill={palette.skin2} stroke={palette.ink} strokeWidth={1.2} />
        {/* Bangs */}
        <path
          d="M 5 14 C 7 6, 23 5, 27 14 C 22 10, 10 10, 5 14 Z"
          fill={palette.hair2}
          stroke={palette.ink}
          strokeWidth={1}
        />
        {/* Yellow headband */}
        <path
          d="M 6 10 C 12 4, 22 4, 27 10"
          fill="none"
          stroke={palette.yellow}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        {/* Eyes & smile */}
        <circle cx={13} cy={17} r={1.2} fill={palette.ink} />
        <circle cx={20} cy={17.5} r={1.2} fill={palette.ink} />
        <path d="M 14 22.5 C 16 24.5, 19 24.5, 20.5 22.5" fill="none" stroke={palette.ink} strokeWidth={1} strokeLinecap="round" />
      </g>

      {/* Open bright pink book */}
      <g transform="translate(114, 34)">
        {/* Pages */}
        <path
          d="M 8 20 L 20 0 L 42 16 L 28 36 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Front pink cover */}
        <path
          d="M 8 20 L 34 12 L 58 40 L 30 52 Z"
          fill={palette.pink}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <line x1={34} y1={12} x2={58} y2={40} stroke={palette.ink} strokeWidth={1.1} />
      </g>

      {/* Hand holding book */}
      <ellipse cx={154} cy={76} rx={7} ry={5} fill={palette.skin2} stroke={palette.ink} strokeWidth={1.1} />
    </g>
  );
}

/**
 * 1. Top-center open book with tall floral bookmark
 */
function TopCenterOpenBook({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(168, 12) rotate(-7)">
      {/* Navy outer cover */}
      <path
        d="M 4 22 L 48 16 L 94 20 L 90 68 L 46 66 L 2 70 Z"
        fill={palette.navy}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Left page */}
      <path
        d="M 8 18 C 22 14, 38 14, 48 18 L 46 62 C 36 58, 20 58, 6 64 Z"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Right page */}
      <path
        d="M 48 18 C 60 12, 76 12, 88 18 L 86 62 C 74 58, 58 58, 46 62 Z"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Page text lines (left) */}
      <line x1={14} y1={28} x2={26} y2={26} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={14} y1={35} x2={26} y2={33} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={14} y1={42} x2={26} y2={40} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={14} y1={49} x2={26} y2={47} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      {/* Page text lines (right) */}
      <line x1={56} y1={26} x2={79} y2={24} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={56} y1={33} x2={79} y2={31} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={56} y1={40} x2={79} y2={38} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={56} y1={47} x2={74} y2={45} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />

      {/* Pink floral bookmark */}
      <g transform="translate(27, 8) rotate(-4)">
        <rect
          x={0}
          y={0}
          width={16}
          height={44}
          rx={2.5}
          fill={palette.pink}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        {/* Stem */}
        <line x1={8} y1={18} x2={8} y2={36} stroke={palette.green} strokeWidth={1.5} strokeLinecap="round" />
        {/* Yellow flower petals */}
        <circle cx={8} cy={11} r={3} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.7} />
        <circle cx={12} cy={14} r={3} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.7} />
        <circle cx={4} cy={14} r={3} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.7} />
        <circle cx={10.5} cy={18.5} r={3} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.7} />
        <circle cx={5.5} cy={18.5} r={3} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.7} />
        <circle cx={8} cy={14.8} r={2.2} fill={palette.flowerCenter} />
      </g>
    </g>
  );
}

/**
 * 2. Top-right open book stacked on closed yellow/orange hardcover
 */
function TopRightBookPair({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(396, 8)">
      {/* Bottom closed yellow/orange book */}
      <g transform="translate(4, 24) rotate(8)">
        <polygon
          points="0,24 52,0 116,24 68,54"
          fill={palette.yellow}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="0,24 68,54 68,66 0,36"
          fill={palette.orange}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="68,54 116,24 116,35 68,66"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Tiny spine circle */}
        <circle cx={55} cy={53} r={2.5} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.8} />
      </g>

      {/* Open teal-covered book on top */}
      <g transform="translate(28, 2) rotate(4)">
        <path
          d="M 4 14 L 46 12 L 90 12 L 96 60 L 48 56 L 6 58 Z"
          fill={palette.green}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Left page */}
        <path
          d="M 8 8 C 22 4, 36 4, 46 10 L 48 50 C 36 46, 20 46, 10 52 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Right page */}
        <path
          d="M 46 10 C 60 4, 76 4, 88 8 L 92 50 C 78 46, 62 46, 48 50 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Small orange illustration box on left page */}
        <rect
          x={18}
          y={24}
          width={14}
          height={16}
          rx={1.5}
          fill={palette.orange}
          stroke={palette.ink}
          strokeWidth={0.9}
        />
        {/* Text lines */}
        <line x1={16} y1={16} x2={38} y2={16} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={55} y1={16} x2={80} y2={15} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={56} y1={23} x2={82} y2={22} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={57} y1={30} x2={82} y2={29} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={58} y1={37} x2={78} y2={36} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      </g>
    </g>
  );
}

/**
 * 3. Upper-right 3-book colorful stack (pink / yellow / green)
 */
function UpperRightBookStack({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(420, 114) rotate(4)">
      {/* Bottom teal book */}
      <g transform="translate(0, 32)">
        <path
          d="M 4 8 C 12 2, 22 0, 34 6 L 94 42 L 84 62 L 24 44 C 8 36, 0 20, 4 8 Z"
          fill={palette.green}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="26,44 86,58 88,46 34,34"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
      </g>
      {/* Middle yellow book */}
      <g transform="translate(12, 16)">
        <path
          d="M 6 6 L 34 0 L 92 26 L 62 38 Z"
          fill={palette.yellow}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="6,6 62,38 62,48 6,16"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
        <polygon
          points="62,38 92,26 92,36 62,48"
          fill={palette.yellow}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      </g>
      {/* Top pink book */}
      <g transform="translate(22, 0)">
        <path
          d="M 6 6 L 38 0 L 92 28 L 58 38 Z"
          fill={palette.pink}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="6,6 58,38 58,47 6,15"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
        <polygon
          points="58,38 92,28 92,37 58,47"
          fill={palette.pink}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/**
 * 4. Mid-right standing orange book with yellow flower on front cover
 */
function MidRightFloralBook({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(422, 250) rotate(12)">
      {/* Back orange cover */}
      <polygon
        points="24,0 74,8 68,78 18,70"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Fanned cream pages */}
      <polygon
        points="22,4 68,12 62,74 16,66"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <line x1={38} y1={14} x2={34} y2={62} stroke={palette.ink} strokeWidth={0.85} />
      <line x1={48} y1={16} x2={44} y2={64} stroke={palette.ink} strokeWidth={0.85} />
      <line x1={57} y1={18} x2={53} y2={66} stroke={palette.ink} strokeWidth={0.85} />
      {/* Front angled orange cover */}
      <polygon
        points="18,4 42,26 30,88 4,68"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Flower stem & leaves */}
      <line x1={20} y1={46} x2={16} y2={66} stroke={palette.green} strokeWidth={2} strokeLinecap="round" />
      <ellipse cx={12} cy={58} rx={4.5} ry={2.4} fill={palette.green} transform="rotate(-24 12 58)" />
      <ellipse cx={23} cy={60} rx={4.5} ry={2.4} fill={palette.green} transform="rotate(24 23 60)" />
      {/* Yellow flower */}
      <circle cx={21} cy={35} r={3.6} fill={palette.yellow} />
      <circle cx={26} cy={40} r={3.6} fill={palette.yellow} />
      <circle cx={16} cy={40} r={3.6} fill={palette.yellow} />
      <circle cx={24} cy={46} r={3.6} fill={palette.yellow} />
      <circle cx={18} cy={46} r={3.6} fill={palette.yellow} />
      <circle cx={21} cy={41} r={2.5} fill={palette.flowerCenter} />
    </g>
  );
}

/**
 * 5. Lower-right open book + dark navy botanical cover + pink journal
 */
function LowerRightBookCluster({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(414, 376)">
      {/* Peeking pink journal at bottom-left */}
      <g transform="translate(4, 62) rotate(-14)">
        <rect x={0} y={0} width={52} height={26} rx={3} fill={palette.pink} stroke={palette.ink} strokeWidth={sw} />
        <rect x={6} y={5} width={40} height={16} rx={2} fill={palette.paperLight} stroke={palette.ink} strokeWidth={0.9} />
      </g>
      {/* Navy botanical hardcover */}
      <g transform="translate(38, 34) rotate(14)">
        <rect x={0} y={0} width={56} height={64} rx={3} fill={palette.navy} stroke={palette.ink} strokeWidth={sw} />
        <polygon points="0,56 56,56 52,64 -4,64" fill={palette.paperLight} stroke={palette.ink} strokeWidth={1} />
        {/* Stylized lilac leaf motif */}
        <path
          d="M 28 46 C 24 34, 24 22, 28 12 M 28 36 C 18 34, 14 28, 18 24 M 28 32 C 38 30, 42 24, 38 20"
          fill="none"
          stroke={palette.lilac}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      </g>
      {/* Open lilac-edged book on top */}
      <g transform="translate(0, 4) rotate(-16)">
        <rect x={0} y={8} width={96} height={54} rx={5} fill={palette.lilac} stroke={palette.ink} strokeWidth={sw} />
        <path
          d="M 6 12 C 20 8, 36 8, 48 14 L 48 56 C 36 52, 20 52, 6 56 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        <path
          d="M 48 14 C 60 8, 76 8, 90 12 L 90 56 C 76 52, 60 52, 48 56 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        {/* Decorative blocks inside open pages */}
        <rect x={14} y={19} width={10} height={28} rx={1.5} fill={palette.navy} />
        <rect x={60} y={29} width={22} height={14} rx={2} fill={palette.pink} />
        <line x1={58} y1={19} x2={82} y2={19} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
        <line x1={58} y1={24} x2={76} y2={24} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      </g>
    </g>
  );
}

/**
 * 6. Bottom-center open emerald-teal book with bookmark ribbon
 */
function BottomCenterOpenBook({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(202, 586) rotate(-16)">
      {/* Teal open cover */}
      <path
        d="M 0 38 L 48 16 L 100 32 L 54 78 Z"
        fill={palette.green}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Left fanned page */}
      <path
        d="M 6 32 C 18 14, 34 8, 48 16 L 54 64 C 38 56, 20 52, 6 32 Z"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Right fanned page */}
      <path
        d="M 48 16 C 64 12, 82 18, 96 28 L 54 64 Z"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Yellow highlight patch */}
      <polygon points="56,22 72,26 64,36 49,30" fill={palette.yellow} />
      {/* Orange bookmark ribbon */}
      <path
        d="M 46 38 L 32 54 L 36 56 L 50 40 Z"
        fill={palette.orange}
        stroke={palette.ink}
        strokeWidth={0.8}
      />
      {/* Page text lines */}
      <line x1={18} y1={28} x2={38} y2={24} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={22} y1={35} x2={42} y2={31} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={58} y1={42} x2={78} y2={36} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
}

/**
 * 7. Bottom-left stacked pink & orange hardcovers
 */
function BottomLeftBookStack({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(8, 594)">
      {/* Bottom chunky orange book */}
      <g transform="translate(0, 22)">
        <polygon
          points="0,8 64,0 100,24 30,36"
          fill={palette.orange}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="0,8 30,36 30,52 0,24"
          fill={palette.orange}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="30,36 100,24 100,38 30,52"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        <line x1={34} y1={42} x2={96} y2={30} stroke={palette.ink} strokeWidth={0.8} />
      </g>
      {/* Top pink book with navy edge */}
      <g transform="translate(10, 0) rotate(-3)">
        <polygon
          points="0,12 60,0 102,18 42,32"
          fill={palette.pink}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="0,12 42,32 42,42 0,22"
          fill={palette.navy}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="42,32 102,18 102,28 42,42"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Tiny title label on top cover */}
        <rect x={36} y={11} width={22} height={8} rx={1.5} fill={palette.paperLight} stroke={palette.ink} strokeWidth={0.85} />
      </g>
    </g>
  );
}

/**
 * 8. Lower-left trio of standing teal, yellow, and crescent-moon navy books
 */
function LowerLeftBookTrio({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(0, 476)">
      {/* Standing teal & yellow stacked books */}
      <g transform="translate(0, 12) rotate(-26)">
        <rect x={0} y={0} width={54} height={74} rx={3} fill={palette.green} stroke={palette.ink} strokeWidth={sw} />
        <rect x={8} y={6} width={54} height={74} rx={3} fill={palette.yellow} stroke={palette.ink} strokeWidth={sw} />
        <rect x={16} y={16} width={38} height={26} rx={2} fill={palette.green} stroke={palette.ink} strokeWidth={0.95} />
      </g>
      {/* Tilted navy moon-and-stars book */}
      <g transform="translate(36, 38) rotate(-34)">
        <rect x={0} y={0} width={44} height={60} rx={3} fill={palette.navy} stroke={palette.ink} strokeWidth={sw} />
        <polygon points="0,53 44,53 40,60 -4,60" fill={palette.paperLight} stroke={palette.ink} strokeWidth={1} />
        {/* Crescent moon */}
        <path
          d="M 24 18 A 9 9 0 1 0 32 30 A 6.8 6.8 0 1 1 24 18 Z"
          fill={palette.yellow}
        />
        {/* Tiny stars */}
        <circle cx={14} cy={14} r={1.6} fill={palette.yellow} />
        <circle cx={34} cy={17} r={1.3} fill={palette.yellow} />
        <circle cx={15} cy={34} r={1.3} fill={palette.yellow} />
      </g>
    </g>
  );
}

/**
 * 9. Mid-left airy open lilac book
 */
function MidLeftOpenBook({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(8, 356) rotate(-14)">
      {/* Lilac cover backing */}
      <path
        d="M 0 22 L 42 4 L 96 20 L 66 72 L 18 68 Z"
        fill={palette.lilac}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      {/* Left page */}
      <path
        d="M 4 20 L 42 6 L 44 58 L 16 64 Z"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Right page */}
      <path
        d="M 42 6 L 92 18 L 66 66 L 44 58 Z"
        fill={palette.paperLight}
        stroke={palette.ink}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Crisp page text lines */}
      <line x1={14} y1={24} x2={36} y2={18} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={16} y1={32} x2={38} y2={26} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={18} y1={40} x2={38} y2={34} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={50} y1={18} x2={78} y2={24} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={48} y1={26} x2={76} y2={32} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={46} y1={34} x2={72} y2={40} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={46} y1={42} x2={68} y2={48} stroke={palette.ink} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
}

/**
 * 10. Upper-left book cluster (standing pink book + yellow & navy stack)
 */
function UpperLeftBookCluster({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g transform="translate(8, 196)">
      {/* Standing pink hardcover */}
      <g transform="translate(0, 0)">
        <polygon
          points="0,12 42,0 38,68 0,76"
          fill={palette.pink}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <rect x={0} y={12} width={11} height={64} rx={2} fill={palette.pink} stroke={palette.ink} strokeWidth={sw} />
        {/* Tiny yellow bird/heart badge on cover */}
        <circle cx={26} cy={34} r={5} fill={palette.yellow} stroke={palette.ink} strokeWidth={0.85} />
      </g>

      {/* Bottom thick navy hardcover */}
      <g transform="translate(22, 34)">
        <polygon
          points="0,16 44,0 82,12 38,30"
          fill={palette.navy}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="0,16 38,30 38,44 0,30"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        <polygon
          points="38,30 82,12 82,26 38,44"
          fill={palette.navy}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
      </g>

      {/* Small yellow book perched atop navy */}
      <g transform="translate(26, 18)">
        <polygon
          points="0,10 34,0 60,8 26,20"
          fill={palette.yellow}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <polygon
          points="0,10 26,20 26,28 0,18"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
        <polygon
          points="26,20 60,8 60,16 26,28"
          fill={palette.orange}
          stroke={palette.ink}
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

/**
 * Corner replacement book stacks used in "Books Only" density mode so
 * the upper-left and lower-right corners stay visually balanced without characters.
 */
function CornerReplacementBooks({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g>
      {/* Top-left cheerful book stack */}
      <g transform="translate(20, 44) rotate(-8)">
        <rect x={0} y={42} width={92} height={24} rx={5} fill={palette.green} stroke={palette.ink} strokeWidth={sw} />
        <rect x={14} y={47} width={64} height={14} rx={2} fill={palette.paperLight} stroke={palette.ink} strokeWidth={0.9} />
        <rect x={10} y={20} width={86} height={22} rx={5} fill={palette.orange} stroke={palette.ink} strokeWidth={sw} />
        <rect x={6} y={0} width={76} height={20} rx={5} fill={palette.pink} stroke={palette.ink} strokeWidth={sw} />
        <circle cx={20} cy={10} r={3.5} fill={palette.yellow} />
      </g>

      {/* Bottom-right cheerful book stack */}
      <g transform="translate(394, 600) rotate(8)">
        <rect x={8} y={44} width={96} height={24} rx={5} fill={palette.navy} stroke={palette.ink} strokeWidth={sw} />
        <rect x={22} y={49} width={68} height={14} rx={2} fill={palette.paperLight} stroke={palette.ink} strokeWidth={0.9} />
        <rect x={0} y={22} width={88} height={22} rx={5} fill={palette.yellow} stroke={palette.ink} strokeWidth={sw} />
        <rect x={16} y={0} width={76} height={22} rx={5} fill={palette.lilac} stroke={palette.ink} strokeWidth={sw} />
        <circle cx={72} cy={11} r={3.5} fill={palette.pink} />
      </g>
    </g>
  );
}

/**
 * Minimal mode subtle corner open-book emblems & top/bottom accent marks
 */
function MinimalBookAccents({ palette }: { palette: FlyerThemePalette }) {
  const sw = 1.25;
  return (
    <g>
      {/* Subtle single outer framing accent (minimalist corners only, no heavy box) */}
      <path
        d="M 24 68 L 24 24 L 68 24"
        fill="none"
        stroke={palette.ribbonStroke}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 472 24 L 516 24 L 516 68"
        fill="none"
        stroke={palette.ribbonStroke}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 24 652 L 24 696 L 68 696"
        fill="none"
        stroke={palette.ribbonStroke}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 472 696 L 516 696 L 516 652"
        fill="none"
        stroke={palette.ribbonStroke}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Centered open book crest at top */}
      <g transform="translate(226, 62)">
        <path
          d="M 4 18 L 44 10 L 84 18 L 80 54 L 44 48 L 8 54 Z"
          fill={palette.green}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <path
          d="M 10 14 C 22 10, 34 10, 44 16 L 44 46 C 34 42, 22 42, 10 48 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        <path
          d="M 44 16 C 54 10, 66 10, 78 14 L 78 48 C 66 42, 54 42, 44 46 Z"
          fill={palette.paperLight}
          stroke={palette.ink}
          strokeWidth={1.1}
        />
        <line x1={18} y1={24} x2={36} y2={22} stroke={palette.ink} strokeWidth={0.95} strokeLinecap="round" />
        <line x1={18} y1={31} x2={36} y2={29} stroke={palette.ink} strokeWidth={0.95} strokeLinecap="round" />
        <line x1={52} y1={22} x2={70} y2={24} stroke={palette.ink} strokeWidth={0.95} strokeLinecap="round" />
        <line x1={52} y1={29} x2={70} y2={31} stroke={palette.ink} strokeWidth={0.95} strokeLinecap="round" />
      </g>

      {/* Subtle curling ribbon flourish at bottom */}
      <path
        d="M 172 634 C 206 654, 246 650, 246 632 C 246 618, 226 618, 226 632 C 226 652, 274 658, 310 638 C 330 626, 352 628, 368 638"
        fill="none"
        stroke={palette.ribbonStroke}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Looping decorative ribbon weaving around the perimeter books (Full & Books Only modes).
 */
function LoopingRibbon({ palette }: { palette: FlyerThemePalette }) {
  const sw = 3.8;
  return (
    <g fill="none" stroke={palette.ribbonStroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      {/* Top ribbon between top-center open book and top-right book pair */}
      <path d="M 244 64 C 278 88, 326 78, 328 46 C 330 22, 294 20, 294 46 C 294 74, 344 82, 372 48 C 390 24, 362 18, 360 40 C 358 64, 392 72, 422 58" />

      {/* Right ribbon weaving down from upper-right stack to mid-right floral book to lower-right cluster */}
      <path d="M 480 186 C 472 224, 430 236, 426 218 C 422 202, 456 208, 472 238 C 482 256, 484 276, 478 292" />
      <path d="M 494 316 C 510 348, 504 380, 486 404" />

      {/* Left ribbon weaving down from upper-left stack to mid-left open book to lower-left trio */}
      <path d="M 52 276 C 42 316, 88 340, 92 320 C 96 302, 66 306, 48 336 C 36 356, 34 374, 42 390" />
      <path d="M 26 422 C 20 454, 24 480, 36 502" />

      {/* Bottom ribbon looping from bottom-left stack into bottom-center open teal book */}
      <path d="M 94 648 C 128 684, 198 678, 196 646 C 194 622, 158 624, 158 650 C 158 680, 214 690, 248 656" />
    </g>
  );
}

export function BookClubArtwork({ palette, artDensity }: ArtworkProps) {
  if (artDensity === 'minimal') {
    return <MinimalBookAccents palette={palette} />;
  }

  return (
    <g>
      {/* Background looping ribbon first so books and readers overlap it cleanly */}
      <LoopingRibbon palette={palette} />

      {/* Perimeter Book Clusters */}
      <TopCenterOpenBook palette={palette} />
      <TopRightBookPair palette={palette} />
      <UpperRightBookStack palette={palette} />
      <MidRightFloralBook palette={palette} />
      <LowerRightBookCluster palette={palette} />
      <BottomCenterOpenBook palette={palette} />
      <BottomLeftBookStack palette={palette} />
      <LowerLeftBookTrio palette={palette} />
      <MidLeftOpenBook palette={palette} />
      <UpperLeftBookCluster palette={palette} />

      {/* Readers (Full Wreath) or balanced corner book stacks (Books Only) */}
      {artDensity === 'full' ? (
        <>
          <ReaderTopLeft palette={palette} />
          <ReaderBottomRight palette={palette} />
        </>
      ) : (
        <CornerReplacementBooks palette={palette} />
      )}
    </g>
  );
}
