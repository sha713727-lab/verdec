export function ValueArt02() {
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
        <g data-part="leaf">
          <path data-draw="" d="M49 113 C25 77 47 34 111 24 C121 69 99 103 65 101" />
          <path data-draw="" d="M45 122 L111 24" />
        </g>
        <g data-part="circuit" stroke="#9CC51C" strokeWidth="1.2">
          <path data-draw="" d="M82 66 V57 H99 M91 47 H107 M64 84 H94" />
          <g fill="#9CC51C" stroke="none">
            <circle data-dot="" cx="99" cy="57" r="2.5" />
            <circle data-dot="" cx="107" cy="47" r="2.5" />
            <circle data-dot="" cx="94" cy="84" r="2.5" />
          </g>
        </g>
        <path
          data-part="bolt"
          data-draw=""
          d="M137 39 L128 59 H139 L130 81"
          stroke="#9CC51C"
          strokeWidth="1.15"
        />
      </g>
    </svg>
  );
}
