// src/components/LineSegmentVisual.jsx
import React from 'react';

/**
 * Dynamic SVG Geometry Diagram Renderer for Grade 7 Lines, Segments, and Angles.
 * Supports:
 * - 'point_line_ray'
 * - 'segment_line'
 * - 'angle_single' (including accurate reflex arcs > 180°)
 * - 'angles_at_point' (3 or 4 angles around 360° vertex)
 * - 'angles_on_line'
 * - 'intersecting_lines'
 * - 'angle_pair'
 * - 'composite_figure'
 */
export default function LineSegmentVisual({ type, data = {}, compact = false }) {
  const width = compact ? 280 : 340;
  const height = compact ? 135 : 170;
  const strokeColor = 'rgba(255, 255, 255, 0.9)';
  const accentColor = '#facc15';
  const secondaryColor = '#c084fc';
  const cyanColor = '#38bdf8';
  const greenColor = '#4ade80';

  const fmtAngle = (v) => {
    if (v === undefined || v === null) return '?';
    if (typeof v === 'number') return `${v}°`;
    return String(v);
  };

  // 1. Point, Line, Ray, Vertex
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
          <line x1="80" y1="130" x2="265" y2="130" stroke={strokeColor} strokeWidth="3.5" markerEnd="url(#arrow-ang)" />
          <line x1="80" y1="130" x2="205" y2="35" stroke={strokeColor} strokeWidth="3.5" markerEnd="url(#arrow-ang)" />
          <path d="M 120 130 A 40 40 0 0 0 112 105" fill="none" stroke={accentColor} strokeWidth="2.5" />
          <circle cx="80" cy="130" r="6" fill={accentColor} />
          <text x="72" y="154" fill="#fff" fontSize="14" fontWeight="bold">V (Vertex)</text>
          <text x="215" y="34" fill={cyanColor} fontSize="13" fontWeight="bold">Ray 1</text>
          <text x="258" y="152" fill={cyanColor} fontSize="13" fontWeight="bold">Ray 2</text>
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
        <line
          x1="48"
          y1="85"
          x2="292"
          y2="85"
          stroke={strokeColor}
          strokeWidth="3.5"
          markerStart={hasArrows[0] ? 'url(#arrow-start)' : undefined}
          markerEnd={hasArrows[1] ? 'url(#arrow-end)' : undefined}
        />
        <circle cx="102" cy="85" r="6" fill={accentColor} />
        <text x="97" y="63" fill="#fff" fontSize="15" fontWeight="bold">{points[0]}</text>
        <circle cx="238" cy="85" r="6" fill={accentColor} />
        <text x="233" y="63" fill="#fff" fontSize="15" fontWeight="bold">{points[1]}</text>
      </svg>
    );
  }

  // 2. Segment Line (Segment addition: A - B - C)
  if (type === 'segment_line') {
    const { p1 = 'A', p2 = 'B', p3 = 'C', len1 = 24, len2 = '?', lenTotal = null } = data;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <line x1="45" y1="85" x2="295" y2="85" stroke={strokeColor} strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="85" r="5.5" fill={accentColor} />
        <text x="45" y="64" fill="#fff" fontSize="14" fontWeight="bold">{p1}</text>
        <circle cx="170" cy="85" r="5.5" fill={accentColor} />
        <text x="165" y="64" fill="#fff" fontSize="14" fontWeight="bold">{p2}</text>
        <circle cx="290" cy="85" r="5.5" fill={accentColor} />
        <text x="285" y="64" fill="#fff" fontSize="14" fontWeight="bold">{p3}</text>

        <path d="M 50 98 L 50 110 L 170 110 L 170 98" fill="none" stroke={cyanColor} strokeWidth="1.8" />
        <text x="110" y="128" fill={cyanColor} fontSize="13" fontWeight="bold" textAnchor="middle">
          {len1} m
        </text>

        <path d="M 170 98 L 170 110 L 290 110 L 290 98" fill="none" stroke={greenColor} strokeWidth="1.8" />
        <text x="230" y="128" fill={greenColor} fontSize="13" fontWeight="bold" textAnchor="middle">
          {len2 === '?' ? '?' : `${len2} m`}
        </text>

        {lenTotal && (
          <g>
            <path d="M 50 48 L 50 36 L 290 36 L 290 48" fill="none" stroke={accentColor} strokeWidth="1.8" />
            <text x="170" y="28" fill={accentColor} fontSize="13" fontWeight="bold" textAnchor="middle">
              Total: {lenTotal} m
            </text>
          </g>
        )}
      </svg>
    );
  }

  // 3. Single Angle (Classification — handles 0°..360° accurately including 180° & >180° reflex!)
  if (type === 'angle_single') {
    const { angle = 65 } = data;
    const cx = 145;
    const cy = angle > 180 ? 92 : 132;
    const rayLen = angle > 180 ? 72 : 105;
    const arcR = angle > 180 ? 28 : 34;
    const rad = (angle * Math.PI) / 180;
    const endX = cx + Math.cos(rad) * rayLen;
    const endY = cy - Math.sin(rad) * rayLen;
    const arcX = cx + Math.cos(rad) * arcR;
    const arcY = cy - Math.sin(rad) * arcR;
    const largeArc = angle > 180 ? 1 : 0;

    let arcPath = '';
    if (angle === 180) {
      arcPath = `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 1 0 ${cx - arcR} ${cy}`;
    } else if (angle > 0 && angle < 360) {
      arcPath = `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcX} ${arcY}`;
    }

    const labelRad = ((angle / 2) * Math.PI) / 180;
    const labelX = cx + Math.cos(labelRad) * (arcR + 22);
    const labelY = cy - Math.sin(labelRad) * (arcR + 22) + 4;

    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <defs>
          <marker id="arrow-ang-single" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>
        <line x1={cx} y1={cy} x2={cx + rayLen} y2={cy} stroke={strokeColor} strokeWidth="3" markerEnd="url(#arrow-ang-single)" />
        <line x1={cx} y1={cy} x2={endX} y2={endY} stroke={strokeColor} strokeWidth="3" markerEnd="url(#arrow-ang-single)" />
        {angle === 90 ? (
          <path d={`M ${cx + 22} ${cy} L ${cx + 22} ${cy - 22} L ${cx} ${cy - 22}`} fill="none" stroke={accentColor} strokeWidth="2.5" />
        ) : (
          <path d={arcPath} fill="none" stroke={accentColor} strokeWidth="2.8" />
        )}
        <circle cx={cx} cy={cy} r="5.5" fill={accentColor} />
        <text x={labelX} y={labelY} fill={accentColor} fontSize="14" fontWeight="bold" textAnchor="middle">
          {angle}°
        </text>
      </svg>
    );
  }

  // 4. Angles at a Point (360° — supports 3 or 4 sectors)
  if (type === 'angles_at_point') {
    const { angles = [95, 80, 100, '?'] } = data;
    const cx = 170;
    const cy = 85;
    const colors = [cyanColor, greenColor, secondaryColor, accentColor];

    if (angles.length === 3) {
      const rays = [0, 120, 240];
      const labelAngles = [60, 180, 300];
      return (
        <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
          <circle cx={cx} cy={cy} r="44" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
          {rays.map((deg, idx) => {
            const r = (deg * Math.PI) / 180;
            return (
              <line
                key={idx}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(r) * 72}
                y2={cy - Math.sin(r) * 72}
                stroke={strokeColor}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={cx} cy={cy} r="5.5" fill={accentColor} />
          {angles.map((val, idx) => {
            const r = (labelAngles[idx] * Math.PI) / 180;
            return (
              <text
                key={idx}
                x={cx + Math.cos(r) * 58}
                y={cy - Math.sin(r) * 52 + 4}
                fill={colors[idx % colors.length]}
                fontSize="13"
                fontWeight="bold"
                textAnchor="middle"
              >
                {fmtAngle(val)}
              </text>
            );
          })}
        </svg>
      );
    }

    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <circle cx={cx} cy={cy} r="44" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
        <line x1={cx} y1={cy} x2={cx + 75} y2={cy} stroke={strokeColor} strokeWidth="2.8" />
        <line x1={cx} y1={cy} x2={cx} y2={cy - 68} stroke={strokeColor} strokeWidth="2.8" />
        <line x1={cx} y1={cy} x2={cx - 72} y2={cy - 12} stroke={strokeColor} strokeWidth="2.8" />
        <line x1={cx} y1={cy} x2={cx - 18} y2={cy + 68} stroke={strokeColor} strokeWidth="2.8" />
        <circle cx={cx} cy={cy} r="5.5" fill={accentColor} />

        <text x={cx + 38} y={cy - 28} fill={cyanColor} fontSize="13" fontWeight="bold" textAnchor="middle">{fmtAngle(angles[0])}</text>
        <text x={cx - 38} y={cy - 32} fill={greenColor} fontSize="13" fontWeight="bold" textAnchor="middle">{fmtAngle(angles[1])}</text>
        <text x={cx - 48} y={cy + 36} fill={secondaryColor} fontSize="13" fontWeight="bold" textAnchor="middle">{fmtAngle(angles[2])}</text>
        <text x={cx + 42} y={cy + 40} fill={accentColor} fontSize="14" fontWeight="bold" textAnchor="middle">{fmtAngle(angles[3])}</text>
      </svg>
    );
  }

  // 5. Angles on a Line (180°)
  if (type === 'angles_on_line') {
    const { angle1 = 70, angle2 = '?' } = data;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <defs>
          <marker id="arrow-line" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={accentColor} />
          </marker>
        </defs>
        <line x1="30" y1="125" x2="310" y2="125" stroke={strokeColor} strokeWidth="3.5" markerStart="url(#arrow-line)" markerEnd="url(#arrow-line)" />
        <line x1="170" y1="125" x2="225" y2="42" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
        <path d="M 205 125 A 35 35 0 0 0 189 96" fill="none" stroke={cyanColor} strokeWidth="2.5" />
        <path d="M 189 96 A 35 35 0 0 0 135 125" fill="none" stroke={secondaryColor} strokeWidth="2.5" />
        <circle cx="170" cy="125" r="5.5" fill={accentColor} />
        <text x="225" y="112" fill={cyanColor} fontSize="14" fontWeight="bold" textAnchor="middle">
          {fmtAngle(angle1)}
        </text>
        <text x="115" y="112" fill={secondaryColor} fontSize="14" fontWeight="bold" textAnchor="middle">
          {fmtAngle(angle2)}
        </text>
      </svg>
    );
  }

  // 6. Intersecting Lines (Crossroads / Vertically Opposite Angles)
  if (type === 'intersecting_lines') {
    const { angle = 65, oppositeLabel = null, missingSlot = 'opposite' } = data;
    const showSupp = typeof angle === 'number' && !oppositeLabel;
    const supp = showSupp ? 180 - angle : null;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <line x1="50" y1="135" x2="290" y2="35" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <line x1="50" y1="35" x2="290" y2="135" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <circle cx="170" cy="85" r="5.5" fill={accentColor} />

        <text x="170" y="54" fill={cyanColor} fontSize="14" fontWeight="bold" textAnchor="middle">
          {fmtAngle(angle)}
        </text>
        <text x="170" y="128" fill={accentColor} fontSize="14" fontWeight="bold" textAnchor="middle">
          {oppositeLabel ? oppositeLabel : missingSlot === 'opposite' ? '?' : fmtAngle(angle)}
        </text>

        {showSupp && (
          <>
            <text x="88" y="90" fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor="middle">
              {supp}°
            </text>
            <text x="252" y="90" fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor="middle">
              {supp}°
            </text>
          </>
        )}
      </svg>
    );
  }

  // 7. Angle Pair (Complementary 90°)
  if (type === 'angle_pair') {
    const { angle1 = 35, angle2 = '?' } = data;
    return (
      <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
        <line x1="85" y1="135" x2="265" y2="135" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <line x1="85" y1="135" x2="85" y2="28" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
        <line x1="85" y1="135" x2="210" y2="55" stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 85 113 L 107 113 L 107 135" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
        <circle cx="85" cy="135" r="5.5" fill={accentColor} />
        <text x="165" y="124" fill={cyanColor} fontSize="13.5" fontWeight="bold">
          {fmtAngle(angle1)}
        </text>
        <text x="115" y="78" fill={secondaryColor} fontSize="13.5" fontWeight="bold">
          {fmtAngle(angle2)}
        </text>
      </svg>
    );
  }

  // 8. Composite Figure (Multi-step straight-line equations)
  const { expr1 = '2x', expr2 = '3x' } = data;
  return (
    <svg width={width} height={height} viewBox="0 0 340 170" className="geom-svg">
      <line x1="40" y1="125" x2="300" y2="125" stroke={strokeColor} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="170" y1="125" x2="230" y2="40" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      <circle cx="170" cy="125" r="5.5" fill={accentColor} />
      <path d="M 205 125 A 35 35 0 0 0 190 96" fill="none" stroke={cyanColor} strokeWidth="2.5" />
      <path d="M 190 96 A 35 35 0 0 0 135 125" fill="none" stroke={secondaryColor} strokeWidth="2.5" />
      <text x="225" y="114" fill={cyanColor} fontSize="14" fontWeight="bold" textAnchor="middle">{expr1}</text>
      <text x="115" y="114" fill={secondaryColor} fontSize="14" fontWeight="bold" textAnchor="middle">{expr2}</text>
    </svg>
  );
}
