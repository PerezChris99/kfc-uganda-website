# Motion

Motion is progressive enhancement. Core content is readable and usable before the first transition. Micro-interactions use 150ms, standard transitions 300ms and cinematic hero transitions up to 1200ms only when needed. No price count-up, no interaction-blocking animation and no decorative infinite loops.

Hero video is optional, muted and inline; it pauses when off-screen and is disabled for reduced-motion users. A reduced-motion user can manually start configured footage. Section-reveal hook uses IntersectionObserver where supported and becomes static otherwise. Every animation must include a `prefers-reduced-motion: reduce` fallback.