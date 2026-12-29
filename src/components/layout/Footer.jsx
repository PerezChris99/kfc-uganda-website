import {Link} from 'react-router-dom';
import KfcLogo from '../brand/KfcLogo.jsx';

const legalLinks=[
 ['/privacy','Privacy notice'],['/terms','Terms & conditions'],['/cookies','Cookie policy'],
 ['/delivery','Delivery & pickup'],['/refunds','Cancellations & refunds'],
 ['/allergens','Allergens & nutrition'],['/accessibility','Accessibility'],
 ['/legal-notice','Legal & brand notice']
];

export default function Footer(){
 return <footer className="site-footer">
  <div className="container footer-container">
   <div className="footer-grid">
    <div className="footer-brand-column">
     <Link className="footer-brand-lockup" to="/" aria-label="KFC Uganda home"><KfcLogo/><span className="footer-brand-location">UGANDA</span></Link>
     <p className="footer-muted">The Colonel’s recipe. Uganda’s tables.</p>
     <p className="footer-muted">Independent concept demonstration — not an official KFC Uganda website. Ordering, pricing, accounts and rewards are not connected to live KFC systems.</p>
    </div>
    <nav className="footer-links" aria-label="Explore KFC">
     <strong>Explore</strong><Link to="/menu">Menu</Link><Link to="/offers">Offers</Link><Link to="/locations">Find a KFC</Link><Link to="/story">Our story</Link><Link to="/account">Account</Link>
    </nav>
    <nav className="footer-links footer-legal-links" aria-label="Legal and customer policies">
     <strong>Legal & customer care</strong><Link to="/legal">All legal pages</Link>
     {legalLinks.map(([to,label])=><Link key={to} to={to}>{label}</Link>)}
    </nav>
   </div>
   <div className="footer-bottom">
    <span className="footer-copyright">© {new Date().getFullYear()} KFC Uganda concept build.</span>
    <span className="footer-legal-note">KFC marks and media remain the property of their respective owners. Brand and legal approval is required before public commercial use.</span>
    <p className="footer-credit">Built by <a href="https://kweeziperez.com" target="_blank" rel="noopener noreferrer">Perez <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M8 2h6v6M14 2 7 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></p>
   </div>
  </div>
 </footer>;
}
