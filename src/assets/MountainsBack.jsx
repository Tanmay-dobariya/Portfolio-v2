export default function MountainsBack({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="backMassGrad" x1="20%" y1="8%" x2="58%" y2="100%">
          <stop offset="0%" stopColor="#43546B" />
          <stop offset="52%" stopColor="#2B3444" />
          <stop offset="100%" stopColor="#191D26" />
        </linearGradient>
        <linearGradient id="backPlaneGrad" x1="8%" y1="0%" x2="74%" y2="100%">
          <stop offset="0%" stopColor="#8EA2BE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#8EA2BE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="backShadowGrad" x1="72%" y1="20%" x2="36%" y2="100%">
          <stop offset="0%" stopColor="#10141B" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#10141B" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id="backMistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#60738D" stopOpacity="0" />
          <stop offset="100%" stopColor="#60738D" stopOpacity="0.22" />
        </linearGradient>
        <path
          id="backRange"
          d="M0 400 L0 292 C70 274 112 223 165 214 C218 205 266 238 321 229 C377 220 428 154 487 140 C544 126 603 179 662 173 C723 167 786 108 848 97 C909 85 957 140 1014 155 C1070 171 1122 131 1182 129 C1247 128 1312 183 1440 166 L1440 400 Z"
        />
        <clipPath id="backClip">
          <use href="#backRange" />
        </clipPath>
      </defs>

      <use href="#backRange" fill="url(#backMassGrad)" />

      <g clipPath="url(#backClip)">
        <path
          d="M20 315 L154 216 L302 243 L245 286 L113 311 Z"
          fill="url(#backPlaneGrad)"
        />
        <path
          d="M336 304 L489 141 L659 179 L571 231 L418 253 Z"
          fill="url(#backPlaneGrad)"
          opacity="0.58"
        />
        <path
          d="M706 290 L848 96 L1032 166 L925 222 L777 234 Z"
          fill="url(#backPlaneGrad)"
          opacity="0.5"
        />
        <path
          d="M1014 320 L1185 131 L1425 198 L1286 243 L1118 257 Z"
          fill="url(#backPlaneGrad)"
          opacity="0.38"
        />
        <path
          d="M332 400 L516 176 L713 257 L868 400 Z"
          fill="url(#backShadowGrad)"
        />
        <path
          d="M884 400 L1096 158 L1438 222 L1438 400 Z"
          fill="url(#backShadowGrad)"
          opacity="0.85"
        />
        <path
          d="M0 276 C170 254 256 268 363 246 C476 223 545 201 675 210 C799 218 883 258 1008 229 C1140 198 1240 188 1440 215 L1440 400 L0 400 Z"
          fill="url(#backMistGrad)"
        />
      </g>
    </svg>
  );
}
