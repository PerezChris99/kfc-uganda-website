import {Link} from 'react-router-dom';
const legalLinks=[
 ['/privacy','Privacy notice'],
 ['/terms','Terms & conditions'],
 ['/cookies','Cookie policy'],
 ['/delivery','Delivery & pickup'],
 ['/refunds','Cancellations & refunds'],
 ['/allergens','Allergens & nutrition'],
 ['/accessibility','Accessibility'],
 ['/legal-notice','Legal & brand notice']
];
export default function Footer(){return <footer className="site-footer"><div className="container">
 <div className="footer-grid">
  <div className="stack footer-brand-column"><Link className="brand" to="/"><span className="brand-mark">K</span><span>KFC UGANDA</span></Link><p className="footer-muted">The Colonel’s kitchen. Made for sharing, made for Kampala.</p><p className="footer-muted">Franchise pitch demonstration. Ordering, pricing and rewards are not live.</p></div>
  <nav className="footer-links" aria-label="Explore KFC"><strong>Explore</strong><Link to="/menu">Menu</Link><Link to="/offers">Offers</Link><Link to="/locations">Find a KFC</Link><Link to="/story">Our story</Link><Link to="/account">Rewards & account</Link></nav>
  <nav className="footer-links footer-legal-links" aria-label="Legal and customer policies"><strong>Legal & customer care</strong><Link to="/legal">All legal pages</Link>{legalLinks.map(([to,label])=><Link key={to} to={to}>{label}</Link>)}</nav>
 </div>
 <div className="footer-bottom"><span>© {new Date().getFullYear()} KFC Uganda concept build.</span><span>KFC trademarks and media belong to their respective owners. Draft policies require franchise and legal approval.</span></div>
 </div></footer>;}