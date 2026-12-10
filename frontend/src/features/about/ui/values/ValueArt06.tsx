export function ValueArt06() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 140"
      fill="none"
      aria-hidden="true"
      focusable="false"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle data-part="disc" cx="80" cy="70" r="54" fill="#1E2331" />
      <g stroke="#F5F4EF" strokeWidth="1.05">
        <circle data-part="face" data-draw="" cx="80" cy="70" r="35.5" />
        <g data-part="eyes">
          <path
            data-draw=""
            d="M65 65 Q69 57 73 65 M87 65 Q91 57 95 65"
            strokeWidth="1.35"
          />
        </g>
        <path
          data-part="smile"
          data-draw=""
          d="M63 76 Q80 105 97 76"
          stroke="#9CC51C"
          strokeWidth="1.4"
        />
        <g data-part="sparkles" fill="#9CC51C" stroke="none">
          <path
            data-spark=""
            d="M116 25 Q118 34 125 35 Q118 36 116 44 Q114 36 107 35 Q114 34 116 25Z"
          />
          <path
            data-spark=""
            d="M38 103 Q40 112 47 113 Q40 115 38 122 Q36 115 29 113 Q36 112 38 103Z"
          />
          <circle data-spark="" cx="136" cy="95" r="2.8" />
          <circle data-spark="" cx="36" cy="42" r="2.5" opacity=".65" />
          <circle data-spark="" cx="128" cy="44" r="2.3" opacity=".8" />
        </g>
        <path
          data-part="rays"
          data-draw=""
          d="M24 65 L30 68 M26 89 L33 86 M137 68 L144 65 M117 112 L121 118"
          stroke="#9CC51C"
          strokeWidth="0.9"
          opacity=".75"
        />
      </g>
    </svg>
  );
}
