const LOW_MEMORY_GB = 4;
const LOW_CPU_CORES = 4;

export function getPerformanceProfile() {
  if (typeof window === 'undefined') {
    return {
      reducedMotion: false,
      coarsePointer: false,
      lowMemory: false,
      lowCpu: false,
      lite: false,
      smoothScroll: true,
    };
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const narrowViewport = window.matchMedia('(max-width: 900px)').matches;
  const lowMemory =
    typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= LOW_MEMORY_GB;
  const lowCpu =
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= LOW_CPU_CORES;

  const lite = reducedMotion || lowMemory || lowCpu || (coarsePointer && narrowViewport);

  return {
    reducedMotion,
    coarsePointer,
    lowMemory,
    lowCpu,
    lite,
    smoothScroll: !lite && !coarsePointer,
  };
}

export function applyPerformanceProfile(profile) {
  if (typeof document === 'undefined') return;

  document.documentElement.dataset.performance = profile.lite ? 'lite' : 'full';
}
