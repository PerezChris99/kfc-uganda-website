import {Link} from 'react-router-dom';
export default function StoryStrip(){
 return <section className="section section--cream home-story-section"><div className="container story-band scroll-reveal">
  <div className="stack"><p className="eyebrow">The Colonel’s kitchen</p><h2>11 herbs and spices. Still kept secret in Kentucky.</h2><p>From Corbin, Kentucky, to Village Mall in Bugolobi. Follow the story behind the bucket.</p><Link className="button" to="/story">Our story</Link></div>
  <div className="story-strip-mark" aria-hidden="true"><span>11</span><small>HERBS & SPICES</small></div>
 </div></section>;
}
