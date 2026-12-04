import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  hasWebGL: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => ({
    hasWebGL: typeof window !== 'undefined' ? detectWebGL() : true,
    prefersReducedMotion:
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
    isMobile:
      typeof window !== 'undefined'
        ? window.matchMedia('(max-width: 767px)').matches
        : false,
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const update = () => {
      setCapabilities((prev) => ({
        ...prev,
        prefersReducedMotion: motionQuery.matches,
        isMobile: mobileQuery.matches,
      }));
    };

    update();
    motionQuery.addEventListener('change', update);
    mobileQuery.addEventListener('change', update);

    return () => {
      motionQuery.removeEventListener('change', update);
      mobileQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
