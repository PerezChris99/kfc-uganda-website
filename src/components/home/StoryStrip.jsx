import {Link} from 'react-router-dom';
import Picture from '../media/Picture.jsx';
import {kfcMedia} from '../../assets/mediaManifest.js';
import {useScrollAnimation} from '../../hooks/useScrollAnimation.js';
export default function StoryStrip(){
 const revealRef=useScrollAnimation();
 return <section className="section section--cream"><div className="container story-band reveal" ref={revealRef}>
  <div className="stack"><p className="eyebrow">The recipe. The ritual.</p><h2>11 herbs and spices. One standard.</h2><p>Care in every piece. A bucket made for sharing. Discover the story behind the chicken.</p><Link className="button" to="/story">Our story</Link></div>
  <Picture src={kfcMedia.hero} alt="KFC meal with chicken, chips and a drink" width={900} height={620} className="story-photo"/>
 </div></section>;
}