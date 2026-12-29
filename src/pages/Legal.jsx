import {Link} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';

const policies=[
 {key:'privacy',to:'/privacy',title:'Privacy notice',summary:'What this website does with location, search and other information.'},
 {key:'terms',to:'/terms',title:'Terms & conditions',summary:'Rules and important limitations for using this website.'},
 {key:'cookies',to:'/cookies',title:'Cookie policy',summary:'Cookies, local storage and optional analytics.'},
 {key:'delivery',to:'/delivery',title:'Delivery & pickup',summary:'How ordering, branch selection, delivery and collection are intended to work.'},
 {key:'refunds',to:'/refunds',title:'Cancellations & refunds',summary:'Draft customer guidance for order changes, cancellations and refunds.'},
 {key:'allergens',to:'/allergens',title:'Allergens & nutrition',summary:'Food allergy, ingredient and nutrition information notice.'},
 {key:'accessibility',to:'/accessibility',title:'Accessibility statement',summary:'Accessibility target, known limitations and support process.'},
 {key:'legal-notice',to:'/legal-notice',title:'Legal & brand notice',summary:'Ownership of trademarks, photography, content and intellectual property.'}
];

const pages={
 privacy:{title:'Privacy notice',intro:'How information is handled in this KFC Uganda website demonstration.',sections:[
  ['About this notice','This page describes the current demonstration build. It is not an approved KFC Uganda privacy notice. The franchise operator must identify the responsible data controller, publish its approved contact details and approve the final wording before launch.'],
  ['Information processed when you use the store finder','If you select “Use my location”, your browser asks for permission and provides coordinates for this session. Those coordinates are sent to the configured public routing service to compare branch travel times and request a road route. Location access is not requested automatically on page load.'],
  ['Place search and map services','When you submit a place search, the search text is sent to OpenStreetMap Nominatim. The route request sends the origin and selected branch coordinates to the configured OSRM routing service. OpenStreetMap map tiles are requested from the tile server as you view and move around the map. Those services are operated separately from KFC. Review their privacy and service terms before use.'],
  ['Orders, payments and account details','This build does not transmit orders to KFC, process payments, create customer accounts or maintain a rewards profile. Do not enter payment credentials, mobile-money PINs or other sensitive information.'],
  ['Retention and contact','The prototype has no customer database or configured analytics platform. The final policy must state approved retention periods, operator identity, contact channel, applicable legal basis, customer rights and complaint route. These details have intentionally not been invented here.']
 ]},
 terms:{title:'Terms & conditions',intro:'Draft terms for a non-production KFC Uganda website concept.',sections:[
  ['Demonstration status','This website is a franchise-pitch concept. It is not the live KFC Uganda ordering service and does not create a binding restaurant order. All checkout confirmations are local demonstrations.'],
  ['Menu, prices and availability','Menu content and prices are reference information, not a live point-of-sale feed. Products, ingredients, prices, promotions, portion sizes and availability must be confirmed by the restaurant and may vary by branch.'],
  ['Branch information and directions','Store coordinates, addresses and route estimates are provided for discovery only. Some map pins are approximate. Road routes do not include live traffic or confirm that a branch is open. Verify the destination with the restaurant before travelling.'],
  ['Promotions and purchase','No offer in this concept should be treated as a live promotion. The final operator must publish eligibility, participating branches, start and end dates, limits and other conditions for every real offer.'],
  ['Final approval','The franchise operator and its legal advisers must review and replace this draft before this page is published as customer-facing terms.']
 ]},
 cookies:{title:'Cookie policy',intro:'Draft description of browser storage and external map services used by this demonstration.',sections:[
  ['First-party storage','The demo cart, selected branch and language are held in the application’s in-memory state. This build does not configure an analytics cookie or advertising pixel by default. A production release must recheck all dependencies and hosting settings for cookies or local storage.'],
  ['Map and routing requests','The interactive map loads OpenStreetMap tiles and uses public geocoding and routing services when the visitor chooses to search or request a route. Those providers may process technical request data under their own policies.'],
  ['Analytics and marketing','No analytics or marketing tracking provider is configured in this prototype. Any later implementation must be disclosed and, where required, consented to before it runs.'],
  ['Approved policy','The final operator must provide a complete cookie and similar-technology inventory, purpose, duration, provider and visitor controls.']
 ]},
 delivery:{title:'Delivery & pickup',intro:'How delivery and collection are intended to work once a verified KFC ordering integration is connected.',sections:[
  ['Choose a restaurant first','Customers should select a KFC branch before building an order. The live service must confirm whether the selected branch serves the customer’s delivery address or supports pickup.'],
  ['Delivery quote and timing','The website must show the confirmed delivery fee, minimum order, estimated arrival window and any applicable conditions before the customer commits. This demonstration cannot calculate those values and does not make a delivery promise.'],
  ['Pickup','For pickup, the live service must show the selected branch, collection instructions and a confirmed ready-time estimate.'],
  ['Current demo limitation','The basket and checkout are simulations. No delivery request, collection order or payment is transmitted. The franchise must approve real delivery areas, fees, service hours, partner responsibilities and customer support wording before launch.']
 ]},
 refunds:{title:'Cancellations & refunds',intro:'Draft customer guidance only. The final cancellation and refund rules must be approved by KFC Uganda and its legal advisers.',sections:[
  ['Demonstration orders','This prototype does not accept or transmit real orders and does not take payment. Its confirmation screen is not a receipt for a purchase.'],
  ['Live order changes','A production service must clearly explain whether an order can be changed or cancelled after submission, how quickly customers must contact the restaurant and which support channel handles the request. Do not assume a cancellation is accepted until the operator confirms it.'],
  ['Refunds and failed payments','The final policy must explain how duplicate charges, failed or reversed mobile-money transactions, unavailable items, missed deliveries and restaurant cancellations are handled. It must state the responsible payment provider and approved refund process without promising an unverified settlement period.'],
  ['Approval required','No fixed cancellation window, refund timeline or eligibility rule is stated in this draft because the franchise’s approved operating and payment policies have not been supplied.']
 ]},
 allergens:{title:'Allergens & nutrition',intro:'Food allergy and nutrition notice for the menu demonstration.',sections:[
  ['Verified information is not yet connected','This build does not contain a verified KFC Uganda ingredient, allergen, nutrition or cross-contact matrix. Product descriptions are not a substitute for ingredient and allergen information.'],
  ['Before ordering','Customers with allergies, intolerances or specific dietary requirements should contact the restaurant and obtain current product-specific information before placing an order. Do not rely on this demonstration to determine whether a food is safe to eat.'],
  ['Kitchen handling','The final policy must describe the operator’s approved ingredient disclosure and cross-contact process. No “allergen free” or “safe for” guarantee is made by this prototype.'],
  ['Nutrition','Calories, macronutrients, salt and other nutritional values should be published only from a verified and current KFC Uganda data source.']
 ]},
 accessibility:{title:'Accessibility statement',intro:'Accessibility goals and known verification gaps for this website concept.',sections:[
  ['Target','The design is being developed toward WCAG 2.2 AA. This is a target, not a claim of audited conformance.'],
  ['Included in the prototype','Semantic page structure, labelled controls, visible focus styles, keyboard-operable links and buttons, a separate branch directory, location permission only after user action and reduced-motion styling are included.'],
  ['Known testing still required','Manual keyboard and screen-reader testing, automated axe checks, contrast measurement, zoom/reflow checks, map popup focus tests and testing with real assistive technologies remain outstanding.'],
  ['Feedback and operator contact','The final operator must provide an approved accessibility contact and process for reporting barriers. That contact has not been supplied and is not fabricated here.']
 ]},
 'legal-notice':{title:'Legal & brand notice',intro:'Ownership and permitted use of brand material in this website concept.',sections:[
  ['KFC trademarks','KFC, the Colonel’s likeness, logos, product names and other brand identifiers are owned by their respective rights holders. This demonstration does not grant a licence to use them.'],
  ['Photography and content','Product photographs, restaurant photography, video and promotional materials remain the property of their respective rights holders. Public accessibility of an image URL does not grant commercial reuse rights. The KFC Global media library describes a limited licence for approved KFC brand purposes; third-party partner use must follow the applicable licence and brand guidelines. KFC Uganda/Tictuk and TortoisePath image references require separate rights confirmation. Obtain written approval for every asset before commercial publication.'],
  ['Website concept','The interface and sample copy are presentation material only. They must not be represented as an official KFC Uganda digital property or ordering service without written authorisation.'],
  ['Third-party map data','The locator uses OpenStreetMap data and services in the pitch implementation. OpenStreetMap attribution and the applicable ODbL terms must remain visible. Public demonstration tile and routing endpoints are not a production service-level commitment.']
 ]}
};

