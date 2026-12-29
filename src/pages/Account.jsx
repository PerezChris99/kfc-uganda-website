import {useState} from 'react';
import PageShell from '../components/layout/PageShell.jsx';
import Button from '../components/ui/Button.jsx';
export default function Account(){
 const [email,setEmail]=useState('');const [notice,setNotice]=useState('');
 const submit=event=>{event.preventDefault();setNotice('Account sign-in is not connected in this franchise demonstration. No account data was sent or stored.');};
 return <PageShell eyebrow="KFC rewards" title="A little something for the regulars." intro="A rewards surface for the future KFC Uganda account connection."><div className="two-column"><section className="rewards-panel stack"><p className="eyebrow">Your bucket, your perks</p><h2>Rewards belong to your KFC account.</h2><p>When the approved account integration is available, this space can show your points, rewards and order history.</p><p className="footer-muted">Demo state only · no real balance is available.</p></section><form className="card card-body stack" onSubmit={submit}><h2>Sign in</h2><div className="field"><label htmlFor="account-email">Email address</label><input id="account-email" type="email" autoComplete="email" required value={email} onChange={event=>setEmail(event.target.value)} placeholder="you@example.com"/></div><Button type="submit">Continue</Button><p role="status" aria-live="polite">{notice}</p></form></div></PageShell>;
}