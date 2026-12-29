import HeroVideo from '../components/media/HeroVideo.jsx';
import Button from '../components/ui/Button.jsx';
import MenuRail from '../components/home/MenuRail.jsx';
import StoryStrip from '../components/home/StoryStrip.jsx';
import OfferCarousel from '../components/home/OfferCarousel.jsx';
import BranchPrompt from '../components/branch/BranchPrompt.jsx';
import AppHandoff from '../components/home/AppHandoff.jsx';
import {kfcMedia} from '../assets/mediaManifest.js';
import {usePageMeta} from '../hooks/usePageMeta.js';
export default function Home(){
 usePageMeta('Finger Lickin’ Good','KFC Uganda — chicken, buckets, burgers and Streetwise favourites. Explore the menu and find a KFC near you.');
 return <>
  <section className="hero" aria-labelledby="home-title"><HeroVideo poster={kfcMedia.hero} alt="KFC chicken meal served with fries and a drink"/><div className="hero-content"><p className="eyebrow hero-eyebrow">The Colonel’s kitchen · Uganda</p><h1 className="hero-title" id="home-title">Finger Lickin’ Good.</h1><p className="hero-copy mt-2">Crispy chicken. Golden sides. A reason to bring everyone to the table.</p><div className="hero-actions"><Button to="/menu">Explore the menu</Button><Button to="/locations" variant="secondary">Find your KFC</Button></div><p className="hero-note mt-2">A franchise pitch experience · ordering is a demonstration only</p></div></section>
  <div className="container cluster trust-strip"><strong>Chicken · Buckets · Streetwise</strong><span>Choose your branch before you order</span><span>Mobile money and card journeys shown in demo checkout</span></div>
  <OfferCarousel/><MenuRail/><StoryStrip/><BranchPrompt/><AppHandoff/>
 </>;
}