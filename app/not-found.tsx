import Link from "next/link";
export default function NotFound(){return <div className="page"><h1>Page not found</h1><p>The requested learning material may not have been released yet.</p><Link className="btn primary" href="/learn/">Return to curriculum</Link></div>}
