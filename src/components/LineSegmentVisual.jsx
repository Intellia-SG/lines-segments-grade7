// src/components/LineSegmentVisual.jsx
import React from 'react';

/**
 * Dynamic SVG Geometry Diagram Renderer for Lines, Segments, and Angles.
 * Supports:
 * - 'point_line_ray'
 * - 'segment_line'
 * - 'angle_single'
 * - 'angles_at_point'
 * - 'angles_on_line'
 * - 'intersecting_lines'
 * - 'angle_pair'
 * - 'composite_figure'
 */
export default function LineSegmentVisual({ type, data = {}, compact = false }) {
  const width = compact ? 260 : 340;
  const height = compact ? 130 : 170;
  const strokeColor = 'rgba(255, 255, 255, 0.85)';
  const accentColor = 'var(--gold, #ffc107)';
  const secondaryColor = 'var(--purple-light, #9c7fd8)';
  const cyanColor = '#00e5ff';
  const greenColor = 'var(--green, #4caf50)';

  // 1. Point, Line, Ray
  if (type === 'point_line_ray') {
    const { points = ['A', 'B'], hasArrows = [false, false], isAngle = false } = data;
    if (isAngle) {
      return (
        <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
          <defs>
            <marker id="arrow-ang" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accentColor} />
            </marker>
          </defs>
          {/* Ray 1 */}
          <line x1="80" y1="130" x2="260" y2="130" stroke={strokeColor} strokeWidth="3" markerEnd="url(#arrow-ang)" />
          {/* Ray 2 */}
          <line x1="80" y1="130" x2="200" y2="40" stroke={strokeColor} strokeWidth="3" markerEnd="url(#arrow-ang)" />
          {/* Angle arc */}
          <path d="M 120 130 A 40 40 0 0 0 105 111" fill="none" stroke={accentColor} strokeWidth="2.5" />
          {/* Points */}
          <circle cx="80" cy="130" r="5" fill={accentColor} />
          <text x="70" y="152" fill="#fff" fontSize="14" fontWeight="bold">V (Vertex)</text>
          <text x="210" y="35" fill="#fff" fontSize="13" fontWeight="bold">Ray 1</text>
          <text x="260" y="150" fill="#fff" fontSize="13" fontWeight="bold">Ray 2</text>
        </svg>
      );
    }

    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <defs>
          <marker id="arrow-start" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 10 1 L 0 5 L 10 9 z" fill={accentColor} />
          </marker>
          <marker id="arrow-end" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>
        {/* Main Line / Segment */}
        <line
          x1="50"
          y1="85"
          x2="290"
          y2="85"
          stroke={strokeColor}
          strokeWidth="3.5"
          markerStart={hasArrows[0] ? 'url(#arrow-start)' : undefined}
          markerEnd={hasArrows[1] ? 'url(#arrow-end)' : undefined}
        />
        {/* Point 1 */}
        <circle cx="100" cy="85" r="5.5" fill={accentColor} />
        <text x="96" y="65" fill="#fff" fontSize="15" fontWeight="bold">{points[0]}</text>
        {/* Point 2 */}
        <circle cx="240" cy="85" r="5.5" fill={accentColor} />
        <text x="236" y="65" fill="#fff" fontSize="15" fontWeight="bold">{points[1]}</text>
      </svg>
    );
  }

  // 2. Segment Line (Segment addition: A - B - C)
  if (type === 'segment_line') {
    const { p1 = 'A', p2 = 'B', p3 = 'C', len1 = 24, len2 = '?', lenTotal = null } = data;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        {/* Main segment */}
        <line x1="40" y1="85" x2="300" y2="85" stroke={strokeColor} strokeWidth="4" />
        {/* Points */}
        <circle cx="50" cy="85" r="5" fill={accentColor} />
        <text x="46" y="65" fill="#fff" fontSize="14" fontWeight="bold">{p1}</text>
        <circle cx="170" cy="85" r="5" fill={accentColor} />
        <text x="166" y="65" fill="#fff" fontSize="14" fontWeight="bold">{p2}</text>
        <circle cx="290" cy="85" r="5" fill={accentColor} />
        <text x="286" y="65" fill="#fff" fontSize="14" fontWeight="bold">{p3}</text>

        {/* Sub-dimension 1: A to B */}
        <path d="M 50 98 L 50 108 L 170 108 L 170 98" fill="none" stroke={cyanColor} strokeWidth="1.5" />
        <text x="110" y="124" fill={cyanColor} fontSize="13" fontWeight="bold" textAnchor="middle">
          {len1} m
        </text>

        {/* Sub-dimension 2: B to C */}
        <path d="M 170 98 L 170 108 L 290 108 L 290 98" fill="none" stroke={greenColor} strokeWidth="1.5" />
        <text x="230" y="124" fill={greenColor} fontSize="13" fontWeight="bold" textAnchor="middle">
          {len2 === '?' ? '?' : `${len2} m`}
        </text>

        {/* Total dimension if provided */}
        {lenTotal && (
          <g>
            <path d="M 50 48 L 50 38 L 290 38 L 290 48" fill="none" stroke={accentColor} strokeWidth="1.5" />
            <text x="170" y="30" fill={accentColor} fontSize="13" fontWeight="bold" textAnchor="middle">
              Total: {lenTotal} m
            </text>
          </g>
        )}
      </svg>
    );
  }

  // 3. Single Angle (Classification)
  if (type === 'angle_single') {
    const { angle = 65 } = data;
    const rad = ((angle) * Math.PI) / 180;
    const rayLen = 110;
    const endX = 80 + Math.cos(rad) * rayLen;
    const endY = 135 - Math.sin(rad) * rayLen;

    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <defs>
          <marker id="arrow-ang-single" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>
        {/* Base ray */}
        <line x1="80" y1="135" x2="240" y2="135" stroke={strokeColor} strokeWidth="3" markerEnd="url(#arrow-ang-single)" />
        {/* Terminal ray */}
        <line x1="80" y1="135" x2={endX} y2={endY} stroke={strokeColor} strokeWidth="3" markerEnd="url(#arrow-ang-single)" />
        {/* Angle arc */}
        {angle === 90 ? (
          <path d="M 105 135 L 105 110 L 80 110" fill="none" stroke={accentColor} strokeWidth="2.5" />
        ) : (
          <path
            d={`M 115 135 A 35 35 0 0 0 ${80 + Math.cos(rad) * 35} ${135 - Math.sin(rad) * 35}`}
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
          />
        )}
        <circle cx="80" cy="135" r="5" fill={accentColor} />
        <text x="135" y="115" fill={accentColor} fontSize="15" fontWeight="bold">
          {angle}°
        </text>
      </svg>
    );
  }

  // 4. Angles at a Point (Roundabout / 360°)
  if (type === 'angles_at_point') {
    const { angles = [95, 80, 100, '?'] } = data;
    const cx = 170;
    const cy = 85;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        {/* Rays from center */}
        <line x1={cx} y1={cy} x2={cx + 70} y2={cy} stroke={strokeColor} strokeWidth="2.5" />
        <line x1={cx} y1={cy} x2={cx} y2={cy - 65} stroke={strokeColor} strokeWidth="2.5" />
        <line x1={cx} y1={cy} x2={cx - 65} y2={cy - 10} stroke={strokeColor} strokeWidth="2.5" />
        <line x1={cx} y1={cy} x2={cx - 20} y2={cy + 65} stroke={strokeColor} strokeWidth="2.5" />

        {/* Vertex */}
        <circle cx={cx} cy={cy} r="5" fill={accentColor} />

        {/* Angle labels */}
        <text x={cx + 25} y={cy - 25} fill={cyanColor} fontSize="12" fontWeight="bold">{angles[0]}°</text>
        <text x={cx - 35} y={cy - 30} fill={greenColor} fontSize="12" fontWeight="bold">{angles[1]}°</text>
        <text x={cx - 45} y={cy + 35} fill={secondaryColor} fontSize="12" fontWeight="bold">{angles[2]}°</text>
        <text x={cx + 25} y={cy + 45} fill={accentColor} fontSize="13" fontWeight="bold">{angles[3] ?? '?'}</text>
      </svg>
    );
  }

  // 5. Angles on a Line (Straight Avenue / 180°)
  if (type === 'angles_on_line') {
    const { angle1 = 70, angle2 = '?' } = data;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <defs>
          <marker id="arrow-line" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>
        {/* Straight baseline */}
        <line x1="30" y1="125" x2="310" y2="125" stroke={strokeColor} strokeWidth="3.5" markerStart="url(#arrow-line)" markerEnd="url(#arrow-line)" />
        {/* Slanted divider ray */}
        <line x1="170" y1="125" x2="225" y2="45" stroke={accentColor} strokeWidth="3" />
        {/* Arcs */}
        <path d="M 205 125 A 35 35 0 0 0 190 98" fill="none" stroke={cyanColor} strokeWidth="2" />
        <path d="M 190 98 A 35 35 0 0 0 135 125" fill="none" stroke={secondaryColor} strokeWidth="2" />
        {/* Vertex */}
        <circle cx="170" cy="125" r="5" fill={accentColor} />
        {/* Labels */}
        <text x="215" y="115" fill={cyanColor} fontSize="13" fontWeight="bold">
          {typeof angle1 === 'number' ? `${angle1}°` : angle1}
        </text>
        <text x="120" y="115" fill={secondaryColor} fontSize="13" fontWeight="bold">
          {typeof angle2 === 'number' ? `${angle2}°` : angle2}
        </text>
      </svg>
    );
  }

  // 6. Intersecting Lines (Crossroads / Vertically Opposite Angles)
  if (type === 'intersecting_lines') {
    const { angle = 65, missingSlot = 'opposite' } = data;
    const supp = 180 - (typeof angle === 'number' ? angle : 65);
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        {/* Crossed lines */}
        <line x1="50" y1="135" x2="290" y2="35" stroke={strokeColor} strokeWidth="3" />
        <line x1="50" y1="35" x2="290" y2="135" stroke={strokeColor} strokeWidth="3" />
        {/* Center vertex */}
        <circle cx="170" cy="85" r="5" fill={accentColor} />

        {/* Opposite Angle 1 (Top) */}
        <text x="170" y="55" fill={accentColor} fontSize="13" fontWeight="bold" textAnchor="middle">
          {angle}°
        </text>
        {/* Opposite Angle 2 (Bottom) */}
        <text x="170" y="125" fill={accentColor} fontSize="14" fontWeight="bold" textAnchor="middle">
          {missingSlot === 'opposite' ? '?' : `${angle}°`}
        </text>

        {/* Adjacent Angles (Left & Right) */}
        <text x="95" y="90" fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor="middle">
          {supp}°
        </text>
        <text x="245" y="90" fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor="middle">
          {supp}°
        </text>
      </svg>
    );
  }

  // 7. Angle Pair (Complementary 90° or Adjacent)
  if (type === 'angle_pair') {
    const { angle1 = 35, angle2 = '?' } = data;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        {/* Perpendicular corner */}
        <line x1="80" y1="135" x2="260" y2="135" stroke={strokeColor} strokeWidth="3" />
        <line x1="80" y1="135" x2="80" y2="30" stroke={strokeColor} strokeWidth="3" />
        {/* Bisecting ray */}
        <line x1="80" y1="135" x2="200" y2="55" stroke={accentColor} strokeWidth="2.5" />
        {/* Right angle corner symbol */}
        <path d="M 80 115 L 100 115 L 100 135" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        {/* Vertex */}
        <circle cx="80" cy="135" r="5" fill={accentColor} />
        {/* Labels */}
        <text x="145" y="125" fill={cyanColor} fontSize="13" fontWeight="bold">
          {typeof angle1 === 'number' ? `${angle1}°` : angle1}
        </text>
        <text x="105" y="80" fill={secondaryColor} fontSize="13" fontWeight="bold">
          {typeof angle2 === 'number' ? `${angle2}°` : angle2}
        </text>
      </svg>
    );
  }

  // 8. Composite Figure (Multi-step Skyline Equations)
  const { expr1 = '2x', expr2 = '3x' } = data;
  return (
    <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
      <line x1="40" y1="125" x2="300" y2="125" stroke={strokeColor} strokeWidth="3.5" />
      <line x1="170" y1="125" x2="230" y2="40" stroke={accentColor} strokeWidth="3" />
      <circle cx="170" cy="125" r="5" fill={accentColor} />
      <path d="M 205 125 A 35 35 0 0 0 190 98" fill="none" stroke={cyanColor} strokeWidth="2" />
      <path d="M 190 98 A 35 35 0 0 0 135 125" fill="none" stroke={secondaryColor} strokeWidth="2" />
      <text x="215" y="115" fill={cyanColor} fontSize="14" fontWeight="bold">{expr1}</text>
      <text x="125" y="115" fill={secondaryColor} fontSize="14" fontWeight="bold">{expr2}</text>
    </svg>
  );
}
