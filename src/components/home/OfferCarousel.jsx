import {Link} from 'react-router-dom';
import Picture from '../media/Picture.jsx';
import {kfcMedia} from '../../assets/mediaManifest.js';

const featuredItems = [
  {slug:'kentucky-bucket',category:'Made to share',name:'Kentucky Bucket',description:'11 chicken pieces and one family chips.',image:kfcMedia.offerBucket,avifSrcSet:kfcMedia.offerBucketAvifSrcSet,webpSrcSet:kfcMedia.offerBucketWebpSrcSet,alt:'KFC Kentucky Bucket with crispy chicken pieces',className:'home-feature-card--lead'},
  {slug:'colonel-burger',category:'A classic favourite',name:'Colonel Burger',description:'Original Recipe fillet, lettuce, tomato and Colonel dressing.',image:kfcMedia.offerBurger,avifSrcSet:kfcMedia.offerBurgerAvifSrcSet,webpSrcSet:kfcMedia.offerBurgerWebpSrcSet,alt:'KFC Colonel chicken burger'},
  {slug:'zinger-burger',category:'A little kick',name:'Zinger Burger',description:'Chicken fillet with lettuce, tomato and Zinger dressing.',image:kfcMedia.offerZinger,avifSrcSet:kfcMedia.offerZingerAvifSrcSet,webpSrcSet:kfcMedia.offerZingerWebpSrcSet,alt:'KFC Zinger chicken burger'}
];

export default function OfferCarousel() {
 return <section className="home-signature-section section" aria-labelledby="home-signature-title">
  <div className="container">
   <header className="home-section-heading">
    <div><p className="eyebrow">A taste of KFC</p><h2 id="home-signature-title">Good things are worth gathering for.</h2><p>From a familiar favourite to something with a little more kick, find what sounds good.</p></div>
    <Link className="home-section-link" to="/menu">Explore the full menu <span aria-hidden="true">↗</span></Link>
   </header>
   <div className="home-feature-grid">
    {featuredItems.map((item,index)=><Link className={'home-feature-card '+(item.className||'')} key={item.slug} to={'/menu/'+item.slug} aria-label={'Explore '+item.name}>
     <Picture src={item.image} alt={item.alt} width={1200} height={1200} className="home-feature-image" loading={index===0?'eager':'lazy'} priority={index===0} sizes="(max-width: 720px) 100vw, (max-width: 1000px) 50vw, 55vw" avifSrcSet={item.avifSrcSet} webpSrcSet={item.webpSrcSet}/>
     <span className="home-feature-scrim" aria-hidden="true"/>
     <span className="home-feature-copy"><span className="home-feature-kicker">{item.category}</span><span className="home-feature-title">{item.name}</span><span className="home-feature-description">{item.description}</span><span className="home-feature-cta">Explore item <span aria-hidden="true">↗</span></span></span>
    </Link>)}
   </div>
   <p className="home-reference-note">Menu items, prices and availability are reference information only. Confirm current details with your selected branch.</p>
  </div>
 </section>;
}
