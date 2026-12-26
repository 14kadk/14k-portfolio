"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { PROJECT_COVERS } from "@/data/project-covers";

// Isometric, layered vector miniatures. These reproduce the visual language of
// the approved mockup rather than the earlier procedural WebGL geometry.
// Motion is defined on the individual SVG elements in globals.css.
const PALETTE = {
  ivory: "#eee3d1",
  sand: "#d7c6ac",
  taupe: "#ae987d",
  maroon: "#800020",
  rose: "#a04d61",
  burgundy: "#591c2e",
  gold: "#b39a68",
  goldLight: "#d6bd88",
  graphite: "#514c47",
  glass: "#718685",
};

function Platform() {
  return (
    <g>
      <path d="M33 160 177 90 327 157 183 227Z" fill="#534a3b" opacity=".12" />
      <path d="M40 150 177 85 320 150 182 215Z" fill={PALETTE.taupe} />
      <path d="M40 150 182 215 182 222 40 157Z" fill="#a8947c" />
      <path d="M182 215 320 150 320 157 182 222Z" fill="#c0ab8c" />
      <path d="M40 150 177 85 320 150 182 215Z" fill={PALETTE.sand} />
    </g>
  );
}

function House({ roof, wall }: { roof: string; wall: string }) {
  return (
    <>
      <Platform />
      <g className="scene-part scene-house">
        <path d="M74 162 164 203 251 161 161 117Z" fill="#514438" opacity=".14" />
        <path d="M83 104 163 142 163 192 83 154Z" fill={wall} />
        <path d="M163 142 232 108 232 158 163 192Z" fill={PALETTE.sand} />
        <path d="M83 104 123 63 163 142Z" fill={PALETTE.ivory} />
        <path d="M76 104 121 57 171 142 163 146Z" fill={PALETTE.burgundy} />
        <path d="M121 57 190 23 240 108 171 142Z" fill={roof} />
        <path d="M76 104 121 57 190 23 145 69Z" fill={PALETTE.rose} />
        <path d="M171 142 240 108 242 113 172 147Z" fill={PALETTE.burgundy} />
        <path d="M195 69 209 62 209 93 195 100Z" fill={PALETTE.burgundy} />
        <path d="M195 69 183 63 197 56 209 62Z" fill={PALETTE.rose} />
        <path d="M94 123 110 131 110 149 94 141Z" fill={PALETTE.graphite} />
        <path d="M97 126 107 131 107 146 97 141Z" fill={PALETTE.glass} />
        <path d="M102 129 102 144M97 135 107 140" stroke={PALETTE.ivory} strokeWidth="1.2" />
        <path d="M131 145 148 153 148 185 131 177Z" fill="#87674d" />
        <path d="M143 166 145 167" stroke={PALETTE.goldLight} strokeWidth="2" />
        <path d="M181 146 201 136 201 154 181 164Z" fill={PALETTE.graphite} />
        <path d="M184 147 198 140 198 152 184 159Z" fill={PALETTE.glass} />
        <path d="M191 144 191 155M184 154 198 147" stroke={PALETTE.ivory} strokeWidth="1.1" />
      </g>
      <path className="scene-flow" d="M183 187 Q220 195 247 163" stroke={PALETTE.maroon} strokeWidth="2.4" strokeLinecap="round" fill="none" strokeDasharray="3 5"/>
      <g className="scene-part scene-chart">
        <path d="M251 175 261 170 261 145 251 150Z" fill={PALETTE.gold} />
        <path d="M261 170 268 173 268 148 261 145Z" fill="#8e774c" />
        <path d="M268 166 278 161 278 122 268 127Z" fill={PALETTE.goldLight} />
        <path d="M278 161 285 164 285 125 278 122Z" fill="#987d4c" />
        <path d="M285 157 295 152 295 96 285 101Z" fill={PALETTE.gold} />
        <path d="M295 152 302 155 302 99 295 96Z" fill="#826e49" />
        <path d="M247 129 266 112 277 116 298 80" stroke={PALETTE.maroon} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M288 83 298 80 299 90" stroke={PALETTE.maroon} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="scene-part scene-monitor">
        <rect x="247" y="186" width="72" height="20" rx="4" fill={PALETTE.ivory} stroke={PALETTE.taupe} />
        <circle cx="256" cy="196" r="3" fill="#748a72" />
        <text x="285" y="199.5" fontSize="9" textAnchor="middle" fill={PALETTE.graphite}>Monitor</text>
      </g>
      <g className="scene-part scene-result">
        <rect x="242" y="36" width="83" height="24" rx="5" fill={PALETTE.burgundy} />
        <text x="283.5" y="51.5" textAnchor="middle" fontSize="10" fontWeight="600" fill={PALETTE.ivory}>$ Estimate</text>
      </g>
    </>
  );
}

