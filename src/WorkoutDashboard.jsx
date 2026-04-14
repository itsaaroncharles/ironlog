import { useState, useEffect } from "react";

const WEIGHTS = [2.5, 3.5, 4.5, 5.5, 6.5, 8, 9, 10, 11.5, 13.5, 16, 18, 20.5, 22.5, 24];

const YOUTUBE_SEARCH = {
  "Floor Press": "dumbbell floor press how to",
  "Crush Grip Floor Press": "crush grip dumbbell floor press",
  "Floor Flyes": "dumbbell floor flyes chest",
  "Overhead Tricep Extension": "dumbbell overhead tricep extension",
  "Tricep Kickback": "dumbbell tricep kickback form",
  "Seated DB Shoulder Press": "seated dumbbell shoulder press",
  "Standing Lateral Raise": "dumbbell lateral raise proper form",
  "DB Front Raise": "dumbbell front raise",
  "Bent-Over Rear Delt Flye": "bent over rear delt fly dumbbell",
  "Arnold Press": "arnold press dumbbell tutorial",
  "Upright Row": "dumbbell upright row",
  "Single-Arm DB Row": "single arm dumbbell row proper form",
  "Renegade Row": "renegade row dumbbell tutorial",
  "DB Deadlift": "dumbbell deadlift form",
  "Hammer Curl": "hammer curl dumbbell",
  "Supinating Bicep Curl": "supinating bicep curl dumbbell",
  "Concentration Curl": "concentration curl dumbbell",
  "Lateral Raise Drop Set": "lateral raise drop set tutorial",
  "Seated Overhead Press": "seated dumbbell overhead press",
  "Alternating Curl": "alternating dumbbell curl slow",
  "Close-Grip Floor Press": "close grip dumbbell floor press triceps",
  "Rear Delt Flye": "rear delt fly dumbbell high reps",
  "21s Bicep Curl": "21s bicep curl dumbbell",
};

