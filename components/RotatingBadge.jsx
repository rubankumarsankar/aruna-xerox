"use client";

export default function RotatingBadge({ text = "TRUSTED • FAST SERVICE • QUALITY PRINTS • " }) {
  return (
    <div className="rotating-badge">
      <svg viewBox="0 0 200 200">
        <path id="curve" fill="transparent" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
        <text>
          <textPath href="#curve" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
