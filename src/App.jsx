import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Compass,
  Layers,
  ListOrdered,
  FileCheck2,
  GraduationCap,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Sparkles,
  FileText,
  X,
  RotateCcw,
  ArrowRight,
  SlidersHorizontal,
  Check,
  HelpCircle
} from 'lucide-react';

// ============================================================================
// MATHEMATICAL NOTATION COMPONENTS
// Custom zero-dependency math renderer for crisp, responsive, accessible math
// with zero layout shift and optional interactive term highlighting.
// ============================================================================

/** Inline or block math container using standard serif math typography */
const MathWrap = ({ children, block = false, className = '' }) => {
  if (block) {
    return (
      <div
        className={`my-3 overflow-x-auto py-3 px-4 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-900 flex items-center justify-center ${className}`}
      >
        <div
          className="inline-flex items-center flex-wrap justify-center gap-y-2 text-lg sm:text-xl leading-relaxed tracking-wide"
          style={{ fontFamily: '"Cambria Math", "STIX Two Math", Georgia, "Times New Roman", serif' }}
        >
          {children}
        </div>
      </div>
    );
  }
  return (
    <span
      className={`inline-flex items-baseline text-[1.04em] text-slate-900 ${className}`}
      style={{ fontFamily: '"Cambria Math", "STIX Two Math", Georgia, "Times New Roman", serif' }}
    >
      {children}
    </span>
  );
};

/** Italicized mathematical variable */
const V = ({ children, className = '' }) => (
  <span className={`italic ${className}`}>{children}</span>
);

/** Upright mathematical operator/function/constant (sin, cos, π, etc.) */
const Op = ({ children, className = '' }) => (
  <span className={`not-italic ${className}`}>{children}</span>
);

/** Fraction component with clean horizontal bar */
const Frac = ({ num, den, className = '' }) => (
  <span
    className={`inline-flex flex-col items-center justify-center align-middle mx-1 leading-tight ${className}`}
  >
    <span className="px-1 pb-0.5 border-b border-current text-[0.92em]">{num}</span>
    <span className="px-1 pt-0.5 text-[0.92em]">{den}</span>
  </span>
);

/** Subscript helper */
const Sub = ({ base, sub, italicBase = true, italicSub = false, className = '' }) => (
  <span className={`inline-flex items-baseline ${className}`}>
    <span className={italicBase ? 'italic' : 'not-italic'}>{base}</span>
    <sub className={`text-[0.72em] leading-none ml-[1px] ${italicSub ? 'italic' : 'not-italic'}`}>
      {sub}
    </sub>
  </span>
);

/** Exponential e^(power) helper */
const Exp = ({ power, className = '' }) => (
  <span className={`inline-flex items-baseline mx-0.5 ${className}`}>
    <span className="italic">e</span>
    <sup className="text-[0.74em] leading-none ml-[1px] -top-[0.45em] relative">{power}</sup>
  </span>
);

/** Common far-field dipole amplitude prefix: (j k η I L / 4π r) */
const DipolePrefix = ({ rSub = null, highlight = false }) => (
  <span
    className={`inline-flex items-center rounded px-1 transition-colors ${
      highlight ? 'bg-indigo-100/90 text-indigo-900 ring-1 ring-indigo-300' : ''
    }`}
  >
    <Frac
      num={
        <>
          <V>j</V>
          <V>k</V>
          <Op>η</Op>
          <V>I</V>
          <V>L</V>
        </>
      }
      den={
        <>
          <Op>4π</Op>
          {rSub ? <Sub base="r" sub={rSub} /> : <V>r</V>}
        </>
      }
    />
  </span>
);

// ============================================================================
// REUSABLE INTERACTIVE QUICK CHECK COMPONENT
// Gives immediate explanatory feedback for both correct and incorrect choices.
// Preserves learning-oriented behavior allowing students to change answers.
// ============================================================================