// SVG stick figure illustrations
const SVG = {
  "Floor Press": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <line x1="20" y1="90" x2="180" y2="90" stroke="#2a2a2a" strokeWidth="2"/>
      <ellipse cx="100" cy="83" rx="48" ry="7" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
      <rect x="76" y="63" width="48" height="22" rx="5" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <circle cx="140" cy="76" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="84" y1="68" x2="68" y2="44" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="68" y1="44" x2="63" y2="28" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="116" y1="68" x2="132" y2="44" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="132" y1="44" x2="137" y2="28" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="52" y="23" width="20" height="9" rx="3" fill={c} opacity="0.85"/>
      <rect x="128" y="23" width="20" height="9" rx="3" fill={c} opacity="0.85"/>
      <path d="M100 54 L100 36" stroke={c} strokeWidth="1.2" strokeDasharray="3,3" opacity="0.4"/>
      <polygon points="100,29 96,37 104,37" fill={c} opacity="0.4"/>
      <text x="100" y="110" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">FLOOR PRESS</text>
    </svg>
  ),
  "Crush Grip Floor Press": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <line x1="20" y1="90" x2="180" y2="90" stroke="#2a2a2a" strokeWidth="2"/>
      <ellipse cx="100" cy="83" rx="48" ry="7" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
      <rect x="76" y="63" width="48" height="22" rx="5" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <circle cx="140" cy="76" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="88" y1="68" x2="93" y2="44" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="93" y1="44" x2="95" y2="28" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="112" y1="68" x2="107" y2="44" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="107" y1="44" x2="105" y2="28" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="88" y="23" width="24" height="9" rx="3" fill={c} opacity="0.9"/>
      <path d="M84 28 L91 28" stroke={c} strokeWidth="1.5" opacity="0.7"/>
      <path d="M116 28 L109 28" stroke={c} strokeWidth="1.5" opacity="0.7"/>
      <text x="100" y="110" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">CRUSH GRIP PRESS</text>
    </svg>
  ),
  "Floor Flyes": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <line x1="20" y1="90" x2="180" y2="90" stroke="#2a2a2a" strokeWidth="2"/>
      <ellipse cx="100" cy="83" rx="48" ry="7" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
      <rect x="76" y="63" width="48" height="22" rx="5" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <circle cx="140" cy="76" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="80" y1="70" x2="42" y2="60" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="120" y1="70" x2="158" y2="60" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <path d="M42 60 Q100 32 158 60" stroke={c} strokeWidth="1.2" strokeDasharray="4,3" fill="none" opacity="0.5"/>
      <rect x="28" y="55" width="17" height="9" rx="3" fill={c} opacity="0.85"/>
      <rect x="155" y="55" width="17" height="9" rx="3" fill={c} opacity="0.85"/>
      <text x="100" y="110" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">FLOOR FLYES</text>
    </svg>
  ),
  "Overhead Tricep Extension": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="22" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="33" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="100" y1="45" x2="88" y2="30" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="100" y1="45" x2="112" y2="30" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="88" y1="30" x2="86" y2="50" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="112" y1="30" x2="114" y2="50" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="87" y="18" width="26" height="10" rx="3" fill={c} opacity="0.9"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M122 50 Q132 36 122 22" stroke={c} strokeWidth="1.3" strokeDasharray="3,2" fill="none" opacity="0.55"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">OH TRICEP EXT</text>
    </svg>
  ),
  "Tricep Kickback": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="65" cy="38" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="65" y1="48" x2="108" y2="74" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="65" y1="58" x2="50" y2="78" stroke="#3a3a3a" strokeWidth="2.5"/>
      <rect x="35" y="76" width="32" height="6" rx="2" fill="#2a2a2a"/>
      <line x1="108" y1="68" x2="130" y2="65" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="130" y1="65" x2="158" y2="56" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="155" y="50" width="17" height="9" rx="3" fill={c} opacity="0.9"/>
      <line x1="130" y1="65" x2="132" y2="84" stroke={c} strokeWidth="1.5" strokeDasharray="3,2" opacity="0.4"/>
      <line x1="108" y1="74" x2="96" y2="105" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="108" y1="74" x2="123" y2="105" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="105" y="116" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">TRICEP KICKBACK</text>
    </svg>
  ),
  "Seated DB Shoulder Press": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <rect x="60" y="84" width="80" height="8" rx="3" fill="#2a2a2a"/>
      <circle cx="100" cy="27" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <rect x="89" y="38" width="22" height="36" rx="4" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <rect x="80" y="73" width="17" height="12" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <rect x="103" y="73" width="17" height="12" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <line x1="89" y1="50" x2="72" y2="36" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="72" y1="36" x2="68" y2="16" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="111" y1="50" x2="128" y2="36" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="128" y1="36" x2="132" y2="16" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="57" y="11" width="19" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="124" y="11" width="19" height="8" rx="3" fill={c} opacity="0.9"/>
      <text x="100" y="112" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">SEATED DB PRESS</text>
    </svg>
  ),
  "Standing Lateral Raise": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="20" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="31" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="95" y1="47" x2="48" y2="55" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="105" y1="47" x2="152" y2="55" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="34" y="51" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="149" y="51" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <line x1="95" y1="47" x2="84" y2="70" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.35"/>
      <line x1="105" y1="47" x2="116" y2="70" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.35"/>
      <path d="M84 72 Q65 63 50 58" stroke={c} strokeWidth="1" strokeDasharray="3,2" fill="none" opacity="0.35"/>
      <path d="M116 72 Q135 63 150 58" stroke={c} strokeWidth="1" strokeDasharray="3,2" fill="none" opacity="0.35"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">LATERAL RAISE</text>
    </svg>
  ),
  "DB Front Raise": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="20" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="31" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="93" y1="46" x2="70" y2="34" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="57" y="29" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <line x1="107" y1="46" x2="120" y2="70" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="116" y="68" width="15" height="7" rx="2" fill="#3a3a3a" opacity="0.7"/>
      <path d="M120 70 Q106 56 70 34" stroke={c} strokeWidth="1" strokeDasharray="4,3" fill="none" opacity="0.4"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">FRONT RAISE</text>
    </svg>
  ),
  "Bent-Over Rear Delt Flye": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="33" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="44" x2="100" y2="74" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="100" y1="57" x2="52" y2="47" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="100" y1="57" x2="148" y2="47" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="38" y="42" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="145" y="42" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <line x1="100" y1="57" x2="87" y2="72" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.35"/>
      <line x1="100" y1="57" x2="113" y2="72" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.35"/>
      <line x1="100" y1="74" x2="88" y2="106" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="74" x2="112" y2="106" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">REAR DELT FLY</text>
    </svg>
  ),
  "Arnold Press": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <rect x="60" y="84" width="80" height="8" rx="3" fill="#2a2a2a"/>
      <circle cx="100" cy="26" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <rect x="89" y="37" width="22" height="36" rx="4" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <rect x="80" y="71" width="17" height="12" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <rect x="103" y="71" width="17" height="12" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <line x1="89" y1="50" x2="70" y2="36" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="70" y1="36" x2="66" y2="16" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="111" y1="50" x2="130" y2="36" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="130" y1="36" x2="134" y2="16" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="55" y="11" width="19" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="126" y="11" width="19" height="8" rx="3" fill={c} opacity="0.9"/>
      <path d="M70 42 Q62 36 66 26" stroke={c} strokeWidth="1.5" fill="none" strokeDasharray="2,2" opacity="0.6"/>
      <text x="100" y="112" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">ARNOLD PRESS</text>
    </svg>
  ),
  "Upright Row": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="19" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="94" y1="47" x2="70" y2="37" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="70" y1="37" x2="87" y2="51" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="106" y1="47" x2="130" y2="37" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="130" y1="37" x2="113" y2="51" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="87" y="45" width="26" height="10" rx="3" fill={c} opacity="0.9"/>
      <line x1="94" y1="52" x2="86" y2="72" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.35"/>
      <line x1="106" y1="52" x2="114" y2="72" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.35"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">UPRIGHT ROW</text>
    </svg>
  ),
  "Single-Arm DB Row": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <rect x="28" y="72" width="58" height="9" rx="3" fill="#2a2a2a"/>
      <circle cx="78" cy="34" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="78" y1="44" x2="102" y2="68" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="78" y1="55" x2="56" y2="70" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="102" y1="62" x2="130" y2="52" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="130" y1="52" x2="144" y2="38" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="140" y="32" width="18" height="9" rx="3" fill={c} opacity="0.9"/>
      <line x1="130" y1="52" x2="134" y2="72" stroke={c} strokeWidth="1.5" strokeDasharray="3,2" opacity="0.4"/>
      <rect x="130" y="70" width="14" height="7" rx="2" fill={c} opacity="0.3"/>
      <line x1="102" y1="68" x2="96" y2="100" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="102" y1="68" x2="117" y2="100" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="114" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">SINGLE ARM ROW</text>
    </svg>
  ),
  "Renegade Row": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <line x1="20" y1="95" x2="180" y2="95" stroke="#2a2a2a" strokeWidth="2"/>
      <circle cx="52" cy="50" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="52" y1="60" x2="148" y2="80" stroke="#3a3a3a" strokeWidth="4" strokeLinecap="round"/>
      <line x1="66" y1="65" x2="70" y2="91" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="62" y="89" width="15" height="7" rx="2" fill="#3a3a3a"/>
      <line x1="120" y1="76" x2="117" y2="56" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="109" y="50" width="17" height="9" rx="3" fill={c} opacity="0.9"/>
      <line x1="148" y1="80" x2="155" y2="93" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="148" y1="82" x2="164" y2="92" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="112" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">RENEGADE ROW</text>
    </svg>
  ),
  "DB Deadlift": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <line x1="20" y1="108" x2="180" y2="108" stroke="#2a2a2a" strokeWidth="2"/>
      <circle cx="100" cy="20" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="31" x2="100" y2="76" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="92" y1="50" x2="81" y2="78" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="108" y1="50" x2="119" y2="78" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="73" y="76" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="110" y="76" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <line x1="100" y1="76" x2="88" y2="106" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="76" x2="112" y2="106" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M132 80 L132 38" stroke={c} strokeWidth="1.3" strokeDasharray="3,2" opacity="0.45"/>
      <polygon points="132,31 128,39 136,39" fill={c} opacity="0.45"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">DB DEADLIFT</text>
    </svg>
  ),
  "Hammer Curl": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="19" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="91" y1="51" x2="78" y2="68" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="78" y1="68" x2="65" y2="48" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="61" y="38" width="9" height="18" rx="3" fill={c} opacity="0.9"/>
      <line x1="109" y1="51" x2="122" y2="71" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="118" y="69" width="9" height="18" rx="3" fill="#3a3a3a" opacity="0.7"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">HAMMER CURL</text>
    </svg>
  ),
  "Supinating Bicep Curl": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="19" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="91" y1="51" x2="78" y2="68" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="78" y1="68" x2="64" y2="49" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="52" y="44" width="18" height="8" rx="3" fill={c} opacity="0.9"/>
      <path d="M56 54 Q53 62 60 67" stroke={c} strokeWidth="1.5" fill="none" strokeDasharray="2,2" opacity="0.7"/>
      <line x1="109" y1="51" x2="122" y2="71" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="118" y="68" width="15" height="7" rx="2" fill="#3a3a3a" opacity="0.7"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">SUPINATING CURL</text>
    </svg>
  ),
  "Concentration Curl": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <rect x="48" y="82" width="84" height="8" rx="3" fill="#2a2a2a"/>
      <circle cx="90" cy="33" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="90" y1="43" x2="90" y2="75" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <rect x="77" y="70" width="28" height="13" rx="4" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <line x1="85" y1="55" x2="85" y2="72" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="85" y1="72" x2="81" y2="51" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="72" y="44" width="17" height="9" rx="3" fill={c} opacity="0.9"/>
      <circle cx="85" cy="72" r="4" fill="none" stroke={c} strokeWidth="1.3" strokeDasharray="2,2" opacity="0.6"/>
      <text x="105" y="110" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">CONCENTRATION CURL</text>
    </svg>
  ),
  "Lateral Raise Drop Set": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="19" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="95" y1="47" x2="45" y2="54" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="105" y1="47" x2="155" y2="54" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="31" y="50" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="152" y="50" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <text x="26" y="44" fill={c} fontSize="9" fontWeight="700" fontFamily="monospace">10</text>
      <text x="168" y="44" fill={c} fontSize="9" fontWeight="700" fontFamily="monospace">×3</text>
      <text x="100" y="43" textAnchor="middle" fill={c} fontSize="8" fontFamily="monospace">DROP→DROP</text>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">DROP SET</text>
    </svg>
  ),
  "Alternating Curl": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="19" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="91" y1="51" x2="78" y2="68" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="78" y1="68" x2="65" y2="48" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="53" y="42" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <line x1="109" y1="51" x2="122" y2="71" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="118" y="68" width="15" height="7" rx="2" fill="#3a3a3a" opacity="0.7"/>
      <path d="M150 54 Q158 64 150 74" stroke={c} strokeWidth="1.5" fill="none" strokeDasharray="2,2" opacity="0.6"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">ALT CURL</text>
    </svg>
  ),
  "Close-Grip Floor Press": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <line x1="20" y1="90" x2="180" y2="90" stroke="#2a2a2a" strokeWidth="2"/>
      <ellipse cx="100" cy="83" rx="48" ry="7" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
      <rect x="76" y="63" width="48" height="22" rx="5" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <circle cx="140" cy="76" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="90" y1="67" x2="88" y2="46" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="88" y1="46" x2="90" y2="27" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="110" y1="67" x2="112" y2="46" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="112" y1="46" x2="110" y2="27" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="88" y="22" width="24" height="8" rx="3" fill={c} opacity="0.9"/>
      <text x="100" y="110" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">CLOSE GRIP PRESS</text>
    </svg>
  ),
  "Rear Delt Flye": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="32" r="10" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="42" x2="100" y2="72" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="100" y1="56" x2="52" y2="46" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <line x1="100" y1="56" x2="148" y2="46" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="38" y="41" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="145" y="41" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <line x1="100" y1="56" x2="87" y2="71" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.3"/>
      <line x1="100" y1="56" x2="113" y2="71" stroke="#3a3a3a" strokeWidth="1.5" strokeDasharray="3,2" opacity="0.3"/>
      <line x1="100" y1="72" x2="88" y2="105" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="72" x2="112" y2="105" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">REAR DELT FLY</text>
    </svg>
  ),
  "21s Bicep Curl": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <circle cx="100" cy="19" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <line x1="100" y1="30" x2="100" y2="78" stroke="#3a3a3a" strokeWidth="3" strokeLinecap="round"/>
      <line x1="91" y1="51" x2="78" y2="68" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="78" y1="68" x2="65" y2="48" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <rect x="53" y="42" width="17" height="8" rx="3" fill={c} opacity="0.9"/>
      <text x="36" y="33" fill={c} fontSize="17" fontWeight="800" fontFamily="monospace">21</text>
      <text x="155" y="55" fill="#444" fontSize="7" fontFamily="monospace">½ LOW</text>
      <text x="155" y="65" fill="#444" fontSize="7" fontFamily="monospace">½ HIGH</text>
      <text x="155" y="75" fill={c} fontSize="7" fontFamily="monospace">FULL</text>
      <line x1="109" y1="51" x2="122" y2="71" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="118" y="68" width="15" height="7" rx="2" fill="#3a3a3a" opacity="0.7"/>
      <line x1="100" y1="78" x2="88" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="78" x2="112" y2="108" stroke="#3a3a3a" strokeWidth="2.5" strokeLinecap="round"/>
      <text x="100" y="118" textAnchor="middle" fill="#444" fontSize="9" fontFamily="monospace">21s CURL</text>
    </svg>
  ),
  "Seated Overhead Press": (c) => (
    <svg viewBox="0 0 200 120" style={{width:"100%",height:"100%"}}>
      <rect width="200" height="120" fill="#111"/>
      <rect x="60" y="84" width="80" height="8" rx="3" fill="#2a2a2a"/>
      <circle cx="100" cy="27" r="11" fill="#222" stroke="#3a3a3a" strokeWidth="1.5"/>
      <rect x="89" y="38" width="22" height="36" rx="4" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <rect x="80" y="72" width="17" height="12" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <rect x="103" y="72" width="17" height="12" rx="3" fill="#222" stroke="#3a3a3a" strokeWidth="1"/>
      <line x1="89" y1="50" x2="72" y2="36" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="72" y1="36" x2="68" y2="16" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="111" y1="50" x2="128" y2="36" stroke="#3a3a3a" strokeWidth="2.5"/>
      <line x1="128" y1="36" x2="132" y2="16" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="57" y="11" width="19" height="8" rx="3" fill={c} opacity="0.9"/>
      <rect x="124" y="11" width="19" height="8" rx="3" fill={c} opacity="0.9"/>
      <text x="100" y="112" textAnchor="middle" fill="#444" fontSize="8" fontFamily="monospace">SEATED OH PRESS</text>
    </svg>
  ),
};

