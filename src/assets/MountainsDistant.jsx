export default function MountainsDistant({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="distantMassGrad" x1="22%" y1="0%" x2="60%" y2="100%">
          <stop offset="0%" stopColor="#5D6D83" />
          <stop offset="48%" stopColor="#425063" />
          <stop offset="100%" stopColor="#293241" />
        </linearGradient>
        <linearGradient id="distantMistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#90A0B8" stopOpacity="0" />
          <stop offset="100%" stopColor="#90A0B8" stopOpacity="0.18" />
        </linearGradient>
        <path
          id="distantRange"
          d="M0 340 L0 248 C83 238 148 194 222 186 C303 177 373 223 444 224 C519 224 588 162 666 153 C748 144 817 207 893 204 C971 201 1044 164 1116 171 C1191 178 1274 232 1440 206 L1440 340 Z"
        />
      </defs>

      <use href="#distantRange" fill="url(#distantMassGrad)" />
      <path
        d="M0 236 C166 221 271 225 404 219 C532 213 648 188 788 194 C930 200 1042 222 1185 213 C1287 207 1367 205 1440 210 L1440 340 L0 340 Z"
        fill="url(#distantMistGrad)"
      />
    </svg>
  );
}