function Transit({ wall }: { wall: string }) {
  return (
    <>
      <Platform />
      <g fill="none" strokeLinecap="round">
        <path d="M54 139 194 207M76 128 217 196" stroke="#8c7e6b" strokeWidth="12" strokeDasharray="3 13" />
        <path d="M54 139 194 207M76 128 217 196" stroke={PALETTE.graphite} strokeWidth="3.5" />
        <path d="M153 194 287 130" stroke={PALETTE.gold} strokeWidth="7" opacity=".8" />
        <path d="M153 194 287 130" stroke={PALETTE.ivory} strokeWidth="2.3" strokeDasharray="3 9" />
      </g>
      <g className="scene-part scene-train">
        <path d="M66 104 102 87 205 136 169 153Z" fill={wall} />
        <path d="M66 104 169 153 169 189 66 139Z" fill={PALETTE.maroon} />
        <path d="M169 153 205 136 205 172 169 189Z" fill={PALETTE.burgundy} />
        <path d="M70 110 165 155 165 168 70 123Z" fill={PALETTE.ivory} />
        {[0, 1, 2, 3].map((index) => (
          <path key={index} d={`M${75 + index * 23} ${114 + index * 11} l17 8 v10 l-17 -8Z`} fill={PALETTE.glass} />
        ))}
        <path d="M176 156 199 145 199 164 176 175Z" fill={PALETTE.glass} />
        <path d="M174 180 179 178M197 169 202 167" stroke={PALETTE.goldLight} strokeWidth="3" strokeLinecap="round" />
        <path d="M72 142 85 148M151 179 163 185" stroke={PALETTE.graphite} strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="scene-part scene-signal">
        <ellipse cx="248" cy="149" rx="14" ry="8" fill={PALETTE.goldLight} opacity=".5"/>
        <ellipse cx="248" cy="149" rx="7" ry="4" fill={PALETTE.maroon} />
        <path d="M248 145 V104" fill="none" stroke={PALETTE.gold} strokeWidth="2" strokeDasharray="3 4" />
      </g>
      <path className="scene-flow" d="M248 145 V105 Q248 98 258 94" stroke={PALETTE.maroon} strokeWidth="2.4" fill="none" strokeDasharray="3 5" />
      <g className="scene-part scene-evidence">
        <rect x="269" y="105" width="46" height="34" rx="3" fill={PALETTE.sand} stroke={PALETTE.taupe} />
        <rect x="264" y="100" width="46" height="34" rx="3" fill={PALETTE.ivory} stroke={PALETTE.taupe} />
        <path d="M272 110H302M272 117H297M272 124H291" stroke={PALETTE.maroon} strokeWidth="1.7" strokeLinecap="round"/>
      </g>
      <g className="scene-part scene-review">
        <path d="M228 32 h66 q9 0 9 9 v37 q0 9 -9 9 h-28 l-12 13 v-13 h-26 q-9 0 -9 -9 v-37 q0 -9 9 -9z" fill="#a99479" opacity=".36" transform="translate(3 4)"/>
        <path d="M228 32 h66 q9 0 9 9 v37 q0 9 -9 9 h-28 l-12 13 v-13 h-26 q-9 0 -9 -9 v-37 q0 -9 9 -9z" fill={PALETTE.ivory} stroke={PALETTE.taupe} strokeWidth="1"/>
        <path d="M233 50 H289 M233 58 H283 M233 66 H270" stroke={PALETTE.maroon} strokeWidth="2.8" strokeLinecap="round"/>
        <g className="scene-result"><rect x="267" y="71" width="29" height="12" rx="3" fill={PALETTE.maroon}/><text x="281.5" y="79.8" fontSize="8" textAnchor="middle" fill={PALETTE.ivory}>[C1]</text></g>
      </g>
    </>
  );
}