const PROGRAM = {
  Monday: {
    label: "MON", focus: "Chest + Triceps", accent: "#FF6B35", icon: "◈",
    exercises: [
      { name: "Floor Press", sets: 4, reps: "8–10", tip: "Lie on floor, press dumbbells up. Elbows stop at floor — full chest activation.", week1weight: "8", week2weight: "8", week3weight: "9", week4weight: "10", restSecs: 90 },
      { name: "Crush Grip Floor Press", sets: 3, reps: "10–12", tip: "Two dumbbells pressed together hard throughout. Keep squeezing inward the whole time.", week1weight: "11.5", week2weight: "11.5", week3weight: "13.5", week4weight: "13.5", restSecs: 75 },
      { name: "DB Pullover", sets: 3, reps: "12–15", tip: "Lie on floor, hold one dumbbell with both hands. Lower back over head toward floor, pull back up. Slight bend in elbows.", week1weight: "5.5", week2weight: "5.5", week3weight: "6.5", week4weight: "8", restSecs: 60 },
      { name: "Overhead Tricep Extension", sets: 4, reps: "10–12", tip: "One dumbbell, both hands. Lower behind head slowly.", week1weight: "6.5", week2weight: "6.5", week3weight: "8", week4weight: "8", restSecs: 75 },
      { name: "Tricep Kickback", sets: 3, reps: "12–15", tip: "Hinge forward, upper arm parallel to floor. Extend fully.", week1weight: "4.5", week2weight: "4.5", week3weight: "5.5", week4weight: "6.5", restSecs: 60 },
    ],
  },
  Tuesday: {
    label: "TUE", focus: "Shoulders (Priority)", accent: "#7C5CBF", icon: "◉",
    exercises: [
      { name: "Seated DB Shoulder Press", sets: 4, reps: "8–10", tip: "Sit on edge of bed, press overhead. Control the descent.", week1weight: "6.5", week2weight: "8", week3weight: "8", week4weight: "9", restSecs: 90 },
      { name: "Standing Lateral Raise", sets: 4, reps: "12–15", tip: "Slight forward lean, lead with elbows. Don't shrug.", week1weight: "3.5", week2weight: "3.5", week3weight: "4.5", week4weight: "4.5", restSecs: 60 },
      { name: "DB Front Raise", sets: 3, reps: "12", tip: "Alternate arms. Stop at shoulder height. Slow eccentric.", week1weight: "3.5", week2weight: "3.5", week3weight: "4.5", week4weight: "4.5", restSecs: 60 },
      { name: "Arnold Press", sets: 3, reps: "10–12", tip: "Rotate palms inward at bottom, outward as you press up.", week1weight: "6.5", week2weight: "6.5", week3weight: "8", week4weight: "8", restSecs: 75 },
      { name: "Upright Row", sets: 3, reps: "12", tip: "Pull to chin height only — don't force elbows above shoulders. Lead with elbows wide.", week1weight: "2.5", week2weight: "2.5", week3weight: "3.5", week4weight: "3.5", restSecs: 60 },
    ],
  },
  Wednesday: {
    label: "WED", focus: "Back + Biceps (Chill)", accent: "#00B4A0", icon: "◆",
    exercises: [
      { name: "Single-Arm DB Row", sets: 4, reps: "8–10", tip: "Brace on bed. Pull to hip, not chest. Full stretch at bottom.", week1weight: "9", week2weight: "9", week3weight: "10", week4weight: "11.5", restSecs: 90 },
      { name: "Hammer Curl", sets: 4, reps: "10–12", tip: "Neutral grip. Builds both bicep heads and brachialis.", week1weight: "6.5", week2weight: "6.5", week3weight: "8", week4weight: "8", restSecs: 60 },
      { name: "Supinating Bicep Curl", sets: 3, reps: "10–12", tip: "Start neutral, rotate palm up as you curl. Squeeze hard at top.", week1weight: "5.5", week2weight: "5.5", week3weight: "6.5", week4weight: "6.5", restSecs: 60 },
      { name: "Concentration Curl", sets: 3, reps: "12–15", tip: "Sit on bed edge, elbow braced on thigh. Isolate and squeeze.", week1weight: "4.5", week2weight: "4.5", week3weight: "5.5", week4weight: "5.5", restSecs: 60 },
    ],
  },
  Thursday: {
    label: "THU", focus: "Arms + Shoulders", accent: "#E8B86D", icon: "◇",
    exercises: [
      { name: "Alternating Curl", sets: 4, reps: "10 each", tip: "Slow 3-count down. Don't swing.", week1weight: "6.5", week2weight: "6.5", week3weight: "8", week4weight: "8", restSecs: 60 },
      { name: "21s Bicep Curl", sets: 3, reps: "21", tip: "7 half bottom, 7 half top, 7 full reps. Arms will scream.", week1weight: "4.5", week2weight: "4.5", week3weight: "5.5", week4weight: "5.5", restSecs: 60 },
      { name: "Close-Grip Floor Press", sets: 3, reps: "10–12", tip: "Hands closer together. Direct tricep focus.", week1weight: "6.5", week2weight: "6.5", week3weight: "8", week4weight: "8", restSecs: 75 },
      { name: "Lateral Raise Drop Set", sets: 3, reps: "10+10+10", tip: "Do 10 reps, drop weight, 10 more, drop again, 10 final. No rest between drops. Pre-set all 3 weights on the floor before starting.", week1weight: "4.5", week2weight: "4.5", week3weight: "5.5", week4weight: "5.5", restSecs: 90 },
      { name: "Seated Overhead Press", sets: 3, reps: "10–12", tip: "Lighter than Tuesday. Focus on form and feel the contraction.", week1weight: "5.5", week2weight: "5.5", week3weight: "6.5", week4weight: "8", restSecs: 75 },
      { name: "Rear Delt Flye", sets: 3, reps: "15", tip: "High reps, light weight. Burn them out fully.", week1weight: "3.5", week2weight: "3.5", week3weight: "3.5", week4weight: "4.5", restSecs: 60 },
    ],
  },
};

