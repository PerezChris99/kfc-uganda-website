import {Link} from 'react-router-dom';
import Picture from '../components/media/Picture.jsx';
import KfcLogo from '../components/brand/KfcLogo.jsx';
import {kfcMedia} from '../assets/mediaManifest.js';
import {usePageMeta} from '../hooks/usePageMeta.js';

const milestones=[
 {year:'1930',title:'Chicken at the service station',body:'In Corbin, Kentucky, Sanders began serving fried chicken to travellers from the service station he operated.'},
 {year:'1939',title:'The 11 herbs and spices',body:'KFC’s official history dates the perfected secret blend to 1939. The recipe remains protected.'},
 {year:'1952',title:'The first franchise',body:'The first Kentucky Fried Chicken franchise opened near Salt Lake City, Utah.'},
 {year:'1964',title:'A new chapter',body:'Sanders sold the KFC company to investors and remained closely associated with its identity.'},
 {year:'1980',title:'The Colonel’s legacy',body:'Harland Sanders died aged 90. His portrait remains central to the KFC brand.'}
];

const sources=[
 ['KFC Global — Our History','https://global.kfc.com/our-history'],
 ['Yum! Brands — KFC logo evolution','https://www.yum.com/wps/portal/yumbrands/Yumbrands/news/snapshot-detail/built%2Bto%2Blast%2Bthe%2Bevolution%2Bof%2Bthe%2Bkfc%2Blogo%E2%81%A0%2B'],
 ['BigEye — KFC opens in Bugolobi, 10 December 2013','https://bigeye.ug/long-queue-as-kentucky-fried-chicken-opens-ugandan-wing/'],
 ['New Vision — Entebbe’s third branch, 31 July 2014','https://www.newvision.co.ug/news/1305959/kfc-branch-entebbe-victoria-mall'],
 ['Business Daily — Uganda branch count reported 6 November 2026','https://www.businessdailyafrica.com/uganda/lifestyle/dining-recipes/a-taste-of-kfc-kiwatule-juicy-chicken-but-service-needs-a-lift-11206366'],
 ['U.S. SEC — Yum! Brands Q3 2026 filing','https://www.sec.gov/Archives/edgar/data/1041061/000104106126000195/a8kex9919302026.htm']
];

