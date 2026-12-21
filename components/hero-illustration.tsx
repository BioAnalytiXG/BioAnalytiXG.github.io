/**
 * Hero illustration — a hand-authored SVG recreation of the reference artwork.
 *
 * Pure vector graphics (no bitmap): three stacked frosted-glass slabs floating
 * in a gentle isometric tilt, a realistic top-view 3D brain (light-gray gyri
 * with a mint-green right hemisphere) resting on the top slab and casting a
 * soft contact shadow, a glassy analytics dashboard (data rows + progress
 * donut) on the middle slab, and faint background sparkles.
 *
 * The three slabs share one isometric basis derived from the reference panel
 * corners — TL(415,78) TR(800,152) BL(305,255) BR(690,329): the long back edge
 * runs upper-left → right (vector ≈ 385,74) and the body extends down-left
 * toward the viewer (vector ≈ -110,177). Lower slabs reuse that basis scaled up
 * ~7% / ~14% and shifted down. UI content is drawn in each slab's local space
 * (x along the back edge, y down the left edge) so it sits flush on the glass.
 */
const brainOutline =
  "M565 122 C588 112 620 116 644 134 C668 152 686 182 680 210 C690 230 684 256 666 270 " +
  "C654 286 636 293 619 291 C611 309 589 317 573 309 Q565 313 557 309 " +
  "C541 317 519 309 511 291 C494 293 476 286 464 270 C446 256 440 230 450 210 " +
  "C444 182 462 152 486 134 C510 116 542 112 565 122 Z";

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1024 768"
      className={["hero-illustration", className].filter(Boolean).join(" ")}
      role="img"
      aria-label="A 3D brain resting on stacked glass dashboard panels"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Frosted glass */}
        <linearGradient id="glass" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.94" />
          <stop offset="1" stopColor="#e8f1ef" stopOpacity="0.74" />
        </linearGradient>

        {/* Brain volume and soft mint tint */}
        <radialGradient id="brainBody" cx="0.4" cy="0.3" r="0.92">
          <stop offset="0" stopColor="#fbfdfd" />
          <stop offset="0.55" stopColor="#ebf1f0" />
          <stop offset="1" stopColor="#c1d2cf" />
        </radialGradient>
        <linearGradient id="brainShade" x1="0.2" y1="0.1" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.58" stopColor="#74857f" stopOpacity="0" />
          <stop offset="1" stopColor="#6a7b79" stopOpacity="0.5" />
        </linearGradient>
        {/* Mint accent: transparent through the centre, saturating to the right */}
        <linearGradient id="brainMint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.4" stopColor="#34d399" stopOpacity="0" />
          <stop offset="0.62" stopColor="#6ee7b7" stopOpacity="0.5" />
          <stop offset="0.85" stopColor="#43cd9d" stopOpacity="0.82" />
          <stop offset="1" stopColor="#23b083" stopOpacity="0.95" />
        </linearGradient>

        <radialGradient id="bgGlow" cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#ecf6f3" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        <filter id="panelShadow" x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor="#9ab2ae" floodOpacity="0.3" />
        </filter>
        <filter id="brainShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="6" dy="18" stdDeviation="16" floodColor="#6f8986" floodOpacity="0.38" />
        </filter>
        <filter id="blurMd" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id="blurSm" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="sparkGlow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="2" />
        </filter>

        {/* Short branching sulci follow the curvature of each hemisphere. */}
        <path
          id="brainFolds"
          d="M518 116 C522 135 538 128 546 138 S549 155 540 160
             M565 141 Q557 141 551 148
             M483 134 C491 143 506 133 516 146 S521 169 535 176 Q544 181 552 175
             M517 148 C507 156 496 151 490 160 S482 176 465 173
             M450 201 C461 190 478 200 489 186 S498 170 507 170
             M474 195 Q483 213 503 204 T535 202 Q544 210 555 200
             M513 185 Q526 187 529 198
             M443 232 C461 219 466 232 481 226 S495 217 504 222
             M565 231 Q553 236 545 226 C536 214 520 221 518 235 S505 256 494 249
             M459 263 C466 249 478 255 486 241
             M488 287 C492 266 517 279 528 258 S544 249 550 252
             M566 269 Q556 258 538 270
             M596 117 C589 132 574 123 578 150 Q580 161 593 161
             M635 126 C623 144 611 128 602 143 S605 172 590 181 Q582 187 575 182
             M661 151 C647 154 639 143 625 155 Q617 163 621 174
             M638 166 C638 185 660 173 673 192
             M565 208 C578 197 590 212 602 199 S617 183 632 192 Q643 199 647 207
             M682 208 C663 201 663 218 649 221 S629 209 615 216
             M612 216 C599 235 587 214 577 229
             M684 245 C666 251 664 233 647 239 Q631 244 635 256
             M619 233 C616 245 624 250 615 260 S592 263 587 276
             M565 255 C579 248 585 256 594 245
             M656 282 C651 264 633 276 623 260"
        />
        <filter id="foldDepth">
          <feGaussianBlur stdDeviation="3.3" />
        </filter>
        <filter id="foldEdge">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>

        {/* Procedural 3D bump shading: fractal noise lit from upper-left.
            Multiplied over the folds it adds real relief in the valleys. */}
        <filter id="brainBump" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.064" numOctaves="3" seed="9" result="n" />
          <feDiffuseLighting in="n" surfaceScale="3.2" diffuseConstant="1" lightingColor="#ffffff" result="l">
            <feDistantLight azimuth="235" elevation="60" />
          </feDiffuseLighting>
          <feComposite in="l" in2="SourceAlpha" operator="in" />
        </filter>

        {/* Fine speckle highlight to suggest the glossy gyri tops */}
        <filter id="brainSpeck" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.11" numOctaves="2" seed="3" result="s" />
          <feSpecularLighting in="s" surfaceScale="2" specularConstant="0.8" specularExponent="14" lightingColor="#ffffff" result="sl">
            <feDistantLight azimuth="235" elevation="62" />
          </feSpecularLighting>
          <feComposite in="sl" in2="SourceAlpha" operator="in" />
        </filter>

        <filter id="cerebellarShadow" x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        {/* Fine, curved folia sit underneath the larger cerebral folds. */}
        <radialGradient id="cerebellarShade" cx=".49" cy=".52" r=".63">
          <stop stopColor="#edf5f2" />
          <stop offset=".65" stopColor="#d2e3df" />
          <stop offset="1" stopColor="#9bafae" />
        </radialGradient>
        <path
          id="cerebellarFolia"
          d="M518 294 Q535 295 554 283
             M521 299 C532 302 544 297 555 290
             M527 304 Q540 308 555 297
             M536 309 Q544 311 554 304"
        />
        <g id="cerebellarHalf">
          <path
            d="M511 291 C531 292 547 279 561 276 C554 285 561 300 557 309
               C541 317 519 309 511 291Z"
            fill="url(#cerebellarShade)"
          />
          <g fill="none" strokeLinecap="round" filter="url(#foldEdge)">
            <use href="#cerebellarFolia" stroke="#688884" strokeWidth="2.3" opacity=".55" />
            <use href="#cerebellarFolia" stroke="white" strokeWidth="2.2" opacity=".73" y="2.4" />
          </g>
        </g>

        {/* Brain silhouette (top view) — clips all interior detail */}
        <clipPath id="brainClip">
          <path d={brainOutline} />
        </clipPath>

        {/* Reusable 4-point sparkle */}
        <symbol id="spark" viewBox="-8 -8 16 16">
          <path
            d="M0 -8 C0.9 -0.9 0.9 -0.9 8 0 C0.9 0.9 0.9 0.9 0 8 C-0.9 0.9 -0.9 0.9 -8 0 C-0.9 -0.9 -0.9 -0.9 0 -8 Z"
            fill="#bfe6da"
          />
        </symbol>
      </defs>

      {/* soft ambient backdrop */}
      <rect x="150" y="70" width="740" height="620" fill="url(#bgGlow)" />

      {/* Background sparkles + faint constellation lines */}
      <g filter="url(#sparkGlow)">
        <g className="hero-constellation" stroke="#d4ebe4" strokeWidth="1" fill="none" opacity="0.7">
          <path d="M90 260 L168 312 L138 392" />
          <path d="M935 320 L866 372 L906 446" />
          <path d="M150 585 L240 616" />
        </g>
        <use className="hero-twinkle" href="#spark" x="80" y="252" width="13" height="13" opacity="0.85" />
        <use className="hero-twinkle" href="#spark" x="164" y="306" width="9" height="9" opacity="0.7" style={{ animationDelay: "0.4s" }} />
        <use className="hero-twinkle" href="#spark" x="132" y="384" width="10" height="10" opacity="0.65" style={{ animationDelay: "0.8s" }} />
        <use className="hero-twinkle" href="#spark" x="926" y="312" width="12" height="12" opacity="0.8" style={{ animationDelay: "1.2s" }} />
        <use className="hero-twinkle" href="#spark" x="900" y="438" width="9" height="9" opacity="0.6" style={{ animationDelay: "0.6s" }} />
        <use className="hero-twinkle" href="#spark" x="234" y="608" width="11" height="11" opacity="0.7" style={{ animationDelay: "1.6s" }} />
        <use className="hero-twinkle" href="#spark" x="470" y="640" width="8" height="8" opacity="0.55" style={{ animationDelay: "1s" }} />
        <use className="hero-twinkle" href="#spark" x="812" y="560" width="10" height="10" opacity="0.65" style={{ animationDelay: "2s" }} />
        <g fill="#d4ebe4" opacity="0.7">
          <circle className="hero-twinkle" cx="205" cy="214" r="2" style={{ animationDelay: "0.3s" }} />
          <circle className="hero-twinkle" cx="864" cy="236" r="2" style={{ animationDelay: "1.1s" }} />
          <circle className="hero-twinkle" cx="330" cy="662" r="2" style={{ animationDelay: "1.7s" }} />
          <circle className="hero-twinkle" cx="704" cy="656" r="2" style={{ animationDelay: "0.9s" }} />
        </g>
      </g>

      {/* ---- Bottom slab (back) ---- */}
      <g transform="matrix(1.090 0.210 -0.396 1.035 421.1 256.1)" filter="url(#panelShadow)">
        <rect width="392" height="266" rx="26" fill="url(#glass)" stroke="#cbe9df" strokeWidth="2.2" />
        <rect x="7" y="7" width="378" height="252" rx="22" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.4" />
        <path d="M16 258 L376 258 L384 16" fill="none" stroke="#cdeee0" strokeWidth="3" opacity="0.8" />
        <path d="M16 258 L376 258 L384 16" fill="none" stroke="#ffffff" strokeWidth="1.1" opacity="0.55" />
        <circle cx="384" cy="8" r="3" fill="#ffffff" opacity="0.8" />
      </g>

      {/* ---- Middle slab (dashboard) ---- */}
      <g transform="matrix(1.041 0.200 -0.378 0.988 411.3 192.0)" filter="url(#panelShadow)">
        <rect width="392" height="266" rx="26" fill="url(#glass)" stroke="#cbe9df" strokeWidth="2.2" />
        <rect x="7" y="7" width="378" height="252" rx="22" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.4" />
        <path d="M16 258 L376 258 L384 16" fill="none" stroke="#cdeee0" strokeWidth="3" opacity="0.8" />
        <path d="M16 258 L376 258 L384 16" fill="none" stroke="#ffffff" strokeWidth="1.1" opacity="0.55" />
        <circle cx="384" cy="8" r="3" fill="#ffffff" opacity="0.8" />

        {/* top-right cluster */}
        <g fill="#dbe7e4">
          <rect x="262" y="64" width="60" height="7" rx="3.5" />
          <rect x="262" y="78" width="42" height="7" rx="3.5" />
          <rect x="262" y="92" width="52" height="7" rx="3.5" />
        </g>
        <g fill="#cdddd9">
          <circle cx="264" cy="112" r="3.5" />
          <circle cx="278" cy="112" r="3.5" />
          <circle cx="292" cy="112" r="3.5" />
        </g>

        {/* left data rows (with mint highlights) */}
        <g>
          <rect x="42" y="120" width="118" height="10" rx="5" fill="#dbe7e4" />
          <rect className="hero-row-pulse" x="42" y="140" width="152" height="10" rx="5" fill="#6ee7b7" />
          <rect className="hero-row-pulse" x="42" y="160" width="96" height="10" rx="5" fill="#a7ead3" style={{ animationDelay: "0.7s" }} />
          <rect x="42" y="180" width="132" height="10" rx="5" fill="#dbe7e4" />
          <rect x="42" y="200" width="80" height="10" rx="5" fill="#dbe7e4" />
        </g>

        {/* progress donut */}
        <g transform="translate(224 178)">
          <circle r="28" fill="none" stroke="#dbe7e4" strokeWidth="9" />
          <circle
            className="hero-donut-arc"
            r="28"
            fill="none"
            stroke="#34d399"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="176"
            strokeDashoffset="62"
            transform="rotate(-90)"
          />
        </g>

        {/* right-side rows near the donut */}
        <g fill="#dbe7e4">
          <rect x="272" y="170" width="56" height="8" rx="4" />
          <rect x="272" y="186" width="40" height="8" rx="4" />
          <rect x="272" y="202" width="50" height="8" rx="4" />
        </g>
      </g>

      {/* ---- Top slab (screen) ---- */}
      <g transform="matrix(0.982 0.189 -0.357 0.932 415 78)" filter="url(#panelShadow)">
        <rect width="392" height="266" rx="26" fill="url(#glass)" stroke="#cbe9df" strokeWidth="2.2" />
        <rect x="7" y="7" width="378" height="252" rx="22" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.4" />
        <path d="M16 258 L376 258 L384 16" fill="none" stroke="#cdeee0" strokeWidth="3" opacity="0.8" />
        <path d="M16 258 L376 258 L384 16" fill="none" stroke="#ffffff" strokeWidth="1.1" opacity="0.55" />
        <circle cx="384" cy="8" r="3" fill="#ffffff" opacity="0.85" />

        {/* speaker pill (top-centre) */}
        <rect x="152" y="24" width="38" height="6" rx="3" fill="#dbe7e4" />

        {/* left-edge bezel: two sensor dots + tick marks */}
        <g>
          <circle cx="28" cy="150" r="9" fill="none" stroke="#9bd9c4" strokeWidth="2.5" />
          <circle cx="28" cy="184" r="9" fill="none" stroke="#cfe1dd" strokeWidth="2.5" />
          <rect x="46" y="147" width="30" height="6" rx="3" fill="#dbe7e4" />
          <rect x="46" y="181" width="22" height="6" rx="3" fill="#dbe7e4" />
        </g>

        {/* front-edge "•••" status dots */}
        <g fill="#cdddd9">
          <circle cx="180" cy="246" r="4" />
          <circle cx="196" cy="246" r="4" />
          <circle cx="212" cy="246" r="4" />
        </g>
      </g>

      {/* ---- Brain contact shadow on the top slab ---- */}
      <ellipse
        cx="590"
        cy="280"
        rx="132"
        ry="36"
        fill="#6f928b"
        opacity="0.2"
        filter="url(#blurMd)"
        transform="rotate(11 590 280)"
      />

      {/* ---- Brain (top view), resting on the top slab ---- */}
      <g transform="translate(0 -4)">
        {/* body base (medium tone) */}
        <path
          d={brainOutline}
          fill="url(#brainBody)"
          filter="url(#brainShadow)"
        />

        <g clipPath="url(#brainClip)">
          {/* Subtle texture beneath the folds */}
          <path
            d={brainOutline}
            fill="#000000"
            filter="url(#brainBump)"
            opacity="0.22"
            style={{ mixBlendMode: "multiply" }}
          />

          {/* glossy speckle highlights on the gyri tops */}
          <path
            d={brainOutline}
            fill="#000000"
            filter="url(#brainSpeck)"
            opacity="0.16"
            style={{ mixBlendMode: "screen" }}
          />

          {/* big soft top-left highlight */}
          <ellipse cx="514" cy="166" rx="62" ry="44" fill="#ffffff" opacity="0.42" filter="url(#blurSm)" />

          {/* lower-right volumetric shade */}
          <path
            d={brainOutline}
            fill="url(#brainShade)"
          />

          {/* central longitudinal fissure — soft AO + crisp line */}
          <path
            d="M565 124 C560 150 569 178 564 206 C559 234 567 256 565 279"
            fill="none"
            stroke="#7f8d8c"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.22"
            filter="url(#blurSm)"
          />
          <path
            d="M565 124 C560 150 569 178 564 206 C559 234 567 256 565 279"
            fill="none"
            stroke="#7c8a89"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* mint-green region overlay (tints the right hemisphere) */}
          <path
            d="M565 122 C588 112 620 116 644 134 C668 152 686 182 680 210 C690 230 684 256 666 270 C654 286 636 293 619 291 C611 309 589 317 573 309 Q569 311 565 311 Z"
            fill="url(#brainMint)"
          />

          {/* Reuse the same curves for the soft recess and the lit edge. */}
          <g fill="none" strokeLinecap="round">
            <use href="#brainFolds" stroke="#47746e" strokeWidth="8" opacity=".29" filter="url(#foldDepth)" />
            <use href="#brainFolds" stroke="white" strokeWidth="4" opacity=".68"
              transform="translate(1 3.5)" filter="url(#foldEdge)" />
            <use href="#brainFolds" stroke="#49736e" strokeWidth="2.4" opacity=".44" filter="url(#foldEdge)" />
          </g>

          {/* The central vermis connects the two rounded lobes. */}
          <g>
            <path d="M550 281 Q565 270 580 281 L573 309 Q565 313 557 309Z" fill="#b9cfca" />
            <path d="M560 285 Q565 288 570 285 M559 292 Q565 295 571 292
                     M559 299 Q565 302 571 299 M560 306 Q565 308 570 306"
              fill="none" stroke="#edf6f2" strokeWidth="3" strokeLinecap="round" filter="url(#foldEdge)" />
            <use href="#cerebellarHalf" />
            <use href="#cerebellarHalf" transform="translate(1130 0) scale(-1 1)" />
            <path
              d="M512 296 Q537 322 565 308 Q593 322 618 296"
              fill="none" stroke="#688884" strokeWidth="6" opacity=".24" filter="url(#cerebellarShadow)"
            />
            <path d="M509 291 C533 293 550 275 565 276 C580 275 597 293 621 291"
              fill="none" stroke="#426960" strokeWidth="5" opacity=".48" filter="url(#cerebellarShadow)" />
          </g>
        </g>

        {/* crisp outer rim */}
        <path
          d={brainOutline}
          fill="none"
          stroke="#b4c0bf"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

export default HeroIllustration;
