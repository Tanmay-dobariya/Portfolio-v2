export default function ForestBand({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="forestBaseGrad" x1="12%" y1="0%" x2="58%" y2="100%">
          <stop offset="0%" stopColor="#273140" />
          <stop offset="56%" stopColor="#1A2230" />
          <stop offset="100%" stopColor="#121824" />
        </linearGradient>
        <linearGradient id="forestSlopeGrad" x1="8%" y1="0%" x2="74%" y2="100%">
          <stop offset="0%" stopColor="#677A94" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#677A94" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="forestMistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6A7E99" stopOpacity="0" />
          <stop offset="100%" stopColor="#6A7E99" stopOpacity="0.18" />
        </linearGradient>
        <path
          id="forestHill"
          d="M0 260 L0 198 C82 185 145 164 219 159 C303 154 376 191 455 194 C531 196 601 174 673 170 C759 166 837 180 917 188 C1008 198 1087 194 1160 185 C1263 172 1342 156 1440 162 L1440 260 Z"
        />
        <clipPath id="forestClip">
          <use href="#forestHill" />
        </clipPath>
      </defs>

      <use href="#forestHill" fill="url(#forestBaseGrad)" />

      <g clipPath="url(#forestClip)">
        <path
          d="M0 260 L0 196 L16 184 L31 158 L45 184 L61 165 L75 188 L93 154 L108 186 L124 164 L139 192 L156 171 L171 193 L188 163 L204 192 L221 158 L238 193 L256 167 L274 194 L293 170 L311 191 L329 162 L348 191 L368 165 L386 190 L405 168 L424 193 L444 170 L464 194 L485 166 L506 194 L528 173 L549 196 L571 171 L593 198 L617 176 L640 199 L665 174 L689 202 L713 176 L736 200 L760 178 L785 203 L810 179 L835 204 L861 180 L887 205 L914 180 L940 205 L968 182 L996 206 L1024 181 L1051 205 L1078 180 L1106 204 L1134 181 L1162 203 L1191 178 L1219 202 L1248 174 L1276 199 L1305 170 L1333 196 L1360 169 L1385 191 L1408 171 L1425 187 L1440 176 L1440 260 Z"
          fill="#121924"
          opacity="0.94"
        />
        <path
          d="M36 222 L224 160 L436 198 L310 225 L154 227 Z"
          fill="url(#forestSlopeGrad)"
          opacity="0.65"
        />
        <path
          d="M605 228 L815 171 L1053 199 L902 232 L738 232 Z"
          fill="url(#forestSlopeGrad)"
          opacity="0.56"
        />
        <path
          d="M1060 231 L1259 176 L1440 184 L1440 231 L1216 232 Z"
          fill="url(#forestSlopeGrad)"
          opacity="0.42"
        />
        <path
          d="M0 210 C150 204 272 214 387 210 C501 207 635 194 778 200 C944 206 1115 216 1440 200 L1440 260 L0 260 Z"
          fill="url(#forestMistGrad)"
        />
      </g>
    </svg>
  );
}
