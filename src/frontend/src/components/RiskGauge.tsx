import { useEffect, useState } from "react";
import type { RiskLevel } from "../types";

interface RiskGaugeProps {
  score: number;
  level: RiskLevel;
  size?: number;
}

function getGaugeColor(level: RiskLevel): string {
  switch (level) {
    case "Low":
      return "oklch(0.62 0.18 155)";
    case "Moderate":
      return "oklch(0.72 0.16 75)";
    case "High":
      return "oklch(0.65 0.2 45)";
    case "Critical":
      return "oklch(0.55 0.23 27)";
  }
}

function getLevelBgClass(level: RiskLevel): string {
  switch (level) {
    case "Low":
      return "bg-risk-low-bg text-risk-low-text";
    case "Moderate":
      return "bg-risk-moderate-bg text-risk-moderate-text";
    case "High":
      return "bg-risk-high-bg text-risk-high-text";
    case "Critical":
      return "bg-risk-critical-bg text-risk-critical-text";
  }
}

export function RiskGauge({ score, level, size = 220 }: RiskGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - (1 - progress) ** 3;
      setAnimatedScore(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [score]);

  const cx = size / 2;
  const cy = size / 2;
  const radius = (size - 40) / 2;
  const strokeWidth = 18;

  // Arc spans 240 degrees (from 150° to 390°)
  const startAngle = 150;
  const totalAngle = 240;

  const circumference = 2 * Math.PI * radius;
  const arcLength = (totalAngle / 360) * circumference;
  const fillLength = (animatedScore / 100) * arcLength;

  // Convert degrees to radians
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  // Calculate start and end points for the background arc
  const startX = cx + radius * Math.cos(toRad(startAngle));
  const startY = cy + radius * Math.sin(toRad(startAngle));
  const endAngle = startAngle + totalAngle;
  const endX = cx + radius * Math.cos(toRad(endAngle));
  const endY = cy + radius * Math.sin(toRad(endAngle));

  // Arc path
  const largeArc = totalAngle > 180 ? 1 : 0;
  const arcPath = `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY}`;

  const gaugeColor = getGaugeColor(level);
  const levelBg = getLevelBgClass(level);

  // Ticks
  const ticks = [0, 25, 50, 75, 100];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="overflow-visible"
          aria-label={`Risk gauge showing score ${score}`}
          role="img"
        >
          {/* Background track */}
          <path
            d={arcPath}
            fill="none"
            stroke="oklch(0.92 0.02 175)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Colored fill arc */}
          <path
            d={arcPath}
            fill="none"
            stroke={gaugeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${arcLength}`}
            strokeDashoffset={arcLength - fillLength}
            style={{
              transition: "stroke-dashoffset 0.05s linear",
              filter: `drop-shadow(0 0 6px ${gaugeColor}40)`,
            }}
          />

          {/* Tick marks */}
          {ticks.map((tick) => {
            const tickAngle = startAngle + (tick / 100) * totalAngle;
            const innerR = radius - strokeWidth / 2 - 4;
            const outerR = radius + strokeWidth / 2 + 2;
            const tx1 = cx + innerR * Math.cos(toRad(tickAngle));
            const ty1 = cy + innerR * Math.sin(toRad(tickAngle));
            const tx2 = cx + outerR * Math.cos(toRad(tickAngle));
            const ty2 = cy + outerR * Math.sin(toRad(tickAngle));
            return (
              <line
                key={tick}
                x1={tx1}
                y1={ty1}
                x2={tx2}
                y2={ty2}
                stroke="oklch(0.72 0.03 175)"
                strokeWidth={1.5}
              />
            );
          })}

          {/* Score text */}
          <text
            x={cx}
            y={cy - 8}
            textAnchor="middle"
            className="font-display"
            style={{
              fontFamily: "Bricolage Grotesque, system-ui, sans-serif",
              fontWeight: 800,
              fontSize: size * 0.22,
              fill: gaugeColor,
            }}
          >
            {animatedScore}
          </text>
          <text
            x={cx}
            y={cy + 18}
            textAnchor="middle"
            style={{
              fontFamily: "Outfit, system-ui, sans-serif",
              fontWeight: 500,
              fontSize: size * 0.065,
              fill: "oklch(0.52 0.03 200)",
            }}
          >
            out of 100
          </text>

          {/* Min/Max labels */}
          <text
            x={startX - 6}
            y={startY + 18}
            textAnchor="middle"
            style={{
              fontFamily: "Outfit, system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 11,
              fill: "oklch(0.62 0.18 155)",
            }}
          >
            0
          </text>
          <text
            x={endX + 6}
            y={endY + 18}
            textAnchor="middle"
            style={{
              fontFamily: "Outfit, system-ui, sans-serif",
              fontWeight: 600,
              fontSize: 11,
              fill: "oklch(0.55 0.23 27)",
            }}
          >
            100
          </text>
        </svg>
      </div>

      {/* Risk level badge below gauge */}
      <div
        className={`mt-2 px-6 py-2 rounded-full text-lg font-bold border-2 ${levelBg}`}
        style={{
          borderColor: gaugeColor,
        }}
      >
        {level}
      </div>
    </div>
  );
}
