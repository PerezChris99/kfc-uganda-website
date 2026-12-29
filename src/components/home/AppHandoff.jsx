export default function AppHandoff(){
 const ios=import.meta.env.VITE_KFC_APP_IOS_URL||'https://apps.apple.com/ug/app/kfc-uganda/id6478450315';
 const android=import.meta.env.VITE_KFC_APP_ANDROID_URL;
 return <section className="section container home-app-section"><div className="rewards-panel stack">
  <p className="eyebrow">Keep the good stuff close</p>
  <h2>Track your order in the KFC Uganda app.</h2>
  <p>Live tracking and account features belong in the official app. This website concept does not claim to access your app account.</p>
  <div className="cluster"><a className="button button--light" href={ios} target="_blank" rel="noreferrer">App Store</a>{android?<a className="button button--light" href={android} target="_blank" rel="noreferrer">Google Play</a>:<span className="footer-muted">Google Play link to confirm</span>}</div>
 </div></section>;
}
