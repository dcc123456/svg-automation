import { useEffect, useRef, type HTMLAttributes } from 'react';

import HeroVisualSvg from '@site/src/assets/svg/homepage-hero-visual.svg?react';
import { cn } from '@site/src/utils/twUtils';
import useReducedMotion from '@site/src/utils/useReducedMotion';

export default function HomepageHeroVisual({
  className,
  ...restProps
}: HTMLAttributes<HTMLDivElement>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const svg = containerRef.current?.querySelector('svg');

    if (!svg) {
      return;
    }

    if (reducedMotion) {
      svg.pauseAnimations();
      svg.setCurrentTime(0);
    } else {
      svg.unpauseAnimations();
    }
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={cn('w-full', className)}
      {...restProps}
    >
      <HeroVisualSvg className="block h-auto w-full" />
    </div>
  );
}
