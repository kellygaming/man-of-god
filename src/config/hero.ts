import type { KeyframeSet, FrameSet } from '@/components/ScrollHero/engine';

// Visuels locaux WebP ; le premier écran ne dépend pas d'un CDN tiers.
export const HERO_KEYFRAMES: KeyframeSet = {
  hoodie: '/hero/keyframes/aura-hoodie-v1.webp',
  fabric: '/hero/keyframes/aura-fabric-v1.webp',
};

export const HERO_KEYFRAMES_MOBILE: KeyframeSet = {
  hoodie: '/hero/keyframes/aura-hoodie-mobile-v1.webp',
  fabric: '/hero/keyframes/aura-fabric-mobile-v1.webp',
};

/**
 * Séquence extraite du clip par `scripts/extract-frames.sh`.
 * `count` doit correspondre au nombre réel de fichiers : le script l'affiche
 * à la fin de l'extraction.
 */
export const HERO_FRAMES: FrameSet = {
  count: 187,
  path: '/hero/frames/16x9/',
};

/**
 * Bascule le hero en mode production dès que les frames sont présentes.
 * Se règle dans `.env.local`.
 */
export const HERO_MODE = (process.env.NEXT_PUBLIC_HERO_MODE ?? 'keyframes') as 'frames' | 'keyframes';
