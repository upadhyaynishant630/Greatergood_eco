/**
 * Botanical Tree Sketch SVG inspired by sustainability/about us/image1.jpg
 * ("sketch of trees" requirement from about us.docx).
 */
export function BotanicalTreeSketch({ className = "" }) {
  return (
    <div className={`gg-tree-sketch-wrap ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 760 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "auto" }}
      >
        {/* Horizon ground pen strokes */}
        <path
          d="M22 178 C 160 168, 310 150, 440 162 C 560 172, 660 165, 738 176"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          opacity="0.7"
        />
        <path
          d="M65 188 C 210 180, 460 194, 705 184"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.5"
        />

        {/* Left mature botanical tree canopy & etched trunk */}
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M168 172 C170 142, 166 116, 160 95" strokeWidth="2.1" />
          <path d="M178 172 C176 144, 180 118, 188 94" strokeWidth="1.8" />
          <path d="M164 114 C146 98, 128 88, 112 82" strokeWidth="1.4" />
          <path d="M174 108 C194 92, 214 84, 232 78" strokeWidth="1.3" />
          <path
            d="M84 96 C70 72, 92 42, 126 38 C144 18, 198 18, 218 40 C248 44, 266 74, 244 98 C226 112, 198 110, 174 106 C142 114, 102 114, 84 96 Z"
            strokeWidth="1.25"
            strokeDasharray="3 2"
          />
          <path
            d="M104 82 C118 58, 154 44, 184 52 C214 58, 232 76, 224 92"
            strokeWidth="0.95"
            opacity="0.75"
          />
          <path
            d="M118 68 C140 50, 176 48, 200 66"
            strokeWidth="0.85"
            opacity="0.6"
          />
        </g>

        {/* Center young cotton / hemp sapling */}
        <g stroke="currentColor" strokeLinecap="round">
          <path d="M380 166 L380 112" strokeWidth="1.5" />
          <path d="M380 140 C366 132, 360 122, 364 114 C372 118, 378 128, 380 140 Z" strokeWidth="1.1" />
          <path d="M380 130 C395 120, 402 110, 398 102 C389 106, 382 118, 380 130 Z" strokeWidth="1.1" />
          <circle cx="380" cy="106" r="5" strokeWidth="1.1" />
        </g>

        {/* Right heritage woodland grove */}
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M584 170 C586 138, 582 112, 574 88" strokeWidth="2.2" />
          <path d="M595 170 C593 138, 598 112, 608 86" strokeWidth="1.8" />
          <path d="M582 106 C562 90, 542 82, 526 76" strokeWidth="1.3" />
          <path d="M594 102 C616 86, 634 78, 652 72" strokeWidth="1.3" />
          <path
            d="M506 94 C490 66, 514 34, 552 32 C572 12, 624 14, 646 38 C678 44, 692 78, 668 102 C642 114, 616 112, 590 108 C556 116, 522 112, 506 94 Z"
            strokeWidth="1.25"
            strokeDasharray="4 2"
          />
          <path
            d="M524 78 C544 50, 588 42, 624 54 C648 64, 658 84, 642 96"
            strokeWidth="0.9"
            opacity="0.7"
          />
        </g>

        {/* Fine botanical grass & wildflower tufts */}
        <path
          d="M140 176 L136 164 M144 176 L146 162 M148 176 L154 166 M614 174 L610 162 M618 174 L622 160 M623 174 L629 164"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}
