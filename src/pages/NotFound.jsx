import {Link} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
export default function NotFound(){return <PageShell eyebrow="Page not found" title="That page isn't on the menu." intro="The address may have changed, or the page may not exist."><Link className="button" to="/">Back to KFC Uganda home</Link></PageShell>;}