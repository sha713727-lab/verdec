export function ValueArt01() {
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
      <circle data-part="disc" cx="80" cy="70" r="54" fill="#E5E3DD" />
      <g stroke="#0F1322" strokeWidth="1.05">
        <g data-part="primary">
          <path
            data-draw=""
            d="M36 28 H86 Q98 28 98 40 V62 Q98 74 86 74 H55 L38 88 L42 74 H36 Q28 74 28 64 V39 Q28 28 36 28Z"
          />
        </g>
        <g data-part="secondary">
          <path
            data-draw=""
            d="M86 57 H130 Q142 57 142 68 V88 Q142 99 130 99 H128 L133 113 L113 99 H86 Q74 99 74 88 V69 Q74 57 86 57Z"
          />
        </g>
        <g data-part="dots" stroke="none" fill="#597700">
          <circle data-dot="" cx="51" cy="52" r="3.1" />
          <circle data-dot="" cx="65" cy="52" r="3.1" opacity=".72" />
          <circle data-dot="" cx="78" cy="52" r="3.1" opacity=".42" />
        </g>
        <path
          data-part="check"
          data-draw=""
          d="M98 78 L106 87 L123 69"
          stroke="#597700"
          strokeWidth="1.7"
        />
      </g>
    </svg>
  );
}