const QuickCheck = ({
  question,
  options,
  correctIndex,
  feedbackCorrect,
  feedbackIncorrect,
  onCorrect,
  badge = 'Quick Check'
}) => {
  const [selected, setSelected] = useState(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === correctIndex;

  const handleSelect = (idx) => {
    setSelected(idx);
    if (idx === correctIndex && onCorrect) {
      onCorrect();
    }
  };

  return (
    <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
          <HelpCircle className="w-3.5 h-3.5" />
          {badge}
        </span>
      </div>
      <p className="text-slate-900 font-medium text-sm sm:text-base mb-3">{question}</p>

      <div className="space-y-2">
        {options.map((opt, idx) => {
          let btnStyle =
            'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';
          if (isAnswered) {
            if (idx === correctIndex) {
              btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500';
            } else if (idx === selected) {
              btnStyle = 'bg-rose-50 border-rose-400 text-rose-950 ring-1 ring-rose-400';
            } else {
              btnStyle = 'bg-white/70 border-slate-200 text-slate-500';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-3 rounded-lg border transition-all flex items-start gap-3 text-sm sm:text-base cursor-pointer ${btnStyle}`}
            >
              <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs font-bold">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1">{opt}</span>
              {isAnswered && idx === correctIndex && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {isAnswered && idx === selected && idx !== correctIndex && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-3 p-3.5 rounded-lg border text-sm leading-relaxed ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="font-semibold mb-1 flex items-center gap-1.5">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Correct!
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-600" />
                Not quite — here is why:
              </>
            )}
          </div>
          <div>
            {isCorrect
              ? feedbackCorrect
              : typeof feedbackIncorrect === 'object'
              ? feedbackIncorrect[selected] || feedbackIncorrect.default
              : feedbackIncorrect}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// INTERACTIVE SVG DIAGRAM COMPONENT
// Accurately illustrates:
// 1. Physical Problem (z-oriented dipole at +h above infinite xy conducting plane)
// 2. Image Theory Model (real dipole at +h, image dipole at -h, same current direction)
// 3. General vs Far-Field Parallel Rays geometry showing r1 = r - h cosθ, r2 = r + h cosθ
// ============================================================================

const InteractiveGeometryDiagram = ({ compact = false, defaultMode = 'farfield' }) => {
  const [modelView, setModelView] = useState('image'); // 'physical' | 'image'
  const [rayMode, setRayMode] = useState(defaultMode); // 'general' | 'farfield'
  const [thetaDeg, setThetaDeg] = useState(55);

  // SVG Coordinate System Setup
  const ox = 155; // Origin x
  const oy = 200; // Origin y
  const H = 78; // Visual height h in SVG units
  const thetaRad = (thetaDeg * Math.PI) / 180;

  // Direction unit vector from origin toward P(r, θ, φ) in SVG coordinates
  // +z is (0, -1), +y is (+1, 0), so spherical polar angle θ from +z is (sin θ, -cos θ)
  const ux = Math.sin(thetaRad);
  const uy = -Math.cos(thetaRad);

  // Dipole centers
  const realX = ox;
  const realY = oy - H;
  const imgX = ox;
  const imgY = oy + H;

  // Observation point P in General View
  const Rgen = 250;
  const px = ox + Rgen * ux;
  const py = oy + Rgen * uy;

  // Parallel ray endpoints in Far-Field View
  const rayLen = 225;
  const realFarEndX = realX + rayLen * ux;
  const realFarEndY = realY + rayLen * uy;
  const origFarEndX = ox + rayLen * ux;
  const origFarEndY = oy + rayLen * uy;
  const imgFarEndX = imgX + rayLen * ux;
  const imgFarEndY = imgY + rayLen * uy;

  // Exact perpendicular projection points for path difference h cos(θ)
  // Foot of perpendicular from Real Dipole onto center ray r:
  const projDist = H * Math.cos(thetaRad);
  const foot1X = ox + projDist * ux;
  const foot1Y = oy + projDist * uy;

  // Foot of perpendicular from Origin onto bottom ray r2:
  const foot2X = imgX + projDist * ux;
  const foot2Y = imgY + projDist * uy;

  // Angle arc helper (from +z axis clockwise to ray angle)
  const makeAngleArc = (cx, cy, radius, angleRad) => {
    const startX = cx;
    const startY = cy - radius;
    const endX = cx + radius * Math.sin(angleRad);
    const endY = cy - radius * Math.cos(angleRad);
    return `M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`;
  };

  // Compute actual angles θ1 and θ2 for General View
  const theta1Rad = Math.atan2(px - realX, realY - py);
  const theta2Rad = Math.atan2(px - imgX, imgY - py);

  const cosThetaVal = Math.cos(thetaRad).toFixed(2);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      {/* Diagram Controls Bar */}
      {!compact && (
        <div className="p-3 sm:p-4 bg-slate-50 border-b border-slate-200 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Physical vs Image Model Toggle */}
            <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
              <button
                type="button"
                onClick={() => setModelView('physical')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  modelView === 'physical'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1. Physical Setup
              </button>
              <button
                type="button"
                onClick={() => setModelView('image')}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  modelView === 'image'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                2. Image Theory Model
              </button>
            </div>

            {/* General vs Far-Field Toggle */}
            {modelView === 'image' && (
              <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
                <button
                  type="button"
                  onClick={() => setRayMode('general')}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    rayMode === 'general'
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Exact Rays (r₁, r, r₂)
                </button>
                <button
                  type="button"
                  onClick={() => setRayMode('farfield')}
                  className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    rayMode === 'farfield'
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Far-Field Parallel Rays
                </button>
              </div>
            )}
          </div>

          {/* Interactive Theta Slider */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <label className="text-xs sm:text-sm font-medium text-slate-700 flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
              Spherical Polar Angle <MathWrap><V>θ</V></MathWrap>:
              <span className="font-bold text-indigo-700 w-10">{thetaDeg}°</span>
            </label>
            <input
              type="range"
              min="22"
              max="82"
              value={thetaDeg}
              onChange={(e) => setThetaDeg(Number(e.target.value))}
              className="flex-1 min-w-[140px] accent-indigo-600 cursor-pointer"
              aria-label="Adjust spherical polar angle theta"
            />
            <span className="text-xs text-slate-600 bg-white px-2.5 py-1 rounded-md border border-slate-200">
              Path shift <MathWrap><V>h</V><Op>cos</Op><V>θ</V></MathWrap> = <strong>{cosThetaVal} h</strong>
            </span>
          </div>
        </div>
      )}

      {/* Main Responsive SVG Canvas */}
      <div className="p-2 sm:p-4 bg-white flex justify-center">
        <svg
          viewBox="0 0 560 390"
          className="w-full max-w-[560px] h-auto select-none"
          role="img"
          aria-label="Diagram of z-oriented dipole above an infinite conducting xy-plane and its image dipole"
        >
          <defs>
            {/* Axis Arrowhead */}
            <marker id="axisArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
            </marker>
            {/* Real Dipole Current Arrowhead */}
            <marker id="redArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
            </marker>
            {/* Image Dipole Current Arrowhead */}
            <marker id="amberArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
            </marker>
            {/* Ray Arrowhead */}
            <marker id="rayArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1e293b" />
            </marker>
            {/* Blue Ray Arrowhead */}
            <marker id="blueRayArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
          </defs>

          {/* Conducting Plane (xy-plane) */}
          {modelView === 'physical' ? (
            <g>
              <polygon
                points="35,248 165,162 495,162 365,248"
                fill="#dcfce7"
                stroke="#16a34a"
                strokeWidth="1.8"
                fillOpacity="0.85"
              />
              <text x="325" y="238" fill="#15803d" fontSize="13" fontWeight="600">
                Infinite Conducting Plane (xy-plane)
              </text>
              {/* Ideal PEC boundary condition and upper half-space note */}
              <text x="186" y="302" fill="#475569" fontSize="11.5" fontStyle="italic">
                Ideal PEC boundary (z = 0): tangential E
                <tspan dy="3" fontSize="8.5">tan</tspan>
                <tspan dy="-3"> = 0 on surface</tspan>
              </text>
              <text x="186" y="320" fill="#94a3b8" fontSize="11" fontStyle="italic">
                Source lies in z &gt; 0; equivalent image model applies to z ≥ 0
              </text>
            </g>
          ) : (
            <g>
              {/* Virtual plane reference line */}
              <polygon
                points="35,248 165,162 495,162 365,248"
                fill="#f1f5f9"
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="6 4"
                fillOpacity="0.55"
              />
              <text x="348" y="238" fill="#64748b" fontSize="11.5" fontStyle="italic">
                Original xy-plane (removed)
              </text>
            </g>
          )}

          {/* Coordinate Axes */}
          {/* z-axis */}
          <line
            x1={ox}
            y1={368}
            x2={ox}
            y2={24}
            stroke="#64748b"
            strokeWidth="1.8"
            markerEnd="url(#axisArrow)"
          />
          <text x={ox + 10} y={32} fill="#334155" fontSize="16" fontWeight="700" fontStyle="italic">
            z
          </text>

          {/* y-axis */}
          <line
            x1={ox}
            y1={oy}
            x2={515}
            y2={oy}
            stroke="#64748b"
            strokeWidth="1.8"
            markerEnd="url(#axisArrow)"
          />
          <text x={505} y={oy - 10} fill="#334155" fontSize="16" fontWeight="700" fontStyle="italic">
            y
          </text>

          {/* x-axis (3D perspective) */}
          <line
            x1={ox}
            y1={oy}
            x2={55}
            y2={278}
            stroke="#64748b"
            strokeWidth="1.6"
            markerEnd="url(#axisArrow)"
          />
          <text x={42} y={292} fill="#334155" fontSize="16" fontWeight="700" fontStyle="italic">
            x
          </text>

          {/* Origin Marker */}
          <circle cx={ox} cy={oy} r="3.5" fill="#334155" />
          <text x={ox - 18} y={oy + 16} fill="#475569" fontSize="12" fontWeight="600">
            O
          </text>

          {/* Height Dimension Lines (+h and -h) */}
          <g stroke="#6366f1" strokeWidth="1.2">
            <line x1={ox - 34} y1={realY} x2={ox - 34} y2={oy} />
            <line x1={ox - 39} y1={realY} x2={ox - 10} y2={realY} strokeDasharray="2 2" />
            <line x1={ox - 39} y1={oy} x2={ox - 10} y2={oy} strokeDasharray="2 2" />
          </g>
          <text x={ox - 54} y={oy - H / 2 + 4} fill="#4338ca" fontSize="14" fontWeight="700" fontStyle="italic">
            +h
          </text>

          {modelView === 'image' && (
            <>
              <g stroke="#d97706" strokeWidth="1.2">
                <line x1={ox - 34} y1={oy} x2={ox - 34} y2={imgY} />
                <line x1={ox - 39} y1={imgY} x2={ox - 10} y2={imgY} strokeDasharray="2 2" />
              </g>
              <text x={ox - 54} y={oy + H / 2 + 4} fill="#b45309" fontSize="14" fontWeight="700" fontStyle="italic">
                −h
              </text>
            </>
          )}

          {/* REAL DIPOLE at z = +h (z-oriented, pointing +z) */}
          <g>
            <line
              x1={realX}
              y1={realY + 20}
              x2={realX}
              y2={realY - 22}
              stroke="#dc2626"
              strokeWidth="5.5"
              strokeLinecap="round"
              markerEnd="url(#redArrow)"
            />
            <circle cx={realX} cy={realY} r="3.5" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <rect x="14" y={realY - 38} width="96" height="36" rx="6" fill="#fef2f2" stroke="#fca5a5" />
            <text x="62" y={realY - 22} textAnchor="middle" fill="#b91c1c" fontSize="11.5" fontWeight="700">
              Real Dipole
            </text>
            <text x="62" y={realY - 8} textAnchor="middle" fill="#dc2626" fontSize="10.5">
              Current I (+z)
            </text>
          </g>

          {/* IMAGE DIPOLE at z = -h (same direction +z!) */}
          {modelView === 'image' && (
            <g>
              <line
                x1={imgX}
                y1={imgY + 20}
                x2={imgX}
                y2={imgY - 22}
                stroke="#d97706"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray="6 3"
                markerEnd="url(#amberArrow)"
              />
              <circle cx={imgX} cy={imgY} r="3.5" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
              <rect x="14" y={imgY + 8} width="98" height="38" rx="6" fill="#fffbeb" stroke="#fcd34d" />
              <text x="63" y={imgY + 24} textAnchor="middle" fill="#92400e" fontSize="11.5" fontWeight="700">
                Image Dipole
              </text>
              <text x="63" y={imgY + 38} textAnchor="middle" fill="#b45309" fontSize="10.5">
                Same dir. I (+z)
              </text>
            </g>
          )}

          {/* RAYS & OBSERVATION POINT */}
          {modelView === 'physical' ? (
            /* Physical Setup: single ray from origin/dipole + observation point P */
            <g>
              <line
                x1={ox}
                y1={oy}
                x2={px}
                y2={py}
                stroke="#1e293b"
                strokeWidth="2"
                strokeDasharray="5 4"
                markerEnd="url(#rayArrow)"
              />
              <line
                x1={realX}
                y1={realY}
                x2={px}
                y2={py}
                stroke="#2563eb"
                strokeWidth="2"
                markerEnd="url(#blueRayArrow)"
              />
              {/* Angle θ arc */}
              <path d={makeAngleArc(ox, oy, 36, thetaRad)} fill="none" stroke="#4f46e5" strokeWidth="1.8" />
              <text
                x={ox + 44 * Math.sin(thetaRad / 2)}
                y={oy - 44 * Math.cos(thetaRad / 2)}
                fill="#4338ca"
                fontSize="14"
                fontWeight="700"
                fontStyle="italic"
              >
                θ
              </text>
              {/* Point P */}
              <circle cx={px} cy={py} r="5.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
              <text x={px - 10} y={py - 12} fill="#1e293b" fontSize="13.5" fontWeight="700">
                P(r, θ, φ)
              </text>
              {/* r label */}
              <text
                x={(ox + px) / 2 + 10}
                y={(oy + py) / 2 + 14}
                fill="#334155"
                fontSize="14"
                fontWeight="700"
                fontStyle="italic"
              >
                r
              </text>
            </g>
          ) : rayMode === 'general' ? (
            /* General Exact View: converging rays r1, r, r2 to point P */
            <g>
              {/* Ray r1 */}
              <line x1={realX} y1={realY} x2={px} y2={py} stroke="#dc2626" strokeWidth="2" />
              {/* Ray r */}
              <line x1={ox} y1={oy} x2={px} y2={py} stroke="#334155" strokeWidth="1.8" strokeDasharray="5 3" />
              {/* Ray r2 */}
              <line x1={imgX} y1={imgY} x2={px} y2={py} stroke="#d97706" strokeWidth="2" />

              {/* Angle arcs θ1, θ, θ2 */}
              <path d={makeAngleArc(realX, realY, 26, theta1Rad)} fill="none" stroke="#dc2626" strokeWidth="1.5" />
              <text
                x={realX + 34 * Math.sin(theta1Rad / 2)}
                y={realY - 34 * Math.cos(theta1Rad / 2)}
                fill="#b91c1c"
                fontSize="12"
                fontWeight="700"
                fontStyle="italic"
              >
                θ₁
              </text>

              <path d={makeAngleArc(ox, oy, 30, thetaRad)} fill="none" stroke="#334155" strokeWidth="1.5" />
              <text
                x={ox + 39 * Math.sin(thetaRad / 2)}
                y={oy - 39 * Math.cos(thetaRad / 2)}
                fill="#1e293b"
                fontSize="12.5"
                fontWeight="700"
                fontStyle="italic"
              >
                θ
              </text>

              <path d={makeAngleArc(imgX, imgY, 34, theta2Rad)} fill="none" stroke="#d97706" strokeWidth="1.5" />
              <text
                x={imgX + 43 * Math.sin(theta2Rad / 2)}
                y={imgY - 43 * Math.cos(theta2Rad / 2)}
                fill="#b45309"
                fontSize="12"
                fontWeight="700"
                fontStyle="italic"
              >
                θ₂
              </text>

              {/* Ray labels */}
              <text x={(realX + px) / 2 - 12} y={(realY + py) / 2 - 10} fill="#dc2626" fontSize="14" fontWeight="700" fontStyle="italic">
                r₁
              </text>
              <text x={(ox + px) / 2 + 8} y={(oy + py) / 2 + 12} fill="#1e293b" fontSize="14" fontWeight="700" fontStyle="italic">
                r
              </text>
              <text x={(imgX + px) / 2 + 12} y={(imgY + py) / 2 + 16} fill="#b45309" fontSize="14" fontWeight="700" fontStyle="italic">
                r₂
              </text>

              {/* Observation point P */}
              <circle cx={px} cy={py} r="6" fill="#4f46e5" stroke="#ffffff" strokeWidth="2" />
              <text x={Math.min(px - 15, 470)} y={Math.max(py - 12, 22)} fill="#1e293b" fontSize="13.5" fontWeight="700">
                P(r, θ, φ)
              </text>
            </g>
          ) : (
            /* Far-Field Parallel Rays View showing h cos θ path differences */
            <g>
              {/* Parallel Ray r1 */}
              <line
                x1={realX}
                y1={realY}
                x2={realFarEndX}
                y2={realFarEndY}
                stroke="#dc2626"
                strokeWidth="2.2"
                markerEnd="url(#rayArrow)"
              />
              {/* Parallel Ray r */}
              <line
                x1={ox}
                y1={oy}
                x2={origFarEndX}
                y2={origFarEndY}
                stroke="#334155"
                strokeWidth="2"
                strokeDasharray="6 3"
                markerEnd="url(#rayArrow)"
              />
              {/* Parallel Ray r2 */}
              <line
                x1={imgX}
                y1={imgY}
                x2={imgFarEndX}
                y2={imgFarEndY}
                stroke="#d97706"
                strokeWidth="2.2"
                markerEnd="url(#rayArrow)"
              />

              {/* Highlighted Path Difference 1: shorter by h cos θ */}
              <line
                x1={ox}
                y1={oy}
                x2={foot1X}
                y2={foot1Y}
                stroke="#10b981"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1={realX}
                y1={realY}
                x2={foot1X}
                y2={foot1Y}
                stroke="#059669"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />

              {/* Highlighted Path Difference 2: longer by h cos θ */}
              <line
                x1={imgX}
                y1={imgY}
                x2={foot2X}
                y2={foot2Y}
                stroke="#f59e0b"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1={ox}
                y1={oy}
                x2={foot2X}
                y2={foot2Y}
                stroke="#d97706"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />

              {/* Angle θ arc at origin */}
              <path d={makeAngleArc(ox, oy, 28, thetaRad)} fill="none" stroke="#4f46e5" strokeWidth="1.8" />
              <text
                x={ox + 37 * Math.sin(thetaRad / 2)}
                y={oy - 37 * Math.cos(thetaRad / 2)}
                fill="#4338ca"
                fontSize="13.5"
                fontWeight="700"
                fontStyle="italic"
              >
                θ
              </text>

              {/* Parallel ray labels */}
              <text
                x={realX + 145 * ux - 10}
                y={realY + 145 * uy - 10}
                fill="#dc2626"
                fontSize="13.5"
                fontWeight="700"
              >
                r₁ = r − h cos θ
              </text>
              <text
                x={ox + 165 * ux + 8}
                y={oy + 165 * uy + 14}
                fill="#334155"
                fontSize="13.5"
                fontWeight="700"
                fontStyle="italic"
              >
                r
              </text>
              <text
                x={imgX + 125 * ux + 10}
                y={imgY + 125 * uy + 18}
                fill="#b45309"
                fontSize="13.5"
                fontWeight="700"
              >
                r₂ = r + h cos θ
              </text>

              {/* Distant Point P callout */}
              <rect
                x={Math.min(origFarEndX - 10, 415)}
                y={Math.max(realFarEndY - 20, 12)}
                width="136"
                height="28"
                rx="6"
                fill="#eef2ff"
                stroke="#818cf8"
              />
              <text
                x={Math.min(origFarEndX + 58, 483)}
                y={Math.max(realFarEndY - 2, 30)}
                textAnchor="middle"
                fill="#3730a3"
                fontSize="12"
                fontWeight="700"
              >
                To far P(r, θ, φ)
              </text>

              {/* Path difference legend badges inside SVG */}
              <g transform="translate(325, 322)">
                <rect x="0" y="0" width="222" height="56" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
                <line x1="12" y1="18" x2="34" y2="18" stroke="#10b981" strokeWidth="4.5" strokeLinecap="round" />
                <text x="42" y="22" fill="#065f46" fontSize="11.5" fontWeight="600">
                  r₁ shorter by h cos θ (leads)
                </text>
                <line x1="12" y1="39" x2="34" y2="39" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
                <text x="42" y="43" fill="#92400e" fontSize="11.5" fontWeight="600">
                  r₂ longer by h cos θ (lags)
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Caption */}
      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 text-xs sm:text-sm text-slate-600">
        {modelView === 'physical' ? (
          <span>
            <strong>Physical Setup:</strong> A single z-oriented dipole sits at height <MathWrap><V>h</V></MathWrap> on the +z-axis above an infinite ideal PEC xy-plane (where tangential <MathWrap><Sub base="E" sub="tan" /> = 0</MathWrap> at <MathWrap><V>z</V> = 0</MathWrap>).
          </span>
        ) : rayMode === 'general' ? (
          <span>
            <strong>Exact Geometry:</strong> Image Theory removes the plane and adds an image dipole at <MathWrap><Op>−</Op><V>h</V></MathWrap> with the <strong>same current direction</strong>. Initially, distances <MathWrap><Sub base="r" sub="1" />, <V>r</V>, <Sub base="r" sub="2" /></MathWrap> and polar angles <MathWrap><Sub base="θ" sub="1" italicBase={false} />, <Op>θ</Op>, <Sub base="θ" sub="2" italicBase={false} /></MathWrap> differ.
          </span>
        ) : (
          <span>
            <strong>Far-Field Parallel Rays (<MathWrap><V>r</V> ≫ <V>h</V></MathWrap>):</strong> Rays become parallel (<MathWrap><Sub base="θ" sub="1" italicBase={false} /> ≈ <Sub base="θ" sub="2" italicBase={false} /> ≈ <Op>θ</Op></MathWrap>). Right triangles give <MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>h</V><Op>cos</Op><Op>θ</Op></MathWrap> and <MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>h</V><Op>cos</Op><Op>θ</Op></MathWrap>.
          </span>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// ALWAYS-ACCESSIBLE COMPLETE SOLUTION MODAL
// Ensures the full verified solution is always 1 click away even if the student
// does not click through every interactive step.
// Includes keyboard focus management, Escape-key closing, and focus restoration.
// ============================================================================

const FullSolutionModal = ({ isOpen, onClose }) => {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);

  // Keep latest onClose callback without re-triggering focus setup on re-renders
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    // Save the element that opened the modal so focus can be returned on close
    previousFocusRef.current = document.activeElement;

    // Move keyboard focus into the modal immediately upon opening
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    } else if (modalRef.current) {
      modalRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      // Lightweight Tab focus containment within the modal
      if (event.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstEl = focusableElements[0];
        const lastEl = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === firstEl || document.activeElement === modalRef.current) {
            event.preventDefault();
            lastEl.focus();
          }
        } else if (document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-solution-modal-title"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 focus:outline-none"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-indigo-300" />
            <div>
              <h2 id="full-solution-modal-title" className="font-bold text-base sm:text-lg leading-tight">
                Complete Verified Solution
              </h2>
              <p className="text-xs text-indigo-200">
                COMM701 – Tutorial 8, Problem 2 (Image Theory)
              </p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            aria-label="Close complete solution"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-sm sm:text-base text-slate-700">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800">
            <strong className="text-indigo-900">Problem Statement:</strong> A z-oriented dipole is placed on the z-axis above an infinite conducting plane lying in the xy-plane. Find the total electric field radiated from this configuration at the observation point <MathWrap><V>P</V>(<V>r</V>, <Op>θ</Op>, <Op>φ</Op>)</MathWrap>.
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200 text-xs sm:text-sm text-indigo-950">
            <strong className="block mb-1">Conventions &amp; Assumptions:</strong>
            Uses time-harmonic phasor convention <MathWrap><Exp power={<><Op>+</Op><V>j</V><Op>ω</Op><V>t</V></>} /></MathWrap> (giving outgoing spherical-wave factor <MathWrap><Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /></MathWrap>), where <MathWrap><V>I</V></MathWrap> is the phasor current of the elementary short dipole. In the far field, amplitude distances and observation angles are approximated (<MathWrap><Sub base="r" sub="1" /> ≈ <Sub base="r" sub="2" /> ≈ <V>r</V></MathWrap>, <MathWrap><Sub base="θ" sub="1" italicBase={false} /> ≈ <Sub base="θ" sub="2" italicBase={false} /> ≈ <Op>θ</Op></MathWrap>) while path-dependent phase terms (<MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>, <MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>) are retained.
          </div>

          <div className="space-y-3">
            <p>
              <strong>1. Image Theory Setup:</strong> The dipole is z-oriented and normal (perpendicular) to the infinite conducting xy-plane at height <MathWrap><V>h</V></MathWrap>. Its image at <MathWrap><V>z</V> = −<V>h</V></MathWrap> has the <strong>same current direction</strong>, so the two fields add:
            </p>
            <MathWrap block>
              <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op> <Sub base="E" sub="1θ" /> <Op className="mx-2">+</Op> <Sub base="E" sub="2θ" />
            </MathWrap>

            <p>
              <strong>2. Elementary Dipole Far-Field Expression:</strong>
            </p>
            <MathWrap block>
              <Sub base="E" sub="θ" /> <Op className="mx-2">=</Op> <DipolePrefix /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /> <Op className="ml-1">sin</Op><Op>θ</Op>
            </MathWrap>

            <p>
              <strong>3. Real Dipole &amp; Image Dipole Fields:</strong>
            </p>
            <MathWrap block>
              <Sub base="E" sub="1θ" /> <Op className="mx-2">=</Op> <DipolePrefix rSub="1" /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="1" /></>} /> <Op className="ml-1">sin</Op><Sub base="θ" sub="1" italicBase={false} />
            </MathWrap>
            <MathWrap block>
              <Sub base="E" sub="2θ" /> <Op className="mx-2">=</Op> <DipolePrefix rSub="2" /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="2" /></>} /> <Op className="ml-1">sin</Op><Sub base="θ" sub="2" italicBase={false} />
            </MathWrap>

            <p>
              <strong>4. Far-Field Approximations:</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200 text-center">
                <div className="text-xs font-semibold uppercase text-indigo-700 mb-1">Amplitude &amp; Angle</div>
                <MathWrap>
                  <Sub base="r" sub="1" /> <Op className="mx-1">≈</Op> <Sub base="r" sub="2" /> <Op className="mx-1">≈</Op> <V>r</V>
                </MathWrap>
                <div className="mt-1">
                  <MathWrap>
                    <Sub base="θ" sub="1" italicBase={false} /> <Op className="mx-1">≈</Op> <Sub base="θ" sub="2" italicBase={false} /> <Op className="mx-1">≈</Op> <Op>θ</Op>
                  </MathWrap>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-center">
                <div className="text-xs font-semibold uppercase text-emerald-700 mb-1">Phase (Path Length)</div>
                <MathWrap>
                  <Sub base="r" sub="1" /> <Op className="mx-1">=</Op> <V>r</V> <Op className="mx-1">−</Op> <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>
                </MathWrap>
                <div className="mt-1">
                  <MathWrap>
                    <Sub base="r" sub="2" /> <Op className="mx-1">=</Op> <V>r</V> <Op className="mx-1">+</Op> <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>
                  </MathWrap>
                </div>
              </div>
            </div>

            <p>
              <strong>5. Phase Exponentials:</strong>
            </p>
            <MathWrap block>
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="1" /></>} /> <Op className="mx-2">=</Op>
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
              <Exp power={<><Op>+</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
              <span className="mx-4 text-slate-300">|</span>
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="2" /></>} /> <Op className="mx-2">=</Op>
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
            </MathWrap>

            <p>
              <strong>6. Substitute &amp; Factor Common Terms:</strong>
            </p>
            <MathWrap block>
              <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op> <DipolePrefix /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /> <Op className="mx-1">sin</Op><Op>θ</Op>
              <Op className="ml-1">[</Op>
              <Exp power={<><Op>+</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
              <Op className="mx-1.5">+</Op>
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
              <Op>]</Op>
            </MathWrap>

            <p>
              <strong>7. Apply Euler&apos;s Identity</strong> (<MathWrap><Exp power={<><V>j</V><V>x</V></>} /> + <Exp power={<><Op>−</Op><V>j</V><V>x</V></>} /> = 2<Op className="ml-0.5">cos</Op><V>x</V></MathWrap>):
            </p>
            <MathWrap block className="bg-emerald-50 border-emerald-300 ring-1 ring-emerald-200">
              <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op> <DipolePrefix /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
              <Op className="ml-1.5 font-semibold text-emerald-900">2 sin</Op><Op className="font-semibold text-emerald-900">θ</Op>
              <Op className="ml-1.5 font-semibold text-emerald-900">cos(</Op>
              <V className="font-semibold text-emerald-900">k</V>
              <V className="font-semibold text-emerald-900">h</V>
              <Op className="ml-0.5 font-semibold text-emerald-900">cos</Op>
              <Op className="font-semibold text-emerald-900">θ)</Op>
            </MathWrap>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Back to Interactive Lesson
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 1: PROBLEM UNDERSTANDING
// ============================================================================

const StageProblemUnderstanding = ({ onComplete }) => {
  return (
    <div className="space-y-6">
      {/* Original Problem Statement Card */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-5 sm:p-7 shadow-md">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-500/25 text-indigo-200 border border-indigo-400/30 mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          Tutorial 8 – Problem 2 (Original Statement)
        </div>
        <p className="text-base sm:text-xl font-medium leading-relaxed text-white">
          &ldquo;A z-oriented dipole is placed on the z-axis above an infinite conducting plane lying in the xy-plane. Find the total electric field radiated from this configuration at the observation point{' '}
          <span style={{ fontFamily: 'Georgia, serif' }}>
            <em>P</em>(<em>r</em>, θ, φ)
          </span>
          .&rdquo;
        </p>
      </div>

      {/* Plain English Translation */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          What is this question actually asking? (In plain English)
        </h3>
        <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
          Imagine holding a tiny vertical antenna (pointing straight up along the <strong>z-axis</strong>) above a huge, flat metal sheet lying flat on the floor (the <strong>xy-plane</strong>). When the antenna transmits radio waves, two waves reach a faraway listener at point <MathWrap><V>P</V>(<V>r</V>, <Op>θ</Op>, <Op>φ</Op>)</MathWrap>:
        </p>
        <ul className="mt-3 space-y-2 text-sm sm:text-base text-slate-700">
          <li className="flex items-start gap-2.5">
            <span className="mt-1 w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
            <span>A wave traveling <strong>directly</strong> from the antenna to point <MathWrap><V>P</V></MathWrap>.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="mt-1 w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
            <span>A wave that <strong>bounces (reflects)</strong> off the infinite metal sheet and then reaches point <MathWrap><V>P</V></MathWrap>.</span>
          </li>
        </ul>
        <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed">
          Your job is to find the mathematical formula for the <strong>combined (total) electric field</strong> <MathWrap><Sub base="E" sub="tθ" /></MathWrap> at that faraway point <MathWrap><V>P</V></MathWrap>.
        </p>
      </div>

      {/* Given vs Required Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
          <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-700 mb-3 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
            Given (From Problem &amp; Course Conventions)
          </h4>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span><strong>Antenna type:</strong> Elementary (short) dipole of length <MathWrap><V>L</V></MathWrap> carrying phasor current <MathWrap><V>I</V></MathWrap>.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span><strong>Orientation:</strong> <strong>z-oriented</strong> (pointing along the z-axis, which is <em>normal / perpendicular</em> to the xy-plane).</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span><strong>Position:</strong> On the +z-axis at height <MathWrap><V>h</V></MathWrap> above the xy-plane.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span><strong>Ground plane:</strong> Infinite conducting plane lying in the xy-plane (<MathWrap><V>z</V> = 0</MathWrap>).</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span><strong>Observation point:</strong> Far-field point <MathWrap><V>P</V>(<V>r</V>, <Op>θ</Op>, <Op>φ</Op>)</MathWrap> in the region above the plane.</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-700 mb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
              Required
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Find the expression for the <strong>total radiated electric field</strong> <MathWrap><Sub base="E" sub="tθ" /></MathWrap> at the far-field observation point <MathWrap><V>P</V>(<V>r</V>, <Op>θ</Op>, <Op>φ</Op>)</MathWrap> in terms of:
            </p>
            <div className="flex flex-wrap gap-2">
              {['k (wavenumber)', 'η (intrinsic impedance)', 'I (phasor current)', 'L (dipole length)', 'r (distance)', 'h (height)', 'θ (spherical polar angle)'].map(
                (item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
            Note: Because a z-oriented dipole is symmetric around the z-axis, the final answer does not depend on <MathWrap><Op>φ</Op></MathWrap>.
          </div>
        </div>
      </div>

      {/* Source Authority Transparency Note (Flagging Tutorial 8 Slide 5 typo) */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <strong className="block mb-0.5">Course Reference Note (Tutorial 8 Slides 3 &amp; 5):</strong>
          The problem statement does not explicitly name the dipole&apos;s height, and Slide 5 briefly writes{' '}
          <MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>z</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> and{' '}
          <MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>z</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> before switching back to{' '}
          <MathWrap><V>h</V></MathWrap> in the final exponential <MathWrap><Exp power={<><Op>±</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} /></MathWrap> and <MathWrap><Op>cos</Op>(<V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>)</MathWrap>. Following Slide 3 and the verified solution, we use <MathWrap><V>h</V></MathWrap> consistently for the height above the xy-plane so there is no confusion with the z-axis itself.
        </div>
      </div>

      {/* How to Recognize an Image Theory Problem in an Exam */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3">
          How to Spot an Image Theory Problem in an Exam
        </h3>
        <p className="text-sm text-slate-600 mb-3">
          Whenever you see these <strong>trigger phrases</strong> in a COMM701 quiz or exam, immediately think <strong>Image Theory</strong>:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">Clue #1: The Ground</div>
            <p className="text-sm text-slate-700">
              &ldquo;above an <strong>infinite conducting plane</strong>&rdquo; or &ldquo;near an <strong>infinite ground</strong>&rdquo;
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">Clue #2: A Plane Location</div>
            <p className="text-sm text-slate-700">
              Plane lies in a coordinate plane such as the <strong>xy-plane</strong>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">Clue #3: Dipole Orientation</div>
            <p className="text-sm text-slate-700">
              Antenna orientation is stated explicitly (e.g., <strong>z-oriented</strong> = perpendicular to xy-plane).
            </p>
          </div>
        </div>

        <QuickCheck
          question="In this problem, what is the geometric relationship between the z-oriented dipole and the conducting xy-plane?"
          options={[
            'The dipole is parallel (horizontal) to the xy-plane.',
            'The dipole is normal (perpendicular) to the xy-plane.',
            'The dipole lies flat inside the xy-plane.'
          ]}
          correctIndex={1}
          feedbackCorrect="Exactly! The z-axis stands straight up at 90° to the xy-plane. Therefore, a z-oriented dipole is normal (perpendicular) to the conducting xy-plane."
          feedbackIncorrect={{
            0: 'Not quite. The x-axis and y-axis are parallel to the xy-plane, whereas the z-axis stands straight up perpendicular (normal) to the xy-plane.',
            2: 'Not quite. The problem states the dipole is placed on the z-axis above the xy-plane, standing vertically (perpendicular) to it.'
          }}
          onCorrect={onComplete}
        />
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 2: METHOD SELECTION (WHY IMAGE THEORY & WHY WE ADD)
// ============================================================================

const StageMethodSelection = ({ onComplete }) => {
  const [selectedRule, setSelectedRule] = useState('normal');

  return (
    <div className="space-y-6">
      {/* Why Image Theory? */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          Why Do We Use Image Theory?
        </h3>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
          Calculating electromagnetic reflections directly off an infinite conducting plane is messy. <strong>Image Theory</strong> (Tutorial 8, Slide 3) gives us a clean shortcut:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-xs font-bold uppercase text-slate-500 mb-1">Hard Problem</div>
            <div className="font-semibold text-slate-900">1 Real Dipole + Infinite Conducting Plane</div>
            <p className="text-xs text-slate-600 mt-1">Direct wave + reflected wave off metal</p>
          </div>
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
              Image Theory <ArrowRight className="w-4 h-4" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-center">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">Easy Equivalent Model</div>
            <div className="font-semibold text-indigo-950">2 Dipoles in Free Space (No Plane!)</div>
            <p className="text-xs text-indigo-800 mt-1">Real dipole at <MathWrap>+<V>h</V></MathWrap> + Image dipole at <MathWrap>−<V>h</V></MathWrap></p>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <strong>Important:</strong> This equivalent 2-dipole model satisfies the ideal PEC boundary condition that the <strong>tangential electric field vanishes (<MathWrap><Sub base="E" sub="tan" /> = 0</MathWrap>) at the conducting surface <MathWrap><V>z</V> = 0</MathWrap></strong>, and produces the exact same electric field in the upper half-space (<MathWrap><V>z</V> ≥ 0</MathWrap>), where our observation point <MathWrap><V>P</V></MathWrap> is located.
        </p>
      </div>

      {/* Why Same Direction? Why Add, Not Subtract? */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          The Most Crucial Decision: Add (<MathWrap>+</MathWrap>) or Subtract (<MathWrap>−</MathWrap>)?
        </h3>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
          In Image Theory, the direction of the <strong>image current</strong> depends entirely on whether the antenna is <strong>normal (perpendicular)</strong> or <strong>parallel</strong> to the conducting plane. Compare the two cases from Tutorial 8 Slide 3 below:
        </p>

        {/* Interactive Comparison Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => setSelectedRule('normal')}
            className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
              selectedRule === 'normal'
                ? 'border-emerald-500 bg-emerald-50/70 shadow-xs'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-600 text-white">
                Our Problem (Problem 2)
              </span>
              {selectedRule === 'normal' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
            </div>
            <div className="font-bold text-slate-900 mt-1">Antenna Normal (Perpendicular) to Ground</div>
            <div className="text-xs text-slate-600 mt-1">z-oriented dipole above xy-plane</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRule('parallel')}
            className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
              selectedRule === 'parallel'
                ? 'border-slate-500 bg-slate-100/80 shadow-xs'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-500 text-white">
                For Contrast Only
              </span>
            </div>
            <div className="font-bold text-slate-900 mt-1">Antenna Parallel to Ground</div>
            <div className="text-xs text-slate-600 mt-1">Horizontal dipole above xy-plane</div>
          </button>
        </div>

        {selectedRule === 'normal' ? (
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/60 border border-emerald-200 flex flex-col sm:flex-row gap-5 items-center">
            {/* Simple visual schematic of normal current image */}
            <svg viewBox="0 0 180 180" className="w-36 h-36 shrink-0 bg-white rounded-xl border border-emerald-200 p-2">
              <defs>
                <marker id="upRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
                </marker>
                <marker id="upAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
                </marker>
              </defs>
              {/* Ground plane */}
              <line x1="15" y1="90" x2="165" y2="90" stroke="#16a34a" strokeWidth="3" strokeDasharray="5 3" />
              <text x="122" y="84" fontSize="10" fill="#15803d" fontWeight="700">xy-plane</text>
              {/* Real arrow UP */}
              <line x1="80" y1="68" x2="80" y2="24" stroke="#dc2626" strokeWidth="5" markerEnd="url(#upRed)" />
              <text x="95" y="42" fontSize="11" fill="#b91c1c" fontWeight="700">+ (top)</text>
              <text x="95" y="64" fontSize="11" fill="#b91c1c" fontWeight="700">− (bottom)</text>
              {/* Image arrow UP */}
              <line x1="80" y1="156" x2="80" y2="112" stroke="#d97706" strokeWidth="5" strokeDasharray="4 2" markerEnd="url(#upAmber)" />
              <text x="95" y="126" fontSize="11" fill="#b45309" fontWeight="700">+ (top)</text>
              <text x="95" y="150" fontSize="11" fill="#b45309" fontWeight="700">− (bottom)</text>
            </svg>

            <div className="space-y-2 text-sm sm:text-base text-slate-800">
              <div className="font-bold text-emerald-900 text-base">
                Why does the image point in the SAME direction?
              </div>
              <p className="leading-relaxed">
                By definition, <strong>conventional current</strong> is the direction of net <strong>positive charge transport</strong> (opposite to the drift direction of negatively charged electrons). On a driven vertical dipole with upward (<strong>+z</strong>) conventional current, positive charge is transported upward to accumulate <span className="font-bold text-red-700">+</span> charge at the <strong>top end</strong>, leaving <span className="font-bold text-blue-700">−</span> charge at the <strong>bottom end</strong> (closer to the PEC plane), while electrons move downward.
              </p>
              <p className="leading-relaxed">
                To enforce zero tangential electric field at the infinite PEC plane, each charge mirrors across <MathWrap><V>z</V> = 0</MathWrap> with the <em>opposite sign</em>: the closer <span className="font-bold text-blue-700">−</span> charge reflects as a closer <span className="font-bold text-red-700">+</span> charge (top end of the image), and the farther <span className="font-bold text-red-700">+</span> charge reflects as a farther <span className="font-bold text-blue-700">−</span> charge (bottom end of the image). Because positive charge is likewise building up at the upper end of the image dipole, its conventional current ALSO points <strong>upward (+z)</strong>!
              </p>
              <div className="pt-1 font-semibold text-emerald-900">
                Same current direction ⇒ Fields ADD:{' '}
                <MathWrap className="bg-white px-2 py-0.5 rounded border border-emerald-300">
                  <Sub base="E" sub="tθ" /> = <Sub base="E" sub="1θ" /> + <Sub base="E" sub="2θ" />
                </MathWrap>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-5 rounded-xl bg-slate-100/70 border border-slate-300 flex flex-col sm:flex-row gap-5 items-center">
            <svg viewBox="0 0 180 180" className="w-36 h-36 shrink-0 bg-white rounded-xl border border-slate-200 p-2">
              <defs>
                <marker id="rightRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
                </marker>
                <marker id="leftAmber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
                </marker>
              </defs>
              <line x1="15" y1="90" x2="165" y2="90" stroke="#16a34a" strokeWidth="3" strokeDasharray="5 3" />
              <line x1="50" y1="50" x2="128" y2="50" stroke="#dc2626" strokeWidth="5" markerEnd="url(#rightRed)" />
              <text x="52" y="38" fontSize="11" fill="#b91c1c" fontWeight="700">Real I (+y)</text>
              <line x1="130" y1="130" x2="52" y2="130" stroke="#d97706" strokeWidth="5" strokeDasharray="4 2" markerEnd="url(#leftAmber)" />
              <text x="46" y="152" fontSize="11" fill="#b45309" fontWeight="700">Image I (−y)</text>
            </svg>
            <div className="space-y-2 text-sm text-slate-700">
              <div className="font-bold text-slate-900">Why we do NOT subtract in Problem 2:</div>
              <p className="leading-relaxed">
                Subtraction (<MathWrap><Sub base="E" sub="1θ" /> − <Sub base="E" sub="2θ" /></MathWrap>) ONLY happens when the dipole is <strong>parallel (horizontal)</strong> to the conducting plane, because reflecting the opposite end charges reverses the direction of positive charge transport (and thus reverses the horizontal conventional current).
              </p>
              <p className="text-xs text-slate-500">
                In Problem 2, our dipole is <strong>z-oriented (vertical / normal)</strong>, so always use <strong>addition (+)</strong>!
              </p>
            </div>
          </div>
        )}

        <QuickCheck
          question="Why do we write E_tθ = E_1θ + E_2θ (addition) instead of E_1θ − E_2θ (subtraction) for Problem 2?"
          options={[
            'Because electric fields are always added in every Image Theory problem.',
            'Because the z-oriented dipole is perpendicular (normal) to the xy conducting plane, so its image has the SAME current direction.',
            'Because the observation point P is located below the conducting plane.'
          ]}
          correctIndex={1}
          feedbackCorrect="Spot on! A normal (vertical) dipole produces an image with the same current direction (+z), so the two radiated fields have the same polarity and add together."
          feedbackIncorrect={{
            0: 'Be careful! In Image Theory, fields are subtracted if the antenna is parallel to the ground plane. They are added here specifically because the dipole is perpendicular (normal) to the plane.',
            2: 'Not quite. The observation point P is located in the upper half-space above the conducting plane (z ≥ 0), where the equivalent image-theory model applies and satisfies E_tan = 0 at the PEC surface z = 0.'
          }}
          onCorrect={onComplete}
        />
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 3: INTERACTIVE VISUAL EXPLANATION & GEOMETRY
// ============================================================================

const StageVisualExplanation = ({ onComplete }) => {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          Interactive Geometry Lab: Where Do <MathWrap><Sub base="r" sub="1" /></MathWrap> and <MathWrap><Sub base="r" sub="2" /></MathWrap> Come From?
        </h3>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
          Use the toggles and the spherical polar angle slider below to explore the geometry. Notice how in the <strong>Far-Field Parallel Rays</strong> view, dropping a perpendicular line forms two small right triangles of hypotenuse <MathWrap><V>h</V></MathWrap> and angle <MathWrap><Op>θ</Op></MathWrap> — immediately giving the path shift <MathWrap><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>!
        </p>

        <InteractiveGeometryDiagram defaultMode="farfield" />

        {/* Geometry Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-200">
            <div className="text-xs font-bold uppercase text-red-700 mb-1">Real Dipole (at +h)</div>
            <div className="text-base font-bold text-slate-900 mb-1">
              <MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>
            </div>
            <p className="text-xs text-slate-700">
              Closer to point <MathWrap><V>P</V></MathWrap> in the upper hemisphere (<MathWrap><Op>θ</Op> &lt; 90°</MathWrap>), so its ray is <strong>shorter</strong> by <MathWrap><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold uppercase text-slate-600 mb-1">Reference (Origin O)</div>
            <div className="text-base font-bold text-slate-900 mb-1">
              <MathWrap><V>r</V></MathWrap> and <MathWrap><Op>θ</Op></MathWrap>
            </div>
            <p className="text-xs text-slate-700">
              Distance and spherical polar angle measured from the origin on the xy-plane to <MathWrap><V>P</V>(<V>r</V>, <Op>θ</Op>, <Op>φ</Op>)</MathWrap>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
            <div className="text-xs font-bold uppercase text-amber-800 mb-1">Image Dipole (at −h)</div>
            <div className="text-base font-bold text-slate-900 mb-1">
              <MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>
            </div>
            <p className="text-xs text-slate-700">
              Farther from point <MathWrap><V>P</V></MathWrap>, so its ray must travel an <strong>extra</strong> distance <MathWrap><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>.
            </p>
          </div>
        </div>

        <QuickCheck
          question="Look at the Far-Field Parallel Rays diagram above (for θ < 90°). Which dipole is CLOSER to the observation point P, and what is its distance expression?"
          options={[
            'The real dipole at +h is closer, so r₁ = r − h cos θ.',
            'The real dipole at +h is closer, so r₁ = r + h cos θ.',
            'The image dipole at −h is closer, so r₂ = r − h cos θ.'
          ]}
          correctIndex={0}
          feedbackCorrect="Correct! Because the real dipole is raised up toward P (at +h), its ray r₁ is shorter than r by h cos θ: r₁ = r − h cos θ."
          feedbackIncorrect={{
            1: 'Check the sign! If the real dipole is closer to P, its distance r₁ must be SMALLER than r, so we subtract h cos θ: r₁ = r − h cos θ.',
            2: 'Look at the diagram: the image dipole sits below the plane at −h, so it is farther from P in the upper half-space (r₂ = r + h cos θ).'
          }}
          onCorrect={onComplete}
        />
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 4: STEP-BY-STEP INTERACTIVE DERIVATION (8 MANAGEABLE STEPS)
// ============================================================================

const StageStepByStep = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0); // 0 to 7
  const [showHint, setShowHint] = useState(false);
  const [revealedSteps, setRevealedSteps] = useState({ 0: true });
  const [showMiniDiagram, setShowMiniDiagram] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState(null);

  const totalSteps = 8;

  const goToStep = (idx) => {
    setCurrentStep(idx);
    setShowHint(false);
    if (idx === totalSteps - 1) {
      onComplete();
    }
  };

  const revealCurrent = () => {
    setRevealedSteps((prev) => ({ ...prev, [currentStep]: true }));
    if (currentStep === totalSteps - 1) {
      onComplete();
    }
  };

  const revealAll = () => {
    const all = {};
    for (let i = 0; i < totalSteps; i++) all[i] = true;
    setRevealedSteps(all);
    onComplete();
  };

  const isRevealed = Boolean(revealedSteps[currentStep]);

  const symbolDictionary = [
    { sym: 'j', name: 'Imaginary unit', desc: '√(−1), representing a 90° phase shift in phasor notation.' },
    { sym: 'k', name: 'Wavenumber (phase constant)', desc: 'k = 2π / λ (radians per meter). Converts distance into phase.' },
    { sym: 'η', name: 'Intrinsic impedance', desc: 'Impedance of the surrounding medium (≈ 120π ≈ 377 Ω in free space).' },
    { sym: 'I', name: 'Phasor current', desc: 'Time-harmonic phasor current feeding the elementary short dipole (under the e^(+jωt) convention).' },
    { sym: 'L', name: 'Dipole length', desc: 'Physical length of the short (elementary) dipole.' },
    { sym: 'r', name: 'Radial distance', desc: 'Distance from the origin O to the observation point P(r, θ, φ).' },
    { sym: 'sin θ', name: 'Element radiation pattern', desc: 'A z-oriented dipole radiates zero along the z-axis (θ=0°) and maximum at θ=90° (polar angle θ measured from +z).' }
  ];

  const stepsMeta = [
    {
      title: 'Step 1: Write the Total Field Superposition',
      goal: 'Combine the fields from the real dipole and its image.',
      hint: 'Remember from Stage 2: a z-oriented dipole is perpendicular (normal) to the xy-plane, so its image current points in the SAME direction. Should we add or subtract E_1θ and E_2θ?'
    },
    {
      title: 'Step 2: Recall the Elementary Dipole Far-Field Equation',
      goal: 'Start from the standard far-field equation for one z-oriented dipole.',
      hint: 'In COMM701 Tutorial 8, the far-field electric field of a single elementary z-oriented dipole at the origin has amplitude (j k η I L / 4πr), propagation phase e^(−jkr), and polar angle factor sin θ.'
    },
    {
      title: 'Step 3: Write Separate Expressions for Real (E_1θ) and Image (E_2θ)',
      goal: 'Adapt the dipole formula to the real dipole at +h and the image dipole at −h.',
      hint: 'Each dipole has the exact same k, η, I, and L — only its distance (r₁ or r₂) and polar angle (θ₁ or θ₂) to point P are different.'
    },
    {
      title: 'Step 4: Apply the Far-Field Approximations (Amplitude vs. Phase)',
      goal: 'Understand why we simplify r₁ and r₂ differently in the denominator vs. the exponent.',
      hint: 'At far field (r ≫ h), a tiny difference of h cos θ barely changes 1/r or sin θ, so r₁ ≈ r₂ ≈ r and θ₁ ≈ θ₂ ≈ θ. Inside the phase e^(−jkr), however, k = 2π/λ magnifies h cos θ, so we MUST keep r₁ = r − h cos θ and r₂ = r + h cos θ!'
    },
    {
      title: 'Step 5: Expand the Phase Exponentials Carefully',
      goal: 'Substitute r₁ = r − h cos θ and r₂ = r + h cos θ into e^(−jkr₁) and e^(−jkr₂) without making sign mistakes.',
      hint: 'Watch the double negative! When multiplying −jk by (r − h cos θ), the term (−jk)(−h cos θ) becomes +jkh cos θ. Then split the exponential using e^(a + b) = e^a · e^b.'
    },
    {
      title: 'Step 6: Substitute E_1θ and E_2θ into the Total Field',
      goal: 'Plug both far-field expressions into E_tθ = E_1θ + E_2θ.',
      hint: 'Write out both complete terms side by side first — do not skip straight to factoring yet so you can clearly see what repeats.'
    },
    {
      title: 'Step 7: Factor Out the Common Term',
      goal: 'Pull out every factor that appears identically in both terms.',
      hint: 'Notice that (j k η I L / 4πr) e^(−jkr) sin θ is completely identical in both terms. Pull it in front of square brackets [ ... ].'
    },
    {
      title: "Step 8: Apply Euler's Identity to Reach the Final Answer",
      goal: 'Convert the sum of two complex exponentials into a clean cosine term.',
      hint: 'Use Euler’s cosine identity: e^(jx) + e^(−jx) = 2 cos(x), setting x = k h cos θ.'
    }
  ];

  const meta = stepsMeta[currentStep];

  return (
    <div className="space-y-5">
      {/* Step Progress Dots & Controls */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Derivation Progress: Step {currentStep + 1} of {totalSteps}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMiniDiagram((v) => !v)}
              className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
              {showMiniDiagram ? 'Hide Diagram' : 'Peek Diagram'}
            </button>
            <button
              type="button"
              onClick={revealAll}
              className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 cursor-pointer"
            >
              Reveal All Steps
            </button>
          </div>
        </div>

        {/* Step Pill Bar */}
        <div className="grid grid-cols-8 gap-1.5">
          {stepsMeta.map((s, idx) => {
            const active = idx === currentStep;
            const done = Boolean(revealedSteps[idx]);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => goToStep(idx)}
                className={`h-9 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center border ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : done
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                }`}
                title={s.title}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Diagram Reference */}
      {showMiniDiagram && (
        <div className="animate-fadeIn">
          <InteractiveGeometryDiagram compact={false} defaultMode="farfield" />
        </div>
      )}

      {/* Active Step Card */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <div className="mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">{meta.title}</h3>
          <p className="text-sm text-slate-600 mt-1">{meta.goal}</p>
        </div>

        {/* Hint & Reveal Action Bar */}
        {!isRevealed && (
          <div className="p-5 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-3">
            <p className="text-sm text-slate-700">
              Try thinking through this step yourself first, use a hint if you&apos;re unsure, or reveal the full explanation below.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="px-4 py-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-medium text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
              <button
                type="button"
                onClick={revealCurrent}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
              >
                <Eye className="w-4 h-4" />
                Reveal Step {currentStep + 1}
              </button>
            </div>
            {showHint && (
              <div className="mt-3 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-left text-sm text-amber-950">
                <strong className="font-semibold">Hint:</strong> {meta.hint}
              </div>
            )}
          </div>
        )}

        {/* Revealed Step Content */}
        {isRevealed && (
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {/* STEP 1 */}
            {currentStep === 0 && (
              <>
                <MathWrap block>
                  <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op> <Sub base="E" sub="1θ" /> <Op className="mx-2 text-emerald-700 font-bold">+</Op> <Sub base="E" sub="2θ" />
                </MathWrap>
                <div className="space-y-2">
                  <p>
                    <strong>What we are doing:</strong> Using superposition from Image Theory, we write the total electric field <MathWrap><Sub base="E" sub="tθ" /></MathWrap> as the sum of the real dipole&apos;s field <MathWrap><Sub base="E" sub="1θ" /></MathWrap> and the image dipole&apos;s field <MathWrap><Sub base="E" sub="2θ" /></MathWrap>.
                  </p>
                  <p>
                    <strong>Where each term came from:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li><MathWrap><Sub base="E" sub="1θ" /></MathWrap>: electric field radiated by the <strong>real</strong> z-oriented dipole at <MathWrap><V>z</V> = +<V>h</V></MathWrap>.</li>
                    <li><MathWrap><Sub base="E" sub="2θ" /></MathWrap>: electric field radiated by the <strong>image</strong> z-oriented dipole at <MathWrap><V>z</V> = −<V>h</V></MathWrap>.</li>
                    <li><strong>Plus sign (<Op>+</Op>):</strong> Because the dipole is perpendicular to the conducting xy-plane, the image current points in the <strong>same (+z) direction</strong>.</li>
                  </ul>
                </div>
              </>
            )}

            {/* STEP 2 */}
            {currentStep === 1 && (
              <>
                <MathWrap block>
                  <Sub base="E" sub="θ" /> <Op className="mx-2">=</Op> <DipolePrefix /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /> <Op className="ml-1">sin</Op><Op>θ</Op>
                </MathWrap>
                <p>
                  <strong>What we are doing:</strong> Writing the standard far-field electric field formula for a single elementary z-oriented dipole (from Tutorial 8, Slides 3 &amp; 5).
                </p>

                {/* Mathematical Conventions & Assumptions Clarification */}
                <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs sm:text-sm text-indigo-950 space-y-1.5">
                  <div className="font-bold text-indigo-900 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-indigo-600 shrink-0" />
                    Mathematical Conventions &amp; Assumptions Used
                  </div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      <strong>Phasor time convention:</strong> <MathWrap><Exp power={<><Op>+</Op><V>j</V><Op>ω</Op><V>t</V></>} /></MathWrap> is assumed (and suppressed in phasor form).
                    </li>
                    <li>
                      <strong>Outgoing spherical wave:</strong> Under <MathWrap><Exp power={<><Op>+</Op><V>j</V><Op>ω</Op><V>t</V></>} /></MathWrap>, an outward-propagating spherical wave carries the spatial phase factor <MathWrap><Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /></MathWrap>.
                    </li>
                    <li>
                      <strong>Phasor current <MathWrap><V>I</V></MathWrap>:</strong> <MathWrap><V>I</V></MathWrap> represents the complex phasor current in the elementary short-dipole far-field expression.
                    </li>
                    <li>
                      <strong>Far-field approximation:</strong> Amplitude distances and observation angles are approximated (<MathWrap><Sub base="r" sub="1" /> ≈ <Sub base="r" sub="2" /> ≈ <V>r</V></MathWrap>, <MathWrap><Sub base="θ" sub="1" italicBase={false} /> ≈ <Sub base="θ" sub="2" italicBase={false} /> ≈ <Op>θ</Op></MathWrap>), while path-dependent phase terms are retained in the exponentials.
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
                    Tap any symbol to check what it means:
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {symbolDictionary.map((item) => (
                      <button
                        key={item.sym}
                        type="button"
                        onClick={() => setSelectedSymbol(item)}
                        className={`px-3 py-1.5 rounded-lg border text-sm font-serif font-semibold transition-all cursor-pointer ${
                          selectedSymbol?.sym === item.sym
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-800 border-slate-300 hover:border-indigo-400'
                        }`}
                      >
                        {item.sym}
                      </button>
                    ))}
                  </div>
                  {selectedSymbol ? (
                    <div className="p-3 rounded-lg bg-white border border-indigo-200 text-sm">
                      <strong className="text-indigo-900">
                        {selectedSymbol.sym} — {selectedSymbol.name}:
                      </strong>{' '}
                      {selectedSymbol.desc}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Click a symbol button above to inspect its role in the equation.
                    </p>
                  )}
                </div>
              </>
            )}

            {/* STEP 3 */}
            {currentStep === 2 && (
              <>
                <p>
                  <strong>What we are doing:</strong> Neither dipole sits at the origin — the real dipole is at <MathWrap>+<V>h</V></MathWrap> and the image dipole is at <MathWrap>−<V>h</V></MathWrap>. So we replace <MathWrap>(<V>r</V>, <Op>θ</Op>)</MathWrap> with each dipole&apos;s own distance and polar angle to point <MathWrap><V>P</V></MathWrap>:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-red-50/50 border border-red-200">
                    <div className="text-xs font-bold uppercase text-red-700 mb-1">For the Real Dipole (at +h)</div>
                    <MathWrap block className="my-1 bg-white">
                      <Sub base="E" sub="1θ" /> <Op className="mx-1.5">=</Op> <DipolePrefix rSub="1" />{' '}
                      <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="1" /></>} />{' '}
                      <Op className="ml-1">sin</Op><Sub base="θ" sub="1" italicBase={false} />
                    </MathWrap>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-200">
                    <div className="text-xs font-bold uppercase text-amber-800 mb-1">For the Image Dipole (at −h)</div>
                    <MathWrap block className="my-1 bg-white">
                      <Sub base="E" sub="2θ" /> <Op className="mx-1.5">=</Op> <DipolePrefix rSub="2" />{' '}
                      <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="2" /></>} />{' '}
                      <Op className="ml-1">sin</Op><Sub base="θ" sub="2" italicBase={false} />
                    </MathWrap>
                  </div>
                </div>
                <p className="text-sm">
                  <strong>Why <MathWrap><V>I</V></MathWrap> and <MathWrap><V>L</V></MathWrap> stay identical:</strong> An image dipole always has the exact same length <MathWrap><V>L</V></MathWrap> and phasor current magnitude <MathWrap><V>I</V></MathWrap> as the real dipole.
                </p>
              </>
            )}

            {/* STEP 4 */}
            {currentStep === 3 && (
              <>
                <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 text-sm">
                  <strong className="text-indigo-950 block mb-1">
                    Why do we need TWO different far-field approximations?
                  </strong>
                  Suppose the observation point is very far away (<MathWrap><V>r</V> ≫ <V>h</V></MathWrap>), say <MathWrap><V>r</V> = 1000 m</MathWrap> and <MathWrap><V>h</V> = 0.5 m</MathWrap>:
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                      In the <strong>amplitude denominator</strong> (<MathWrap>1/<V>r</V></MathWrap>), <MathWrap>1/999.5</MathWrap> and <MathWrap>1/1000</MathWrap> differ by only 0.05% — totally negligible! The spherical polar angles <MathWrap><Sub base="θ" sub="1" italicBase={false} />, <Sub base="θ" sub="2" italicBase={false} /></MathWrap> are also essentially equal to <MathWrap><Op>θ</Op></MathWrap>.
                    </li>
                    <li>
                      In the <strong>phase exponent</strong> (<MathWrap><Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /></MathWrap>), that same <MathWrap>0.5 m</MathWrap> difference might equal half a wavelength (<MathWrap>λ/2</MathWrap>), which flips the wave by <strong>180°</strong> (turning constructive interference into total cancellation!). So we <strong>cannot</strong> drop <MathWrap><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> in the phase!
                    </li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-indigo-200">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
                      1. For Amplitude &amp; Angle Terms
                    </div>
                    <MathWrap block className="my-1">
                      <Sub base="r" sub="1" /> <Op className="mx-1.5">≈</Op> <Sub base="r" sub="2" /> <Op className="mx-1.5">≈</Op> <V>r</V>
                    </MathWrap>
                    <MathWrap block className="my-1">
                      <Sub base="θ" sub="1" italicBase={false} /> <Op className="mx-1.5">≈</Op> <Sub base="θ" sub="2" italicBase={false} /> <Op className="mx-1.5">≈</Op> <Op>θ</Op>
                    </MathWrap>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-emerald-200">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                      2. For Phase Terms (Parallel Rays)
                    </div>
                    <MathWrap block className="my-1">
                      <Sub base="r" sub="1" /> <Op className="mx-1.5">=</Op> <V>r</V> <Op className="mx-1.5">−</Op> <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>
                    </MathWrap>
                    <MathWrap block className="my-1">
                      <Sub base="r" sub="2" /> <Op className="mx-1.5">=</Op> <V>r</V> <Op className="mx-1.5">+</Op> <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>
                    </MathWrap>
                  </div>
                </div>

                <QuickCheck
                  badge="Mini-Check (Step 4)"
                  question="In the far field, where is it ALLOWED to replace r₁ and r₂ simply with r?"
                  options={[
                    'In BOTH the denominator (1/r) and the phase exponential e^(−jkr).',
                    'ONLY in the amplitude denominator (1/r), NOT in the phase exponential.',
                    'ONLY in the phase exponential, NOT in the denominator.'
                  ]}
                  correctIndex={1}
                  feedbackCorrect="Exactly! If you set r₁ = r₂ = r inside the phase exponential, you would lose the phase difference completely and get the wrong radiation pattern."
                  feedbackIncorrect={{
                    0: 'Careful! Setting r₁ = r₂ = r inside the phase exponential throws away the path difference h cos θ, which controls constructive/destructive interference.',
                    2: 'It is the exact opposite: the denominator (1/r) is insensitive to small changes, whereas the phase exponential e^(−jkr) is very sensitive to them.'
                  }}
                />
              </>
            )}

            {/* STEP 5 */}
            {currentStep === 4 && (
              <>
                <p>
                  <strong>What we are doing:</strong> Substituting <MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> and <MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> into the two exponentials, then using the exponent law <MathWrap><Exp power={<><V>a</V> + <V>b</V></>} /> = <Exp power={<V>a</V>} /> · <Exp power={<V>b</V>} /></MathWrap>.
                </p>

                {/* Explicit line-by-line algebra for r1 */}
                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                  <div className="text-xs font-bold uppercase text-emerald-800">Real Dipole Phase Term (Watch the double minus!)</div>
                  <MathWrap block className="bg-white my-1">
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="1" /></>} />
                    <Op className="mx-2">=</Op>
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><Op>(</Op><V>r</V><Op> − </Op><V>h</V><Op className="ml-0.5">cos</Op><Op>θ)</Op></>} />
                    <Op className="mx-2">=</Op>
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V><Op className="text-emerald-700 font-bold"> + </Op><V className="text-emerald-700 font-bold">jkh</V><Op className="ml-0.5 text-emerald-700 font-bold">cos</Op><Op className="text-emerald-700 font-bold">θ</Op></>} />
                    <Op className="mx-2">=</Op>
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
                    <Exp power={<><Op className="text-emerald-700 font-bold">+</Op><V className="text-emerald-700 font-bold">jkh</V><Op className="ml-0.5 text-emerald-700 font-bold">cos</Op><Op className="text-emerald-700 font-bold">θ</Op></>} />
                  </MathWrap>
                  <p className="text-xs sm:text-sm text-emerald-950">
                    <strong>Algebra check:</strong> <MathWrap>(−<V>j</V><V>k</V>) × (−<V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>) = <strong className="text-emerald-700">+</strong><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> (minus times minus equals plus!).
                  </p>
                </div>

                {/* Explicit line-by-line algebra for r2 */}
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 space-y-2">
                  <div className="text-xs font-bold uppercase text-amber-800">Image Dipole Phase Term</div>
                  <MathWrap block className="bg-white my-1">
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="2" /></>} />
                    <Op className="mx-2">=</Op>
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><Op>(</Op><V>r</V><Op> + </Op><V>h</V><Op className="ml-0.5">cos</Op><Op>θ)</Op></>} />
                    <Op className="mx-2">=</Op>
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V><Op className="text-amber-700 font-bold"> − </Op><V className="text-amber-700 font-bold">jkh</V><Op className="ml-0.5 text-amber-700 font-bold">cos</Op><Op className="text-amber-700 font-bold">θ</Op></>} />
                    <Op className="mx-2">=</Op>
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
                    <Exp power={<><Op className="text-amber-700 font-bold">−</Op><V className="text-amber-700 font-bold">jkh</V><Op className="ml-0.5 text-amber-700 font-bold">cos</Op><Op className="text-amber-700 font-bold">θ</Op></>} />
                  </MathWrap>
                  <p className="text-xs sm:text-sm text-amber-950">
                    <strong>Algebra check:</strong> <MathWrap>(−<V>j</V><V>k</V>) × (+<V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>) = <strong className="text-amber-800">−</strong><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap> (minus times plus equals minus!).
                  </p>
                </div>

                <QuickCheck
                  badge="Sign Check (Step 5)"
                  question="When r₁ = r − h cos θ is plugged into e^(−jkr₁), what is the sign of the second exponential factor?"
                  options={[
                    'Positive: e^(+jkh cos θ)',
                    'Negative: e^(−jkh cos θ)'
                  ]}
                  correctIndex={0}
                  feedbackCorrect="Nice work! (−jk)(−h cos θ) = +jkh cos θ, so e^(−jkr₁) = e^(−jkr) e^(+jkh cos θ)."
                  feedbackIncorrect="Watch the double negative! Inside −jk(r − h cos θ), the minus sign in front of jk multiplies the minus sign in front of h cos θ to give +jkh cos θ."
                />
              </>
            )}

            {/* STEP 6 */}
            {currentStep === 5 && (
              <>
                <p>
                  <strong>What we are doing:</strong> Substituting our far-field amplitude (<MathWrap><Sub base="r" sub="1" /> ≈ <Sub base="r" sub="2" /> ≈ <V>r</V></MathWrap>, <MathWrap><Sub base="θ" sub="1" italicBase={false} /> ≈ <Sub base="θ" sub="2" italicBase={false} /> ≈ <Op>θ</Op></MathWrap>) and our expanded phase exponentials directly into <MathWrap><Sub base="E" sub="tθ" /> = <Sub base="E" sub="1θ" /> + <Sub base="E" sub="2θ" /></MathWrap>:
                </p>

                <MathWrap block>
                  <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                    <DipolePrefix />
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
                    <Op className="ml-1">sin</Op><Op>θ</Op>
                  </span>
                  <span className="inline-flex items-center px-1 py-0.5 ml-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-900">
                    <Exp power={<><Op>+</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
                  </span>
                  <Op className="mx-2 font-bold">+</Op>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                    <DipolePrefix />
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
                    <Op className="ml-1">sin</Op><Op>θ</Op>
                  </span>
                  <span className="inline-flex items-center px-1 py-0.5 ml-1 rounded bg-amber-50 border border-amber-200 text-amber-900">
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
                  </span>
                </MathWrap>

                <p className="text-sm text-slate-600">
                  Look at the two <span className="px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-900 font-medium">indigo-highlighted blocks</span>: they are 100% identical! That sets us up perfectly for factoring in the next step.
                </p>
              </>
            )}

            {/* STEP 7 */}
            {currentStep === 6 && (
              <>
                <p>
                  <strong>What we are doing:</strong> Factoring out the common expression <MathWrap><DipolePrefix /> <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /> <Op className="ml-1">sin</Op><Op>θ</Op></MathWrap> from both terms (just like factoring <MathWrap><V>A</V><V>B</V> + <V>A</V><V>C</V> = <V>A</V>[<V>B</V> + <V>C</V>]</MathWrap>):
                </p>

                <MathWrap block>
                  <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                    <DipolePrefix />
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />
                    <Op className="ml-1">sin</Op><Op>θ</Op>
                  </span>
                  <Op className="ml-2 font-bold text-slate-800">[</Op>
                  <span className="px-1 rounded bg-emerald-50 text-emerald-900">
                    <Exp power={<><Op>+</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
                  </span>
                  <Op className="mx-1.5 font-bold">+</Op>
                  <span className="px-1 rounded bg-amber-50 text-amber-900">
                    <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
                  </span>
                  <Op className="font-bold text-slate-800">]</Op>
                </MathWrap>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                  <strong>Pause and recognize the pattern inside the brackets:</strong> It has the exact form{' '}
                  <MathWrap><Exp power={<><Op>+</Op><V>j</V><V>x</V></>} /> + <Exp power={<><Op>−</Op><V>j</V><V>x</V></>} /></MathWrap>, where{' '}
                  <MathWrap><V>x</V> = <V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>!
                </div>
              </>
            )}

            {/* STEP 8 */}
            {currentStep === 7 && (
              <>
                <p>
                  <strong>What we are doing:</strong> Replacing the bracketed exponential sum using <strong>Euler&apos;s Identity</strong>:
                </p>

                <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm">
                  <MathWrap className="text-base font-semibold">
                    <Exp power={<><V>j</V><V>x</V></>} /> <Op className="mx-1.5">+</Op> <Exp power={<><Op>−</Op><V>j</V><V>x</V></>} /> <Op className="mx-2">=</Op> <Op>2 cos</Op><V>x</V>
                  </MathWrap>
                  <span className="text-indigo-700">
                    with <MathWrap><V>x</V> = <V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>
                  </span>
                </div>

                <p>Substituting <MathWrap><Exp power={<><Op>+</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} /> + <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} /> = 2<Op className="ml-0.5">cos</Op>(<V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>)</MathWrap> gives our <strong>Final Answer</strong>:</p>

                <MathWrap block className="bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200/70 py-4">
                  <Sub base="E" sub="tθ" /> <Op className="mx-2">=</Op> <DipolePrefix />{' '}
                  <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />{' '}
                  <Op className="ml-1.5 font-bold text-emerald-900">2 sin</Op>
                  <Op className="font-bold text-emerald-900">θ</Op>
                  <Op className="ml-1.5 font-bold text-emerald-900">cos(</Op>
                  <V className="font-bold text-emerald-900">kh</V>
                  <Op className="ml-0.5 font-bold text-emerald-900">cos</Op>
                  <Op className="font-bold text-emerald-900">θ)</Op>
                </MathWrap>

                {/* Quick sanity check connection to Lecture 8 */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-1.5">
                  <div className="font-bold text-slate-900">Sanity Check (Matches Lecture 8 — Pattern Multiplication!):</div>
                  <p className="text-slate-700">
                    Notice how the final answer splits cleanly into two pieces:
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-900">
                      <strong>Single Dipole Field:</strong> <MathWrap><DipolePrefix /><Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /><Op className="ml-1">sin</Op><Op>θ</Op></MathWrap>
                    </span>
                    <span className="font-bold text-slate-500">×</span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900">
                      <strong>2-Element Array Factor:</strong> <MathWrap>2<Op className="ml-0.5">cos</Op>(<V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>)</MathWrap>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 pt-1">
                    Note: Writing <MathWrap>2<Op className="ml-0.5">sin</Op><Op>θ</Op><Op className="ml-0.5">cos</Op>(<V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>)</MathWrap> and <MathWrap><Op>sin</Op><Op>θ</Op> · 2<Op className="ml-0.5">cos</Op>(<V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op>)</MathWrap> (Tutorial 8 Slide 5) are algebraically identical!
                  </p>
                </div>

                <QuickCheck
                  badge="Final Derivation Check"
                  question="Which Euler identity turned [e^(+jkh cos θ) + e^(−jkh cos θ)] into 2 cos(kh cos θ)?"
                  options={[
                    'e^(jx) − e^(−jx) = 2j sin(x)',
                    'e^(jx) + e^(−jx) = 2 cos(x)',
                    'e^(jx) + e^(−jx) = cos(x)'
                  ]}
                  correctIndex={1}
                  feedbackCorrect="Exactly! Adding the two conjugate exponentials produces 2 cos(x) — never forget the factor of 2!"
                  feedbackIncorrect={{
                    0: 'That identity is for SUBTRACTION (which happens for parallel dipoles, not our normal dipole). Here we have a PLUS sign.',
                    2: 'Careful! Remember cos(x) = (e^(jx) + e^(−jx)) / 2, so without dividing by 2, e^(jx) + e^(−jx) = 2 cos(x).'
                  }}
                />
              </>
            )}
          </div>
        )}

        {/* Inner Step Previous / Next Navigation */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentStep === 0}
            onClick={() => goToStep(currentStep - 1)}
            className={`px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 border transition-colors ${
              currentStep === 0
                ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Prev Step
          </button>

          {!isRevealed ? (
            <button
              type="button"
              onClick={revealCurrent}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              Reveal Step
            </button>
          ) : currentStep < totalSteps - 1 ? (
            <button
              type="button"
              onClick={() => goToStep(currentStep + 1)}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              Next Step ({currentStep + 2}/{totalSteps})
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs sm:text-sm font-semibold text-emerald-700 inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
              All 8 Steps Complete!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 5: EXAM PREPARATION (COMPACT SOLUTION, IDENTITIES & MISTAKES)
// ============================================================================

const StageExamPrep = () => {
  const commonMistakes = [
    {
      mistake: 'Subtracting the fields (E_1θ − E_2θ) instead of adding',
      why: 'A z-oriented dipole is NORMAL (perpendicular) to the xy-plane, so its image has the SAME current direction → ALWAYS ADD (+). Subtraction is only for dipoles parallel to the ground plane.'
    },
    {
      mistake: 'Setting r₁ ≈ r₂ ≈ r inside the phase exponential e^(−jkr)',
      why: 'That wipes out the phase difference between the two waves! Use r₁ ≈ r₂ ≈ r ONLY in the 1/r denominator; keep r₁ = r − h cos θ and r₂ = r + h cos θ in the exponentials.'
    },
    {
      mistake: 'Sign error when expanding −jk(r − h cos θ)',
      why: 'Forgetting that minus × minus = plus gives e^(−jkh cos θ) for both terms instead of +jkh cos θ and −jkh cos θ.'
    },
    {
      mistake: 'Forgetting the factor of 2 from Euler’s identity',
      why: 'e^(jx) + e^(−jx) = 2 cos(x), NOT cos(x). Dropping the 2 cuts the total field amplitude in half!'
    },
    {
      mistake: 'Writing 2j sin(kh cos θ) instead of 2 cos(kh cos θ)',
      why: '2j sin(x) comes from e^(jx) − e^(−jx) (subtraction). With addition e^(jx) + e^(−jx), the answer is real 2 cos(x) with NO extra j.'
    },
    {
      mistake: 'Mixing up z and h in the final answer',
      why: 'Tutorial 8 Slide 5 accidentally writes z in r₁ = r − z cos θ and then h in cos(kh cos θ). Write h cleanly from start to finish for the dipole height.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Compact Exam-Ready Solution */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-600" />
            Compact Exam-Ready Solution (Write This on Your Quiz!)
          </h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
            Full-Marks Template
          </span>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-sm sm:text-base">
          <div className="text-xs sm:text-sm text-indigo-900 bg-indigo-50/70 border border-indigo-200 rounded-lg p-3">
            <strong>Assumptions:</strong> Phasor time convention <MathWrap><Exp power={<><Op>+</Op><V>j</V><Op>ω</Op><V>t</V></>} /></MathWrap> (outgoing wave factor <MathWrap><Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /></MathWrap>), phasor current <MathWrap><V>I</V></MathWrap>, and far-field approximation retaining path-dependent phase terms while approximating amplitude distances and observation angles.
          </div>

          <div className="text-slate-700">
            <strong>1. Image Theory (Normal dipole ⇒ same current direction):</strong>
            <MathWrap block className="my-1.5 bg-white">
              <Sub base="E" sub="tθ" /> <Op className="mx-1.5">=</Op> <Sub base="E" sub="1θ" /> <Op className="mx-1.5">+</Op> <Sub base="E" sub="2θ" />
            </MathWrap>
          </div>

          <div className="text-slate-700">
            <strong>2. Real &amp; Image Elementary Dipole Fields:</strong>
            <MathWrap block className="my-1.5 bg-white">
              <Sub base="E" sub="1θ" /> <Op className="mx-1.5">=</Op> <DipolePrefix rSub="1" />{' '}
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="1" /></>} /> <Op className="ml-0.5">sin</Op><Sub base="θ" sub="1" italicBase={false} />
              <span className="mx-3 text-slate-300">,</span>
              <Sub base="E" sub="2θ" /> <Op className="mx-1.5">=</Op> <DipolePrefix rSub="2" />{' '}
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><Sub base="r" sub="2" /></>} /> <Op className="ml-0.5">sin</Op><Sub base="θ" sub="2" italicBase={false} />
            </MathWrap>
          </div>

          <div className="text-slate-700">
            <strong>3. Far-Field Approximations:</strong>
            <div className="my-1.5 p-2.5 bg-white rounded-lg border border-slate-200 text-center space-y-1">
              <div>
                Amplitude/Angle:{' '}
                <MathWrap><Sub base="r" sub="1" /> ≈ <Sub base="r" sub="2" /> ≈ <V>r</V></MathWrap>,{' '}
                <MathWrap><Sub base="θ" sub="1" italicBase={false} /> ≈ <Sub base="θ" sub="2" italicBase={false} /> ≈ <Op>θ</Op></MathWrap>
              </div>
              <div>
                Phase:{' '}
                <MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>,{' '}
                <MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap>
              </div>
            </div>
          </div>

          <div className="text-slate-700">
            <strong>4. Substitute &amp; Factor:</strong>
            <MathWrap block className="my-1.5 bg-white">
              <Sub base="E" sub="tθ" /> <Op className="mx-1.5">=</Op> <DipolePrefix />{' '}
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /> <Op className="mx-1">sin</Op><Op>θ</Op>
              <Op>[</Op>
              <Exp power={<><Op>+</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
              <Op className="mx-1">+</Op>
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></>} />
              <Op>]</Op>
            </MathWrap>
          </div>

          <div className="text-slate-700">
            <strong>5. Apply <MathWrap><Exp power={<><V>j</V><V>x</V></>} /> + <Exp power={<><Op>−</Op><V>j</V><V>x</V></>} /> = 2<Op className="ml-0.5">cos</Op><V>x</V></MathWrap>:</strong>
            <MathWrap block className="my-1.5 bg-emerald-50 border-emerald-400">
              <Sub base="E" sub="tθ" /> <Op className="mx-1.5">=</Op> <DipolePrefix />{' '}
              <Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} />{' '}
              <Op className="ml-1 font-bold text-emerald-900">2 sin</Op><Op className="font-bold text-emerald-900">θ</Op>
              <Op className="ml-1 font-bold text-emerald-900">cos(</Op>
              <V className="font-bold text-emerald-900">kh</V>
              <Op className="ml-0.5 font-bold text-emerald-900">cos</Op>
              <Op className="font-bold text-emerald-900">θ)</Op>
            </MathWrap>
          </div>
        </div>
      </div>

      {/* Key Equations & Identities to Memorize */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-3">
          4 Key Equations to Memorize Before the Quiz
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">1. Single Dipole Far Field</div>
            <MathWrap className="text-base">
              <Sub base="E" sub="θ" /> = <DipolePrefix /><Exp power={<><Op>−</Op><V>j</V><V>k</V><V>r</V></>} /><Op className="ml-1">sin</Op><Op>θ</Op>
            </MathWrap>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">2. Far-Field Path Lengths</div>
            <div className="space-y-1">
              <div><MathWrap><Sub base="r" sub="1" /> = <V>r</V> − <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap></div>
              <div><MathWrap><Sub base="r" sub="2" /> = <V>r</V> + <V>h</V><Op className="ml-0.5">cos</Op><Op>θ</Op></MathWrap></div>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">3. Exponent Split Law</div>
            <MathWrap className="text-base">
              <Exp power={<><V>a</V> + <V>b</V></>} /> = <Exp power={<V>a</V>} /> · <Exp power={<V>b</V>} />
            </MathWrap>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200">
            <div className="text-xs font-bold uppercase text-indigo-700 mb-1">4. Euler&apos;s Cosine Identity</div>
            <MathWrap className="text-base">
              <Exp power={<><V>j</V><V>x</V></>} /> + <Exp power={<><Op>−</Op><V>j</V><V>x</V></>} /> = 2<Op className="ml-0.5">cos</Op><V>x</V>
            </MathWrap>
          </div>
        </div>
      </div>

      {/* Common Mistakes */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-600" />
          Common Mistakes That Cost Marks
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {commonMistakes.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-rose-50/50 border border-rose-200">
              <div className="font-bold text-rose-900 text-sm mb-1 flex items-start gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{item.mistake}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 pl-6 leading-relaxed">{item.why}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// STAGE 6: FINAL READINESS QUIZ (5 EXAM-STYLE QUESTIONS)
// Score submission is disabled until all 5 questions have been answered.
// ============================================================================

const StageFinalQuiz = ({ onNavigateStage }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = [
    {
      id: 1,
      reviewStage: 1,
      reviewLabel: 'Stage 2: Method Selection',
      prompt:
        'A z-oriented dipole is placed on the z-axis at height h above an infinite conducting xy-plane. Using Image Theory, where is the image dipole placed and what is its current direction?',
      options: [
        'At z = −h, with the OPPOSITE current direction (−z), so E_tθ = E_1θ − E_2θ.',
        'At z = −h, with the SAME current direction (+z), so E_tθ = E_1θ + E_2θ.',
        'At z = +h, with the SAME current direction (+z), so E_tθ = 2 E_1θ.',
        'At z = 0 on the xy-plane, with zero current.'
      ],
      correct: 1,
      explanation:
        'A z-oriented dipole is perpendicular (normal) to the conducting xy-plane. Image Theory places an identical dipole symmetrically below the plane at z = −h with the SAME current direction, so the fields add: E_tθ = E_1θ + E_2θ.'
    },
    {
      id: 2,
      reviewStage: 3,
      reviewLabel: 'Stage 4: Step 4 (Far-Field)',
      prompt:
        'Which pair of far-field approximations is mathematically valid for Tutorial 8 – Problem 2?',
      options: [
        'Amplitude: r₁ = r − h cos θ, r₂ = r + h cos θ; Phase: r₁ ≈ r₂ ≈ r',
        'Amplitude & Phase both use r₁ ≈ r₂ ≈ r and θ₁ ≈ θ₂ ≈ θ',
        'Amplitude: r₁ ≈ r₂ ≈ r and θ₁ ≈ θ₂ ≈ θ; Phase: r₁ = r − h cos θ and r₂ = r + h cos θ',
        'Amplitude: r₁ ≈ r₂ ≈ h; Phase: θ₁ = θ − h cos r'
      ],
      correct: 2,
      explanation:
        'In the far field (r ≫ h), small distance shifts barely affect the 1/r amplitude or sin θ angle (so r₁ ≈ r₂ ≈ r and θ₁ ≈ θ₂ ≈ θ), but they strongly affect phase e^(−jkr), where we keep r₁ = r − h cos θ and r₂ = r + h cos θ.'
    },
    {
      id: 3,
      reviewStage: 3,
      reviewLabel: 'Stage 4: Step 5 (Exponentials)',
      prompt:
        'Using r₁ = r − h cos θ and r₂ = r + h cos θ, what are the correct expanded phase exponentials e^(−jkr₁) and e^(−jkr₂)?',
      options: [
        'e^(−jkr₁) = e^(−jkr) e^(−jkh cos θ)  and  e^(−jkr₂) = e^(−jkr) e^(+jkh cos θ)',
        'e^(−jkr₁) = e^(−jkr) e^(+jkh cos θ)  and  e^(−jkr₂) = e^(−jkr) e^(−jkh cos θ)',
        'e^(−jkr₁) = e^(+jkr) e^(+jkh cos θ)  and  e^(−jkr₂) = e^(+jkr) e^(−jkh cos θ)',
        'e^(−jkr₁) = e^(−jkr) + e^(+jkh cos θ)  and  e^(−jkr₂) = e^(−jkr) + e^(−jkh cos θ)'
      ],
      correct: 1,
      explanation:
        'Because −jk(r − h cos θ) = −jkr + jkh cos θ, we get e^(−jkr₁) = e^(−jkr) e^(+jkh cos θ). Likewise, −jk(r + h cos θ) = −jkr − jkh cos θ gives e^(−jkr₂) = e^(−jkr) e^(−jkh cos θ).'
    },
    {
      id: 4,
      reviewStage: 3,
      reviewLabel: 'Stage 4: Step 8 (Euler Identity)',
      prompt:
        'After factoring out the common terms, we obtain the bracketed factor [e^(+jkh cos θ) + e^(−jkh cos θ)]. What does this simplify to?',
      options: [
        'cos(kh cos θ)',
        '2j sin(kh cos θ)',
        '2 cos(kh cos θ)',
        '2 sin(kh cos θ)'
      ],
      correct: 2,
      explanation:
        'Using Euler’s identity e^(jx) + e^(−jx) = 2 cos(x) with x = kh cos θ gives 2 cos(kh cos θ). Remember both the cosine (from the plus sign) and the factor of 2!'
    },
    {
      id: 5,
      reviewStage: 4,
      reviewLabel: 'Stage 5: Exam Prep Sheet',
      prompt:
        'What is the complete final expression for the total radiated electric field E_tθ at P(r, θ, φ)?',
      options: [
        'E_tθ = (j k η I L / 4πr) e^(−jkr) · 2 sin θ cos(kh cos θ)',
        'E_tθ = (j k η I L / 4πr) e^(−jkr) · j2 sin θ sin(kh cos θ)',
        'E_tθ = (j k η I L / 4πr) e^(−jkr) · sin θ cos(kh cos θ)',
        'E_tθ = (j k η I L / 4πr) e^(+jkr) · 2 cos θ cos(kh sin θ)'
      ],
      correct: 0,
      explanation:
        'Combining the single-dipole field (j k η I L / 4πr) e^(−jkr) sin θ with the Image Theory factor 2 cos(kh cos θ) yields the exact verified solution: E_tθ = (j k η I L / 4πr) e^(−jkr) 2 sin θ cos(kh cos θ).'
    }
  ];

  const answeredCount = Object.keys(answers).length;
  const remainingCount = questions.length - answeredCount;
  const allAnswered = answeredCount === questions.length;
  const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);

  const handleSelect = (qId, optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = () => {
    if (allAnswered) {
      setSubmitted(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-indigo-600" />
              Final Quiz Readiness Check
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Answer all 5 questions to verify you can reproduce Tutorial 8 – Problem 2 from memory on your quiz.
            </p>
          </div>
          <div className="text-sm font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">
            Answered: {answeredCount} / {questions.length}
          </div>
        </div>
      </div>

      {/* Question Cards */}
      {questions.map((q, qIdx) => {
        const chosen = answers[q.id];
        const showFeedback = chosen !== undefined;
        const isRight = chosen === q.correct;

        return (
          <div key={q.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
            <div className="flex items-start gap-3 mb-3">
              <span className="shrink-0 w-7 h-7 rounded-full bg-indigo-100 text-indigo-800 font-bold text-sm flex items-center justify-center">
                {qIdx + 1}
              </span>
              <p className="font-semibold text-slate-900 text-sm sm:text-base leading-relaxed">
                {q.prompt}
              </p>
            </div>

            <div className="space-y-2 pl-0 sm:pl-10">
              {q.options.map((opt, oIdx) => {
                let style =
                  'bg-slate-50/70 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';
                if (showFeedback) {
                  if (oIdx === q.correct) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500';
                  } else if (oIdx === chosen) {
                    style = 'bg-rose-50 border-rose-400 text-rose-950 ring-1 ring-rose-400';
                  } else {
                    style = 'bg-white border-slate-200 text-slate-500';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleSelect(q.id, oIdx)}
                    disabled={submitted}
                    aria-pressed={chosen === oIdx}
                    className={`w-full text-left p-3 rounded-xl border text-sm transition-all flex items-start gap-3 ${submitted ? 'cursor-not-allowed opacity-90' : 'cursor-pointer'} ${style}`}
                  >
                    <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs font-bold">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="flex-1 font-medium">{opt}</span>
                    {showFeedback && oIdx === q.correct && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {showFeedback && oIdx === chosen && oIdx !== q.correct && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}

              {showFeedback && (
                <div
                  className={`mt-3 p-3.5 rounded-xl border text-sm ${
                    isRight
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                  }`}
                >
                  <div className="font-bold mb-1">
                    {isRight ? 'Correct!' : 'Incorrect — Review the Explanation:'}
                  </div>
                  <p className="leading-relaxed">{q.explanation}</p>
                  {!isRight && (
                    <button
                      type="button"
                      onClick={() => onNavigateStage(q.reviewStage)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
                    >
                      Jump back to review {q.reviewLabel} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Quiz Summary Footer */}
      <div className="rounded-2xl bg-indigo-950 text-white p-5 sm:p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Quiz Score Summary
          </div>
          {submitted && allAnswered ? (
            <>
              <div className="text-2xl font-bold mt-1">
                {score} / {questions.length} Correct
              </div>
              <p className="text-sm text-indigo-200 mt-1">
                {score === 5
                  ? 'Excellent! You have mastered Tutorial 8 – Problem 2 and are ready to write it cleanly on the quiz.'
                  : score >= 3
                  ? 'Good progress! Review the questions you missed using the links above, then retake the quiz once more.'
                  : 'Take 10 minutes to walk through Stage 4 (Step-by-Step Derivation) and the Exam Prep sheet, then try again.'}
              </p>
            </>
          ) : allAnswered ? (
            <p className="text-sm text-indigo-100 mt-1">
              All {questions.length} questions answered! Select <strong>Submit &amp; Check Score</strong> to view your final result.
            </p>
          ) : (
            <p className="text-sm text-indigo-200 mt-1">
              Answer {remainingCount} more {remainingCount === 1 ? 'question' : 'questions'} to enable score submission ({answeredCount} of {questions.length} answered).
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!submitted && (
            <button
              type="button"
              disabled={!allAnswered}
              aria-disabled={!allAnswered}
              onClick={handleSubmit}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                allAnswered
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer'
                  : 'bg-white/10 text-indigo-300/70 border border-white/15 cursor-not-allowed'
              }`}
            >
              {allAnswered ? 'Submit & Check Score' : `Answer ${remainingCount} More`}
            </button>
          )}
          <button
            type="button"
            onClick={resetQuiz}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION SHELL
// ============================================================================

export default function App() {
  const [activeStage, setActiveStage] = useState(0);
  const [visitedStages, setVisitedStages] = useState({ 0: true });
  const [completedStages, setCompletedStages] = useState({});
  const [solutionModalOpen, setSolutionModalOpen] = useState(false);

  const stages = [
    { id: 0, short: '1. Understand', title: 'Problem Understanding', icon: BookOpen },
    { id: 1, short: '2. Method', title: 'Method Selection', icon: Layers },
    { id: 2, short: '3. Diagram', title: 'Visual Geometry', icon: Compass },
    { id: 3, short: '4. Derive', title: 'Step-by-Step Solution', icon: ListOrdered },
    { id: 4, short: '5. Exam Prep', title: 'Exam Prep Sheet', icon: FileCheck2 },
    { id: 5, short: '6. Quiz', title: 'Final Quiz', icon: GraduationCap }
  ];

  const navigateTo = (idx) => {
    setActiveStage(idx);
    setVisitedStages((prev) => ({ ...prev, [idx]: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markComplete = (idx) => {
    setCompletedStages((prev) => ({ ...prev, [idx]: true }));
  };

  const visitedCount = Object.keys(visitedStages).length;
  const progressPercent = Math.round((visitedCount / stages.length) * 100);

  const renderStage = () => {
    switch (activeStage) {
      case 0:
        return <StageProblemUnderstanding onComplete={() => markComplete(0)} />;
      case 1:
        return <StageMethodSelection onComplete={() => markComplete(1)} />;
      case 2:
        return <StageVisualExplanation onComplete={() => markComplete(2)} />;
      case 3:
        return <StageStepByStep onComplete={() => markComplete(3)} />;
      case 4:
        return <StageExamPrep />;
      case 5:
        return <StageFinalQuiz onNavigateStage={navigateTo} />;
      default:
        return <StageProblemUnderstanding onComplete={() => markComplete(0)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 shadow-2xs">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-indigo-600 text-white text-xs font-bold tracking-wide">
                COMM701
              </span>
              <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Tutorial 8 – Problem 2: Image Theory Tutor
              </h1>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="w-28 sm:w-44 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-medium text-slate-500">
                {visitedCount}/{stages.length} modules explored
              </span>
            </div>
          </div>

          {/* Always-Accessible Complete Solution Button */}
          <button
            type="button"
            onClick={() => setSolutionModalOpen(true)}
            className="shrink-0 px-3 sm:px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <FileText className="w-4 h-4 text-indigo-300" />
            <span>Full Solution</span>
          </button>
        </div>

        {/* Horizontal Stage Stepper */}
        <div className="max-w-5xl mx-auto px-4 pb-2.5 overflow-x-auto">
          <nav className="flex items-center gap-1.5 min-w-max" aria-label="Learning stages">
            {stages.map((st) => {
              const Icon = st.icon;
              const isActive = activeStage === st.id;
              const isDone = Boolean(completedStages[st.id]);

              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => navigateTo(st.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-300 font-semibold shadow-2xs'
                      : isDone
                      ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-50'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{st.short}</span>
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8">
        {/* Stage Title Banner */}
        <div className="mb-5 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Module {activeStage + 1} of {stages.length}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {stages[activeStage].title}
            </h2>
          </div>
        </div>

        {/* Active Stage Body */}
        {renderStage()}

        {/* Bottom Module Previous / Next Navigation */}
        <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeStage === 0}
            onClick={() => navigateTo(activeStage - 1)}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 border transition-colors ${
              activeStage === 0
                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            {activeStage > 0 ? stages[activeStage - 1].short : 'Previous'}
          </button>

          {activeStage < stages.length - 1 ? (
            <button
              type="button"
              onClick={() => navigateTo(activeStage + 1)}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
            >
              Next: {stages[activeStage + 1].short}
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSolutionModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
            >
              <FileText className="w-4 h-4" />
              View Complete Solution
            </button>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 px-4 border-t border-slate-200 bg-white text-center text-xs text-slate-500">
        COMM701 Interactive Problem-Solving Pilot • Scope: Tutorial 8 – Problem 2 (Image Theory)
      </footer>

      {/* Always-Accessible Complete Solution Modal */}
      <FullSolutionModal
        isOpen={solutionModalOpen}
        onClose={() => setSolutionModalOpen(false)}
      />
    </div>
  );
}