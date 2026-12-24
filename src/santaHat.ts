import type { Svg } from './common';

// Hat-local coordinates, with the origin 30 units below the SVG top edge.
export const santaHat: Svg = {
  type: 'svg',
  name: 'santaHat',
  offset: { x: 0, y: 30 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="104" height="90" viewBox="0 -30 104 90">
  <path fill="#592239" opacity=".29" d="M12 41 Q32 27 75 46 L73 54 Q67 57 59 51 L60 54 Q49 48 39 47 L42 49 Q26 43 12 49Z"/>
  <g stroke="#71332d" stroke-linejoin="round">
    <path stroke-width="0.75" fill="#d72a32" d="M9 35 Q12 11 30 -5 Q45 -20 65 -21 Q82 -22 88 -6 Q94 8 91 28 L80 30 Q80 20 72 14 L76 43Z"/>
    <path fill="#9e1931" stroke="none" d="M20 24 Q43 21 55 5 L50 16 Q68 8 72 -8 Q71 1 77 5 L73 4 Q87 11 89 25 L81 28 Q80 19 71 12 L75 41Z"/>
    <path fill="#ff6347" stroke="none" d="M14 20 Q24 -8 57 -17 Q44 -12 32 2 L35 -5 Q22 7 14 20Z"/>
    <path stroke-width="0.75" fill="#fff5da" d="M7 39 Q5 33 11 29 Q12 23 19 23 Q23 18 32 20 Q40 17 48 22 Q58 21 63 28 Q73 29 75 37 Q81 42 77 49 Q77 55 70 54 Q64 54 60 49 Q52 50 47 45 Q39 46 34 42 Q26 44 22 42 Q17 46 13 45 Q6 50 7 39Z"/>
    <path fill="#d2aca0" stroke="none" d="M8 43 Q13 43 17 38 L16 42 Q23 38 29 38 L26 40 Q38 36 45 39 L41 35 Q55 42 61 39 L58 42 Q72 43 72 33 Q75 37 74 39 Q80 42 76 48 Q76 54 70 53 Q64 53 60 48 Q52 49 47 44 Q39 45 34 41 Q26 43 22 41 Q17 45 13 44 Q8 48 8 43"/>
    <path fill="#fffef0" stroke="none" d="M10 36 Q13 25 22 25 Q29 19 41 22 Q29 23 24 30 L25 26 Q16 28 10 36"/>
    <path stroke-width="0.75" fill="#fff5da" d="M77 23 Q76 18 82 18 Q86 13 91 17 Q99 16 98 23 Q104 28 99 32 Q100 39 93 39 Q87 44 83 39 Q76 40 77 34 Q71 29 77 23Z"/>
    <path fill="#d2aca0" stroke="none" d="M76 30 Q83 35 86 28 L86 33 Q95 31 97 21 Q97 24 100 26 Q102 30 98 32 Q99 38 92 38 Q87 43 83 38 Q77 39 78 33Z"/>
  </g>
</svg>`,
};

type LocalBounds = Readonly<{ minX: number; minY: number; maxX: number; maxY: number }>;

/** Clip spikes under the brim, leaving room behind it for a ponytail.
 * Supply bounds in the same unscaled coordinates as the hat, before mirroring.
 */
export const santaHatMask = (bounds: LocalBounds, gender: 'male' | 'female'): number[] => {
  const left = bounds.minX - 16;
  const right = bounds.maxX + 16;
  const bottom = bounds.maxY + 16;
  const back = gender === 'female' ? bounds.minY - 16 : 43;

  return [left, 68, 10, 38, 40, 30, 72, 40, 85, back, right, back, right, bottom, left, bottom];
};
