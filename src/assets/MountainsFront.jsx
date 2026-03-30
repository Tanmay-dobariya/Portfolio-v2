export default function MountainsFront({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 500"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="frontMassGrad" x1="18%" y1="0%" x2="56%" y2="100%">
          <stop offset="0%" stopColor="#1B212B" />
          <stop offset="52%" stopColor="#121720" />
          <stop offset="100%" stopColor="#0C1017" />
        </linearGradient>
        <linearGradient id="frontLightGrad" x1="14%" y1="2%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#B1C0D5" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#B1C0D5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="frontShadowPlaneGrad" x1="72%" y1="8%" x2="36%" y2="100%">
          <stop offset="0%" stopColor="#05080D" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#05080D" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="frontBaseShadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0C1017" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
        </linearGradient>
        <path
          id="frontRange"
          d="M0 500 L0 276 C61 255 128 316 191 354 C252 391 319 276 378 214 C433 156 504 298 558 358 C610 415 666 459 720 478 C777 459 840 399 897 349 C952 301 1002 212 1058 179 C1116 145 1183 294 1242 343 C1300 391 1368 287 1440 258 L1440 500 Z"
        />
        <clipPath id="frontClip">
          <use href="#frontRange" />
        </clipPath>
      </defs>

      <use href="#frontRange" fill="url(#frontMassGrad)" />

      <g clipPath="url(#frontClip)">
        <path
          d="M-24 500 L194 352 L379 214 L274 500 Z"
          fill="url(#frontLightGrad)"
          opacity="0.42"
        />
        <path
          d="M285 500 L378 214 L592 500 Z"
          fill="url(#frontShadowPlaneGrad)"
        />
        <path
          d="M866 500 L1058 179 L1266 500 Z"
          fill="url(#frontLightGrad)"
          opacity="0.34"
        />
        <path
          d="M1040 500 L1242 342 L1470 500 Z"
          fill="url(#frontShadowPlaneGrad)"
          opacity="0.9"
        />
        <path
          d="M0 420 C147 384 267 391 406 375 C533 361 625 406 720 431 C808 406 899 353 1035 357 C1164 361 1287 390 1440 352 L1440 500 L0 500 Z"
          fill="url(#frontBaseShadow)"
          opacity="0.8"
        />
      </g>

      <rect x="0" y="488" width="1440" height="20" fill="#0B0F16" />
      <rect x="0" y="440" width="1440" height="68" fill="url(#frontBaseShadow)" opacity="0.65" />
    </svg>
  );
}
