const primaryLogo='https://cdn.sanity.io/images/kbqq3e0r/production/afcc23c7797d1ad1d55bd0e200e2128cfe163eba-4096x3802.png?q=85&w=240';
const wordmarkLogo='https://cdn.sanity.io/images/kbqq3e0r/production/42e217535892c2d7c88329f15dbc3d048c2c9fac-4096x1402.png?q=85&w=420';

export default function KfcLogo({className=''}) {
 return <span className={`kfc-lockup ${className}`} aria-label="KFC">
  <img className="kfc-lockup-portrait" src={primaryLogo} width="42" height="40" alt="" aria-hidden="true" decoding="async"/>
  <img className="kfc-lockup-wordmark" src={wordmarkLogo} width="72" height="25" alt="KFC" decoding="async"/>
 </span>;
}
