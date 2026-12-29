function responsiveGlovoSrcSet(src) {
 try {
  const url = new URL(src);
  if (url.hostname !== 'glovo.dhmedia.io') return null;
  const transform = url.searchParams.get('t');
  if (!transform) return null;
  const base = JSON.parse(atob(transform));
  if (!Array.isArray(base) || !base[0]?.resize) return null;
  return [320, 640, 960, 1280].map(width => {
   const config = JSON.parse(JSON.stringify(base));
   config[0].resize.width = width;
   config[0].resize.height = width;
   const variant = new URL(url);
   variant.searchParams.set('t', btoa(JSON.stringify(config)));
   return variant.toString() + ' ' + width + 'w';
  }).join(', ');
 } catch {
  return null;
 }
}

export default function Picture({
 src,
 alt,
 width=800,
 height=600,
 className='',
 loading='lazy',
 priority=false,
 sizes='(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 33vw',
 avifSrcSet,
 webpSrcSet,
 srcSet,
 style,
 onError
}){
 if(!src&&!avifSrcSet&&!webpSrcSet)return null;

 const handleError=event=>{
  const image=event.currentTarget;
  if(image.dataset.fallbackAttempted!=='true'){
   image.dataset.fallbackAttempted='true';
   image.parentElement?.querySelectorAll('source').forEach(source=>source.remove());
   image.removeAttribute('srcset');
   image.removeAttribute('sizes');
   const currentSource=image.currentSrc||image.src;
   if(src&&currentSource!==image.src){
    image.src=src;
    return;
   }
  }
  onError?.(event);
 };

 const responsiveSet = srcSet || responsiveGlovoSrcSet(src);

 return <picture>
  {avifSrcSet&&<source type="image/avif" srcSet={avifSrcSet} sizes={sizes}/>}
  {webpSrcSet&&<source type="image/webp" srcSet={webpSrcSet} sizes={sizes}/>}
  <img
   src={src}
   srcSet={responsiveSet||undefined}
   sizes={responsiveSet?sizes:undefined}
   alt={alt}
   width={width}
   height={height}
   className={className}
   style={style}
   loading={priority?'eager':loading}
   fetchPriority={priority?'high':'auto'}
   decoding="async"
   onError={handleError}
  />
 </picture>;
}
