import {Link} from 'react-router-dom';
import KfcLogo from '../brand/KfcLogo.jsx';

const legalLinks=[
 ['/privacy','Privacy notice'],['/terms','Terms & conditions'],['/cookies','Cookie policy'],
 ['/delivery','Delivery & pickup'],['/refunds','Cancellations & refunds'],
 ['/allergens','Allergens & nutrition'],['/accessibility','Accessibility'],['/legal-notice','Legal & brand notice']
];

export default function Footer(){
 return <footer className="site-footer"><div className="container">
  <div className="footer-grid">
   <div className="stack footer-brand-column">
    <Link className="footer-brand-lockup" to="/" aria-label="KFC Uganda home"><KfcLogo/><span>UGANDA</span></Link>
    <p className="footer-muted">The Colonel’s recipe. Uganda’s tables.</p>
    <p className="footer-muted">Independent concept demonstration — not an official KFC Uganda website. Ordering, pricing, accounts and rewards are not connected to live KFC systems.</p>
   </div>
   <nav className="footer-links" aria-label="Explore KFC"><strong>Explore</strong><Link to="/menu">Menu</Link><Link to="/offers">Offers</Link><Link to="/locations">Find a KFC</Link><Link to="/story">Our story</Link><Link to="/account">Account</Link></nav>
   <nav className="footer-links footer-legal-links" aria-label="Legal and customer policies"><strong>Legal & customer care</strong><Link to="/legal">All legal pages</Link>{legalLinks.map(([to,label])=><Link key={to} to={to}>{label}</Link>)}</nav>
  </div>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} KFC Uganda concept build.</span><span>KFC marks and media remain the property of their respective owners. Brand and legal approval is required before public commercial use.</span></div>
 </div></footer>;
}
