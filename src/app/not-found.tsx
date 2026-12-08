import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
export default function NotFound() {
  return <main className="not-found"><nav className="navbar"><Link className="brand" href="/"><span>VS</span><b>Vivek Sharma</b></Link><Link href="/">Home</Link></nav><div className="not-found-content"><span className="section-kicker">LOST IN SPACE</span><h1>404 <em>— Page not found</em></h1><p>The page you’re looking for doesn’t exist or may have moved.</p><div className="moon-scene"><div className="moon-surface"/><div className="astronaut">🧑‍🚀</div><div className="error-sign">404</div><div className="star s1">✦</div><div className="star s2">✧</div><div className="star s3">✦</div></div><Link className="btn primary" href="/">Back to Home <ArrowRight size={16}/></Link></div></main>;
}
