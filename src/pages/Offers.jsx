import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import offers from '../data/offers.json';
import menuData from '../data/menu.json';
import {kfcMedia} from '../assets/mediaManifest.js';
import {formatUGX} from '../store/useCartStore.js';
import Picture from '../components/media/Picture.jsx';

const images={
 offerBurger:{src:kfcMedia.offerBurger,avif:kfcMedia.offerBurgerAvifSrcSet,webp:kfcMedia.offerBurgerWebpSrcSet},
 offerBucket:{src:kfcMedia.offerBucket,avif:kfcMedia.offerBucketAvifSrcSet,webp:kfcMedia.offerBucketWebpSrcSet},
 offerZinger:{src:kfcMedia.offerZinger,avif:kfcMedia.offerZingerAvifSrcSet,webp:kfcMedia.offerZingerWebpSrcSet}
};

export default function Offers(){
 const [category,setCategory]=useState('All');
 const [failedImages,setFailedImages]=useState({});
 const visible=useMemo(()=>offers.filter(offer=>{
  const product=menuData.items.find(item=>item.slug===offer.id);
  return !failedImages[offer.id]&&(category==='All'||product?.category===category);
 }),[category,failedImages]);

 return <PageShell className="catalogue-page offers-page" eyebrow="Menu inspiration" title="Favourites worth gathering for." intro="A short list of KFC favourites with public price references. These are not live promotions or branch quotations.">
  <nav className="catalogue-tag-filters offers-filter-nav" aria-label="Filter menu highlights">
   {['All','Burgers','Buckets'].map(value=><button key={value} type="button" className="filter-pill" aria-current={category===value?'page':undefined} aria-pressed={category===value} onClick={()=>setCategory(value)}>{value==='All'?'All favourites':value}</button>)}
  </nav>
  <div className="notice catalogue-notice"><strong>Menu reference, not an offer feed.</strong> No time-limited discounts are advertised here. Confirm current prices, product contents and availability with the selected KFC branch.</div>
  <div className="grid-auto offers-grid">{visible.map((offer,index)=>{
   const product=menuData.items.find(item=>item.slug===offer.id);
   const image=images[offer.imageKey];
   if(!image?.src)return null;
   return <article className="card offer-tile" key={offer.id}>
    <div className="offer-visual">
     <Picture src={image.src} alt={`KFC ${offer.title} menu reference photography`} width={900} height={900} className="offer-photo" avifSrcSet={image.avif} webpSrcSet={image.webp} sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw" priority={index<3} onError={()=>setFailedImages(previous=>({...previous,[offer.id]:true}))}/>
    </div>
    <div className="card-body offer-card-body">
     <span className="offer-visual-badge">{offer.badge}</span>
     <h2>{offer.title}</h2>
     <p>{offer.description}</p>
     <p className="price">{formatUGX(offer.price)}</p>
     <small className="muted">{offer.sourceNote}</small>
     <Link className="offer-card-link" to={product?`/menu/${product.slug}`:'/menu'}>View menu item <span aria-hidden="true">↗</span></Link>
    </div>
   </article>;
  })}</div>
 </PageShell>;
}
