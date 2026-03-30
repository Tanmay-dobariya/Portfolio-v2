export default function Moon({ className = '' }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 200" 
      width="300" 
      height="300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="moonGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="15" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#BD93F9" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      
      <circle cx="100" cy="100" r="60" fill="url(#moonGrad)" filter="url(#moonGlow)" opacity="0.9" />
      {/* Craters */}
      <circle cx="80" cy="80" r="10" fill="#282A36" opacity="0.1" />
      <circle cx="120" cy="110" r="15" fill="#282A36" opacity="0.1" />
      <circle cx="70" cy="120" r="8" fill="#282A36" opacity="0.15" />
      <circle cx="105" cy="65" r="5" fill="#282A36" opacity="0.1" />
    </svg>
  );
}
