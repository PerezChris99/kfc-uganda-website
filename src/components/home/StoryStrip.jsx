import {Link} from 'react-router-dom';

export default function StoryStrip(){
 return <section className="section home-story-section" aria-labelledby="home-story-title">
  <div className="container story-band home-story-band">
   <div className="stack home-story-copy">
    <p className="eyebrow">The KFC story</p>
    <h2 id="home-story-title">Eleven herbs. One unmistakable flavour.</h2>
    <p>From the Colonel’s kitchen to tables across Uganda, discover the story behind Original Recipe and the people who made it iconic.</p>
    <Link className="button" to="/story">Discover our story <span aria-hidden="true">↗</span></Link>
   </div>
   <div className="story-strip-mark" aria-hidden="true"><span>11</span><small>HERBS & SPICES</small></div>
  </div>
 </section>;
}
