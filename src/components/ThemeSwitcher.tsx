"use client";

import { useState } from "react";
import { Check, ChevronDown, Moon, Palette, Sun } from "lucide-react";
import { ThemeName, useKarigarTheme } from "@/components/ThemeProvider";

const palettes: { id: ThemeName; label: string; dotClass: string }[] = [
  { id: "verdant", label: "Verdant", dotClass: "bg-[#28735b]" },
  { id: "indigo", label: "Indigo", dotClass: "bg-[#5b5bc7]" },
  { id: "sunset", label: "Saffron", dotClass: "bg-[#c75c36]" },
  { id: "rose", label: "Rose", dotClass: "bg-[#b14871]" },
  { id: "ocean", label: "Ocean", dotClass: "bg-[#287f91]" },
  { id: "marigold", label: "Marigold", dotClass: "bg-[#aa761b]" },
  { id: "terracotta", label: "Terracotta", dotClass: "bg-[#a84f3b]" },
];

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme, mode, toggleMode } = useKarigarTheme();
  return (
    <div className="theme-picker-wrap">
      <button className="theme-trigger mode-trigger" aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`} title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`} onClick={toggleMode}>
        {mode === "dark" ? <Sun size={16}/> : <Moon size={16}/>}
      </button>
      <button className="theme-trigger palette-trigger" aria-expanded={open} aria-label="Choose a color palette" onClick={() => setOpen(!open)}>
        <Palette size={16}/><span className={`theme-current-dot ${palettes.find(p => p.id === theme)?.dotClass || palettes[0].dotClass}`}/><ChevronDown size={14}/>
      </button>
      {open && <div className="theme-menu">{palettes.map(palette => <button key={palette.id} onClick={() => {setTheme(palette.id);setOpen(false)}}><span className={`palette-dot ${palette.dotClass}`}/>{palette.label}{theme===palette.id&&<Check size={14}/>}</button>)}</div>}
    </div>
  );
}