function DraftNotice(){return <div className="legal-draft-notice"><strong>Draft for KFC Uganda franchise and legal review</strong><span>Not an approved or published KFC policy. Confirm the operator, legal requirements, contact details and operating rules before release.</span></div>;}

export default function Legal({pageKey='hub'}){
 if(pageKey==='hub')return <PageShell eyebrow="Customer information" title="Legal & policies." intro="Clear information should come before the first order. Review the customer policies prepared for franchise approval.">
  <DraftNotice/>
  <div className="legal-policy-grid">{policies.map(policy=><Link className="legal-policy-card" to={policy.to} key={policy.key}><span className="legal-policy-kicker">KFC UGANDA · POLICY</span><h2>{policy.title}</h2><p>{policy.summary}</p><span className="legal-policy-open">Read policy <span aria-hidden="true">↗</span></span></Link>)}</div>
  <p className="muted legal-last-note">These pages are draft templates written for this demonstration. They must not be treated as the restaurant’s official legal terms until approved and published by the responsible franchise operator.</p>
 </PageShell>;
 const page=pages[pageKey]||pages.privacy;
 return <PageShell eyebrow="Legal & customer information" title={page.title} intro={page.intro}>
  <DraftNotice/>
  <div className="legal-copy">{page.sections.map(([heading,body])=><section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div>
  <div className="legal-return-links"><Link to="/legal">View all legal pages</Link><Link to="/locations">Find a KFC branch</Link></div>
 </PageShell>;
}