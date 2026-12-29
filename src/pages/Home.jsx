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
 usePageMeta('KFC Uganda — Original Recipe, Uganda’s table','KFC Uganda concept site. Explore chicken, Streetwise favourites, local branches and the story behind the Colonel’s Original Recipe.');
 return <>
  <section className="hero hero--editorial" aria-labelledby="home-title">
   <HeroVideo poster={kfcMedia.hero} posterAvifSrcSet={kfcMedia.heroAvifSrcSet} posterWebpSrcSet={kfcMedia.heroWebpSrcSet} alt="KFC Original Recipe chicken prepared for sharing"/>
   <div className="hero-content">
    <p className="hero-edition-label">KFC UGANDA <span aria-hidden="true">/</span> SINCE 2013</p>
    <h1 className="hero-title" id="home-title">Original Recipe.<br/><em>Uganda’s table.</em></h1>
    <p className="hero-copy">From Bugolobi to the places we meet today, there is room at the table for one more piece.</p>
    <div className="hero-actions"><Button to="/menu">Explore the menu</Button><Button to="/locations" variant="secondary">Find your KFC</Button></div>
    <p className="hero-note">Concept experience · live ordering and branch pricing are not connected.</p>
   </div>
   <div className="hero-side-note" aria-hidden="true"><span>THE COLONEL’S RECIPE</span><span>MADE FOR SHARING</span></div>
  </section>
  <div className="container trust-strip"><strong>First opened at Village Mall, Bugolobi · 2013</strong><span>Choose a branch before exploring the demo basket.</span></div>
  <OfferCarousel/><MenuRail/><StoryStrip/><BranchPrompt/><AppHandoff/>
 </>;
}
