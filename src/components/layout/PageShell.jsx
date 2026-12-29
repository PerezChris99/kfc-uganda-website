import {usePageMeta} from '../../hooks/usePageMeta.js';
export default function PageShell({eyebrow,title,intro,children}){
 usePageMeta(title,intro);
 return <div className="container section"><header className="section-heading"><div className="stack">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{intro&&<p className="muted">{intro}</p>}</div></header>{children}</div>;
}