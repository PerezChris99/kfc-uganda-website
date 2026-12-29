export default function Picture({src,alt,width=800,height=600,className='',loading='lazy',priority=false}){
 if(!src)return null;
 return <picture><img src={src} alt={alt} width={width} height={height} className={className} loading={priority?'eager':loading} fetchPriority={priority?'high':'auto'} decoding="async" /></picture>;
}