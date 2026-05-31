"use client";

import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, ResponsiveContainer, Tooltip,
} from "recharts";

interface RadarData { subject: string; score: number; }

interface Props {
  data:    RadarData[];
  title?:  string;
}

export function ProjectRadarChart({ data, title }: Props) {
  return (
    <div className="rounded-2xl p-5 card-bg">
      {title && (
        <h3 className="font-display font-bold text-white text-base mb-3">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" gridType="polygon" />
          <PolarAngleAxis dataKey="subject"
            tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11, fontFamily: "DM Sans" }} />
          <PolarRadiusAxis angle={90} domain={[0,100]}
            tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9 }} tickCount={4} />
          <Radar name="Score" dataKey="score"
            stroke="#F5A623" fill="#F5A623" fillOpacity={0.18} strokeWidth={2} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0F1E33",
              border: "1px solid rgba(245,166,35,0.3)",
              borderRadius: "8px",
              color: "#fff",
              fontFamily: "DM Sans",
              fontSize: "12px",
            }}
            formatter={(value: number) => [`${value}/100`, "Score"]}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