const WEEKS = ["Week 1", "Week 2", "Week 3", "Week 4"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday"];
const WEEK_PROGRESSION = {
  "Week 1": { label: "Foundation", note: "Learn the movements. Survived = success. ✅ Done" },
  "Week 2": { label: "Load", note: "Same weights, better form. Hit top of every rep range." },
  "Week 3": { label: "Intensify", note: "Weights go up. Push hard, control the form." },
  "Week 4": { label: "Peak", note: "Heaviest week. Push to near failure on last set." },
};

function getStorageKey(week, day, exerciseName, set) {
  // Keyed by name so renaming/reordering doesn't break data
  const safeName = exerciseName.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_]/g, "");
  return `${week}__${day}__${safeName}__s${set}`;
}

// Simple synchronous localStorage — works everywhere
const Storage = {
  load() {
    try {
      const d = localStorage.getItem("ironlog_data");
      if (d) return JSON.parse(d);
      // Pre-fill Aaron's actual logged data
      const prefill = {
        // WEEK 1 TUESDAY — Shoulders
        "Week 1__Tuesday__Seated_DB_Shoulder_Press__s1": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Seated_DB_Shoulder_Press__s2": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Seated_DB_Shoulder_Press__s3": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Seated_DB_Shoulder_Press__s4": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Standing_Lateral_Raise__s1": { reps: "15", weight: "3.5", done: true },
        "Week 1__Tuesday__Standing_Lateral_Raise__s2": { reps: "15", weight: "3.5", done: true },
        "Week 1__Tuesday__Standing_Lateral_Raise__s3": { reps: "15", weight: "3.5", done: true },
        "Week 1__Tuesday__Standing_Lateral_Raise__s4": { reps: "15", weight: "3.5", done: true },
        "Week 1__Tuesday__DB_Front_Raise__s1": { reps: "12", weight: "3.5", done: true },
        "Week 1__Tuesday__DB_Front_Raise__s2": { reps: "12", weight: "3.5", done: true },
        "Week 1__Tuesday__DB_Front_Raise__s3": { reps: "12", weight: "3.5", done: true },
        "Week 1__Tuesday__Arnold_Press__s1": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Arnold_Press__s2": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Arnold_Press__s3": { reps: "10", weight: "6.5", done: true },
        "Week 1__Tuesday__Upright_Row__s1": { reps: "12", weight: "2.5", done: true },
        "Week 1__Tuesday__Upright_Row__s2": { reps: "12", weight: "2.5", done: true },
        "Week 1__Tuesday__Upright_Row__s3": { reps: "12", weight: "2.5", done: true },
        // WEEK 1 WEDNESDAY — Back + Biceps
        "Week 1__Wednesday__Single-Arm_DB_Row__s1": { reps: "8", weight: "9", done: true },
        "Week 1__Wednesday__Single-Arm_DB_Row__s2": { reps: "8", weight: "9", done: true },
        "Week 1__Wednesday__Single-Arm_DB_Row__s3": { reps: "8", weight: "9", done: true },
        "Week 1__Wednesday__Single-Arm_DB_Row__s4": { reps: "8", weight: "9", done: true },
        "Week 1__Wednesday__Hammer_Curl__s1": { reps: "10", weight: "6.5", done: true },
        "Week 1__Wednesday__Hammer_Curl__s2": { reps: "10", weight: "6.5", done: true },
        "Week 1__Wednesday__Hammer_Curl__s3": { reps: "10", weight: "6.5", done: true },
        "Week 1__Wednesday__Hammer_Curl__s4": { reps: "10", weight: "6.5", done: true },
        "Week 1__Wednesday__Supinating_Bicep_Curl__s1": { reps: "10", weight: "5.5", done: true },
        "Week 1__Wednesday__Supinating_Bicep_Curl__s2": { reps: "10", weight: "5.5", done: true },
        "Week 1__Wednesday__Supinating_Bicep_Curl__s3": { reps: "10", weight: "5.5", done: true },
        "Week 1__Wednesday__Concentration_Curl__s1": { reps: "12", weight: "4.5", done: true },
        "Week 1__Wednesday__Concentration_Curl__s2": { reps: "12", weight: "4.5", done: true },
        "Week 1__Wednesday__Concentration_Curl__s3": { reps: "12", weight: "4.5", done: true },
        // WEEK 1 THURSDAY — Arms + Shoulders (partial)
        "Week 1__Thursday__Alternating_Curl__s1": { reps: "10", weight: "6.5", done: true },
        "Week 1__Thursday__Alternating_Curl__s2": { reps: "10", weight: "6.5", done: true },
        "Week 1__Thursday__Alternating_Curl__s3": { reps: "10", weight: "6.5", done: true },
        "Week 1__Thursday__Alternating_Curl__s4": { reps: "10", weight: "6.5", done: true },
        "Week 1__Thursday__21s_Bicep_Curl__s1": { reps: "21", weight: "4.5", done: true },
        "Week 1__Thursday__21s_Bicep_Curl__s2": { reps: "21", weight: "4.5", done: true },
        "Week 1__Thursday__21s_Bicep_Curl__s3": { reps: "21", weight: "4.5", done: true },
        "Week 1__Thursday__Close-Grip_Floor_Press__s1": { reps: "12", weight: "6.5", done: true },
        "Week 1__Thursday__Close-Grip_Floor_Press__s2": { reps: "12", weight: "6.5", done: true },
        "Week 1__Thursday__Close-Grip_Floor_Press__s3": { reps: "12", weight: "6.5", done: true },
        "Week 1__Thursday__Seated_Overhead_Press__s1": { reps: "12", weight: "5.5", done: true },
        "Week 1__Thursday__Seated_Overhead_Press__s2": { reps: "12", weight: "5.5", done: true },
        "Week 1__Thursday__Seated_Overhead_Press__s3": { reps: "12", weight: "5.5", done: true },
        "Week 1__Thursday__Rear_Delt_Flye__s1": { reps: "15", weight: "3.5", done: true },
        "Week 1__Thursday__Rear_Delt_Flye__s2": { reps: "15", weight: "3.5", done: true },
        "Week 1__Thursday__Rear_Delt_Flye__s3": { reps: "15", weight: "3.5", done: true },
        // WEEK 2 MONDAY — Chest + Triceps
        "Week 2__Monday__Floor_Press__s1": { reps: "10", weight: "8", done: true },
        "Week 2__Monday__Floor_Press__s2": { reps: "10", weight: "8", done: true },
        "Week 2__Monday__Floor_Press__s3": { reps: "10", weight: "8", done: true },
        "Week 2__Monday__Floor_Press__s4": { reps: "10", weight: "8", done: true },
        "Week 2__Monday__Crush_Grip_Floor_Press__s1": { reps: "12", weight: "11.5", done: true },
        "Week 2__Monday__Crush_Grip_Floor_Press__s2": { reps: "12", weight: "11.5", done: true },
        "Week 2__Monday__Crush_Grip_Floor_Press__s3": { reps: "12", weight: "11.5", done: true },
        "Week 2__Monday__DB_Pullover__s1": { reps: "15", weight: "5.5", done: true },
        "Week 2__Monday__DB_Pullover__s2": { reps: "15", weight: "5.5", done: true },
        "Week 2__Monday__DB_Pullover__s3": { reps: "15", weight: "5.5", done: true },
        "Week 2__Monday__Overhead_Tricep_Extension__s1": { reps: "12", weight: "6.5", done: true },
        "Week 2__Monday__Overhead_Tricep_Extension__s2": { reps: "12", weight: "6.5", done: true },
        "Week 2__Monday__Overhead_Tricep_Extension__s3": { reps: "12", weight: "6.5", done: true },
        "Week 2__Monday__Overhead_Tricep_Extension__s4": { reps: "12", weight: "6.5", done: true },
        "Week 2__Monday__Tricep_Kickback__s1": { reps: "15", weight: "4.5", done: true },
        "Week 2__Monday__Tricep_Kickback__s2": { reps: "15", weight: "4.5", done: true },
        "Week 2__Monday__Tricep_Kickback__s3": { reps: "15", weight: "4.5", done: true },
        // WEEK 2 TUESDAY — Shoulders
        "Week 2__Tuesday__Seated_DB_Shoulder_Press__s1": { reps: "10", weight: "6.5", done: true },
        "Week 2__Tuesday__Seated_DB_Shoulder_Press__s2": { reps: "10", weight: "6.5", done: true },
        "Week 2__Tuesday__Seated_DB_Shoulder_Press__s3": { reps: "10", weight: "8", done: true },
        "Week 2__Tuesday__Seated_DB_Shoulder_Press__s4": { reps: "10", weight: "8", done: true },
        "Week 2__Tuesday__Standing_Lateral_Raise__s1": { reps: "15", weight: "3.5", done: true },
        "Week 2__Tuesday__Standing_Lateral_Raise__s2": { reps: "15", weight: "3.5", done: true },
        "Week 2__Tuesday__Standing_Lateral_Raise__s3": { reps: "15", weight: "3.5", done: true },
        "Week 2__Tuesday__Standing_Lateral_Raise__s4": { reps: "15", weight: "3.5", done: true },
        "Week 2__Tuesday__DB_Front_Raise__s1": { reps: "12", weight: "3.5", done: true },
        "Week 2__Tuesday__DB_Front_Raise__s2": { reps: "12", weight: "3.5", done: true },
        "Week 2__Tuesday__DB_Front_Raise__s3": { reps: "12", weight: "3.5", done: true },
        "Week 2__Tuesday__Arnold_Press__s1": { reps: "12", weight: "6.5", done: true },
        "Week 2__Tuesday__Arnold_Press__s2": { reps: "12", weight: "6.5", done: true },
        "Week 2__Tuesday__Arnold_Press__s3": { reps: "12", weight: "6.5", done: true },
        "Week 2__Tuesday__Upright_Row__s1": { reps: "12", weight: "2.5", done: true },
        "Week 2__Tuesday__Upright_Row__s2": { reps: "12", weight: "2.5", done: true },
        "Week 2__Tuesday__Upright_Row__s3": { reps: "12", weight: "2.5", done: true },
      };
      localStorage.setItem("ironlog_data", JSON.stringify(prefill));
      return prefill;
    } catch(e) { return {}; }
  },
  save(data) {
    try { localStorage.setItem("ironlog_data", JSON.stringify(data)); } catch(e) {}
  },
};

