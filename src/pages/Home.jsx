import HeroSlideshow from '../components/media/HeroSlideshow.jsx';
import Button from '../components/ui/Button.jsx';
import MenuRail from '../components/home/MenuRail.jsx';
import StoryStrip from '../components/home/StoryStrip.jsx';
import OfferCarousel from '../components/home/OfferCarousel.jsx';
import BranchPrompt from '../components/branch/BranchPrompt.jsx';
import AppHandoff from '../components/home/AppHandoff.jsx';
import '../styles/home-experience.css';
import {kfcMedia} from '../assets/mediaManifest.js';
import {usePageMeta} from '../hooks/usePageMeta.js';

export default function Home(){
 usePageMeta('KFC Uganda — Original Recipe, Uganda’s table','KFC Uganda concept site. Explore chicken, Streetwise favourites, local branches and the story behind the Colonel’s Original Recipe.');
 return <>
  <section className="hero hero--editorial" aria-labelledby="home-title">
   <HeroSlideshow slides={kfcMedia.heroSlides}/>
   <div className="hero-content">
    <p className="hero-edition-label">KFC UGANDA <span aria-hidden="true">/</span> SINCE 2013</p>
    <h1 className="hero-title" id="home-title">Original Recipe.<br/><em>Uganda’s table.</em></h1>
    <p className="hero-copy">Good food. Good company. Uganda’s table.</p>
    <div className="hero-actions"><Button to="/menu">Explore the menu</Button><Button to="/locations" variant="secondary">Find your KFC</Button></div>
    <p className="hero-note">Concept experience · live ordering and branch pricing are not connected.</p>
   </div>
   <div className="hero-side-note" aria-hidden="true"><span>THE COLONEL’S RECIPE</span><span>MADE FOR SHARING</span></div>
  </section>
  <div className="home-trust-strip container"><span className="home-trust-strip__lead">KFC Uganda <span aria-hidden="true">/</span> Since 2013</span><span>Good food brings people together. Find your favourite, then choose your branch.</span></div>
  <OfferCarousel/><MenuRail/><BranchPrompt/><StoryStrip/><AppHandoff/>
 </>;
}
