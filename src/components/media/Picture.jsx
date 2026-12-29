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
 srcSet
}){
 if(!src&&!avifSrcSet&&!webpSrcSet)return null;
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
   loading={priority?'eager':loading}
   fetchPriority={priority?'high':'auto'}
   decoding="async"
  />
 </picture>;
}