function RestTimer({ seconds, accent }) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) { setRunning(false); return; }
    const t = setTimeout(() => setTimeLeft(tl => tl - 1), 1000);
    return () => clearTimeout(t);
  }, [running, timeLeft]);

  const pct = timeLeft / seconds;
  const r = 18;
  const circ = 2 * Math.PI * r;
  const dash = circ * pct;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const reset = () => { setTimeLeft(seconds); setRunning(false); };
  const isUrgent = timeLeft <= 10 && timeLeft > 0;
  const isDone = timeLeft === 0;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", background: running ? `${accent}12` : isDone ? `${accent}20` : "rgba(255,255,255,0.03)", border: `1px solid ${running || isDone ? accent + "44" : "rgba(255,255,255,0.06)"}`, borderRadius: "8px", transition: "all 0.3s" }}>
      <svg width="44" height="44" style={{ flexShrink: 0 }}>
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3"/>
        <circle cx="22" cy="22" r={r} fill="none" stroke={isUrgent ? "#ff5555" : accent} strokeWidth="3"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 22 22)" style={{ transition: "stroke-dasharray 0.9s linear, stroke 0.3s" }}/>
        <text x="22" y="26" textAnchor="middle" fill={isUrgent ? "#ff5555" : isDone ? accent : "#bbb"} fontSize="10" fontFamily="monospace" fontWeight="700">
          {isDone ? "GO!" : fmt(timeLeft)}
        </text>
      </svg>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: "10px", color: "#555", fontFamily: "'DM Mono', monospace", marginBottom: "5px", letterSpacing: "0.5px" }}>
          REST · {Math.floor(seconds / 60) > 0 ? `${Math.floor(seconds/60)}m ` : ""}{seconds % 60 > 0 ? `${seconds % 60}s` : ""}
        </div>
        <div style={{ display: "flex", gap: "5px" }}>
          <button onClick={() => { if (isDone) { reset(); } else { setRunning(r => !r); } }}
            style={{ padding: "3px 10px", borderRadius: "4px", border: `1px solid ${accent}66`, background: running ? `${accent}22` : "transparent", color: accent, fontSize: "10px", cursor: "pointer", fontFamily: "'DM Mono', monospace", transition: "all 0.2s" }}>
            {isDone ? "↺ again" : running ? "⏸ pause" : timeLeft < seconds ? "▶ resume" : "▶ start"}
          </button>
          {!isDone && (
            <button onClick={reset} style={{ padding: "3px 8px", borderRadius: "4px", border: "1px solid rgba(255,255,255,0.08)", background: "transparent", color: "#555", fontSize: "10px", cursor: "pointer", fontFamily: "'DM Mono', monospace" }}>
              ↺
            </button>
          )}
        </div>
      </div>
      {isDone && (
        <div style={{ fontSize: "13px", color: accent, fontWeight: "800", fontFamily: "'Syne', sans-serif" }}>
          NEXT SET!
        </div>
      )}
    </div>
  );
}

