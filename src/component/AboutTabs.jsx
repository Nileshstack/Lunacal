"use client";
import React, { useState, useEffect } from "react";
import { HelpCircle, LayoutGrid, MoveVertical } from "lucide-react";

const TABS = [
  { key: "about", label: "About Me" },
  { key: "exp", label: "Experiences" },
  { key: "rec", label: "Recommended" },
];

const CONTENT = {
  about: `Hello! I'm Nilesh Srivastava, a passionate MERN stack developer with a strong focus on creating clean, responsive, and high-performance web applications. I’ve been learning and building exciting projects for the past few years, constantly exploring new technologies and frameworks.`,
  exp: `I was born and raised in India and have been deeply passionate about technology and web development since my school days. Over time, I’ve gained hands-on experience in frontend and backend development using the MERN stack — building projects like Coinbazaar, MuseDay, and PennyPilot.`,
  rec: `Highly appreciated by peers for consistency, creativity, and attention to detail. Known for writing clean, maintainable code and delivering projects with a strong focus on performance and UI/UX precision. Always eager to learn, collaborate, and take on new technical challenges.`,
};

export default function AboutTabs() {
  const [active, setActive] = useState("about");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(false);
    const timeout = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timeout);
  }, [active]);

  return (
    <div className="glass-card p-7 md:p-8 w-full relative">
      <div className="absolute left-1 top-3 flex flex-col gap-25 text-[var(--text-secondary)]">
        <HelpCircle size={18} className="opacity-70" />
        <LayoutGrid size={18} className="opacity-70" />
      </div>

      <div className="absolute right-1 text-[var(--text-secondary)]">
        <MoveVertical
          size={24}
          className="text-gray-600 flex items-center justify-center opacity-70 gap-50 group-hover:opacity-100"
        />
      </div>

      <div className="flex items-start justify-between">
        <div className="flex space-x-4 ml-8" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={active === tab.key}
              onClick={() => setActive(tab.key)}
              className={`tab-pill ${active === tab.key ? "active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 h-[180px] md:h-[220px] overflow-y-auto pr-3 text-sm leading-relaxed custom-scrollbar">
        <div
          className={`transition-all duration-300 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="whitespace-pre-line text-[var(--text-primary)]">
            {CONTENT[active]}
          </p>
          <p className="mt-4 text-[var(--text-secondary)]">
            I enjoy mentoring, collaboration, and building features that drive
            retention and satisfaction.
          </p>
        </div>
      </div>
    </div>
  );
}
