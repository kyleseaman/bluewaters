export function Logo() {
  return (
    <a
      href="#overview"
      className="flex w-fit items-center gap-2.5"
      aria-label="Blue Waters Cottages home"
    >
      <svg viewBox="0 0 48 48" className="size-11 shrink-0 max-[370px]:size-8" aria-hidden="true">
        <circle cx="24" cy="24" r="24" fill="var(--sea)" />
        <path d="M14 22a10 10 0 0 1 20 0q-5 3-10 0t-10 0" fill="#ffe1a0" />
        <path
          d="M7 27q4-4 11-1t12 0 11-1M10 33q4-3 10-1t11 0 7-1"
          stroke="white"
          fill="none"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="whitespace-nowrap text-xl max-[370px]:text-base leading-5 font-bold tracking-[-0.045em]">
        <span className="text-[var(--link)]">Blue Waters</span>
        <span className="mt-1 block text-[10px] leading-3 font-semibold tracking-[0.28em] uppercase">
          Cottages
        </span>
      </span>
    </a>
  );
}

// A coastal sketch with the tapered wooden tower and low dunes of PEI.
export function Coast() {
  return (
    <svg
      viewBox="0 0 440 312"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="hidden w-full text-[var(--ink)] md:block"
    >
      <defs>
        <pattern
          id="shade"
          width="4"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(24)"
        >
          <path d="M1 0v6" strokeWidth="1.1" />
        </pattern>
        <g id="beach-grass">
          <path d="M0 0q-3-16-13-22Q-2-13-3 0M1-2q2-14 12-18Q6-16 5-6M0-5q2-25-6-36Q1-33 2-17M5-2q6-12 14-12M-6-1l-6-8" />
          <path d="M2-9q2-25 10-38M-4-8q-4-16-10-23" strokeWidth="1.2" />
          <path d="M12-46l3-6M-14-31l-4-6" strokeWidth="3" />
        </g>
      </defs>
      <circle cx="199" cy="139" r="59" fill="var(--sun)" stroke="none" />
      <path
        d="M47 121q13-1 23 7 4-10 18-13M90 89q13-1 19 7 5-12 22-12M125 126q7 0 12 4 3-7 13-8"
        strokeWidth="2.4"
      />
      <path
        d="M21 197q46-2 109 0l50-1M50 190h52m10 0h17M14 207h25m6-2 62 1m12-1h57M41 217l36-1m9 1h32m10-2 23 1M73 227l42-1m13 1h53M111 236h43m11 0 44-1M147 246h36m8 1h51M179 254h29m13 1h37M212 264h33m9 0h17"
        strokeWidth="1.35"
      />
      <path
        d="M143 192q18-7 31-5l17-6 21 1 30-6 38 5 44-7 26 11-5 24-92 8-41-7-44-3-18-4 10-4-31-2Z"
        fill="var(--paper)"
      />
      <path d="M140 197l33-5 15 1 22-5 19 2 28-6 51 3M168 199l22-2 28 2 14-3 18 3m-62 5 43 1m-6 6 40-1M166 189l9-1m8 0 12-3m22 0 8-2" />
      <g fill="var(--paper)" strokeWidth="2">
        <path d="M239 181l17-88 31-1 18 90-30 4Z" />
        <path d="M278 95l-2 90 29-3-18-90Z" fill="url(#shade)" />
        <path d="M253 96l-7-9 50-1-7 9-13 2Z" fill="currentColor" />
        <path d="M258 78V57l12-4 14 4v21Z" />
        <path d="M253 57l17-14 19 14Z" fill="currentColor" />
        <path d="M270 43V30m-2 9h4M259 65h24m-18-7v18m10-18v18" />
        <path d="M257 79v-5h28v5M245 87l-1-12 32 1 21-2v12Z" />
        <path d="M245 82l30 1 21-2m-44-5v11m8-11v11m8-11v11m8-11v11m7-11v10m7-11v11" strokeWidth="1.2" />
        <path d="M250 119l29 2 13-3 3 13-17 3-31-3Z" fill="currentColor" />
        <path d="M259 113v-10h6v10Zm-4 38v-11h7v11Zm-2 30 1-18h10v21" fill="currentColor" />
        <path d="M204 186v-22l13-12 24 2-5 28Z" />
        <path d="M199 166l18-16 13 16 9-1 2-12-24-3m13 16v16m-19 1v-13h7v11" />
        <path d="M301 186v-20l20-1 9-10 15 13v16Z" />
        <path d="M295 167l13-13 22 1-9 12Zm36 3h5v7h-5Z" fill="currentColor" />
      </g>
      <path
        d="M211 201q42-20 72-16t54 1l37 4 29 46-117 32-25-18-33-16-68-14q49 2 57-4l-35-4 52-5Z"
        fill="var(--paper)"
        stroke="none"
      />
      <path d="M175 220q28 1 50-6l-25-3q44-6 65-20l22-2m-66 10q45-22 74-13t59-4M182 220q60 5 95 30m-79-31q42 4 61 16m-17-26q-5 4-24 7m10 1 22-5m-15 5 25 5" />
      <path d="M239 217q55-34 94-18t69 1M257 220q43-23 69-18M254 225q61-15 92 0t61 0M280 212l33-1m-46 19 30 6 23 12m-46-18 32 4m-43-8q49 0 76 20M287 257q20-4 40 5m-26 5 21 4m6-12 31 7" />
      <g strokeWidth="1.5">
        <use href="#beach-grass" transform="translate(355 202) scale(.72)" />
        <use href="#beach-grass" transform="translate(380 208) scale(.98)" />
        <use href="#beach-grass" transform="translate(403 201) scale(.55)" />
        <use href="#beach-grass" transform="translate(315 222) scale(.68)" />
        <use href="#beach-grass" transform="translate(342 252) scale(1.2)" />
        <use href="#beach-grass" transform="translate(372 249) scale(.85)" />
        <use href="#beach-grass" transform="translate(299 260) scale(.65)" />
      </g>
      <path d="M336 274q19-12 48-18m-37-4 54-16m-20-16 41-10m-26 17 13-5m-23 29 13-6m-65-55 8-3m-48 7 15-1m-62 87 36-1m12 1h20M277 288h17" />
    </svg>
  );
}
