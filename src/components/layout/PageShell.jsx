import {usePageMeta} from '../../hooks/usePageMeta.js';
export default function PageShell({eyebrow,title,intro,children,className=''}) {
 usePageMeta(title,intro);
 const classes=['container','section','page-shell',className].filter(Boolean).join(' ');
 return <div className={classes}>
  <header className="section-heading">
   <div className="stack">
    {eyebrow&&<p className="eyebrow">{eyebrow}</p>}
    <h1>{title}</h1>
    {intro&&<p className="muted">{intro}</p>}
   </div>
  </header>
  {children}
 </div>;
}