function Sentiment({ wall }: { wall: string }) {
  return (
    <>
      <Platform />
      <path d="M57 156 169 188 190 175 80 142Z" fill="#514438" opacity=".16" />
      <g>
        <path d="M66 85 179 105 179 172 66 152Z" fill={PALETTE.graphite} />
        <path d="M179 105 189 100 189 167 179 172Z" fill="#38332f" />
        <path d="M66 85 76 80 189 100 179 105Z" fill="#ada394" />
        <path d="M65 78 177 98 177 111 65 91Z" fill={PALETTE.sand} />
        <path d="M81 81 94 83 85 94 72 92M108 86 121 88 112 99 99 97M135 91 148 93 139 104 126 102M162 95 175 97 166 108 153 106" fill={PALETTE.graphite} />
        <path d="M66 78 163 36 168 50 71 92Z" fill={PALETTE.maroon} />
        <path d="M80 72 91 67 96 80 85 85M104 62 115 57 120 70 109 75M128 51 139 46 144 59 133 64M151 41 162 36 167 49 156 54" fill={PALETTE.ivory} />
        <path d="M81 119 163 133M81 132 147 144M81 144 125 152" stroke={PALETTE.sand} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <path className="scene-flow" d="M186 126 Q199 126 199 74 H205 M199 126 Q199 145 218 145" stroke={PALETTE.gold} strokeWidth="2.5" strokeDasharray="3 5" fill="none" strokeLinecap="round"/>
      <g className="scene-part scene-review">
        <rect x="205" y="49" width="104" height="51" rx="8" fill="#8b785c" opacity=".26" transform="translate(3 4)" />
        <rect x="205" y="49" width="104" height="51" rx="8" fill={wall} stroke={PALETTE.taupe} />
        <circle cx="222" cy="74" r="10" fill="#748a72" />
        <path d="m218 74 3 3 6 -7" fill="none" stroke="#f6f4e9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M239 66H295 M239 74H284 M239 82H277" stroke="#8a806e" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="scene-part scene-review-secondary">
        <rect x="218" y="120" width="104" height="51" rx="8" fill="#514438" opacity=".16" transform="translate(3 4)" />
        <rect x="218" y="120" width="104" height="51" rx="8" fill={PALETTE.maroon} />
        <circle cx="235" cy="145" r="10" fill={PALETTE.rose} />
        <path d="M230 145H240" stroke={PALETTE.ivory} strokeWidth="2" strokeLinecap="round" />
        <path d="M252 137H308 M252 145H297 M252 153H290" stroke={PALETTE.ivory} strokeWidth="2.4" opacity=".8" strokeLinecap="round" />
      </g>
    </>
  );
}

