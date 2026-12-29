import {Link} from 'react-router-dom';
import Picture from '../media/Picture.jsx';
import {kfcMedia} from '../../assets/mediaManifest.js';
export default function StoryStrip(){
 return <section className="section section--cream"><div className="container story-band scroll-reveal">
  <div className="stack"><p className="eyebrow">The Colonel’s kitchen</p><h2>11 herbs and spices. Kept secret since 1939.</h2><p>From Corbin, Kentucky, to Village Mall in Bugolobi. Follow the story behind the bucket.</p><Link className="button" to="/story">Our story</Link></div>
  <Picture src={kfcMedia.colonelArchival} alt="Colonel Harland Sanders preparing food in an archival photograph" width={938} height={694} className="story-photo" loading="lazy"/>
 </div></section>;
}
