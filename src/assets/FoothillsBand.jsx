export default function FoothillsBand({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="foothillBaseGrad" x1="16%" y1="0%" x2="58%" y2="100%">
          <stop offset="0%" stopColor="#1E2532" />
          <stop offset="56%" stopColor="#141A25" />
          <stop offset="100%" stopColor="#0E131B" />
        </linearGradient>
        <linearGradient id="foothillLightGrad" x1="6%" y1="0%" x2="78%" y2="100%">
          <stop offset="0%" stopColor="#77879C" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#77879C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="foothillShadowGrad" x1="70%" y1="8%" x2="36%" y2="100%">
          <stop offset="0%" stopColor="#05090F" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#05090F" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id="foothillMistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5E718B" stopOpacity="0" />
          <stop offset="100%" stopColor="#5E718B" stopOpacity="0.18" />
        </linearGradient>
        <path
          id="foothillRange"
          d="M0 300 L0 218 C80 195 151 180 233 183 C314 186 397 221 477 221 C548 220 616 189 690 174 C779 155 857 160 936 184 C1020 210 1095 217 1175 204 C1265 190 1340 166 1440 165 L1440 300 Z"
        />
        <clipPath id="foothillClip">
          <use href="#foothillRange" />
        </clipPath>
      </defs>

      <use href="#foothillRange" fill="url(#foothillBaseGrad)" />

      <g clipPath="url(#foothillClip)">
        <path
          d="M18 254 L237 183 L486 224 L339 257 L170 259 Z"
          fill="url(#foothillLightGrad)"
          opacity="0.68"
        />
        <path
          d="M523 248 L691 174 L933 187 L777 243 L614 248 Z"
          fill="url(#foothillLightGrad)"
          opacity="0.54"
        />
        <path
          d="M864 300 L1047 194 L1338 229 L1440 300 Z"
          fill="url(#foothillShadowGrad)"
          opacity="0.84"
        />
        <path
          d="M316 300 L530 216 L788 300 Z"
          fill="url(#foothillShadowGrad)"
          opacity="0.78"
        />
        <path
          d="M0 234 C131 219 241 219 350 226 C469 234 580 243 707 234 C848 223 983 210 1108 219 C1225 226 1337 226 1440 210 L1440 300 L0 300 Z"
          fill="url(#foothillMistGrad)"
        />
      </g>
    </svg>
  );
}