function SetRow({ rKey, setNum, totalSets, week, week1weight, week2weight, week3weight, week4weight, restSecs, accent, logData, onUpdate }) {
  const entry = logData[rKey] || {};
  const weekWeights = { "Week 1": week1weight, "Week 2": week2weight, "Week 3": week3weight, "Week 4": week4weight };
  const recommendedWeight = weekWeights[week] || week1weight || "";
  const defaultWeight = recommendedWeight;
  const reps = entry.reps ?? "";
  const weight = entry.weight ?? defaultWeight;
  const done = entry.done ?? false;
  const [showTimer, setShowTimer] = useState(false);
  const isRecommended = recommendedWeight && weight === recommendedWeight;
  const isLastSet = setNum === totalSets;

  const update = (field, val) => onUpdate(rKey, { ...entry, weight: weight, reps: reps, done: done, [field]: val });

  const handleDone = () => {
    const nd = !done;
    update("done", nd);
    if (nd && !isLastSet) setShowTimer(true);
    if (!nd) setShowTimer(false);
  };

  return (
    <div style={{ marginBottom: "6px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 1fr 32px", gap: "6px", alignItems: "center", padding: "6px 8px", borderRadius: "6px", background: done ? `${accent}18` : "rgba(255,255,255,0.03)", border: `1px solid ${done ? accent + "55" : isRecommended ? accent + "44" : "rgba(255,255,255,0.07)"}`, transition: "all 0.2s" }}>
        <span style={{ fontSize: "11px", color: "#555", fontFamily: "monospace", textAlign: "center" }}>{setNum}</span>
        <input
          type="number" placeholder="reps" value={reps}
          onChange={(e) => update("reps", e.target.value)}
          style={{ background: "transparent", border: "none", borderBottom: `1px solid ${accent}55`, color: "#eee", fontSize: "13px", padding: "2px 4px", outline: "none", width: "100%", fontFamily: "'DM Mono', monospace" }}
        />
        <select
          value={weight}
          onChange={(e) => update("weight", e.target.value)}
          style={{ background: "#1a1a1a", border: `1px solid ${isRecommended ? accent + "88" : accent + "44"}`, color: weight ? "#eee" : "#555", fontSize: "12px", padding: "2px 4px", borderRadius: "4px", outline: "none", width: "100%", fontFamily: "'DM Mono', monospace" }}
        >
          <option value="">— kg</option>
          {WEIGHTS.map((w) => <option key={w} value={String(w)}>{w}kg</option>)}
        </select>
        <button onClick={handleDone} style={{ width: "28px", height: "28px", borderRadius: "50%", border: `2px solid ${done ? accent : "#333"}`, background: done ? accent : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", transition: "all 0.2s", flexShrink: 0, color: "#000" }}>
          {done ? "✓" : ""}
        </button>
      </div>
      {isRecommended && !done && (
        <div style={{ fontSize: "9px", color: accent, opacity: 0.55, paddingLeft: "36px", marginTop: "2px", fontFamily: "'DM Mono', monospace" }}>
          ★ recommended for {week}
        </div>
      )}
      {showTimer && done && !isLastSet && (
        <div style={{ marginTop: "5px" }}>
          <RestTimer key={`${rKey}_timer`} seconds={restSecs} accent={accent} />
        </div>
      )}
    </div>
  );
}

function ExerciseCard({ exercise, exIdx, week, day, weekNum, logData, onUpdate }) {
  const [open, setOpen] = useState(false);
  const accent = PROGRAM[day].accent;
  const extraSet = weekNum >= 3 && exIdx < 2;
  const actualSets = exercise.sets + (extraSet ? 1 : 0);
  const svgFn = SVG[exercise.name];
  const ytQuery = YOUTUBE_SEARCH[exercise.name] || exercise.name;
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ytQuery)}`;
  const restSecs = exercise.restSecs || 60;

  return (
    <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden", marginBottom: "10px" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent, flexShrink: 0, boxShadow: `0 0 8px ${accent}88` }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ color: "#eee", fontSize: "14px", fontWeight: "600", fontFamily: "'Syne', sans-serif" }}>{exercise.name}</div>
            <div style={{ color: "#555", fontSize: "11px", marginTop: "2px", fontFamily: "'DM Mono', monospace" }}>
              {actualSets} sets · {exercise.reps} reps · <span style={{ color: accent, opacity: 0.7 }}>{restSecs}s rest</span>
            </div>
          </div>
        </div>
        <span style={{ color: "#444", fontSize: "18px", transition: "transform 0.2s", display: "inline-block", transform: open ? "rotate(180deg)" : "none" }}>⌄</span>
      </button>

      {open && (
        <div style={{ padding: "0 14px 14px" }}>
          <div style={{ display: "flex", gap: "10px", marginBottom: "12px", alignItems: "stretch" }}>
            {svgFn && (
              <div style={{ flexShrink: 0, width: "115px", height: "86px", borderRadius: "8px", overflow: "hidden", border: `1px solid ${accent}30`, background: "#111" }}>
                {svgFn(accent)}
              </div>
            )}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "7px" }}>
              <div style={{ fontSize: "11px", color: "#666", fontStyle: "italic", padding: "8px 10px", background: `${accent}0e`, borderLeft: `2px solid ${accent}`, borderRadius: "0 5px 5px 0", fontFamily: "'DM Sans', sans-serif", lineHeight: "1.55", flex: 1 }}>
                {exercise.tip}
              </div>
              <a href={ytUrl} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "5px 10px", background: "rgba(255,30,30,0.1)", border: "1px solid rgba(255,60,60,0.25)", borderRadius: "5px", color: "#ff5555", fontSize: "10px", textDecoration: "none", fontFamily: "'DM Mono', monospace", width: "fit-content", letterSpacing: "0.5px" }}>
                ▶ Watch on YouTube
              </a>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "28px 1fr 1fr 32px", gap: "6px", marginBottom: "5px", padding: "0 8px" }}>
            <span style={{ fontSize: "10px", color: "#3a3a3a", textAlign: "center" }}>SET</span>
            <span style={{ fontSize: "10px", color: "#3a3a3a" }}>REPS</span>
            <span style={{ fontSize: "10px", color: "#3a3a3a" }}>WEIGHT</span>
            <span style={{ fontSize: "10px", color: "#3a3a3a", textAlign: "center" }}>✓</span>
          </div>
          {Array.from({ length: actualSets }, (_, i) => {
            const rKey = getStorageKey(week, day, exercise.name, i + 1);
            return (
              <SetRow
                key={i}
                rKey={rKey}
                setNum={i + 1}
                totalSets={actualSets}
                week={week}
                week1weight={exercise.week1weight}
                week2weight={exercise.week2weight}
                week3weight={exercise.week3weight}
                week4weight={exercise.week4weight}
                restSecs={restSecs}
                accent={accent}
                logData={logData}
                onUpdate={onUpdate}
              />
            );
          })}
          {extraSet && (
            <div style={{ fontSize: "10px", color: accent, marginTop: "5px", textAlign: "right", opacity: 0.65 }}>
              +1 set added for Week {weekNum} progression
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function WorkoutDashboard() {
  const [activeWeek, setActiveWeek] = useState("Week 1");
  const [activeDay, setActiveDay] = useState("Monday");
  const [logData, setLogData] = useState(() => Storage.load());

  const handleUpdate = (rKey, entry) => {
    setLogData(prev => {
      const next = { ...prev, [rKey]: entry };
      Storage.save(next);
      return next;
    });
  };

  const weekNum = WEEKS.indexOf(activeWeek) + 1;
  const day = PROGRAM[activeDay];

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d0d", color: "#eee", fontFamily: "'DM Sans', sans-serif" }}>

      <div style={{ padding: "28px 20px 0", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "4px" }}>
          <h1 style={{ margin: 0, fontSize: "26px", fontFamily: "'Syne', sans-serif", fontWeight: "800", letterSpacing: "-0.5px", color: "#ffffff" }}>
            IRON <span style={{ color: day.accent }}>LOG</span>
          </h1>
          <span style={{ fontSize: "11px", color: "#444", letterSpacing: "2px", fontFamily: "'DM Mono', monospace" }}>24KG · UPPER BODY</span>
          <span title="Saved locally in this browser" style={{ marginLeft: "auto", fontSize: "9px", color: "#E8B86D", fontFamily: "'DM Mono', monospace", display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#E8B86D", display: "inline-block" }} />
            local
          </span>
        </div>

        <div style={{ display: "flex", gap: "6px", margin: "16px 0 0", overflowX: "auto" }}>
          {WEEKS.map((w) => {
            const isActive = w === activeWeek;
            return (
              <button key={w} onClick={() => setActiveWeek(w)} style={{ flexShrink: 0, padding: "6px 14px", borderRadius: "20px", border: `1px solid ${isActive ? day.accent : "rgba(255,255,255,0.1)"}`, background: isActive ? `${day.accent}22` : "transparent", color: isActive ? day.accent : "#555", fontSize: "12px", fontWeight: "600", cursor: "pointer", fontFamily: "'Syne', sans-serif", transition: "all 0.2s" }}>
                {w}
              </button>
            );
          })}
        </div>

        <div style={{ padding: "8px 12px", margin: "10px 0", borderRadius: "6px", background: `${day.accent}0f`, border: `1px solid ${day.accent}30`, fontSize: "11px", color: day.accent, display: "flex", gap: "8px", alignItems: "center" }}>
          <span style={{ fontWeight: "700", fontFamily: "'Syne', sans-serif" }}>{WEEK_PROGRESSION[activeWeek].label}</span>
          <span style={{ color: "#555" }}>·</span>
          <span style={{ color: "#777" }}>{WEEK_PROGRESSION[activeWeek].note}</span>
        </div>

        <div style={{ display: "flex", gap: "2px", marginTop: "8px" }}>
          {DAYS.map((d) => {
            const isActive = d === activeDay;
            const prog = PROGRAM[d];
            return (
              <button key={d} onClick={() => setActiveDay(d)} style={{ flex: 1, padding: "10px 4px", background: isActive ? `${prog.accent}20` : "transparent", border: "none", borderBottom: `2px solid ${isActive ? prog.accent : "transparent"}`, color: isActive ? prog.accent : "#444", cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", fontFamily: "'Syne', sans-serif" }}>{prog.label}</div>
                <div style={{ fontSize: "9px", color: isActive ? prog.accent : "#333", marginTop: "2px", fontFamily: "'DM Mono', monospace" }}>{prog.focus.split(" ")[0]}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "16px 20px" }}>
        {(() => {
          const exercises = day.exercises;
          return (<>
            <div style={{ marginBottom: "16px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px", color: day.accent }}>{day.icon}</span>
              <div>
                <div style={{ fontSize: "20px", fontWeight: "700", fontFamily: "'Syne', sans-serif", color: "#fff" }}>{activeDay}</div>
                <div style={{ fontSize: "12px", color: day.accent, fontFamily: "'DM Mono', monospace" }}>{day.focus}</div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: "11px", color: "#444", fontFamily: "'DM Mono', monospace", textAlign: "right" }}>
                ~45 min<br /><span style={{ color: "#333" }}>{exercises.length} exercises</span>
              </div>
            </div>
            {exercises.map((ex, i) => (
              <ExerciseCard key={`${activeWeek}-${activeDay}-${ex.name}`} exercise={ex} exIdx={i} week={activeWeek} day={activeDay} weekNum={weekNum} logData={logData} onUpdate={handleUpdate} />
            ))}
          </>);
        })()}

        <div style={{ marginTop: "20px", padding: "12px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.02)", fontSize: "11px", color: "#444", lineHeight: "1.7", fontFamily: "'DM Mono', monospace" }}>
          Rest 60–90s between sets · 2–3min after heavy sets<br />
          <span style={{ color: "#2e2e2e" }}>Fri–Sun rest · No legs ever · Bed = your bench</span>
        </div>
      </div>
    </div>
  );
}