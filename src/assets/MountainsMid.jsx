export default function MountainsMid({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 450"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="midMassGrad" x1="18%" y1="4%" x2="60%" y2="100%">
          <stop offset="0%" stopColor="#2B3140" />
          <stop offset="48%" stopColor="#1E2531" />
          <stop offset="100%" stopColor="#131821" />
        </linearGradient>
        <linearGradient id="midPlaneGrad" x1="6%" y1="0%" x2="72%" y2="100%">
          <stop offset="0%" stopColor="#9AA9BC" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#9AA9BC" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="midShadowGrad" x1="74%" y1="18%" x2="34%" y2="100%">
          <stop offset="0%" stopColor="#0C1118" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0C1118" stopOpacity="0.68" />
        </linearGradient>
        <linearGradient id="midFogGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#56657B" stopOpacity="0" />
          <stop offset="100%" stopColor="#56657B" stopOpacity="0.25" />
        </linearGradient>
        <path
          id="midRange"
          d="M0 450 L0 282 C73 257 129 182 195 165 C255 149 314 231 367 226 C430 220 493 115 553 101 C612 87 677 183 736 197 C798 212 859 137 924 123 C982 110 1036 167 1091 189 C1147 212 1196 181 1248 157 C1306 130 1362 154 1440 187 L1440 450 Z"
        />
        <clipPath id="midClip">
          <use href="#midRange" />
        </clipPath>
      </defs>

      <use href="#midRange" fill="url(#midMassGrad)" />

      <g clipPath="url(#midClip)">
        <path
          d="M32 338 L190 166 L364 229 L286 289 L128 308 Z"
          fill="url(#midPlaneGrad)"
          opacity="0.54"
        />
        <path
          d="M438 296 L554 101 L709 191 L611 248 L491 260 Z"
          fill="url(#midPlaneGrad)"
        />
        <path
          d="M798 294 L924 123 L1086 191 L981 246 L855 258 Z"
          fill="url(#midPlaneGrad)"
          opacity="0.62"
        />
        <path
          d="M1084 300 L1248 156 L1434 214 L1327 253 L1160 269 Z"
          fill="url(#midPlaneGrad)"
          opacity="0.36"
        />
        <path
          d="M289 450 L454 224 L648 298 L748 450 Z"
          fill="url(#midShadowGrad)"
          opacity="0.82"
        />
        <path
          d="M706 450 L879 181 L1128 301 L1254 450 Z"
          fill="url(#midShadowGrad)"
        />
        <path
          d="M0 318 C134 286 231 299 324 283 C437 264 521 226 654 232 C801 239 874 290 1004 260 C1128 231 1245 223 1440 246 L1440 450 L0 450 Z"
          fill="url(#midFogGrad)"
        />
      </g>
    </svg>
  );
}