export default function Story(){
 usePageMeta('Our Story — Colonel Sanders and KFC Uganda','The verified KFC story: Harland Sanders, the 11 herbs and spices, the first franchise and KFC’s arrival in Uganda.');
 return <div className="container story-page">
  <section className="story-opening" aria-labelledby="story-title">
   <div className="story-opening-media"><Picture src={kfcMedia.colonelArchival} alt="Archival photograph of Colonel Harland Sanders preparing food" width={938} height={694} className="story-parallax" loading="eager"/></div>
   <div className="story-opening-copy stack story-scene-reveal">
    <p className="story-year">1890 — 1980</p>
    <h1 id="story-title">A cook in Indiana. A table around the world.</h1>
    <p>Harland Sanders was born on a farm near Henryville, Indiana. After his father died, he was raised by his mother. At 6, he was already cooking for his younger siblings.</p>
    <p className="muted">The Colonel’s story began long before the white suit or the red bucket.</p>
    <a className="button button--secondary" href="#uganda-story">KFC in Uganda</a>
   </div>
  </section>

  <section className="spice-scene story-scene-reveal" aria-labelledby="spice-title">
   <div className="stack">
    <p className="story-year">1939 · Corbin, Kentucky</p>
    <h2 id="spice-title">11 herbs.<br/>One guarded recipe.</h2>
    <p>Sanders began serving fried chicken to travellers in 1930. KFC’s official history says he perfected the blend of 11 herbs and spices in 1939. The exact recipe remains a trade secret.</p>
    <p className="muted">A cooking method, a recipe and years of repetition became the standard people recognise today.</p>
   </div>
   <div className="stack">
    <Picture src={kfcMedia.sandersRestaurant} alt="Archival photograph of the Harland Sanders restaurant in Kentucky" width={938} height={694} className="story-parallax"/>
    <div className="spice-safe" role="img" aria-label="Abstract visual representing the protected recipe"><span/><span/><span/><span/><span/><span/><span/><span/></div>
    <small className="muted">Archival restaurant photograph · KFC Global history library</small>
   </div>
  </section>

  <section className="story-scene-reveal" aria-labelledby="timeline-title">
   <div className="story-scene-heading"><p className="story-year">The franchise years</p><h2 id="timeline-title">A recipe takes the road.</h2><p className="muted">The first official Kentucky Fried Chicken franchise opened in 1952. The brand grew through restaurant partners, a recognisable name and the Colonel’s continuing presence.</p></div>
   <div className="story-timeline" aria-label="KFC history timeline">
    {milestones.map(item=><article key={item.year}><strong>{item.year}</strong><h3>{item.title}</h3><p>{item.body}</p></article>)}
   </div>
   <img className="story-legacy-logo" src={kfcMedia.legacyLogo} width="720" height="400" alt="KFC’s 1978 Kentucky Fried Chicken heritage logo"/>
   <p className="muted">The archival mark is shown for the historical chapters. KFC’s wordmark and Colonel portrait evolved again in the early 1990s and in later brand updates.</p>
  </section>

  <section id="uganda-story" className="story-uganda story-scene-reveal" aria-labelledby="uganda-title">
   <div className="stack">
    <p className="story-year">10 December 2013 · Bugolobi, Kampala</p>
    <h2 id="uganda-title">The story reaches Uganda.</h2>
    <p>KFC’s first Ugandan restaurant opened at Village Mall in Bugolobi in December 2013, through Kuku Foods. The Entebbe Victoria Mall branch followed in July 2014 as the chain’s third Ugandan outlet.</p>
    <p>From that first Kampala address, KFC became part of the country’s fast-food landscape. A Business Daily report on 6 November 2026 described 28 branches in Uganda; this is a dated media-reported count, not a live franchise directory.</p>
    <div className="story-local-facts"><span>Village Mall · Bugolobi</span><span>Entebbe · Victoria Mall, 2014</span><span>28 branches reported · Nov 2026</span></div>
   </div>
   <figure>
    <Picture src={kfcMedia.ugandaBugolobi} alt="KFC Bugolobi restaurant exterior in Kampala" width={900} height={650} className="story-parallax"/>
    <figcaption className="story-photo-credit">KFC Bugolobi exterior · photo credit and reuse permission pending from <a href="https://uganda.tortoisepath.com/place/kfc-bugolobi/" target="_blank" rel="noreferrer">TortoisePath</a>.</figcaption>
   </figure>
  </section>

  <section className="story-today story-scene-reveal" aria-labelledby="today-title">
   <div className="stack">
    <p className="story-year">Today · Uganda and beyond</p>
    <h2 id="today-title">A global inheritance. A local table.</h2>
    <p>Yum! Brands reported 35,421 restaurants in its KFC division in its third-quarter 2026 results. In Uganda, the branch count cited above gives a dated snapshot of a network that keeps changing.</p>
    <p>This concept uses a current KFC logo lockup for the present-day chapter. Local menu items, branch locations and pricing still require confirmation from the franchise before launch.</p>
    <Link className="button" to="/locations">Find your nearest KFC</Link>
   </div>
   <div className="stack story-today-mark">
    <div className="story-today-logo"><KfcLogo/></div>
    <Picture src={kfcMedia.ugandaInterior} alt="KFC Kampala Boulevard restaurant interior" width={900} height={650} className="story-parallax"/>
    <small className="story-photo-credit">KFC Kampala Boulevard interior · image credit and reuse permission pending from <a href="https://uganda.tortoisepath.com/place/kfc-kampala-boulevard/" target="_blank" rel="noreferrer">TortoisePath</a>.</small>
   </div>
  </section>

  <section className="stack" aria-labelledby="story-sources-title">
   <h2 id="story-sources-title">Sources and image notes</h2>
   <p className="muted">Historical dates are prioritised from KFC Global’s own history. Uganda opening dates and the November 2026 branch figure are attributed to contemporary reporting. The two Uganda photographs are provisional references; written permission is required before commercial publication.</p>
   <div className="story-source-list">{sources.map(([label,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{label} ↗</a>)}</div>
  </section>
 </div>;
}
