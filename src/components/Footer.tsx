import Link from "next/link";
import { site } from "@/config/site";
import { deliveryProducts } from "@/content/products";
import { FooterWordmark } from "./FooterWordmark";
import { Logo } from "./Logo";

const columns = [
  ["What we do", [["Problems we solve", "/problems"], ["Services", "/services"], ["How we work", "/how-we-work"], ["Industries", "/industries"], ["Results", "/results"]]],
  ["Company", [["About", "/about"], ["Insights", "/insights"], ["Blog", "/blog"], ["What is FDE?", "/forward-deployed-engineering"], ["Contact", "/contact"]]],
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo height="1.2rem" />
            <p className="footer-line">You run your business. <em>We take care of the rest.</em></p>
            <a className="btn btn-primary" href={site.bookingUrl} target="_blank" rel="noopener noreferrer" data-track="book_meeting" data-location="footer">Book a call <span className="arrow" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}><h2>{title}</h2><ul>{links.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
          ))}
          <div className="footer-products">
            <h2>Products</h2>
            <ul>
              {deliveryProducts.slice(0, 4).map((p) => <li key={p.id}><a href={p.url} target="_blank" rel="noopener">{p.name}</a></li>)}
              <li><Link href="/technology">All products</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <nav aria-label="Legal">
            <span className="footer-copy">© {new Date().getFullYear()} <a href={site.parentUrl} target="_blank" rel="noopener">{site.legalName}</a></span>
            <a href={site.privacyUrl} target="_blank" rel="noopener">Privacy</a><Link href="/sitemap.xml">Sitemap</Link><a href="/llms.txt">llms.txt</a>
          </nav>
          <nav aria-label="Social">{site.social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener">{s.label}</a>)}</nav>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