function Safety({ helmet }: { helmet: string }) {
  return (
    <>
      <Platform />
      <ellipse cx="177" cy="185" rx="54" ry="15" fill="#514438" opacity=".19" />
      <g>
        <path d="M157 138 175 141 174 185 155 185Z" fill={PALETTE.graphite} />
        <path d="M180 141 200 137 202 185 183 185Z" fill="#3d3834" />
        <path d="M153 182 H175 V190 H148 Q145 187 153 182Z M183 182 H203 L212 190 H183Z" fill="#302d2a" />
        <path d="M148 88 127 119 137 134 162 105 M198 88 222 119 212 135 188 105" fill="none" stroke="#98836a" strokeWidth="17" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M150 86 199 86 207 142 146 142Z" fill={PALETTE.gold} stroke="#8d7955" />
        <path d="M175 86 181 142 169 142Z" fill={PALETTE.maroon} opacity=".7" />
        <path d="M151 89 166 140 M195 89 184 140 M147 120H205" stroke="#e9e0ca" strokeWidth="6" fill="none" />
        <path d="M161 76 H189 V91 Q175 99 161 91Z" fill="#ac8f73" />
        <ellipse cx="175" cy="59" rx="24" ry="27" fill="#c1a78a"/>
        <path d="M145 58 Q145 25 175 25 Q205 25 205 58Z" fill={helmet} stroke="#a78648" />
        <path d="M144 55 H205 Q212 55 211 61 Q210 65 203 65 H145 Q139 65 139 61 Q139 55 144 55Z" fill={PALETTE.goldLight} />
        <path d="M174 28 Q182 40 183 54" stroke="#ead5a2" strokeWidth="3" fill="none" opacity=".7"/>
      </g>
      <g className="scene-part scene-detection" stroke={PALETTE.maroon} strokeWidth="1.8" fill="none">
        <path d="M137 42 V18 H212 V42 M137 60 V73 H212 V60 M137 106 V81 H214 V105 M137 128 V149 H214 V128" />
        <path d="M212 25H237" />
        <path d="M214 90H237" />
        <rect x="237" y="15" width="47" height="19" rx="3" fill={PALETTE.maroon}/>
        <rect x="237" y="80" width="35" height="19" rx="3" fill={PALETTE.maroon}/>
        <text x="260.5" y="28" textAnchor="middle" fontSize="9" fill={PALETTE.ivory} stroke="none">Helmet</text>
        <text x="254.5" y="93" textAnchor="middle" fontSize="9" fill={PALETTE.ivory} stroke="none">Vest</text>
      </g>
      <g className="scene-part scene-scan">
        <path d="M112 85H233" stroke={PALETTE.goldLight} strokeWidth="10" opacity=".18" />
        <path d="M112 85H233" stroke={PALETTE.goldLight} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </>
  );
}

function Drift({ wall }: { wall: string }) {
  return (
    <>
      <Platform />
      <path d="M50 156 230 156 267 179 93 179Z" fill="#514438" opacity=".16" />
      <path d="M60 49 70 42 302 42 292 49Z" fill={PALETTE.sand} />
      <path d="M292 49 302 42 302 157 292 164Z" fill={PALETTE.taupe}/>
      <rect x="60" y="49" width="232" height="115" rx="3" fill={wall} stroke={PALETTE.taupe} />
      <path d="M75 72 H276 M75 101 H276 M75 128 H276" stroke="#b7aa95" opacity=".44" strokeWidth="1" />
      <path d="M75 70 V145 H276" stroke="#8c806d" strokeWidth="1.3" fill="none" />
      <path d="M78 144 C110 144 110 80 142 80 S176 144 205 144" fill={PALETTE.gold} fillOpacity=".17" stroke={PALETTE.gold} strokeWidth="2.8" />
      <path className="scene-part scene-drift" d="M91 144 C123 144 123 80 155 80 S189 144 218 144" fill={PALETTE.maroon} fillOpacity=".11" stroke={PALETTE.maroon} strokeWidth="2.8" />
      <path d="M85 60H94" stroke={PALETTE.gold} strokeWidth="3" />
      <text x="98" y="63" fill="#76664c" fontSize="8.5">Reference</text>
      <path d="M151 60H160" stroke={PALETTE.maroon} strokeWidth="3" />
      <text x="164" y="63" fill={PALETTE.maroon} fontSize="8.5">Current</text>
      <g className="scene-part scene-signal">
        <rect x="237" y="30" width="66" height="21" rx="4" fill={PALETTE.maroon} />
        <circle cx="248" cy="40.5" r="2.5" fill={PALETTE.goldLight}/>
        <text x="271" y="44" textAnchor="middle" fill={PALETTE.ivory} fontSize="9" fontWeight="600">DRIFT</text>
      </g>
      <path d="M144 164H209 L219 178H134Z" fill={PALETTE.taupe}/>
      <path d="M134 178H219 V183H134Z" fill="#938067"/>
    </>
  );
}

