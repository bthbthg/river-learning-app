import React from 'react';

// Restrained, editorial visual assets in RIVER's cool pastel palette

export function RiverHeroVisual({ className ="w-full max-w-sm h-40" }: { className?: string }) {
 return (
 <svg viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
 <defs>
 <linearGradient id="riverGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
 <stop offset="0%" stopColor="#9890E8" stopOpacity="0.45" />
 <stop offset="50%" stopColor="#C6BFFF" stopOpacity="0.25" />
 <stop offset="100%" stopColor="#D9E4F1" stopOpacity="0.4" />
 </linearGradient>
 <linearGradient id="riverGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
 <stop offset="0%" stopColor="#F0D9EC" stopOpacity="0.5" />
 <stop offset="100%" stopColor="#9890E8" stopOpacity="0.2" />
 </linearGradient>
 <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
 <feGaussianBlur stdDeviation="8" result="blur" />
 <feComposite in="SourceGraphic" in2="blur" operator="over" />
 </filter>
 </defs>

 {/* Atmospheric soft background shapes */}
 <circle cx="280" cy="70" r="55" fill="url(#riverGrad2)" filter="url(#softGlow)" />
 <circle cx="120" cy="90" r="45" fill="url(#riverGrad1)" filter="url(#softGlow)" />

 {/* Flowing river wave 1 */}
 <path
 d="M20 90 C 80 40, 150 130, 240 70 C 310 20, 350 110, 380 80"
 stroke="#5B53A7"
 strokeWidth="3.5"
 strokeLinecap="round"
 strokeOpacity="0.75"
 fill="none"
 />

 {/* Flowing river wave 2 */}
 <path
 d="M30 110 C 90 70, 160 140, 250 90 C 315 50, 360 125, 375 105"
 stroke="#9890E8"
 strokeWidth="2"
 strokeDasharray="6 6"
 strokeLinecap="round"
 strokeOpacity="0.6"
 fill="none"
 />

 {/* Translucent water droplets / nodes */}
 <circle cx="150" cy="115" r="8" fill="#5B53A7" fillOpacity="0.8" />
 <circle cx="150" cy="115" r="14" stroke="#9890E8" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />

 <circle cx="240" cy="70" r="6" fill="#6A5969" fillOpacity="0.7" />
 <circle cx="310" cy="35" r="7" fill="#5B53A7" fillOpacity="0.8" />

 {/* Minimal 4-point star accent */}
 <path
 d="M280 40 Q280 48 288 48 Q280 48 280 56 Q280 48 272 48 Q280 48 280 40 Z"
 fill="#5B53A7"
 fillOpacity="0.65"
 />
 <path
 d="M90 60 Q90 65 95 65 Q90 65 90 70 Q90 65 85 65 Q90 65 90 60 Z"
 fill="#9890E8"
 fillOpacity="0.75"
 />
 </svg>
 );
}

export function RiverDropletVisual({ className ="w-10 h-10" }: { className?: string }) {
 return (
 <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
 <defs>
 <linearGradient id="dropGrad" x1="0%" y1="0%" x2="100%" y2="100%">
 <stop offset="0%" stopColor="#9890E8" />
 <stop offset="100%" stopColor="#5B53A7" />
 </linearGradient>
 </defs>
 <path
 d="M24 6 C24 6 11 22 11 31 C11 38.18 16.82 44 24 44 C31.18 44 37 38.18 37 31 C37 22 24 6 24 6 Z"
 fill="url(#dropGrad)"
 fillOpacity="0.2"
 stroke="#5B53A7"
 strokeWidth="2.5"
 strokeLinejoin="round"
 />
 <path
 d="M19 28 C19 24 23 18 23 18"
 stroke="#9890E8"
 strokeWidth="2"
 strokeLinecap="round"
 />
 </svg>
 );
}

export function RiverMathVisual({ className ="w-full h-32" }: { className?: string }) {
 return (
 <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
 {/* Ratio & Percentage Blocks */}
 <rect x="20" y="40" width="280" height="36" rx="12" fill="#F0ECFB" stroke="#C8C4D3" strokeWidth="1.5" />
 <rect x="20" y="40" width="42" height="36" rx="12" fill="#5B53A7" />
 <text x="41" y="63" fill="#FFFFFF" fontSize="12" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
 15%
 </text>
 <text x="170" y="63" fill="#55606A" fontSize="12" fontWeight="500" textAnchor="middle" fontFamily="sans-serif">
 85% (Giá trị sau chiết khấu)
 </text>

 {/* Axis markers */}
 <circle cx="20" cy="90" r="3" fill="#5B53A7" />
 <text x="20" y="106" fill="#787582" fontSize="10" textAnchor="middle" fontFamily="sans-serif">0đ</text>
 <circle cx="300" cy="90" r="3" fill="#5B53A7" />
 <text x="300" y="106" fill="#787582" fontSize="10" textAnchor="middle" fontFamily="sans-serif">80,000đ</text>
 </svg>
 );
}

export function RiverLiteratureVisual({ className ="w-full h-32" }: { className?: string }) {
 return (
 <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
 <rect x="30" y="20" width="260" height="80" rx="16" fill="#F6F2FF" stroke="#9890E8" strokeWidth="1.5" strokeOpacity="0.4" />
 {/* Lines of text representation */}
 <line x1="55" y1="42" x2="265" y2="42" stroke="#5B53A7" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.8" />
 <line x1="55" y1="58" x2="230" y2="58" stroke="#787582" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
 <line x1="55" y1="74" x2="250" y2="74" stroke="#787582" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
 
 {/* Subtle quill bookmark accent */}
 <circle cx="265" cy="74" r="5" fill="#F0D9EC" stroke="#6A5969" strokeWidth="1.5" />
 </svg>
 );
}

export function RiverCodeVisual({ className ="w-full h-32" }: { className?: string }) {
 return (
 <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
 {/* Condition block */}
 <rect x="25" y="25" width="130" height="32" rx="8" fill="#5B53A7" />
 <text x="90" y="46" fill="#FFFFFF" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="monospace">
 IF ẩm_độ &lt; 30%
 </text>

 {/* Arrow line */}
 <path d="M155 41 L 180 41 L 180 75 L 195 75" stroke="#9890E8" strokeWidth="2" fill="none" markerEnd="url(#arrow)" />
 
 {/* Action block */}
 <rect x="195" y="60" width="105" height="32" rx="8" fill="#9890E8" />
 <text x="247" y="80" fill="#2E2477" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="monospace">
 THEN Bật_Bơm
 </text>
 </svg>
 );
}

export function RiverDiamondVisual({ className ="w-12 h-12" }: { className?: string }) {
 return (
 <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
 <polygon points="24,4 42,16 36,44 12,44 6,16" fill="#9890E8" fillOpacity="0.35" stroke="#5B53A7" strokeWidth="2.5" strokeLinejoin="round" />
 <polygon points="24,4 32,16 24,44 16,16" fill="#5B53A7" fillOpacity="0.6" stroke="#5B53A7" strokeWidth="1.5" strokeLinejoin="round" />
 <line x1="6" y1="16" x2="42" y2="16" stroke="#5B53A7" strokeWidth="2" />
 </svg>
 );
}
