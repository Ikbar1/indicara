export function Brand() {
  return (
    <svg viewBox="0 0 558 126" className="wordmark" aria-label="Indicara" role="img">
      <defs>
        <linearGradient id="indicara-red" x1="0%" y1="80%" x2="100%" y2="20%">
          <stop stopColor="#970917" />
          <stop offset=".65" stopColor="#ed2029" />
          <stop offset="1" stopColor="#ff373e" />
        </linearGradient>
        <linearGradient id="indicara-type">
          <stop stopColor="#ff363a" />
          <stop offset=".28" stopColor="#e11b22" />
          <stop offset=".6" stopColor="#ff373a" />
          <stop offset="1" stopColor="#e31922" />
        </linearGradient>
      </defs>
      <g fill="url(#indicara-red)">
        <circle cx="43.5" cy="16.5" r="16.5" />
        <path
          fillRule="evenodd"
          d="M37 44Q45 38 53 43Q59 47 59 54V112Q59 121 52 124Q45 127 38 122L6 96Q-6 86 6 75ZM26 85L37 94V75Z"
        />
      </g>
      <path
        fill="url(#indicara-type)"
        fillRule="evenodd"
        d="M103 21H118V94H103Z M130 21H144L171 67V21H186V94H172L145 48V94H130Z M199 21H224Q257 21 257 57Q257 94 224 94H199Z M214 34V81H223Q241 81 241 57Q241 34 223 34Z M266 21H281V94H266Z M353 46H337Q335 32 322 32Q306 32 306 58Q306 82 322 82Q335 82 337 69H353Q349 96 322 96Q290 96 290 58Q290 19 322 19Q349 19 353 46Z M357 94L379 21H399L423 94H407L402 78H377L372 94Z M381 65H398L389 36Z M431 21H460Q484 21 484 44Q484 59 470 65L486 94H469L455 68H446V94H431Z M446 34V56H458Q469 56 469 45Q469 34 458 34Z M492 94L515 21H535L558 94H542L537 78H512L507 94Z M516 65H533L524 36Z"
      />
    </svg>
  );
}