const WORKFLOWS: Record<string, string[]> = {
  "house-prices-mlops": ["Property data", "HGB model", "Estimate", "Monitor"],
  "tnjuk-rag": ["Question", "Hybrid retrieval", "Cited answer"],
  "imdb-sentiment": ["Movie review", "Classifier", "Sentiment"],
  "ppe-detection": ["Camera frame", "YOLOv8", "Detection"],
  "model-monitoring": ["Reference data", "Compare drift", "Alert"],
};

function Workflow({ slug }: { slug: string }) {
  const steps = WORKFLOWS[slug];
  if (!steps) return null;
  const spacing = 15;
  const width = (330 - (steps.length - 1) * spacing) / steps.length;
  const stride = width + spacing;
  return (
    <g fontFamily="var(--font-sans)" fontSize={steps.length > 3 ? 9 : 10} fontWeight="550">
      {steps.map((label, i) => (
        <g key={label} className={`workflow-step workflow-step-${i + 1}`} transform={`translate(${15 + i * stride} 232)`}>
          <rect className="workflow-step-bg" width={width} height="25" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          {steps.length < 4 && <circle className="workflow-dot" cx="10" cy="12.5" r="2.8" fill={PALETTE.gold} />}
          <text x={width / 2 + (steps.length < 4 ? 3 : 0)} y="16.2" textAnchor="middle" fill="var(--text-secondary)">{label}</text>
        </g>
      ))}
      {steps.slice(1).map((_, i) => 15 + width + i * stride + 5).map(x => <path key={x} className="workflow-arrow" d={`M${x} 244.5h8m-3 -3 3 3 -3 3`} stroke={PALETTE.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>)}
    </g>
  );
}

export function ProjectScene({ slug }: { slug: string }) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = scene.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const touch = matchMedia("(hover: none)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.inView = String(entry.isIntersecting);
      if (touch && entry.isIntersecting && entry.intersectionRatio >= .65 && !element.dataset.touchPlay) {
        element.dataset.touchPlay = "true";
      }
    }, { threshold: touch ? [0, .65] : 0 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Multiple instances (home, archive, feature, and Playground) need unique
  // gradient IDs so that no graphic resolves to the wrong SVG definition.
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const roof = `url(#roof-${id})`;
  const wall = `url(#wall-${id})`;
  const helmet = `url(#helmet-${id})`;
  const illustration =
    slug === "house-prices-mlops" ? <House roof={roof} wall={wall} /> :
    slug === "tnjuk-rag" ? <Transit wall={wall} /> :
    slug === "imdb-sentiment" ? <Sentiment wall={wall} /> :
    slug === "ppe-detection" ? <Safety helmet={helmet} /> :
    slug === "model-monitoring" ? <Drift wall={wall} /> : null;
  const cover = PROJECT_COVERS[slug];

  return (
    <div ref={scene} className="project-scene" data-project={slug} aria-hidden="true">
      {illustration ? (
        <svg className="project-scene-art" viewBox="0 0 360 270" fill="none" role="presentation" focusable="false">
          <defs>
            <linearGradient id={`roof-${id}`} x1="121" y1="57" x2="230" y2="130" gradientUnits="userSpaceOnUse">
              <stop stopColor={PALETTE.rose} /><stop offset="1" stopColor={PALETTE.maroon} />
            </linearGradient>
            <linearGradient id={`wall-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#f5eee1" /><stop offset="1" stopColor="#d8c7ad" />
            </linearGradient>
            <linearGradient id={`helmet-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor={PALETTE.goldLight} /><stop offset="1" stopColor={PALETTE.gold} />
            </linearGradient>
          </defs>
          <g transform="translate(0 1)">{illustration}</g>
          <Workflow slug={slug} />
        </svg>
      ) : cover ? (
        <Image src={cover.src} alt="" fill sizes="(max-width: 768px) 90vw, 40vw" className="object-cover" />
      ) : null}
    </div>
  );
}
