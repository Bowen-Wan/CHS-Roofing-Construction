/**
 * SvgDivider Component
 * Renders diagonal SVG dividers between sections
 * Design: Pacific Northwest Industrial Minimalism
 * Angle: 8-12 degrees for subtle roofline suggestion
 */

interface SvgDividerProps {
  angle?: number; // degrees, default 10
  color?: string; // hex color, default primary-light
  height?: number; // viewBox height, default 100
  className?: string;
}

export function SvgDivider({
  angle = 10,
  color = '#f5f3f0',
  height = 100,
  className = '',
}: SvgDividerProps) {
  // Calculate the diagonal line coordinates
  const width = 1000;
  const offset = (height * Math.tan((angle * Math.PI) / 180)) / 2;

  const points = `0,${height} ${width},0 ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`w-full h-24 ${className}`}
      aria-hidden="true"
    >
      <polygon points={points} fill={color} />
    </svg>
  );
}

/**
 * SvgDividerInverted Component
 * Inverted diagonal divider (for alternating sections)
 */
export function SvgDividerInverted({
  angle = 10,
  color = '#f5f3f0',
  height = 100,
  className = '',
}: SvgDividerProps) {
  const width = 1000;
  const offset = (height * Math.tan((angle * Math.PI) / 180)) / 2;

  const points = `0,0 ${width},${height} ${width},0`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`w-full h-24 ${className}`}
      aria-hidden="true"
    >
      <polygon points={points} fill={color} />
    </svg>
  );
}
