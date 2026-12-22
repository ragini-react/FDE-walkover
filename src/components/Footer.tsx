import Link from "next/link";
import { site } from "@/config/site";
import { deliveryProducts } from "@/content/products";
import { Logo } from "./Logo";

const company = [
  ["Problems we solve", "/problems"], ["Services", "/services"], ["How we work", "/how-we-work"], ["Industries", "/industries"],
  ["Results", "/results"], ["About", "/about"], ["Insights", "/insights"], ["Blog", "/blog"], ["What is FDE?", "/forward-deployed-engineering"], ["Contact", "/contact"],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo height="1.35rem" />
            <p>Forward deployed engineering: engineers who build, integrate and run the technology behind your business.</p>
            <p>A {site.parentBrand} company. Building software in {site.city} since {site.foundingYear}.</p>
            <p><a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" data-track="book_meeting" data-location="footer">Book a call →<span className="sr-only"> (opens in a new tab)</span></a><br /><span className="muted">{site.hours}</span></p>
          </div>
          <div><h2>Company</h2><ul>{company.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
          <div><h2>Products</h2><ul>{deliveryProducts.slice(0, 8).map((p) => <li key={p.id}><a href={p.url} target="_blank" rel="noopener">{p.name}</a></li>)}</ul></div>
          <div><h2>{site.parentBrand}</h2><ul><li><a href={site.parentUrl} target="_blank" rel="noopener">walkover.in</a></li>{site.social.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}</ul></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.legalName} · {site.brand} is a {site.parentBrand} company</span>
          <nav aria-label="Legal"><a href={site.privacyUrl} target="_blank" rel="noopener">Privacy</a><Link href="/sitemap.xml">Sitemap</Link><a href="/llms.txt">llms.txt</a></nav>
        </div>
      </div>
    </footer>
  );
}
