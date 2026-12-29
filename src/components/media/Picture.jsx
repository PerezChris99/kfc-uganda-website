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

 return <picture>
  {avifSrcSet&&<source type="image/avif" srcSet={avifSrcSet} sizes={sizes}/>}
  {webpSrcSet&&<source type="image/webp" srcSet={webpSrcSet} sizes={sizes}/>}
  <img
   src={src}
   srcSet={srcSet||undefined}
   sizes={srcSet?sizes:undefined}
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
