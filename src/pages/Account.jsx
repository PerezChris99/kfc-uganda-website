import {useState} from 'react';
import {usePageMeta} from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';

const tiers=[
 {level:'entry',name:'Discover',caption:'The starting point',body:'A clear place to see eligible offers, missions and any approved member benefits.',benefits:['See published offers','Find the current KFC Uganda app','Keep account details in one place']},
 {level:'middle',name:'Participate',caption:'The active member',body:'A proposed layer for missions and campaign participation, subject to local programme rules.',benefits:['Explore approved monthly missions','See campaign eligibility','Track activity when a live account exists']},
 {level:'top',name:'Access',caption:'The culture layer',body:'A concept layer for limited experiences and partner access where a Ugandan programme allows it.',benefits:['Discover eligible event access','Review partner reward terms','Share only rewards approved for sharing']}
];

const rewardsCatalog=[
 ['Live experiences','Concerts, events and culture-led access.'],
 ['Gaming and drops','Gaming rewards and limited releases.'],
 ['Style collaborations','Sneaker and partner collections.'],
 ['KFC moments','Offers, food missions and member-only menu moments.'],
 ['Member offers','Coupons and deals published for your market.'],
 ['Shared value','Only where local programme terms permit sharing or giving.']
];

export default function Account(){
 const [email,setEmail]=useState('');
 const [notice,setNotice]=useState('');
 usePageMeta('Account — KFC Uganda concept','A transparent preview of how a KFC Uganda rewards experience could work. No live account, points or Uganda programme terms are connected.');
 const submit=event=>{
  event.preventDefault();
  setNotice('This is a concept form only. No account was created and no email address was sent or stored.');
 };
 return <div className="container section rewards-page">
  <section className="reward-hero" aria-labelledby="reward-title">
   <div className="stack">
    <p className="story-year">KFC REWARDS · CONCEPT FOR UGANDA</p>
    <h1 id="reward-title">Your rewards,<br/>not your points.</h1>
    <p className="reward-hero-copy">A rewards experience should make the next good moment easy to understand. See the idea, check what is available locally, and keep your account in one place.</p>
    <div className="reward-actions"><a className="button" href="#join-form">Join / Sign in</a><a className="button button--secondary" href="#how-it-works">How it works</a></div>
   </div>
   <div className="reward-progress" aria-label="Rewards progress is unavailable until a KFC Uganda account connection is approved">
    <div className="reward-progress-ring"><span className="reward-progress-label">No live<br/>balance</span></div>
    <strong>Progress appears here</strong>
    <p>Account and mission data are not connected in this concept.</p>
   </div>
  </section>

  <div className="notice reward-scope-note">
   <strong>Uganda availability is unconfirmed.</strong> KFC Africa announced KFC Rewards on 28 July 2026. The published launch describes a South African app programme; it does not confirm Ugandan eligibility, benefits, points, tiers or redemption rules. The structures below are design concepts, not official KFC Uganda terms.
   <a href="https://novuspressbulletin.co.za/blog/forget-points.-kfc-rewards-you-by-feeding-your-obsessions" target="_blank" rel="noreferrer">Read the KFC Africa launch announcement ↗</a>
  </div>

  <section className="stack" aria-labelledby="tier-title">
   <div className="story-scene-heading"><p className="story-year">A proposed member journey</p><h2 id="tier-title">Three ways to take part.</h2><p className="muted">Illustrative levels for this pitch only. They are not active programme tiers or promises of eligibility.</p></div>
   <div className="reward-tiers">
    {tiers.map(tier=><article className="reward-tier" data-level={tier.level} key={tier.level}>
     <span className="reward-tier-label">Illustrative level</span><h3>{tier.name}</h3><strong>{tier.caption}</strong><p>{tier.body}</p><ul>{tier.benefits.map(benefit=><li key={benefit}>{benefit}</li>)}</ul>
    </article>)}
   </div>
  </section>

  <section className="stack" aria-labelledby="catalogue-title">
   <div className="story-scene-heading"><p className="story-year">Reward catalogue</p><h2 id="catalogue-title">More than a meal deal.</h2><p className="muted">These are reward categories described in KFC Africa’s South African launch announcement. Local availability and redemption rules must be confirmed.</p></div>
   <div className="reward-catalogue">{rewardsCatalog.map(([title,description])=><article key={title}><strong>{title}</strong><span>{description}</span><small>Availability: confirm in market</small></article>)}</div>
  </section>

  <section id="how-it-works" className="stack" aria-labelledby="how-title">
   <div className="story-scene-heading"><p className="story-year">How it works</p><h2 id="how-title">A simple member journey.</h2></div>
   <div className="reward-how">
    <article className="reward-step"><strong>Register</strong><p>Use the approved KFC Uganda app or account service when it is available.</p></article>
    <article className="reward-step"><strong>Take part</strong><p>Follow eligible offers or missions published for your market.</p></article>
    <article className="reward-step"><strong>Redeem</strong><p>Check each reward’s terms, availability and expiry before using it.</p></article>
   </div>
   <div className="reward-inline-join"><h3>Keep your place at the table.</h3><p className="muted">This sign-in form is a demonstration until KFC Uganda provides an approved account connection.</p><a className="button" href="#join-form">Join / Sign in</a></div>
  </section>

  <section className="stack" aria-labelledby="faq-title">
   <div className="story-scene-heading"><p className="story-year">The details</p><h2 id="faq-title">Rewards, explained.</h2></div>
   <div className="reward-faq">
    <details><summary>How do I earn?</summary><p>No KFC Uganda earn rate or mission schedule has been verified for this concept. Use only the terms shown in the official local app or by the franchise.</p></details>
    <details><summary>Where do I redeem?</summary><p>Redemption channels and eligible branches have not been supplied. Check the official KFC Uganda app or ask the branch before relying on a reward.</p></details>
    <details><summary>Do rewards expire?</summary><p>Expiry rules depend on the local programme and each offer. No expiry dates are invented or displayed here.</p></details>
    <details><summary>Are these levels active in Uganda?</summary><p>No. Discover, Participate and Access are visual concepts for this proposal. They are not verified KFC Uganda membership tiers.</p></details>
    <details><summary>Can I use this form to create an account?</summary><p>No. This demonstration does not connect to KFC account services. The form displays a local message only and does not send or retain your details.</p></details>
   </div>
  </section>

  <section id="join-form" className="reward-join-panel">
   <div className="stack"><p className="story-year">Account connection pending</p><h2>Sign in when Uganda is ready.</h2><p className="muted">This form does not create an account, send an email or collect personal data.</p></div>
   <form className="stack" onSubmit={submit}>
    <div className="field"><label htmlFor="account-email">Email address</label><input id="account-email" type="email" autoComplete="email" required value={email} onChange={event=>setEmail(event.target.value)} placeholder="you@example.com"/></div>
    <Button type="submit">Continue</Button><p role="status" aria-live="polite">{notice}</p>
   </form>
  </section>
  <div className="reward-mobile-join"><a className="button" href="#join-form">Join / Sign in</a></div>
 </div>;
}
