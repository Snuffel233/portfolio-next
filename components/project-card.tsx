"use client";

import { Project } from "@/interfaces/project";
import Image from "next/image";
import { useMemo } from "react";
import Prism from "./background/Prism";
import PrismaticBurst from "./background/PrismaticBurst";
import { Briefcase, Calendar, UserCircle, Target, Trophy, CheckCircle2 } from "lucide-react";
import { getLocalizedString } from "@/lib/i18n-utils";

type ProjectCardProps = Project & {
  index: number;
  locale: string;
};

export default function ProjectCard({
  id,
  name,
  description,
  image,
  period,
  role,
  responsibilities,
  achievements,
  index,
  locale,
  variant = "sticky",
  rotation = 0,
}: ProjectCardProps & { variant?: "sticky" | "newspaper"; rotation?: number }) {
  const isNewspaper = variant === "newspaper";
  const lang = locale as 'en' | 'zh';

  return (
    <div
      className={`relative group break-inside-avoid mb-8 transition-transform duration-300 hover:z-10 hover:scale-105 ${isNewspaper
          ? "bg-[#fdf6e3] text-slate-900 font-serif shadow-md"
          : "bg-yellow-100 text-slate-800 font-sans shadow-lg aspect-square flex flex-col"
        }`}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Pin */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
        {/* Realistic Pin Head */}
        <div
          id={`pin-${id}`}
          className="relative w-4 h-4 rounded-full shadow-sm z-10"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #ff6b6b, #dc2626)',
            boxShadow: 'inset -1px -1px 2px rgba(0,0,0,0.3), 1px 1px 2px rgba(0,0,0,0.3)'
          }}
        >
          {/* Highlight */}
          <div className="absolute top-1 left-1 w-1.5 h-1.5 bg-white rounded-full opacity-40 blur-[0.5px]"></div>
        </div>
        {/* Pin shadow on paper */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-black/30 rounded-full blur-[2px] -z-10 transform skew-x-12"></div>
      </div>

      <div className={`p-4 ${isNewspaper ? "border-b-2 border-double border-slate-800 pb-2 mb-2" : ""}`}>
        {isNewspaper && (
          <div className="text-center border-b border-slate-800 mb-2 pb-1">
            <span className="uppercase text-[10px] tracking-widest text-slate-500">The Daily Project</span>
          </div>
        )}
        <h3 className={`font-bold ${isNewspaper ? "text-2xl text-center leading-tight" : "text-xl font-handwriting"}`}>
          {getLocalizedString(name, lang)}
        </h3>
        {isNewspaper && (
          <div className="flex justify-between text-[10px] text-slate-500 border-b border-slate-800 mt-1 pb-1">
            <span>{period}</span>
            <span>Vol. {index + 1}</span>
          </div>
        )}
      </div>

      <div className={`px-4 pb-4 ${!isNewspaper ? "flex-1 overflow-y-auto" : ""}`}>
        {image && isNewspaper && (
          <div className="relative w-full h-40 mb-4 grayscale contrast-125 sepia-[.3]">
            <Image
              src={image}
              alt={getLocalizedString(name, lang)}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className={`${isNewspaper ? "columns-2 gap-4 text-justify text-xs leading-snug" : "text-sm"}`}>
          <p className="mb-2 font-semibold">{getLocalizedString(role, lang)}</p>
          <p className="mb-4 opacity-90">{getLocalizedString(description, lang)}</p>

          <div className="space-y-2">
            <div>
              <h4 className="font-bold text-xs uppercase opacity-70 mb-1">Responsibilities</h4>
              <ul className="list-disc list-inside space-y-0.5">
                {(Array.isArray(responsibilities) ? responsibilities : responsibilities[lang]).slice(0, 3).map((r, i) => (
                  <li key={i} className="text-[10px]">{r}</li>
                ))}
              </ul>
            </div>

            {!isNewspaper && (
              <div>
                <h4 className="font-bold text-xs uppercase opacity-70 mb-1">Achievements</h4>
                <ul className="list-disc list-inside space-y-0.5">
                  {(Array.isArray(achievements) ? achievements : achievements[lang]).slice(0, 2).map((a, i) => (
                    <li key={i} className="text-[10px]">{a}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
