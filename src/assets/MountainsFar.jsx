export default function MountainsFar({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 380"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="farMassGrad" x1="18%" y1="6%" x2="60%" y2="100%">
          <stop offset="0%" stopColor="#4E5B70" />
          <stop offset="52%" stopColor="#344052" />
          <stop offset="100%" stopColor="#202938" />
        </linearGradient>
        <linearGradient id="farPlaneGrad" x1="10%" y1="0%" x2="76%" y2="100%">
          <stop offset="0%" stopColor="#A7B6CA" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#A7B6CA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="farShadowGrad" x1="68%" y1="8%" x2="32%" y2="100%">
          <stop offset="0%" stopColor="#131A24" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#131A24" stopOpacity="0.42" />
        </linearGradient>
        <linearGradient id="farMistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A8CA4" stopOpacity="0" />
          <stop offset="100%" stopColor="#7A8CA4" stopOpacity="0.2" />
        </linearGradient>
        <path
          id="farRange"
          d="M0 380 L0 268 C77 250 136 214 204 204 C278 194 347 251 417 249 C490 247 558 184 632 171 C708 157 778 198 848 212 C927 229 1001 182 1070 171 C1141 160 1208 205 1271 215 C1326 223 1379 214 1440 201 L1440 380 Z"
        />
        <clipPath id="farClip">
          <use href="#farRange" />
        </clipPath>
      </defs>

      <use href="#farRange" fill="url(#farMassGrad)" />

      <g clipPath="url(#farClip)">
        <path
          d="M28 314 L205 204 L414 250 L286 301 L142 308 Z"
          fill="url(#farPlaneGrad)"
          opacity="0.62"
        />
        <path
          d="M530 304 L632 170 L846 214 L713 259 L584 268 Z"
          fill="url(#farPlaneGrad)"
          opacity="0.54"
        />
        <path
          d="M932 316 L1072 170 L1285 220 L1154 259 L1004 271 Z"
          fill="url(#farPlaneGrad)"
          opacity="0.44"
        />
        <path
          d="M352 380 L540 240 L744 314 L844 380 Z"
          fill="url(#farShadowGrad)"
        />
        <path
          d="M926 380 L1096 192 L1440 258 L1440 380 Z"
          fill="url(#farShadowGrad)"
          opacity="0.8"
        />
        <path
          d="M0 286 C123 274 227 280 334 269 C443 258 528 233 654 235 C783 237 878 274 992 263 C1118 250 1267 233 1440 244 L1440 380 L0 380 Z"
          fill="url(#farMistGrad)"
        />
      </g>
    </svg>
  );
}
