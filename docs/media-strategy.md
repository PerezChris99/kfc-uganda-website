# Media strategy

## Reference assets
The prototype uses actual KFC Uganda/Tictuk CDN photography for the hero composition, lunchbox meal and Colonel burger. URLs are recorded in `src/assets/mediaManifest.js`. These are public references, not evidence of a commercial reuse licence. Secure written KFC/Yum/franchise approval before pitch distribution or production.

## Photography rules
- No AI-generated food or video.
- Every production asset must have a source, licence/permission, alt text, dimensions and crop recorded.
- Provide AVIF/WebP/JPEG variants where an approved image CDN supports them.
- Specify dimensions and aspect ratios to prevent layout shift; lazy-load below-fold images.
- Do not use unrelated stock food to fill missing menu photos. Mark the missing product photography as a content dependency.

## Video
Hero video is optional and reads `VITE_KFC_HERO_VIDEO`. With no approved footage URL the poster remains visible. When enabled, video is muted, inline, loops only as background content, pauses when off-screen and is paused for reduced-motion preferences. A manual play option is available to reduced-motion users.