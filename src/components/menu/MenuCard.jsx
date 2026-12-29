import {useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import Picture from '../media/Picture.jsx';
const money=value=>'USh '+Number(value).toLocaleString('en-UG');
export default function MenuCard({item,priority=false,className=''}){
 const [failed,setFailed]=useState(false);
 const location=useLocation();
 const base=item.priceRange&&item.priceRange[0]!==item.priceRange[1]?money(item.priceRange[0])+'–'+money(item.priceRange[1]):money(item.price);
 const meal=item.mealPrice!==undefined?money(item.mealPrice):null;
 const delta=item.mealPrice!==undefined?(item.mealPriceRange&&item.priceRange?item.mealPriceRange[0]-item.priceRange[0]:item.mealPrice-item.price):null;
 const mealText=item.mealPriceRange?money(item.mealPriceRange[0])+'–'+money(item.mealPriceRange[1]):meal;
 const root=location.pathname.startsWith('/lg')?'/lg':'';
 const hasImage=Boolean(item.imageUrl)&&!failed;
 return <article className={'card menu-card'+(className?' '+className:'')}>
  <Link className="menu-card-image-link" to={root+'/menu/'+item.slug} aria-label={'View '+item.name}>
   <div className="menu-card-image">
    {hasImage?<Picture src={item.imageUrl} alt={'KFC '+item.name+' product photograph'} width={960} height={720} sizes="(max-width: 479px) 100vw, (max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw" className="product-image" loading={priority?'eager':'lazy'} priority={priority} onError={()=>setFailed(true)}/>:<div className="menu-card-image-fallback" role="img" aria-label={item.name+' product photograph unavailable'}><span>Product photo unavailable</span></div>}
   </div>
  </Link>
  <div className="menu-card-content">
   <div className="menu-card-meta"><span>{item.category}</span>{item.offerBadge?<span className="source-tag">{item.offerBadge}</span>:item.source?.status==='merchant_marketplace_listing'&&<span className="source-tag">Kampala listing</span>}</div>
   <h3><Link to={root+'/menu/'+item.slug}>{item.name}</Link></h3>
   {item.description&&<p className="menu-card-description">{item.description}</p>}
   <div className="menu-card-prices"><span className="price-chip"><small>Only</small><strong>{base}</strong></span>{meal&&<span className="price-chip price-chip--meal"><small>Meal{delta>0?' +'+money(delta):''}</small><strong>{mealText}</strong></span>}</div>
   <Link className="menu-card-cta" to={root+'/menu/'+item.slug}>View item <span aria-hidden="true">↗</span></Link>
  </div>
 </article>;
}
